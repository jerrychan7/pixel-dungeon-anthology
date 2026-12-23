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
    reason: '对照英文订正并统一术语',
  },
  'Armor.identify': {
    from: ['remixed', 'Armor_Identify'],
    edits: [
      [
        'biasa dengan %1$s anda untuk mengecamnya. Ia adalah %2$s.',
        'cukup biasa dengan {item} anda untuk mengenal pastinya. Ternyata ia {result}.',
      ],
    ],
    reason: '对照英文订正并统一术语',
  },
  'Armor.broken': { own: '自译，未经母语者审校' },
  'Armor.incompatible': {
    from: ['remixed', 'Armor_Incompatible'],
    edits: [['perisai', 'zirah']],
    reason: '对照英文订正并统一术语',
  },
  'Armor.enchanted': {
    from: ['remixed', 'MeleeWeapon_Info5'],
    edits: [['disihirkan.', 'disihir.']],
    reason: '对照英文订正并统一术语',
  },
  'Armor.absorb': {
    from: ['remixed', 'Armor_Info1'],
    edits: [
      [
        '%1$s ini menawarkan penyerapan kecederaan sehingga "%2$d" mata per',
        '{name} ini menyerap kecederaan sehingga {absorb} mata bagi setiap',
      ],
    ],
    reason: '对照英文订正并统一术语',
  },
  'Armor.encumberedWorn': {
    from: ['remixed', 'Armor_Info2'],
    edits: [
      [
        'kerana kekuatan anda tidak mencukupi, kelajuan pergerakan dan kemahiran pertahanan anda telah',
        'sebab Kekuatan anda tidak mencukupi, kelajuan pergerakan dan kemahiran pertahanan anda',
      ],
    ],
    reason: '对照英文订正并统一术语',
  },
  'Armor.encumberedUnworn': {
    from: ['remixed', 'Armor_Info3'],
    edits: [
      [
        'kerana kekuatan anda tidak mencukupi untuk memakai perisai ini, kelajuan pergerakan dan kemahiran pertahanan anda telah berkurangan.',
        'sebab Kekuatan anda tidak mencukupi, memakai zirah ini akan mengurangkan kelajuan pergerakan dan kemahiran pertahanan anda.',
      ],
    ],
    reason: '对照英文订正并统一术语',
  },
  'Armor.typical': {
    from: ['remixed', 'Armor_Info4'],
    edits: [
      [
        '%1$s biasanya menawarkan penyerapan kecederaan sehingga %2$d mata per serangan dan memerlukan %3$d mata kekuatan.',
        '{name} biasanya menyerap kecederaan sehingga {absorb} mata bagi setiap serangan dan memerlukan {str} mata Kekuatan.',
      ],
    ],
    reason: '对照英文订正并统一术语',
  },
  'Armor.tooHeavy': {
    from: ['remixed', 'Armor_Info5'],
    edits: [
      [
        'Berkemungkinan perisai ini terlalu berat untuk anda pakai.',
        'Zirah ini mungkin terlalu berat untuk anda.',
      ],
    ],
    reason: '对照英文订正并统一术语',
  },
  'Armor.wearing': {
    from: ['remixed', 'Armor_Info7a'],
    edits: [['telah memakai %1$s%2$s.', 'sedang memakai {name}.']],
    reason: '对照英文订正并统一术语',
  },
  'Armor.wearingCursed': {
    from: ['remixed', 'Armor_Info7b'],
    edits: [
      [
        ', dan kerana ia telah disumpah, anda tidak berupaya menanggalkannya',
        'Anda sedang memakai {name}, dan kerana ia disumpah, anda tidak berupaya menanggalkannya.',
      ],
    ],
    reason: '对照英文订正并统一术语',
  },
  'Armor.lurking': {
    from: ['remixed', 'Armor_Info8'],
    edits: [
      [
        'rasai kuasa ajaib berunsur kejahatan berlingkar-lingkar di dalam %s.',
        'rasakan sihir jahat bersembunyi di dalam {name}.',
      ],
    ],
    reason: '对照英文订正并统一术语',
  },
  'ClassArmor.lowHealth': ['remixed', 'ClassArmor_LowHealt'],
  'ClassArmor.notEquipped': {
    from: ['remixed', 'ClassArmor_NotEquipped'],
    edits: [['perisai', 'zirah']],
    reason: '对照英文订正并统一术语',
  },
  'ClassArmor.info': {
    from: ['remixed', 'ClassArmor_Desc'],
    edits: [['itu', 'ini']],
    reason: '对照英文订正并统一术语',
  },
  'ClothArmor.name': {
    from: ['remixed', 'ClothArmor_Name'],
    edits: [['perisai', 'zirah']],
    reason: '对照英文订正并统一术语',
  },
  'ClothArmor.info': {
    from: ['remixed', 'ClothArmor_Desc'],
    edits: [['Perisai', 'Zirah']],
    reason: '对照英文订正并统一术语',
  },
  'HuntressArmor.noEnemies': ['remixed', 'HuntressArmor_NoEnemies'],
  'HuntressArmor.notHuntress': {
    from: ['remixed', 'HuntressArmor_NotHuntress'],
    edits: [['perisai', 'zirah']],
    reason: '对照英文订正并统一术语',
  },
  'HuntressArmor.name': {
    from: ['remixed', 'HuntressArmor_Name'],
    edits: [['selubung', 'jubah selubung']],
    reason: '对照英文订正并统一术语',
  },
  'HuntressArmor.info': {
    from: ['remixed', 'HuntressArmor_Desc'],
    edits: [
      [
        'dengan selubung tersebut dapat menghasilkan bilah spektrum. Setiap bilah ini akan mensasarkan satu musuh dalam medan pandangan pemburu, dapat mengenakan kecederaan berdasarkan senjatan tempur yang sedang digunakan.',
        'yang memakai jubah selubung ini boleh menghasilkan kipas bilah spektrum. Setiap bilah menyasarkan seorang musuh dalam medan pandangan pemburu, dengan kecederaan bergantung pada senjata jarak dekat yang sedang digunakannya.',
      ],
    ],
    reason: '对照英文订正并统一术语',
  },
  'LeatherArmor.name': {
    from: ['remixed', 'LeatherArmor_Name'],
    edits: [['perisai', 'zirah']],
    reason: '对照英文订正并统一术语',
  },
  'LeatherArmor.info': {
    from: ['remixed', 'LeatherArmor_Desc'],
    edits: [
      [
        'Perisai yang diperbuat dari kulit raksaksa yang telah disamak. Tidaklah seringan perisai kain tetapi ia menawarkan',
        'Zirah yang diperbuat daripada kulit raksasa yang disamak. Tidaklah seringan zirah kain, tetapi memberikan',
      ],
    ],
    reason: '对照英文订正并统一术语',
  },
  'MageArmor.notMage': {
    from: ['remixed', 'MageArmor_NotMage'],
    edits: [['perisai', 'zirah']],
    reason: '对照英文订正并统一术语',
  },
  'MageArmor.name': ['remixed', 'MageArmor_Name'],
  'MageArmor.info': {
    from: ['remixed', 'MageArmor_Desc'],
    edits: [
      [
        'Jika memakai jubah hebat ini, ahli sihir dapat menyihir mantera tanah lebur: semua musuh dalam pandangan si pemakai',
        'Dengan memakai jubah hebat ini, ahli sihir boleh membaca mantera bumi lebur: semua musuh dalam medan pandangannya',
      ],
    ],
    reason: '对照英文订正并统一术语',
  },
  'MailArmor.name': { own: '自译，未经母语者审校' },
  'MailArmor.info': {
    from: ['remixed', 'MailArmor_Desc'],
    edits: [
      [
        'Rantaian logam yang bersambungan menjadikan perisai zirah ini kuat dan mudah dilentur.',
        'Gelung-gelung logam yang bersambungan menghasilkan sut zirah yang lasak tetapi lentur.',
      ],
    ],
    reason: '对照英文订正并统一术语',
  },
  'PlateArmor.name': {
    from: ['remixed', 'PlateArmor_Name'],
    edits: [['perisai', 'zirah']],
    reason: '对照英文订正并统一术语',
  },
  'PlateArmor.info': { own: '自译，未经母语者审校' },
  'RogueArmor.fov': {
    from: ['remixed', 'RogueArmor_Fov'],
    edits: [['lompat ke lokasi kosong dalam', 'melompat ke lokasi kosong dalam medan']],
    reason: '对照英文订正并统一术语',
  },
  'RogueArmor.notRogue': {
    from: ['remixed', 'RogueArmor_NotRogue'],
    edits: [['gasar boleh guna perisai', 'penyamun boleh guna zirah']],
    reason: '对照英文订正并统一术语',
  },
  'RogueArmor.name': {
    from: ['remixed', 'RogueArmor_Name'],
    edits: [['gasar', 'penyamun']],
    reason: '对照英文订正并统一术语',
  },
  'RogueArmor.prompt': ['remixed', 'RogueArmor_Prompt'],
  'RogueArmor.info': {
    from: ['remixed', 'RogueArmor_Desc'],
    edits: [
      [
        'Jika memakai pakaian gelap ini, gasar boleh melakukan trik, iaitu "bom asap" (tiada letupan sebenar digunakan): dia menjadikan pihak musuh buta dan melompat ditepinya.',
        'Dengan memakai pakaian gelap ini, penyamun boleh melakukan helah yang dipanggil "bom asap" (walaupun tiada bahan letupan sebenar digunakan): dia membutakan musuh yang dapat melihatnya lalu melompat ke tepi.',
      ],
    ],
    reason: '对照英文订正并统一术语',
  },
  'ScaleArmor.name': {
    from: ['remixed', 'ScaleArmor_Name'],
    edits: [['perisai', 'zirah']],
    reason: '对照英文订正并统一术语',
  },
  'ScaleArmor.info': {
    from: ['remixed', 'ScaleArmor_Desc'],
    edits: [
      [
        'dengan baju kulit menjadikan perisai yang mudah lentur serta memberi pelindungan',
        'pada baju kulit menjadikan zirah yang lentur serta memberi perlindungan',
      ],
    ],
    reason: '对照英文订正并统一术语',
  },
  'WarriorArmor.notWarrior': {
    from: ['remixed', 'WarriorArmor_NotWarrior'],
    edits: [['perisai', 'zirah']],
    reason: '对照英文订正并统一术语',
  },
  'WarriorArmor.name': {
    from: ['remixed', 'WarriorArmor_Name'],
    edits: [['perisai', 'zirah']],
    reason: '对照英文订正并统一术语',
  },
  'WarriorArmor.prompt': ['remixed', 'WarriorArmor_Prompt'],
  'WarriorArmor.info': {
    from: ['remixed', 'WarriorArmor_Desc'],
    edits: [
      [
        'perisai ini kelihatan berat, tetapi ia membolehkan satria melakukan lompatan adiwira ke arah lokasi sasaran yang dapat menjatuhkan pihak',
        'zirah ini kelihatan berat, ia membolehkan satria melakukan lompatan wira ke lokasi sasaran dan menghentam tanah untuk memegunkan semua',
      ],
    ],
    reason: '对照英文订正并统一术语',
  },
} satisfies TranslationSources<typeof en>;
