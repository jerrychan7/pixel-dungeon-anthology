// 匈牙利语。取自 pd.ignore 下的 shattered-pixel-dungeon（提交 0fbf411d7）和 remixed-dungeon（提交 b2a2e03d4），均为 GPLv3。
// 每一条取自哪里见同目录的 hu.sources.ts。没有译文的键显示英文。2026-12-24 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Potion: {
    harmfulTitle: 'Ártalmas ital!',
    beneficialTitle: 'Jótékony ital',
    yes: 'Igen, tudom, mit csinálok',
    no: 'Nem, meggondoltam magam',
    sureDrink:
      'Biztos meg akarod inni? Általában az ilyen italokat az ellenségeidre érdemes dobnod.',
    sureThrow: 'Biztos el akarod dobni? Általában okosabb döntés meginni.',
    shatter: 'A flaska összetörik, és {color} folyadék fröccsen szét ártalmatlanul',
    unknownName: '{color} ital',
    unknownInfo:
      'Ez az üveg kavargó {color} folyadékot tartalmaz. Ki tudja, hogy mi történik, mikor megisszák vagy eldobják?',
    colors: {
      turquoise: 'türkiz',
      crimson: 'karmazsin',
      azure: 'azúr',
      jade: 'jáde',
      golden: 'arany',
      magenta: 'bíborvörös',
      charcoal: 'szénfekete',
      ivory: 'elefántcsont',
      amber: 'borostyán',
      bistre: 'sötétbarna',
      indigo: 'indigó',
      silver: 'ezüst',
    },
  },
  PotionOfExperience: {
    name: 'tapasztalatital',
    desc: 'A számtalan megénekelt csata tapasztalatait folyékony formába sűrítették. Ez a nedű azonnal megemeli a tapasztalati szintedet.',
  },
  PotionOfFrost: {
    name: 'fagyital',
    desc: 'Levegővel érintkezve ez a vegyszer fagyasztó felhővé párolog, és minden lény, amely hozzáér, odafagy a helyére: nem tud cselekedni, sem mozogni.',
  },
  PotionOfHealing: {
    name: 'gyógyital',
    desc: 'Egy elixír, amely azonnal visszaadja a teljes életerődet, és megszünteti a mérgezést.',
    apply: 'A sebeid teljesen begyógyulnak.',
  },
  PotionOfInvisibility: {
    name: 'láthatatlanság itala',
    desc: 'Ettől az italtól ideiglenesen láthatatlanná válsz. Amíg láthatatlan vagy, az ellenségek nem látnak. Ha megtámadsz egy ellenséget, vagy a szeme láttára pálcát vagy tekercset használsz, a hatás megszűnik.',
    apply: 'Látod, ahogy a kezeid láthatatlanná válnak!',
  },
  PotionOfLevitation: {
    name: 'lebegésital',
    desc: 'E különös folyadéktól a levegőbe emelkedsz, és könnyedén elsiklasz a csapdák fölött. A lángok és gázok azonban betöltik a levegőt, ezeket lebegve sem lehet elkerülni.',
    apply: 'A levegőbe emelkedsz!',
  },
  PotionOfLiquidFlame: {
    name: 'folyékony tűz itala',
    desc: 'A flaskában zavaros kotyvalék kavarog, amely levegőre kerülve forró lángra lobban.',
  },
  PotionOfMight: {
    name: 'hatalomital',
    apply: 'Újfajta erő járja át a testedet.',
    desc: 'Ez a hatalmas erejű folyadék átjárja az izmaidat, és tartósan megnöveli az erődet egy, az életerődet pedig öt ponttal.',
    status: '+1 erő, +5 élet',
  },
  PotionOfMindVision: {
    name: 'belső látás itala',
    desc: 'Ha ezt megiszod, az elméd ráhangolódik a távolabbi lények pszichés hullámaira, így a falon át is érezheted fizikai jelenlétüket. Az italtól a közeli falakon és ajtókon is át tudsz látni.',
    others: 'Valami módon képes vagy érzékelni más lények elméjének jelenlétét!',
    alone: 'Valamiért biztos vagy benne, hogy most egyedül vagy az emeleten.',
  },
  PotionOfParalyticGas: {
    name: 'bénítógázital',
    desc: 'Levegővel érintkezve a flaskában lévő folyadék zsibbasztó, sárga köddé alakul. Aki csak belélegzi, azonnal megbénul, és egy ideig a gáz elpárolgása után sem tud mozdulni. Az üveget rá lehet dobni a távol álló ellenségekre, hogy a gáz hatása alá kerüljenek.',
  },
  PotionOfPurity: {
    name: 'tisztítás itala',
    desc: 'Ez a vegyület gyorsan semlegesít minden ártalmas gázt a hatóterületén. Ha megiszod, ideiglenesen immunis leszel az ilyen gázokra.',
    freshness: 'Szokatlan frissességet érzel a levegőben.',
    noSmell: 'Nem érzel többé semmilyen szagot!',
  },
  PotionOfStrength: {
    name: 'erőital',
    desc: 'Ez az erőteljes folyadék szétáramlik az izmaidban, és tartósan megnöveli egy ponttal az erődet.',
    apply: 'Újfajta erő járja át a testedet.',
    status: '+1 erő',
  },
  PotionOfToxicGas: {
    name: 'mérgezőgáz-ital',
    desc: 'Ha ezt a nyomás alatt lévő üvegcsét kinyitod vagy széttöröd, a tartalma mérgező zöld gázként robban ki belőle. Érdemes ezt az italt nem kézzel kinyitni, hanem inkább távoli ellenségekhez hajítani.',
  },
} satisfies Translation<typeof en, 'hu'>;
