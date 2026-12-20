import { TYPE_GLOW, type CharacterType } from '@/types/character';

/** A dedication: one star given as a gift. It is NOT mythology. Nothing here
 *  is a sourced fact, and the figure's data (`type`, prose, sources) stays as
 *  the ancient authors tell it: Hesiod names Calliope the chiefest of the Muses
 *  (Theogony 79), so "Greatest Muse" lives only here, as a dedication.
 *
 *  A dedication changes how a star LOOKS and how its badge reads, never where
 *  it stands: the layout engine does not read this file, so the galaxy's
 *  places, rings and gates are untouched. */
/** One gift behind a door: a sealed score, and the music it is performed to. */
export interface DoorGift {
  /** The sealed gift, under public/. */
  sealed: string;
  /** The same gift in the clear, under public/, once its giver has made it
   *  public: anyone who comes to the door may watch and read it. The sealed
   *  copy stays, for the first gift is the door's proof of its answer and the
   *  later ones share its key. */
  open?: string;
  /** The gift's poem in English, under public/: a line for each line, naming
   *  the same stars (src/features/dedication/english.ts). It stands in the
   *  clear, so only a gift that is `open` may have one; its leaf then reads in
   *  the original, in English, or in both side by side. */
  english?: string;
  /** The music the gift is performed to, under public/: the performance keeps its time. */
  music?: string;
}

/** A door at the foot of a dedicated star's panel: it leads to a page of its
 *  own, where what the door keeps (src/features/dedication) opens to the one
 *  who knows its answer. A gift ships as ciphertext, unless its giver has
 *  made it public (`DoorGift.open`). */
export interface DedicationDoor {
  /** The door's page. */
  route: string;
  /** The words that lead to the door's question: at the foot of the panel
   *  while every gift is sealed, and on a sealed gift's card once one is open. */
  whisper: string;
  /** The words at the foot of the panel once a gift is open to all. */
  invitation?: string;
  /** What a sealed gift's card says to one who has not opened the door. */
  kept?: string;
  /** What the door asks; the answer is a day. */
  prompt: string;
  /** The gifts behind the door, in the order they were given. One answer
   *  opens them all: each is sealed under the key of the first
   *  (scripts/seal-dedication.ts, `--beside`). */
  gifts: readonly DoorGift[];
  /** The star's world radius on the gift's stage. A performance is written in
   *  the distances of the sky it was scored in, round the star as it then was;
   *  the stage keeps both (the sky at REFERENCE_SPACING), whatever the atlas
   *  has become since. */
  stageSize: number;
}

export interface Dedication {
  /** Shown in place of the type on the star's badge. */
  label: string;
  /** The line of dedication under the badges. */
  line: string;
  /** The two colours the star's light drifts between. */
  from: string;
  to: string;
  /** The steady colour for text and chrome: between `from` and `to`. */
  color: string;
  /** World radius of the star in the sky as composed (compare STAR_SIZE: an
   *  Olympian is 0.95). Spread wider, the sky carries the star with it
   *  (`dedicatedSize`). */
  size: number;
  /** How hot it burns (compare STAR_RADIANCE: an Olympian is 1.3). */
  radiance: number;
  /** Resting diffraction spikes (compare STAR_SPIKE: an Olympian is 0.5). */
  spike: number;
  door?: DedicationDoor;
}

const ROSE = '#f9a8c4';
const GOLD = '#f7c873';

export const DEDICATIONS: Readonly<Record<string, Dedication>> = {
  'thalia-muse': {
    label: 'Greatest Muse',
    line: 'Dedicated to Talia',
    from: ROSE,
    to: GOLD,
    color: '#f8b89c',
    size: 7.2,
    radiance: 1.45,
    spike: 0.75,
    door: {
      route: '/talia',
      whisper: 'I am Talia',
      invitation: 'The poems written for her',
      kept: 'It opens to her alone.',
      prompt: 'Then tell the sky the day you were born.',
      gifts: [
        {
          sealed: '/dedication/talia.json',
          open: '/dedication/talia.open.json',
          english: '/dedication/talia.en.json',
          music: '/audio/dawn-on-the-lyre.mp3',
        },
        { sealed: '/dedication/talia-2.json', music: '/audio/the-hanging-lyre-note.mp3' },
        { sealed: '/dedication/talia-3.json', music: '/audio/the-last-warm-note.mp3' },
      ],
      stageSize: 2.4,
    },
  },
};

/** The star's dedication, if it was given one. */
export function dedicationOf(id: string): Dedication | undefined {
  return DEDICATIONS[id];
}

/** A dedicated star's world radius in a sky spread `reach` times wider than
 *  composed (features/galaxy/spacing.ts). The other stars keep their size and
 *  grow small in a wide sky; a gift grows with the sky, and so keeps its
 *  place in the view from however far it is seen. */
export function dedicatedSize(gift: Dedication, reach: number): number {
  return gift.size * reach;
}

/** The colour a figure is drawn and written in: its dedication's, else its type's glow. */
export function glowColorOf(id: string, type: CharacterType): string {
  return DEDICATIONS[id]?.color ?? TYPE_GLOW[type].color;
}

/** How fast a dedicated star's light drifts between its two colours (radians per second). */
export const DEDICATION_DRIFT = 0.45;
