import type { Translation } from '@shared/i18n';
import type { en } from './en';

export default {
  Hub: {
    title: 'Pixel Dungeon Anthology : édition web',
    pageTitle: 'Pixel Dungeon Anthology : édition web',
    description:
      'Jouez gratuitement à Pixel Dungeon dans le navigateur, avec un Wiki complet en plusieurs langues. Une compilation web non officielle de Pixel Dungeon et de ses variantes.',
    language: 'Langue',
    unreviewed: 'Traduction en partie non relue par un natif',
    close: 'Fermer',
    sourceCode: 'Code source de cette version',
    licenses: 'Licences',
    unofficial:
      'Projet de fans non officiel, sans lien avec Watabou ni avec les auteurs des variantes.',
  },
  PixelDungeon: {
    name: 'Pixel Dungeon',
    play: 'Jouer',
    wiki: 'Wiki',
    portedFrom: 'Portage de {game}',
  },
} satisfies Translation<typeof en, 'fr'>;
