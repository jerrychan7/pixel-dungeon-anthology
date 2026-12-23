// 每条马来语出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

export default {
  'Armor.equipCursed': {
    from: ['remixed', 'Armor_EquipCursed'],
    edits: [
      [
        '%s anda menjerut anda dengan kesakitan',
        '{item} anda mencengkam tubuh anda dengan menyakitkan',
      ],
    ],
    reason: 'menjerut anda dengan kesakitan 语序不通',
  },
  'Armor.identify': {
    from: ['remixed', 'Armor_Identify'],
    edits: [
      [
        'biasa dengan %1$s anda untuk mengecamnya. Ia adalah %2$s.',
        'cukup biasa dengan {item} anda untuk mengenal pastinya. Ternyata ia {result}.',
      ],
    ],
    reason: 'mengecam 在马来语里常指谴责，鉴定统一叫 kenal pasti',
  },
  'Armor.broken': { own: '自译，未经母语者审校' },
  'Armor.incompatible': {
    from: ['remixed', 'Armor_Incompatible'],
    edits: [['perisai', 'zirah']],
    reason: '护甲叫 zirah，perisai 是盾',
  },
  'Armor.enchanted': {
    from: ['remixed', 'MeleeWeapon_Info5'],
    edits: [['disihirkan.', 'disihir.']],
    reason: 'disihirkan 改为 disihir',
  },
  'Armor.absorb': {
    from: ['remixed', 'Armor_Info1'],
    edits: [
      [
        '%1$s ini menawarkan penyerapan kecederaan sehingga "%2$d" mata per',
        'Zirah ini, {name}, menyerap kecederaan sehingga {absorb} mata bagi setiap',
      ],
    ],
    reason: '来源句子有病句、错译或漏了意思，用自己的译文',
  },
  'Armor.encumberedWorn': {
    from: ['remixed', 'Armor_Info2'],
    edits: [
      [
        'kerana kekuatan anda tidak mencukupi, kelajuan pergerakan dan kemahiran pertahanan anda telah',
        'sebab Kekuatan anda tidak mencukupi, kelajuan pergerakan dan kemahiran pertahanan anda',
      ],
    ],
    reason: '来源漏了大写和 mata，句式和另一条统一',
  },
  'Armor.encumberedUnworn': {
    from: ['remixed', 'Armor_Info3'],
    edits: [
      [
        'kerana kekuatan anda tidak mencukupi untuk memakai perisai ini, kelajuan pergerakan dan kemahiran pertahanan anda telah berkurangan.',
        'sebab Kekuatan anda tidak mencukupi, memakai zirah ini akan mengurangkan kelajuan pergerakan dan kemahiran pertahanan anda.',
      ],
    ],
    reason: '护甲叫 zirah，perisai 是盾',
  },
  'Armor.typical': {
    from: ['remixed', 'Armor_Info4'],
    edits: [
      [
        '%1$s biasanya menawarkan penyerapan kecederaan sehingga %2$d mata per serangan dan memerlukan %3$d mata kekuatan.',
        'Biasanya {name} menyerap kecederaan sehingga {absorb} mata bagi setiap serangan dan memerlukan {str} mata Kekuatan.',
      ],
    ],
    reason: '名字是小写开头，不放在句首',
  },
  'Armor.tooHeavy': {
    from: ['remixed', 'Armor_Info5'],
    edits: [
      [
        'Berkemungkinan perisai ini terlalu berat untuk anda pakai.',
        'Zirah ini mungkin terlalu berat untuk anda.',
      ],
    ],
    reason: '护甲叫 zirah，perisai 是盾',
  },
  'Armor.wearing': {
    from: ['remixed', 'Armor_Info7a'],
    edits: [['telah memakai %1$s%2$s.', 'sedang memakai {name}.']],
    reason: '来源用两段拼接的写法，本项目是整句',
  },
  'Armor.wearingCursed': {
    from: ['remixed', 'Armor_Info7b'],
    edits: [
      [
        ', dan kerana ia telah disumpah, anda tidak berupaya menanggalkannya',
        'Anda sedang memakai {name}, dan kerana ia disumpah, anda tidak berupaya menanggalkannya.',
      ],
    ],
    reason: '来源用两段拼接的写法，本项目是整句',
  },
  'Armor.lurking': {
    from: ['remixed', 'Armor_Info8'],
    edits: [
      [
        'rasai kuasa ajaib berunsur kejahatan berlingkar-lingkar di dalam %s.',
        'rasakan sihir jahat bersembunyi di dalam {name}.',
      ],
    ],
    reason: '来源的长说法改成和戒指一致的简短句',
  },
  'ClassArmor.lowHealth': ['remixed', 'ClassArmor_LowHealt'],
  'ClassArmor.notEquipped': {
    from: ['remixed', 'ClassArmor_NotEquipped'],
    edits: [['perisai', 'zirah']],
    reason: '护甲叫 zirah，perisai 是盾',
  },
  'ClassArmor.info': ['remixed', 'ClassArmor_Desc'],
  'ClothArmor.name': {
    from: ['remixed', 'ClothArmor_Name'],
    edits: [['perisai', 'zirah']],
    reason: '护甲叫 zirah，perisai 是盾',
  },
  'ClothArmor.info': {
    from: ['remixed', 'ClothArmor_Desc'],
    edits: [['Perisai', 'Zirah']],
    reason: '护甲叫 zirah，perisai 是盾',
  },
  'HuntressArmor.noEnemies': ['remixed', 'HuntressArmor_NoEnemies'],
  'HuntressArmor.notHuntress': {
    from: ['remixed', 'HuntressArmor_NotHuntress'],
    edits: [['perisai', 'zirah']],
    reason: '护甲叫 zirah，perisai 是盾',
  },
  'HuntressArmor.name': ['remixed', 'HuntressArmor_Name'],
  'HuntressArmor.info': {
    from: ['remixed', 'HuntressArmor_Desc'],
    edits: [
      [
        'dengan selubung tersebut dapat menghasilkan bilah spektrum. Setiap bilah ini akan mensasarkan satu musuh dalam medan pandangan pemburu, dapat mengenakan kecederaan berdasarkan senjatan tempur yang sedang digunakan.',
        'yang memakai selubung ini boleh menghasilkan kipas bilah spektrum. Setiap bilah menyasarkan seorang musuh dalam medan pandangan pemburu, dengan kecederaan bergantung pada senjata jarak dekat yang sedang digunakannya.',
      ],
    ],
    reason: '来源句子漏意思，按英文补齐',
  },
  'LeatherArmor.name': {
    from: ['remixed', 'LeatherArmor_Name'],
    edits: [['perisai', 'zirah']],
    reason: '护甲叫 zirah，perisai 是盾',
  },
  'LeatherArmor.info': {
    from: ['remixed', 'LeatherArmor_Desc'],
    edits: [
      [
        'Perisai yang diperbuat dari kulit raksaksa yang telah disamak. Tidaklah seringan perisai kain tetapi ia menawarkan',
        'Zirah yang diperbuat daripada kulit raksasa yang disamak. Tidaklah seringan zirah kain, tetapi memberikan',
      ],
    ],
    reason: 'raksasa 拼成了 raksaksa；护甲叫 zirah，perisai 是盾',
  },
  'MageArmor.notMage': {
    from: ['remixed', 'MageArmor_NotMage'],
    edits: [['perisai', 'zirah']],
    reason: '护甲叫 zirah，perisai 是盾',
  },
  'MageArmor.name': ['remixed', 'MageArmor_Name'],
  'MageArmor.info': {
    from: ['remixed', 'MageArmor_Desc'],
    edits: [
      [
        'Jika memakai jubah hebat ini, ahli sihir dapat menyihir mantera tanah lebur: semua musuh dalam pandangan si pemakai',
        'Dengan memakai jubah hebat ini, ahli sihir boleh membaca mantera tanah lebur: semua musuh dalam medan pandangannya',
      ],
    ],
    reason: 'tanah lebur 沿用来源，订正 menyihir 重复',
  },
  'MailArmor.name': {
    from: ['remixed', 'MailArmor_Name'],
    edits: [['perisai zirah', 'zirah rantai']],
    reason: '护甲叫 zirah，perisai 是盾',
  },
  'MailArmor.info': {
    from: ['remixed', 'MailArmor_Desc'],
    edits: [
      [
        'Rantaian logam yang bersambungan menjadikan perisai zirah ini kuat dan mudah dilentur.',
        'Gelung-gelung logam yang bersambungan menghasilkan sut zirah yang lasak tetapi lentur.',
      ],
    ],
    reason: '护甲叫 zirah，perisai 是盾',
  },
  'PlateArmor.name': {
    from: ['remixed', 'PlateArmor_Name'],
    edits: [['perisai', 'zirah']],
    reason: '护甲叫 zirah，perisai 是盾',
  },
  'PlateArmor.info': {
    from: ['remixed', 'PlateArmor_Desc'],
    edits: [
      [
        'Plat logam bersaiz besar digabungkan bersama-sama menjadi satu suit perlindungan terbaik tetapi pemakainya perlu kuat dan dapat tahan',
        'Kepingan logam yang sangat besar dicantumkan menjadi sut yang memberikan perlindungan tiada tandingan kepada sesiapa sahaja yang cukup kuat menanggung',
      ],
    ],
    reason: '来源句子有病句、错译或漏了意思，用自己的译文',
  },
  'RogueArmor.fov': {
    from: ['remixed', 'RogueArmor_Fov'],
    edits: [['lompat ke lokasi kosong dalam', 'melompat ke lokasi kosong dalam medan']],
    reason: '来源句子不通顺',
  },
  'RogueArmor.notRogue': {
    from: ['remixed', 'RogueArmor_NotRogue'],
    edits: [['gasar boleh guna perisai', 'pengembara boleh guna zirah']],
    reason: 'penyamun 是强盗，填进称呼会骂人，职业名用 pengembara',
  },
  'RogueArmor.name': {
    from: ['remixed', 'RogueArmor_Name'],
    edits: [['gasar', 'pengembara']],
    reason: 'penyamun 是强盗，填进称呼会骂人，职业名用 pengembara',
  },
  'RogueArmor.prompt': ['remixed', 'RogueArmor_Prompt'],
  'RogueArmor.info': {
    from: ['remixed', 'RogueArmor_Desc'],
    edits: [
      [
        'Jika memakai pakaian gelap ini, gasar boleh melakukan trik, iaitu "bom asap" (tiada letupan sebenar digunakan): dia menjadikan pihak musuh buta dan melompat ditepinya.',
        'Dengan memakai pakaian gelap ini, pengembara boleh melakukan helah yang dipanggil "bom asap" (walaupun tiada bahan letupan sebenar digunakan): dia membutakan musuh yang dapat melihatnya lalu melompat ke tepi.',
      ],
    ],
    reason: 'penyamun 是强盗，填进称呼会骂人，职业名用 pengembara',
  },
  'ScaleArmor.name': {
    from: ['remixed', 'ScaleArmor_Name'],
    edits: [['perisai', 'zirah']],
    reason: '护甲叫 zirah，perisai 是盾',
  },
  'ScaleArmor.info': {
    from: ['remixed', 'ScaleArmor_Desc'],
    edits: [
      [
        'dengan baju kulit menjadikan perisai yang mudah lentur serta memberi pelindungan',
        'pada baju kulit menjadikan zirah yang lentur serta memberi perlindungan',
      ],
    ],
    reason: '护甲叫 zirah，perisai 是盾',
  },
  'WarriorArmor.notWarrior': {
    from: ['remixed', 'WarriorArmor_NotWarrior'],
    edits: [['perisai', 'zirah']],
    reason: '护甲叫 zirah，perisai 是盾',
  },
  'WarriorArmor.name': {
    from: ['remixed', 'WarriorArmor_Name'],
    edits: [['perisai', 'zirah']],
    reason: '护甲叫 zirah，perisai 是盾',
  },
  'WarriorArmor.prompt': ['remixed', 'WarriorArmor_Prompt'],
  'WarriorArmor.info': {
    from: ['remixed', 'WarriorArmor_Desc'],
    edits: [
      [
        'perisai ini kelihatan berat, tetapi ia membolehkan satria melakukan lompatan adiwira ke arah lokasi sasaran yang dapat menjatuhkan pihak',
        'zirah ini kelihatan berat, ia membolehkan satria melakukan lompatan adiwira ke lokasi sasaran dan menghentam tanah untuk memegunkan semua',
      ],
    ],
    reason: '来源漏了“震住”（定身）',
  },
} satisfies TranslationSources<typeof en>;
