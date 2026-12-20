'use client';

import { useMemo } from 'react';
import { loadAtlasFile, useAtlasFile } from '@/features/atlas/useAtlasFile';
import type { DoorGift } from '@/features/galaxy/dedication';
import { englishFault, giftEnglishSchema } from './english';
import type { GiftScore } from './score';

/** Where a gift's English is kept: only a gift open to all has one to show. */
const englishHref = (gift: DoorGift | undefined): string | null => (gift?.open && gift.english ? gift.english : null);

/** Sends for the English of a door's gifts ahead of the leaf, so that it is
 *  there when the leaf opens. Nothing waits for it. */
export function fetchEnglish(gifts: readonly DoorGift[]): void {
  for (const gift of gifts) {
    const href = englishHref(gift);
    if (href) loadAtlasFile(href).catch(() => {});
  }
}

/** The English of a gift's poem, once it has landed: null until then, and for
 *  good where the gift has none or its English does not stand line for line
 *  beside the poem (the leaf then shows the poem as it was written). */
export function useGiftEnglish(gift: DoorGift | undefined, score: GiftScore | null): readonly string[] | null {
  const { data } = useAtlasFile<unknown>(englishHref(gift));
  return useMemo(() => {
    if (!data || !score) return null;
    const parsed = giftEnglishSchema.safeParse(data);
    return parsed.success && englishFault(score.poem, parsed.data.poem) === null ? parsed.data.poem : null;
  }, [data, score]);
}
