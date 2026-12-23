// 每条印尼语出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

export default {
  'Item.packFull': {
    from: ['remixed', 'Item_PackFull'],
    edits: [['Anda terlalu penuh untuk %s', 'punggungmu terlalu penuh untuk {item}']],
    reason: '称呼统一成 kamu、aku',
  },
  'Item.throwPrompt': ['shattered', 'items.item.prompt'],
  'Item.broken': { own: '自译，未经母语者审校' },
  'Item.goingToBreak': { own: '自译，未经母语者审校' },
  'Amulet.name': {
    from: ['remixed', 'Amulet_Name'],
    edits: [],
    reason: '英文只差大小写标点时取这一条，译文照抄',
  },
  'Amulet.info': {
    from: ['remixed', 'Amulet_Info'],
    edits: [
      [
        'harta terkenal terkuat dengan asal muasal yang tidak diketahui. Dikatakan bahwa jimat ini dapat memenuhi semua permintaan jika kekuatan keinginan pemiliknya cukup kuat untuk "menarik"nya melakukan hal itu.',
        'artefak paling sakti yang pernah dikenal, asal-usulnya tidak diketahui. Konon jimat ini bisa mengabulkan keinginan apa pun jika tekad pemiliknya cukup kuat untuk "membujuknya".',
      ],
    ],
    reason: '说明直译不通，按英文改写',
  },
  'Ankh.name': {
    from: ['remixed', 'Ankh_Name'],
    edits: [],
    reason: '英文只差大小写标点时取这一条，译文照抄',
  },
  'Ankh.info': {
    from: ['remixed', 'Ankh_Info'],
    edits: [
      [
        'Simbol kuno tentang hidup abadi memberikan kehebatan untuk hidup kembali setelah mati. Saat pembangkitan semua item yang tidak dipakai',
        'Lambang keabadian kuno ini memberi kemampuan untuk hidup kembali setelah mati. Saat bangkit, semua barang yang tidak dipakai akan',
      ],
    ],
    reason: '说明直译不通，按英文改写',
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
    reason: '称呼统一成 kamu、aku',
  },
  'ArmorKit.name': {
    from: ['remixed', 'ArmorKit_Name'],
    edits: [['Perlengkapan', 'perangkat']],
    reason: '说明直译不通，按英文改写',
  },
  'ArmorKit.info': {
    from: ['remixed', 'ArmorKit_Info'],
    edits: [
      [
        'Menggunakan kit alat dan bahan kecil ini, siapa pun dapat mengubah baju besi apa pun menjadi "baju besi epik", yang akan menyimpan semua properti dari baju besi asli, tetapi juga akan memberikan pemakainya kemampuan khusus tergantung pada kelasnya. Tidak diperlukan keahlian menjahit, pengerjaan kulit, atau pandai besi.',
        'Dengan perangkat berisi alat dan bahan kecil ini, siapa pun bisa mengubah zirah apa saja menjadi "zirah epik", yang mempertahankan semua sifat zirah aslinya sekaligus memberi pemakainya kemampuan khusus sesuai kelasnya. Tidak perlu keahlian menjahit, mengolah kulit, atau menempa.',
      ],
    ],
    reason: '护甲统一叫 zirah',
  },
  'Bomb.name': ['shattered', 'items.bombs.bomb.name'],
  'Bomb.killed': { own: '自译，未经母语者审校' },
  'Bomb.info': { own: '自译，未经母语者审校' },
  'DewVial.autoDrink': {
    from: ['remixed', 'DewVial_AutoDrink'],
    edits: [['Tabung dew sudah kosong', 'Isi botol embun dihabiskan']],
    reason: '说明直译不通，按英文改写',
  },
  'DewVial.collected': {
    from: ['remixed', 'DewVial_Collected'],
    edits: [
      [
        'Anda mengumpulkan setetes air ke boto tetesan air.',
        'Kamu menampung setetes embun ke dalam botol embun.',
      ],
    ],
    reason: '称呼统一成 kamu、aku',
  },
  'DewVial.full': {
    from: ['remixed', 'DewVial_Full'],
    edits: [['tetesan air Anda', 'embunmu']],
    reason: '称呼统一成 kamu、aku',
  },
  'DewVial.empty': {
    from: ['remixed', 'DewVial_Empty'],
    edits: [['tetesan air Anda', 'embunmu']],
    reason: '称呼统一成 kamu、aku',
  },
  'DewVial.name': {
    from: ['remixed', 'DewVial_Name'],
    edits: [['penyimpanan tetesan air', 'botol embun']],
    reason: '来源把 dew（露水）说成水滴',
  },
  'DewVial.info': {
    from: ['remixed', 'DewVial_Info'],
    edits: [
      [
        'Anda dapat menyimpan tetesan air berlebih di dalam botol kecil ini untuk diminum nanti. JIka botol penuh, di saat masalah besar tetesan air akan digunakan otomatis.',
        'Kamu bisa menyimpan kelebihan embun di wadah mungil ini untuk diminum nanti. Jika botolnya penuh, embun itu akan otomatis diminum saat nyawamu terancam.',
      ],
    ],
    reason: '称呼统一成 kamu、aku',
  },
  'Dewdrop.name': {
    from: ['shattered', 'items.dewdrop.name'],
    edits: [['tetes', 'tetesan']],
    reason: '来源把 dew（露水）说成水滴',
  },
  'Dewdrop.info': {
    from: ['remixed', 'Dewdrop_Info'],
    edits: [['Sebuah tetesan air yang sangat jernih.', 'Setetes embun sebening kristal.']],
    reason: '来源把 dew（露水）说成水滴',
  },
  'EquipableItem.unequipCursed': {
    from: ['remixed', 'EquipableItem_Unequip'],
    edits: [['Anda tidak dapat melepaskan %s', 'Kamu tidak bisa melepaskan {item} yang']],
    reason: '称呼统一成 kamu、aku',
  },
  'Gold.name': ['shattered', 'items.gold.name'],
  'Gold.collect': {
    from: ['remixed', 'Gold_Collect'],
    edits: [['dipakai', 'dibelanjakan']],
    reason: 'dipakai 改为“花掉”，补提示占位符',
  },
  'Gold.pile': {
    from: ['remixed', 'Gold_Info'],
    edits: [['Sebuah tumpukan %d koin emas.', 'Setumpuk {amount} koin emas. {hint}']],
    reason: 'dipakai 改为“花掉”，补提示占位符',
  },
  'Gold.one': {
    from: ['remixed', 'Gold_Info1'],
    edits: [['emas.', 'emas. {hint}']],
    reason: 'dipakai 改为“花掉”，补提示占位符',
  },
  'Heap.mimic': ['remixed', 'Heap_Mimic'],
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
    reason: '称呼统一成 kamu、aku',
  },
  'LloydsBeacon.preventing': {
    from: ['shattered', 'items.artifacts.lloydsbeacon.preventing'],
    edits: [
      [
        'yang kuat di tempat ini menahanmu untuk memakai suar lloyd!',
        'kuat di tempat ini mencegahmu memakai suar Lloyd!',
      ],
    ],
    reason: 'Lloyd 大写，psikis 一句改顺',
  },
  'LloydsBeacon.creatures': {
    from: ['shattered', 'items.artifacts.lloydsbeacon.creatures'],
    edits: [
      [
        'psikis dari musuh di seberang membuatmu tidak dapat menggunakan suar lloyd',
        'batin makhluk di sekitarmu membuatmu tidak bisa memakai suar Lloyd',
      ],
    ],
    reason: 'Lloyd 大写，psikis 一句改顺',
  },
  'LloydsBeacon.set': {
    from: ['shattered', 'items.artifacts.lloydsbeacon.return'],
    edits: [
      [
        'lloyd berhasil dipasang di lokasi saat ini, sekarang kamu dapat',
        'Lloyd berhasil dipasang di tempatmu sekarang; kini kamu bisa',
      ],
    ],
    reason: 'Lloyd 大写，psikis 一句改顺',
  },
  'LloydsBeacon.info': {
    from: ['remixed', 'LloidsBeacon_Info'],
    edits: [
      [
        'perangkat ajaib yang rumit, yang memungkinkan Anda kembali ke tempat yang pernah Anda',
        'alat sihir rumit yang memungkinkanmu kembali ke tempat yang pernah kamu',
      ],
    ],
    reason: '称呼统一成 kamu、aku',
  },
  'LloydsBeacon.setAt': {
    from: ['shattered', 'items.artifacts.lloydsbeacon.desc_set'],
    edits: [['level %d', 'lantai {depth}']],
    reason: '地城层叫 lantai，角色和物品的等级叫 level',
  },
  'LloydsBeacon.name': {
    from: ['shattered', 'items.artifacts.lloydsbeacon.name'],
    edits: [['Suar lloyd', 'suar Lloyd']],
    reason: '大小写、标点照英文',
  },
  'TomeOfMastery.blinded': ['remixed', 'TomeOfMastery_Blinded'],
  'TomeOfMastery.mastery': {
    from: ['remixed', 'WndChooseWay_Message'],
    edits: [['Anda ingin ikuti?', 'akan kamu tempuh?']],
    reason: '称呼统一成 kamu、aku',
  },
  'TomeOfMastery.decideLater': ['shattered', 'windows.wndchooseability.cancel'],
  'TomeOfMastery.remastery': { own: '自译，未经母语者审校' },
  'TomeOfMastery.ok': { own: '自译，未经母语者审校' },
  'TomeOfMastery.maybeLater': { own: '自译，未经母语者审校' },
  'TomeOfMastery.remasteryName': { own: '自译，未经母语者审校' },
  'TomeOfMastery.name': ['remixed', 'TomeOfMastery_Name'],
  'TomeOfMastery.info': {
    from: ['remixed', 'TomeOfMastery_Info'],
    edits: [
      [
        'kulit usang ini tidak terlalu tebal, tetapi entah bagaimana Anda merasa, bahwa Anda dapat mengumpulkan banyak hal darinya. Ingatlah bahwa membaca kali ini',
        'bersampul kulit usang ini tidak begitu tebal, tetapi entah mengapa kamu merasa bisa belajar banyak darinya. Ingat, membacanya',
      ],
    ],
    reason: '称呼统一成 kamu、aku',
  },
  'TomeOfMastery.chosen': {
    from: ['remixed', 'TomeOfMastery_Choose'],
    edits: [['menjadi %s !', '{way}!']],
    reason: '占位符',
  },
  'Torch.name': ['shattered', 'items.torch.name'],
  'Torch.info': {
    from: ['remixed', 'Torch_Info'],
    edits: [
      [
        'Ini adalah item yang sangat diperlukan di The Demon Halls, yang terkenal dengan pencahayaan ambient yang buruk.',
        'Barang yang mutlak diperlukan di Aula Iblis, yang terkenal remang-remang.',
      ],
    ],
    reason: '来源里 The Demon Halls 和 ambient 没有翻译',
  },
  'Weightstone.selectWeapon': {
    from: ['remixed', 'Weightstone_Select'],
    edits: [['yang akan', 'untuk']],
    reason: '平衡武器的句子改顺',
  },
  'Weightstone.fast': {
    from: ['remixed', 'Weightstone_Fast'],
    edits: [['%s mu membuatnya', '{item} milikmu agar']],
    reason: '平衡武器的句子改顺',
  },
  'Weightstone.accurate': {
    from: ['remixed', 'Weightstone_Accurate'],
    edits: [['%s mu membuatnya', '{item} milikmu agar']],
    reason: '平衡武器的句子改顺',
  },
  'Weightstone.choice': {
    from: ['remixed', 'Weightstone_WndChoice'],
    edits: [['Anda ingin menyeimbangkan %s Anda?', 'kamu ingin menyeimbangkan {item} milikmu?']],
    reason: '称呼统一成 kamu、aku',
  },
  'Weightstone.forSpeed': ['remixed', 'Weightstone_WndSpeed'],
  'Weightstone.forAccuracy': ['remixed', 'Weightstone_WndAccuracy'],
  'Weightstone.cancel': ['shattered', 'items.stones.stoneofaugmentation$wndaugment.cancel'],
  'Weightstone.name': ['remixed', 'Weightstone_Name'],
  'Weightstone.info': {
    from: ['remixed', 'Weightstone_Info'],
    edits: [
      [
        'pemberat, kamu dapat menyeimbangkan senjata jarak dekatmu untuk meningkatkan kecepatan atau akurasinya',
        'batu pemberat, kamu bisa menyeimbangkan senjata jarak dekatmu untuk menambah kecepatan atau akurasinya.',
      ],
    ],
    reason: '平衡武器的句子改顺',
  },
  'Trade.sale': {
    from: ['remixed', 'WndTradeItem_Sale'],
    edits: [['%1$s - %2$de', '{item} - {price}g']],
    reason: '来源的 de 不是货币写法，跟按钮一样用 g',
  },
  'Trade.buy': ['shattered', 'windows.wndtradeitem.buy'],
  'Trade.sell': ['shattered', 'windows.wndtradeitem.sell'],
  'Trade.sellOne': ['shattered', 'windows.wndtradeitem.sell_1'],
  'Trade.sellAll': ['shattered', 'windows.wndtradeitem.sell_all'],
  'Trade.cancel': ['shattered', 'items.stones.stoneofaugmentation$wndaugment.cancel'],
  'Trade.sold': {
    from: ['remixed', 'WndTradeItem_Sold'],
    edits: [
      [
        'Anda telah menjual %1$s Anda untuk %2$de',
        'Kamu telah menjual {item} milikmu seharga {price}g',
      ],
    ],
    reason: '称呼统一成 kamu、aku',
  },
  'Trade.bought': {
    from: ['remixed', 'WndTradeItem_Bought'],
    edits: [
      ['Anda telah membeli %1$s seharga %2$de', 'Kamu telah membeli {item} seharga {price}g'],
    ],
    reason: '称呼统一成 kamu、aku',
  },
  'Trade.selectItem': ['remixed', 'Shopkeeper_Sell'],
} satisfies TranslationSources<typeof en>;
