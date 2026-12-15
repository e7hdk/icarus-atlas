import { loadAtlasFile } from '@/features/atlas/useAtlasFile';
import type { DoorGift } from '@/features/galaxy/dedication';
import { giftSchema, type GiftScore } from './score';
import { openSealed, type Sealed } from './seal';

/** The gifts behind a door, opened. A door may keep several: they are sealed
 *  under one key (seal.ts, `beside`), so one answer opens them all, and a
 *  device that kept the key for the first has it for those that came after. */

/** A gift the key has opened. */
export interface OpenedGift {
  /** Its place among the door's gifts. */
  index: number;
  score: GiftScore;
}

/** Why a door stayed shut: its gifts could not be fetched, or the key is not theirs. */
export type DoorRefusal = 'unreachable' | 'unknown';

async function unseal(sealed: Sealed, key: CryptoKey): Promise<GiftScore> {
  return giftSchema.parse(await openSealed<unknown>(sealed, key));
}

/** Opens a door's gifts. `keyFor` gives the key to try, from the first gift's
 *  key derivation: derived from an answer, or one the device kept. The first
 *  gift is the door's proof: a key that does not open it is refused. A later
 *  gift that this key does not open was sealed apart from the rest, and is
 *  left closed. Rejects with a DoorRefusal. */
export async function openGifts(
  gifts: readonly DoorGift[],
  keyFor: (kdf: Sealed['kdf']) => Promise<CryptoKey>,
): Promise<{ opened: OpenedGift[]; key: CryptoKey }> {
  let sealed: Sealed[];
  try {
    sealed = await Promise.all(gifts.map((gift) => loadAtlasFile<Sealed>(gift.sealed)));
  } catch {
    throw 'unreachable' satisfies DoorRefusal;
  }
  let key: CryptoKey;
  const opened: OpenedGift[] = [];
  try {
    key = await keyFor(sealed[0].kdf);
    opened.push({ index: 0, score: await unseal(sealed[0], key) });
  } catch {
    throw 'unknown' satisfies DoorRefusal;
  }
  for (let index = 1; index < sealed.length; index++) {
    try {
      opened.push({ index, score: await unseal(sealed[index], key) });
    } catch {
      // Not this key's to open.
    }
  }
  return { opened, key };
}

/** The gifts of a door that are open to all, in the clear: no key is asked.
 *  Rejects with 'unreachable' when one cannot be fetched or read. */
export async function openPublic(gifts: readonly DoorGift[]): Promise<OpenedGift[]> {
  const open = gifts.flatMap((gift, index) => (gift.open ? [{ index, href: gift.open }] : []));
  try {
    return await Promise.all(open.map(async ({ index, href }) => ({ index, score: giftSchema.parse(await loadAtlasFile<unknown>(href)) })));
  } catch {
    throw 'unreachable' satisfies DoorRefusal;
  }
}

/** What a device remembers of a door: the key that opened it, and which of
 *  its gifts have been opened there. */
const KEPT = 'icarus-dedication:';
const SEEN = ':seen';

export const keptKey = (starId: string): string | null => localStorage.getItem(KEPT + starId);

export function keepKey(starId: string, raw: string): void {
  localStorage.setItem(KEPT + starId, raw);
}

export function forgetKey(starId: string): void {
  localStorage.removeItem(KEPT + starId);
}

/** The sealed files of the gifts this device has opened. A device that kept a
 *  key before the door kept this record has been through the first gift: the
 *  door then began it the moment it opened. */
export function seenGifts(starId: string, gifts: readonly DoorGift[]): Set<string> {
  try {
    const raw = localStorage.getItem(KEPT + starId + SEEN);
    if (raw) return new Set(JSON.parse(raw) as string[]);
  } catch {
    // An unreadable record is as good as none.
  }
  return new Set(keptKey(starId) ? [gifts[0].sealed] : []);
}

export function markSeen(starId: string, seen: ReadonlySet<string>): void {
  try {
    localStorage.setItem(KEPT + starId + SEEN, JSON.stringify([...seen]));
  } catch {
    // A device that keeps nothing shows every gift as it is.
  }
}
