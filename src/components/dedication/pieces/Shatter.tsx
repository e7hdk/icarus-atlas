'use client';

import { useCallback, useMemo } from 'react';
import * as THREE from 'three';
import { pieceNumber, type StagePiece } from '@/features/dedication/director';
import { stage } from '@/features/dedication/stage';
import type { Vec3 } from '@/features/galaxy/layout';
import { Front } from './Front';
import { Sprites, scatter, type SpriteBuffers } from './Sprites';

/** The stars the piece names after its first, broken: a front runs out from
 *  the first, and each star it passes bursts into splinters of light that fly
 *  apart and go out. The score puts the same stars out in the same time,
 *  nearest first, so each breaks as it goes dark.
 *
 *  `over`: seconds the front takes to reach the farthest star. `reach`: how
 *  far a splinter is flung, in world units. `fade`: seconds a splinter lasts. */

const SPLINTERS = 3;
const GLASS = new THREE.Color('#dfe7ff');

export function Shatter({ piece, positions }: { piece: StagePiece; positions: Map<string, Vec3> }) {
  const over = pieceNumber(piece, 'over', 1.3);
  const reach = pieceNumber(piece, 'reach', 30);
  const fade = pieceNumber(piece, 'fade', 1.9);

  const scene = useMemo(() => {
    const centre = new THREE.Vector3(...(positions.get(piece.ids[0]) ?? [0, 0, 0]));
    const stars = piece.ids.slice(1).flatMap((id) => {
      const at = positions.get(id);
      return at ? [at] : [];
    });
    // The front travels at one speed: a star breaks when its distance says so,
    // as the director puts them out (director.ts, `order: 'near'`).
    let farthest = 1e-6;
    const distance = stars.map(([x, y, z]) => {
      const away = Math.hypot(x - centre.x, y - centre.y, z - centre.z);
      farthest = Math.max(farthest, away);
      return away;
    });
    const random = scatter(4421);
    const count = stars.length * SPLINTERS;
    const from = new Float32Array(count * 3);
    const way = new Float32Array(count * 3);
    const own = new Float32Array(count * 2);
    stars.forEach(([x, y, z], star) => {
      for (let splinter = 0; splinter < SPLINTERS; splinter++) {
        const index = star * SPLINTERS + splinter;
        const up = random() * 2 - 1;
        const round = random() * Math.PI * 2;
        const flat = Math.sqrt(1 - up * up);
        from.set([x, y, z], index * 3);
        way.set([Math.cos(round) * flat, up, Math.sin(round) * flat], index * 3);
        own[index * 2] = (distance[star] / farthest) * over;
        own[index * 2 + 1] = random();
      }
    });
    return { centre, farthest, count, from, way, own };
  }, [piece, positions, over]);

  const write = useCallback(
    (buffers: SpriteBuffers): boolean => {
      const since = stage.time - piece.t;
      if (!stage.active || since < 0 || stage.time > piece.until) return false;
      let any = false;
      for (let index = 0; index < scene.count; index++) {
        const at = index * 3;
        const seed = scene.own[index * 2 + 1];
        const broken = since - scene.own[index * 2];
        const life = fade * (0.6 + 0.4 * seed);
        if (broken < 0 || broken > life) {
          buffers.size[index] = 0;
          buffers.color[at] = buffers.color[at + 1] = buffers.color[at + 2] = 0;
          continue;
        }
        const spent = broken / life;
        // Flung fast, then slowing, and sinking a little as it goes out.
        const flung = reach * (0.45 + 0.55 * seed) * (1 - (1 - spent) ** 3);
        buffers.position[at] = scene.from[at] + scene.way[at] * flung;
        buffers.position[at + 1] = scene.from[at + 1] + scene.way[at + 1] * flung - reach * 0.3 * spent * spent;
        buffers.position[at + 2] = scene.from[at + 2] + scene.way[at + 2] * flung;
        const light = (2.6 * Math.exp(-broken / 0.16) + 1.1 * (1 - spent) ** 1.5) * (0.7 + 0.3 * Math.sin(broken * (14 + 12 * seed)));
        buffers.color[at] = GLASS.r * light;
        buffers.color[at + 1] = GLASS.g * light;
        buffers.color[at + 2] = GLASS.b * light;
        buffers.size[index] = 2.2 + 2.6 * seed;
        any = true;
      }
      return any;
    },
    [piece, scene, reach, fade],
  );

  return (
    <>
      <Front piece={piece} centre={scene.centre} reach={scene.farthest} over={over} color="#eef3ff" gain={1.3} width={0.0045} />
      <Sprites count={Math.max(1, scene.count)} order={5} write={write} />
    </>
  );
}
