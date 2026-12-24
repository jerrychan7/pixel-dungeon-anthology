// Nederlands。取用次序：shattered-pixel-dungeon（提交 0fbf411d7）、remixed-dungeon（提交 b2a2e03d4）（均为 GPLv3）。
// 每一条取自哪里见同目录的 nl.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Wand: {
    wood: 'Deze dunne {wood} toverstaf voelt warm aan. Wie weet wat hij doet als je hem gebruikt?',
    damage:
      'Als je deze toverstaf als slagwapen gebruikt, is de gemiddelde schade {damage} punten per slag.',
    weapon: 'Je kunt deze toverstaf als slagwapen gebruiken.',
    fizzles: 'je toverstaf sputtert; de ladingen zijn voorlopig op',
    selfTarget: 'Je kunt niet op jezelf richten',
    identify: 'Je bent nu vertrouwd genoeg met deze toverstaf: {item}.',
    merged: 'je hebt twee van je toverstaven samengesmolten tot één: {item}',
    selectToMerge: 'Kies een toverstaf om samen te smelten',
    prompt: 'Kies een richting voor de straal',
    broken: '{item} (kapot)',
    unknownName: '{wood} toverstaf',
    woods: {
      holly: 'hulsthouten',
      yew: 'taxushouten',
      ebony: 'ebbenhouten',
      cherry: 'kersenhouten',
      teak: 'teakhouten',
      rowan: 'lijsterbeshouten',
      willow: 'wilgenhouten',
      mahogany: 'mahoniehouten',
      bamboo: 'bamboehouten',
      purpleheart: 'amaranthouten',
      oak: 'eikenhouten',
      birch: 'berkenhouten',
    },
  },
  WandOfAmok: {
    name: 'Toverstaf van razernij',
    nothing: 'er gebeurde niets',
    info: 'Het paarse licht van deze toverstaf maakt het doelwit razend, zodat het willekeurige wezens in de buurt aanvalt.',
  },
  WandOfAvalanche: {
    name: 'Toverstaf van de lawine',
    killed: 'Je hebt jezelf gedood met je eigen Toverstaf van de lawine...',
    info: 'Als een ontlading van deze toverstaf een muur (of een ander vast obstakel) raakt, veroorzaakt ze een steenlawine die alle wezens in het getroffen gebied verwondt en verdooft.',
  },
  WandOfBlink: {
    name: 'Toverstaf van de flitssprong',
    info: 'Deze toverstaf stelt je in staat om je te teleporteren in de gekozen richting. Wezens en levenloze obstakels blokkeren de teleportatie.',
  },
  WandOfDisintegration: {
    name: 'Toverstaf van desintegratie',
    info: 'Deze toverstaf straalt een bundel vernietigende energie uit die alle wezens op haar pad doorboort. Hoe meer doelwitten ze raakt, des te meer schade ze aan elk ervan toebrengt.',
  },
  WandOfFirebolt: {
    name: 'Toverstaf van de vuurschicht',
    killed: 'Je hebt jezelf gedood met je eigen Toverstaf van de vuurschicht...',
    info: 'Deze toverstaf ontketent uitbarstingen van magisch vuur. Het steekt brandbaar terrein in brand en verwondt en verbrandt het wezen dat het raakt.',
  },
  WandOfFlock: {
    baa1: 'Mèèh!',
    baa2: 'Mèèh?',
    baa3: 'Mèèh.',
    baa4: 'Mèèh...',
    name: 'Toverstaf van de kudde',
    info: 'Een zwaai met deze toverstaf roept een kudde magische schapen op, die tijdelijk een ondoordringbare hindernis vormen.',
    sheep: 'schaap',
    sheepInfo:
      'Dit is een magisch schaap. Wat is er zo magisch aan? Je kunt het niet doden. Het blijft staan tot het op magische wijze vervaagt, al herkauwend met een lege blik.',
  },
  WandOfLightning: {
    name: 'Toverstaf van de bliksem',
    killed: 'Je hebt jezelf gedood met je eigen Toverstaf van de bliksem...',
    info: 'Deze toverstaf roept dodelijke elektrische bogen op die schade doen aan meerdere wezens die dicht bij elkaar staan.',
  },
  WandOfMagicMissile: {
    selectWand: 'Kies een toverstaf om te verbeteren',
    disenchanted:
      'je hebt de Toverstaf van het magische projectiel onttoverd en met zijn essentie verbeterd: {item}',
    name: 'Toverstaf van het magische projectiel',
    killed: 'Je hebt jezelf gedood met je eigen Toverstaf van het magische projectiel...',
    info: 'Deze toverstaf vuurt projectielen van pure magische energie af, die matige schade doen aan het doelwit.',
  },
  WandOfPoison: {
    name: 'Toverstaf van gif',
    nothing: 'er gebeurde niets',
    info: 'De gemene uitbarsting van dit verwrongen stuk hout brengt een dodelijk gif in het doelwit. Een vergiftigd wezen lijdt steeds opnieuw schade tot het effect voorbij is. De duur van het effect neemt toe met het niveau van de staf.',
  },
  WandOfReach: {
    transported: 'Je hebt iets met magie in je rugzak gehaald: {item}',
    name: 'Toverstaf van het bereik',
    info: 'Met deze handige toverstaf kun je voorwerpen van een afstand grijpen en van plaats wisselen met vijanden. De golven magische kracht die ervan uitgaan, werken op alle vakjes op hun weg: ze activeren vallen, vertrappen hoge begroeiing, openen gesloten deuren en sluiten open deuren.',
  },
  WandOfRegrowth: {
    name: 'Toverstaf van hergroei',
    nothing: 'er gebeurde niets',
    info: '"Wanneer het leven ophoudt, begint er altijd nieuw leven te groeien... De eeuwige kringloop blijft altijd bestaan!"',
  },
  WandOfSlowness: {
    name: 'Toverstaf van vertraging',
    nothing: 'Er gebeurde niets.',
    info: 'Deze toverstaf zorgt ervoor dat een wezen met de helft van zijn normale snelheid beweegt en aanvalt, totdat het effect afloopt.',
  },
  WandOfTeleportation: {
    name: 'Toverstaf van teleportatie',
    teleported: '{name} heeft {target} naar ergens anders geteleporteerd',
    nothing: 'er is niets gebeurd',
    info: 'Een ontlading van deze toverstaf zal een wezen tegen zijn wil naar een willekeurige plek op de huidige verdieping teleporteren.',
  },
} satisfies Translation<typeof en, 'nl'>;
