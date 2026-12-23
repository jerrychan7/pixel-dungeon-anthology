// 繁体中文。取自 pd.ignore 下的 shattered-pixel-dungeon（提交 0fbf411d7）和 remixed-dungeon（提交 b2a2e03d4），均为 GPLv3。
// 每一条取自哪里见同目录的 zh-Hant.sources.ts。没有译文的键显示英文。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Badges: { endorsed: '取得徽章:{badge}' },
  Journal: {
    wellOfHealth: '生命之泉',
    wellOfAwareness: '覺察之泉',
    wellOfTransmutation: '嬗化之井',
    alchemy: '鍊金釜',
    garden: '靜謐花圃',
    statue: '活化石像',
    ghost: '悲傷幽靈',
    wandmaker: '老杖匠',
    troll: '巨魔鐵匠',
    imp: '野心勃勃的小惡魔',
  },
  LevelChange: {
    nightMode: '請提高警覺，地牢在晚上會變得更加危險！',
    chasm: '你的腳步聲迴盪在虛空中。',
    water: '你聽到附近流水潺潺。',
    grass: '空氣中瀰漫著濃郁的植物清香。',
    secrets: '詭異的氣氛正暗示這層隱藏著很多祕密。',
  },
  DeathSubject: {
    wandOfMagicMissile: '魔彈法杖',
    wandOfLightning: '雷霆法杖',
    wandOfAvalanche: '落石法杖',
    wandOfFirebolt: '火球法杖',
  },
} satisfies Translation<typeof en, 'zh-Hant'>;
