'use client';

import { useCallback, useMemo, useRef } from 'react';
import { useFrame, type RootState } from '@react-three/fiber';
import * as THREE from 'three';
import { pieceNumber, type StagePiece } from '@/features/dedication/director';
import { stage } from '@/features/dedication/stage';
import type { Dedication } from '@/features/galaxy/dedication';
import type { Vec3 } from '@/features/galaxy/layout';
import { Sprites, ease, scatter, type SpriteBuffers } from './Sprites';

/** Ice on the piece's star: a crystal of six arms that grows out of the star
 *  and holds it, cold and still. In time it cracks, a line of light running
 *  through it; and then it melts, its arms drawing back while drops fall from
 *  them, and the star's own colours come through.
 *
 *  Seconds from the piece's start: `grow` (how long the crystal takes to
 *  stand), `crack` (the crack runs), `melt` (the thaw begins; `thaw` seconds it
 *  takes). `size`: the crystal's reach in world units. */

const FROST_VERT = /* glsl */ `
varying vec2 vP;
void main() {
  vP = position.xy * 2.0;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`;

const FROST_FRAG = /* glsl */ `
precision highp float;
varying vec2 vP;
uniform float uTime;
uniform float uGrow;    // 0: no ice, 1: the whole crystal
uniform float uCrack;   // 0: whole, 1: cracked through
uniform float uFlash;   // the crack as it runs
uniform float uMelt;    // 0: frozen, 1: gone
uniform float uGain;
uniform vec3 uWarm;     // what comes through as it thaws

const float SIXTH = 1.0471976;
const vec3 ICE = vec3(0.50, 0.80, 1.0);
const vec3 RIME = vec3(0.86, 0.95, 1.0);

float bar(float across, float width) { return exp(-pow(across / width, 2.0)); }

void main() {
  float r = length(vP);
  float a = atan(vP.y, vP.x) + 0.5236;
  // Folded onto the nearest of six arms: x runs out along it, y across it.
  float sector = floor(a / SIXTH + 0.5);
  float fold = a - sector * SIXTH;
  vec2 q = r * vec2(cos(fold), sin(fold));

  float reach = 0.9 * uGrow * (1.0 - 0.82 * uMelt);
  float arm = bar(q.y, 0.011 + 0.006 * (1.0 - q.x)) * smoothstep(0.0, 0.07, q.x) * smoothstep(reach, reach - 0.07, q.x);

  // The barbs: pairs set along each arm at sixty degrees, shorter toward the tip.
  float barbs = 0.0;
  for (int i = 1; i <= 5; i++) {
    float f = float(i) / 6.0;
    float x0 = 0.9 * f;
    float len = (0.3 - 0.21 * f) * smoothstep(x0, x0 + 0.16, reach);
    vec2 d = vec2(q.x - x0, abs(q.y));
    vec2 b = vec2(0.5 * d.x + 0.866 * d.y, -0.866 * d.x + 0.5 * d.y);
    barbs += bar(b.y, 0.008) * step(0.0, b.x) * smoothstep(len, len - 0.035, b.x);
  }

  // A six-sided plate round the star, and its echo further out.
  float hex = r * cos(0.5236 - abs(fold)) / 0.866;
  float plate = bar(hex - 0.19 * uGrow, 0.008) + 0.55 * bar(hex - 0.36 * uGrow, 0.006) * smoothstep(0.5, 0.75, uGrow);
  plate *= 1.0 - uMelt;

  float glitter = 0.72 + 0.28 * sin(q.x * 54.0 - uTime * 1.1 + sector * 1.7) * sin(uTime * 0.7 + sector * 2.3 + q.x * 9.0);
  float ice = (arm * 1.5 + barbs * 0.95 + plate * 0.8) * glitter;

  // The cold itself: a pale breath round the star.
  float breath = 0.3 * exp(-r * 4.6) * uGrow * (1.0 - uMelt);

  // The crack: one jagged line through the whole crystal, off the arms' axes.
  float along = vP.x * 0.89 + vP.y * 0.454;
  float off = -vP.x * 0.454 + vP.y * 0.89;
  float jag = 0.035 * sin(along * 23.0) + 0.02 * sin(along * 57.0 + 1.3);
  float run = smoothstep(uCrack * 1.9 - 0.95, uCrack * 1.9 - 1.05, along);
  float crack = bar(off - jag, 0.007) * smoothstep(0.92, 0.7, abs(along)) * run * (1.0 - uMelt);

  vec3 tint = mix(ICE, RIME, clamp(arm + plate, 0.0, 1.0));
  tint = mix(tint, uWarm, uMelt * 0.8);
  vec3 light = tint * (ice + breath) + RIME * crack * (0.5 * uCrack + 3.2 * uFlash);
  gl_FragColor = vec4(light * uGain, 1.0);
}
`;

const DROPS = 44;

