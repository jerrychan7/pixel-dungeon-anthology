// Nederlands。取用次序：shattered-pixel-dungeon（提交 0fbf411d7）、remixed-dungeon（提交 b2a2e03d4）（均为 GPLv3）。
// 每一条取自哪里见同目录的 nl.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Boomerang: {
    name: 'boemerang',
    info: 'Dit platte gebogen houten projectiel keert terug naar de handen van zijn werper nadat het naar de vijand is gegooid.',
  },
  CurareDart: {
    name: 'curarepijl',
    info: 'Deze gemene pijltjes doen weinig schade, maar ze kunnen het doelwit verlammen, zodat het een tijdje hulpeloos en roerloos is.',
  },
  Dart: {
    name: 'pijltje',
    info: 'Deze eenvoudige metalen punten zijn zo gewogen dat ze recht vliegen en met een polsbeweging hun prooi prikken.',
  },
  IncendiaryDart: {
    name: 'brandend pijltje',
    info: 'De punt van elk van deze pijltjes is bedoeld om in het doel vast te blijven zitten, terwijl de onstabiele stoffen langs de schacht in felle vlammen uitbarsten.',
  },
  Javelin: {
    name: 'werpspies',
    info: 'Deze metalen staaf is zo gewogen dat de punt vooraan blijft terwijl ze door de lucht zeilt.',
  },
  MissileWeapon: {
    title: 'Werpwapen !missile vertaald als raket',
    yes: 'Ja, ik weet wat ik doe',
    no: 'Nee, ik heb me bedacht',
    sure: 'Wil je dit echt als slagwapen uitrusten?',
    average: '\n\nDe gemiddelde schade van dit wapen is {damage} punten per slag. ',
    encumbered:
      'Door onvoldoende kracht zijn de nauwkeurigheid en snelheid van je aanvallen met dit wapen ({name}) verminderd.',
    strong:
      'Door je overtollige kracht is de schade van je aanvallen met dit wapen ({name}) verhoogd.',
    held: '\n\nJe houdt je wapen gereed: {name}.',
  },
  Shuriken: {
    name: 'werpster',
    info: 'Stervormige stukken metaal met vlijmscherpe randen die flinke schade doen als ze raken. Je kunt ze heel snel achter elkaar gooien.',
  },
  Tamahawk: {
    name: 'tomahawk',
    info: 'Deze werpbijl is niet zo zwaar, maar vereist toch veel kracht om goed te gebruiken.',
  },
} satisfies Translation<typeof en, 'nl'>;
