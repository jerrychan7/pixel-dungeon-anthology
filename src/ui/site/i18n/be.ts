import type { Translation } from '@shared/i18n';
import type { en } from './en';

export default {
  Hub: {
    title: 'Анталогія Pixel Dungeon: вэб-выданне',
    pageTitle: 'Анталогія Pixel Dungeon: вэб-выданне',
    description:
      'Гуляйце ў Pixel Dungeon бясплатна ў браўзеры, з поўнай Вікі на некалькіх мовах. Неафіцыйны вэб-зборнік гульні Pixel Dungeon і яе варыянтаў.',
    language: 'Мова',
    unreviewed: 'Часткова не правераны носьбітам мовы',
    close: 'Зачыніць',
    sourceCode: 'Зыходны код гэтага выдання',
    licenses: 'Ліцэнзіі',
    unofficial:
      'Гэта неафіцыйны фанацкі праект, не звязаны ні з Watabou, ні з аўтарамі варыянтаў гульні.',
  },
  PixelDungeon: {
    name: 'Pixel Dungeon',
    play: 'Гуляць',
    wiki: 'Вікі',
    portedFrom: 'Партавана з {game}',
  },
} satisfies Translation<typeof en, 'be'>;