export function Frost({ piece, positions, dedication }: { piece: StagePiece; positions: Map<string, Vec3>; dedication: Dedication }) {
  const mesh = useRef<THREE.Mesh>(null);
  const light = useRef<THREE.ShaderMaterial>(null);
  const size = pieceNumber(piece, 'size', 13);
  const grow = pieceNumber(piece, 'grow', 8);
  const crackAt = pieceNumber(piece, 'crack', Infinity);
  const meltAt = pieceNumber(piece, 'melt', Infinity);
  const thaw = pieceNumber(piece, 'thaw', 6);

  const scene = useMemo(() => {
    const random = scatter(71);
    // Where each drop lets go: an arm, how far out along it, when in the thaw, and a little of its own.
    const drops = new Float32Array(DROPS * 4);
    for (let index = 0; index < DROPS; index++) {
      drops[index * 4] = Math.floor(random() * 6);
      drops[index * 4 + 1] = 0.25 + 0.7 * random();
      drops[index * 4 + 2] = random();
      drops[index * 4 + 3] = random();
    }
    return { centre: new THREE.Vector3(...(positions.get(piece.ids[0]) ?? [0, 0, 0])), drops };
  }, [piece, positions]);

  const args = useMemo(
    (): [THREE.ShaderMaterialParameters] => [
      {
        vertexShader: FROST_VERT,
        fragmentShader: FROST_FRAG,
        uniforms: {
          uTime: { value: 0 },
          uGrow: { value: 0 },
          uCrack: { value: 0 },
          uFlash: { value: 0 },
          uMelt: { value: 0 },
          uGain: { value: 0 },
          uWarm: { value: new THREE.Color(dedication.color) },
        },
        transparent: true,
        depthTest: false,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        toneMapped: false,
      },
    ],
    [dedication.color],
  );

  useFrame(({ camera }) => {
    const crystal = mesh.current;
    if (!crystal || !light.current) return;
    const since = stage.time - piece.t;
    const shown = stage.active && since >= 0 && stage.time <= piece.until;
    crystal.visible = shown;
    if (!shown) return;
    crystal.quaternion.copy(camera.quaternion);
    const uniforms = light.current.uniforms;
    const cracked = since - crackAt;
    uniforms.uTime.value = stage.time;
    uniforms.uGrow.value = ease(since / grow);
    uniforms.uCrack.value = ease(cracked / 0.9);
    uniforms.uFlash.value = cracked > 0 ? Math.exp(-cracked / 0.7) : 0;
    uniforms.uMelt.value = ease((since - meltAt) / thaw);
    uniforms.uGain.value = ease(since / 1.5) * ease((piece.until - stage.time) / 1.5);
  });

  const right = useRef(new THREE.Vector3());
  const up = useRef(new THREE.Vector3());
  const drops = useCallback(
    (buffers: SpriteBuffers, { camera }: RootState): boolean => {
      const melting = stage.time - piece.t - meltAt;
      if (!stage.active || melting < 0 || stage.time > piece.until) return false;
      const across = right.current.set(1, 0, 0).applyQuaternion(camera.quaternion);
      const over = up.current.set(0, 1, 0).applyQuaternion(camera.quaternion);
      let any = false;
      for (let index = 0; index < DROPS; index++) {
        const at = index * 3;
        const seed = index * 4;
        // Each lets go at its own moment of the thaw, hangs an instant, and falls.
        const fallen = melting - scene.drops[seed + 2] * thaw * 0.9;
        const life = 1.5 + scene.drops[seed + 3];
        if (fallen < 0 || fallen > life) {
          buffers.size[index] = 0;
          buffers.color[at] = buffers.color[at + 1] = buffers.color[at + 2] = 0;
          continue;
        }
        const angle = -Math.PI / 6 + (scene.drops[seed] * Math.PI) / 3;
        const out = scene.drops[seed + 1] * size * 0.9;
        const drop = 0.5 * 9 * Math.max(0, fallen - 0.25) ** 2;
        const x = Math.cos(angle) * out;
        const y = Math.sin(angle) * out;
        buffers.position[at] = scene.centre.x + across.x * x + over.x * y;
        buffers.position[at + 1] = scene.centre.y + across.y * x + over.y * y - drop;
        buffers.position[at + 2] = scene.centre.z + across.z * x + over.z * y;
        const glow = 1.5 * ease(fallen / 0.25) * (1 - fallen / life) ** 1.3;
        buffers.color[at] = 0.72 * glow;
        buffers.color[at + 1] = 0.9 * glow;
        buffers.color[at + 2] = 1.0 * glow;
        buffers.size[index] = 0.42 + 0.22 * scene.drops[seed + 3];
        any = true;
      }
      return any;
    },
    [piece, scene, size, meltAt, thaw],
  );

  return (
    <>
      <mesh ref={mesh} position={scene.centre} scale={size * 2} renderOrder={6} frustumCulled={false} visible={false}>
        <planeGeometry args={[1, 1]} />
        <shaderMaterial ref={light} args={args} />
      </mesh>
      <Sprites count={DROPS} write={drops} />
    </>
  );
}
