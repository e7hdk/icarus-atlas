'use client';

import { useCallback, useMemo, useRef } from 'react';
import type { RootState } from '@react-three/fiber';
import * as THREE from 'three';
import { pieceNumber, type StagePiece } from '@/features/dedication/director';
import { stage } from '@/features/dedication/stage';
import type { Dedication } from '@/features/galaxy/dedication';
import type { Vec3 } from '@/features/galaxy/layout';
import { Sprites, ease, type SpriteBuffers } from './Sprites';

/** A balance of light hung on the piece's star: a beam, and a pan under each
 *  end of it. It kindles from the star outward and wavers level, weighing;
 *  then a light in the dedication's colours comes to rest in one pan, and that
 *  pan goes down and stays down. It always faces the camera.
 *
 *  `size`: half the beam's length in world units. `tip`: seconds from the
 *  start at which the light is laid in the pan. */

const BEAM = 41;
const CORD = 9;
const BOWL = 15;
const NEEDLE = 7;
const PAN = 2 * CORD + BOWL;
const COUNT = BEAM + 2 * PAN + NEEDLE + 1;
/** How far the beam goes down on the weighted side, in radians. */
const TILT = 0.36;

export function Scales({ piece, positions, dedication }: { piece: StagePiece; positions: Map<string, Vec3>; dedication: Dedication }) {
  const size = pieceNumber(piece, 'size', 15);
  const tip = pieceNumber(piece, 'tip', 4);

  const scene = useMemo(
    () => ({
      pivot: new THREE.Vector3(...(positions.get(piece.ids[0]) ?? [0, 0, 0])),
      pale: new THREE.Color('#fde68a'),
      gold: new THREE.Color('#f7c873'),
      weight: new THREE.Color(dedication.color),
    }),
    [piece, positions, dedication.color],
  );
  const right = useRef(new THREE.Vector3());
  const up = useRef(new THREE.Vector3());

  const write = useCallback(
    (buffers: SpriteBuffers, { camera }: RootState): boolean => {
      const since = stage.time - piece.t;
      if (!stage.active || since < 0 || stage.time > piece.until) return false;
      const across = right.current.set(1, 0, 0).applyQuaternion(camera.quaternion);
      const over = up.current.set(0, 1, 0).applyQuaternion(camera.quaternion);
      const kindled = since / 1.8;
      const leaving = ease((piece.until - stage.time) / 1.4);
      // Level and wavering while it weighs; then it goes down on the right, past
      // its rest and back to it, and the wavering dies.
      const laid = since - tip;
      const settle = laid <= 0 ? 0 : 1 - Math.exp(-laid * 2.1) * Math.cos(laid * 4.4);
      const waver = 0.045 * Math.sin(since * 1.7) * (1 - ease(laid / 1.2));
      const angle = waver - TILT * settle;
      const cos = Math.cos(angle);
      const sin = Math.sin(angle);

      let index = 0;
      /** A bead at (`x`, `y`) of the balance's own plane, in world units from the pivot. */
      const bead = (x: number, y: number, from: number, colour: THREE.Color, light: number, girth: number) => {
        const at = index * 3;
        // The balance kindles from its pivot outward.
        const lit = ease((kindled - from) * 3) * leaving * light;
        buffers.position[at] = scene.pivot.x + across.x * x + over.x * y;
        buffers.position[at + 1] = scene.pivot.y + across.y * x + over.y * y;
        buffers.position[at + 2] = scene.pivot.z + across.z * x + over.z * y;
        buffers.color[at] = colour.r * lit;
        buffers.color[at + 1] = colour.g * lit;
        buffers.color[at + 2] = colour.b * lit;
        buffers.size[index] = lit > 0.002 ? girth : 0;
        index++;
      };

      for (let step = 0; step < BEAM; step++) {
        const along = (step / (BEAM - 1)) * 2 - 1;
        bead(along * size * cos, along * size * sin, Math.abs(along) * 0.45, scene.pale, 1.35, 0.95);
      }
      for (const side of [-1, 1]) {
        // A pan hangs straight down from its end of the beam, however the beam leans.
        const endX = side * size * cos;
        const endY = side * size * sin;
        const drop = size * 0.62;
        const half = size * 0.36;
        for (const edge of [-1, 1]) {
          for (let step = 1; step <= CORD; step++) {
            const down = step / CORD;
            bead(endX + edge * half * down, endY - drop * down, 0.5 + 0.25 * down, scene.gold, 0.8, 0.6);
          }
        }
        for (let step = 0; step < BOWL; step++) {
          const round = (step / (BOWL - 1)) * 2 - 1;
          bead(endX + round * half, endY - drop - size * 0.13 * (1 - round * round), 0.8, scene.gold, 1.2, 0.85);
        }
      }
      // The needle under the pivot, which leans as the beam leans.
      for (let step = 1; step <= NEEDLE; step++) {
        const down = (step / NEEDLE) * size * 0.3;
        bead(down * sin, -down * cos, 0.1, scene.pale, 0.9, 0.55);
      }
      // What is weighed: a light laid in the right-hand pan.
      const weightAt = ease((since - tip + 1.1) / 1.1);
      const shimmer = 1 + 0.12 * Math.sin(stage.time * 2.3);
      bead(size * cos, size * sin - size * 0.62 - size * 0.06 + size * 0.5 * (1 - weightAt), 0, scene.weight, 3.4 * weightAt * shimmer, 2.7);
      return leaving > 0.002;
    },
    [piece, scene, size, tip],
  );

  return <Sprites count={COUNT} order={5} write={write} />;
}
