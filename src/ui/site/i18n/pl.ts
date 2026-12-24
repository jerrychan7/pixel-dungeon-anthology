import type { Translation } from '@shared/i18n';
import type { en } from './en';

export default {
  Hub: {
    title: 'Pixel Dungeon Anthology: wersja webowa',
    pageTitle: 'Pixel Dungeon Anthology: wersja webowa',
    description: 'Nieoficjalny przeglądarkowy zbiór Pixel Dungeon i jego wariantów.',
    language: 'Język',
    unreviewed: 'Częściowo niesprawdzone przez rodzimego użytkownika',
    close: 'Zamknij',
    sourceCode: 'Kod źródłowy tego wydania',
    licenses: 'Licencje',
    unofficial: 'Nieoficjalny projekt fanowski, niezwiązany z Watabou ani z autorami wariantów.',
  },
  PixelDungeon: {
    name: 'Pixel Dungeon',
    play: 'Graj',
    wiki: 'Wiki',
    portedFrom: 'Port gry {game}',
  },
} satisfies Translation<typeof en, 'pl'>;
