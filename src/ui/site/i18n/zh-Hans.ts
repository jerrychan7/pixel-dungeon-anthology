import type { Translation } from '@shared/i18n';
import type { en } from './en';

export default {
  Hub: {
    title: '像素地牢合集·网页版',
    pageTitle: 'Pixel Dungeon Anthology: Web Edition（像素地牢合集·网页版）',
    description:
      '在浏览器里免费玩《像素地牢》，附有多种语言的完整 Wiki。像素地牢及其变体的非官方网页合集。',
    language: '语言',
    unreviewed: '部分译文未经母语者审校',
    close: '关闭',
    sourceCode: '本版源代码',
    licenses: '开源许可',
    unofficial: '这是非官方的爱好者作品，与原作作者 Watabou 及各变体作者无关。',
  },
  PixelDungeon: {
    name: '像素地牢',
    play: '开始',
    wiki: 'Wiki',
    portedFrom: '移植自 {game}',
  },
} satisfies Translation<typeof en, 'zh-Hans'>;
