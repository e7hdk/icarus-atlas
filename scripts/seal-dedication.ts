/** Seals a gift's score for a dedication's door (src/features/dedication).
 *
 *  The score is a private module, its default export a GiftScore, and is kept
 *  out of the repository: the atlas is public, and a gift is for one reader.
 *  This checks the score, seals it under the passphrase and writes the one
 *  file the site ships. The passphrase is read from the environment variable
 *  DEDICATION_KEY and is written nowhere.
 *
 *  A door that keeps several gifts opens them all with one key: every gift
 *  after the first is sealed `--beside` the first, which gives it the first's
 *  salt. The passphrase must then open the first gift, or nothing is written.
 *
 *  A gift its giver has made public is written once more beside its seal, in
 *  the clear (`--open`): checked as a sealed one is, and read by anyone who
 *  comes to the door (DoorGift.open). It asks for no passphrase. Only a gift
 *  its giver has said may be read by all is ever written so.
 *
 *  Run with: pnpm seal-dedication <score module> <out file> [--beside <sealed file> | --open] */

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { giftSchema, type GiftScore } from '../src/features/dedication/score';
import { deriveKey, openSealed, sealJson, type Sealed } from '../src/features/dedication/seal';

/** The key derivation of the seal a new gift is to share its key with, once
 *  the passphrase has been shown to open that seal. */
async function derivationBeside(file: string, passphrase: string): Promise<Sealed['kdf']> {
  const first = JSON.parse(readFileSync(resolve(file), 'utf8')) as Sealed;
  try {
    await openSealed<unknown>(first, await deriveKey(passphrase, first.kdf));
  } catch {
    throw new Error(`The passphrase does not open ${file}: the gifts of one door are sealed under one passphrase`);
  }
  return first.kdf;
}

async function main(): Promise<void> {
  const args = process.argv.slice(2);
  const besideAt = args.indexOf('--beside');
  const beside = besideAt >= 0 ? args.splice(besideAt, 2)[1] : undefined;
  const openAt = args.indexOf('--open');
  const inTheClear = openAt >= 0 && args.splice(openAt, 1).length === 1;
  const [source, out] = args;
  const passphrase = process.env.DEDICATION_KEY;
  if (!source || !out || (!passphrase && !inTheClear) || (besideAt >= 0 && !beside) || (inTheClear && besideAt >= 0)) {
    console.error(
      'Usage: pnpm seal-dedication <score module> <out file> [--beside <sealed file> | --open], the passphrase in the environment variable DEDICATION_KEY (none with --open)',
    );
    process.exit(1);
  }

  const loaded = (await import(pathToFileURL(resolve(source)).href)) as { default: unknown };
  const gift = giftSchema.parse(loaded.default);

  const spoken = gift.track.filter((entry) => entry.n !== null).map((entry) => entry.n);
  const unspoken = gift.poem.map((_, index) => index).filter((index) => !spoken.includes(index));
  if (unspoken.length > 0) throw new Error(`Lines never spoken: ${unspoken.map((index) => index + 1).join(', ')}`);
  for (let index = 1; index < gift.track.length; index++) {
    if (gift.track[index].t < gift.track[index - 1].t) throw new Error(`Track out of order at entry ${index}`);
  }
  for (const note of gift.notes) {
    if (note.to < note.from || note.to > gift.poem.length) throw new Error(`Note off the poem: ${note.from}–${note.to}`);
  }

  const minutes = `${Math.floor(gift.end / 60)}:${String(Math.round(gift.end % 60)).padStart(2, '0')}`;
  if (inTheClear) {
    mkdirSync(dirname(resolve(out)), { recursive: true });
    const text = `${JSON.stringify(gift)}\n`;
    writeFileSync(out, text);
    console.log(`Wrote ${gift.poem.length} lines, ${gift.cues.length} cues, ${minutes} in the clear → ${out} (${text.length} bytes)`);
    return;
  }
  if (!passphrase) return;
  const sealed = await sealJson(gift, passphrase, beside ? await derivationBeside(beside, passphrase) : undefined);
  // The proof: the file opens again under the same passphrase, to the same score.
  const again = await openSealed<GiftScore>(sealed, await deriveKey(passphrase, sealed.kdf));
  if (JSON.stringify(again) !== JSON.stringify(gift)) throw new Error('The seal did not open to what it closed');

  mkdirSync(dirname(resolve(out)), { recursive: true });
  const text = `${JSON.stringify(sealed)}\n`;
  writeFileSync(out, text);
  const shared = beside ? `, under the key of ${beside}` : '';
  console.log(`Sealed ${gift.poem.length} lines, ${gift.cues.length} cues, ${minutes} → ${out} (${text.length} bytes)${shared}`);
}

main().catch((error: unknown) => {
  console.error(error instanceof Error ? error.message : error);
  process.exit(1);
});
