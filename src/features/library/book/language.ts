import type { BookLanguage } from './engine';
import { keptChoice } from '@/lib/kept-choice';
import { READER_LANGUAGES, type ReaderLanguage } from '@/types/library';

/** What a reader chose in the reading room, kept in the browser so that the next
 *  book opens in it too: which pages to show (the original, both, the translation)
 *  which translation (English, German, Turkish), and what faces it on facing
 *  pages (the original, or another translation). Small stores for
 *  `useSyncExternalStore`: the server and the first paint know nothing of them, and
 *  the choice arrives after. A translation a work lacks is still kept, so the next
 *  book that has it opens in it. */

const language = keptChoice<BookLanguage>('icarus-book-language', ['both', 'orig', 'trans']);
const translation = keptChoice<ReaderLanguage>('icarus-book-translation', READER_LANGUAGES);
/** What faces the translation on facing pages: the original, or another translation. */
export type LeftPage = 'orig' | ReaderLanguage;
const left = keptChoice<LeftPage>('icarus-book-left', ['orig', ...READER_LANGUAGES]);

export const subscribeLanguage = language.subscribe;
export const keptLanguage = language.read;
export const keepLanguage = language.keep;

export const subscribeTranslation = translation.subscribe;
export const keptTranslation = translation.read;
export const keepTranslation = translation.keep;

export const subscribeLeft = left.subscribe;
export const keptLeft = left.read;
export const keepLeft = left.keep;
