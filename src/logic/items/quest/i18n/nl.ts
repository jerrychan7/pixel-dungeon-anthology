// Nederlands。取用次序：shattered-pixel-dungeon（提交 0fbf411d7）、remixed-dungeon（提交 b2a2e03d4）（均为 GPLv3）。
// 每一条取自哪里见同目录的 nl.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  CorpseDust: {
    name: 'lijkenstof',
    info: 'Deze prop lijkenstof ziet er niet anders uit dan een gewone stofprop. Toch weet je op een of andere manier dat je er beter zo snel mogelijk van af kunt komen.',
  },
  DarkGold: {
    name: 'donker gouderts',
    info: 'Dit metaal wordt niet donker genoemd vanwege zijn kleur (het verschilt niet van normaal goud), maar omdat het smelt in daglicht waardoor het onbruikbaar is aan de oppervlakte.',
  },
  DriedRose: {
    name: 'gedroogde roos',
    info: 'De roos is lang geleden verdroogd, maar op een of andere manier heeft ze al haar blaadjes behouden.',
  },
  DwarfToken: {
    name: 'dwergfiche',
    info: 'Veel dwergen en sommige van hun grotere bouwsels dragen deze kleine stukjes metaal met een onbekend doel. Misschien zijn het sieraden of misschien een soort identiteitsbewijs. Dwergen zijn vreemde wezens.',
  },
  PhantomFish: {
    name: 'spookvis',
    invisible: 'Je ziet je handen voor je ogen verdwijnen!',
    info: 'Dit piepkleine doorschijnende visje is in de lucht amper te zien. In het water wordt het zo goed als onzichtbaar.',
  },
  Pickaxe: {
    noVein: 'Er is geen ader van donker goud in de buurt om te delven',
    name: 'houweel',
    info: 'Dit is een groot en stevig stuk gereedschap om rotsen te breken. Waarschijnlijk kun je het ook als wapen gebruiken.',
  },
  RatSkull: {
    name: 'schedel van een reuzenrat',
    info: 'Het zou een mooie jachttrofee kunnen zijn, maar hij stinkt te erg om aan de muur te hangen.',
  },
} satisfies Translation<typeof en, 'nl'>;
