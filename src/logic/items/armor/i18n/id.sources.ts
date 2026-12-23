// 每条印尼语出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

export default {
  'Armor.equipCursed': {
    from: ['remixed', 'Armor_EquipCursed'],
    edits: [
      ['%s anda mengencangkan dirinya di sekeliling anda', '{item} milikmu mencengkeram tubuhmu'],
    ],
    reason: '来源句子不通顺、重复或漏了意思，用自己的译文',
  },
  'Armor.identify': {
    from: ['remixed', 'Weapon_Identify'],
    edits: [
      [
        'Sekarang Anda sudah cukup kenal %1$s Anda untuk mengenalinya. Ini adalah %2$s.',
        'kamu kini cukup mengenal {item} milikmu untuk mengidentifikasinya. Ternyata {result}.',
      ],
    ],
    reason: '来源句子不通顺、重复或漏了意思，用自己的译文',
  },
  'Armor.broken': { own: '自译，未经母语者审校' },
  'Armor.incompatible': {
    from: ['shattered', 'items.armor.armor.incompatible'],
    edits: [
      [
        'tipe sihir yang berbeda telah menghapus glyph di armor',
        'jenis sihir yang berbeda telah menghapus glyph pada zirah',
      ],
    ],
    reason: '护甲统一叫 zirah',
  },
  'Armor.enchanted': {
    from: ['remixed', 'MeleeWeapon_Info5'],
    edits: [['disihir', 'disihir.']],
    reason: '大小写、标点照英文',
  },
  'Armor.absorb': { own: '自译，未经母语者审校' },
  'Armor.encumberedWorn': {
    from: ['remixed', 'Armor_Info2'],
    edits: [
      [
        'kekuatan yang tidak memadai kecepatan gerak Anda dan keterampilan pertahanan',
        'Kekuatanmu kurang, kecepatan gerak dan kemampuan pertahananmu',
      ],
    ],
    reason: '称呼统一成 kamu、aku',
  },
  'Armor.encumberedUnworn': {
    from: ['remixed', 'Armor_Info3'],
    edits: [
      [
        'kekuatan yang tidak memadai untuk memakai zirah ini kecepatan gerak Anda dan keterampilan pertahanan berkurang.',
        'Kekuatanmu kurang, memakai zirah ini akan mengurangi kecepatan gerak dan kemampuan pertahananmu.',
      ],
    ],
    reason: '称呼统一成 kamu、aku',
  },
  'Armor.typical': {
    from: ['remixed', 'Armor_Info4'],
    edits: [
      [
        '%1$s umum menyediakan pengurangan serangan musuh yang didapat sampai dengan %2$d poin per serangan dan membutuhkan %3$d poin kekuatan.',
        '{name} pada umumnya menyerap kerusakan hingga {absorb} poin per serangan dan membutuhkan {str} poin Kekuatan.',
      ],
    ],
    reason: '来源套话改顺并用本项目占位符',
  },
  'Armor.tooHeavy': {
    from: ['shattered', 'items.armor.armor.probably_too_heavy'],
    edits: [['Mungkin armor ini', 'Zirah ini mungkin']],
    reason: '护甲统一叫 zirah',
  },
  'Armor.wearing': {
    from: ['remixed', 'Armor_Info7a'],
    edits: [['Anda sedang memakai %1$s%2$s.', 'Kamu sedang memakai {name}.']],
    reason: '称呼统一成 kamu、aku',
  },
  'Armor.wearingCursed': {
    from: ['shattered', 'items.armor.armor.cursed_worn'],
    edits: [
      [
        'Karena armor ini terkutuk, kamu tidak kuat untuk',
        'Kamu sedang memakai {name}, dan karena terkutuk, kamu tidak berdaya',
      ],
    ],
    reason: '护甲统一叫 zirah',
  },
  'Armor.lurking': {
    from: ['remixed', 'Armor_Info8'],
    edits: [
      [
        'Anda dapat merasakan sihir jahat meliputi %s ini.',
        'Kamu bisa merasakan sihir jahat bersembunyi di dalam {name}.',
      ],
    ],
    reason: '称呼统一成 kamu、aku',
  },
  'ClassArmor.lowHealth': {
    from: ['remixed', 'ClassArmor_LowHealt'],
    edits: [['Nyawa Anda', 'HP-mu']],
    reason: '称呼统一成 kamu、aku；生命值全书统一写 HP',
  },
  'ClassArmor.notEquipped': {
    from: ['remixed', 'ClassArmor_NotEquipped'],
    edits: [
      [
        'Anda harus memakai zirah ini untuk mengunakan kekuatan spesialnya!',
        'Kamu harus memakai zirah ini untuk menggunakan kekuatan khususnya!',
      ],
    ],
    reason: '称呼统一成 kamu、aku',
  },
  'ClassArmor.info': {
    from: ['remixed', 'ClassArmor_Desc'],
    edits: [['terlihat hebat!', 'kelihatan keren!']],
    reason: '短句改顺',
  },
  'ClothArmor.name': {
    from: ['remixed', 'ClothArmor_Name'],
    edits: [],
    reason: '英文只差大小写标点时取这一条，译文照抄',
  },
  'ClothArmor.info': {
    from: ['remixed', 'ClothArmor_Desc'],
    edits: [['memberikan pertahanan', 'memberi perlindungan']],
    reason: '短句改顺',
  },
  'HuntressArmor.noEnemies': {
    from: ['remixed', 'HuntressArmor_NoEnemies'],
    edits: [['di pandangan', 'yang terlihat']],
    reason: '短句改顺',
  },
  'HuntressArmor.notHuntress': {
    from: ['remixed', 'HuntressArmor_NotHuntress'],
    edits: [['dapat menggunakan', 'bisa memakai']],
    reason: '短句改顺',
  },
  'HuntressArmor.name': ['remixed', 'HuntressArmor_Name'],
  'HuntressArmor.info': {
    from: ['remixed', 'HuntressArmor_Desc'],
    edits: [
      [
        'itu dapat membuat kipas dari bilah spektral. Masing-masing bilah ini akan menargetkan satu musuh di bidang pandang pemburu, menimbulkan kerusakan tergantung pada senjata jarak dekat yang digunakannya saat ini.',
        'ini bisa menciptakan kipas bilah spektral. Setiap bilah mengincar satu musuh dalam bidang pandang pemburu, dengan kerusakan yang bergantung pada senjata jarak dekat yang sedang dipakainya.',
      ],
    ],
    reason: '护甲说明直译不通，按英文改写',
  },
  'LeatherArmor.name': {
    from: ['remixed', 'LeatherArmor_Name'],
    edits: [],
    reason: '英文只差大小写标点时取这一条，译文照抄',
  },
  'LeatherArmor.info': {
    from: ['shattered', 'items.armor.leatherarmor.desc'],
    edits: [
      [
        'Armor yang terbuat dari kulit monster. Tidak seringan armor kain tapi memberikan proteksi',
        'Zirah dari kulit monster yang disamak. Tidak seringan zirah kain, tetapi perlindungannya',
      ],
    ],
    reason: '护甲统一叫 zirah',
  },
  'MageArmor.notMage': {
    from: ['remixed', 'MageArmor_NotMage'],
    edits: [['dapat menggunakan', 'bisa memakai']],
    reason: '短句改顺',
  },
  'MageArmor.name': ['remixed', 'MageArmor_Name'],
  'MageArmor.info': {
    from: ['remixed', 'MageArmor_Desc'],
    edits: [
      [
        'Jika menggunakan jubah indah ini, seorang penyihir dapat mengeluarkan mantra dari dunia cair: semua musuh di pandangannya akan terbakar dan tidak dapat bergerak di waktu yang sama.',
        'Dengan memakai jubah indah ini, penyihir bisa merapal mantra tanah leleh: semua musuh dalam bidang pandangnya akan terbakar sekaligus tidak bisa bergerak.',
      ],
    ],
    reason: '护甲说明直译不通，按英文改写',
  },
  'MailArmor.name': {
    from: ['remixed', 'MailArmor_Name'],
    edits: [],
    reason: '英文只差大小写标点时取这一条，译文照抄',
  },
  'MailArmor.info': {
    from: ['remixed', 'MailArmor_Desc'],
    edits: [
      [
        'Sambungan logam-logam yang terkait sebagai zirah yang kuat dan fleksibel.',
        'Cincin-cincin logam yang saling terkait membentuk zirah yang tangguh tetapi lentur.',
      ],
    ],
    reason: '来源句子不通顺、重复或漏了意思，用自己的译文',
  },
  'PlateArmor.name': {
    from: ['remixed', 'PlateArmor_Name'],
    edits: [['Lempeng zirah', 'zirah pelat']],
    reason: '来源条目是盔甲架装饰名，词序按护甲',
  },
  'PlateArmor.info': {
    from: ['remixed', 'PlateArmor_Desc'],
    edits: [
      [
        'Lempeng-lempeng logam yang besar digabungkan menjadi sebuah terusan yang memberikan pertahanan tak tertandingi untuk semua petualang yang cukup kuat menanggung',
        'Lempengan logam yang sangat besar disatukan menjadi zirah yang memberi perlindungan tak tertandingi bagi petualang yang cukup kuat menahan',
      ],
    ],
    reason: '护甲说明直译不通，按英文改写',
  },
  'RogueArmor.fov': {
    from: ['shattered', 'actors.hero.abilities.rogue.smokebomb.fov'],
    edits: [
      [
        'dapat melompat ke lokasi kosong pada jarak pandanganmu.',
        'bisa melompat ke tempat kosong dalam bidang pandangmu',
      ],
    ],
    reason: '护甲说明直译不通，按英文改写',
  },
  'RogueArmor.notRogue': {
    from: ['remixed', 'RogueArmor_NotRogue'],
    edits: [['penjahat yang dapat menggunakan', 'pengembara yang bisa memakai']],
    reason: '来源的 penjahat 指罪犯，职业名用现成的 pengembara',
  },
  'RogueArmor.name': {
    from: ['remixed', 'RogueArmor_Name'],
    edits: [['pakaian penjahat', 'busana pengembara']],
    reason: '来源的 penjahat 指罪犯，职业名用现成的 pengembara',
  },
  'RogueArmor.prompt': {
    from: ['remixed', 'RogueArmor_Prompt'],
    edits: [['untuk melompat', 'tujuan lompatan']],
    reason: '护甲说明直译不通，按英文改写',
  },
  'RogueArmor.info': {
    from: ['remixed', 'RogueArmor_Desc'],
    edits: [
      [
        'Saat mengenakan pakaian gelap ini, seorang penjahat dapat melakukan sebuah trik, yang dinamakan "bom asap" (walaupun tidak ada peledak asli yang digunakan): dia dapat membutakan musuh yang dapat melihatnya dan pergi menghindari.',
        'Dengan memakai busana gelap ini, pengembara bisa melakukan trik yang disebut "bom asap" (walaupun tanpa bahan peledak sungguhan): ia membutakan musuh yang bisa melihatnya lalu melompat menyingkir.',
      ],
    ],
    reason: '来源的 penjahat 指罪犯，职业名用现成的 pengembara',
  },
  'ScaleArmor.name': {
    from: ['remixed', 'ScaleArmor_Name'],
    edits: [],
    reason: '英文只差大小写标点时取这一条，译文照抄',
  },
  'ScaleArmor.info': {
    from: ['shattered', 'items.armor.scalearmor.desc'],
    edits: [
      [
        'dijahit di atas rompi kulit menghasilkan armor yang fleksibel, dan protektif.',
        'yang dijahit pada rompi kulit menghasilkan zirah yang lentur tetapi melindungi.',
      ],
    ],
    reason: '护甲统一叫 zirah',
  },
  'WarriorArmor.notWarrior': {
    from: ['remixed', 'WarriorArmor_NotWarrior'],
    edits: [['dapat menggunakan', 'bisa memakai']],
    reason: '短句改顺',
  },
  'WarriorArmor.name': {
    from: ['remixed', 'WarriorArmor_Name'],
    edits: [['zirah untuk', 'setelan zirah']],
    reason: '道具名按 holder、suit 改顺',
  },
  'WarriorArmor.prompt': {
    from: ['shattered', 'actors.hero.abilities.warrior.heroicleap.prompt'],
    edits: [['untuk melompat', 'lompatan']],
    reason: '护甲说明直译不通，按英文改写',
  },
  'WarriorArmor.info': {
    from: ['remixed', 'WarriorArmor_Desc'],
    edits: [
      [
        'zirahnya kelihatan berat, zirah ini memperbolehkan pejuang untuk melakukan lompatan heroik ke lokasi yang ditargetkan, menghantam ke bawah untuk memusingkan musuh.',
        'tampak berat, zirah ini membuat pejuang bisa melakukan lompatan heroik ke tempat sasaran dan menghantam tanah sehingga semua musuh di sekitarnya lumpuh sesaat.',
      ],
    ],
    reason: '护甲说明直译不通，按英文改写',
  },
} satisfies TranslationSources<typeof en>;
