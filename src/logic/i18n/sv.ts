// 瑞典语。取自 pd.ignore 下的 shattered-pixel-dungeon（提交 0fbf411d7，GPLv3），其余自译、未经母语者审校。
// 每一条取自哪里见同目录的 sv.sources.ts。没有译文的键显示英文。2026-12-24 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Badges: {
    endorsed: 'Emblem bekräftat: {badge}.',
    newSuper: 'Nytt superemblem: {badge}',
    new: 'Nytt emblem: {badge}',
  },
  GameQueries: {
    itemGone: 'Föremålet är borta',
  },
  Journal: {
    wellOfHealth: 'Hälsobrunn',
    wellOfAwareness: 'Insiktens brunn',
    wellOfTransmutation: 'Förvandlingens brunn',
    sacrificialFire: 'Offerkammare',
    alchemy: 'Alkemikruka',
    garden: 'Trädgård',
    statue: 'Animerad staty',
    ghost: 'Sorgset spöke',
    wandmaker: 'Gammal trollstavsmakare',
    troll: 'Trollsmed',
    imp: 'Ambitiös smådjävul',
  },
  LevelChange: {
    welcome: 'Välkommen till våning {depth} i Pixel Dungeon!',
    welcomeBack: 'Välkommen tillbaka till våning {depth} i Pixel Dungeon!',
    nightMode: 'Var försiktig, för fängelsehålan är ännu farligare på natten!',
    chasm: 'Dina steg ekar över fängelsehålan.',
    water: 'Du hör vatten skvalpa runt omkring dig.',
    grass: 'Lukten av växtlighet är tjock i luften.',
    secrets: 'Atmosfären antyder att den här våningen döljer många hemligheter.',
  },
} satisfies Translation<typeof en, 'sv'>;
