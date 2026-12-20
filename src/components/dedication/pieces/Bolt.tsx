'use client';

import { useCallback, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { pieceNumber, type StagePiece } from '@/features/dedication/director';
import { stage } from '@/features/dedication/stage';
import type { Vec3 } from '@/features/galaxy/layout';
import { Sprites, ease, scatter, type SpriteBuffers } from './Sprites';

/** A thunderbolt thrown from the piece's first star at its second. A leader
 *  feels its way down by fits, dim and forking; where it touches, the whole
 *  channel burns white at once, strikes again and again within the half
 *  second, and dies away as an afterglow, the forks first.
 *
 *  `strike`: seconds from the start at which it lands. `after`: seconds the
 *  afterglow lasts. */

/** Points of the channel, and of each fork: one more than a power of two. */
const CHANNEL = 257;
const FORK = 33;
const FORKS = 6;
const COUNT = CHANNEL + FORKS * FORK;

const WHITE = new THREE.Color('#eef3ff');
const LEADER = new THREE.Color('#b9a7ff');
const GLOW = new THREE.Color('#fcd34d');

/** A jagged way between two ends, by halving: each halving knocks its
 *  midpoints aside by less. Writes `count` offsets across the way into `out`. */
function jag(out: Float32Array, count: number, first: number, roughness: number, random: () => number): void {
  out.fill(0, 0, count * 2);
  let span = count - 1;
  let knock = first;
  while (span > 1) {
    const half = span / 2;
    for (let start = 0; start + span < count; start += span) {
      const mid = start + half;
      for (let axis = 0; axis < 2; axis++) {
        out[mid * 2 + axis] = (out[start * 2 + axis] + out[(start + span) * 2 + axis]) / 2 + (random() * 2 - 1) * knock;
      }
    }
    span = half;
    knock *= roughness;
  }
}

export function Bolt({ piece, positions }: { piece: StagePiece; positions: Map<string, Vec3> }) {
  const strike = pieceNumber(piece, 'strike', 1.1);
  const after = pieceNumber(piece, 'after', 1.6);

  const scene = useMemo(() => {
    const from = new THREE.Vector3(...(positions.get(piece.ids[0]) ?? [0, 0, 0]));
    const to = new THREE.Vector3(...(positions.get(piece.ids[1] ?? piece.ids[0]) ?? [0, 0, 0]));
    const along = to.clone().sub(from);
    const length = Math.max(1, along.length());
    // Two ways across the channel, to be jagged in.
    const lean = Math.abs(along.y) > 0.9 * length ? new THREE.Vector3(1, 0, 0) : new THREE.Vector3(0, 1, 0);
    const u = new THREE.Vector3().crossVectors(along, lean).normalize();
    const v = new THREE.Vector3().crossVectors(along, u).normalize();
    const random = scatter(Math.round(from.x * 13 + to.z * 7) + 61);
    const place = new Float32Array(COUNT * 3);
    /** For each point: how far down the whole way it is (when the leader reaches it), and how near a fork's end. */
    const reached = new Float32Array(COUNT);
    const tip = new Float32Array(COUNT);
    const offsets = new Float32Array(CHANNEL * 2);

    jag(offsets, CHANNEL, length * 0.055, 0.56, random);
    for (let index = 0; index < CHANNEL; index++) {
      const part = index / (CHANNEL - 1);
      const at = from.clone().addScaledVector(along, part).addScaledVector(u, offsets[index * 2]).addScaledVector(v, offsets[index * 2 + 1]);
      place.set([at.x, at.y, at.z], index * 3);
      reached[index] = part;
    }
    // The forks: each leaves the channel, leans away from it, and gives out.
    const forkOffsets = new Float32Array(FORK * 2);
    for (let fork = 0; fork < FORKS; fork++) {
      const root = Math.round((0.12 + (0.7 * (fork + random() * 0.7)) / FORKS) * (CHANNEL - 1));
      const rootPart = root / (CHANNEL - 1);
      const reach = length * (0.1 + 0.16 * random());
      const turn = random() * Math.PI * 2;
      const way = along
        .clone()
        .normalize()
        .multiplyScalar(0.72)
        .addScaledVector(u, Math.cos(turn) * 0.62)
        .addScaledVector(v, Math.sin(turn) * 0.62)
        .normalize();
      jag(forkOffsets, FORK, reach * 0.09, 0.6, random);
      for (let step = 0; step < FORK; step++) {
        const part = step / (FORK - 1);
        const index = CHANNEL + fork * FORK + step;
        const at = new THREE.Vector3(place[root * 3], place[root * 3 + 1], place[root * 3 + 2])
          .addScaledVector(way, reach * part)
          .addScaledVector(u, forkOffsets[step * 2])
          .addScaledVector(v, forkOffsets[step * 2 + 1]);
        place.set([at.x, at.y, at.z], index * 3);
        reached[index] = rootPart + (reach / length) * part;
        tip[index] = part;
      }
    }
    return { place, reached, tip };
  }, [piece, positions]);
  const mixed = useRef(new THREE.Color());

  const write = useCallback(
    (buffers: SpriteBuffers): boolean => {
      const since = stage.time - piece.t;
      if (!stage.active || since < 0 || stage.time > piece.until) return false;
      const struck = since - strike;
      const leaving = ease((piece.until - stage.time) / 0.5);
      // The leader comes down by fits: a step, a wait, a step.
      const down = Math.min(1, since / strike);
      const steps = 13;
      const stepped = (Math.floor(down * steps) + ease((down * steps - Math.floor(down * steps)) * 2.4)) / steps;
      // The return stroke, and its strokes again; then what is left glowing.
      const stroke = (at: number, power: number, length: number) => (struck >= at ? power * Math.exp(-(struck - at) / length) : 0);
      const flash = stroke(0, 7.5, 0.085) + stroke(0.2, 4.6, 0.065) + stroke(0.37, 3, 0.06);
      const glow = struck >= 0 ? 0.95 * (1 - ease(struck / after)) ** 2 : 0;
      const colour = mixed.current;

      for (let index = 0; index < COUNT; index++) {
        const at = index * 3;
        const fork = index >= CHANNEL;
        const end = scene.tip[index];
        let light: number;
        if (struck < 0) {
          const behind = stepped - scene.reached[index];
          if (behind < 0) {
            buffers.size[index] = 0;
            buffers.color[at] = buffers.color[at + 1] = buffers.color[at + 2] = 0;
            continue;
          }
          // The leader: faint all its length, brightest where it has just come.
          light = (0.3 + 1.7 * Math.exp(-behind * 38)) * (0.72 + 0.28 * Math.sin(since * 61 + index * 0.9)) * (fork ? 0.7 * (1 - end) : 1);
          colour.copy(LEADER);
          buffers.size[index] = fork ? 1.5 : 2;
        } else {
          // Struck: the channel takes the whole of each stroke, the forks the first alone.
          light = fork ? (stroke(0, 3.4, 0.11) + 0.3 * glow) * (1 - end) ** 1.3 : flash + glow * (0.75 + 0.25 * Math.sin(index * 0.37 + struck * 9));
          colour.copy(GLOW).lerp(WHITE, Math.min(1, flash / 1.6));
          buffers.size[index] = (fork ? 1.7 : 2.3) + Math.min(2, flash * 0.32);
        }
        light *= leaving;
        buffers.position[at] = scene.place[at];
        buffers.position[at + 1] = scene.place[at + 1];
        buffers.position[at + 2] = scene.place[at + 2];
        buffers.color[at] = colour.r * light;
        buffers.color[at + 1] = colour.g * light;
        buffers.color[at + 2] = colour.b * light;
      }
      return leaving > 0.002;
    },
    [piece, scene, strike, after],
  );

  return <Sprites count={COUNT} order={5} write={write} />;
}
