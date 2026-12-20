'use client';

import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import type { StagePiece } from '@/features/dedication/director';
import { stage } from '@/features/dedication/stage';
import type { Vec3 } from '@/features/galaxy/layout';

/** One ring that runs outward across the plane of the disc from a centre: the
 *  front of whatever a piece sends through the sky (Shatter, Petrify). It is
 *  `over` seconds on its way to `reach`, and gone when it has come there. */

const FRONT_VERT = /* glsl */ `
varying vec2 vP;
void main() {
  vP = position.xy * 2.0;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`;

const FRONT_FRAG = /* glsl */ `
precision highp float;
varying vec2 vP;
uniform float uFront; // the ring's radius, 1 at the farthest star
uniform float uWidth;
uniform float uGain;
uniform vec3 uColor;
void main() {
  float r = length(vP);
  float ring = uFront > 0.0 && uFront < 1.0 ? exp(-pow((r - uFront) / (uWidth * (0.4 + uFront)), 2.0)) : 0.0;
  // What the front has passed keeps a little of its light for a moment: a thin wake, never a filled disc.
  float wake = r < uFront && uFront < 1.0 ? 0.06 * exp(-(uFront - r) / (uWidth * 7.0)) : 0.0;
  gl_FragColor = vec4(uColor * (ring + wake) * uGain * (1.0 - uFront * uFront), 1.0);
}
`;

/** The farthest of `positions` from `centre`. */
export function reachFrom(centre: THREE.Vector3, positions: Map<string, Vec3>): number {
  let reach = 1;
  for (const [x, y, z] of positions.values()) reach = Math.max(reach, Math.hypot(x - centre.x, y - centre.y, z - centre.z));
  return reach;
}

export function Front({
  piece,
  centre,
  reach,
  over,
  color,
  gain = 0.8,
  width = 0.005,
}: {
  piece: StagePiece;
  centre: THREE.Vector3;
  reach: number;
  over: number;
  color: string;
  gain?: number;
  width?: number;
}) {
  const mesh = useRef<THREE.Mesh>(null);
  const light = useRef<THREE.ShaderMaterial>(null);
  const args = useMemo(
    (): [THREE.ShaderMaterialParameters] => [
      {
        vertexShader: FRONT_VERT,
        fragmentShader: FRONT_FRAG,
        uniforms: { uFront: { value: 0 }, uWidth: { value: width }, uGain: { value: 0 }, uColor: { value: new THREE.Color(color) } },
        transparent: true,
        depthTest: false,
        depthWrite: false,
        side: THREE.DoubleSide,
        blending: THREE.AdditiveBlending,
        toneMapped: false,
      },
    ],
    [color, width],
  );

  useFrame(() => {
    const plane = mesh.current;
    if (!plane || !light.current) return;
    const since = stage.time - piece.t;
    const shown = stage.active && since >= 0 && since <= over && stage.time <= piece.until;
    plane.visible = shown;
    if (!shown) return;
    light.current.uniforms.uFront.value = since / over;
    light.current.uniforms.uGain.value = gain * Math.min(1, since / 0.25);
  });

  return (
    <mesh ref={mesh} position={centre} rotation={[-Math.PI / 2, 0, 0]} scale={reach * 2} renderOrder={4} frustumCulled={false} visible={false}>
      <planeGeometry args={[1, 1]} />
      <shaderMaterial ref={light} args={args} />
    </mesh>
  );
}
