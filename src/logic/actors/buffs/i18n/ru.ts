// ru 的译文。取自 pd.ignore 下几个仓库（均为 GPLv3），取用次序：shattered-pixel-dungeon（提交 0fbf411d7）、
// espd（提交 a370e2d7，只有简体中文）、remixed-dungeon（提交 b2a2e03d4）。每一条取自哪里见同目录的 ru.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Amok: {
    name: 'буйство',
  },
  Barkskin: {
    name: 'дубовая кожа',
  },
  Bleeding: {
    name: 'кровотечение',
    death: 'Ты умираешь от потери крови...',
  },
  Blindness: {
    name: 'ослеплён',
  },
  Burning: {
    burnsUp: '{item} сгорает!',
    death: 'Ты сгораешь заживо...',
    name: 'горит',
  },
  Charm: {
    name: 'зачарован',
  },
  Combo: {
    hit: 'Комбо из {count} ударов!',
    name: 'комбо',
  },
  Cripple: {
    name: 'покалечен',
  },
  Disguise: {
    warrior: 'маскировка под воина',
    mage: 'маскировка под мага',
    rogue: 'маскировка под разбойника',
    huntress: 'маскировка под охотницу',
  },
  Frost: {
    name: 'заморожен',
  },
  Fury: {
    name: 'Ярость',
  },
  GasesImmunity: {
    name: 'Иммунитет к газам',
  },
  Hunger: {
    hungry: 'Тебе хочется есть.',
    starving: 'Тебя терзает страшный голод!',
    death: 'Ты умираешь от голода...',
    hungryName: 'голоден',
    starvingName: 'истощён',
  },
  Invisibility: {
    name: 'невидим',
  },
  Levitation: {
    name: 'парит',
  },
  Light: {
    name: 'освещён',
  },
  MindVision: {
    name: 'ментальное зрение',
  },
  Ooze: {
    killed: '{name} убивает тебя...',
    name: 'едкая слизь',
  },
  Paralysis: {
    name: 'парализован',
  },
  Poison: {
    name: 'отравлен',
    death: 'Ты умираешь от отравления...',
  },
  Rage: {
    name: 'Ослеплён яростью',
  },
  Roots: {
    name: 'укоренён',
  },
  Shadows: {
    name: 'в тени',
  },
  Slow: {
    name: 'замедлен',
  },
  SnipersMark: {
    name: 'метка снайпера',
  },
  Terror: {
    name: 'в ужасе',
  },
  Vertigo: {
    name: 'головокружение',
  },
  Weakness: {
    name: 'ослабление',
  },
} satisfies Translation<typeof en, 'ru'>;
