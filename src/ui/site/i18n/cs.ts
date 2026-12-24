import type { Translation } from '@shared/i18n';
import type { en } from './en';

export default {
  Hub: {
    title: 'Pixel Dungeon Anthology: webové vydání',
    pageTitle: 'Pixel Dungeon Anthology: webové vydání',
    description: 'Neoficiální webová sbírka hry Pixel Dungeon a jejích variant.',
    language: 'Jazyk',
    unreviewed: 'Zčásti nezkontrolováno rodilým mluvčím',
    close: 'Zavřít',
    sourceCode: 'Zdrojový kód tohoto vydání',
    licenses: 'Licence',
    unofficial: 'Neoficiální fanouškovský projekt, nijak nespojený s Watabou ani s autory variant.',
  },
  PixelDungeon: {
    name: 'Pixel Dungeon',
    play: 'Hra',
    wiki: 'Wiki',
    portedFrom: 'Portováno z {game}',
  },
} satisfies Translation<typeof en, 'cs'>;
