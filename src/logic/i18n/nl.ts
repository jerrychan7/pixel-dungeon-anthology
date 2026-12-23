// Nederlands。取用次序：shattered-pixel-dungeon（提交 0fbf411d7）、remixed-dungeon（提交 b2a2e03d4）（均为 GPLv3）。
// 每一条取自哪里见同目录的 nl.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Badges: {
    endorsed: 'Insigne bevestigd: {badge}.',
    newSuper: 'Nieuw superinsigne: {badge}',
    new: 'Nieuw insigne: {badge}',
  },
  GameQueries: {
    itemGone: 'Het voorwerp is weg',
  },
  Journal: {
    wellOfHealth: 'Put van Gezondheid',
    wellOfAwareness: 'Put van Bewustzijn',
    wellOfTransmutation: 'Put van Transmutatie',
    sacrificialFire: 'Offerkamer',
    alchemy: 'Alchemieketel',
    garden: 'Tuin',
    statue: 'Levend standbeeld',
    ghost: 'Droevige geest',
    wandmaker: 'Oude toverstafmaker',
    troll: 'Trollensmid',
    imp: 'Ambitieuze imp',
  },
  LevelChange: {
    welcome: 'Welkom op verdieping {depth} van Pixel Dungeon!',
    welcomeBack: 'Welkom terug op verdieping {depth} van Pixel Dungeon!',
    nightMode: "Wees voorzichtig, de kerker is 's nachts nog gevaarlijker!",
    chasm: 'Je stappen weerklinken door de kerker.',
    water: 'Je hoort het water om je heen spatten.',
    grass: 'De geur van begroeiing hangt in de lucht.',
    secrets: 'De sfeer doet vermoeden dat deze verdieping vele geheimen verbergt.',
  },
} satisfies Translation<typeof en, 'nl'>;
