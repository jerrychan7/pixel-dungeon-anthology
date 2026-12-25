import type { Translation } from '@shared/i18n';
import type { en } from './en';

export default {
  Hub: {
    title: 'Pixel Dungeon Anthology: Edición web',
    pageTitle: 'Pixel Dungeon Anthology: Edición web',
    description:
      'Juega gratis a Pixel Dungeon en el navegador, con una Wiki completa en varios idiomas. Una colección web no oficial de Pixel Dungeon y sus variantes.',
    language: 'Idioma',
    unreviewed: 'Parte sin revisar por un hablante nativo',
    close: 'Cerrar',
    sourceCode: 'Código fuente de esta edición',
    licenses: 'Licencias',
    unofficial:
      'Proyecto no oficial hecho por aficionados, sin relación con Watabou ni con los autores de las variantes.',
  },
  PixelDungeon: {
    name: 'Pixel Dungeon',
    play: 'Jugar',
    wiki: 'Wiki',
    portedFrom: 'Adaptado de {game}',
  },
} satisfies Translation<typeof en, 'es'>;
