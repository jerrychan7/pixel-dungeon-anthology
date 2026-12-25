// 英雄页几块都用的类型、名字和锚点。

import { HeroClass } from '@logic/actors/hero/HeroClass';
import { HeroSubClass } from '@logic/actors/hero/HeroSubClass';
import { capitalizeInEnglish, capitalizeShown } from '@shared/i18n';
import type { collect } from './collect';

export type Data = ReturnType<typeof collect>;

export type Way = Exclude<HeroSubClass, 'NONE'>;

/** 每个职业的两种专精。 */
export const WAYS: Readonly<Record<HeroClass, readonly [Way, Way]>> = {
  WARRIOR: ['GLADIATOR', 'BERSERKER'],
  MAGE: ['BATTLEMAGE', 'WARLOCK'],
  ROGUE: ['ASSASSIN', 'FREERUNNER'],
  HUNTRESS: ['SNIPER', 'WARDEN'],
};

export const anchorOfName = (name: string): string => name.toLowerCase();

export const classTitle = (cl: HeroClass): string => capitalizeShown(HeroClass.title(cl));
export const wayTitle = (way: Way): string => capitalizeShown(HeroSubClass.title(way));
/** 填进句子中间的职业名和专精名：英文大写，别的语言照游戏词条。 */
export const classWord = (cl: HeroClass): string => capitalizeInEnglish(HeroClass.title(cl));
export const wayWord = (way: Way): string => capitalizeInEnglish(HeroSubClass.title(way));
