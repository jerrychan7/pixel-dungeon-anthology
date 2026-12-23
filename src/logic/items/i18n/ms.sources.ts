// 每条马来语出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

export default {
  'Item.packFull': {
    from: ['remixed', 'Item_PackFull'],
    edits: [['sudah penuh untuk mengisi %s', 'terlalu penuh untuk {item}']],
    reason: '来源的 mengisi 用错',
  },
  'Item.throwPrompt': {
    from: ['remixed', 'Item_DirThrow'],
    edits: [['untuk dibuang', 'lontaran']],
    reason: '来源把投掷说成丢弃或种下',
  },
  'Item.broken': { own: '自译，未经母语者审校' },
  'Item.goingToBreak': { own: '自译，未经母语者审校' },
  'Amulet.name': ['remixed', 'Amulet_Name'],
  'Amulet.info': {
    from: ['remixed', 'Amulet_Info'],
    edits: [
      [
        'merupakan artifak terkenal yang sangat berkuasa tetapi tidak diketahui asal usulnya. Dikatakan azimat ini berupaya memenuhi apa jua keinginan pemiliknya dengan syarat dia mampu "memujuk" azimat tersebut merealisasikan hasratnya.',
        'ialah artifak paling berkuasa yang diketahui, tetapi asal usulnya tidak diketahui. Dikatakan azimat ini mampu menunaikan apa jua hajat jika tekad pemiliknya cukup kuat untuk "memujuknya".',
      ],
    ],
    reason: 'memujuk 一句改顺',
  },
  'Ankh.name': ['remixed', 'Ankh_Name'],
  'Ankh.info': {
    from: ['remixed', 'Ankh_Info'],
    edits: [
      [
        'Simbol purba keabadian yang dapat mengembalikan nyawa selepas kematian. Jika dibangkitkan semula semua item yang dimiliki akan hilang kecuali yang masih dipakai.',
        'Lambang keabadian purba ini memberi keupayaan untuk hidup semula selepas mati. Apabila dibangkitkan, semua item yang tidak dipakai akan hilang.',
      ],
    ],
    reason: '来源说除穿戴的外都丢失，改顺句子',
  },
  'ArmorKit.selectArmor': {
    from: ['remixed', 'ArmorKit_SelectArmor'],
    edits: [['perisai untuk ditatarkan', 'zirah untuk dinaik taraf']],
    reason: '护甲叫 zirah，perisai 是盾；升级统一叫 naik taraf',
  },
  'ArmorKit.upgraded': {
    from: ['remixed', 'ArmorKit_Upgraded'],
    edits: [
      [
        'Anda menggunakan kit perisai untuk tatarkan %s',
        'anda menggunakan kit zirah untuk menaik taraf {item}',
      ],
    ],
    reason: '护甲叫 zirah，perisai 是盾；升级统一叫 naik taraf',
  },
  'ArmorKit.name': {
    from: ['remixed', 'ArmorKit_Name'],
    edits: [['perisai', 'zirah']],
    reason: '护甲叫 zirah，perisai 是盾',
  },
  'ArmorKit.info': {
    from: ['remixed', 'ArmorKit_Info'],
    edits: [
      [
        'bantuan kit alatan dan material kecil ini sesiapa sahaja dapat mengubah apa jua perisai menjadi "perisai epik", sekaligus dapat mengekalkan semua sifat perisal asalnya. Selain itu, ia juga memberikan keupayaan istimewa tetapi bergantung pada jenis kelasnya. Tidak perlu kemahiran menjahit, kemahiran mengendalikan kulit atau kemahiran menempa diperlukan.',
        'kit alatan dan bahan kecil ini, sesiapa pun boleh mengubah apa jua zirah menjadi "zirah epik", yang mengekalkan semua sifat zirah asal di samping memberi pemakainya keupayaan istimewa mengikut kelasnya. Tidak perlu kemahiran menjahit, mengolah kulit atau menempa.',
      ],
    ],
    reason: '护甲叫 zirah，perisai 是盾',
  },
  'Bomb.name': { own: '自译，未经母语者审校' },
  'Bomb.killed': { own: '自译，未经母语者审校' },
  'Bomb.info': { own: '自译，未经母语者审校' },
  'DewVial.autoDrink': ['remixed', 'DewVial_AutoDrink'],
  'DewVial.collected': {
    from: ['remixed', 'DewVial_Collected'],
    edits: [['telah mengumpul beberapa titisan', 'mengumpul setitis']],
    reason: '一滴被说成几滴',
  },
  'DewVial.full': ['remixed', 'DewVial_Full'],
  'DewVial.empty': ['remixed', 'DewVial_Empty'],
  'DewVial.name': ['remixed', 'DewVial_Name'],
  'DewVial.info': {
    from: ['remixed', 'DewVial_Info'],
    edits: [
      [
        'bekas kecil ini untuk diminum jika diperlukan. Jika bebuli penuh, ketika berlakunya bencana yang mengancam nyawa air embun ini akan diminum secara automatik.',
        'bebuli kecil ini untuk diminum jika diperlukan. Jika bebuli penuh, embunnya akan diminum secara automatik ketika nyawa anda terancam.',
      ],
    ],
    reason: '来源语序乱',
  },
  'Dewdrop.name': ['remixed', 'Dewdrop_Name'],
  'Dewdrop.info': ['remixed', 'Dewdrop_Info'],
  'EquipableItem.unequipCursed': {
    from: ['remixed', 'EquipableItem_Unequip'],
    edits: [['buang sumpahan %s!', 'menanggalkan {item} yang disumpah!']],
    reason: '来源把卸下装备说成解除诅咒',
  },
  'Gold.name': ['remixed', 'Gold_Name'],
  'Gold.collect': {
    from: ['remixed', 'Gold_Collect'],
    edits: [['dikedai.', 'di kedai.']],
    reason: '大小写、标点照英文',
  },
  'Gold.pile': {
    from: ['remixed', 'Gold_Info'],
    edits: [['%d syiling emas/', '{amount} syiling emas. {hint}']],
    reason: '末尾的斜杠是来源笔误，补提示占位符',
  },
  'Gold.one': {
    from: ['remixed', 'Gold_Info1'],
    edits: [['Satu syiling emas.', 'Sekeping syiling emas. {hint}']],
    reason: '补提示占位符',
  },
  'Heap.mimic': ['remixed', 'Heap_Mimic'],
  'Honeypot.name': { own: '自译，未经母语者审校' },
  'Honeypot.info': { own: '自译，未经母语者审校' },
  'KindOfWeapon.equipCursed': {
    from: ['remixed', 'KindOfWeapon_EquipCursed'],
    edits: [
      [
        'mengerenyet bilamana genggaman tak disangka anda menjerut %s',
        'mengerenyit apabila genggaman anda tanpa sengaja mencengkam {item}',
      ],
    ],
    reason: 'mengerenyet 拼错，句子不通',
  },
  'LloydsBeacon.preventing': {
    from: ['remixed', 'LloidsBeacon_Preventing'],
    edits: [
      [
        'tenaga ajaib yang kuat dalam tempat ini menghalang anda menggunakan suar lloyd!',
        'sihir kuat di tempat ini menghalang anda menggunakan suar Lloyd!',
      ],
    ],
    reason: 'Lloyd 是人名应大写',
  },
  'LloydsBeacon.creatures': {
    from: ['remixed', 'LloidsBeacon_Creatures'],
    edits: [
      [
        'psikik makhluk berhampiran tidak membenarkan anda guna suar lloyd',
        'batin makhluk berhampiran tidak membenarkan anda menggunakan suar Lloyd',
      ],
    ],
    reason: 'Lloyd 是人名应大写',
  },
  'LloydsBeacon.set': {
    from: ['remixed', 'LloidsBeacon_Return'],
    edits: [
      [
        'lloyd berjaya menetapkan lokasi semasa anda,',
        'Lloyd berjaya ditetapkan di lokasi semasa anda;',
      ],
    ],
    reason: 'Lloyd 是人名应大写',
  },
  'LloydsBeacon.info': ['remixed', 'LloidsBeacon_Info'],
  'LloydsBeacon.setAt': {
    from: ['remixed', 'LloidsBeacon_Set'],
    edits: [['lokasi tertentu pada aras ke %d Remixed', 'suatu tempat di aras {depth} Pixel']],
    reason: '来源写的是它自己的游戏名',
  },
  'LloydsBeacon.name': {
    from: ['remixed', 'LloidsBeacon_Name'],
    edits: [['lloyd', 'Lloyd']],
    reason: 'Lloyd 是人名应大写',
  },
  'TomeOfMastery.blinded': {
    from: ['remixed', 'Codex_Blinded'],
    edits: [['membacanya ketika dibutakan', 'membaca semasa buta']],
    reason: '来源把“失明时”说成别的句式，和另一条统一',
  },
  'TomeOfMastery.mastery': ['remixed', 'WndChooseWay_Message'],
  'TomeOfMastery.decideLater': ['remixed', 'WndChooseWay_Cancel'],
  'TomeOfMastery.remastery': { own: '自译，未经母语者审校' },
  'TomeOfMastery.ok': { own: '自译，未经母语者审校' },
  'TomeOfMastery.maybeLater': { own: '自译，未经母语者审校' },
  'TomeOfMastery.remasteryName': { own: '自译，未经母语者审校' },
  'TomeOfMastery.name': ['remixed', 'TomeOfMastery_Name'],
  'TomeOfMastery.info': {
    from: ['remixed', 'TomeOfMastery_Info'],
    edits: [
      [
        'kulit lusuh ini tidaklah terlalu tebal, tetapi ada rasa, boleh mendapat banyak manafaat di dalamnya. Perlu ingat membaca buku ini mengambil masa yang agak lama.',
        'bersalut kulit lusuh ini tidaklah begitu tebal, tetapi entah mengapa anda rasa banyak yang boleh dipelajari daripadanya. Ingat, membacanya mungkin mengambil masa.',
      ],
    ],
    reason: 'manafaat 拼错',
  },
  'TomeOfMastery.chosen': ['remixed', 'TomeOfMastery_Choose'],
  'Torch.name': ['remixed', 'Torch_Name'],
  'Torch.info': {
    from: ['remixed', 'Torch_Info'],
    edits: [
      [
        'Merupakan item yang sangat diperlukan dalam Balai Setan, yang mana sangat gelap kerana kurang pencahayaan.',
        'Item yang amat diperlukan di Balai Setan, yang terkenal dengan pencahayaannya yang malap.',
      ],
    ],
    reason: '来源语序不通',
  },
  'Weightstone.selectWeapon': ['remixed', 'Weightstone_Select'],
  'Weightstone.fast': {
    from: ['remixed', 'Weightstone_Fast'],
    edits: [['seimbangkan %s anda supaya jadikannya', 'mengimbangkan {item} anda supaya']],
    reason: 'jadikannya 多余',
  },
  'Weightstone.accurate': {
    from: ['remixed', 'Weightstone_Accurate'],
    edits: [['seimbangkan %s anda supaya jadikannya', 'mengimbangkan {item} anda supaya']],
    reason: 'jadikannya 多余',
  },
  'Weightstone.choice': ['remixed', 'Weightstone_WndChoice'],
  'Weightstone.forSpeed': ['remixed', 'Weightstone_WndSpeed'],
  'Weightstone.forAccuracy': ['remixed', 'Weightstone_WndAccuracy'],
  'Weightstone.cancel': ['remixed', 'Weightstone_WndCancel'],
  'Weightstone.name': ['remixed', 'Weightstone_Name'],
  'Weightstone.info': {
    from: ['remixed', 'Weightstone_Info'],
    edits: [
      [
        'menggunakan batu timbang, anda boleh seimbangkan senjata tempur anda untuk tingkatkan kelajuan dan',
        'batu timbang, anda boleh mengimbangkan senjata jarak dekat anda untuk menambah kelajuan atau',
      ],
    ],
    reason: 'senjata tempur 指战斗武器，近战说 jarak dekat',
  },
  'Trade.sale': ['remixed', 'WndTradeItem_Sale'],
  'Trade.buy': ['remixed', 'WndTradeItem_Buy'],
  'Trade.sell': ['remixed', 'WndTradeItem_Sell'],
  'Trade.sellOne': ['remixed', 'WndTradeItem_Sell1'],
  'Trade.sellAll': ['remixed', 'WndTradeItem_SellAll'],
  'Trade.cancel': ['remixed', 'Weightstone_WndCancel'],
  'Trade.sold': {
    from: ['remixed', 'WndTradeItem_Sold'],
    edits: [
      ['telah jual %1$s anda dengan harga %2$dg', 'menjual {item} anda dengan harga {price} emas'],
    ],
    reason: '来源的 dg 没有说金币',
  },
  'Trade.bought': {
    from: ['remixed', 'WndTradeItem_Bought'],
    edits: [['%1$s dengan harga %2$dg', '{item} dengan harga {price} emas']],
    reason: '来源的 dg 没有说金币',
  },
  'Trade.selectItem': ['remixed', 'Shopkeeper_Sell'],
} satisfies TranslationSources<typeof en>;
