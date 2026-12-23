// Esperanto。取用次序：shattered-pixel-dungeon（提交 0fbf411d7）（均为 GPLv3）。
// 每一条取自哪里见同目录的 eo.sources.ts。2026-12-24 整理。
// 来源里没有的条目是自译，未经母语者审校；改过旧译文的地方见出处。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Potion: {
    harmfulTitle: 'Danĝera eliksiro!',
    beneficialTitle: 'Bonutila eliksiro',
    yes: 'Jes, mi certas pri tio',
    no: 'Ne, mi ŝanĝis mian opinion',
    sureDrink:
      'Ĉu vi certe volas trinki ĝin? Plejofte vi devas ĵeti tiajn eliksirojn al viaj kontraŭuloj.',
    sureThrow: 'Ĉu vi certe volas ĵeti ĝin? Plej ofte estas utile trinki ĝin.',
    shatter: 'La flakono disrompiĝas, kaj {color} likvo sendanĝere disverŝiĝas',
    unknownName: '{color} eliksiro',
    unknownInfo:
      'En ĉi tiu flakono kirliĝas {color} likvo. Kiu scias, kio okazos, se oni trinkos aŭ ĵetos ĝin?',
    colors: {
      turquoise: 'turkisa',
      crimson: 'karmezina',
      azure: 'lazura',
      jade: 'jada',
      golden: 'ora',
      magenta: 'fuksina',
      charcoal: 'karbonigra',
      ivory: 'ebura',
      amber: 'sukcena',
      bistre: 'bistra',
      indigo: 'indiga',
      silver: 'arĝenta',
    },
  },
  PotionOfExperience: {
    name: 'eliksiro de sperto',
    desc: 'Spertoj de miloj da interesaj bataloj reduktitaj al likva formo, engluto de ĝi tuje pliigos vian spert-nivelon.',
  },
  PotionOfFrost: {
    name: 'eliksiro de frosto',
    desc: 'En kontakto kun libera aero ĉi tiu substanco vaporiĝas en frostan nubon, kaj ĉiu kreaĵo, kiu tuŝos ĝin, glaciiĝos surloke, nekapabla agi kaj moviĝi.',
  },
  PotionOfHealing: {
    name: 'eliksiro de sano',
    desc: 'Eliksiro, kiu tuj redonos al vi la plenan sanon kaj kuracos veneniĝon.',
    apply: 'Viaj vundoj tute saniĝas.',
  },
  PotionOfInvisibility: {
    name: 'eliksiro de nevidebleco',
    desc: 'Trinko de ĉi tiu eliksiro igos vin provizore nevidebla. Dum vi estas nevidebla, malamikoj ne povos vidi vin. Atako al malamiko, same kiel uzo de vergo aŭ skribrulaĵo antaŭ la okuloj de malamiko, nuligos la efikon.',
    apply: 'Vi rimarkis, ke viaj manoj iĝis nevideblaj!',
  },
  PotionOfLevitation: {
    name: 'eliksiro de aerportiĝo',
    desc: 'Trinko de ĉi tiu kurioza likvo igos vin ŝvebi en la aero, kapabla facile flosi super kaptiloj. Tamen flamoj kaj gasoj plenigas la aeron, kaj flugante oni ne povas eviti ilin.',
    apply: 'Vi portiĝas en la aero!',
  },
  PotionOfLiquidFlame: {
    name: 'eliksiro de likva fajro',
    desc: 'Tiu ĉi boteleto enhavas nestabilan kombinaĵon kiu ekflamos senprokraste en kontakto kun libera aero.',
  },
  PotionOfMight: {
    name: 'eliksiro de potenco',
    apply: 'Nova povo ŝvelas tra via korpo.',
    desc: 'Ĉi tiu potenca likvo trafluos viajn muskolojn kaj por ĉiam pliigos vian povon je unu poento kaj vian sanon je kvin poentoj.',
    status: '+1 povo, +5 sano',
  },
  PotionOfMindVision: {
    name: 'eliksiro de mensvido',
    desc: 'Kiam vi trinkos tiun ĉi, via menso estos alĝustigita al spiritaj markoj de aliaj malproksimaj monstroj, ebligante al vi senti vivaĵojn trans muroj. Krom tio, tiu ĉi eliksiro ebligos vidi trans proksimaj muroj kaj pordoj.',
    others: 'Vi iel sentas la ĉeeston de mensoj de aliaj kreaĵoj!',
    alone: 'Vi iel sentas, ke vi estas sola en tiu ĉi keletaĝo nun.',
  },
  PotionOfParalyticGas: {
    name: 'eliksiro de paraliza gaso',
    desc: 'En kontakto kun libera aero, la likvo de tiu ĉi boteleto vaporiĝos, formante flavetan nebulon. Iu ajn, kiu enspiros la nubeton, estos tuj paralizita kaj ne povos moviĝi dum iom da tempo post kiam la nubeto disiĝos. Tiu ĉi boteleto povas esti ĵetita al foraj kontraŭuloj por kapti ilin per la efiko de la gaso.',
  },
  PotionOfPurity: {
    name: 'eliksiro de purigo',
    desc: 'Ĉi tiu reakciilo rapide neŭtraligas ĉiujn malutilajn gasojn en sia agadkampo. Trinkante ĝin, vi ricevos provizoran imunecon kontraŭ tiaj gasoj.',
    freshness: 'Vi sentas nekutiman freŝecon en la aero.',
    noSmell: 'Vi ĉesis flari ajnajn odorojn!',
  },
  PotionOfStrength: {
    name: 'eliksiro de povo',
    desc: 'Tiu ĉi potenca eliksiro trafluos tra viajn muskolojn kaj por ĉiam pliigos vian povon je unu poento.',
    apply: 'Nova povo ŝvelas tra via korpo.',
    status: '+1 povo',
  },
  PotionOfToxicGas: {
    name: 'eliksiro de toksa gaso',
    desc: 'Malkorkado aŭ dispecigado de tiu ĉi premplena ujo kaŭzos, ke ĝia enhavo eksplodos formante nubeton de mortiga venena verdeta gaso. Vi eble devus ĵeti tiun ĉi eliksiron al foraj kontraŭuloj anstataŭ malkorki ĝin permane.',
  },
} satisfies Translation<typeof en, 'eo'>;
