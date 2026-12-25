import type { Translation } from '@shared/i18n';
import type { en } from './en';

export default {
  Hub: {
    title: 'Pixel Dungeon Anthology: вебверсія',
    pageTitle: 'Pixel Dungeon Anthology: вебверсія',
    description:
      'Грай в Pixel Dungeon безкоштовно у браузері, з повною Вікі кількома мовами. Неофіційна вебзбірка гри Pixel Dungeon та її варіантів.',
    language: 'Мова',
    unreviewed: 'Частково не перевірено носієм мови',
    close: 'Закрити',
    sourceCode: 'Вихідний код цього видання',
    licenses: 'Ліцензії',
    unofficial:
      'Це неофіційний фанатський проєкт, не пов’язаний ні з Watabou, ні з авторами варіантів гри.',
  },
  PixelDungeon: {
    name: 'Pixel Dungeon',
    play: 'Грати',
    wiki: 'Вікі',
    portedFrom: 'Портовано з {game}',
  },
} satisfies Translation<typeof en, 'uk'>;
