'use client';

import { useCallback, useMemo } from 'react';
import * as THREE from 'three';
import { pieceNumber, type StagePiece } from '@/features/dedication/director';
import { stage } from '@/features/dedication/stage';
import type { Vec3 } from '@/features/galaxy/layout';
import { Front } from './Front';
import { Sprites, ease, scatter, type SpriteBuffers } from './Sprites';

/** The stars the piece names after its first, turned to stone: a grey front
 *  runs out from the first, and where each star stood as it passes a stone
 *  stands, which gives back a little light and makes none. The score puts the
 *  same stars out in the same time, nearest first. The stones stay while the
 *  piece lasts.
 *
 *  `over`: seconds the front takes to reach the farthest star. `set`: seconds
 *  the stones take to go at the end. `size`: a stone's girth in world units. */

const STONE = new THREE.Color('#939bb0');
const CHILL = new THREE.Color('#cfd8f0');

export function Petrify({ piece, positions }: { piece: StagePiece; positions: Map<string, Vec3> }) {
  const over = pieceNumber(piece, 'over', 3.2);
  const set = pieceNumber(piece, 'set', 3);
  const size = pieceNumber(piece, 'size', 2.3);

  const scene = useMemo(() => {
    const centre = new THREE.Vector3(...(positions.get(piece.ids[0]) ?? [0, 0, 0]));
    const stars = piece.ids.slice(1).flatMap((id) => {
      const at = positions.get(id);
      return at ? [at] : [];
    });
    let farthest = 1e-6;
    const distance = stars.map(([x, y, z]) => {
      const away = Math.hypot(x - centre.x, y - centre.y, z - centre.z);
      farthest = Math.max(farthest, away);
      return away;
    });
    const random = scatter(907);
    // When the front reaches each star (director.ts, `order: 'near'`), and a little of its own.
    const own = new Float32Array(stars.length * 2);
    stars.forEach((_, index) => {
      own[index * 2] = (distance[index] / farthest) * over;
      own[index * 2 + 1] = random();
    });
    return { centre, farthest, stars, own };
  }, [piece, positions, over]);

  const write = useCallback(
    (buffers: SpriteBuffers): boolean => {
      const since = stage.time - piece.t;
      if (!stage.active || since < 0 || stage.time > piece.until) return false;
      const leaving = ease((piece.until - stage.time) / set);
      for (let index = 0; index < scene.stars.length; index++) {
        const at = index * 3;
        const turned = since - scene.own[index * 2];
        if (turned < 0) {
          buffers.size[index] = 0;
          buffers.color[at] = buffers.color[at + 1] = buffers.color[at + 2] = 0;
          continue;
        }
        const seed = scene.own[index * 2 + 1];
        const [x, y, z] = scene.stars[index];
        buffers.position[at] = x;
        buffers.position[at + 1] = y;
        buffers.position[at + 2] = z;
        // A pale flash as it turns, and then the stone: under the knee, so it never glows.
        const chill = Math.exp(-turned / 0.3);
        const light = (0.9 * chill + (0.3 + 0.2 * seed) * ease(turned / 0.5)) * leaving;
        buffers.color[at] = (STONE.r + (CHILL.r - STONE.r) * chill) * light;
        buffers.color[at + 1] = (STONE.g + (CHILL.g - STONE.g) * chill) * light;
        buffers.color[at + 2] = (STONE.b + (CHILL.b - STONE.b) * chill) * light;
        buffers.size[index] = size * (0.75 + 0.5 * seed);
      }
      return leaving > 0.002;
    },
    [piece, scene, set, size],
  );

  return (
    <>
      <Front piece={piece} centre={scene.centre} reach={scene.farthest} over={over} color="#aeb7cf" gain={0.6} width={0.006} />
      <Sprites count={Math.max(1, scene.stars.length)} order={3} write={write} />
    </>
  );
}
