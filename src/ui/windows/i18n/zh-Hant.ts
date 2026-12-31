// zh-Hant 的译文。取自 pd.ignore 下几个仓库的译文（均为 GPLv3）：shattered-pixel-dungeon（提交 0fbf411d7）、
// espd（提交 a370e2d7）、remixed-dungeon（提交 b2a2e03d4）。每一条取自哪里见同目录的 zh-Hant.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Language: {
    label: '語言',
    saveFailed: '無法寫入存檔，因此語言沒有切換。',
    unreviewed: '部分譯文未經母語者審校',
    cancel: '取消',
    keep: '不換語言',
    reload: '重新整理頁面',
  },
  WndItem: {
    durability: '耐久度',
  },
  WndHero: {
    catalogus: '圖鑑',
    hero: '英雄',
    stats: '屬性',
    buffs: '狀態',
    journal: '日誌',
    strength: '力量',
    health: '生命值',
    experience: '經驗',
    goldCollected: '金幣收集數',
    maximumDepth: '最深層數',
  },
  WndCatalogus: {
    title: '圖鑑',
    potions: '藥劑',
    scrolls: '卷軸',
  },
  BadgesList: {
    title: '徽章',
  },
  WndBag: {
    bags: '背包清單',
    backpack: '背包',
    noWeapon: '沒有武器',
    noArmor: '沒有護甲',
    noRing: '沒有戒指',
  },
  WndBlacksmith: {
    name: '巨魔鐵匠',
    prompt: '好吧，說話算話，俺能幫你做的是：把2件物品重鑄成1件品質更好的。',
    select: '選擇一件物品重鑄',
    firstItem: '第一件物品',
    secondItem: '第二件物品',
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
  WndJournal: {
    title: '日誌',
  },
  WndStory: {
    label: '故事',
  },
  WndRanking: {
    label: '排行紀錄',
    stats: '屬性',
    items: '物品',
    badges: '徽章',
    levelTitle: '{level}級{className}',
    challenges: '挑戰',
    strength: '力量',
    health: '生命值',
    gameDuration: '遊戲時長',
    maximumDepth: '最深層數',
    mobsKilled: '敵人死亡數',
    goldCollected: '金幣收集數',
    foodEaten: '食物消耗量',
    potionsCooked: '熬製藥劑數',
    ankhsUsed: '重生十字架使用數',
    error: '無法載入更多資訊。',
  },
  WndSettings: {
    label: '設定',
    zoomOut: '縮小',
    defaultZoom: '預設縮放級別',
    zoomIn: '放大',
    scaleUp: '放大介面',
    immersive: '沉浸模式',
    brightness: '亮度',
    quickslot: '第二快捷欄',
    music: '音樂',
    sound: '音效',
    agent: '讓瀏覽器裡的 AI 查看和操作遊戲',
  },
  WndLicenses: {
    originalGame: '原版遊戲',
    translations: '譯文',
    languageIcon: '語言按鈕的圖示',
    fonts: '字型',
    libraries: '程式庫',
    fullRecord: '完整的授權紀錄',
    loading: '正在載入……',
    loadFailed: '授權條款原文沒有載入成功。',
    openFile: '直接開啟檔案',
  },
} satisfies Translation<typeof en, 'zh-Hant'>;
