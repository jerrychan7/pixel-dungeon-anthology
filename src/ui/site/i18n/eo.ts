import type { Translation } from '@shared/i18n';
import type { en } from './en';

export default {
  Hub: {
    title: 'Antologio de Pixel Dungeon: TTT-eldono',
    pageTitle: 'Antologio de Pixel Dungeon: TTT-eldono',
    description:
      'Ludu Pixel Dungeon senpage en la retumilo, kun kompleta Wiki en pluraj lingvoj. Neoficiala TTT-kolekto de Pixel Dungeon kaj ĝiaj variaĵoj.',
    language: 'Lingvo',
    unreviewed: 'Parte ne kontrolita de denaska parolanto',
    close: 'Fermi',
    sourceCode: 'Fontkodo de ĉi tiu eldono',
    licenses: 'Permesiloj',
    unofficial:
      'Neoficiala projekto de ŝatantoj, sen ligo kun Watabou aŭ la aŭtoroj de la variaĵoj.',
  },
  PixelDungeon: {
    name: 'Pixel Dungeon',
    play: 'Ludi',
    wiki: 'Vikio',
    portedFrom: 'Portita el {game}',
  },
} satisfies Translation<typeof en, 'eo'>;
