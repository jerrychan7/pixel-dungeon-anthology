import type { Translation } from '@shared/i18n';
import type { en } from './en';

export default {
  Hub: {
    title: 'Pixel Dungeon Verzameling: webeditie',
    description: 'Een onofficiële webverzameling van Pixel Dungeon en zijn varianten.',
    language: 'Taal',
    unreviewed: 'Deels niet nagekeken door een moedertaalspreker',
    close: 'Sluiten',
    sourceCode: 'Broncode van deze editie',
    licenses: 'Licenties',
    unofficial:
      'Een onofficieel fanproject, niet verbonden aan Watabou of de makers van de varianten.',
  },
  PixelDungeon: {
    name: 'Pixel Dungeon',
    play: 'Spelen',
    portedFrom: 'Geport van {game}',
  },
} satisfies Translation<typeof en, 'nl'>;
