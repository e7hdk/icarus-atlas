'use client';

import { useCallback, useMemo, useRef } from 'react';
import type { RootState } from '@react-three/fiber';
import * as THREE from 'three';
import { pieceNumber, type StagePiece } from '@/features/dedication/director';
import { stage } from '@/features/dedication/stage';
import type { Vec3 } from '@/features/galaxy/layout';
import { guestPlace } from './Guest';
import { Sprites, ease, type SpriteBuffers } from './Sprites';

/** An eagle of light, seen from above its back, that stoops on a guest
 *  (Guest.tsx, placed by the same `dx`, `dy`, `dz`) or on the piece's star
 *  itself. It falls out of the upper sky with its wings folded, spreads them
 *  to break its fall, and stands over what it has taken, its wings curled
 *  round it, tearing; then it turns and beats away. It always faces the
 *  camera.
 *
 *  `span`: its wings' spread in world units. `strike`: seconds from the start
 *  at which it lands. `leave`: seconds from the start at which it lifts away;
 *  it is gone by the piece's end. `fade`: seconds its light takes to go out
 *  before that end (short where the picture cuts away from it). */

// Beads: the arm and the hand of a wing, the feathers hung on each; the body, the head, the beak, the tail.
const ARM = 9;
const HAND = 11;
const SECONDARIES = 6;
const PRIMARIES = 8;
const BARBS = 4;
const QUILLS = 5;
const FLANK = 13;
const SPINE = 6;
const HEAD = 8;
const BEAK = 4;
const TAIL = 7;
const VANES = 4;
const COUNT = 2 * (ARM + HAND + SECONDARIES * BARBS + PRIMARIES * QUILLS) + 2 * FLANK + SPINE + HEAD + BEAK + TAIL * VANES;

// All lengths are in halves of the wingspan; x is across the bird, y the way it heads.
const SHOULDER_X = 0.08;
const SHOULDER_Y = 0.12;
const ARM_LENGTH = 0.36;
const HAND_LENGTH = 0.54;

/** How it holds itself: the arm's and the hand's sweep (radians, forward of
 *  straight out), how much of their length is seen, how wide the tail fans. */
interface Pose {
  arm: number;
  hand: number;
  reach: number;
  fan: number;
}
const STOOP: Pose = { arm: 0.61, hand: -1.75, reach: 0.9, fan: 0.5 };
const BRAKE: Pose = { arm: 0.44, hand: 0.31, reach: 1, fan: 1.8 };
const MANTLE: Pose = { arm: 0.73, hand: 1.08, reach: 1, fan: 1.3 };
const DOWNSTROKE: Pose = { arm: 0.24, hand: 0.17, reach: 1, fan: 1 };
const UPSTROKE: Pose = { arm: 0.52, hand: -0.87, reach: 0.72, fan: 0.9 };
const blend = (a: Pose, b: Pose, t: number): Pose => ({
  arm: a.arm + (b.arm - a.arm) * t,
  hand: a.hand + (b.hand - a.hand) * t,
  reach: a.reach + (b.reach - a.reach) * t,
  fan: a.fan + (b.fan - a.fan) * t,
});

/** Where it comes from, and where it stands at last, from its prey (the beak just reaches it). */
const FROM_X = 2.3;
const FROM_Y = 2.7;
const PERCH = 0.5;
const DOWN = -Math.PI / 2;
/** Its heading as it falls: at its prey from where it comes. */
const FALLING = Math.atan2(PERCH - FROM_Y, -FROM_X);
/** The turn it makes to leave, and the way it leaves by: up, and aside. */
const TURN = -2.48;
const AWAY_X = Math.cos(DOWN + TURN);
const AWAY_Y = Math.sin(DOWN + TURN);
/** Seconds between one tearing and the next. */
const PECK = 0.46;

const GOLD = new THREE.Color('#f7c873');
const BRONZE = new THREE.Color('#b8752f');
const PALE = new THREE.Color('#fff1c9');
const BLOOD = new THREE.Color('#ff4a3d');

