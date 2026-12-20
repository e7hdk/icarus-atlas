'use client';

import { useCallback, useMemo } from 'react';
import * as THREE from 'three';
import { pieceNumber, type StagePiece } from '@/features/dedication/director';
import { stage } from '@/features/dedication/stage';
import type { Vec3 } from '@/features/galaxy/layout';
import { TYPE_GLOW } from '@/types/character';
import { guestPlace } from './Guest';
import { Sprites, ease, scatter, type SpriteBuffers } from './Sprites';

/** Pieces of light torn from where a guest stands (Guest.tsx, placed by the
 *  same `dx`, `dy`, `dz`), or from the piece's star itself. They are plucked
 *  away one at a time, by the clock, or all at once, and hang adrift about the
 *  wound; in time they may come home, and the wound close.
 *
 *  `count`: how many. `every`: seconds between one piece's going and the next
 *  (0: all at the start). `burst`: seconds from the start at which those not
 *  yet gone go at once. `reach`: how far they are carried, in world units.
 *  `home`: seconds from the start at which they turn back (absent: never);
 *  `homing`: seconds the way home takes. `color`: their light. `fade`: seconds
 *  they take to go out before the piece's end. */

const MOST = 64;
const WOUND = new THREE.Color('#ff4a3d');

export function Shards({ piece, positions }: { piece: StagePiece; positions: Map<string, Vec3> }) {
  const count = Math.min(MOST, Math.max(1, Math.round(pieceNumber(piece, 'count', 36))));
  const every = pieceNumber(piece, 'every', 0);
  const burst = pieceNumber(piece, 'burst', -1);
  const reach = pieceNumber(piece, 'reach', 12);
  const home = pieceNumber(piece, 'home', -1);
  const homing = pieceNumber(piece, 'homing', 4);
  const fade = Math.max(0.05, pieceNumber(piece, 'fade', 1.5));
  const tint = typeof piece.params?.color === 'string' ? piece.params.color : TYPE_GLOW.mortal.color;

  const scene = useMemo(() => {
    const random = scatter(1187);
    // Each piece: the way it is carried, how far, and a little of its own.
    const ways = new Float32Array(count * 6);
    for (let index = 0; index < count; index++) {
      const z = random() * 2 - 1;
      const round = random() * Math.PI * 2;
      const flat = Math.sqrt(1 - z * z);
      ways[index * 6] = Math.cos(round) * flat;
      ways[index * 6 + 1] = z * 0.8;
      ways[index * 6 + 2] = Math.sin(round) * flat;
      ways[index * 6 + 3] = 0.38 + 0.62 * random();
      ways[index * 6 + 4] = random();
      ways[index * 6 + 5] = random();
    }
    return { wound: guestPlace(piece, positions), ways, light: new THREE.Color(tint) };
  }, [piece, positions, count, tint]);

  const write = useCallback(
    (buffers: SpriteBuffers): boolean => {
      const since = stage.time - piece.t;
      if (!stage.active || since < 0 || stage.time > piece.until) return false;
      const leaving = ease((piece.until - stage.time) / fade);
      let any = false;
      for (let index = 0; index < count; index++) {
        const at = index * 3;
        const way = index * 6;
        const own = scene.ways[way + 4];
        const other = scene.ways[way + 5];
        // When this piece is torn away: in its turn, or with all the rest.
        let torn = every > 0 ? index * every : own * 0.3;
        if (burst >= 0) torn = Math.min(torn, burst + own * 0.35);
        const gone = since - torn;
        // And when it is home again.
        const back = home < 0 ? 0 : ease((since - home - other * homing * 0.45) / (homing * 0.55));
        if (gone < 0 || back >= 1) {
          buffers.size[index] = 0;
          buffers.color[at] = buffers.color[at + 1] = buffers.color[at + 2] = 0;
          continue;
        }
        // Flung out fast, then slowing; adrift after, turning a little about where it hangs.
        const flung = 1 - (1 - Math.min(1, gone / 1.7)) ** 3;
        const carried = reach * scene.ways[way + 3] * flung * (1 - back);
        const adrift = reach * 0.05 * (1 - back);
        buffers.position[at] = scene.wound.x + scene.ways[way] * carried + adrift * Math.sin(stage.time * (0.5 + own) + other * 30);
        buffers.position[at + 1] = scene.wound.y + scene.ways[way + 1] * carried + adrift * Math.sin(stage.time * (0.4 + other) + own * 30);
        buffers.position[at + 2] = scene.wound.z + scene.ways[way + 2] * carried + adrift * Math.cos(stage.time * (0.45 + own) + other * 20);
        // Red as it is torn, then its own light, dimmer; brighter again on the way home.
        const raw = Math.exp(-gone / 0.55);
        const glint = 0.8 + 0.2 * Math.sin(stage.time * (1.3 + 2 * own) + other * 50);
        const light = (0.85 * glint + 2.2 * raw + 1.6 * back) * leaving;
        buffers.color[at] = (scene.light.r + (WOUND.r - scene.light.r) * raw) * light;
        buffers.color[at + 1] = (scene.light.g + (WOUND.g - scene.light.g) * raw) * light;
        buffers.color[at + 2] = (scene.light.b + (WOUND.b - scene.light.b) * raw) * light;
        buffers.size[index] = 0.5 + 0.55 * other;
        any = true;
      }
      return any && leaving > 0.002;
    },
    [piece, scene, count, every, burst, reach, home, homing, fade],
  );

  return <Sprites count={count} order={5} write={write} />;
}
