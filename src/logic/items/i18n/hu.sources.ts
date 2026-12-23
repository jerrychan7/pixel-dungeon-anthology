// 每条匈牙利语译文出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

export default {
  'Item.packFull': {
    from: ['remixed', 'Item_PackFull'],
    edits: [
      [
        'A táskád tele van %s-t nem tudod eltenni',
        'A hátizsákod túl tele van, ez nem fér el: {item}',
      ],
    ],
    reason: '对照英文改正，未经母语者审校',
  },
  'Item.throwPrompt': ['shattered', 'items.item.prompt'],
  'Item.broken': { own: '自译，未经母语者审校' },
  'Item.goingToBreak': { own: '自译，未经母语者审校' },
  'Amulet.name': {
    from: ['shattered', 'items.amulet.name'],
    edits: [['yendor amulettje', 'Yendor amulettje']],
    reason: '对照英文改正，未经母语者审校',
  },
  'Amulet.info': { own: '自译，未经母语者审校' },
  'Ankh.name': ['shattered', 'items.ankh.name'],
  'Ankh.info': { own: '自译，未经母语者审校' },
  'ArmorKit.selectArmor': ['remixed', 'ArmorKit_SelectArmor'],
  'ArmorKit.upgraded': {
    from: ['remixed', 'ArmorKit_Upgraded'],
    edits: [
      [
        'Felhasználtad a páncéljavitó készletet hogy fejleszd a(z) %s-t',
        'a páncélkészlettel fejlesztetted ezt: {item}',
      ],
    ],
    reason: '对照英文改正，未经母语者审校',
  },
  'ArmorKit.name': {
    from: ['remixed', 'ArmorKit_Name'],
    edits: [['páncéljavító készlet', 'páncélkészlet']],
    reason: '对照英文改正，未经母语者审校',
  },
  'ArmorKit.info': { own: '自译，未经母语者审校' },
  'Bomb.name': ['shattered', 'items.bombs.bomb.name'],
  'Bomb.killed': { own: '自译，未经母语者审校' },
  'Bomb.info': { own: '自译，未经母语者审校' },
  'DewVial.autoDrink': {
    from: ['remixed', 'DewVial_AutoDrink'],
    edits: [
      [
        'A harmat fiola kiürült miközben a sebeidet gyógyítota.',
        'A harmatfiola kiürült, hogy begyógyítsa a sebeidet.',
      ],
    ],
    reason: '对照英文改正，未经母语者审校',
  },
  'DewVial.collected': {
    from: ['remixed', 'DewVial_Collected'],
    edits: [
      [
        'Begyűjtöttél egy harmatcseppet a fioládba.',
        'Egy harmatcseppet gyűjtöttél a harmatfioládba.',
      ],
    ],
    reason: '对照英文改正，未经母语者审校',
  },
  'DewVial.full': {
    from: ['remixed', 'DewVial_Full'],
    edits: [['A harmat fiolád megtelt!', 'Tele a harmatfiolád!']],
    reason: '对照英文改正，未经母语者审校',
  },
  'DewVial.empty': {
    from: ['remixed', 'DewVial_Empty'],
    edits: [['A harmat fiolád üres!', 'Üres a harmatfiolád!']],
    reason: '对照英文改正，未经母语者审校',
  },
  'DewVial.name': {
    from: ['remixed', 'DewVial_Name'],
    edits: [['harmat fiola', 'harmatfiola']],
    reason: '对照英文改正，未经母语者审校',
  },
  'DewVial.info': {
    from: ['remixed', 'DewVial_Info'],
    edits: [
      [
        'Ebben a kis fiolában el tudod tenni a harmatcseppeket későbbre. Ha megtelik akkor egy esetleges halálos csapás bekövetkeztekor a tartalma automatikusan felhasználásra kerül ezzel megmentve a birtokosát.',
        'Ebben az apró edényben eltehetsz a fölös harmatból, hogy később megidd. Ha a fiola tele van, halálos veszély pillanatában a harmat magától felhasználódik.',
      ],
    ],
    reason: '对照英文改正，未经母语者审校',
  },
  'Dewdrop.name': ['shattered', 'items.dewdrop.name'],
  'Dewdrop.info': {
    from: ['remixed', 'Dewdrop_Info'],
    edits: [['Egy kristály tiszta harmatcsepp', 'Egy kristálytiszta harmatcsepp.']],
    reason: '对照英文改正，未经母语者审校',
  },
  'EquipableItem.unequipCursed': {
    from: ['remixed', 'EquipableItem_Unequip'],
    edits: [
      [
        'Nem tudsz megszabadulni az elátkozott %s-tól/-től!',
        'Átkozott tárgyat nem tudsz levenni: {item}!',
      ],
    ],
    reason: '对照英文改正，未经母语者审校',
  },
  'Gold.name': ['shattered', 'items.gold.name'],
  'Gold.collect': {
    from: ['remixed', 'Gold_Collect'],
    edits: [
      [
        'gyűjtsd az arany tallérokat, hogy később elkölthesd őket a boltban.',
        'Gyűjtsd az aranyérméket, hogy később elkölthesd őket egy boltban.',
      ],
    ],
    reason: '对照英文改正，未经母语者审校',
  },
  'Gold.pile': { own: '自译，未经母语者审校' },
  'Gold.one': { own: '自译，未经母语者审校' },
  'Heap.mimic': ['remixed', 'Heap_Mimic'],
  'Honeypot.name': ['shattered', 'items.honeypot.name'],
  'Honeypot.info': { own: '自译，未经母语者审校' },
  'KindOfWeapon.equipCursed': {
    from: ['remixed', 'KindOfWeapon_EquipCursed'],
    edits: [
      [
        'Megrezzensz amikor a markod akaratlanul kezdi el szóritani a(z) %s-t',
        'megrándulsz, ahogy a markod akaratlanul rászorul erre: {item}',
      ],
    ],
    reason: '对照英文改正，未经母语者审校',
  },
  'LloydsBeacon.preventing': ['shattered', 'items.artifacts.lloydsbeacon.preventing'],
  'LloydsBeacon.creatures': ['shattered', 'items.artifacts.lloydsbeacon.creatures'],
  'LloydsBeacon.set': ['shattered', 'items.artifacts.lloydsbeacon.return'],
  'LloydsBeacon.info': {
    from: ['remixed', 'LloidsBeacon_Info'],
    edits: [
      [
        'Lloyd jeladója egy bonyolult mágikus eszköz mely segítségével azonnal visszatérhetsz arra a helyre ahol már korábban jártál.',
        'A lloydjeladó egy bonyolult mágikus eszköz, amellyel visszatérhetsz egy olyan helyre, ahol már jártál.',
      ],
    ],
    reason: '对照英文改正，未经母语者审校',
  },
  'LloydsBeacon.setAt': {
    from: ['shattered', 'items.artifacts.lloydsbeacon.desc_set'],
    edits: [
      [
        'A jeladóval a Pixel Dungeon %d. szintjének valamelyik pontját jelölted meg.',
        '\n\nEzt a jeladót valahol a Pixel Dungeon {depth}. emeletén állítottad be.',
      ],
    ],
    reason: '对照英文改正，未经母语者审校',
  },
  'LloydsBeacon.name': ['shattered', 'items.artifacts.lloydsbeacon.name'],
  'TomeOfMastery.blinded': {
    from: ['remixed', 'TomeOfMastery_Blinded'],
    edits: [['Nem tudsz olvasni vakon', 'Vakon nem tudsz olvasni']],
    reason: '对照英文改正，未经母语者审校',
  },
  'TomeOfMastery.mastery': {
    from: ['remixed', 'WndChooseWay_Message'],
    edits: [['Melyik utat fogod követni?', 'Melyik utat követed?']],
    reason: '对照英文改正，未经母语者审校',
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
        'Ez a viseltes bőrkötésű könyv nem olyan vastag, de valahogy érzed hogy nagyon sokat tanulhatsz belőle. Ne feledd ahhoz hogy elolvass egy könyvet idő kell.',
        'Ez a viseltes, bőrkötésű könyv nem túl vastag, de valahogy érzed, hogy sokat meríthetsz belőle. Ne feledd azonban, hogy az elolvasása időbe telhet.',
      ],
    ],
    reason: '对照英文改正，未经母语者审校',
  },
  'TomeOfMastery.chosen': {
    from: ['remixed', 'TomeOfMastery_Choose'],
    edits: [['A(z) %s útját választottad!', 'Ezt az utat választottad: {way}!']],
    reason: '对照英文改正，未经母语者审校',
  },
  'Torch.name': ['shattered', 'items.torch.name'],
  'Torch.info': {
    from: ['remixed', 'Torch_Info'],
    edits: [
      [
        'Ez egy elengedhetetlen tárgy a Démonok Csarnokaiban, amik híresek a rossz fényviszonyokról.',
        'Nélkülözhetetlen a Démonok Csarnokaiban, amelyek hírhedten gyéren vannak megvilágítva.',
      ],
    ],
    reason: '对照英文改正，未经母语者审校',
  },
  'Weightstone.selectWeapon': {
    from: ['remixed', 'Weightstone_Select'],
    edits: [
      [
        'Válassz ki egy fegyvert aminek javítanád az egyensúlyát',
        'Válaszd ki a kiegyensúlyozandó fegyvert',
      ],
    ],
    reason: '对照英文改正，未经母语者审校',
  },
  'Weightstone.fast': {
    from: ['remixed', 'Weightstone_Fast'],
    edits: [
      [
        'Kiegyensúlyoztad a(z) %s-t ezáltal gyorsabbá téve azt',
        'kiegyensúlyoztad, hogy gyorsabb legyen: {item}',
      ],
    ],
    reason: '对照英文改正，未经母语者审校',
  },
  'Weightstone.accurate': {
    from: ['remixed', 'Weightstone_Accurate'],
    edits: [
      [
        'Kiegyensúlyoztad a(z) %s-t ezáltal pontosabbá téve azt',
        'kiegyensúlyoztad, hogy pontosabb legyen: {item}',
      ],
    ],
    reason: '对照英文改正，未经母语者审校',
  },
  'Weightstone.choice': {
    from: ['remixed', 'Weightstone_WndChoice'],
    edits: [
      [
        'Mire szeretnéd kiegyensúlyozni a(z) %s-t?',
        'Hogyan szeretnéd kiegyensúlyozni ezt: {item}?',
      ],
    ],
    reason: '对照英文改正，未经母语者审校',
  },
  'Weightstone.forSpeed': ['remixed', 'Weightstone_WndSpeed'],
  'Weightstone.forAccuracy': ['remixed', 'Weightstone_WndAccuracy'],
  'Weightstone.cancel': ['shattered', 'items.stones.stoneofaugmentation$wndaugment.cancel'],
  'Weightstone.name': ['remixed', 'Weightstone_Name'],
  'Weightstone.info': {
    from: ['remixed', 'Weightstone_Info'],
    edits: [
      [
        'A súlykő használatával kitudod egyensúlyozni a közelharci fegyveredet ezzel növelve meg a sebességét vagy a pontosságát.',
        'A súlykővel kiegyensúlyozhatod a közelharci fegyveredet, hogy gyorsabb vagy pontosabb legyen.',
      ],
    ],
    reason: '对照英文改正，未经母语者审校',
  },
  'Trade.sale': {
    from: ['remixed', 'WndTradeItem_Sale'],
    edits: [['Eladó: %1$s-%2$darany', 'ELADÓ: {item} – {price} arany']],
    reason: '对照英文改正，未经母语者审校',
  },
  'Trade.buy': ['shattered', 'windows.wndtradeitem.buy'],
  'Trade.sell': ['shattered', 'windows.wndtradeitem.sell'],
  'Trade.sellOne': ['shattered', 'windows.wndtradeitem.sell_1'],
  'Trade.sellAll': ['shattered', 'windows.wndtradeitem.sell_all'],
  'Trade.cancel': ['shattered', 'items.stones.stoneofaugmentation$wndaugment.cancel'],
  'Trade.sold': {
    from: ['remixed', 'WndTradeItem_Sold'],
    edits: [['Eladtál egy %1$s-t %2$daranyért', 'Eladtad ezt: {item}, {price} aranyért']],
    reason: '对照英文改正，未经母语者审校',
  },
  'Trade.bought': {
    from: ['remixed', 'WndTradeItem_Bought'],
    edits: [['Vettél egy %1$s-t %2$daranyért', 'Megvetted ezt: {item}, {price} aranyért']],
    reason: '对照英文改正，未经母语者审校',
  },
  'Trade.selectItem': {
    from: ['remixed', 'Shopkeeper_Sell'],
    edits: [
      ['Válaszd ki a tárgyat amit el akarsz adni.', 'Válaszd ki a tárgyat, amit el akarsz adni.'],
    ],
    reason: '对照英文改正，未经母语者审校',
  },
} satisfies TranslationSources<typeof en>;
