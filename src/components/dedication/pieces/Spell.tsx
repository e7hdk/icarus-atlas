'use client';

import { useCallback, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { pieceNumber, type StagePiece } from '@/features/dedication/director';
import { stage } from '@/features/dedication/stage';
import type { Vec3 } from '@/features/galaxy/layout';
import { Sprites, ease, scatter, type SpriteBuffers } from './Sprites';

/** A spell at work round the piece's star: motes of light that rise about it
 *  in three winding streams, as the smoke off a cauldron winds; thicker and
 *  quicker once the whole of it is at work. At its end it is blown out, as a
 *  breath blows smoke, or it sinks and is spent.
 *
 *  `tone`: 'violet' or 'venom'. `size`: its reach in world units. `swell`:
 *  seconds from the start at which the whole of it is at work (absent: from
 *  the first). `rise`, `set`: seconds it takes to gather and to end. `end`:
 *  'sink' has it fall instead of being blown away. */

const STREAMS = 3;
const MOTES = 168;

const TONES = {
  violet: [new THREE.Color('#a78bfa'), new THREE.Color('#ff86d8')],
  venom: [new THREE.Color('#5eead4'), new THREE.Color('#d9f95a')],
} as const;

export function Spell({ piece, positions }: { piece: StagePiece; positions: Map<string, Vec3> }) {
  const size = pieceNumber(piece, 'size', 12);
  const swell = pieceNumber(piece, 'swell', 0);
  const rise = pieceNumber(piece, 'rise', 1.6);
  const set = pieceNumber(piece, 'set', 1.8);
  const sinks = piece.params?.end === 'sink';
  const [deep, pale] = piece.params?.tone === 'venom' ? TONES.venom : TONES.violet;

  const scene = useMemo(() => {
    const random = scatter(2203);
    const seeds = new Float32Array(MOTES * 3);
    for (let index = 0; index < seeds.length; index++) seeds[index] = random();
    const [x, y, z] = positions.get(piece.ids[0]) ?? [0, 0, 0];
    const centre = new THREE.Vector3(x, y, z);
    // What blows it out comes from the galaxy's heart: the smoke goes outward, and up.
    const blown = new THREE.Vector3(x, 0, z);
    if (blown.lengthSq() < 1) blown.set(1, 0, 0);
    blown.normalize().multiplyScalar(0.9).setY(0.45);
    return { centre, seeds, blown };
  }, [piece, positions]);
  const mixed = useRef(new THREE.Color());

  const write = useCallback(
    (buffers: SpriteBuffers): boolean => {
      const since = stage.time - piece.t;
      if (!stage.active || since < 0 || stage.time > piece.until) return false;
      const gathered = ease(since / rise);
      const work = 0.5 + 0.5 * ease((since - swell) / 1.6);
      // The end: 0 while the spell holds, 1 when nothing is left of it.
      const ending = Math.min(1, Math.max(0, 1 - (piece.until - stage.time) / set));
      const colour = mixed.current;
      // The streams wind by the time gone, quicker once the whole spell is at work.
      const wound = since * 0.55 + Math.max(0, since - swell) * 0.5;

      for (let mote = 0; mote < MOTES; mote++) {
        const at = mote * 3;
        const a = scene.seeds[at];
        const b = scene.seeds[at + 1];
        const c = scene.seeds[at + 2];
        const stream = mote % STREAMS;
        // A mote's life: from the foot of its stream to its head, and again.
        const life = (since * (0.2 + 0.1 * work) + a) % 1;
        const angle = (stream / STREAMS) * Math.PI * 2 + life * Math.PI * 3.4 + wound + (b - 0.5) * 0.5;
        const bulge = Math.sin(Math.PI * life) ** 0.8;
        let out = size * (0.16 + 0.5 * bulge * (0.75 + 0.25 * work)) * (0.9 + 0.2 * c);
        let up = size * (life * 1.5 - 0.5);
        let light = (0.35 + 1.25 * bulge) * (0.7 + 0.3 * Math.sin(since * (3 + 4 * b) + c * 40)) * gathered * (0.6 + 0.4 * work);
        let x = Math.cos(angle) * out;
        let z = Math.sin(angle) * out;
        if (ending > 0) {
          if (sinks) {
            up -= ending * ending * size * 1.5;
            out *= 1 - 0.55 * ending;
            x = Math.cos(angle) * out;
            z = Math.sin(angle) * out;
            light *= (1 - ending) ** 1.2;
          } else {
            // Blown: each mote goes with the breath, the outer ones first and farthest.
            const carried = ending * ending * size * (2.2 + 3.4 * c);
            x += scene.blown.x * carried;
            up += scene.blown.y * carried;
            z += scene.blown.z * carried;
            light *= (1 - ending) ** 1.6;
          }
        }
        buffers.position[at] = scene.centre.x + x;
        buffers.position[at + 1] = scene.centre.y + up;
        buffers.position[at + 2] = scene.centre.z + z;
        colour.copy(deep).lerp(pale, 0.5 + 0.5 * Math.sin(life * 6.3 + stream * 2.1 + since * 0.4));
        buffers.color[at] = colour.r * light;
        buffers.color[at + 1] = colour.g * light;
        buffers.color[at + 2] = colour.b * light;
        buffers.size[mote] = size * (0.035 + 0.045 * bulge) * (0.7 + 0.6 * b);
      }
      return gathered > 0.002 && ending < 0.999;
    },
    [piece, scene, size, swell, rise, set, sinks, deep, pale],
  );

  return <Sprites count={MOTES} order={5} write={write} />;
}
