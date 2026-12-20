'use client';

import { useCallback, useMemo, useRef } from 'react';
import type { RootState } from '@react-three/fiber';
import * as THREE from 'three';
import { pieceNumber, type StagePiece } from '@/features/dedication/director';
import { stage } from '@/features/dedication/stage';
import type { Vec3 } from '@/features/galaxy/layout';
import { Sprites, ease, scatter, type SpriteBuffers } from './Sprites';

/** Snakes for hair, about the piece's star: they grow out of it, each a chain
 *  of scales that tapers to a head, and they never lie still: a wave runs down
 *  each from root to head, and now and then a tongue flickers. They always
 *  face the camera, and spread upward and aside, as hair does.
 *
 *  `size`: how far the longest reaches, in world units. `rise`, `set`: seconds
 *  they take to grow and to go. */

const SNAKES = 11;
const LINKS = 20;
const COUNT = SNAKES * (LINKS + 1);

const SCALE = new THREE.Color('#2fbf8f');
const BELLY = new THREE.Color('#b7f36a');
const HEAD = new THREE.Color('#f1ffc4');
const TONGUE = new THREE.Color('#ff5a6a');

export function Serpents({ piece, positions }: { piece: StagePiece; positions: Map<string, Vec3> }) {
  const size = pieceNumber(piece, 'size', 12);
  const rise = pieceNumber(piece, 'rise', 1.6);
  const set = pieceNumber(piece, 'set', 2);

  const scene = useMemo(() => {
    const random = scatter(1723);
    // Each snake: where on the head it grows, how long it is, and its own measure.
    const snakes = new Float32Array(SNAKES * 4);
    for (let snake = 0; snake < SNAKES; snake++) {
      // From a little under the brow on one side, over the crown, to the other.
      snakes[snake * 4] = (-0.16 + (1.32 * (snake + 0.5 + (random() - 0.5) * 0.5)) / SNAKES) * Math.PI;
      snakes[snake * 4 + 1] = 0.62 + 0.38 * random();
      snakes[snake * 4 + 2] = random() * Math.PI * 2;
      snakes[snake * 4 + 3] = random();
    }
    return { crown: new THREE.Vector3(...(positions.get(piece.ids[0]) ?? [0, 0, 0])), snakes };
  }, [piece, positions]);
  const right = useRef(new THREE.Vector3());
  const up = useRef(new THREE.Vector3());
  const mixed = useRef(new THREE.Color());

  const write = useCallback(
    (buffers: SpriteBuffers, { camera }: RootState): boolean => {
      const since = stage.time - piece.t;
      if (!stage.active || since < 0 || stage.time > piece.until) return false;
      const across = right.current.set(1, 0, 0).applyQuaternion(camera.quaternion);
      const over = up.current.set(0, 1, 0).applyQuaternion(camera.quaternion);
      const leaving = ease((piece.until - stage.time) / set);
      const colour = mixed.current;

      let index = 0;
      const put = (x: number, y: number, light: number, girth: number) => {
        const at = index * 3;
        buffers.position[at] = scene.crown.x + across.x * x + over.x * y;
        buffers.position[at + 1] = scene.crown.y + across.y * x + over.y * y;
        buffers.position[at + 2] = scene.crown.z + across.z * x + over.z * y;
        buffers.color[at] = colour.r * light;
        buffers.color[at + 1] = colour.g * light;
        buffers.color[at + 2] = colour.b * light;
        buffers.size[index] = light > 0.002 ? girth : 0;
        index++;
      };

      for (let snake = 0; snake < SNAKES; snake++) {
        const own = scene.snakes[snake * 4 + 3];
        const phase = scene.snakes[snake * 4 + 2];
        // The snakes grow one after another, and the whole of each sways where it grows.
        const grown = ease((since - own * rise * 0.6) / rise);
        const reach = size * scene.snakes[snake * 4 + 1] * grown;
        const bearing = scene.snakes[snake * 4] + 0.2 * Math.sin(since * 0.7 + phase);
        let headX = 0;
        let headY = 0;
        let aimX = 0;
        let aimY = 1;
        for (let link = 0; link < LINKS; link++) {
          const part = link / (LINKS - 1);
          // The body turns as it goes: it sets out along its bearing and curls, more toward the head.
          const turn = bearing + (0.5 * Math.sin(since * 0.9 + phase * 2) + 0.35 * Math.sin(phase * 3)) * part * part;
          const wave = size * 0.1 * part ** 0.7 * Math.sin(part * 8.2 - since * 3.4 + phase);
          const out = size * 0.07 + reach * part;
          const x = Math.cos(turn) * out - Math.sin(turn) * wave;
          const y = Math.sin(turn) * out + Math.cos(turn) * wave;
          const head = link === LINKS - 1;
          if (head) {
            aimX = x - headX;
            aimY = y - headY;
          }
          headX = x;
          headY = y;
          // Scales: the light runs in bands down the body.
          const band = 0.5 + 0.5 * Math.sin(part * 26 - since * 1.2 + phase);
          if (head) colour.copy(HEAD);
          else colour.copy(SCALE).lerp(BELLY, band * 0.7);
          put(x, y, (head ? 2 : 0.5 + 0.55 * band) * grown * leaving, size * (head ? 0.085 : 0.075 - 0.04 * part));
        }
        // The tongue: out for a moment, past the head, the way the head points.
        const flick = Math.max(0, Math.sin(since * 2.6 + phase * 5) - 0.72) / 0.28;
        const aim = Math.hypot(aimX, aimY) || 1;
        colour.copy(TONGUE);
        put(headX + (aimX / aim) * size * 0.07, headY + (aimY / aim) * size * 0.07, 1.5 * flick * grown * leaving, size * 0.032);
      }
      return leaving > 0.002;
    },
    [piece, scene, size, rise, set],
  );

  return <Sprites count={COUNT} order={5} write={write} />;
}
