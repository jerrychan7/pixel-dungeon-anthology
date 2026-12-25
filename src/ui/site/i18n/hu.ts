import type { Translation } from '@shared/i18n';
import type { en } from './en';

export default {
  Hub: {
    title: 'Pixel Dungeon Anthology: Web Edition',
    pageTitle: 'Pixel Dungeon Anthology: Web Edition',
    description:
      'Játszd a Pixel Dungeont ingyen a böngészőben, több nyelven elérhető, teljes Wikivel. A Pixel Dungeon és változatai nem hivatalos webes gyűjteménye.',
    language: 'Nyelv',
    unreviewed: 'Részben anyanyelvi lektorálás nélkül',
    close: 'Bezárás',
    sourceCode: 'E kiadás forráskódja',
    licenses: 'Licencek',
    unofficial:
      'Nem hivatalos rajongói projekt, nem áll kapcsolatban sem Watabouval, sem a változatok készítőivel.',
  },
  PixelDungeon: {
    name: 'Pixel Dungeon',
    play: 'Játék',
    wiki: 'Wiki',
    portedFrom: 'A {game} átirata',
  },
} satisfies Translation<typeof en, 'hu'>;
