// 每条Türkçe出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

export default {
  'Ring.identify': {
    from: ['remixed', 'Ring_Identify'],
    edits: [
      [
        "Artık %1$s'nü tanımlayabilecek kadar aşinasınız. Bu %2$s",
        '{item} artık tanımlayacak kadar tanıdık geliyor. Sonuç: {result}',
      ],
    ],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'Ring.unequipTitle': { own: '自译，未经母语者审校' },
  'Ring.unequipMessage': { own: '自译，未经母语者审校' },
  'Ring.known': ['shattered', 'items.rings.ring.known'],
  'Ring.tightens': {
    from: ['remixed', 'Ring_Info2'],
    edits: [['%s parmağınızı acıyla sıkıyor.', '{item} acı verircesine parmağını sıkıyor']],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'Ring.broken': { own: '自译，未经母语者审校' },
  'Ring.unknownName': ['remixed', 'Ring_Name'],
  'Ring.unknownInfo': {
    from: ['remixed', 'Ring_Info'],
    edits: [
      [
        'Metal halka üzerinde karanlıkta parlayan kocaman bir %s mücevheri duruyor. Kim bilir acaba giydiğinde ne etkileri olacak',
        'Bu metal halka, karanlıkta parıldayan büyük bir taşla süslü: {gem}. Takınca ne etki yapacağını kim bilir',
      ],
    ],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'Ring.onFinger': { own: '自译，未经母语者审校' },
  'Ring.onFingerCursed': { own: '自译，未经母语者审校' },
  'Ring.lurking': {
    from: ['remixed', 'Ring_Info4'],
    edits: [
      [
        '%1$s %2$s üzerinde gizlenmiş kötü büyüyü',
        '{desc} {name} içinde kötücül bir büyünün pusuda beklediğini',
      ],
    ],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'Ring.gems.diamond': ['remixed', 'Ring_Gems_0'],
  'Ring.gems.opal': { own: '自译，未经母语者审校' },
  'Ring.gems.garnet': {
    from: ['remixed', 'Ring_Gems_2'],
    edits: [['lal', 'granat']],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'Ring.gems.ruby': ['remixed', 'Ring_Gems_3'],
  'Ring.gems.amethyst': ['remixed', 'Ring_Gems_4'],
  'Ring.gems.topaz': { own: '自译，未经母语者审校' },
  'Ring.gems.onyx': ['remixed', 'Ring_Gems_6'],
  'Ring.gems.tourmaline': ['remixed', 'Ring_Gems_7'],
  'Ring.gems.emerald': ['remixed', 'Ring_Gems_8'],
  'Ring.gems.sapphire': ['remixed', 'Ring_Gems_9'],
  'Ring.gems.quartz': ['remixed', 'Ring_Gems_10'],
  'Ring.gems.agate': ['remixed', 'Ring_Gems_11'],
  'RingOfAccuracy.name': {
    from: ['shattered', 'items.rings.ringofaccuracy.name'],
    edits: [['isabet y', 'İsabet Y']],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'RingOfAccuracy.info': {
    from: ['remixed', 'RingOfAccuracy_Info'],
    edits: [['rakibe vurma şansını art', 'düşmana vurma şansını ar']],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'RingOfDetection.name': {
    from: ['remixed', 'RingOfDetection_Name'],
    edits: [['Bulma', 'Sezme']],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'RingOfDetection.info': {
    from: ['remixed', 'RingOfDetection_Info'],
    edits: [
      [
        'mak, takan kişinin gizli sırları - tuzakları ve gizli kapıları - aramaya zaman ayırmadan fark etmesini sağlar. Bozulmuş algılama yüzükleri duyularınızı köreltir ve aktif olarak ararken bile sırları fark etmeniz',
        'an, gizli sırları (tuzakları ve gizli kapıları) aramakla vakit harcamadan fark eder. Yıpranmış sezme yüzükleri duyularını köreltir ve aktif olarak arasan bile sırları fark etmey',
      ],
    ],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'RingOfElements.name': {
    from: ['shattered', 'items.rings.ringofelements.name'],
    edits: [['elementlerin y', 'Elementler Y']],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'RingOfElements.info': ['remixed', 'RingOfElements_Info'],
  'RingOfEvasion.name': {
    from: ['shattered', 'items.rings.ringofevasion.name'],
    edits: [['sakınma y', 'Sıyrılma Y']],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'RingOfEvasion.info': {
    from: ['remixed', 'RingOfEvasion_Info'],
    edits: [['kaçma şansınız', 'sıyrılma şansın']],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'RingOfHaggler.name': {
    from: ['remixed', 'RingOfHaggler_Name'],
    edits: [['amac', 'ıkç']],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'RingOfHaggler.info': {
    from: ['remixed', 'RingOfHaggler_Info'],
    edits: [
      [
        'k herhangi bir büyü etkisi sağlamaz, ancak dükkan sahiplerine ve satıcılara yüzük sahibinin Hırsızlar Loncası üyesi olduğunu gösterir. Genellikle geçici dokunulmazlık garantisi karşılığında indirim yapmaktan memnuniyet duyarlar. Bu yüzüğü yükseltmek herhangi bir ek bonus sağla',
        'ğün büyülü bir etkisi yoktur, ama dükkâncılara ve satıcılara sahibinin Hırsızlar Loncası üyesi olduğunu gösterir. Genellikle geçici dokunulmazlık güvencesi karşılığında seve seve indirim yaparlar. Bu yüzüğü yükseltmek ek bir şey kazandır',
      ],
    ],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'RingOfHaste.name': {
    from: ['shattered', 'items.rings.ringofhaste.name'],
    edits: [['acele y', 'Hız Y']],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'RingOfHaste.info': {
    from: ['remixed', 'RingOfHaste_Info'],
    edits: [
      [
        ' kişinin zaman akışını hızlandırarak tüm eylemleri biraz daha hızlı gerçekleştirmesini',
        'ın zaman akışını hızlandırır ve tüm eylemleri biraz daha çabuk yapmasını',
      ],
    ],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'RingOfHerbalism.name': {
    from: ['remixed', 'RingOfHerbalism_Name'],
    edits: [['Şifalı Bitkiler', 'Otçuluk']],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'RingOfHerbalism.info': {
    from: ['remixed', 'RingOfHerbalism_Info'],
    edits: [
      ['miş çimenlerden çiğ ve tohum toplama şansınız', 'en çimenden çiy ve tohum toplama şansın'],
    ],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'RingOfMending.name': ['remixed', 'RingOfMending_Name'],
  'RingOfMending.info': {
    from: ['remixed', 'RingOfMending_Info'],
    edits: [
      [
        'vücudun yenileyici özelliklerini artırarak kişinin kaybettiği sağlığı daha hızlı bir şekilde geri kazanmasını sağlar. Bozulmuş yüzükler kişinin doğal yenilenmesin',
        'bedenin kendini yenileme gücünü artırır ve yitirilen canın daha hızlı geri kazanılmasını sağlar. Yıpranmış yüzükler doğal yenilenmey',
      ],
    ],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'RingOfPower.name': {
    from: ['remixed', 'RingOfPower_Name'],
    edits: [['Güç', 'Kudret']],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'RingOfPower.info': {
    from: ['remixed', 'RingOfPower_Info'],
    edits: [
      [
        'hale gelecektir. Bozulmuş güç yüzükleri bunun yerine asalarınızı zayıflatacak',
        'olur. Yıpranmış kudret yüzükleri ise asalarını zayıfla',
      ],
    ],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'RingOfSatiety.name': ['remixed', 'RingOfSatiety_Name'],
  'RingOfSatiety.info': {
    from: ['remixed', 'RingOfSatiety_Info'],
    edits: [
      [
        'tığında yemek yemeden daha uzun süre dayanabilirsin. Bozulmuş Tokluk Yüzüğü ise bu etkinin tam tersine sebep olu',
        'ınca yemek yemeden daha uzun süre dayanırsın. Yıpranmış tokluk yüzükleri ters etki yapa',
      ],
    ],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'RingOfShadows.name': ['remixed', 'RingOfShadows_Name'],
  'RingOfShadows.info': {
    from: ['remixed', 'RingOfShadows_Info'],
    edits: [
      [
        'giydiğinde düşmanların seni daha zor fark eder. Bozulmuş Gölgeler Yüzüğü ise seni normalde fark edemeyecek düşmanların alarma geçmesine sebep olu',
        'takarsan düşmanların seni fark etme olasılığı azalır. Yıpranmış gölge yüzükleri, normalde seni fark etmeyecek düşmanları uyarı',
      ],
    ],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'RingOfThorns.name': ['remixed', 'RingOfThorns_Name'],
  'RingOfThorns.info': {
    from: ['remixed', 'RingOfThorns_Info'],
    edits: [
      [
        'ğü taktığında sana saldıran düşman kendiside zarar görecektir. Bu yüzüğü yükseltmek ek bir getiri sağla',
        'kten gerçek diken çıkmaz, ama sana saldıran düşman verdiği hasarın bir kısmı kadar yaralanır. Bu yüzüğü yükseltmek ek bir şey kazandır',
      ],
    ],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
} satisfies TranslationSources<typeof en>;
