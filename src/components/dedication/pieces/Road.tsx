'use client';

import { useCallback, useMemo } from 'react';
import * as THREE from 'three';
import { heartbeat, pieceNumber, type StagePiece } from '@/features/dedication/director';
import { stage } from '@/features/dedication/stage';
import type { Dedication } from '@/features/galaxy/dedication';
import type { Vec3 } from '@/features/galaxy/layout';
import { TYPE_GLOW } from '@/types/character';
import { guestPlace } from './Guest';
import { Sprites, ease, type SpriteBuffers } from './Sprites';

/** A road of light laid from a guest (Guest.tsx, placed by the same `dx`,
 *  `dy`, `dz`) straight to the piece's star, light after light, by nobody's
 *  hand but its own. It does not arrive: it stops a little short of the star
 *  and waits there, its foremost light beating like a heart.
 *
 *  `climb`: seconds it takes to come as far as it comes (0: it is laid
 *  already). `stop`: how much of the way that is. `beat`: heartbeats a second
 *  of the light that waits. `rise`: seconds a road laid already takes to show. */

const STEP = 2.2;

export function Road({ piece, positions, dedication }: { piece: StagePiece; positions: Map<string, Vec3>; dedication: Dedication }) {
  const climb = pieceNumber(piece, 'climb', 30);
  const stop = pieceNumber(piece, 'stop', 0.9);
  const beat = pieceNumber(piece, 'beat', 0.9);
  const rise = pieceNumber(piece, 'rise', 0);

  const scene = useMemo(() => {
    const from = guestPlace(piece, positions);
    const to = new THREE.Vector3(...(positions.get(piece.ids[0]) ?? [0, 0, 0]));
    return {
      from,
      way: to.clone().sub(from),
      lights: Math.max(8, Math.ceil(from.distanceTo(to) / STEP)),
      his: new THREE.Color(TYPE_GLOW.mortal.color),
      rose: new THREE.Color(dedication.from),
      gold: new THREE.Color(dedication.to),
    };
  }, [piece, positions, dedication.from, dedication.to]);

  const write = useCallback(
    (buffers: SpriteBuffers): boolean => {
      const since = stage.time - piece.t;
      if (!stage.active || since < 0 || stage.time > piece.until) return false;
      const leaving = ease((piece.until - stage.time) / 1.6) * (rise > 0 ? ease(since / rise) : 1);
      const come = climb > 0 ? stop * ease(since / climb) : stop;
      const waiting = since > climb;
      // A glint that runs up the road again and again, the way it leads.
      const glint = ((since * 0.16) % 1) * come;
      const throb = waiting ? heartbeat((since - climb) * beat) : 0;

      for (let index = 0; index < scene.lights; index++) {
        const along = index / (scene.lights - 1);
        const at = index * 3;
        if (along > come) {
          buffers.size[index] = 0;
          buffers.color[at] = buffers.color[at + 1] = buffers.color[at + 2] = 0;
          continue;
        }
        buffers.position[at] = scene.from.x + scene.way.x * along;
        buffers.position[at + 1] = scene.from.y + scene.way.y * along;
        buffers.position[at + 2] = scene.from.z + scene.way.z * along;
        const fromHead = ((come - along) * scene.lights) / 2.2;
        const fromGlint = ((along - glint) * scene.lights) / 2.6;
        const head = Math.exp(-fromHead * fromHead);
        const spark = Math.exp(-fromGlint * fromGlint);
        // His white where it sets out; her rose and gold as it nears her.
        const near = along / Math.max(stop, 1e-3);
        const r = scene.his.r + (scene.rose.r - scene.his.r) * near + (scene.gold.r - scene.rose.r) * head;
        const g = scene.his.g + (scene.rose.g - scene.his.g) * near + (scene.gold.g - scene.rose.g) * head;
        const b = scene.his.b + (scene.rose.b - scene.his.b) * near + (scene.gold.b - scene.rose.b) * head;
        const light = (0.95 + 0.8 * spark + head * (2.4 + 2.2 * throb)) * leaving;
        buffers.color[at] = r * light;
        buffers.color[at + 1] = g * light;
        buffers.color[at + 2] = b * light;
        buffers.size[index] = 0.95 + head * (1.5 + 0.8 * throb) + 0.3 * spark;
      }
      return leaving > 0.002;
    },
    [piece, scene, climb, stop, beat, rise],
  );

  return <Sprites count={scene.lights} order={4} write={write} />;
}
