// zh-Hant 的译文。取自 pd.ignore 下几个仓库的译文（均为 GPLv3）：shattered-pixel-dungeon（提交 0fbf411d7）、
// espd（提交 a370e2d7）、remixed-dungeon（提交 b2a2e03d4）。每一条取自哪里见同目录的 zh-Hant.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  BadgesList: {
    title: '徽章',
  },
  WndBag: {
    backpack: '背包',
  },
  WndBlacksmith: {
    name: '巨魔鐵匠',
    prompt: '好吧，交易要一諾千金，我能幫你把2件相同的物品合成為一件更好品質的。',
    select: '選擇一件物品重鑄',
    reforge: '重鑄物品',
  },
  WndChallenges: {
    title: '挑戰',
  },
  WndClass: {
    mastery: '專精',
  },
  WndError: {
    title: '錯誤',
  },
  WndGame: {
    menuLabel: '選單',
    settings: '設定',
    challenges: '挑戰',
    start: '展開新冒險',
    rankings: '排行榜',
    mainMenu: '主選單',
    return: '回到遊戲',
  },
  WndHero: {
    stats: '屬性',
    buffs: '狀態',
    journal: '日誌',
    health: '生命值',
    experience: '經驗',
    maximumDepth: '最大深度',
  },
  WndJournal: {
    title: '日誌',
  },
  WndRanking: {
    stats: '屬性',
    items: '物品',
    badges: '徽章',
    levelTitle: '{level}級{className}',
    challenges: '挑戰',
    health: '生命值',
    gameDuration: '遊戲時長',
    maximumDepth: '最大深度',
    mobsKilled: '敵人死亡數',
    foodEaten: '食物消耗量',
    potionsCooked: '製藥量',
    ankhsUsed: '十字架使用量',
    error: '無法載入更多資訊。',
  },
  WndSettings: {
    label: '設定',
    defaultZoom: '默認縮放級別',
    scaleUp: '平滑界面',
    immersive: '沈浸模式',
    brightness: '亮度',
    quickslot: '第二快捷欄',
    music: '音樂',
    sound: '音效',
  },
} satisfies Translation<typeof en, 'zh-Hant'>;
