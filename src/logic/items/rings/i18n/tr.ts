// Türkçe。取用次序：shattered-pixel-dungeon（提交 0fbf411d7）、remixed-dungeon（提交 b2a2e03d4）（均为 GPLv3）。
// 每一条取自哪里见同目录的 tr.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Ring: {
    identify: '{item} artık tanımlayacak kadar tanıdık geliyor. Sonuç: {result}.',
    unequipTitle: 'Bir yüzüğü çıkar',
    unequipMessage: 'Aynı anda yalnızca iki yüzük takabilirsin. Taktığın yüzüklerden birini çıkar.',
    known: 'Bu bir {item}',
    tightens: '{item} acı verircesine parmağını sıkıyor',
    broken: 'kırık {item}',
    unknownName: '{gem} yüzük',
    unknownInfo:
      'Bu metal halka, karanlıkta parıldayan büyük bir taşla süslü: {gem}. Takınca ne etki yapacağını kim bilir?',
    onFinger: '{desc}\n\nParmağında {name} var.',
    onFingerCursed: '{desc}\n\nParmağında {name} var; lanetli olduğu için onu çıkaramıyorsun.',
    lurking: '{desc}\n\n{name} içinde kötücül bir büyünün pusuda beklediğini hissediyorsun.',
    gems: {
      diamond: 'elmas',
      opal: 'opal',
      garnet: 'granat',
      ruby: 'yakut',
      amethyst: 'ametist',
      topaz: 'topaz',
      onyx: 'oniks',
      tourmaline: 'turmalin',
      emerald: 'zümrüt',
      sapphire: 'safir',
      quartz: 'kuvars',
      agate: 'akik',
    },
  },
  RingOfAccuracy: { name: 'İsabet Yüzüğü', info: 'Bu yüzük düşmana vurma şansını artırır.' },
  RingOfDetection: {
    name: 'Sezme Yüzüğü',
    info: 'Bu yüzüğü takan, gizli sırları (tuzakları ve gizli kapıları) aramakla vakit harcamadan fark eder. Yıpranmış sezme yüzükleri duyularını köreltir ve aktif olarak arasan bile sırları fark etmeyi zorlaştırır.',
  },
  RingOfElements: {
    name: 'Elementler Yüzüğü',
    info: 'Bu yüzük ateş, elektrik, gazlar gibi farklı elementlere karşı direnç sağlar. Ayrıca olumsuz etkilerin süresini azaltır.',
  },
  RingOfEvasion: {
    name: 'Sıyrılma Yüzüğü',
    info: 'Bu yüzük düşman saldırısından sıyrılma şansını artırır.',
  },
  RingOfHaggler: {
    name: 'Pazarlıkçı Yüzüğü',
    info: 'Aslında bu yüzüğün büyülü bir etkisi yoktur, ama dükkâncılara ve satıcılara sahibinin Hırsızlar Loncası üyesi olduğunu gösterir. Genellikle geçici dokunulmazlık güvencesi karşılığında seve seve indirim yaparlar. Bu yüzüğü yükseltmek ek bir şey kazandırmaz.',
  },
  RingOfHaste: {
    name: 'Hız Yüzüğü',
    info: 'Bu yüzük takanın zaman akışını hızlandırır ve tüm eylemleri biraz daha çabuk yapmasını sağlar.',
  },
  RingOfHerbalism: {
    name: 'Şifalı Bitkiler Yüzüğü',
    info: 'Bu yüzük çiğnenen çimenden çiy ve tohum toplama şansını artırır.',
  },
  RingOfMending: {
    name: 'Şifa Yüzüğü',
    info: 'Bu yüzük bedenin kendini yenileme gücünü artırır ve yitirilen canın daha hızlı geri kazanılmasını sağlar. Yıpranmış yüzükler doğal yenilenmeyi azaltır, hatta durdurur.',
  },
  RingOfPower: {
    name: 'Kudret Yüzüğü',
    info: 'Asaların bu yüzükten yayılan enerji alanında daha güçlü olur. Yıpranmış kudret yüzükleri ise asalarını zayıflatır.',
  },
  RingOfSatiety: {
    name: 'Tokluk Yüzüğü',
    info: 'Bu yüzüğü takınca yemek yemeden daha uzun süre dayanırsın. Yıpranmış tokluk yüzükleri ters etki yapar.',
  },
  RingOfShadows: {
    name: 'Gölgeler Yüzüğü',
    info: 'Bu yüzüğü takarsan düşmanların seni fark etme olasılığı azalır. Yıpranmış gölge yüzükleri, normalde seni fark etmeyecek düşmanları uyarır.',
  },
  RingOfThorns: {
    name: 'Diken Yüzüğü',
    info: 'Bu yüzükten gerçek diken çıkmaz, ama sana saldıran düşman verdiği hasarın bir kısmı kadar yaralanır. Bu yüzüğü yükseltmek ek bir şey kazandırmaz.',
  },
} satisfies Translation<typeof en, 'tr'>;
