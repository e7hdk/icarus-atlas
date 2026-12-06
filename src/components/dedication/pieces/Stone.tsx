'use client';

import { useCallback, useMemo, useRef } from 'react';
import type { RootState } from '@react-three/fiber';
import * as THREE from 'three';
import { pieceNumber, type StagePiece } from '@/features/dedication/director';
import { stage } from '@/features/dedication/stage';
import type { Vec3 } from '@/features/galaxy/layout';
import { Sprites, ease, scatter, type SpriteBuffers } from './Sprites';

/** A stone and a slope, beside the piece's star: the stone is heaved up the
 *  slope, almost to its top, and rolls back to where it began; and again. The
 *  star does the heaving: the score beats it to the same measure (`rate`
 *  heaves a second, the long pull and the letting go of a `heave` pulse). It
 *  always faces the camera.
 *
 *  `size`: the stone's radius in world units. `climb`: how far up the slope it
 *  is brought, in world units. */

const GRAINS = 58;
const SLOPE = 34;
/** The slope's rise, in radians. */
const STEEP = 1.0;

const ROCK = new THREE.Color('#aab2c8');
const DUST = new THREE.Color('#6f7890');

export function Stone({ piece, positions }: { piece: StagePiece; positions: Map<string, Vec3> }) {
  const size = pieceNumber(piece, 'size', 3.4);
  const climb = pieceNumber(piece, 'climb', 24);
  const rate = pieceNumber(piece, 'rate', 0.5);

  const scene = useMemo(() => {
    const random = scatter(331);
    // The stone's grains: an uneven round, more of them at its rim.
    const grains = new Float32Array(GRAINS * 3);
    for (let index = 0; index < GRAINS; index++) {
      const angle = random() * Math.PI * 2;
      const out = Math.sqrt(random()) * (0.82 + 0.18 * Math.sin(angle * 3 + 1));
      grains[index * 3] = Math.cos(angle) * out;
      grains[index * 3 + 1] = Math.sin(angle) * out;
      grains[index * 3 + 2] = random();
    }
    return { foot: new THREE.Vector3(...(positions.get(piece.ids[0]) ?? [0, 0, 0])), grains };
  }, [piece, positions]);
  const right = useRef(new THREE.Vector3());
  const up = useRef(new THREE.Vector3());

  const write = useCallback(
    (buffers: SpriteBuffers, { camera }: RootState): boolean => {
      const since = stage.time - piece.t;
      if (!stage.active || since < 0 || stage.time > piece.until) return false;
      const across = right.current.set(1, 0, 0).applyQuaternion(camera.quaternion);
      const over = up.current.set(0, 1, 0).applyQuaternion(camera.quaternion);
      const shown = ease(since / 1.2) * ease((piece.until - stage.time) / 1.4);
      // One heave: up through most of the beat, slower as the top nears; then back, faster than it came.
      const beat = since * rate;
      const phase = beat - Math.floor(beat);
      const raised = phase < 0.72 ? Math.sin((Math.PI / 2) * (phase / 0.72)) ** 0.8 : 1 - ((phase - 0.72) / 0.28) ** 2;
      const way = climb * (0.08 + 0.92 * raised);
      const rolled = -way / size;
      const cos = Math.cos(STEEP);
      const sin = Math.sin(STEEP);

      let index = 0;
      const put = (x: number, y: number, colour: THREE.Color, light: number, girth: number) => {
        const at = index * 3;
        buffers.position[at] = scene.foot.x + across.x * x + over.x * y;
        buffers.position[at + 1] = scene.foot.y + across.y * x + over.y * y;
        buffers.position[at + 2] = scene.foot.z + across.z * x + over.z * y;
        buffers.color[at] = colour.r * light;
        buffers.color[at + 1] = colour.g * light;
        buffers.color[at + 2] = colour.b * light;
        buffers.size[index] = girth;
        index++;
      };

      // The slope, from below the star up past where the stone turns back.
      for (let step = 0; step < SLOPE; step++) {
        const along = -size * 2 + (step / (SLOPE - 1)) * (climb + size * 5);
        const fade = Math.min(1, step / 5, (SLOPE - 1 - step) / 5);
        put(along * cos + size * sin, along * sin - size * cos, DUST, 0.5 * fade * shown, 0.5);
      }
      // The stone: it rests on the slope and turns as it travels.
      const centreX = (size * 1.6 + way) * cos;
      const centreY = (size * 1.6 + way) * sin;
      const turnCos = Math.cos(rolled);
      const turnSin = Math.sin(rolled);
      for (let grain = 0; grain < GRAINS; grain++) {
        const gx = scene.grains[grain * 3] * size;
        const gy = scene.grains[grain * 3 + 1] * size;
        const seed = scene.grains[grain * 3 + 2];
        put(centreX + gx * turnCos - gy * turnSin, centreY + gx * turnSin + gy * turnCos, ROCK, (0.55 + 0.5 * seed) * shown, 0.9 + 0.7 * seed);
      }
      return shown > 0.002;
    },
    [piece, scene, size, climb, rate],
  );

  return <Sprites count={SLOPE + GRAINS} order={5} write={write} />;
}
