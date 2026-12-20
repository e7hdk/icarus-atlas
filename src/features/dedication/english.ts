import { z } from 'zod';
import { lineSpans, plainLine } from './score';

/** A gift's poem in English (DoorGift.english): a line for each line of the
 *  poem, naming on each the stars the poem names there, marked as the poem
 *  marks them. The file stands in the clear under public/, so only a gift its
 *  giver has made public may have one. The leaf reads it beside the poem; the
 *  gift itself, sealed or open, is not touched by it. */
export const giftEnglishSchema = z.object({
  v: z.literal(1),
  poem: z.array(z.string().min(1)).min(1),
});

export type GiftEnglish = z.infer<typeof giftEnglishSchema>;

const starsOf = (line: string): string =>
  lineSpans(line)
    .flatMap((span) => (span.ref ? [span.ref] : []))
    .sort()
    .join(', ');

/** Why an English may not stand beside its poem, or null where it may. */
export function englishFault(poem: readonly string[], english: readonly string[]): string | null {
  if (english.length !== poem.length) return `${english.length} lines for a poem of ${poem.length}`;
  for (let index = 0; index < poem.length; index++) {
    const line = english[index];
    if (line !== line.trim()) return `line ${index + 1} carries outer space`;
    if (/\[\[|\]\]/.test(plainLine(line))) return `line ${index + 1} has a mark that cannot be read`;
    const named = starsOf(poem[index]);
    const said = starsOf(line);
    if (named !== said) return `line ${index + 1} names ${said || 'no star'} where the poem names ${named || 'none'}`;
  }
  return null;
}
