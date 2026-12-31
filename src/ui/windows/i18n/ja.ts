// ja 的译文。取自 pd.ignore 下几个仓库的译文（均为 GPLv3）：shattered-pixel-dungeon（提交 0fbf411d7）、
// espd（提交 a370e2d7）、remixed-dungeon（提交 b2a2e03d4）。每一条取自哪里见同目录的 ja.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Language: {
    label: '言語',
    saveFailed: 'ゲームを保存できなかったため、言語は変更されていません。',
    unreviewed: '一部母語話者未確認',
    cancel: 'キャンセル',
    keep: '言語を変えない',
    reload: 'ページを再読み込み',
  },
  WndItem: {
    durability: '耐久度',
  },
  WndHero: {
    catalogus: '図鑑',
    hero: 'ヒーロー',
    stats: '統計',
    buffs: '追加効果',
    journal: '日誌',
    strength: '力',
    health: '体力',
    experience: '経験値',
    goldCollected: '集めたゴールド',
    maximumDepth: '最深到達階',
  },
  WndCatalogus: {
    title: '図鑑',
    potions: 'ポーション',
    scrolls: '巻物',
  },
  BadgesList: {
    title: 'バッジ',
  },
  WndBag: {
    bags: 'バッグ一覧',
    backpack: '背嚢',
    noWeapon: '武器なし',
    noArmor: '鎧なし',
    noRing: '指輪なし',
  },
  WndBlacksmith: {
    name: 'トロールの鍛冶屋',
    prompt:
      'いいだろう、契約は契約だ。では、2つのアイテムを鍛え直して、より良い品質の物に変えてやろう。',
    select: '鍛え直すアイテムを選択',
    firstItem: '1つ目のアイテム',
    secondItem: '2つ目のアイテム',
    reforge: 'それらを鍛え直す',
  },
  WndChallenges: {
    title: '挑戦',
  },
  WndClass: {
    mastery: '熟達',
  },
  WndError: {
    title: 'エラー',
  },
  WndGame: {
    menuLabel: 'メニュー',
    settings: '設定',
    challenges: '挑戦',
    start: '新しいゲームを始める',
    rankings: 'ランキング',
    mainMenu: 'タイトル',
    return: 'ゲームに戻る',
  },
  WndJournal: {
    title: '日誌',
  },
  WndStory: {
    label: '物語',
  },
  WndRanking: {
    label: 'ランキング記録',
    stats: '統計',
    items: 'アイテム',
    badges: 'バッジ',
    levelTitle: 'レベル{level} {className}',
    challenges: '挑戦',
    strength: '力',
    health: '体力',
    gameDuration: '経過ターン',
    maximumDepth: '最深到達階',
    mobsKilled: '殺した敵',
    goldCollected: '集めたゴールド',
    foodEaten: '食べた食料',
    potionsCooked: '作ったポーション',
    ankhsUsed: '使ったアンク',
    error: '追加情報が読み込めません',
  },
  WndSettings: {
    label: '設定',
    zoomOut: '縮小',
    defaultZoom: '既定の拡大率',
    zoomIn: '拡大',
    scaleUp: 'UIを拡大',
    immersive: '没入モード',
    brightness: '輝度',
    quickslot: '二番目のクイックスロット',
    music: '音楽',
    sound: '効果音',
    agent: 'ブラウザの AI にゲームの閲覧と操作を許可',
  },
  WndLicenses: {
    originalGame: '原作ゲーム',
    translations: '翻訳',
    languageIcon: '言語ボタンのアイコン',
    fonts: 'フォント',
    libraries: 'ライブラリ',
    fullRecord: 'ライセンス記録の全文',
    loading: '読み込み中…',
    loadFailed: 'ライセンスの本文を読み込めませんでした。',
    openFile: 'ファイルを直接開く',
  },
} satisfies Translation<typeof en, 'ja'>;
