// 每条马来语出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

export default {
  'Potion.harmfulTitle': {
    from: ['remixed', 'Potion_Harmfull'],
    edits: [['merbahaya!', 'berbahaya!']],
    reason: 'berbahaya 拼成了 merbahaya',
  },
  'Potion.beneficialTitle': {
    from: ['remixed', 'Potion_Beneficial'],
    edits: [['bermanafaat', 'berfaedah']],
    reason: 'bermanafaat 拼错',
  },
  'Potion.yes': {
    from: ['remixed', 'MissileWeapon_Yes'],
    edits: [['Saya', 'saya']],
    reason: '句中 Saya 不大写，pendirian 是立场',
  },
  'Potion.no': {
    from: ['remixed', 'Chasm_No'],
    edits: [['Saya ubah pendirian saya', 'saya ubah fikiran']],
    reason: '句中 Saya 不大写，pendirian 是立场',
  },
  'Potion.sureDrink': {
    from: ['remixed', 'Potion_SureDrink'],
    edits: [
      [
        'minum posyen ini? Dalam kebanyakan situasi anda patut lempar posyen tersebut kepada pihak',
        'meminumnya? Selalunya posyen begini patut dilontarkan kepada',
      ],
    ],
    reason: '来源句子啰嗦，改顺',
  },
  'Potion.sureThrow': {
    from: ['remixed', 'Potion_SureThrow'],
    edits: [
      [
        'minum posyen ini? Dalam kebanyakan situasi anda patut minum posyen.',
        'melontarnya? Selalunya lebih wajar diminum.',
      ],
    ],
    reason: '来源把“投掷”说成“喝”',
  },
  'Potion.shatter': {
    from: ['remixed', 'Potion_Shatter'],
    edits: [
      ['%s berpercikan tetapi tiada apa-apa berlaku', '{color} terpercik tanpa memudaratkan'],
    ],
    reason: '来源句子不通顺',
  },
  'Potion.unknownName': {
    from: ['remixed', 'Potion_Name'],
    edits: [['Posyen %s', 'posyen {color}']],
    reason: '放进句中时小写，和 skrol 一致',
  },
  'Potion.unknownInfo': {
    from: ['remixed', 'Potion_Info'],
    edits: [
      [
        'mengandungi cecair %s yang masih berpusaran. Siapa tahu apa khasiatnya atau kelebihannya bila diminum atau dilempar?',
        'berisi cecair {color} yang berpusar. Siapa tahu apa jadinya jika diminum atau dilontar?',
      ],
    ],
    reason: '来源句子不通顺',
  },
  'Potion.colors.turquoise': ['remixed', 'Potion_Colors_0'],
  'Potion.colors.crimson': ['remixed', 'Potion_Colors_1'],
  'Potion.colors.azure': ['remixed', 'Potion_Colors_2'],
  'Potion.colors.jade': ['remixed', 'Potion_Colors_3'],
  'Potion.colors.golden': ['remixed', 'Potion_Colors_4'],
  'Potion.colors.magenta': ['remixed', 'Potion_Colors_5'],
  'Potion.colors.charcoal': ['remixed', 'Potion_Colors_6'],
  'Potion.colors.ivory': ['remixed', 'Potion_Colors_7'],
  'Potion.colors.amber': ['remixed', 'Potion_Colors_8'],
  'Potion.colors.bistre': ['remixed', 'Potion_Colors_9'],
  'Potion.colors.indigo': ['remixed', 'Potion_Colors_10'],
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
    reason: 'dioleh 拼错',
  },
  'PotionOfFrost.name': {
    from: ['remixed', 'PotionOfFrost_Name'],
    edits: [['Beribun', 'Pembekuan']],
    reason: 'Beribun 不是马来语',
  },
  'PotionOfFrost.desc': {
    from: ['remixed', 'PotionOfFrost_Info'],
    edits: [
      [
        'Bila terdedah dengan udara, bahan kimia ini akan tersejat dan membentuk awan membeku, menyebabkan mana-mana makhluk yang bersentuh dengannya akan beku serta-merta, tidak dapat bergerak langsung.',
        'Apabila terdedah kepada udara, bahan kimia ini akan tersejat menjadi awan beku, menyebabkan mana-mana makhluk yang menyentuhnya membeku di tempat, tidak dapat bertindak dan bergerak.',
      ],
    ],
    reason: '来源句子啰嗦，改顺',
  },
  'PotionOfHealing.name': ['remixed', 'PotionOfHealing_Name'],
  'PotionOfHealing.desc': {
    from: ['remixed', 'PotionOfHealing_Info'],
    edits: [
      [
        'Air maulhayat yang penuhkan kembali tenaga hayat anda dan juga menawarkan racun.',
        'Eliksir yang memulihkan hayat anda sepenuhnya serta-merta dan mengubati keracunan.',
      ],
    ],
    reason: '来源句子有病句、错译或漏了意思，用自己的译文',
  },
  'PotionOfHealing.apply': {
    from: ['remixed', 'PotionOfHealing_Apply'],
    edits: [['menjadi sembuh', 'sembuh']],
    reason: '来源句子有病句、错译或漏了意思，用自己的译文',
  },
  'PotionOfInvisibility.name': {
    from: ['remixed', 'PotionOfInvisibility_Name'],
    edits: [['Kelutsinaran', 'Halimunan']],
    reason: 'Kelutsinaran 和状态名 Halimunan 不一致',
  },
  'PotionOfInvisibility.desc': {
    from: ['remixed', 'PotionOfInvisibility_Info'],
    edits: [
      [
        'Jika meminum posyen ini akan menjadikan anda lutsinar buat sementara. Pada keadaan ini, pihak musuh tidak dapat melihat anda. Menyerang mereka, juga menggunakan tongkat sakti atau skrol, akan batalkan kesan ini.',
        'Meminum posyen ini menjadikan anda halimunan buat sementara. Semasa halimunan, musuh tidak dapat melihat anda. Menyerang musuh, atau menggunakan tongkat sakti atau skrol di depan mata musuh, akan menghilangkan kesannya.',
      ],
    ],
    reason: '和状态名 Halimunan 统一',
  },
  'PotionOfInvisibility.apply': {
    from: ['remixed', 'FrozenCarpaccio_Info1'],
    edits: [['dapati', 'melihat']],
    reason: '和状态名 Halimunan 统一',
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
    reason: 'jerangkap samar 是暗坑，不是机关',
  },
  'PotionOfLevitation.apply': {
    from: ['remixed', 'PotionOfLevitation_Apply'],
    edits: [['terapung-apung di', 'terapung ke']],
    reason: 'terapung-apung 是漂在水上',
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
    reason: '来源说会爆炸，英文只是燃起',
  },
  'PotionOfMight.name': {
    from: ['remixed', 'PotionOfMight_Name'],
    edits: [['Kekuatan', 'Keperkasaan']],
    reason: '和力量药水重名',
  },
  'PotionOfMight.apply': {
    from: ['remixed', 'PotionOfMight_Apply'],
    edits: [['diperoleh ini meluru masuk ke dalam jasad', 'menyelinap ke seluruh tubuh']],
    reason: 'diperoleh ini meluru 语法不通',
  },
  'PotionOfMight.desc': {
    from: ['remixed', 'PotionOfMight_Info'],
    edits: [
      [
        'kuat ini akan melalui urat dan otot anda, dapat meningkatkan kekuatan anda secara kekal sebanyak satu mata dan tenaga hayat naik sebanyak lima mata.',
        'hebat ini mengalir ke dalam otot anda, menambah Kekuatan sebanyak satu mata dan hayat sebanyak lima mata secara kekal.',
      ],
    ],
    reason: 'urat、meluru 的写法改顺',
  },
  'PotionOfMight.status': {
    from: ['remixed', 'PotionOfMight_StaApply'],
    edits: [['ktn, +5 th', 'kekuatan, +5 hayat']],
    reason: '缩写 ktn 玩家看不懂',
  },
  'PotionOfMindVision.name': ['remixed', 'PotionOfMindVision_Name'],
  'PotionOfMindVision.desc': {
    from: ['remixed', 'PotionOfMindVision_Info'],
    edits: [
      [
        'minum posyen ini, minda anda akan disetalakan dengan ciri-ciri psikik makhluk yang berada jauh, membolehkan anda kesan kewujudan biologi merentasi dinding. Dan juga posyen ini membolehkan anda lihat disebalik dinding dan pintu.',
        'meminumnya, fikiran anda selaras dengan isyarat batin makhluk yang jauh, membolehkan anda mengesan kehadiran hidupan di sebalik dinding. Posyen ini juga membolehkan anda melihat menembusi dinding dan pintu berhampiran.',
      ],
    ],
    reason: '介词 di 应分写',
  },
  'PotionOfMindVision.others': {
    from: ['remixed', 'PotionOfMindVision_Apply1'],
    edits: [['Anda dapat merasai', 'Entah bagaimana anda dapat merasakan']],
    reason: '漏了“不知怎的”',
  },
  'PotionOfMindVision.alone': {
    from: ['remixed', 'PotionOfMindVision_Apply2'],
    edits: [
      [
        'Anda dapat mengetahui anda tidak berseorangan di dalam aras ini!',
        'Entah bagaimana anda tahu bahawa buat masa ini anda keseorangan di aras ini.',
      ],
    ],
    reason: '意思译反：独自一人被说成并不孤单',
  },
  'PotionOfParalyticGas.name': ['remixed', 'PotionOfParalyticGas_Name'],
  'PotionOfParalyticGas.desc': {
    from: ['remixed', 'PotionOfParalyticGas_Info'],
    edits: [
      [
        'Ketika terdedah dengan udara terbuka, cecair dalam kelalang ini akan tersejat menjadi jerubu kuning yang mengebaskan. Sesiapa sahaja yang menghidu awan ini akan menjadi lumpuh serta-merta, tidak berupaya bergerak dalam tempoh tertentu selepas awan menghilang. Item ini boleh dilempar ke arah pihak musuh yang jauh.',
        'Apabila terdedah kepada udara, cecair dalam kelalang ini akan tersejat menjadi jerebu kuning yang mengebaskan. Sesiapa yang menghidunya akan lumpuh serta-merta dan kekal tidak dapat bergerak seketika selepas awan itu hilang. Item ini boleh dilontar ke arah musuh yang jauh supaya mereka terkena gasnya.',
      ],
    ],
    reason: '来源句子啰嗦，改顺',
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
    reason: 'berbahaya 拼成了 merbahaya',
  },
  'PotionOfPurity.freshness': ['remixed', 'PotionOfPurity_Freshness'],
  'PotionOfPurity.noSmell': {
    from: ['remixed', 'PotionOfPurity_NoSmell'],
    edits: [['telah kehilangan keupayaan mengesan apa jua', 'tidak lagi dapat menghidu sebarang']],
    reason: 'keupayaan mengesan 改顺',
  },
  'PotionOfStrength.name': ['remixed', 'PotionOfStrength_Name'],
  'PotionOfStrength.desc': {
    from: ['remixed', 'PotionOfStrength_Info'],
    edits: [
      [
        'kuat ini akan meluru masuk ke dalam otot anda, dapat meningkatkan kekuatan anda secara kekal sebanyak satu mata.',
        'hebat ini mengalir ke dalam otot anda, menambah Kekuatan sebanyak satu mata secara kekal.',
      ],
    ],
    reason: 'urat、meluru 的写法改顺',
  },
  'PotionOfStrength.apply': {
    from: ['remixed', 'PotionOfMight_Apply'],
    edits: [['diperoleh ini meluru masuk ke dalam jasad', 'menyelinap ke seluruh tubuh']],
    reason: 'diperoleh ini meluru 语法不通',
  },
  'PotionOfStrength.status': {
    from: ['remixed', 'PotionOfStrength_StaApply'],
    edits: [['ktn', 'kekuatan']],
    reason: '缩写 ktn 玩家看不懂',
  },
  'PotionOfToxicGas.name': {
    from: ['remixed', 'PotionOfToxicGas_Name'],
    edits: [['Toksid', 'Toksik']],
    reason: '有毒应写 toksik，toksid 指毒素',
  },
  'PotionOfToxicGas.desc': {
    from: ['remixed', 'PotionOfToxicGas_Info'],
    edits: [
      [
        'Jika dibuka atau terpecah gas bertekanan tinggi ini akan menyebabkan kandungan di dalamnya meletup dan membentuk awan merbahaya daripada gas hijau bertoksid. Anda boleh lempar ke arah pihak musuh selain dari membukanya.',
        'Membuka atau memecahkan kaca bertekanan ini akan menyebabkan isinya meletup menjadi awan gas hijau toksik yang membawa maut. Anda mungkin memilih untuk melontar posyen ini ke arah musuh yang jauh daripada membukanya dengan tangan.',
      ],
    ],
    reason: '来源句子有病句、错译或漏了意思，用自己的译文',
  },
} satisfies TranslationSources<typeof en>;
