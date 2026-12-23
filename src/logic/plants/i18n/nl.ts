// Nederlands。取用次序：shattered-pixel-dungeon（提交 0fbf411d7）、remixed-dungeon（提交 b2a2e03d4）（均为 GPLv3）。
// 每一条取自哪里见同目录的 nl.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Plant: {
    info: 'Gooi dit zaad naar de plek waar je deze plant wilt laten groeien: {plant}.\n\n{desc}',
    seedOf: 'zaadje van {plant}',
  },
  Dreamweed: {
    name: 'Droomkruid',
    desc: 'Als je droomkruid aanraakt, scheidt het een glinsterende wolk verwarrend gas af.',
  },
  Earthroot: {
    name: 'Aardwortel',
    desc: 'Wanneer een wezen een aardwortel aanraakt, vormen de wortels een soort natuurlijk pantser eromheen.',
  },
  EarthrootArmor: {
    name: 'plantenharnas',
  },
  Fadeleaf: {
    name: 'Vaagblad',
    desc: 'Bij aanraking van het vaagblad wordt elk wezen naar een willekeurige plaats op de huidige verdieping geteleporteerd.',
  },
  Firebloom: {
    name: 'Vuurbloem',
    desc: 'Als iets een vuurbloem aanraakt ontvlamt het spontaan.',
  },
  Icecap: {
    name: 'IJsklokje',
    desc: 'Bij aanraking scheidt een ijsklokje stuifmeel af dat alles in de buurt bevriest.',
  },
  Rotberry: {
    name: 'Rotbes',
    desc: 'De bessen van deze struik smaken naar een zoete, zoete dood.',
    roar: 'Het zaad stoot een brul uit die door de hele kerker weerklinkt!',
  },
  Sorrowmoss: {
    name: 'Treurmos',
    desc: 'Treurmos is een bloem (geen mos) met vlijmscherpe bloemblaadjes, die bedekt zijn met een dodelijk gif.',
  },
  Sungrass: {
    name: 'Zonnegras',
    desc: 'Zonnegras staat bekend om de geneeskrachtige werking van zijn sap.',
  },
  SungrassHealth: {
    name: 'kruidengenezing',
  },
} satisfies Translation<typeof en, 'nl'>;
