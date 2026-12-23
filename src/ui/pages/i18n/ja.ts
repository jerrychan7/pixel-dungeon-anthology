// ja 的译文。取自 pd.ignore 下几个仓库的译文（均为 GPLv3）：shattered-pixel-dungeon（提交 0fbf411d7）、
// espd（提交 a370e2d7）、remixed-dungeon（提交 b2a2e03d4）。每一条取自哪里见同目录的 ja.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  AboutScene: {
    title: '情報',
  },
  AmuletScene: {
    amulet: 'イェンダーの魔除け',
    text: 'あなたはついにイェンダーの魔除けを手にした。その力を使えば、世界を征服することも、人々に平和と繁栄をもたらすことも、何でもできる。いずれにせよ、あなたの人生は永遠に変わり、このゲームはここで終わる。あるいは、もう少しだけただの人間のままでいることもできる。',
    exit: '今日は終わりにしよう',
    stay: 'まだやるべき事がある',
  },
  BadgesScene: {
    title: '獲得したバッジ',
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
  },
  StartScene: {
    challenges: '挑戦',
    newGame: '新しいゲーム',
    erase: '進行中のゲームを消去',
    really: '本当に新しいゲームを始めたいですか？',
    warning: '現在進行中のゲームが消去されます。',
    yes: 'はい、新しいゲームを始めます',
    no: 'いいえ、メインメニューに戻ります',
    winTheGame:
      '"挑戦"をアンロックするには、いずれかのキャラクタークラスでゲームをクリアする必要があります。',
  },
  SurfaceScene: {
    gameOver: 'ゲームオーバー',
  },
  TitleScene: {
    play: 'プレイ',
    rankings: 'ランキング',
    badges: 'バッジ',
    about: '情報',
    settings: '設定',
  },
} satisfies Translation<typeof en, 'ja'>;
