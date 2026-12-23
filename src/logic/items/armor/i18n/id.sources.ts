// 每条印尼语出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

export default {
  'Armor.equipCursed': { own: '自译，未经母语者审校' },
  'Armor.identify': { own: '自译，未经母语者审校' },
  'Armor.broken': { own: '自译，未经母语者审校' },
  'Armor.incompatible': {
    from: ['shattered', 'items.armor.armor.incompatible'],
    edits: [
      [
        'tipe sihir yang berbeda telah menghapus glyph di armor',
        'jenis sihir yang berbeda telah menghapus glyph pada zirah',
      ],
    ],
    reason: '对照英文订正并统一术语',
  },
  'Armor.enchanted': { own: '自译，未经母语者审校' },
  'Armor.absorb': { own: '自译，未经母语者审校' },
  'Armor.encumberedWorn': {
    from: ['remixed', 'Armor_Info2'],
    edits: [
      [
        'kekuatan yang tidak memadai kecepatan gerak Anda dan keterampilan pertahanan',
        'Kekuatanmu kurang, kecepatan gerak dan kemampuan pertahananmu',
      ],
    ],
    reason: '对照英文订正并统一术语',
  },
  'Armor.encumberedUnworn': {
    from: ['remixed', 'Armor_Info3'],
    edits: [
      [
        'kekuatan yang tidak memadai untuk memakai zirah ini kecepatan gerak Anda dan keterampilan pertahanan berkurang.',
        'Kekuatanmu kurang, memakai zirah ini akan mengurangi kecepatan gerak dan kemampuan pertahananmu.',
      ],
    ],
    reason: '对照英文订正并统一术语',
  },
  'Armor.typical': {
    from: ['remixed', 'Armor_Info4'],
    edits: [
      [
        '%1$s umum menyediakan pengurangan serangan musuh yang didapat sampai dengan %2$d poin per serangan dan membutuhkan %3$d poin kekuatan.',
        '{name} pada umumnya menyerap kerusakan hingga {absorb} poin per serangan dan membutuhkan {str} poin Kekuatan.',
      ],
    ],
    reason: '对照英文订正并统一术语',
  },
  'Armor.tooHeavy': {
    from: ['shattered', 'items.armor.armor.probably_too_heavy'],
    edits: [['Mungkin armor ini', 'Zirah ini mungkin']],
    reason: '对照英文订正并统一术语',
  },
  'Armor.wearing': {
    from: ['remixed', 'Armor_Info7a'],
    edits: [['Anda sedang memakai %1$s%2$s.', 'Kamu sedang memakai {name}.']],
    reason: '对照英文订正并统一术语',
  },
  'Armor.wearingCursed': {
    from: ['shattered', 'items.armor.armor.cursed_worn'],
    edits: [
      [
        'Karena armor ini terkutuk, kamu tidak kuat untuk',
        'Kamu sedang memakai {name}, dan karena terkutuk, kamu tidak berdaya',
      ],
    ],
    reason: '对照英文订正并统一术语',
  },
  'Armor.lurking': {
    from: ['remixed', 'Armor_Info8'],
    edits: [
      [
        'Anda dapat merasakan sihir jahat meliputi %s ini.',
        'Kamu bisa merasakan sihir jahat bersembunyi di dalam {name}.',
      ],
    ],
    reason: '对照英文订正并统一术语',
  },
  'ClassArmor.lowHealth': {
    from: ['remixed', 'ClassArmor_LowHealt'],
    edits: [['Nyawa Anda', 'HP-mu']],
    reason: '对照英文订正并统一术语',
  },
  'ClassArmor.notEquipped': {
    from: ['shattered', 'items.armor.classarmor.not_equipped'],
    edits: [
      [
        'armor ini untuk dapat memakai kekuatan spesialnya!',
        'zirah ini untuk menggunakan kekuatan khususnya!',
      ],
    ],
    reason: '对照英文订正并统一术语',
  },
  'ClassArmor.info': {
    from: ['remixed', 'ClassArmor_Desc'],
    edits: [['terlihat hebat!', 'kelihatan keren!']],
    reason: '对照英文订正并统一术语',
  },
  'ClothArmor.name': { own: '自译，未经母语者审校' },
  'ClothArmor.info': {
    from: ['shattered', 'items.armor.clotharmor.desc'],
    edits: [
      ['Armor ringan ini memberi proteksi biasa.', 'Zirah ringan ini memberi perlindungan dasar.'],
    ],
    reason: '对照英文订正并统一术语',
  },
  'HuntressArmor.noEnemies': {
    from: ['shattered', 'items.armor.huntressarmor.no_enemies'],
    edits: [['dalam jarak pandang.', 'yang terlihat']],
    reason: '对照英文订正并统一术语',
  },
  'HuntressArmor.notHuntress': {
    from: ['remixed', 'HuntressArmor_NotHuntress'],
    edits: [['dapat menggunakan', 'bisa memakai']],
    reason: '对照英文订正并统一术语',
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
    reason: '对照英文订正并统一术语',
  },
  'LeatherArmor.name': {
    from: ['shattered', 'items.armor.leatherarmor.name'],
    edits: [['armor', 'zirah']],
    reason: '对照英文订正并统一术语',
  },
  'LeatherArmor.info': {
    from: ['shattered', 'items.armor.leatherarmor.desc'],
    edits: [
      [
        'Armor yang terbuat dari kulit monster. Tidak seringan armor kain tapi memberikan proteksi',
        'Zirah dari kulit monster yang disamak. Tidak seringan zirah kain, tetapi perlindungannya',
      ],
    ],
    reason: '对照英文订正并统一术语',
  },
  'MageArmor.notMage': {
    from: ['remixed', 'MageArmor_NotMage'],
    edits: [['dapat menggunakan', 'bisa memakai']],
    reason: '对照英文订正并统一术语',
  },
  'MageArmor.name': ['remixed', 'MageArmor_Name'],
  'MageArmor.info': {
    from: ['remixed', 'MageArmor_Desc'],
    edits: [
      [
        'Jika menggunakan jubah indah ini, seorang penyihir dapat mengeluarkan mantra dari dunia cair: semua musuh di pandangannya akan terbakar dan tidak dapat bergerak di waktu yang sama.',
        'Dengan memakai jubah indah ini, penyihir bisa merapal mantra bumi cair: semua musuh dalam bidang pandangnya akan terbakar sekaligus tidak bisa bergerak.',
      ],
    ],
    reason: '对照英文订正并统一术语',
  },
  'MailArmor.name': { own: '自译，未经母语者审校' },
  'MailArmor.info': { own: '自译，未经母语者审校' },
  'PlateArmor.name': { own: '自译，未经母语者审校' },
  'PlateArmor.info': {
    from: ['shattered', 'items.armor.platearmor.desc'],
    edits: [
      [
        'Piringan logam yang banyak sekali bergabung menjadi pakaian yang memberikan proteksi tak tertandingi untuk petualang yang cukup kuat untuk',
        'Lempengan logam yang sangat besar disatukan menjadi zirah yang memberi perlindungan tak tertandingi bagi petualang yang cukup kuat',
      ],
    ],
    reason: '对照英文订正并统一术语',
  },
  'RogueArmor.fov': {
    from: ['shattered', 'actors.hero.abilities.rogue.smokebomb.fov'],
    edits: [
      [
        'dapat melompat ke lokasi kosong pada jarak pandanganmu.',
        'bisa melompat ke tempat kosong dalam bidang pandangmu',
      ],
    ],
    reason: '对照英文订正并统一术语',
  },
  'RogueArmor.notRogue': {
    from: ['remixed', 'RogueArmor_NotRogue'],
    edits: [['dapat menggunakan', 'bisa memakai']],
    reason: '对照英文订正并统一术语',
  },
  'RogueArmor.name': {
    from: ['remixed', 'RogueArmor_Name'],
    edits: [['pakaian', 'busana']],
    reason: '对照英文订正并统一术语',
  },
  'RogueArmor.prompt': {
    from: ['shattered', 'actors.hero.abilities.rogue.smokebomb.prompt'],
    edits: [['lokasi untuk lompat', 'tempat tujuan lompatan']],
    reason: '对照英文订正并统一术语',
  },
  'RogueArmor.info': {
    from: ['remixed', 'RogueArmor_Desc'],
    edits: [
      [
        'Saat mengenakan pakaian gelap ini, seorang penjahat dapat melakukan sebuah trik, yang dinamakan "bom asap" (walaupun tidak ada peledak asli yang digunakan): dia dapat membutakan musuh yang dapat melihatnya dan pergi menghindari.',
        'Dengan memakai busana gelap ini, penjahat bisa melakukan trik yang disebut "bom asap" (walaupun tanpa bahan peledak sungguhan): ia membutakan musuh yang bisa melihatnya lalu melompat menyingkir.',
      ],
    ],
    reason: '对照英文订正并统一术语',
  },
  'ScaleArmor.name': {
    from: ['shattered', 'items.armor.scalearmor.name'],
    edits: [['armor', 'zirah']],
    reason: '对照英文订正并统一术语',
  },
  'ScaleArmor.info': {
    from: ['shattered', 'items.armor.scalearmor.desc'],
    edits: [
      [
        'dijahit di atas rompi kulit menghasilkan armor yang fleksibel, dan protektif.',
        'yang dijahit pada rompi kulit menghasilkan zirah yang lentur tetapi melindungi.',
      ],
    ],
    reason: '对照英文订正并统一术语',
  },
  'WarriorArmor.notWarrior': {
    from: ['remixed', 'WarriorArmor_NotWarrior'],
    edits: [['dapat menggunakan', 'bisa memakai']],
    reason: '对照英文订正并统一术语',
  },
  'WarriorArmor.name': {
    from: ['remixed', 'WarriorArmor_Name'],
    edits: [['zirah untuk', 'setelan zirah']],
    reason: '对照英文订正并统一术语',
  },
  'WarriorArmor.prompt': {
    from: ['shattered', 'actors.hero.abilities.warrior.heroicleap.prompt'],
    edits: [['untuk melompat', 'lompatan']],
    reason: '对照英文订正并统一术语',
  },
  'WarriorArmor.info': {
    from: ['remixed', 'WarriorArmor_Desc'],
    edits: [
      [
        'zirahnya kelihatan berat, zirah ini memperbolehkan pejuang untuk melakukan lompatan heroik ke lokasi yang ditargetkan, menghantam ke bawah untuk memusingkan musuh.',
        'tampak berat, zirah ini membuat pejuang bisa melakukan lompatan heroik ke tempat sasaran dan menghantam tanah untuk membuat semua musuh di sekitarnya terpana.',
      ],
    ],
    reason: '对照英文订正并统一术语',
  },
} satisfies TranslationSources<typeof en>;
