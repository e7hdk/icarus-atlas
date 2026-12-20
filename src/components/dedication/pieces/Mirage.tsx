'use client';

import { useCallback, useMemo, useRef } from 'react';
import type { RootState } from '@react-three/fiber';
import * as THREE from 'three';
import { pieceNumber, type StagePiece } from '@/features/dedication/director';
import { stage } from '@/features/dedication/stage';
import type { Dedication } from '@/features/galaxy/dedication';
import type { Vec3 } from '@/features/galaxy/layout';
import { guestPlace } from './Guest';
import { Sprites, ease, scatter, type SpriteBuffers } from './Sprites';

/** A light that is not there. It stands where no star stands (`dx`, `dy`,
 *  `dz` from the piece's star), in the dedication's own colours, over a pool
 *  that gives it back, as a pool in the desert gives back the sky; and all of
 *  it wavers, as the air over hot sand wavers. At `break` it is known for what
 *  it is: the light goes out, and what it was made of falls as sand and is
 *  blown away. It always faces the camera.
 *
 *  `size`: the light's girth in world units. `rise`: seconds it takes to
 *  appear. `break`: seconds from the start at which it breaks. `fall`: seconds
 *  the sand takes to fall and go. */

const HALO = 64;
const GLITTER = 44;
const POOL = 150;
const COUNT = 1 + HALO + GLITTER + POOL;

const WATER = new THREE.Color('#cfe3ff');
const SAND = new THREE.Color('#e9c78d');

export function Mirage({ piece, positions, dedication }: { piece: StagePiece; positions: Map<string, Vec3>; dedication: Dedication }) {
  const size = pieceNumber(piece, 'size', 5);
  const rise = pieceNumber(piece, 'rise', 2.4);
  const breaks = pieceNumber(piece, 'break', 8);
  const fall = pieceNumber(piece, 'fall', 3.2);

  const scene = useMemo(() => {
    const random = scatter(3011);
    // Each mote: where it stands in the picture (in units of the light's girth), and three of its own.
    const motes = new Float32Array(COUNT * 5);
    const lay = (index: number, x: number, y: number) => {
      motes.set([x, y, random(), random(), random()], index * 5);
    };
    lay(0, 0, 0);
    // The light's own body: grains, thick at its heart.
    for (let grain = 0; grain < HALO; grain++) {
      const round = random() * Math.PI * 2;
      const out = 1.5 * random() ** 1.7;
      lay(1 + grain, Math.cos(round) * out, Math.sin(round) * out);
    }
    // The light given back: a broken path of it down the pool, wider the nearer.
    for (let glint = 0; glint < GLITTER; glint++) {
      const down = (glint + random()) / GLITTER;
      lay(1 + HALO + glint, (random() - 0.5) * (0.5 + 2.6 * down), -1.9 - 4.2 * down);
    }
    // The pool: wide, and thin, as water lies when it is seen from far off.
    for (let drop = 0; drop < POOL; drop++) {
      const along = random() * 2 - 1;
      const deep = random();
      lay(1 + HALO + GLITTER + drop, along * 9.5 * Math.sqrt(1 - 0.55 * deep), -1.9 - 4.4 * deep * (1 - 0.6 * along * along));
    }
    return {
      place: guestPlace(piece, positions),
      motes,
      rose: new THREE.Color(dedication.from),
      gold: new THREE.Color(dedication.to),
      core: new THREE.Color(dedication.color),
    };
  }, [piece, positions, dedication.from, dedication.to, dedication.color]);
  const right = useRef(new THREE.Vector3());
  const up = useRef(new THREE.Vector3());
  const mixed = useRef(new THREE.Color());

  const write = useCallback(
    (buffers: SpriteBuffers, { camera }: RootState): boolean => {
      const since = stage.time - piece.t;
      if (!stage.active || since < 0 || stage.time > piece.until) return false;
      const across = right.current.set(1, 0, 0).applyQuaternion(camera.quaternion);
      const over = up.current.set(0, 1, 0).applyQuaternion(camera.quaternion);
      const shown = ease(since / rise) * ease((piece.until - stage.time) / 1.2);
      const broken = since - breaks;
      const colour = mixed.current;
      // The sand is blown the way the desert's wind blows (Fall.tsx, 'sand'): along the world's x.
      const wind = across.x * size * 3.2;

      for (let index = 0; index < COUNT; index++) {
        const at = index * 3;
        const mote = index * 5;
        const a = scene.motes[mote + 2];
        const b = scene.motes[mote + 3];
        const c = scene.motes[mote + 4];
        let x = scene.motes[mote] * size;
        let y = scene.motes[mote + 1] * size;
        // The air wavers: every height is carried aside by its own measure.
        x += size * 0.11 * Math.sin((y / size) * 2.3 + since * 4.7) + size * 0.05 * Math.sin((y / size) * 5.1 - since * 7.3 + a * 6);
        let light: number;
        let girth: number;
        if (index === 0) {
          light = 3.1 * (0.85 + 0.15 * Math.sin(since * 9.1) * Math.sin(since * 3.7));
          girth = size * 1.25;
          colour.copy(scene.core);
        } else if (index <= HALO) {
          light = 0.95 * (0.6 + 0.4 * Math.sin(since * (3 + 5 * a) + b * 40));
          girth = size * (0.1 + 0.16 * b);
          colour.copy(scene.rose).lerp(scene.gold, c);
        } else if (index <= HALO + GLITTER) {
          light = 1.5 * Math.max(0, Math.sin(since * (4 + 6 * a) + b * 50)) ** 2;
          girth = size * (0.13 + 0.14 * c);
          colour.copy(scene.gold).lerp(scene.rose, a * 0.6);
        } else {
          y += size * 0.07 * Math.sin(since * (1.2 + a) + b * 30);
          light = 0.2 + 0.42 * Math.max(0, Math.sin(since * (1.4 + 2.2 * a) + b * 40));
          girth = size * (0.16 + 0.2 * c);
          colour.copy(WATER).lerp(scene.rose, 0.32 * Math.exp(-Math.abs(scene.motes[mote]) / 3));
        }
        if (broken > 0) {
          // Known for what it is: the light first, then all it stood on, falls as sand.
          const fell = broken - (index <= HALO ? 0.3 * a : 0.3 + 0.7 * a);
          if (index === 0) light *= Math.exp(-broken / 0.22);
          else if (fell > 0) {
            const spent = Math.min(1, fell / (fall * (0.6 + 0.4 * b)));
            y -= size * (1.1 * fell + 1.3 * fell * fell);
            x += wind * fell * (0.5 + c) + size * 0.2 * Math.sin(fell * 5 + a * 20);
            colour.lerp(SAND, Math.min(1, fell / 0.5));
            light = (0.55 + 0.5 * b) * (1 - spent) ** 1.4;
            girth = size * (0.07 + 0.09 * c);
          }
        }
        light *= shown;
        buffers.position[at] = scene.place.x + across.x * x + over.x * y;
        buffers.position[at + 1] = scene.place.y + across.y * x + over.y * y;
        buffers.position[at + 2] = scene.place.z + across.z * x + over.z * y;
        buffers.color[at] = colour.r * light;
        buffers.color[at + 1] = colour.g * light;
        buffers.color[at + 2] = colour.b * light;
        buffers.size[index] = light > 0.002 ? girth : 0;
      }
      return shown > 0.002;
    },
    [piece, scene, size, rise, breaks, fall],
  );

  return <Sprites count={COUNT} order={5} write={write} />;
}
