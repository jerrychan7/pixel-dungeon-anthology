// 中文。取自 pd.ignore 下几个仓库的简体中文（均为 GPLv3），取用次序：shattered-pixel-dungeon（提交 0fbf411d7）、
// espd（提交 a370e2d7）、remixed-dungeon（提交 b2a2e03d4）。每一条取自哪里见同目录的 zh-Hans.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Badges: {
    endorsed: '取得徽章：{badge}',
    newSuper: '新的超级勋章：{badge}',
    new: '新的徽章：{badge}',
  },
  GameQueries: { itemGone: '物品已经不在了' },
  Journal: {
    wellOfHealth: '生命之泉',
    wellOfAwareness: '觉察之泉',
    wellOfTransmutation: '蜕变之泉',
    sacrificialFire: '献祭室',
    alchemy: '炼金釜',
    garden: '静谧花圃',
    statue: '活化石像',
    ghost: '悲伤幽灵',
    wandmaker: '老杖匠',
    troll: '巨魔铁匠',
    imp: '野心勃勃的小恶魔',
  },
  LevelChange: {
    welcome: '欢迎来到像素地牢的第{depth}层！',
    welcomeBack: '欢迎回到像素地牢的第{depth}层！',
    nightMode: '一定要多加小心，地牢在夜间会更加危险！',
    chasm: '你的脚步声在地牢中回荡不绝。',
    water: '你听见周围水花四溅的声音。',
    grass: '浓郁的草木气息弥漫在空气中。',
    secrets: '这层地牢的气氛暗示着潜藏其中的秘密。',
  },
  DeathSubject: {
    wandOfMagicMissile: '魔弹法杖',
    wandOfLightning: '雷霆法杖',
    wandOfAvalanche: '落石法杖',
    wandOfFirebolt: '火球法杖',
  },
} satisfies Translation<typeof en, 'zh-Hans'>;
