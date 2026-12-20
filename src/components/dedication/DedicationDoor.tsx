'use client';

import { useCallback, useEffect, useMemo, useRef, useState, type RefObject } from 'react';
import { useRouter } from 'next/navigation';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { GalaxyCanvas } from '@/components/galaxy/GalaxyCanvas';
import type { CameraAim } from '@/components/galaxy/CameraRig';
import type { GalaxySky } from '@/components/galaxy/GalaxyDoor';
import { discRadiusOf } from '@/components/galaxy/discRadius';
import { DoorUnavailable } from '@/components/ui/DoorUnavailable';
import { Link } from '@/components/ui/Link';
import { ATLAS_FILES } from '@/features/atlas/files';
import { useAtlasFile } from '@/features/atlas/useAtlasFile';
import { Director, StageClock, resolveShot, type StagePiece, type StageSky } from '@/features/dedication/director';
import { forgetKey, keepKey, keptKey, markSeen, openGifts, openPublic, seenGifts, type DoorRefusal, type OpenedGift } from '@/features/dedication/gifts';
import { GiftMusic, type MusicRefusal } from '@/features/dedication/music';
import { canUnseal, exportKey, importKey } from '@/features/dedication/seal';
import { resetStage, stage } from '@/features/dedication/stage';
import { useDoorStore } from '@/features/dedication/store';
import { fetchEnglish, useGiftEnglish } from '@/features/dedication/useGiftEnglish';
import { dedicationOf, type Dedication, type DedicationDoor as DoorConfig } from '@/features/galaxy/dedication';
import { REFERENCE_SPACING } from '@/features/galaxy/spacing';
import { useGalaxyStore } from '@/features/galaxy/store';
import { useGalaxyPositions } from '@/features/galaxy/usePositions';
import { DoorLock } from './DoorLock';
import { GiftChoice, giftNumeral } from './GiftChoice';
import { GiftDoors, GiftLeaf } from './GiftLeaf';
import { GiftPerformance } from './GiftPerformance';
import { StagePieces } from './pieces/StagePieces';

/** The page behind a dedicated star's door (src/features/galaxy/dedication.ts).
 *  It is the atlas's own galaxy, hushed round the one star, and over it in turn:
 *  the door's question, the performance of a gift, and the leaf it stays on.
 *  A gift arrives sealed (src/features/dedication/seal.ts) and is opened here,
 *  in the visitor's browser, by the answer; the device then keeps the key, so
 *  the door asks once. A door that keeps several gifts opens them all with
 *  that one answer, and lets the visitor choose among them (`choosing`). A
 *  gift its giver has made public is open to anyone who comes: the visitor
 *  without the answer chooses among those, the sealed ones shown as sealed. */

type Phase = 'arriving' | 'lock' | 'welcome' | 'choosing' | 'playing' | 'ended' | 'reading';

interface Show {
  director: Director;
  clock: StageClock;
  music: GiftMusic | null;
}

/** The light the rest of the sky keeps while the star waits, and how near the camera stands. */
const REST_FLOOR = 0.3;
const REST_DISTANCE = 30;
const CENTRE: CameraAim = { right: 0, up: 0 };
/** How loud a gift's music plays: the level it was scored at (the atlas's
 *  default music volume, raised as a show's own track is). The door keeps it
 *  whatever the atlas's music switch and slider say elsewhere. */
const GIFT_VOLUME = 0.81;

/** Runs the show inside the canvas, a frame at a time, before the stars are drawn. */
function StageDriver({ show }: { show: RefObject<Show | null> }) {
  useFrame((_, delta) => {
    const current = show.current;
    if (!current) return;
    const { director, clock } = current;
    clock.tick(delta);
    director.frame(clock.time);
    const door = useDoorStore.getState();
    const spoken = director.spoken(clock.time);
    if (door.spoken !== spoken) door.setSpoken(spoken);
    if (clock.time >= clock.end && !door.ended) door.setEnded(true);
  }, -2);
  return null;
}

/** The stage's night: a black shell round the camera, drawn over the backdrop
 *  (dome, field stars, nebula) and under the atlas's own stars and lines. */
