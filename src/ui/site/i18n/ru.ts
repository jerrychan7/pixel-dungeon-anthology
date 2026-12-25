import type { Translation } from '@shared/i18n';
import type { en } from './en';

export default {
  Hub: {
    title: 'Pixel Dungeon Anthology: веб-издание',
    pageTitle: 'Pixel Dungeon Anthology: веб-издание',
    description:
      'Играй в Pixel Dungeon бесплатно в браузере, с полной Вики на нескольких языках. Неофициальный веб-сборник игры Pixel Dungeon и её вариантов.',
    language: 'Язык',
    unreviewed: 'Часть перевода не проверена носителем языка',
    close: 'Закрыть',
    sourceCode: 'Исходный код этой версии',
    licenses: 'Лицензии',
    unofficial:
      'Это неофициальный фанатский проект, не связанный ни с Watabou, ни с авторами вариантов игры.',
  },
  PixelDungeon: {
    name: 'Pixel Dungeon',
    play: 'Играть',
    wiki: 'Вики',
    portedFrom: 'Портировано с {game}',
  },
} satisfies Translation<typeof en, 'ru'>;
