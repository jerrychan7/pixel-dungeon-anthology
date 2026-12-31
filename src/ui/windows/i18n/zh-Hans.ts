// 中文。取自 pd.ignore 下几个仓库的简体中文（均为 GPLv3），取用次序：shattered-pixel-dungeon（提交 0fbf411d7）、
// espd（提交 a370e2d7）、remixed-dungeon（提交 b2a2e03d4）。每一条取自哪里见同目录的 zh-Hans.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Language: {
    label: '语言',
    saveFailed: '存档没有写成功，语言没有换。',
    unreviewed: '部分译文未经母语者审校',
    cancel: '取消',
    keep: '不换语言',
    reload: '刷新页面',
  },
  WndItem: {
    durability: '耐久度',
  },
  WndHero: {
    catalogus: '图鉴',
    hero: '英雄',
    stats: '属性',
    buffs: '状态',
    journal: '日志',
    strength: '力量',
    health: '生命',
    experience: '经验',
    goldCollected: '金币收集数',
    maximumDepth: '最高层数',
  },
  WndCatalogus: {
    title: '图鉴',
    potions: '药剂',
    scrolls: '卷轴',
  },
  BadgesList: {
    title: '徽章',
  },
  WndBag: {
    bags: '背包列表',
    backpack: '背包',
    noWeapon: '没有武器',
    noArmor: '没有护甲',
    noRing: '没有戒指',
  },
  WndBlacksmith: {
    name: '巨魔铁匠',
    prompt: '好吧，交易要一诺千金，我能帮你把2件相同的物品合成为一件更好品质的。',
    select: '选择一件要重铸的物品',
    firstItem: '第一件物品',
    secondItem: '第二件物品',
    reforge: '重铸物品',
  },
  WndChallenges: {
    title: '挑战',
  },
  WndClass: {
    mastery: '专精',
  },
  WndError: {
    title: '错误',
  },
  WndGame: {
    menuLabel: '菜单',
    settings: '设置',
    challenges: '挑战',
    start: '踏上征途',
    rankings: '排行榜',
    mainMenu: '主菜单',
    return: '继续冒险',
  },
  WndJournal: {
    title: '日志',
  },
  WndStory: {
    label: '故事',
  },
  WndRanking: {
    label: '排行记录',
    stats: '属性',
    items: '物品',
    badges: '徽章',
    levelTitle: '{level}级{className}',
    challenges: '挑战',
    strength: '力量',
    health: '生命',
    gameDuration: '游戏时长',
    maximumDepth: '最高层数',
    mobsKilled: '怪物击杀数',
    goldCollected: '金币收集数',
    foodEaten: '食物消耗量',
    potionsCooked: '药剂酿造数',
    ankhsUsed: '重生十字架使用量',
    error: '无法载入更多信息。',
  },
  WndSettings: {
    label: '设置',
    zoomOut: '缩小',
    defaultZoom: '默认缩放级别',
    zoomIn: '放大',
    scaleUp: '放大界面',
    immersive: '沉浸模式',
    brightness: '亮度',
    quickslot: '第二快捷栏',
    music: '音乐',
    sound: '音效',
    agent: '让浏览器里的 AI 查看和操作游戏',
  },
  WndLicenses: {
    originalGame: '原版游戏',
    translations: '译文',
    languageIcon: '语言按钮的图标',
    fonts: '字体',
    libraries: '程序库',
    fullRecord: '完整的许可记录',
    loading: '正在载入……',
    loadFailed: '许可原文没有载入成功。',
    openFile: '直接打开文件',
  },
} satisfies Translation<typeof en, 'zh-Hans'>;
