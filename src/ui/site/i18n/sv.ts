import type { Translation } from '@shared/i18n';
import type { en } from './en';

export default {
  Hub: {
    title: 'Pixel Dungeon Anthology: webbutgåvan',
    pageTitle: 'Pixel Dungeon Anthology: webbutgåvan',
    description:
      'Spela Pixel Dungeon gratis i webbläsaren, med en komplett Wiki på flera språk. En inofficiell webbsamling med Pixel Dungeon och dess varianter.',
    language: 'Språk',
    unreviewed: 'Delvis inte granskad av någon med språket som modersmål',
    close: 'Stäng',
    sourceCode: 'Källkod för den här utgåvan',
    licenses: 'Licenser',
    unofficial:
      'Ett inofficiellt fanprojekt utan koppling till Watabou eller varianternas skapare.',
  },
  PixelDungeon: {
    name: 'Pixel Dungeon',
    play: 'Spela',
    wiki: 'Wiki',
    portedFrom: 'Porterat från {game}',
  },
} satisfies Translation<typeof en, 'sv'>;