export function Eagle({ piece, positions }: { piece: StagePiece; positions: Map<string, Vec3> }) {
  const span = pieceNumber(piece, 'span', 22);
  const strike = Math.max(0.2, pieceNumber(piece, 'strike', 3));
  const leave = pieceNumber(piece, 'leave', 6);
  const fade = Math.max(0.05, pieceNumber(piece, 'fade', 0.9));

  const prey = useMemo(() => guestPlace(piece, positions), [piece, positions]);
  const right = useRef(new THREE.Vector3());
  const up = useRef(new THREE.Vector3());
  const mixed = useRef(new THREE.Color());

  const write = useCallback(
    (buffers: SpriteBuffers, { camera }: RootState): boolean => {
      const since = stage.time - piece.t;
      if (!stage.active || since < 0 || stage.time > piece.until) return false;
      const across = right.current.set(1, 0, 0).applyQuaternion(camera.quaternion);
      const over = up.current.set(0, 1, 0).applyQuaternion(camera.quaternion);
      const half = span / 2;
      const shown = ease(since / 0.5) * ease((piece.until - stage.time) / fade);
      const colour = mixed.current;

      // The fall: fast, then braked; the kill; the leaving.
      const part = Math.min(1, since / strike);
      const fallen = 1 - (1 - part) ** 2.4;
      const struck = since - strike;
      const away = since - leave;
      let x = FROM_X * (1 - fallen) + 0.55 * Math.sin(Math.PI * fallen) * (1 - fallen);
      let y = FROM_Y + (PERCH - FROM_Y) * fallen;
      let heading = FALLING + (DOWN - FALLING) * ease((part - 0.5) / 0.5);
      let scale = 0.5 + 0.5 * fallen;
      let pose = blend(blend(STOOP, BRAKE, ease((part - 0.66) / 0.26)), MANTLE, ease(struck / 0.4));
      // Tearing: a quick stab, a slower pull back; and the wings shudder with it.
      let jab = 0;
      if (struck > 0 && away < 0) {
        const phase = struck / PECK - Math.floor(struck / PECK);
        jab = phase < 0.2 ? Math.sin((Math.PI / 2) * (phase / 0.2)) : 1 - ease((phase - 0.2) / 0.55);
        pose = { ...pose, arm: pose.arm + 0.05 * Math.sin(struck * 11) * jab, hand: pose.hand + 0.08 * Math.sin(struck * 11 + 1) * jab };
      }
      if (away > 0) {
        const turned = ease(away / 0.8);
        heading = DOWN + TURN * turned;
        const gone = 0.85 * Math.max(0, away - 0.25) ** 1.7;
        x += AWAY_X * gone;
        y += AWAY_Y * gone;
        scale = 1 - 0.3 * ease(away / 2.8);
        const stroke = (1 - Math.cos(away * Math.PI * 2 * 2.7)) / 2;
        pose = blend(MANTLE, blend(DOWNSTROKE, UPSTROKE, stroke), ease(away / 0.45));
      }
      const aheadX = Math.cos(heading);
      const aheadY = Math.sin(heading);
      x += aheadX * 0.06 * jab;
      y += aheadY * 0.06 * jab;

      let index = 0;
      /** A bead at (`lx`, `ly`) of the bird's own frame. */
      const bead = (lx: number, ly: number, light: number, girth: number) => {
        const at = index * 3;
        // The bird's right is to the right of the way it heads, seen from above.
        const sx = (x + (aheadY * lx + aheadX * ly) * scale) * half;
        const sy = (y + (-aheadX * lx + aheadY * ly) * scale) * half;
        const lit = light * shown * (0.9 + 0.1 * Math.sin(index * 1.7 + since * 5));
        buffers.position[at] = prey.x + across.x * sx + over.x * sy;
        buffers.position[at + 1] = prey.y + across.y * sx + over.y * sy;
        buffers.position[at + 2] = prey.z + across.z * sx + over.z * sy;
        buffers.color[at] = colour.r * lit;
        buffers.color[at + 1] = colour.g * lit;
        buffers.color[at + 2] = colour.b * lit;
        buffers.size[index] = girth * half * scale;
        index++;
      };

      for (const side of [-1, 1]) {
        const armX = Math.cos(pose.arm);
        const armY = Math.sin(pose.arm);
        const handX = Math.cos(pose.hand);
        const handY = Math.sin(pose.hand);
        const wristX = SHOULDER_X + ARM_LENGTH * pose.reach * armX;
        const wristY = SHOULDER_Y + ARM_LENGTH * pose.reach * armY;
        // The leading edge: the arm, then the hand.
        colour.copy(GOLD).lerp(PALE, 0.35);
        for (let step = 0; step < ARM; step++) {
          const along = step / ARM;
          bead(side * (SHOULDER_X + (wristX - SHOULDER_X) * along), SHOULDER_Y + (wristY - SHOULDER_Y) * along, 1.5, 0.066);
        }
        for (let step = 0; step < HAND; step++) {
          const along = step / (HAND - 1);
          bead(side * (wristX + HAND_LENGTH * pose.reach * handX * along), wristY + HAND_LENGTH * pose.reach * handY * along, 1.5 - 0.3 * along, 0.062 - 0.012 * along);
        }
        // The secondaries hang back from the arm, toward the tail.
        for (let feather = 0; feather < SECONDARIES; feather++) {
          const along = (feather + 0.5) / SECONDARIES;
          const rootX = SHOULDER_X + (wristX - SHOULDER_X) * along;
          const rootY = SHOULDER_Y + (wristY - SHOULDER_Y) * along;
          const wayX = 0.6 * armY;
          const wayY = -0.6 * armX - 0.4;
          const way = Math.hypot(wayX, wayY) || 1;
          const length = (0.19 + 0.06 * along) * pose.reach;
          for (let barb = 1; barb <= BARBS; barb++) {
            const out = barb / BARBS;
            colour.copy(GOLD).lerp(BRONZE, 0.25 + 0.6 * out);
            bead(side * (rootX + (wayX / way) * length * out), rootY + (wayY / way) * length * out, 1.05 - 0.5 * out, 0.05);
          }
        }
        // The primaries fan from the hand: the first hang back, the last point on past its tip.
        for (let feather = 0; feather < PRIMARIES; feather++) {
          const along = (feather + 0.6) / PRIMARIES;
          const rootX = wristX + HAND_LENGTH * pose.reach * handX * along;
          const rootY = wristY + HAND_LENGTH * pose.reach * handY * along;
          const swing = pose.hand - (Math.PI / 2) * (1 - along) ** 0.8;
          const length = (0.25 + 0.08 * along) * pose.reach;
          for (let quill = 1; quill <= QUILLS; quill++) {
            const out = quill / QUILLS;
            colour.copy(GOLD).lerp(BRONZE, 0.2 + 0.55 * out);
            bead(side * (rootX + Math.cos(swing) * length * out), rootY + Math.sin(swing) * length * out, 1 - 0.42 * out, 0.047);
          }
        }
        // A flank of the body, from the rump to the shoulder.
        colour.copy(BRONZE).lerp(GOLD, 0.45);
        for (let step = 0; step < FLANK; step++) {
          const along = step / (FLANK - 1);
          const girth = 0.03 + 0.065 * Math.max(0, Math.sin(Math.PI * Math.min(1, 0.12 + 0.88 * along))) ** 0.7;
          bead(side * girth, -0.22 + 0.44 * along, 0.8, 0.06);
        }
      }
      colour.copy(GOLD);
      for (let step = 0; step < SPINE; step++) bead(0, -0.15 + (0.35 * step) / (SPINE - 1), 1.1, 0.07);
      // The head, which goes at what it tears; and the beak, which comes away red.
      const reach = 0.05 * jab;
      colour.copy(PALE);
      for (let step = 0; step < HEAD - 1; step++) {
        const round = (step / (HEAD - 1)) * Math.PI * 2;
        bead(Math.cos(round) * 0.046, 0.3 + reach + Math.sin(round) * 0.05, 1.5, 0.055);
      }
      bead(0, 0.3 + reach, 1.9, 0.075);
      colour.copy(PALE).lerp(BLOOD, struck > 0 && away < 1 ? 0.25 + 0.6 * jab : 0);
      for (let step = 0; step < BEAK; step++) bead(0, 0.355 + reach + 0.026 * step, 2.3 + 1.2 * jab, 0.05 - 0.008 * step);
      // The tail: a fan, wide when it brakes.
      for (let feather = 0; feather < TAIL; feather++) {
        const turn = (feather - (TAIL - 1) / 2) * 0.13 * pose.fan;
        for (let vane = 1; vane <= VANES; vane++) {
          const out = vane / VANES;
          colour.copy(GOLD).lerp(BRONZE, 0.3 + 0.5 * out);
          bead(Math.sin(turn) * (0.07 + 0.3 * out), -0.2 - Math.cos(turn) * (0.07 + 0.3 * out), 0.95 - 0.4 * out, 0.05);
        }
      }
      return shown > 0.002;
    },
    [piece, prey, span, strike, leave, fade],
  );

  return <Sprites count={COUNT} order={6} write={write} />;
}
