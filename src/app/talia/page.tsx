import { DedicationDoor } from '@/components/dedication/DedicationDoor';

/** The door of Thalia's dedication (src/features/galaxy/dedication.ts): her
 *  star, the poems written for her, and a question. Nothing of a gift is in
 *  this page: the first, made public by its giver, arrives in the clear; the
 *  other arrives sealed and is opened in the visitor's browser by the answer. */

export const metadata = {
  title: 'For Talia — Icarus Atlas',
  description: 'A star of the atlas, given as a gift, and the poems written for her.',
  robots: { index: false, follow: false },
};

export default function TaliaPage() {
  return <DedicationDoor starId="thalia-muse" />;
}
