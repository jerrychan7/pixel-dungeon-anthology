// de 的译文。取自 pd.ignore 下几个仓库（均为 GPLv3），取用次序：shattered-pixel-dungeon（提交 0fbf411d7）、
// espd（提交 a370e2d7，只有简体中文）、remixed-dungeon（提交 b2a2e03d4）。每一条取自哪里见同目录的 de.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Plant: {
    info: 'Wirf diesen Samen an den Ort, wo du diese Pflanze wachsen lassen willst: {plant}.\n\n{desc}',
    seedOf: '{plant}-Samen',
  },
  Dreamweed: {
    name: 'Traumkraut',
    desc: 'Wenn man ein Traumkraut berührt, sondert es eine glitzernde Wolke aus verwirrendem Gas ab.',
  },
  Earthroot: {
    name: 'Erdwurzel',
    desc: 'Wenn eine Kreatur eine Erdwurzel berührt, erschaffen ihre Wurzeln eine Art natürliche Rüstung an der Kreatur.',
  },
  EarthrootArmor: {
    name: 'pflanzliche Rüstung',
  },
  Fadeleaf: {
    name: 'Blassblatt',
    desc: 'Wer ein Blassblatt berührt, wird zu einem zufälligen Ort innerhalb dieser Ebene teleportiert.',
  },
  Firebloom: {
    name: 'Feuerblüte',
    desc: 'Wenn etwas eine Feuerblüte berührt, geht diese in Flammen auf.',
  },
  Icecap: {
    name: 'Eiskappe',
    desc: 'Nach dem Berühren einer Eiskappe scheidet sie Pollen aus, die alles in ihrer Nähe einfrieren.',
  },
  Rotberry: {
    name: 'Faulbeere',
    desc: 'Die Beeren dieses Strauchs schmecken wie süßer, süßer Tod.',
    roar: 'Der Samen entfesselt ein Brüllen das durch den gesamten Dungeon hallt!',
  },
  Sorrowmoss: {
    name: 'Trauermoos',
    desc: 'Das Trauermoos ist eine Blume (kein Moos), deren rasiermesserscharfe Blütenblätter mit einem tödlichen Gift beschichtet sind.',
  },
  Sungrass: {
    name: 'Sonnengras',
    desc: 'Der Samen des Sonnengrases ist für seine heilende Eigenschaft bekannt.',
  },
  SungrassHealth: {
    name: 'Kräuterheilung',
  },
} satisfies Translation<typeof en, 'de'>;
