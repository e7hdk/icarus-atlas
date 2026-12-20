import { keptChoice } from '@/lib/kept-choice';

/** The language a gift's leaf is read in, where the gift has an English
 *  (english.ts): the poem as it was written, the English, or both (side by
 *  side on a wide screen, the English under each line on a narrow one). Both
 *  is how the leaf opens; the reader's choice is kept on the device. */

export type LeafLanguage = 'both' | 'original' | 'english';

/** The language the door's gifts were written in. */
export const ORIGINAL_LANG = 'tr';

export const LEAF_LANGUAGES: readonly { key: LeafLanguage; label: string }[] = [
  { key: 'both', label: 'Both' },
  { key: 'original', label: 'Türkçe' },
  { key: 'english', label: 'English' },
];

export const keptLeafLanguage = keptChoice<LeafLanguage>(
  'icarus-dedication-language',
  LEAF_LANGUAGES.map((choice) => choice.key),
);
