// 捷克语。取自 pd.ignore 下的 shattered-pixel-dungeon（提交 0fbf411d7，GPLv3），其余自译、未经母语者审校。
// 每一条取自哪里见同目录的 cs.sources.ts。没有译文的键显示英文。2026-12-24 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Badges: {
    endorsed: 'Odznak obhájen: {badge}.',
    newSuper: 'Nový superodznak: {badge}',
    new: 'Nový odznak: {badge}',
  },
  GameQueries: {
    itemGone: 'Předmět je pryč',
  },
  Journal: {
    wellOfHealth: 'Studna zdraví',
    wellOfAwareness: 'Studna vědění',
    wellOfTransmutation: 'Studna proměny',
    sacrificialFire: 'Obětní komnata',
    alchemy: 'Alchymický kotlík',
    garden: 'Zahrada',
    statue: 'Oživlá socha',
    ghost: 'Smutný duch',
    wandmaker: 'Starý výrobce hůlek',
    troll: 'Trollí kovář',
    imp: 'Ambiciózní imp',
  },
  LevelChange: {
    welcome: 'Vítej na {depth}. podlaží Pixel Dungeonu!',
    welcomeBack: 'Vítej zpět na {depth}. podlaží Pixel Dungeonu!',
    nightMode: 'Dávej pozor, v noci je kobka ještě nebezpečnější!',
    chasm: 'Tvé kroky se rozléhají ozvěnou napříč kobkou.',
    water: 'Slyšíš kolem sebe šplouchat vodu.',
    grass: 'Ve vzduchu je cítit silná vůně rostlin.',
    secrets: 'Atmosféra napovídá, že se na tomto podlaží ukrývá mnoho tajných míst.',
  },
} satisfies Translation<typeof en, 'cs'>;
