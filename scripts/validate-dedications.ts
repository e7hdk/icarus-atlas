/** Validates what the dedications' doors ship. Run with: pnpm validate-dedications
 *
 * Contract (CLAUDE.md, Dedications):
 *   a dedicated star is a star of the atlas
 *   every file a door names (sealed, open, English, music) is under public/
 *   a sealed gift is a seal, and every gift after the first carries the first's
 *     key derivation: one answer opens them all
 *   a gift written in the clear parses as a score of the door's own star
 *   an English belongs to a gift open to all (in the clear it would unseal a
 *     sealed one), has a line for each line of the poem, and names on each the
 *     stars the poem names there
 * It reads only what the site ships: no passphrase is asked, and nothing of a
 * sealed gift is opened or printed.
 */

import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { englishFault, giftEnglishSchema } from '../src/features/dedication/english';
import { giftSchema } from '../src/features/dedication/score';
import type { Sealed } from '../src/features/dedication/seal';
import { DEDICATIONS } from '../src/features/galaxy/dedication';

const ROOT = join(import.meta.dirname, '..');
const errors: string[] = [];
const notes: string[] = [];
let gifts = 0;
let opened = 0;

/** A file a door names, as the site serves it: read from public/, or null with the fault noted. */
function shipped(href: string, what: string): unknown {
  const path = join(ROOT, 'public', href);
  if (!href.startsWith('/') || !existsSync(path)) {
    errors.push(`${what}: ${href} is not under public/`);
    return null;
  }
  try {
    return JSON.parse(readFileSync(path, 'utf8')) as unknown;
  } catch {
    errors.push(`${what}: ${href} is not JSON`);
    return null;
  }
}

const isSeal = (value: unknown): value is Sealed => {
  const seal = value as Partial<Sealed> | null;
  return seal?.v === 1 && seal.kdf?.name === 'PBKDF2' && typeof seal.kdf.salt === 'string' && typeof seal.iv === 'string' && typeof seal.data === 'string';
};

for (const [star, dedication] of Object.entries(DEDICATIONS)) {
  if (!existsSync(join(ROOT, 'data', 'characters', `${star}.json`))) errors.push(`${star}: not a star of the atlas`);
  const door = dedication.door;
  if (!door) continue;
  let first: Sealed | null = null;
  door.gifts.forEach((gift, index) => {
    const what = `${star}, gift ${index + 1}`;

    const seal = shipped(gift.sealed, what);
    if (seal !== null && !isSeal(seal)) errors.push(`${what}: ${gift.sealed} is not a seal`);
    else if (isSeal(seal)) {
      if (index === 0) first = seal;
      else if (first && JSON.stringify(seal.kdf) !== JSON.stringify(first.kdf)) errors.push(`${what}: ${gift.sealed} was not sealed beside the first gift, so the door's answer does not open it`);
    }

    if (gift.music && !existsSync(join(ROOT, 'public', gift.music))) errors.push(`${what}: ${gift.music} is not under public/`);

    const open = gift.open ? giftSchema.safeParse(shipped(gift.open, what)) : null;
    if (open && !open.success) errors.push(`${what}: ${gift.open} is not a score`);
    if (open?.success && open.data.star !== star) errors.push(`${what}: ${gift.open} is a gift for ${open.data.star}`);

    if (!gift.english) return;
    if (!gift.open) {
      errors.push(`${what}: an English in the clear for a gift that is sealed`);
      return;
    }
    const english = giftEnglishSchema.safeParse(shipped(gift.english, what));
    if (!english.success) {
      errors.push(`${what}: ${gift.english} is not a gift's English`);
      return;
    }
    if (!open?.success) return;
    const fault = englishFault(open.data.poem, english.data.poem);
    if (fault) errors.push(`${what}: ${gift.english}: ${fault}`);
    else notes.push(`${what}: ${english.data.poem.length} lines in English, line for line beside the poem`);
  });
  gifts += door.gifts.length;
  opened += door.gifts.filter((gift) => gift.open).length;
}

if (errors.length > 0) {
  console.error(`Dedications: ${errors.length} problem${errors.length === 1 ? '' : 's'}`);
  for (const error of errors) console.error(`  ✗ ${error}`);
  process.exit(1);
}
const stars = Object.keys(DEDICATIONS).length;
console.log(`Dedications: ${stars} star${stars === 1 ? '' : 's'} given, ${gifts} gift${gifts === 1 ? '' : 's'} behind their doors, ${opened} open to all — all sound.`);
for (const note of notes) console.log(`  · ${note}`);
