import type { Translation } from '@shared/i18n';
import type { en } from './en';

export default {
  Hub: {
    title: 'Pixel Dungeon Anthology: Edição web',
    pageTitle: 'Pixel Dungeon Anthology: Edição web',
    description:
      'Jogue Pixel Dungeon de graça no navegador, com uma Wiki completa em vários idiomas. Uma coletânea web não oficial de Pixel Dungeon e suas variantes.',
    language: 'Idioma',
    unreviewed: 'Parte não revisada por um falante nativo',
    close: 'Fechar',
    sourceCode: 'Código-fonte desta edição',
    licenses: 'Licenças',
    unofficial:
      'Projeto não oficial feito por fãs, sem vínculo com Watabou nem com os autores das variantes.',
  },
  PixelDungeon: {
    name: 'Pixel Dungeon',
    play: 'Jogar',
    wiki: 'Wiki',
    portedFrom: 'Portado de {game}',
  },
} satisfies Translation<typeof en, 'pt-BR'>;
