import type { Translation } from '@shared/i18n';
import type { en } from './en';

export default {
  Hub: {
    title: '像素地牢合輯·網頁版',
    pageTitle: 'Pixel Dungeon Anthology: Web Edition（像素地牢合輯·網頁版）',
    description:
      '在瀏覽器裡免費玩《像素地牢》，附有多種語言的完整 Wiki。像素地牢及其變體的非官方網頁合集。',
    language: '語言',
    unreviewed: '部分譯文未經母語者審校',
    close: '關閉',
    sourceCode: '本版原始碼',
    licenses: '開源授權',
    unofficial: '這是非官方的愛好者作品，與原作作者 Watabou 及各變體作者無關。',
  },
  PixelDungeon: {
    name: '像素地牢',
    play: '開始',
    wiki: 'Wiki',
    portedFrom: '移植自 {game}',
  },
} satisfies Translation<typeof en, 'zh-Hant'>;
