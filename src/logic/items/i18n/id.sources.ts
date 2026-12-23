// 每条印尼语出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

export default {
  'Item.packFull': {
    from: ['remixed', 'Item_PackFull'],
    edits: [['Tas Anda terlalu penuh untuk %s', 'Ranselmu terlalu penuh untuk {item}']],
    reason: '对照英文订正并统一术语',
  },
  'Item.throwPrompt': ['shattered', 'items.item.prompt'],
  'Item.broken': { own: '自译，未经母语者审校' },
  'Item.goingToBreak': { own: '自译，未经母语者审校' },
  'Amulet.name': {
    from: ['shattered', 'items.amulet.name'],
    edits: [['jimat yendor', 'Jimat Yendor']],
    reason: '对照英文订正并统一术语',
  },
  'Amulet.info': {
    from: ['remixed', 'Amulet_Info'],
    edits: [
      [
        'harta terkenal terkuat dengan asal muasal yang tidak diketahui. Dikatakan bahwa jimat ini dapat memenuhi semua permintaan jika kekuatan keinginan pemiliknya cukup kuat untuk "menarik"nya melakukan hal itu.',
        'artefak paling sakti yang pernah dikenal, asal-usulnya tidak diketahui. Konon jimat ini bisa mengabulkan keinginan apa pun jika tekad pemiliknya cukup kuat untuk "membujuknya".',
      ],
    ],
    reason: '对照英文订正并统一术语',
  },
  'Ankh.name': {
    from: ['shattered', 'items.ankh.name'],
    edits: [['ankh', 'Ankh']],
    reason: '对照英文订正并统一术语',
  },
  'Ankh.info': {
    from: ['remixed', 'Ankh_Info'],
    edits: [
      [
        'Simbol kuno tentang hidup abadi memberikan kehebatan untuk hidup kembali setelah mati. Saat pembangkitan semua item yang tidak dipakai',
        'Lambang keabadian kuno ini memberi kemampuan untuk hidup kembali setelah mati. Saat bangkit, semua barang yang tidak dipakai akan',
      ],
    ],
    reason: '对照英文订正并统一术语',
  },
  'ArmorKit.selectArmor': ['remixed', 'ArmorKit_SelectArmor'],
  'ArmorKit.upgraded': {
    from: ['remixed', 'ArmorKit_Upgraded'],
    edits: [
      [
        'Anda mengaplikasikan perlengkapan zirah untuk meningkatkan %s Anda',
        'kamu memakai perangkat zirah untuk meningkatkan {item} milikmu',
      ],
    ],
    reason: '对照英文订正并统一术语',
  },
  'ArmorKit.name': {
    from: ['remixed', 'ArmorKit_Name'],
    edits: [['Perlengkapan', 'perangkat']],
    reason: '对照英文订正并统一术语',
  },
  'ArmorKit.info': {
    from: ['remixed', 'ArmorKit_Info'],
    edits: [
      [
        'Menggunakan kit alat dan bahan kecil ini, siapa pun dapat mengubah baju besi apa pun menjadi "baju besi epik", yang akan menyimpan semua properti dari baju besi asli, tetapi juga akan memberikan pemakainya kemampuan khusus tergantung pada kelasnya. Tidak diperlukan keahlian menjahit, pengerjaan kulit, atau pandai besi.',
        'Dengan perangkat berisi alat dan bahan kecil ini, siapa pun bisa mengubah zirah apa saja menjadi "zirah epik", yang mempertahankan semua sifat zirah aslinya sekaligus memberi pemakainya kemampuan khusus sesuai kelasnya. Tidak perlu keahlian menjahit, mengolah kulit, atau menempa.',
      ],
    ],
    reason: '对照英文订正并统一术语',
  },
  'Bomb.name': ['shattered', 'items.bombs.bomb.name'],
  'Bomb.killed': { own: '自译，未经母语者审校' },
  'Bomb.info': { own: '自译，未经母语者审校' },
  'DewVial.autoDrink': {
    from: ['remixed', 'DewVial_AutoDrink'],
    edits: [['Tabung dew sudah kosong', 'Isi botol embun dihabiskan']],
    reason: '对照英文订正并统一术语',
  },
  'DewVial.collected': { own: '自译，未经母语者审校' },
  'DewVial.full': {
    from: ['remixed', 'DewVial_Full'],
    edits: [['tetesan air Anda', 'embunmu']],
    reason: '对照英文订正并统一术语',
  },
  'DewVial.empty': {
    from: ['remixed', 'DewVial_Empty'],
    edits: [['tetesan air Anda', 'embunmu']],
    reason: '对照英文订正并统一术语',
  },
  'DewVial.name': { own: '自译，未经母语者审校' },
  'DewVial.info': {
    from: ['remixed', 'DewVial_Info'],
    edits: [
      [
        'Anda dapat menyimpan tetesan air berlebih di dalam botol kecil ini untuk diminum nanti. JIka botol penuh, di saat masalah besar tetesan air akan digunakan otomatis.',
        'Kamu bisa menyimpan kelebihan embun di wadah mungil ini untuk diminum nanti. Jika botolnya penuh, embun itu akan otomatis diminum saat nyawamu terancam.',
      ],
    ],
    reason: '对照英文订正并统一术语',
  },
  'Dewdrop.name': {
    from: ['shattered', 'items.dewdrop.name'],
    edits: [['tetes', 'tetesan']],
    reason: '对照英文订正并统一术语',
  },
  'Dewdrop.info': { own: '自译，未经母语者审校' },
  'EquipableItem.unequipCursed': {
    from: ['remixed', 'EquipableItem_Unequip'],
    edits: [['Anda tidak dapat melepaskan %s', 'Kamu tidak bisa melepaskan {item} yang']],
    reason: '对照英文订正并统一术语',
  },
  'Gold.name': ['shattered', 'items.gold.name'],
  'Gold.collect': {
    from: ['remixed', 'Gold_Collect'],
    edits: [['dipakai', 'dibelanjakan']],
    reason: '对照英文订正并统一术语',
  },
  'Gold.pile': {
    from: ['remixed', 'Gold_Info'],
    edits: [['Sebuah tumpukan %d koin emas.', 'Setumpuk {amount} koin emas. {hint}']],
    reason: '对照英文订正并统一术语',
  },
  'Gold.one': {
    from: ['remixed', 'Gold_Info1'],
    edits: [['emas.', 'emas. {hint}']],
    reason: '对照英文订正并统一术语',
  },
  'Heap.mimic': {
    from: ['remixed', 'Heap_Mimic'],
    edits: [['adalah mimik!', 'mimik!']],
    reason: '对照英文订正并统一术语',
  },
  'Honeypot.name': ['shattered', 'items.honeypot.name'],
  'Honeypot.info': { own: '自译，未经母语者审校' },
  'KindOfWeapon.equipCursed': {
    from: ['remixed', 'KindOfWeapon_EquipCursed'],
    edits: [
      [
        'Anda meringis sebagai pegangan Anda tanpa sadar mengencangkan sekitar %s Anda',
        'kamu meringis saat genggamanmu tanpa sadar mengencang pada {item} milikmu',
      ],
    ],
    reason: '对照英文订正并统一术语',
  },
  'LloydsBeacon.preventing': {
    from: ['shattered', 'items.artifacts.lloydsbeacon.preventing'],
    edits: [
      [
        'yang kuat di tempat ini menahanmu untuk memakai suar lloyd!',
        'kuat di tempat ini mencegahmu memakai suar Lloyd!',
      ],
    ],
    reason: '对照英文订正并统一术语',
  },
  'LloydsBeacon.creatures': {
    from: ['shattered', 'items.artifacts.lloydsbeacon.creatures'],
    edits: [
      [
        'psikis dari musuh di seberang membuatmu tidak dapat menggunakan suar lloyd',
        'batin makhluk di sekitarmu membuatmu tidak bisa memakai suar Lloyd',
      ],
    ],
    reason: '对照英文订正并统一术语',
  },
  'LloydsBeacon.set': {
    from: ['shattered', 'items.artifacts.lloydsbeacon.return'],
    edits: [
      [
        'lloyd berhasil dipasang di lokasi saat ini, sekarang kamu dapat',
        'Lloyd berhasil dipasang di tempatmu sekarang; kini kamu bisa',
      ],
    ],
    reason: '对照英文订正并统一术语',
  },
  'LloydsBeacon.info': {
    from: ['remixed', 'LloidsBeacon_Info'],
    edits: [
      [
        'perangkat ajaib yang rumit, yang memungkinkan Anda kembali ke tempat yang pernah Anda',
        'alat sihir rumit yang memungkinkanmu kembali ke tempat yang pernah kamu',
      ],
    ],
    reason: '对照英文订正并统一术语',
  },
  'LloydsBeacon.setAt': {
    from: ['shattered', 'items.artifacts.lloydsbeacon.desc_set'],
    edits: [['level %d', 'lantai {depth}']],
    reason: '对照英文订正并统一术语',
  },
  'LloydsBeacon.name': {
    from: ['shattered', 'items.artifacts.lloydsbeacon.name'],
    edits: [['Suar lloyd', 'suar Lloyd']],
    reason: '对照英文订正并统一术语',
  },
  'TomeOfMastery.blinded': ['remixed', 'TomeOfMastery_Blinded'],
  'TomeOfMastery.mastery': {
    from: ['remixed', 'WndChooseWay_Message'],
    edits: [['Anda ingin ikuti?', 'akan kamu tempuh?']],
    reason: '对照英文订正并统一术语',
  },
  'TomeOfMastery.decideLater': ['shattered', 'windows.wndchooseability.cancel'],
  'TomeOfMastery.remastery': { own: '自译，未经母语者审校' },
  'TomeOfMastery.ok': { own: '自译，未经母语者审校' },
  'TomeOfMastery.maybeLater': { own: '自译，未经母语者审校' },
  'TomeOfMastery.remasteryName': { own: '自译，未经母语者审校' },
  'TomeOfMastery.name': {
    from: ['remixed', 'TomeOfMastery_Name'],
    edits: [['tentang Penguasaan', 'Penguasaan']],
    reason: '对照英文订正并统一术语',
  },
  'TomeOfMastery.info': {
    from: ['remixed', 'TomeOfMastery_Info'],
    edits: [
      [
        'kulit usang ini tidak terlalu tebal, tetapi entah bagaimana Anda merasa, bahwa Anda dapat mengumpulkan banyak hal darinya. Ingatlah bahwa membaca kali ini',
        'bersampul kulit usang ini tidak begitu tebal, tetapi entah mengapa kamu merasa bisa belajar banyak darinya. Ingat, membacanya',
      ],
    ],
    reason: '对照英文订正并统一术语',
  },
  'TomeOfMastery.chosen': {
    from: ['remixed', 'TomeOfMastery_Choose'],
    edits: [['menjadi %s !', '{way}!']],
    reason: '对照英文订正并统一术语',
  },
  'Torch.name': ['shattered', 'items.torch.name'],
  'Torch.info': { own: '自译，未经母语者审校' },
  'Weightstone.selectWeapon': {
    from: ['remixed', 'Weightstone_Select'],
    edits: [['yang akan', 'untuk']],
    reason: '对照英文订正并统一术语',
  },
  'Weightstone.fast': {
    from: ['remixed', 'Weightstone_Fast'],
    edits: [['%s mu membuatnya', '{item} milikmu agar']],
    reason: '对照英文订正并统一术语',
  },
  'Weightstone.accurate': {
    from: ['remixed', 'Weightstone_Accurate'],
    edits: [['%s mu membuatnya', '{item} milikmu agar']],
    reason: '对照英文订正并统一术语',
  },
  'Weightstone.choice': {
    from: ['remixed', 'Weightstone_WndChoice'],
    edits: [['Anda ingin menyeimbangkan %s Anda?', 'kamu ingin menyeimbangkan {item} milikmu?']],
    reason: '对照英文订正并统一术语',
  },
  'Weightstone.forSpeed': ['remixed', 'Weightstone_WndSpeed'],
  'Weightstone.forAccuracy': ['remixed', 'Weightstone_WndAccuracy'],
  'Weightstone.cancel': ['shattered', 'items.stones.stoneofaugmentation$wndaugment.cancel'],
  'Weightstone.name': {
    from: ['remixed', 'Weightstone_Name'],
    edits: [['pemberat', 'batu pemberat']],
    reason: '对照英文订正并统一术语',
  },
  'Weightstone.info': {
    from: ['remixed', 'Weightstone_Info'],
    edits: [
      [
        'pemberat, kamu dapat menyeimbangkan senjata jarak dekatmu untuk meningkatkan kecepatan atau akurasinya',
        'batu pemberat, kamu bisa menyeimbangkan senjata jarak dekatmu untuk menambah kecepatan atau akurasinya.',
      ],
    ],
    reason: '对照英文订正并统一术语',
  },
  'Trade.sale': { own: '自译，未经母语者审校' },
  'Trade.buy': { own: '自译，未经母语者审校' },
  'Trade.sell': { own: '自译，未经母语者审校' },
  'Trade.sellOne': { own: '自译，未经母语者审校' },
  'Trade.sellAll': { own: '自译，未经母语者审校' },
  'Trade.cancel': ['shattered', 'items.stones.stoneofaugmentation$wndaugment.cancel'],
  'Trade.sold': { own: '自译，未经母语者审校' },
  'Trade.bought': { own: '自译，未经母语者审校' },
  'Trade.selectItem': ['remixed', 'Shopkeeper_Sell'],
} satisfies TranslationSources<typeof en>;
