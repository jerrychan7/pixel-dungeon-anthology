import type { Translation } from '@shared/i18n';
import type { en } from './en';

export default {
  Hub: {
    title: 'Pixel Dungeon Anthology: Web Edition',
    pageTitle: 'Pixel Dungeon Anthology: Web Edition',
    description:
      'Pixel Dungeon をブラウザで無料で遊べます。複数の言語に対応した Wiki 付き。Pixel Dungeon とその派生作品を集めた非公式のウェブ版です。',
    language: '言語',
    unreviewed: '一部母語話者未確認',
    close: '閉じる',
    sourceCode: 'この版のソースコード',
    licenses: 'ライセンス',
    unofficial:
      'これは非公式のファン作品です。原作者の Watabou や各派生作品の作者とは関係ありません。',
  },
  PixelDungeon: {
    name: 'Pixel Dungeon',
    play: 'プレイ',
    wiki: 'Wiki',
    portedFrom: '{game} からの移植',
  },
} satisfies Translation<typeof en, 'ja'>;
