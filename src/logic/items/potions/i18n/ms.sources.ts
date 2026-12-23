// 每条马来语出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

export default {
  'Potion.harmfulTitle': {
    from: ['remixed', 'Potion_Harmfull'],
    edits: [['merbahaya!', 'berbahaya!']],
    reason: '对照英文订正并统一术语',
  },
  'Potion.beneficialTitle': {
    from: ['remixed', 'Potion_Beneficial'],
    edits: [['bermanafaat', 'berfaedah']],
    reason: '对照英文订正并统一术语',
  },
  'Potion.yes': {
    from: ['remixed', 'Potion_Yes'],
    edits: [['Saya tahu apa yang perlu dibuat', 'saya tahu apa yang saya buat']],
    reason: '对照英文订正并统一术语',
  },
  'Potion.no': {
    from: ['remixed', 'Potion_No'],
    edits: [['Saya ubah pendirian saya', 'saya ubah fikiran']],
    reason: '对照英文订正并统一术语',
  },
  'Potion.sureDrink': {
    from: ['remixed', 'Potion_SureDrink'],
    edits: [
      [
        'minum posyen ini? Dalam kebanyakan situasi anda patut lempar posyen tersebut kepada pihak',
        'meminumnya? Selalunya posyen begini patut dilontarkan kepada',
      ],
    ],
    reason: '对照英文订正并统一术语',
  },
  'Potion.sureThrow': { own: '自译，未经母语者审校' },
  'Potion.shatter': {
    from: ['remixed', 'Potion_Shatter'],
    edits: [
      ['%s berpercikan tetapi tiada apa-apa berlaku', '{color} terpercik tanpa memudaratkan'],
    ],
    reason: '对照英文订正并统一术语',
  },
  'Potion.unknownName': ['remixed', 'Potion_Name'],
  'Potion.unknownInfo': {
    from: ['remixed', 'Potion_Info'],
    edits: [
      [
        'mengandungi cecair %s yang masih berpusaran. Siapa tahu apa khasiatnya atau kelebihannya bila diminum atau dilempar?',
        'berisi cecair {color} yang berpusar. Siapa tahu apa jadinya jika diminum atau dilontar?',
      ],
    ],
    reason: '对照英文订正并统一术语',
  },
  'Potion.colors.turquoise': ['remixed', 'Potion_Colors_0'],
  'Potion.colors.crimson': {
    from: ['remixed', 'Potion_Colors_1'],
    edits: [['merah', 'merah tua']],
    reason: '对照英文订正并统一术语',
  },
  'Potion.colors.azure': { own: '自译，未经母语者审校' },
  'Potion.colors.jade': ['remixed', 'Potion_Colors_3'],
  'Potion.colors.golden': ['remixed', 'Potion_Colors_4'],
  'Potion.colors.magenta': ['remixed', 'Potion_Colors_5'],
  'Potion.colors.charcoal': { own: '自译，未经母语者审校' },
  'Potion.colors.ivory': ['remixed', 'Potion_Colors_7'],
  'Potion.colors.amber': ['remixed', 'Potion_Colors_8'],
  'Potion.colors.bistre': ['remixed', 'Potion_Colors_9'],
  'Potion.colors.indigo': { own: '自译，未经母语者审校' },
  'Potion.colors.silver': ['remixed', 'Potion_Colors_11'],
  'PotionOfExperience.name': ['remixed', 'PotionOfExperience_Name'],
  'PotionOfExperience.desc': {
    from: ['remixed', 'PotionOfExperience_Info'],
    edits: [
      [
        'banyak pertempuran dioleh menjadi bentuk cecair, draf ini akan tingkatkan',
        'daripada banyak pertempuran disarikan dalam bentuk cecair; seteguk ini menaikkan',
      ],
    ],
    reason: '对照英文订正并统一术语',
  },
  'PotionOfFrost.name': {
    from: ['remixed', 'PotionOfFrost_Name'],
    edits: [['Beribun', 'Pembekuan']],
    reason: '对照英文订正并统一术语',
  },
  'PotionOfFrost.desc': {
    from: ['remixed', 'PotionOfFrost_Info'],
    edits: [
      [
        'Bila terdedah dengan udara, bahan kimia ini akan tersejat dan membentuk awan membeku, menyebabkan mana-mana makhluk yang bersentuh dengannya akan beku serta-merta, tidak dapat bergerak langsung.',
        'Apabila terdedah kepada udara, bahan kimia ini akan tersejat menjadi awan beku, menyebabkan mana-mana makhluk yang menyentuhnya membeku di tempat, tidak dapat bertindak dan bergerak.',
      ],
    ],
    reason: '对照英文订正并统一术语',
  },
  'PotionOfHealing.name': ['remixed', 'PotionOfHealing_Name'],
  'PotionOfHealing.desc': { own: '自译，未经母语者审校' },
  'PotionOfHealing.apply': {
    from: ['remixed', 'PotionOfHealing_Apply'],
    edits: [['menjadi sembuh', 'sembuh']],
    reason: '对照英文订正并统一术语',
  },
  'PotionOfInvisibility.name': {
    from: ['remixed', 'PotionOfInvisibility_Name'],
    edits: [['Kelutsinaran', 'Halimunan']],
    reason: '对照英文订正并统一术语',
  },
  'PotionOfInvisibility.desc': {
    from: ['remixed', 'PotionOfInvisibility_Info'],
    edits: [
      [
        'Jika meminum posyen ini akan menjadikan anda lutsinar buat sementara. Pada keadaan ini, pihak musuh tidak dapat melihat anda. Menyerang mereka, juga menggunakan tongkat sakti atau skrol, akan batalkan kesan ini.',
        'Meminum posyen ini menjadikan anda halimunan buat sementara. Semasa halimunan, musuh tidak dapat melihat anda. Menyerang musuh, atau menggunakan tongkat sakti atau skrol di depan mata musuh, akan menghilangkan kesannya.',
      ],
    ],
    reason: '对照英文订正并统一术语',
  },
  'PotionOfInvisibility.apply': {
    from: ['remixed', 'PotionOfInvisibility_Apply'],
    edits: [['hilang sedikit demi sedikit!', 'halimunan!']],
    reason: '对照英文订正并统一术语',
  },
  'PotionOfLevitation.name': ['remixed', 'PotionOfLevitation_Name'],
  'PotionOfLevitation.desc': {
    from: ['remixed', 'PotionOfLevitation_Info'],
    edits: [
      [
        'Jika meminum cecair pelik ini akan menyebabkan anda terapung di udara, dapat hindari apa jua jerangkap samar. Nyalaan api dan gas yang memenuhi udara masih tidak dapat dielakkan walaupun terapung di udara.',
        'Meminum cecair pelik ini menyebabkan anda terapung di udara, lalu mudah melayang merentasi perangkap. Namun api dan gas memenuhi udara dan tidak dapat dielakkan semasa terapung.',
      ],
    ],
    reason: '对照英文订正并统一术语',
  },
  'PotionOfLevitation.apply': {
    from: ['remixed', 'PotionOfLevitation_Apply'],
    edits: [['terapung-apung di', 'terapung ke']],
    reason: '对照英文订正并统一术语',
  },
  'PotionOfLiquidFlame.name': ['remixed', 'PotionOfLiquidFlame_Name'],
  'PotionOfLiquidFlame.desc': {
    from: ['remixed', 'PotionOfLiquidFlame_Info'],
    edits: [
      [
        'mengandungi sebatian tidak stabil yang akan meletup dan terbakar bila terdedah dengan',
        'berisi sebatian tidak stabil yang akan marak menjadi api apabila terdedah kepada',
      ],
    ],
    reason: '对照英文订正并统一术语',
  },
  'PotionOfMight.name': {
    from: ['remixed', 'PotionOfMight_Name'],
    edits: [['Kekuatan', 'Keperkasaan']],
    reason: '对照英文订正并统一术语',
  },
  'PotionOfMight.apply': {
    from: ['remixed', 'PotionOfMight_Apply'],
    edits: [['diperoleh ini meluru masuk ke dalam jasad', 'menyelinap ke seluruh tubuh']],
    reason: '对照英文订正并统一术语',
  },
  'PotionOfMight.desc': {
    from: ['remixed', 'PotionOfMight_Info'],
    edits: [
      [
        'kuat ini akan melalui urat dan otot anda, dapat meningkatkan kekuatan anda secara kekal sebanyak satu mata dan tenaga hayat naik sebanyak lima mata.',
        'hebat ini mengalir ke dalam otot anda, menambah Kekuatan sebanyak satu mata dan hayat sebanyak lima mata secara kekal.',
      ],
    ],
    reason: '对照英文订正并统一术语',
  },
  'PotionOfMight.status': {
    from: ['remixed', 'PotionOfMight_StaApply'],
    edits: [['ktn, +5 th', 'kkt, +5 hayat']],
    reason: '对照英文订正并统一术语',
  },
  'PotionOfMindVision.name': {
    from: ['remixed', 'PotionOfMindVision_Name'],
    edits: [['Minda', 'Batin']],
    reason: '对照英文订正并统一术语',
  },
  'PotionOfMindVision.desc': {
    from: ['remixed', 'PotionOfMindVision_Info'],
    edits: [
      [
        'minum posyen ini, minda anda akan disetalakan dengan ciri-ciri psikik makhluk yang berada jauh, membolehkan anda kesan kewujudan biologi merentasi dinding. Dan juga posyen ini membolehkan anda lihat disebalik dinding dan pintu.',
        'meminumnya, fikiran anda selaras dengan isyarat batin makhluk yang jauh, membolehkan anda mengesan kehadiran hidupan di sebalik dinding. Posyen ini juga membolehkan anda melihat menembusi dinding dan pintu berhampiran.',
      ],
    ],
    reason: '对照英文订正并统一术语',
  },
  'PotionOfMindVision.others': {
    from: ['remixed', 'PotionOfMindVision_Apply1'],
    edits: [['Anda dapat merasai', 'Entah bagaimana anda dapat merasakan']],
    reason: '对照英文订正并统一术语',
  },
  'PotionOfMindVision.alone': { own: '自译，未经母语者审校' },
  'PotionOfParalyticGas.name': {
    from: ['remixed', 'PotionOfParalyticGas_Name'],
    edits: [['Kelumpuhan', 'Pelumpuh']],
    reason: '对照英文订正并统一术语',
  },
  'PotionOfParalyticGas.desc': {
    from: ['remixed', 'PotionOfParalyticGas_Info'],
    edits: [
      [
        'Ketika terdedah dengan udara terbuka, cecair dalam kelalang ini akan tersejat menjadi jerubu kuning yang mengebaskan. Sesiapa sahaja yang menghidu awan ini akan menjadi lumpuh serta-merta, tidak berupaya bergerak dalam tempoh tertentu selepas awan menghilang. Item ini boleh dilempar ke arah pihak musuh yang jauh.',
        'Apabila terdedah kepada udara, cecair dalam kelalang ini akan tersejat menjadi jerebu kuning yang mengebaskan. Sesiapa yang menghidunya akan lumpuh serta-merta dan kekal tidak dapat bergerak seketika selepas awan itu hilang. Item ini boleh dilontar ke arah musuh yang jauh supaya mereka terkena gasnya.',
      ],
    ],
    reason: '对照英文订正并统一术语',
  },
  'PotionOfPurity.name': ['remixed', 'PotionOfPurity_Name'],
  'PotionOfPurity.desc': {
    from: ['remixed', 'PotionOfPurity_Info'],
    edits: [
      [
        'akan neutralkan semua gas merbahaya serta-merta dalam lingkungan kesannya. Jika diminum anda akan kebal gas-gas tersebut buat sementara.',
        'meneutralkan dengan cepat semua gas berbahaya dalam kawasan kesannya. Meminumnya memberi anda kekebalan sementara terhadap gas sedemikian.',
      ],
    ],
    reason: '对照英文订正并统一术语',
  },
  'PotionOfPurity.freshness': ['remixed', 'PotionOfPurity_Freshness'],
  'PotionOfPurity.noSmell': { own: '自译，未经母语者审校' },
  'PotionOfStrength.name': ['remixed', 'PotionOfStrength_Name'],
  'PotionOfStrength.desc': {
    from: ['remixed', 'PotionOfStrength_Info'],
    edits: [
      [
        'kuat ini akan meluru masuk ke dalam otot anda, dapat meningkatkan kekuatan anda secara kekal sebanyak satu mata.',
        'hebat ini mengalir ke dalam otot anda, menambah Kekuatan sebanyak satu mata secara kekal.',
      ],
    ],
    reason: '对照英文订正并统一术语',
  },
  'PotionOfStrength.apply': {
    from: ['remixed', 'PotionOfStrength_Apply'],
    edits: [['diperoleh ini meluru masuk ke dalam jasad', 'menyelinap ke seluruh tubuh']],
    reason: '对照英文订正并统一术语',
  },
  'PotionOfStrength.status': {
    from: ['remixed', 'PotionOfStrength_StaApply'],
    edits: [['ktn', 'kkt']],
    reason: '对照英文订正并统一术语',
  },
  'PotionOfToxicGas.name': {
    from: ['remixed', 'PotionOfToxicGas_Name'],
    edits: [['Toksid', 'Toksik']],
    reason: '对照英文订正并统一术语',
  },
  'PotionOfToxicGas.desc': { own: '自译，未经母语者审校' },
} satisfies TranslationSources<typeof en>;
