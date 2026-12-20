'use client';

import { useEffect, useLayoutEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { pieceNumber, type StagePiece } from '@/features/dedication/director';
import { stage } from '@/features/dedication/stage';
import { ease, scatter } from './Sprites';

/** What falls through the whole sky: snow, slow and swaying, rain, in long
 *  streaks, or sand, driven sideways on a wind and hardly sinking. It falls
 *  round the camera wherever the camera stands, so no shot leaves it behind;
 *  every flake and drop is placed by the stage's time alone, so a hold stills
 *  it in the air and a step back puts it where it was.
 *
 *  `kind`: 'snow', 'rain' or 'sand'. `rise`, `set`: seconds it takes to come and to
 *  pass. `gain`: its light. `warmAt`: seconds from the start at which a rain
 *  begins to turn from silver to gold (`warmOver` seconds it takes). */

const FALL_VERT = /* glsl */ `
attribute vec4 aSeed;
uniform float uTime;
uniform vec3 uCentre;  // the camera
uniform float uBox;    // half the side of the cube the fall fills
uniform float uSpeed;
uniform float uLength;
uniform float uWidth;
uniform float uSway;
uniform float uSlant;
uniform float uVary;   // how unlike in size they are: 0 all alike, 1 from a third to the whole
varying vec2 vUv;
varying float vFade;

void main() {
  float girth = mix(1.0, 0.3 + 0.7 * fract(aSeed.w * 7.31 + aSeed.x * 3.17), uVary);
  vec3 p = (aSeed.xyz - 0.5) * 2.0 * uBox;
  p.y -= uTime * uSpeed * (0.7 + 0.6 * aSeed.w);
  p.x += uSlant * uTime * uSpeed + uSway * sin(uTime * (0.35 + 0.5 * aSeed.w) + aSeed.x * 40.0);
  p.z += uSway * cos(uTime * (0.3 + 0.4 * aSeed.w) + aSeed.z * 40.0);
  // Wrapped into the cube round the camera: what leaves it below comes in above.
  vec3 near = mod(p - uCentre + uBox, 2.0 * uBox) - uBox;
  vec4 mv = viewMatrix * vec4(near + uCentre, 1.0);
  // A streak lies along the way it falls and turns its face to the camera.
  vec3 along = normalize((viewMatrix * vec4(uSlant, -1.0, 0.0, 0.0)).xyz);
  vec3 side = cross(along, normalize(mv.xyz));
  float wide = length(side);
  vec3 across = wide > 1e-4 ? side / wide : vec3(1.0, 0.0, 0.0);
  mv.xyz += (along * (position.y * uLength) + across * (position.x * uWidth)) * girth;
  gl_Position = projectionMatrix * mv;
  vUv = position.xy + 0.5;
  // Nothing is seen to cross the cube's faces, and nothing falls into the lens.
  float edge = max(abs(near.x), max(abs(near.y), abs(near.z))) / uBox;
  vFade = smoothstep(1.0, 0.72, edge) * smoothstep(4.0, 16.0, -mv.z) * (0.55 + 0.45 * aSeed.w);
}
`;

const FALL_FRAG = /* glsl */ `
precision highp float;
uniform vec3 uColor;
uniform float uGain;
uniform float uRound; // 1: a flake, 0: a streak
varying vec2 vUv;
varying float vFade;

void main() {
  vec2 q = vUv * 2.0 - 1.0;
  float flake = exp(-5.0 * dot(q, q));
  // A drop: bright at its head (the end it falls toward), thinning away behind it.
  // (Clamped: a power of what interpolation leaves a hair below zero is no number, and the bloom would spread it.)
  float up = clamp(vUv.y, 0.0, 1.0);
  float streak = pow(max(0.0, 1.0 - abs(q.x)), 1.6) * smoothstep(1.0, 0.84, up) * pow(up, 1.4) * 2.2;
  float light = uRound > 0.5 ? flake : streak;
  gl_FragColor = vec4(uColor * light * uGain * vFade, 1.0);
}
`;

const KINDS = {
  snow: { count: 1700, box: 70, speed: 3.4, length: 0.8, width: 0.8, vary: 1, sway: 1.5, slant: 0.05, round: 1, cold: '#bcd9ff', warm: '#bcd9ff', gain: 0.72 },
  rain: { count: 2600, box: 64, speed: 78, length: 4.2, width: 0.07, vary: 0, sway: 0, slant: 0.1, round: 0, cold: '#a9cdfb', warm: '#f9c79a', gain: 0.8 },
  sand: { count: 2400, box: 62, speed: 7, length: 1.3, width: 0.09, vary: 1, sway: 0.9, slant: 4.2, round: 0, cold: '#e9c78d', warm: '#e9c78d', gain: 0.55 },
} as const;

export function Fall({ piece }: { piece: StagePiece }) {
  const mesh = useRef<THREE.InstancedMesh>(null);
  const kind = piece.params?.kind === 'rain' ? KINDS.rain : piece.params?.kind === 'sand' ? KINDS.sand : KINDS.snow;
  const rise = pieceNumber(piece, 'rise', 4);
  const set = pieceNumber(piece, 'set', 4);
  const gain = pieceNumber(piece, 'gain', kind.gain);
  const warmAt = pieceNumber(piece, 'warmAt', -1);
  const warmOver = pieceNumber(piece, 'warmOver', 4);

  const data = useMemo(() => {
    const random = scatter(kind.count * 7 + 3);
    const seed = new Float32Array(kind.count * 4);
    for (let index = 0; index < seed.length; index++) seed[index] = random();
    const geometry = new THREE.PlaneGeometry(1, 1);
    geometry.setAttribute('aSeed', new THREE.InstancedBufferAttribute(seed, 4));
    const material = new THREE.ShaderMaterial({
      vertexShader: FALL_VERT,
      fragmentShader: FALL_FRAG,
      uniforms: {
        uTime: { value: 0 },
        uCentre: { value: new THREE.Vector3() },
        uBox: { value: kind.box },
        uSpeed: { value: kind.speed },
        uLength: { value: kind.length },
        uWidth: { value: kind.width },
        uSway: { value: kind.sway },
        uSlant: { value: kind.slant },
        uVary: { value: kind.vary },
        uRound: { value: kind.round },
        uColor: { value: new THREE.Color(kind.cold) },
        uGain: { value: 0 },
      },
      transparent: true,
      depthTest: false,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      toneMapped: false,
      // A quad laid along the fall is wound the other way round: both faces are drawn.
      side: THREE.DoubleSide,
    });
    return { geometry, material, cold: new THREE.Color(kind.cold), warm: new THREE.Color(kind.warm) };
  }, [kind]);
  const dataRef = useRef(data);
  useLayoutEffect(() => {
    dataRef.current = data;
  }, [data]);
  useEffect(
    () => () => {
      data.geometry.dispose();
      data.material.dispose();
    },
    [data],
  );

  useFrame(({ camera }) => {
    const fall = mesh.current;
    if (!fall) return;
    const since = stage.time - piece.t;
    const shown = stage.active && since >= 0 && stage.time <= piece.until;
    fall.visible = shown;
    if (!shown) return;
    const current = dataRef.current;
    const uniforms = current.material.uniforms;
    uniforms.uTime.value = stage.time;
    (uniforms.uCentre.value as THREE.Vector3).copy(camera.position);
    uniforms.uGain.value = gain * ease(since / rise) * ease((piece.until - stage.time) / set);
    (uniforms.uColor.value as THREE.Color).copy(current.cold).lerp(current.warm, warmAt < 0 ? 0 : ease((since - warmAt) / warmOver));
  });

  return <instancedMesh ref={mesh} args={[data.geometry, data.material, kind.count]} frustumCulled={false} renderOrder={5} visible={false} />;
}