function StageVeil() {
  const mesh = useRef<THREE.Mesh>(null);
  const material = useRef<THREE.MeshBasicMaterial>(null);
  useFrame(({ camera }) => {
    const shell = mesh.current;
    if (!shell || !material.current) return;
    const darkness = stage.active ? stage.veil : 0;
    shell.visible = darkness > 0.002;
    shell.position.copy(camera.position);
    material.current.opacity = darkness;
  });
  return (
    <mesh ref={mesh} renderOrder={2} frustumCulled={false} visible={false}>
      <sphereGeometry args={[40, 16, 12]} />
      <meshBasicMaterial ref={material} color="#000000" transparent opacity={0} depthTest={false} depthWrite={false} side={THREE.BackSide} toneMapped={false} />
    </mesh>
  );
}

function Stage({ sky, starId, dedication, door }: { sky: GalaxySky; starId: string; dedication: Dedication; door: DoorConfig }) {
  // The gift is performed in the sky it was scored in: the stars as far apart as
  // they then stood, round the star at the size it then had.
  const positions = useGalaxyPositions(sky.characters, sky.relations, sky.bakedLayout, 'galaxy', REFERENCE_SPACING);
  const reading = useMemo(() => ({ aim: CENTRE, labels: false, sizes: { [starId]: door.stageSize } }), [starId, door.stageSize]);
  const router = useRouter();
  const [phase, setPhase] = useState<Phase>('arriving');
  /** What the door keeps, once opened, and the gift now performed or read. */
  const [gifts, setGifts] = useState<OpenedGift[] | null>(null);
  const [chosen, setChosen] = useState<OpenedGift | null>(null);
  /** The sealed files of the gifts this device has opened before. */
  const [seen, setSeen] = useState<ReadonlySet<string>>(new Set());
  /** The words for the one who comes back with the door already open. */
  const [greeting, setGreeting] = useState<string | undefined>(undefined);
  const [risen, setRisen] = useState(false);
  /** The set pieces of the show now running, drawn in the canvas. */
  const [pieces, setPieces] = useState<StagePiece[]>([]);
  const show = useRef<Show | null>(null);
  /** Each gift's music, by its place among the door's gifts, once made. */
  const music = useRef<(GiftMusic | null | undefined)[]>([]);

  /** A gift's music, made the first time the gift may be played: a sealed
   *  gift's track is not fetched for one who cannot open it. The music is part
   *  of the gift: it plays even for a visitor who has turned the atlas's
   *  ambient music off, which governs the atlas's own score and nothing here. */
  const tuneFor = useCallback(
    (index: number): GiftMusic | null => {
      const made = music.current[index];
      if (made !== undefined) return made;
      const track = door.gifts[index]?.music;
      const tune = track ? new GiftMusic(track, GIFT_VOLUME) : null;
      music.current[index] = tune;
      return tune;
    },
    [door.gifts],
  );

  const view = useCallback(
    (): StageSky => ({
      characters: sky.characters,
      positions,
      discRadius: discRadiusOf(positions),
      aspect: window.innerWidth / Math.max(1, window.innerHeight),
    }),
    [sky.characters, positions],
  );

  /** The sky at rest: hushed round the one star, the camera drawn up to it.
   *  `inside` begins within the star's own light and draws back out of it. */
  const rest = useCallback(
    (inside: boolean): number => {
      const sight = view();
      const galaxy = useGalaxyStore.getState();
      stage.active = true;
      stage.floor = REST_FLOOR;
      stage.veil = 0;
      stage.gains.clear();
      galaxy.setLit({ stars: [starId], relations: [], accent: [] });
      const framing = resolveShot({ t: 0, kind: 'shot', focus: [starId], distance: REST_DISTANCE, elevation: 14, ease: 1.7, drift: 0.5 }, sight);
      if (!inside) {
        galaxy.setShot(framing);
        return 0;
      }
      galaxy.setShot({ ...resolveShot({ t: 0, kind: 'shot', focus: [starId], distance: 3.5, elevation: 14 }, sight), jump: true });
      return window.setTimeout(() => useGalaxyStore.getState().setShot(framing), 160);
    },
    [view, starId],
  );

  // Arrive: take the stage, and try the key this device may already keep.
  useEffect(() => {
    useDoorStore.getState().setCurtain(true);
    // Whoever came through the star's panel still has it selected: the stage
    // wants no ring round it, and no dive left running.
    useGalaxyStore.getState().select(null);
    const drawBack = rest(true);
    const rise = window.setTimeout(() => setRisen(true), 80);
    const kept = canUnseal() ? keptKey(starId) : null;
    const anyOpen = door.gifts.some((entry) => entry.open);
    // The music of the gifts this visitor may play loads while the door still
    // asks: all of them, unless some are open and the door may stay shut.
    door.gifts.forEach((entry, index) => {
      if (kept || !anyOpen || entry.open) tuneFor(index);
    });
    // The English of a gift open to all is sent for now, for its leaf.
    fetchEnglish(door.gifts);
    const bless = () => music.current.forEach((tune) => tune?.bless());
    const gestures = ['pointerup', 'touchend', 'click', 'keydown'] as const;
    for (const gesture of gestures) window.addEventListener(gesture, bless, { capture: true });
    let live = true;
    void (async () => {
      if (kept) {
        const before = seenGifts(starId, door.gifts);
        try {
          const { opened } = await openGifts(door.gifts, () => importKey(kept));
          if (!live) return;
          setGifts(opened);
          setChosen(opened[0]);
          setSeen(before);
          setGreeting(`Welcome back, ${opened[0].score.title}.`);
          setPhase(opened.length > 1 ? 'choosing' : 'welcome');
          return;
        } catch (refusal) {
          // A gift sealed anew no longer opens under the old key: ask again.
          if ((refusal as DoorRefusal) === 'unknown') forgetKey(starId);
        }
      }
      // Without the answer: the gifts open to all, the sealed ones beside them.
      if (anyOpen) {
        try {
          const shown = await openPublic(door.gifts);
          if (!live) return;
          setGifts(shown);
          setSeen(seenGifts(starId, door.gifts));
          setPhase('choosing');
          return;
        } catch {
          // The door's question still stands.
        }
      }
      if (live) setPhase('lock');
    })();
    return () => {
      live = false;
      window.clearTimeout(drawBack);
      window.clearTimeout(rise);
      for (const gesture of gestures) window.removeEventListener(gesture, bless, { capture: true });
      music.current.forEach((tune) => tune?.dispose());
      music.current = [];
      show.current = null;
      resetStage();
      const galaxy = useGalaxyStore.getState();
      galaxy.setLit(null);
      galaxy.setShot(null);
      const doorState = useDoorStore.getState();
      doorState.setCurtain(false);
      doorState.setPlaying(false);
      doorState.setSpoken(-1);
      doorState.setEnded(false);
    };
  }, [rest, starId, door.gifts, tuneFor]);

  // The performance reaching its end opens the ways on.
  useEffect(
    () =>
      useDoorStore.subscribe((state, before) => {
        if (state.ended && !before.ended) setPhase((current) => (current === 'playing' ? 'ended' : current));
      }),
    [],
  );

  /** Starts the show's music at the second the show has got to; from then on
   *  the show keeps the music's time. A browser that wants a touch first holds
   *  a show that has barely begun, so that the next touch starts both; a track
   *  that cannot be had is done without, and the show runs on its own. */
  const strike = useCallback((current: Show) => {
    const tune = current.music;
    if (!tune) return;
    tune.start(() => current.clock.time).then(
      () => {
        if (show.current !== current || !current.clock.playing) {
          tune.pause();
          return;
        }
        current.clock.follow(tune.audio);
      },
      (refusal: MusicRefusal) => {
        if (show.current !== current) return;
        if (refusal === 'lost') current.music = null;
        else if (current.clock.time < 2) {
          current.clock.playing = false;
          useDoorStore.getState().setPlaying(false);
        }
      },
    );
  }, []);

  /** The gift has been opened on this device: the door stops calling it new. */
  const note = useCallback(
    (gift: OpenedGift) => {
      setSeen((before) => {
        const sealed = door.gifts[gift.index].sealed;
        if (before.has(sealed)) return before;
        const after = new Set(before).add(sealed);
        markSeen(starId, after);
        return after;
      });
    },
    [door.gifts, starId],
  );

  const begin = useCallback(
    (gift: OpenedGift) => {
      const { score } = gift;
      const clock = new StageClock(score.end);
      clock.playing = true;
      const director = new Director(score, view(), { lit: [starId], floor: REST_FLOOR });
      // One gift's music at a time: another's, left sounding, is stilled.
      music.current.forEach((tune, index) => {
        if (index !== gift.index) tune?.pause();
      });
      const current: Show = { director, clock, music: tuneFor(gift.index) };
      show.current = current;
      setChosen(gift);
      setGreeting(undefined);
      note(gift);
      setPieces(director.pieces);
      strike(current);
      // A handle for automated checks, as the galaxy keeps one: the running show's clock.
      (window as unknown as { __door?: unknown }).__door = show.current;
      const doorState = useDoorStore.getState();
      doorState.setSpoken(-1);
      doorState.setEnded(false);
      doorState.setPlaying(true);
      setPhase('playing');
    },
    [view, starId, strike, note, tuneFor],
  );

  const open = useCallback(
    (opened: OpenedGift[], key: CryptoKey) => {
      // The record of what was opened here begins with the key: a device that
      // keeps a key and no record is one from before the door kept any.
      const before = seenGifts(starId, door.gifts);
      exportKey(key).then(
        (raw) => {
          keepKey(starId, raw);
          markSeen(starId, before);
        },
        () => {},
      );
      setGifts(opened);
      setSeen(before);
      // The music of the gifts the answer has just opened.
      for (const entry of opened) tuneFor(entry.index);
      // A door with one gift begins it the moment it opens; one with more lets it be chosen.
      if (opened.length === 1) begin(opened[0]);
      else setPhase('choosing');
    },
    [begin, starId, door.gifts, tuneFor],
  );

  const read = useCallback(
    (gift: OpenedGift) => {
      setChosen(gift);
      setGreeting(undefined);
      note(gift);
      setPhase('reading');
    },
    [note],
  );

  const toggle = useCallback(() => {
    const current = show.current;
    if (!current) return;
    current.clock.playing = !current.clock.playing;
    if (!current.clock.playing) current.music?.pause();
    else if (current.clock.following) current.music?.resume();
    else strike(current);
    useDoorStore.getState().setPlaying(current.clock.playing);
  }, [strike]);

  // A show nobody is looking at holds, music and all, until they come back to it.
  useEffect(() => {
    const onHidden = () => {
      const current = show.current;
      if (!document.hidden || !current?.clock.playing || useDoorStore.getState().ended) return;
      current.clock.playing = false;
      current.music?.pause();
      useDoorStore.getState().setPlaying(false);
    };
    document.addEventListener('visibilitychange', onHidden);
    return () => document.removeEventListener('visibilitychange', onHidden);
  }, []);

  const step = useCallback((by: 1 | -1) => {
    const current = show.current;
    if (current) current.clock.seek(current.director.step(current.clock.time, by));
  }, []);

  /** Out of the performance before its end: the sky goes back to rest. */
  const fold = useCallback(() => {
    show.current?.music?.stop();
    show.current = null;
    setPieces([]);
    useDoorStore.getState().setPlaying(false);
    rest(false);
    setPhase('ended');
  }, [rest]);

  /** Back to the door's gifts, the sky at rest behind them. */
  const choose = useCallback(() => {
    show.current?.music?.stop();
    show.current = null;
    setPieces([]);
    useDoorStore.getState().setPlaying(false);
    rest(false);
    setPhase('choosing');
  }, [rest]);

  const leave = useCallback(() => router.push(`/?fly=${starId}`), [router, starId]);

  const gift = chosen?.score ?? null;
  const english = useGiftEnglish(chosen ? door.gifts[chosen.index] : undefined, gift);
  const several = door.gifts.length > 1;
  const others = !several ? undefined : door.gifts.length === 2 ? 'The other poem' : 'The other poems';
  /** The places of the gifts this visitor has not opened: sealed to them. */
  const sealed = useMemo(() => {
    if (!gifts) return [];
    const opened = new Set(gifts.map((entry) => entry.index));
    return door.gifts.map((_, index) => index).filter((index) => !opened.has(index));
  }, [gifts, door.gifts]);
  /** Back from the question to the gifts that are open to all, where there are any. */
  const back = gifts !== null && gifts.length > 0 ? () => setPhase('choosing') : undefined;
  /** New: a gift not yet opened on a device that has opened another. */
  const fresh = useMemo(() => {
    const places = new Set<number>();
    if (seen.size === 0 || !gifts) return places;
    for (const entry of gifts) if (!seen.has(door.gifts[entry.index].sealed)) places.add(entry.index);
    return places;
  }, [seen, gifts, door.gifts]);

  return (
    <div className="fixed inset-0 bg-cosmos-deep">
      <div className={`pointer-events-none fixed inset-0 transition-opacity duration-[1800ms] ease-out ${risen ? 'opacity-100' : 'opacity-0'}`} aria-hidden>
        <GalaxyCanvas characters={sky.characters} relations={sky.relations} positions={positions} spacing={REFERENCE_SPACING} reading={reading}>
          <StageVeil />
          <StageDriver show={show} />
          <StagePieces pieces={pieces} positions={positions} dedication={dedication} />
        </GalaxyCanvas>
      </div>

      {(phase === 'lock' || phase === 'welcome' || phase === 'choosing') && (
        <Link
          href={`/?fly=${starId}`}
          className="fixed left-4 top-[max(0.9rem,env(safe-area-inset-top))] z-50 font-display text-[10px] uppercase tracking-[0.26em] text-aether-faint transition-colors hover:text-aether sm:left-6"
        >
          ← The galaxy
        </Link>
      )}
      {phase === 'lock' && <DoorLock dedication={dedication} door={door} onOpen={open} onBack={back} />}
      {phase === 'welcome' && chosen && (
        <GiftDoors dedication={dedication} greeting={greeting} onWatch={() => begin(chosen)} onRead={() => read(chosen)} onLeave={leave} />
      )}
      {phase === 'choosing' && gifts && (
        <GiftChoice
          dedication={dedication}
          door={door}
          gifts={gifts}
          sealed={sealed}
          fresh={fresh}
          greeting={greeting}
          onWatch={begin}
          onRead={read}
          onUnlock={() => setPhase('lock')}
          onLeave={leave}
        />
      )}
      {phase === 'playing' && gift && (
        <GiftPerformance gift={gift} dedication={dedication} characters={sky.characters} onToggle={toggle} onStep={step} onLeave={fold} />
      )}
      {phase === 'ended' && chosen && (
        <GiftDoors dedication={dedication} others={others} onWatch={() => begin(chosen)} onRead={() => read(chosen)} onOthers={choose} onLeave={leave} />
      )}
      {phase === 'reading' && chosen && gift && (
        <GiftLeaf
          gift={gift}
          english={english}
          dedication={dedication}
          characters={sky.characters}
          numeral={several ? giftNumeral(chosen.index) : undefined}
          others={others}
          onWatch={() => begin(chosen)}
          onOthers={choose}
          onLeave={leave}
        />
      )}
    </div>
  );
}

export function DedicationDoor({ starId }: { starId: string }) {
  const { data: sky, failed } = useAtlasFile<GalaxySky>(ATLAS_FILES.galaxy);
  const dedication = dedicationOf(starId);
  if (!dedication?.door) return null;
  if (failed) return <DoorUnavailable what="The sky" />;
  if (!sky) return <div className="fixed inset-0 bg-cosmos-deep" />;
  return <Stage sky={sky} starId={starId} dedication={dedication} door={dedication.door} />;
}
