// 匈牙利语。取自 pd.ignore 下的 shattered-pixel-dungeon（提交 0fbf411d7）和 remixed-dungeon（提交 b2a2e03d4），均为 GPLv3。
// 每一条取自哪里见同目录的 hu.sources.ts。没有译文的键显示英文。2026-12-24 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Armor: {
    equipCursed: 'fájdalmasan rád szorul: {item}',
    identify:
      'Már eléggé kiismerted ezt a tárgyat ahhoz, hogy azonosítsd: {item}. Ez nem más, mint: {result}.',
    broken: 'törött {item} :{str}',
    incompatible: 'A különböző mágiák kölcsönhatása letörölte a varázsjelet a páncélról!',
    enchanted: 'Bűbáj van rajta.',
    absorb:
      '\n\nEz a felszerelés ({name}) támadásonként legfeljebb {absorb} pont sebzést nyel el. ',
    encumberedWorn: '\n\nA kevés erőd miatt csökken a mozgási sebességed és a védekezőképességed. ',
    encumberedUnworn:
      '\n\nA kevés erőd miatt ez a páncél csökkentené a mozgási sebességedet és a védekezőképességedet. ',
    typical:
      '\n\nEgy átlagos darab ({name}) támadásonként legfeljebb {absorb} pont sebzést nyel el, és {str} pont erő kell hozzá. ',
    tooHeavy: 'Ez a páncél valószínűleg túl nehéz neked. ',
    wearing: '\n\nEzt viseled: {name}.',
    wearingCursed: '\n\nEzt viseled: {name}. Mivel átkozott, nem tudod levenni.',
    lurking: '\n\nÉrzed, hogy rosszindulatú mágia lappang benne: {name}.',
  },
  ClassArmor: {
    lowHealth: 'Nagyon kevés az életerőd!',
    notEquipped: 'Fel kell venned a páncélt, hogy használhasd a különleges erejét!',
    info: 'Ez a holmi fantasztikusan néz ki!',
  },
  ClothArmor: {
    name: 'szövetpáncél',
    info: 'Ez a könnyű páncél alapszintű védelmet nyújt.',
  },
  HuntressArmor: {
    noEnemies: 'Nem látsz ellenséget',
    notHuntress: 'Ezt a páncélt csak vadásznők használhatják!',
    name: 'vadásznőköpeny',
    info: 'Ilyen köpenyben a vadásznő kísértetpengék legyezőjét idézheti meg. Mindegyik penge egy-egy ellenséget vesz célba a vadásznő látóterében, és az éppen viselt közelharci fegyverétől függő sebzést okoz.',
  },
  LeatherArmor: {
    name: 'bőrvért',
    info: 'Egy szörny cserzett bőréből készült páncél. Nem olyan könnyű, mint a szövetpáncél, de nagyobb védelmet nyújt.',
  },
  MageArmor: {
    notMage: 'Ezt a páncélt csak mágusok használhatják!',
    name: 'mágusköntös',
    info: 'Ezt a pompás köntöst viselve a mágus olvadt föld varázslatot mondhat: a látóterében lévő összes ellenség lángra kap, és közben mozdulni sem tud.',
  },
  MailArmor: {
    name: 'sodronying',
    info: 'Egymásba fonódó fémkapcsok alkotják ezt a kemény, de rugalmas páncélt.',
  },
  PlateArmor: {
    name: 'lemezvért',
    info: 'Roppant méretű fémlemezekből készült páncél. Páratlan védelmet nyújt bármely kalandornak, aki elbír ilyen elképesztő súlyt.',
  },
  RogueArmor: {
    fov: 'Csak üres helyre ugorhatsz, látótávolságon belül.',
    notRogue: 'Ezt a páncélt csak zsiványok használhatják!',
    name: 'zsiványöltözet',
    prompt: 'Válaszd ki, hova ugrasz',
    info: 'Ezt a sötét öltözetet viselve a zsivány bevethet egy „füstbomba” nevű trükköt (bár valódi robbanószer nincs benne): elvakítja az őt látó ellenségeket, és félreugrik.',
  },
  ScaleArmor: {
    name: 'pikkelyvért',
    info: 'A bőrvértre varrott fémpikkelyekből készült páncél jó védelmet nyújt, mégis rugalmas.',
  },
  WarriorArmor: {
    notWarrior: 'Ezt a páncélt csak harcosok használhatják!',
    name: 'harcospáncél',
    prompt: 'Válaszd meg az ugrás irányát',
    info: 'Bár ez a páncél nehéznek látszik, lehetővé teszi, hogy a harcos hősies ugrással vesse magát a kiszemelt helyre, és a becsapódással elkábítsa az összes szomszédos ellenséget.',
  },
} satisfies Translation<typeof en, 'hu'>;
