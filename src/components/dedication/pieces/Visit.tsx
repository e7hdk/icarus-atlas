'use client';

import { useCallback, useEffect, useLayoutEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { PSF_FRAG, PSF_VERT } from '@/components/galaxy/shaders/psfStar';
import { heartbeat, pieceNumber, type StagePiece } from '@/features/dedication/director';
import { stage } from '@/features/dedication/stage';
import type { Dedication } from '@/features/galaxy/dedication';
import type { Vec3 } from '@/features/galaxy/layout';
import { guestPlace } from './Guest';
import { Sprites, ease, type SpriteBuffers } from './Sprites';

/** A light in the dedication's own colours that leaves the piece's star and
 *  comes down to a guest (Guest.tsx, placed by the same `dx`, `dy`, `dz`). It
 *  sets out slowly, crosses the whole way, and comes to rest beside the guest
 *  (`sx`, `sy`, `sz` from the guest's place), where it stays, its heart
 *  beating. The way it came stays lit behind it: a road between the two.
 *
 *  `travel`: seconds the way takes. `beat`: heartbeats a second once it has
 *  come (0: none). `light`: its radiance. */

const STEP = 2.2;

export function Visit({ piece, positions, dedication }: { piece: StagePiece; positions: Map<string, Vec3>; dedication: Dedication }) {
  const mesh = useRef<THREE.InstancedMesh>(null);
  const travel = pieceNumber(piece, 'travel', 30);
  const beat = pieceNumber(piece, 'beat', 1);
  const light = pieceNumber(piece, 'light', 1.5);

  const data = useMemo(() => {
    const tint = new THREE.Color(dedication.color);
    const dyn = new Float32Array(4);
    const geometry = new THREE.PlaneGeometry(1, 1);
    geometry.setAttribute('aColor', new THREE.InstancedBufferAttribute(new Float32Array([tint.r, tint.g, tint.b]), 3));
    geometry.setAttribute('aSize', new THREE.InstancedBufferAttribute(new Float32Array([0.96]), 1));
    geometry.setAttribute('aDyn', new THREE.InstancedBufferAttribute(dyn, 4).setUsage(THREE.DynamicDrawUsage));
    const material = new THREE.ShaderMaterial({
      vertexShader: PSF_VERT,
      fragmentShader: PSF_FRAG,
      uniforms: { uViewportHeight: { value: 1 }, uPixelRatio: { value: 1 } },
      transparent: true,
      depthTest: false,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    return { dyn, geometry, material };
  }, [dedication.color]);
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

  const scene = useMemo(() => {
    const from = new THREE.Vector3(...(positions.get(piece.ids[0]) ?? [0, 0, 0]));
    const seat = guestPlace(piece, positions).add(new THREE.Vector3(pieceNumber(piece, 'sx', 0), pieceNumber(piece, 'sy', 3.4), pieceNumber(piece, 'sz', 0)));
    return {
      from,
      way: seat.clone().sub(from),
      lights: Math.max(8, Math.ceil(from.distanceTo(seat) / STEP)),
      rose: new THREE.Color(dedication.from),
      gold: new THREE.Color(dedication.to),
    };
  }, [piece, positions, dedication.from, dedication.to]);
  const matrix = useRef(new THREE.Matrix4());

  /** How much of the way is behind it, `since` seconds after it set out. */
  const come = useCallback((since: number) => ease(since / travel), [travel]);

  useFrame(({ gl, size }) => {
    const star = mesh.current;
    if (!star) return;
    const since = stage.time - piece.t;
    const shown = stage.active && since >= 0 && stage.time <= piece.until;
    star.visible = shown;
    if (!shown) return;
    const current = dataRef.current;
    const along = come(since);
    star.setMatrixAt(0, matrix.current.makeTranslation(scene.from.x + scene.way.x * along, scene.from.y + scene.way.y * along, scene.from.z + scene.way.z * along));
    star.instanceMatrix.needsUpdate = true;
    // It gathers out of the star it leaves; once it has come, its heart is seen.
    const presence = ease(since / 2.2) * ease((piece.until - stage.time) / 1.6);
    const arrived = since - travel;
    const throb = beat > 0 && arrived > 0 ? Math.min(1, arrived / 0.5) * heartbeat(arrived * beat) : 0;
    const breath = 1 + 0.07 * Math.sin(stage.time * 1.7);
    current.dyn[0] = (0.6 + 0.4 * presence) * (1 + 0.3 * throb);
    current.dyn[1] = light * presence * breath * (1 + 0.75 * throb);
    current.dyn[2] = 0.45 * presence;
    current.dyn[3] = 0;
    (current.geometry.getAttribute('aDyn') as THREE.BufferAttribute).needsUpdate = true;
    const ratio = gl.getPixelRatio();
    current.material.uniforms.uPixelRatio.value = ratio;
    current.material.uniforms.uViewportHeight.value = size.height * ratio;
  });

  const write = useCallback(
    (buffers: SpriteBuffers): boolean => {
      const since = stage.time - piece.t;
      if (!stage.active || since < 0 || stage.time > piece.until) return false;
      const leaving = ease((piece.until - stage.time) / 1.6);
      const along = come(since);
      // A glint that runs down the road again and again, the way it came.
      const glint = ((since * 0.14) % 1) * along;
      for (let index = 0; index < scene.lights; index++) {
        const part = index / (scene.lights - 1);
        const at = index * 3;
        if (part > along) {
          buffers.size[index] = 0;
          buffers.color[at] = buffers.color[at + 1] = buffers.color[at + 2] = 0;
          continue;
        }
        buffers.position[at] = scene.from.x + scene.way.x * part;
        buffers.position[at + 1] = scene.from.y + scene.way.y * part;
        buffers.position[at + 2] = scene.from.z + scene.way.z * part;
        const behind = ((along - part) * scene.lights) / 3.2;
        const fromGlint = ((part - glint) * scene.lights) / 2.6;
        const wake = Math.exp(-behind * behind);
        const spark = Math.exp(-fromGlint * fromGlint);
        // Rose where it was laid first, gold where it has just been laid.
        const fresh = part / Math.max(along, 1e-3);
        const glow = (0.62 + 0.7 * spark + 1.5 * wake) * leaving;
        buffers.color[at] = (scene.rose.r + (scene.gold.r - scene.rose.r) * fresh) * glow;
        buffers.color[at + 1] = (scene.rose.g + (scene.gold.g - scene.rose.g) * fresh) * glow;
        buffers.color[at + 2] = (scene.rose.b + (scene.gold.b - scene.rose.b) * fresh) * glow;
        buffers.size[index] = 0.8 + 0.5 * wake + 0.3 * spark;
      }
      return leaving > 0.002;
    },
    [piece, scene, come],
  );

  return (
    <>
      <Sprites count={scene.lights} order={4} write={write} />
      <instancedMesh ref={mesh} args={[data.geometry, data.material, 1]} frustumCulled={false} renderOrder={5} visible={false} />
    </>
  );
}
