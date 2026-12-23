// Esperanto。取用次序：shattered-pixel-dungeon（提交 0fbf411d7）（均为 GPLv3）。
// 每一条取自哪里见同目录的 eo.sources.ts。2026-12-24 整理。
// 来源里没有的条目是自译，未经母语者审校；改过旧译文的地方见出处。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Ring: {
    identify: 'vi nun sufiĉe konas la aĵon por identigi ĝin: {item}. Ĝi estas {result}.',
    unequipTitle: 'Demetu unu ringon',
    unequipMessage: 'Vi povas porti nur du ringojn samtempe. Demetu unu el la surmetitaj.',
    known: 'Tio ĉi estas {item}',
    tightens: 'via aĵo dolore premas vian fingron: {item}',
    broken: 'rompita {item}',
    unknownName: '{gem} ringo',
    unknownInfo:
      'Ĉi tiun metalan rondon ornamas granda {gem} gemo, kiu briletas en la mallumo. Kiu scias, kian efikon ĝi havas, kiam oni portas ĝin?',
    onFinger: '{desc}\n\nSur via fingro estas: {name}.',
    onFingerCursed:
      '{desc}\n\nSur via fingro estas: {name}. Ĉar ĝi estas malbenita, vi ne povas demeti ĝin.',
    lurking: '{desc}\n\nVi sentas, ke malica magio kaŝiĝas en ĉi tiu aĵo ({name}).',
    gems: {
      diamond: 'diamanta',
      opal: 'opala',
      garnet: 'granata',
      ruby: 'rubena',
      amethyst: 'ametista',
      topaz: 'topaza',
      onyx: 'oniksa',
      tourmaline: 'turmalina',
      emerald: 'smeralda',
      sapphire: 'safira',
      quartz: 'kvarca',
      agate: 'agata',
    },
  },
  RingOfAccuracy: {
    name: 'ringo de precizo',
    info: 'Ĉi tiu ringo pliigas vian ŝancon trafi la malamikon.',
  },
  RingOfDetection: {
    name: 'ringo de detekto',
    info: 'Portante ĉi tiun ringon, oni rimarkas kaŝitajn sekretojn – kaptilojn kaj sekretajn pordojn – sen perdi tempon por serĉi. Difektitaj ringoj de detekto malakrigas la sentojn, tiel ke rimarki sekretojn estas pli malfacile eĉ dum aktiva serĉado.',
  },
  RingOfElements: {
    name: 'ringo de elementoj',
    info: 'Ĉi tiu ringo donas rezistecon al diversaj elementoj, kiel fajro, elektro, gasoj ktp. Ĝi ankaŭ mallongigas la daŭron de malutilaj efikoj.',
  },
  RingOfEvasion: {
    name: 'ringo de evito',
    info: 'Ĉi tiu ringo pliigas vian ŝancon eviti atakon de malamiko.',
  },
  RingOfHaggler: {
    name: 'ringo de marĉandisto',
    info: 'Fakte ĉi tiu ringo ne donas ian magian efikon, sed ĝi montras al komercistoj, ke ĝia posedanto estas membro de la Gildo de ŝtelistoj. Kutime ili volonte donas rabaton kontraŭ garantio de provizora netuŝeblo. Plibonigo de ĉi tiu ringo ne donos aldonajn avantaĝojn.',
  },
  RingOfHaste: {
    name: 'ringo de rapido',
    info: 'Ĉi tiu ringo akcelas la fluon de tempo por sia portanto, permesante fari ĉiujn agojn iom pli rapide.',
  },
  RingOfHerbalism: {
    name: 'ringo de herboscio',
    info: 'Ĉi tiu ringo pliigas vian ŝancon kolekti roson kaj semojn el tretita herbo.',
  },
  RingOfMending: {
    name: 'ringo de resaniĝo',
    info: 'Ĉi tiu ringo plifortigas la regenerajn ecojn de la korpo, permesante pli rapide regajni perditan sanon. Difektitaj ringoj malrapidigas aŭ eĉ haltigas la naturan regeneradon.',
  },
  RingOfPower: {
    name: 'ringo de potenco',
    info: 'En la energia kampo, kiun radias ĉi tiu ringo, viaj vergoj fariĝos pli potencaj. Difektitaj ringoj de potenco male malfortigas viajn vergojn.',
  },
  RingOfSatiety: {
    name: 'ringo de sateco',
    info: 'Portante ĉi tiun ringon, vi povas pli longe elteni sen manĝaĵo. Difektitaj ringoj de sateco kaŭzos la malan efikon.',
  },
  RingOfShadows: {
    name: 'ringo de ombroj',
    info: 'Se vi portas ĉi tiun ringon, malamikoj malpli verŝajne rimarkos vin. Difektitaj ringoj de ombroj atentigas malamikojn, kiuj alie eble ne rimarkus vian ĉeeston.',
  },
  RingOfThorns: {
    name: 'ringo de dornoj',
    info: 'Kvankam ĉi tiu ringo ne donas verajn dornojn, malamiko, kiu atakas vin, mem estos vundita per parto de la damaĝo, kiun ĝi kaŭzas. Plibonigo de ĉi tiu ringo ne donos aldonajn avantaĝojn.',
  },
} satisfies Translation<typeof en, 'eo'>;
