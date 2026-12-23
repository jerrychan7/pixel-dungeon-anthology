// Nederlands。取用次序：shattered-pixel-dungeon（提交 0fbf411d7）、remixed-dungeon（提交 b2a2e03d4）（均为 GPLv3）。
// 每一条取自哪里见同目录的 nl.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Armor: {
    equipCursed: 'het vervloekte harnas knelt pijnlijk om je lijf: {item}',
    identify:
      'je bent nu vertrouwd genoeg met je harnas ({item}) om het te identificeren. Het is: {result}.',
    broken: '{item} (kapot) :{str}',
    incompatible:
      'Interactie van verschillende soorten magie heeft het symbool op dit harnas gewist!',
    enchanted: 'Het is betoverd.',
    absorb: '\n\n{name}: vangt tot {absorb} punten schade per aanval op. ',
    encumberedWorn:
      '\n\nDoor onvoldoende kracht zijn je bewegingssnelheid en verdediging verminderd. ',
    encumberedUnworn:
      '\n\nOmdat je niet genoeg kracht hebt, zou dit harnas je bewegingssnelheid en verdediging verminderen. ',
    typical:
      '\n\n{name}: vangt doorgaans tot {absorb} punten schade per aanval op en vereist {str} punten kracht. ',
    tooHeavy: 'Waarschijnlijk is dit harnas te zwaar voor je. ',
    wearing: '\n\nJe draagt: {name}.',
    wearingCursed: '\n\nJe draagt: {name}. Het harnas is vervloekt en je krijgt het niet uit.',
    lurking: '\n\nJe voelt een kwaadaardige magie sluimeren in dit harnas: {name}.',
  },
  ClassArmor: {
    lowHealth: 'Je gezondheid is te laag!',
    notEquipped: 'Je moet dit harnas dragen om zijn speciale kracht te gebruiken!',
    info: 'Dit ding ziet er geweldig uit!',
  },
  ClothArmor: {
    name: 'stoffen harnas',
    info: 'Dit lichte harnas biedt basisbescherming.',
  },
  HuntressArmor: {
    noEnemies: 'Geen vijanden in zicht',
    notHuntress: 'Alleen jageressen kunnen dit harnas gebruiken!',
    name: 'mantel van de jageres',
    info: "Een jageres in zo'n mantel kan een waaier van spookklingen oproepen. Elke kling treft één vijand in haar gezichtsveld en doet schade die afhangt van het slagwapen dat ze draagt.",
  },
  LeatherArmor: {
    name: 'leren harnas',
    info: 'Harnas gemaakt van gelooide monsterhuid. Het is niet zo licht als een stoffen harnas, maar het geeft meer bescherming.',
  },
  MageArmor: {
    notMage: 'Alleen magiërs kunnen dit harnas gebruiken!',
    name: 'magiërsgewaad',
    info: 'In dit prachtige gewaad kan een magiër de spreuk van gesmolten aarde uitspreken: alle vijanden in zijn gezichtsveld vliegen in brand en kunnen tegelijk niet meer bewegen.',
  },
  MailArmor: {
    name: 'maliënkolder',
    info: 'In elkaar grijpende metalen schakels zorgen voor een stevig maar flexibel harnas.',
  },
  PlateArmor: {
    name: 'plaatharnas',
    info: 'Enorme platen van metaal zijn vastgemaakt tot een harnas dat ongeëvenaarde bescherming biedt aan elke avonturier die sterk genoeg is om zijn duizelingwekkende gewicht te dragen.',
  },
  RogueArmor: {
    fov: 'Je kunt alleen naar een lege plek springen die je kunt zien.',
    notRogue: 'Alleen schurken kunnen dit harnas gebruiken!',
    name: 'schurkenkleding',
    prompt: 'Kies een plek om naartoe te springen',
    info: 'In deze donkere kledij kan een schurk een truc uitvoeren die "rookbom" heet (al komen er geen echte explosieven aan te pas): hij verblindt de vijanden die hem kunnen zien en springt opzij.',
  },
  ScaleArmor: {
    name: 'schubbenharnas',
    info: 'De metalen plaatjes die op een leren vest zijn genaaid, maken een flexibel, maar beschermend harnas.',
  },
  WarriorArmor: {
    notWarrior: 'Alleen krijgers kunnen dit harnas gebruiken!',
    name: 'krijgersharnas',
    prompt: 'Kies een richting om te springen',
    info: 'Hoewel dit harnas zwaar oogt, kan een krijger ermee een heldhaftige sprong naar een gekozen plek maken en zo hard neerkomen dat alle vijanden eromheen verdoofd raken.',
  },
} satisfies Translation<typeof en, 'nl'>;
