// 波兰语。取自 pd.ignore 下的 shattered-pixel-dungeon（提交 0fbf411d7）和 remixed-dungeon（提交 b2a2e03d4），均为 GPLv3。
// 每一条取自哪里见同目录的 pl.sources.ts。没有译文的键显示英文。2026-12-24 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Badges: {
    endorsed: 'Potwierdzona odznaka: {badge}',
    newSuper: 'Nowa superodznaka: {badge}',
    new: 'Nowa odznaka: {badge}',
  },
  GameQueries: {
    itemGone: 'Przedmiot zniknął',
  },
  Journal: {
    wellOfHealth: 'Studnia zdrowia',
    wellOfAwareness: 'Studnia świadomości',
    wellOfTransmutation: 'Studnia transmutacji',
    sacrificialFire: 'Komnata ofiarna',
    alchemy: 'Tygiel alchemiczny',
    garden: 'Ogród',
    statue: 'Ożywiona rzeźba',
    ghost: 'Smutny duch',
    wandmaker: 'Stary różdżkarz',
    troll: 'Troll kowal',
    imp: 'Ambitny diablik',
  },
  LevelChange: {
    welcome: 'Witaj na piętrze {depth} Pixel Dungeon!',
    welcomeBack: 'Witaj ponownie na piętrze {depth} Pixel Dungeon!',
    nightMode: 'Zachowaj ostrożność, nocą lochy są jeszcze groźniejsze!',
    chasm: 'Twoje kroki niosą się echem po lochach.',
    water: 'Słyszysz plusk wody wokół siebie.',
    grass: 'Czujesz wyraźny zapach roślinności.',
    secrets: 'Coś w powietrzu mówi, że to piętro kryje wiele sekretów.',
  },
} satisfies Translation<typeof en, 'pl'>;
