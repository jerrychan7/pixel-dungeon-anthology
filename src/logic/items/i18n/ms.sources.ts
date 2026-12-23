// 每条马来语出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

export default {
  'Item.packFull': {
    from: ['remixed', 'Item_PackFull'],
    edits: [['sudah penuh untuk mengisi %s', 'terlalu penuh untuk {item}']],
    reason: '对照英文订正并统一术语',
  },
  'Item.throwPrompt': {
    from: ['remixed', 'Item_DirThrow'],
    edits: [['untuk dibuang', 'lontaran']],
    reason: '对照英文订正并统一术语',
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
    reason: '对照英文订正并统一术语',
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
    reason: '对照英文订正并统一术语',
  },
  'ArmorKit.selectArmor': {
    from: ['remixed', 'ArmorKit_SelectArmor'],
    edits: [['perisai untuk ditatarkan', 'zirah untuk dinaik taraf']],
    reason: '对照英文订正并统一术语',
  },
  'ArmorKit.upgraded': {
    from: ['remixed', 'ArmorKit_Upgraded'],
    edits: [
      [
        'Anda menggunakan kit perisai untuk tatarkan %s',
        'anda menggunakan kit zirah untuk menaik taraf {item}',
      ],
    ],
    reason: '对照英文订正并统一术语',
  },
  'ArmorKit.name': { own: '自译，未经母语者审校' },
  'ArmorKit.info': {
    from: ['remixed', 'ArmorKit_Info'],
    edits: [
      [
        'bantuan kit alatan dan material kecil ini sesiapa sahaja dapat mengubah apa jua perisai menjadi "perisai epik", sekaligus dapat mengekalkan semua sifat perisal asalnya. Selain itu, ia juga memberikan keupayaan istimewa tetapi bergantung pada jenis kelasnya. Tidak perlu kemahiran menjahit, kemahiran mengendalikan kulit atau kemahiran menempa diperlukan.',
        'kit alatan dan bahan kecil ini, sesiapa pun boleh mengubah apa jua zirah menjadi "zirah epik", yang mengekalkan semua sifat zirah asal di samping memberi pemakainya keupayaan istimewa mengikut kelasnya. Tidak perlu kemahiran menjahit, mengolah kulit atau menempa.',
      ],
    ],
    reason: '对照英文订正并统一术语',
  },
  'Bomb.name': { own: '自译，未经母语者审校' },
  'Bomb.killed': { own: '自译，未经母语者审校' },
  'Bomb.info': { own: '自译，未经母语者审校' },
  'DewVial.autoDrink': {
    from: ['remixed', 'DewVial_AutoDrink'],
    edits: [
      [
        'Bebuli embun telah dihabiskan untuk memulihkan',
        'Bekas embun telah dikosongkan untuk menyembuhkan',
      ],
    ],
    reason: '对照英文订正并统一术语',
  },
  'DewVial.collected': {
    from: ['remixed', 'DewVial_Collected'],
    edits: [
      [
        'telah mengumpul beberapa titisan embun ke dalam bebuli',
        'mengumpul setitis embun ke dalam bekas',
      ],
    ],
    reason: '对照英文订正并统一术语',
  },
  'DewVial.full': {
    from: ['remixed', 'DewVial_Full'],
    edits: [['Bebuli embun anda telah', 'Bekas embun anda']],
    reason: '对照英文订正并统一术语',
  },
  'DewVial.empty': {
    from: ['remixed', 'DewVial_Empty'],
    edits: [['Bebuli embun telah', 'Bekas embun anda']],
    reason: '对照英文订正并统一术语',
  },
  'DewVial.name': {
    from: ['remixed', 'DewVial_Name'],
    edits: [['bebuli', 'bekas']],
    reason: '对照英文订正并统一术语',
  },
  'DewVial.info': {
    from: ['remixed', 'DewVial_Info'],
    edits: [
      [
        'ke dalam bekas kecil ini untuk diminum jika diperlukan. Jika bebuli penuh, ketika berlakunya bencana yang mengancam nyawa air embun ini akan diminum secara automatik.',
        'dalam bekas kecil ini untuk diminum kemudian. Jika bekas itu penuh, embunnya akan diminum secara automatik ketika nyawa anda terancam.',
      ],
    ],
    reason: '对照英文订正并统一术语',
  },
  'Dewdrop.name': ['remixed', 'Dewdrop_Name'],
  'Dewdrop.info': ['remixed', 'Dewdrop_Info'],
  'EquipableItem.unequipCursed': {
    from: ['remixed', 'EquipableItem_Unequip'],
    edits: [['buang sumpahan %s!', 'menanggalkan {item} yang disumpah!']],
    reason: '对照英文订正并统一术语',
  },
  'Gold.name': ['remixed', 'Gold_Name'],
  'Gold.collect': {
    from: ['remixed', 'Gold_Collect'],
    edits: [['dikedai.', 'di kedai.']],
    reason: '对照英文订正并统一术语',
  },
  'Gold.pile': {
    from: ['remixed', 'Gold_Info'],
    edits: [['%d syiling emas/', '{amount} syiling emas. {hint}']],
    reason: '对照英文订正并统一术语',
  },
  'Gold.one': {
    from: ['remixed', 'Gold_Info1'],
    edits: [['Satu syiling emas.', 'Sekeping syiling emas. {hint}']],
    reason: '对照英文订正并统一术语',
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
    reason: '对照英文订正并统一术语',
  },
  'LloydsBeacon.preventing': {
    from: ['remixed', 'LloidsBeacon_Preventing'],
    edits: [
      [
        'tenaga ajaib yang kuat dalam tempat ini menghalang anda menggunakan suar lloyd!',
        'sihir kuat di tempat ini menghalang anda menggunakan suar Lloyd!',
      ],
    ],
    reason: '对照英文订正并统一术语',
  },
  'LloydsBeacon.creatures': {
    from: ['remixed', 'LloidsBeacon_Creatures'],
    edits: [
      [
        'psikik makhluk berhampiran tidak membenarkan anda guna suar lloyd',
        'batin makhluk berhampiran tidak membenarkan anda menggunakan suar Lloyd',
      ],
    ],
    reason: '对照英文订正并统一术语',
  },
  'LloydsBeacon.set': {
    from: ['remixed', 'LloidsBeacon_Return'],
    edits: [
      [
        'lloyd berjaya menetapkan lokasi semasa anda,',
        'Lloyd berjaya ditetapkan di lokasi semasa anda;',
      ],
    ],
    reason: '对照英文订正并统一术语',
  },
  'LloydsBeacon.info': ['remixed', 'LloidsBeacon_Info'],
  'LloydsBeacon.setAt': {
    from: ['remixed', 'LloidsBeacon_Set'],
    edits: [['lokasi tertentu pada aras ke %d Remixed', 'suatu tempat di aras {depth} Pixel']],
    reason: '对照英文订正并统一术语',
  },
  'LloydsBeacon.name': {
    from: ['remixed', 'LloidsBeacon_Name'],
    edits: [['lloyd', 'Lloyd']],
    reason: '对照英文订正并统一术语',
  },
  'TomeOfMastery.blinded': {
    from: ['remixed', 'TomeOfMastery_Blinded'],
    edits: [['membacanya kerana tidak nampak', 'membaca semasa buta']],
    reason: '对照英文订正并统一术语',
  },
  'TomeOfMastery.mastery': ['remixed', 'WndChooseWay_Message'],
  'TomeOfMastery.decideLater': ['remixed', 'WndChooseWay_Cancel'],
  'TomeOfMastery.remastery': { own: '自译，未经母语者审校' },
  'TomeOfMastery.ok': { own: '自译，未经母语者审校' },
  'TomeOfMastery.maybeLater': { own: '自译，未经母语者审校' },
  'TomeOfMastery.remasteryName': { own: '自译，未经母语者审校' },
  'TomeOfMastery.name': {
    from: ['remixed', 'TomeOfMastery_Name'],
    edits: [['Besar Kepakaran', 'Kepakaran']],
    reason: '对照英文订正并统一术语',
  },
  'TomeOfMastery.info': {
    from: ['remixed', 'TomeOfMastery_Info'],
    edits: [
      [
        'kulit lusuh ini tidaklah terlalu tebal, tetapi ada rasa, boleh mendapat banyak manafaat di dalamnya. Perlu ingat membaca buku ini mengambil masa yang agak lama.',
        'bersalut kulit lusuh ini tidaklah begitu tebal, tetapi entah mengapa anda rasa banyak yang boleh dipelajari daripadanya. Ingat, membacanya mungkin mengambil masa.',
      ],
    ],
    reason: '对照英文订正并统一术语',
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
    reason: '对照英文订正并统一术语',
  },
  'Weightstone.selectWeapon': {
    from: ['remixed', 'Weightstone_Select'],
    edits: [['satu senjata', 'senjata']],
    reason: '对照英文订正并统一术语',
  },
  'Weightstone.fast': {
    from: ['remixed', 'Weightstone_Fast'],
    edits: [['seimbangkan %s anda supaya jadikannya', 'mengimbangkan {item} anda supaya']],
    reason: '对照英文订正并统一术语',
  },
  'Weightstone.accurate': {
    from: ['remixed', 'Weightstone_Accurate'],
    edits: [['seimbangkan %s anda supaya jadikannya', 'mengimbangkan {item} anda supaya']],
    reason: '对照英文订正并统一术语',
  },
  'Weightstone.choice': ['remixed', 'Weightstone_WndChoice'],
  'Weightstone.forSpeed': ['remixed', 'Weightstone_WndSpeed'],
  'Weightstone.forAccuracy': ['remixed', 'Weightstone_WndAccuracy'],
  'Weightstone.cancel': ['remixed', 'Weightstone_WndCancel'],
  'Weightstone.name': {
    from: ['remixed', 'Weightstone_Name'],
    edits: [['timbang', 'pemberat']],
    reason: '对照英文订正并统一术语',
  },
  'Weightstone.info': {
    from: ['remixed', 'Weightstone_Info'],
    edits: [
      [
        'menggunakan batu timbang, anda boleh seimbangkan senjata tempur anda untuk tingkatkan kelajuan dan',
        'batu pemberat, anda boleh mengimbangkan senjata jarak dekat anda untuk menambah kelajuan atau',
      ],
    ],
    reason: '对照英文订正并统一术语',
  },
  'Trade.sale': { own: '自译，未经母语者审校' },
  'Trade.buy': { own: '自译，未经母语者审校' },
  'Trade.sell': { own: '自译，未经母语者审校' },
  'Trade.sellOne': { own: '自译，未经母语者审校' },
  'Trade.sellAll': { own: '自译，未经母语者审校' },
  'Trade.cancel': ['remixed', 'Weightstone_WndCancel'],
  'Trade.sold': {
    from: ['remixed', 'WndTradeItem_Sold'],
    edits: [
      ['telah jual %1$s anda dengan harga %2$dg', 'menjual {item} anda dengan harga {price} emas'],
    ],
    reason: '对照英文订正并统一术语',
  },
  'Trade.bought': {
    from: ['remixed', 'WndTradeItem_Bought'],
    edits: [['%1$s dengan harga %2$dg', '{item} dengan harga {price} emas']],
    reason: '对照英文订正并统一术语',
  },
  'Trade.selectItem': ['remixed', 'Shopkeeper_Sell'],
} satisfies TranslationSources<typeof en>;
