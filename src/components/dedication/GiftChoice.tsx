'use client';

import type { CSSProperties } from 'react';
import type { OpenedGift } from '@/features/dedication/gifts';
import { plainLine } from '@/features/dedication/score';
import type { Dedication, DedicationDoor } from '@/features/galaxy/dedication';

const NUMERALS = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI', 'XII'];
const COUNTS = ['', 'One poem', 'Two poems', 'Three poems', 'Four poems', 'Five poems', 'Six poems', 'Seven poems'];

/** The numeral a door's gift goes by: the gifts carry no titles of their own. */
export const giftNumeral = (index: number): string => NUMERALS[index] ?? String(index + 1);

const wayClass = 'flex-1 border px-4 py-2.5 text-center font-display text-[10.5px] uppercase tracking-[0.2em] transition-all';
const cardClass = 'flex flex-col border px-5 py-3.5 backdrop-blur-md sm:px-6 sm:py-5';
/** Two in a row from a tablet up; a count that goes by threes stands three in a row where the screen has the width. */
const PAIRS = 'max-w-[46rem]';
const THREES = 'max-w-[46rem] lg:max-w-[69.5rem] lg:grid-cols-3';
/** A last card with no pair stands in the middle, under the pair above it. */
const LONE = 'sm:last:col-span-2 sm:last:mx-auto sm:last:w-[calc(50%-0.5rem)]';
const LONE_OF_THREES = 'lg:last:col-span-1 lg:last:mx-0 lg:last:w-auto';

/** A small padlock, for a gift still sealed. */
function Padlock({ color }: { color: string }) {
  return (
    <svg viewBox="0 0 12 14" className="h-3 w-[11px]" fill="none" stroke={color} strokeWidth="1.1" aria-hidden>
      <path d="M3.2 6V4.2a2.8 2.8 0 0 1 5.6 0V6" />
      <rect x="1.5" y="6" width="9" height="7" rx="1" />
    </svg>
  );
}

/** The gifts of a door that keeps more than one, over the sky: each by its
 *  numeral and its first line, as an untitled poem is known, with the two ways
 *  into it. One the device has not opened yet, where it has opened another, is
 *  marked new. Where some are open to all, the visitor without the answer sees
 *  those, and the sealed ones as sealed, each with the way to the question. */
