import type { Translation } from '@shared/i18n';
import type { en } from './en';

export default {
  Hub: {
    title: 'ピクセルダンジョン 作品集・ウェブ版',
    description: 'ピクセルダンジョン とその派生作品を集めた非公式のウェブ版です。',
    language: '言語',
    unreviewed: '一部母語話者未確認',
    close: '閉じる',
    sourceCode: 'この版のソースコード',
    licenses: 'ライセンス',
    unofficial:
      'これは非公式のファン作品です。原作者の Watabou や各派生作品の作者とは関係ありません。',
  },
  PixelDungeon: {
    name: 'ピクセルダンジョン',
    play: 'プレイ',
    portedFrom: '{game} からの移植',
  },
} satisfies Translation<typeof en, 'ja'>;
