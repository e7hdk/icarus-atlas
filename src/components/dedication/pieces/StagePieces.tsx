'use client';

import type { StagePiece } from '@/features/dedication/director';
import type { Dedication } from '@/features/galaxy/dedication';
import type { Vec3 } from '@/features/galaxy/layout';
import { Arrow } from './Arrow';
import { Bolt } from './Bolt';
import { Braid } from './Braid';
import { Chain } from './Chain';
import { Eagle } from './Eagle';
import { Ember } from './Ember';
import { Eyes } from './Eyes';
import { Fall } from './Fall';
import { Frost } from './Frost';
import { Guest } from './Guest';
import { Mirage } from './Mirage';
import { NameInStars } from './NameInStars';
import { Petrify } from './Petrify';
import { Road } from './Road';
import { Scales } from './Scales';
import { Serpents } from './Serpents';
import { Shards } from './Shards';
import { Shatter } from './Shatter';
import { Spell } from './Spell';
import { Stone } from './Stone';
import { Visit } from './Visit';
import { Wave } from './Wave';
import { Wheel } from './Wheel';

/** The set pieces a score calls for, drawn in the sky beside its stars. Each
 *  reads the stage's time and draws that moment, so a pause or a step back
 *  costs it nothing. A name the stage does not know is drawn as nothing. */
export function StagePieces({ pieces, positions, dedication }: { pieces: StagePiece[]; positions: Map<string, Vec3>; dedication: Dedication }) {
  return (
    <>
      {pieces.map((piece, index) => {
        const key = `${piece.piece}-${index}`;
        switch (piece.piece) {
          case 'eyes':
            return <Eyes key={key} piece={piece} dedication={dedication} />;
          case 'guest':
            return <Guest key={key} piece={piece} positions={positions} />;
          case 'braid':
            return <Braid key={key} piece={piece} positions={positions} dedication={dedication} />;
          case 'name':
            return <NameInStars key={key} piece={piece} positions={positions} dedication={dedication} />;
          case 'chain':
            return <Chain key={key} piece={piece} positions={positions} dedication={dedication} />;
          case 'arrow':
            return <Arrow key={key} piece={piece} positions={positions} />;
          case 'wave':
            return <Wave key={key} piece={piece} positions={positions} dedication={dedication} />;
          case 'fall':
            return <Fall key={key} piece={piece} />;
          case 'frost':
            return <Frost key={key} piece={piece} positions={positions} dedication={dedication} />;
          case 'scales':
            return <Scales key={key} piece={piece} positions={positions} dedication={dedication} />;
          case 'wheel':
            return <Wheel key={key} piece={piece} positions={positions} />;
          case 'stone':
            return <Stone key={key} piece={piece} positions={positions} />;
          case 'road':
            return <Road key={key} piece={piece} positions={positions} dedication={dedication} />;
          case 'ember':
            return <Ember key={key} piece={piece} positions={positions} />;
          case 'shards':
            return <Shards key={key} piece={piece} positions={positions} />;
          case 'spell':
            return <Spell key={key} piece={piece} positions={positions} />;
          case 'eagle':
            return <Eagle key={key} piece={piece} positions={positions} />;
          case 'bolt':
            return <Bolt key={key} piece={piece} positions={positions} />;
          case 'shatter':
            return <Shatter key={key} piece={piece} positions={positions} />;
          case 'petrify':
            return <Petrify key={key} piece={piece} positions={positions} />;
          case 'serpents':
            return <Serpents key={key} piece={piece} positions={positions} />;
          case 'mirage':
            return <Mirage key={key} piece={piece} positions={positions} dedication={dedication} />;
          case 'visit':
            return <Visit key={key} piece={piece} positions={positions} dedication={dedication} />;
          default:
            return null;
        }
      })}
    </>
  );
}
