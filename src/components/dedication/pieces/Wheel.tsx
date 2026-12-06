'use client';

import { useCallback, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { pieceNumber, type StagePiece } from '@/features/dedication/director';
import { stage } from '@/features/dedication/stage';
import type { Vec3 } from '@/features/galaxy/layout';
import { Sprites, ease, scatter, type SpriteBuffers } from './Sprites';

/** Hoops of fire round the piece's star: three rings, each on its own tilt,
 *  turning at its own pace, the flames running round them and sparks thrown
 *  off as they turn.
 *
 *  `radius`: the outermost hoop's, in world units. `rise`, `set`: seconds the
 *  fire takes to catch and to die. */

const HOOPS = [
  { reach: 1, tilt: [0.5, 0.2], turn: 0.9, flames: 132 },
  { reach: 0.76, tilt: [-0.7, 0.9], turn: -1.25, flames: 104 },
  { reach: 0.54, tilt: [1.1, -0.4], turn: 1.7, flames: 76 },
] as const;
const FLAMES = HOOPS.reduce((sum, hoop) => sum + hoop.flames, 0);
const SPARKS = 54;

const WHITE = new THREE.Color('#fff1c9');
const FLAME = new THREE.Color('#ff8a2a');
const EMBER = new THREE.Color('#ff3d14');

export function Wheel({ piece, positions }: { piece: StagePiece; positions: Map<string, Vec3> }) {
  const radius = pieceNumber(piece, 'radius', 11);
  const rise = pieceNumber(piece, 'rise', 1.4);
  const set = pieceNumber(piece, 'set', 1.6);

  const scene = useMemo(() => {
    const random = scatter(907);
    const seeds = new Float32Array((FLAMES + SPARKS) * 2);
    for (let index = 0; index < seeds.length; index++) seeds[index] = random();
    // Each hoop's own plane: two axes at right angles, tilted off the disc's.
    const planes = HOOPS.map((hoop) => {
      const turn = new THREE.Euler(hoop.tilt[0], 0, hoop.tilt[1]);
      return { u: new THREE.Vector3(1, 0, 0).applyEuler(turn), v: new THREE.Vector3(0, 0, 1).applyEuler(turn), w: new THREE.Vector3(0, 1, 0).applyEuler(turn) };
    });
    return { centre: new THREE.Vector3(...(positions.get(piece.ids[0]) ?? [0, 0, 0])), seeds, planes };
  }, [piece, positions]);
  const mixed = useRef(new THREE.Color());

  const write = useCallback(
    (buffers: SpriteBuffers): boolean => {
      const since = stage.time - piece.t;
      if (!stage.active || since < 0 || stage.time > piece.until) return false;
      const fire = ease(since / rise) * ease((piece.until - stage.time) / set);
      const colour = mixed.current;
      let index = 0;
      const put = (x: number, y: number, z: number, heat: number, light: number, girth: number) => {
        const at = index * 3;
        buffers.position[at] = scene.centre.x + x;
        buffers.position[at + 1] = scene.centre.y + y;
        buffers.position[at + 2] = scene.centre.z + z;
        // White where it burns hottest, through flame, down to ember.
        if (heat > 0.5) colour.copy(FLAME).lerp(WHITE, (heat - 0.5) * 2);
        else colour.copy(EMBER).lerp(FLAME, heat * 2);
        buffers.color[at] = colour.r * light;
        buffers.color[at + 1] = colour.g * light;
        buffers.color[at + 2] = colour.b * light;
        buffers.size[index] = girth;
        index++;
      };

      HOOPS.forEach((hoop, which) => {
        const { u, v, w } = scene.planes[which];
        const round = radius * hoop.reach;
        const turned = since * hoop.turn;
        for (let flame = 0; flame < hoop.flames; flame++) {
          const seed = scene.seeds[index * 2];
          const angle = (flame / hoop.flames) * Math.PI * 2 + turned;
          // Tongues of flame run round the hoop against its turning, and lick outward.
          const tongue = 0.5 + 0.5 * Math.sin(angle * 5 - since * 7.5 * Math.sign(hoop.turn) + which * 2.1);
          const flicker = 0.75 + 0.25 * Math.sin(since * (9 + 7 * seed) + seed * 40);
          const out = round * (1 + 0.07 * tongue * flicker);
          const lift = round * 0.05 * tongue * Math.sin(since * 6 + seed * 30);
          put(
            (u.x * Math.cos(angle) + v.x * Math.sin(angle)) * out + w.x * lift,
            (u.y * Math.cos(angle) + v.y * Math.sin(angle)) * out + w.y * lift,
            (u.z * Math.cos(angle) + v.z * Math.sin(angle)) * out + w.z * lift,
            0.35 + 0.65 * tongue * flicker,
            (0.62 + 1.25 * tongue) * flicker * fire,
            (0.6 + 0.75 * tongue) * (0.8 + 0.4 * seed),
          );
        }
      });

      // Sparks: thrown off the outer hoop along its turning, cooling as they go.
      const { u, v } = scene.planes[0];
      for (let spark = 0; spark < SPARKS; spark++) {
        const seed = scene.seeds[(FLAMES + spark) * 2];
        const other = scene.seeds[(FLAMES + spark) * 2 + 1];
        const life = 0.9 + 0.8 * other;
        const age = (since + seed * 9) % life;
        const born = since - age;
        const angle = seed * Math.PI * 2 + born * HOOPS[0].turn;
        const fly = radius * (1 + age * (0.5 + other));
        const swing = angle + age * 0.9;
        put(
          (u.x * Math.cos(swing) + v.x * Math.sin(swing)) * fly,
          (u.y * Math.cos(swing) + v.y * Math.sin(swing)) * fly + 1.2 * age * age,
          (u.z * Math.cos(swing) + v.z * Math.sin(swing)) * fly,
          0.7 * (1 - age / life),
          born < 0 ? 0 : 1.6 * (1 - age / life) ** 1.5 * fire,
          0.42,
        );
      }
      return fire > 0.002;
    },
    [piece, scene, radius, rise, set],
  );

  return <Sprites count={FLAMES + SPARKS} order={5} write={write} />;
}
