// ja 的译文。取自 pd.ignore 下几个仓库的译文（均为 GPLv3）：shattered-pixel-dungeon（提交 0fbf411d7）、
// espd（提交 a370e2d7）、remixed-dungeon（提交 b2a2e03d4）。每一条取自哪里见同目录的 ja.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  AboutScene: {
    title: '情報',
    text: 'プログラムとグラフィック：Watabou\n音楽：Cube_Code\n\nこのゲームは Brian Walker の Brogue に影響を受けています。Windows、Mac OS、Linux でぜひ遊んでみてください。最高です！;)\n\n詳しくは公式サイトへ：',
    portedFrom: '{game} からの移植',
    edition:
      'この版は Pixel Dungeon を TypeScript で一から書き直したもので、GPLv3 で公開されています。画像は Watabou の Pixel Dungeon（GPLv3）のもので、1枚の画像にまとめて WebP に変換しています。',
    translations:
      '翻訳は Shattered Pixel Dungeon、Easier Sprouted PD、Remixed Dungeon のものを使い、修正と追加をしています。',
  },
  AmuletScene: {
    amulet: 'イェンダーの魔除け',
    text: 'あなたはついにイェンダーの魔除けを手にした。その力を使えば、世界を征服することも、人々に平和と繁栄をもたらすことも、何でもできる。いずれにせよ、あなたの人生は永遠に変わり、このゲームはここで終わる。あるいは、もう少しだけただの人間のままでいることもできる。',
    exit: '今日は終わりにしよう',
    stay: 'まだやるべき事がある',
  },
  BadgesScene: {
    title: '獲得したバッジ',
    locked: '未解除のバッジ',
  },
  ExitButton: {
    back: '戻る',
  },
  InterlevelScene: {
    descending: '下降中',
    ascending: '上昇中',
    loading: 'ロード中',
    resurrecting: '復活中',
    returning: '帰還中',
    falling: '墜落中',
    fileNotFound: '何らかの理由でファイルが見つかりません...',
    error: '何かが違っています...',
  },
  RankingsScene: {
    title: 'トップランキング',
    noGames: 'ゲームを一回も遊んでいません。',
    total: '遊んだ回数：',
    noInfo: '追加情報なし',
    unreadable: 'ランキングを読み込めませんでした。',
  },
  StartScene: {
    selectHero: 'ヒーローを選択',
    challenges: '挑戦',
    unlock: 'この職業を解放するには、他の職業で3体目のボスを倒そう',
    load: 'ゲームを読み込む',
    newGame: '新しいゲーム',
    erase: '進行中のゲームを消去',
    depthLevel: '階：{depth}、レベル：{level}',
    really: '本当に新しいゲームを始めたいですか？',
    warning: '現在進行中のゲームが消去されます。',
    yes: 'はい、新しいゲームを始めます',
    no: 'いいえ、メインメニューに戻ります',
    winTheGame:
      '「挑戦」をアンロックするには、いずれかのキャラクタークラスでゲームをクリアする必要があります。',
    damagedSave: 'この職業のセーブデータは読み込めません。新しく始めるときにコピーを残します。',
  },
  SurfaceScene: {
    pet: 'ペット',
    gameOver: 'ゲームオーバー',
  },
  TitleScene: {
    name: 'Pixel Dungeon',
    play: 'プレイ',
    rankings: 'ランキング',
    badges: 'バッジ',
    about: '情報',
    settings: '設定',
    exit: 'ゲーム終了',
    stay: 'とどまる',
    leaveAnyway: 'それでも離れる',
  },
} satisfies Translation<typeof en, 'ja'>;
