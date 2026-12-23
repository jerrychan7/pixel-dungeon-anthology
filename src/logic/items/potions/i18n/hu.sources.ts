// 每条匈牙利语译文出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

export default {
  'Potion.harmfulTitle': ['shattered', 'items.potions.potion.harmful'],
  'Potion.beneficialTitle': ['shattered', 'items.potions.potion.beneficial'],
  'Potion.yes': ['shattered', 'items.potions.potion.yes'],
  'Potion.no': ['shattered', 'items.potions.potion.no'],
  'Potion.sureDrink': ['shattered', 'items.potions.potion.sure_drink'],
  'Potion.sureThrow': ['shattered', 'items.potions.potion.sure_throw'],
  'Potion.shatter': {
    from: ['remixed', 'Potion_Shatter'],
    edits: [
      [
        'A flaska széttörik és %s folyadék szétloccsan ártalmatlanul.',
        'A flaska összetörik, és {color} folyadék fröccsen szét ártalmatlanul',
      ],
    ],
    reason: '对照英文改正，未经母语者审校',
  },
  'Potion.unknownName': {
    from: ['remixed', 'Potion_Name'],
    edits: [['%s bájital', '{color} ital']],
    reason: '对照英文改正，未经母语者审校',
  },
  'Potion.unknownInfo': {
    from: ['remixed', 'Potion_Info'],
    edits: [
      [
        'Ez az üveg kavargó %s folyadékot tartalmaz. Ki tudja hogy mi történik mikor megisszák vagy eldobják?',
        'Ez az üveg kavargó {color} folyadékot tartalmaz. Ki tudja, hogy mi történik, mikor megisszák vagy eldobják?',
      ],
    ],
    reason: '对照英文改正，未经母语者审校',
  },
  'Potion.colors.turquoise': ['remixed', 'Potion_Colors_0'],
  'Potion.colors.crimson': {
    from: ['remixed', 'Potion_Colors_1'],
    edits: [['bíbor', 'karmazsin']],
    reason: '对照英文改正，未经母语者审校',
  },
  'Potion.colors.azure': ['remixed', 'Potion_Colors_2'],
  'Potion.colors.jade': ['remixed', 'Potion_Colors_3'],
  'Potion.colors.golden': ['remixed', 'Potion_Colors_4'],
  'Potion.colors.magenta': { own: '自译，未经母语者审校' },
  'Potion.colors.charcoal': {
    from: ['remixed', 'Potion_Colors_6'],
    edits: [['szén', 'szénfekete']],
    reason: '对照英文改正，未经母语者审校',
  },
  'Potion.colors.ivory': ['remixed', 'Potion_Colors_7'],
  'Potion.colors.amber': ['remixed', 'Potion_Colors_8'],
  'Potion.colors.bistre': {
    from: ['remixed', 'Potion_Colors_9'],
    edits: [['barna', 'sötétbarna']],
    reason: '对照英文改正，未经母语者审校',
  },
  'Potion.colors.indigo': { own: '自译，未经母语者审校' },
  'Potion.colors.silver': ['remixed', 'Potion_Colors_11'],
  'PotionOfExperience.name': ['shattered', 'items.potions.potionofexperience.name'],
  'PotionOfExperience.desc': ['shattered', 'items.potions.potionofexperience.desc'],
  'PotionOfFrost.name': ['shattered', 'items.potions.potionoffrost.name'],
  'PotionOfFrost.desc': {
    from: ['remixed', 'PotionOfFrost_Info'],
    edits: [
      [
        'Szabad levegőre téve, ez a vegyianyag egy fagyasztó füstté párolog, eredményezve bármely lénnyel érintkezve az megfagy egyhelyben, cselekvésre és mozgásra képtelen.',
        'Levegővel érintkezve ez a vegyszer fagyasztó felhővé párolog, és minden lény, amely hozzáér, odafagy a helyére: nem tud cselekedni, sem mozogni.',
      ],
    ],
    reason: '对照英文改正，未经母语者审校',
  },
  'PotionOfHealing.name': ['shattered', 'items.potions.potionofhealing.name'],
  'PotionOfHealing.desc': {
    from: ['remixed', 'PotionOfHealing_Info'],
    edits: [
      [
        'Egy elixír ami azonnal felgyógyít teljes életre és mérget gyógyít.',
        'Egy elixír, amely azonnal visszaadja a teljes életerődet, és megszünteti a mérgezést.',
      ],
    ],
    reason: '对照英文改正，未经母语者审校',
  },
  'PotionOfHealing.apply': {
    from: ['remixed', 'PotionOfHealing_Apply'],
    edits: [['Sebeid teljesen meggyógyulnak.', 'A sebeid teljesen begyógyulnak.']],
    reason: '对照英文改正，未经母语者审校',
  },
  'PotionOfInvisibility.name': ['shattered', 'items.potions.potionofinvisibility.name'],
  'PotionOfInvisibility.desc': {
    from: ['remixed', 'PotionOfInvisibility_Info'],
    edits: [
      [
        'Ezzel az itallal átmenetileg láthatatlanná válsz. Láthatatlanság alatt, ellenségeid képtelenek látni téged. Ellenségre támadva, valamint pálcát vagy tekercset használva ellenségeid szeme előtt, eltűnteti a hatást.',
        'Ettől az italtól ideiglenesen láthatatlanná válsz. Amíg láthatatlan vagy, az ellenségek nem látnak. Ha megtámadsz egy ellenséget, vagy a szeme láttára pálcát vagy tekercset használsz, a hatás megszűnik.',
      ],
    ],
    reason: '对照英文改正，未经母语者审校',
  },
  'PotionOfInvisibility.apply': ['shattered', 'items.potions.potionofinvisibility.invisible'],
  'PotionOfLevitation.name': ['shattered', 'items.potions.potionoflevitation.name'],
  'PotionOfLevitation.desc': {
    from: ['remixed', 'PotionOfLevitation_Info'],
    edits: [
      [
        'Ezzel a furcsa folyadékkal képes vagy lebegni a levegőben, könnyen áthaladva csapdákon. Azonban lángokkal és gázokkal a levegőben, nem lehet áthaladni repülve.',
        'E különös folyadéktól a levegőbe emelkedsz, és könnyedén elsiklasz a csapdák fölött. A lángok és gázok azonban betöltik a levegőt, ezeket lebegve sem lehet elkerülni.',
      ],
    ],
    reason: '对照英文改正，未经母语者审校',
  },
  'PotionOfLevitation.apply': ['shattered', 'items.potions.potionoflevitation.float'],
  'PotionOfLiquidFlame.name': ['shattered', 'items.potions.potionofliquidflame.name'],
  'PotionOfLiquidFlame.desc': ['shattered', 'items.potions.potionofliquidflame.desc'],
  'PotionOfMight.name': {
    from: ['remixed', 'PotionOfMight_Name'],
    edits: [['Hatalom ital', 'hatalomital']],
    reason: '对照英文改正，未经母语者审校',
  },
  'PotionOfMight.apply': {
    from: ['remixed', 'PotionOfMight_Apply'],
    edits: [['Újonnan szerzett erő árad végig a testeden.', 'Újfajta erő járja át a testedet.']],
    reason: '对照英文改正，未经母语者审校',
  },
  'PotionOfMight.desc': {
    from: ['remixed', 'PotionOfMight_Info'],
    edits: [
      [
        'Ez az erős folyadék végig folyik az izmaidon, véglegesen megnövelve az erődet egy ponttal és az életedet öt ponttal.',
        'Ez a hatalmas erejű folyadék átjárja az izmaidat, és tartósan megnöveli az erődet egy, az életerődet pedig öt ponttal.',
      ],
    ],
    reason: '对照英文改正，未经母语者审校',
  },
  'PotionOfMight.status': ['remixed', 'PotionOfMight_StaApply'],
  'PotionOfMindVision.name': ['shattered', 'items.potions.potionofmindvision.name'],
  'PotionOfMindVision.desc': {
    from: ['shattered', 'items.potions.potionofmindvision.desc'],
    edits: [
      [
        'Ha ezt megiszod, az elméd ráhangolódik a távolabbi lények pszichés hullámaira, így a falon át is érezheted fizikai jelenlétüket. Az italtól a közeli falakon és ajtókon it át tudsz látni.',
        'Ha ezt megiszod, az elméd ráhangolódik a távolabbi lények pszichés hullámaira, így a falon át is érezheted fizikai jelenlétüket. Az italtól a közeli falakon és ajtókon is át tudsz látni.',
      ],
    ],
    reason: '对照英文改正，未经母语者审校',
  },
  'PotionOfMindVision.others': ['shattered', 'items.potions.potionofmindvision.see_mobs'],
  'PotionOfMindVision.alone': {
    from: ['shattered', 'items.potions.potionofmindvision.see_none'],
    edits: [
      [
        'Valamiért biztos vagy benne, hogy most egyedül vagy a szinten.',
        'Valamiért biztos vagy benne, hogy most egyedül vagy az emeleten.',
      ],
    ],
    reason: '对照英文改正，未经母语者审校',
  },
  'PotionOfParalyticGas.name': ['shattered', 'items.potions.potionofparalyticgas.name'],
  'PotionOfParalyticGas.desc': ['shattered', 'items.potions.potionofparalyticgas.desc'],
  'PotionOfPurity.name': {
    from: ['remixed', 'PotionOfPurity_Name'],
    edits: [['Tisztító ital', 'tisztítás itala']],
    reason: '对照英文改正，未经母语者审校',
  },
  'PotionOfPurity.desc': {
    from: ['remixed', 'PotionOfPurity_Info'],
    edits: [
      [
        'Ez a reagens gyorsan hatástalanít minden ártalmas gázt a hatás területén. Megivásával ideiglenesen immunis leszel ilyen gázokra.',
        'Ez a vegyület gyorsan semlegesít minden ártalmas gázt a hatóterületén. Ha megiszod, ideiglenesen immunis leszel az ilyen gázokra.',
      ],
    ],
    reason: '对照英文改正，未经母语者审校',
  },
  'PotionOfPurity.freshness': ['shattered', 'items.potions.potionofpurity.freshness'],
  'PotionOfPurity.noSmell': {
    from: ['remixed', 'PotionOfPurity_NoSmell'],
    edits: [['Nem érzel bármilyen szagot!', 'Nem érzel többé semmilyen szagot!']],
    reason: '对照英文改正，未经母语者审校',
  },
  'PotionOfStrength.name': ['shattered', 'items.potions.potionofstrength.name'],
  'PotionOfStrength.desc': ['shattered', 'items.potions.potionofstrength.desc'],
  'PotionOfStrength.apply': {
    from: ['remixed', 'PotionOfStrength_Apply'],
    edits: [['Újonnan szerzett erő árad végig a testeden.', 'Újfajta erő járja át a testedet.']],
    reason: '对照英文改正，未经母语者审校',
  },
  'PotionOfStrength.status': ['remixed', 'PotionOfStrength_StaApply'],
  'PotionOfToxicGas.name': {
    from: ['shattered', 'items.potions.potionoftoxicgas.name'],
    edits: [['mérgesgázital', 'mérgezőgáz-ital']],
    reason: '对照英文改正，未经母语者审校',
  },
  'PotionOfToxicGas.desc': ['shattered', 'items.potions.potionoftoxicgas.desc'],
} satisfies TranslationSources<typeof en>;
