'use client';

import { useCallback, useMemo, useRef } from 'react';
import type { RootState } from '@react-three/fiber';
import * as THREE from 'three';
import { pieceNumber, type StagePiece } from '@/features/dedication/director';
import { stage } from '@/features/dedication/stage';
import type { Vec3 } from '@/features/galaxy/layout';
import { guestPlace } from './Guest';
import { Sprites, ease, scatter, type SpriteBuffers } from './Sprites';

/** A fire where a guest stands (Guest.tsx, placed by the same `dx`, `dy`,
 *  `dz`), or on the piece's star itself: one flame that rises out of it, narrow
 *  at the foot, full a quarter of the way up and drawn out to a point that
 *  leans and parts in the draught, and sparks let go above it. It burns upward
 *  whichever way the camera looks, and turns its breadth to the camera.
 *
 *  `size`: the height of the flame in world units. `rise`, `set`: seconds the
 *  fire takes to catch and to die. */

const TONGUES = 260;
const SPARKS = 26;
/** Where up the flame it is fullest, as a part of a mote's life. */
const BELLY = 0.2;

const WHITE = new THREE.Color('#fff1c9');
const FLAME = new THREE.Color('#ff8a2a');
const EMBER = new THREE.Color('#ff3d14');

export function Ember({ piece, positions }: { piece: StagePiece; positions: Map<string, Vec3> }) {
  const size = pieceNumber(piece, 'size', 6);
  const rise = pieceNumber(piece, 'rise', 1.4);
  const set = pieceNumber(piece, 'set', 1.8);

  const scene = useMemo(() => {
    const random = scatter(523);
    const seeds = new Float32Array((TONGUES + SPARKS) * 3);
    for (let index = 0; index < seeds.length; index++) seeds[index] = random();
    return { hearth: guestPlace(piece, positions), seeds };
  }, [piece, positions]);
  const right = useRef(new THREE.Vector3());
  const mixed = useRef(new THREE.Color());

  const write = useCallback(
    (buffers: SpriteBuffers, { camera }: RootState): boolean => {
      const since = stage.time - piece.t;
      if (!stage.active || since < 0 || stage.time > piece.until) return false;
      const fire = ease(since / rise) * ease((piece.until - stage.time) / set);
      const across = right.current.set(1, 0, 0).applyQuaternion(camera.quaternion);
      const colour = mixed.current;
      // The fire breathes: taller and lower, on no beat.
      const draught = 1 + 0.1 * Math.sin(since * 2.3) + 0.06 * Math.sin(since * 5.1 + 1);

      let index = 0;
      const put = (x: number, y: number, heat: number, light: number, girth: number) => {
        const at = index * 3;
        buffers.position[at] = scene.hearth.x + across.x * x;
        buffers.position[at + 1] = scene.hearth.y + y;
        buffers.position[at + 2] = scene.hearth.z + across.z * x;
        // White where it burns hottest, through flame, down to ember.
        if (heat > 0.5) colour.copy(FLAME).lerp(WHITE, (heat - 0.5) * 2);
        else colour.copy(EMBER).lerp(FLAME, Math.max(0, heat) * 2);
        buffers.color[at] = colour.r * light;
        buffers.color[at + 1] = colour.g * light;
        buffers.color[at + 2] = colour.b * light;
        buffers.size[index] = girth;
        index++;
      };

      // How far the draught bends the flame aside at a height (a part of its own):
      // one slow wave and one quick run up it, so the body sways as a whole and the
      // tip whips; the two sides lean a little apart, which is what parts the tip.
      const lean = (up: number, lane: number): number =>
        size * up ** 1.5 * (0.085 * Math.sin(since * 3.7 - up * 4.2 + lane * 0.9) + 0.045 * Math.sin(since * 7.9 - up * 8.5 + 1.3 - lane * 1.7));

      // Each mote of flame is born at the foot and rises in a lane of its own. The
      // lanes close on the heart of the fire as they climb, so it comes to a point,
      // and the motes are broad and faint: where they lie thick, low in the heart,
      // their light adds up to white, and its edges and its tip burn down to ember.
      for (let tongue = 0; tongue < TONGUES; tongue++) {
        const a = scene.seeds[tongue * 3];
        const b = scene.seeds[tongue * 3 + 1];
        const c = scene.seeds[tongue * 3 + 2];
        const life = 0.75 + 0.6 * a;
        const age = ((since + b * 7) % life) / life;
        const lane = c * 2 - 1;
        const reach = draught * (0.72 + 0.28 * (1 - lane * lane));
        const up = reach * age ** 0.85;
        const belly = age < BELLY ? 0.4 + 0.6 * Math.sin((Math.PI / 2) * (age / BELLY)) : (1 - (age - BELLY) / (1 - BELLY)) ** 1.25;
        const x = lane * size * 0.19 * belly + lean(up, lane);
        const y = size * (up - 0.08);
        const flicker = 0.82 + 0.18 * Math.sin(since * (9 + 7 * a) + b * 40);
        const kindled = Math.min(1, age / 0.12);
        const heat = (1 - age * 1.1) * (1 - 0.45 * Math.abs(lane));
        put(x, y, heat, (0.04 + 0.24 * (1 - age) ** 1.5) * flicker * kindled * fire, size * (0.075 + 0.13 * (1 - age) ** 0.8) * (0.8 + 0.4 * b));
      }
      // Sparks: let go above the flame, carried up and aside on the same draught, cooling as they go.
      for (let spark = 0; spark < SPARKS; spark++) {
        const at = (TONGUES + spark) * 3;
        const a = scene.seeds[at];
        const b = scene.seeds[at + 1];
        const c = scene.seeds[at + 2];
        const life = 1.3 + 1.1 * a;
        const age = (since + b * 9) % life;
        const born = since - age;
        const spent = age / life;
        const x = (c - 0.5) * size * 0.16 + (c - 0.5) * size * 0.7 * spent + 0.1 * size * Math.sin(age * 3 + a * 20) + lean(0.8, c - 0.5);
        const y = size * (0.62 + 1.25 * spent ** 0.8);
        put(x, y, 0.75 * (1 - spent), born < 0 ? 0 : 1.2 * (1 - spent) ** 1.6 * fire, size * 0.04);
      }
      return fire > 0.002;
    },
    [piece, scene, size, rise, set],
  );

  return <Sprites count={TONGUES + SPARKS} order={5} write={write} />;
}