export function GiftChoice({
  dedication,
  door,
  gifts,
  sealed = [],
  fresh,
  greeting,
  onWatch,
  onRead,
  onUnlock,
  onLeave,
}: {
  dedication: Dedication;
  door: DedicationDoor;
  gifts: OpenedGift[];
  /** The places of the door's gifts this visitor has not opened. */
  sealed?: readonly number[];
  /** The places (OpenedGift.index) of the gifts to mark as new. */
  fresh: ReadonlySet<number>;
  greeting?: string;
  onWatch: (gift: OpenedGift) => void;
  onRead: (gift: OpenedGift) => void;
  /** To the door's question, from a sealed gift. */
  onUnlock?: () => void;
  onLeave: () => void;
}) {
  const clip: CSSProperties = { backgroundImage: `linear-gradient(90deg, ${dedication.from}, ${dedication.to})`, WebkitBackgroundClip: 'text', backgroundClip: 'text', color: 'transparent' };
  const cards = [...gifts.map((gift) => ({ index: gift.index, gift })), ...sealed.map((index) => ({ index, gift: null }))].sort((a, b) => a.index - b.index);
  const count = cards.length;
  const threes = count % 3 === 0;
  const card = count > 1 && count % 2 === 1 ? `${cardClass} ${LONE}${threes ? ` ${LONE_OF_THREES}` : ''}` : cardClass;

  return (
    <div className="fixed inset-0 z-40 flex flex-col items-center overflow-y-auto overscroll-contain px-5 pb-[max(7vh,3.2rem)] pt-16 sm:pt-20 motion-safe:animate-[gift-rise_1400ms_cubic-bezier(0.2,0.7,0.2,1)_500ms_both]">
      <div className="pointer-events-none fixed inset-x-0 bottom-0 h-[78vh] bg-gradient-to-t from-cosmos-deep/95 via-cosmos-deep/70 to-transparent" />
      {/* The cards stand at the foot of the screen. On one too short for them they begin at its head and the screen
          scrolls: what `justify-end` pushes out over the top cannot be scrolled to, so a spacer takes the room instead. */}
      <div className="flex-1" aria-hidden />
      {/* On a phone the cards reach up to the star: where there is a greeting, it alone stands over them. */}
      <div className={`relative w-28 shrink-0 items-center gap-2.5 ${greeting ? 'hidden sm:flex' : 'flex'}`} aria-hidden>
        <span className="h-px flex-1" style={{ background: `linear-gradient(to right, transparent, ${dedication.from}99)` }} />
        <span className="h-1.5 w-1.5 rotate-45 border" style={{ borderColor: `${dedication.to}cc`, background: `${dedication.from}33`, boxShadow: `0 0 10px ${dedication.color}88` }} />
        <span className="h-px flex-1" style={{ background: `linear-gradient(to left, transparent, ${dedication.to}99)` }} />
      </div>
      <p className={`relative mt-4 font-display text-[10px] uppercase tracking-[0.36em] ${greeting ? 'max-sm:hidden' : ''}`} style={clip}>
        {COUNTS[count] ?? `${count} poems`}
      </p>
      {greeting && <p className="relative text-center sm:mt-3 font-body text-[24px] italic text-aether [text-shadow:0_2px_22px_rgba(5,2,15,0.95)]">{greeting}</p>}

      <ol className={`relative mt-5 grid w-full gap-3 sm:mt-7 sm:grid-cols-2 sm:gap-4 ${threes ? THREES : PAIRS}`}>
        {cards.map(({ index, gift }) => {
          if (!gift) {
            return (
              <li
                key={`sealed-${index}`}
                className={card}
                style={{ borderColor: `${dedication.color}33`, background: 'rgb(9 5 28 / 0.62)' }}
              >
                <div className="flex items-baseline justify-between gap-3">
                  <span className="font-display text-[22px] tracking-[0.2em] opacity-70" style={clip}>
                    {giftNumeral(index)}
                  </span>
                  <span className="flex items-center gap-2 font-display text-[9px] uppercase tracking-[0.32em] text-aether-faint">
                    <Padlock color={dedication.to} />
                    Sealed
                  </span>
                </div>
                <p className="mt-2 font-body text-[19px] italic leading-snug text-aether-muted sm:min-h-[3.1em]">{door.kept ?? 'Sealed.'}</p>
                {onUnlock && (
                  <div className="mt-auto flex gap-2.5 pt-3.5 sm:pt-4">
                    <button
                      type="button"
                      onClick={onUnlock}
                      className={`${wayClass} hover:border-white/30`}
                      style={{ borderColor: `${dedication.color}4d`, color: dedication.color, background: `${dedication.color}0a` }}
                    >
                      {door.whisper}
                    </button>
                  </div>
                )}
              </li>
            );
          }
          const { score } = gift;
          const isNew = fresh.has(gift.index);
          const minutes = Math.max(1, Math.round(score.end / 60));
          return (
            <li
              key={gift.index}
              className={card}
              style={{
                borderColor: `${dedication.color}${isNew ? '8c' : '3d'}`,
                background: 'rgb(9 5 28 / 0.62)',
                boxShadow: isNew ? `0 0 34px ${dedication.color}24, inset 0 0 22px ${dedication.color}0f` : undefined,
              }}
            >
              <div className="flex items-baseline justify-between gap-3">
                <span className="font-display text-[22px] tracking-[0.2em]" style={clip}>
                  {giftNumeral(gift.index)}
                </span>
                {isNew && (
                  <span className="flex items-center gap-2 font-display text-[9px] uppercase tracking-[0.32em]" style={{ color: dedication.to }}>
                    <span className="h-1.5 w-1.5 rounded-full motion-safe:animate-pulse" style={{ background: dedication.to, boxShadow: `0 0 9px ${dedication.to}` }} aria-hidden />
                    New
                  </span>
                )}
              </div>
              <p className="mt-2 font-body text-[19px] italic leading-snug text-aether/95 sm:min-h-[3.1em]">“{plainLine(score.poem[0])}…”</p>
              <p className="mt-2 font-display text-[9px] uppercase tracking-[0.26em] text-aether-faint">
                {score.poem.length} lines · {minutes} min
              </p>
              <div className="mt-3.5 flex gap-2.5 sm:mt-4">
                <button
                  type="button"
                  onClick={() => onWatch(gift)}
                  className={wayClass}
                  style={{ borderColor: `${dedication.color}73`, color: dedication.color, background: `${dedication.color}14` }}
                >
                  Watch
                </button>
                <button type="button" onClick={() => onRead(gift)} className={`${wayClass} border-glass-border text-aether-muted hover:border-white/30 hover:text-aether`}>
                  Read
                </button>
              </div>
            </li>
          );
        })}
      </ol>

      <button type="button" onClick={onLeave} className="relative mt-6 shrink-0 font-display text-[10px] uppercase tracking-[0.26em] text-aether-faint transition-colors hover:text-aether">
        Return to the galaxy
      </button>
    </div>
  );
}
