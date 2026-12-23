// 每条译文出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

// 第三项是取用时去掉的后缀。own 是没照抄的原因。
export default {
  'Item.packFull': {
    from: ['remixed', 'Item_PackFull'],
    edits: [['Du hast keinen Platz mehr für %s', 'Kein Platz mehr für: {item}']],
    reason: '按术语对照表、统一称呼、填入名字用原形，订正原译文',
  },
  'Item.throwPrompt': ['shattered', 'items.item.prompt'],
  'Item.broken': {
    own: '自译，未经母语者审校',
  },
  'Item.goingToBreak': {
    own: '自译，未经母语者审校',
  },
  'Amulet.name': ['shattered', 'items.amulet.name'],
  'Amulet.info': {
    from: ['remixed', 'Amulet_Info'],
    edits: [
      [
        ' von Yendor ist das stärkste bekannte Artefakt aus unbekannter Herkunft. Es wird gesagt, dass das Amulett in der Lage ist jeden Wunsch des Besitzers auszuführen, wenn der Besitzer stark genug um das Amulett davon zu überzeugen',
        't von Yendor ist das mächtigste bekannte Artefakt unbekannter Herkunft. Es heißt, das Amulett könne jeden Wunsch erfüllen, wenn die Willenskraft seines Besitzers stark genug ist, es dazu zu „überreden“',
      ],
    ],
    reason: '订正原译文的错误，按术语对照表统一',
  },
  'Ankh.name': ['shattered', 'items.ankh.name'],
  'Ankh.info': {
    from: ['remixed', 'Ankh_Info'],
    edits: [
      [
        'ieses antike Symbol der Unsterblichkeit gewährt dir die Fähigkeit, dich nach deinem Tod wiederzubeleben. Beim Wiederauferstehen gehen jedoch alle nicht-ausgestat',
        'as uralte Symbol der Unsterblichkeit verleiht die Fähigkeit, nach dem Tod ins Leben zurückzukehren. Bei der Wiederauferstehung gehen alle nicht ausgerüs',
      ],
    ],
    reason: '订正原译文的错误，按术语对照表统一',
  },
  'ArmorKit.selectArmor': {
    from: ['remixed', 'ArmorKit_SelectArmor'],
    edits: [['v', 'V']],
    reason: '按评审意见订正拼写、标点、语法和误译',
  },
  'ArmorKit.upgraded': {
    from: ['remixed', 'ArmorKit_Upgraded'],
    edits: [
      [
        'Du hast dein Rüstungsset benutzt, um deine %s zu verbessern',
        'Rüstungsset benutzt. Verbessert: {item}',
      ],
    ],
    reason: '按术语对照表、统一称呼、填入名字用原形，订正原译文',
  },
  'ArmorKit.name': ['remixed', 'ArmorKit_Name'],
  'ArmorKit.info': {
    from: ['remixed', 'ArmorKit_Info'],
    edits: [
      [
        'Das Kit besteht aus kleinen Werkzeugen und Materialien. Jeder kann dieses verwenden um eine beliebige Rüstung in eine epische Rüstung aufzuwerten. Diese Rüstung behält ihre ursprünglichen Eigenschaften, ermöglicht aber ihrem Träger das Ausüben einer speziellen Klassentechnik. Es werden keine Fähigkeiten in Schneiderei, Lederverarbeitung und Schmiedekunst benötigt',
        'Mit diesem Set aus kleinen Werkzeugen und Materialien kann jeder eine beliebige Rüstung in eine „epische Rüstung“ verwandeln, die alle Eigenschaften der ursprünglichen Rüstung behält und ihrem Träger zudem eine besondere, von seiner Klasse abhängige Fähigkeit verleiht. Kenntnisse im Schneidern, in der Lederverarbeitung oder im Schmieden sind nicht nötig',
      ],
    ],
    reason: '订正原译文的错误，按术语对照表统一',
  },
  'Bomb.name': ['shattered', 'items.bombs.bomb.name'],
  'Bomb.killed': {
    own: '自译，未经母语者审校',
  },
  'Bomb.info': {
    own: '自译，未经母语者审校',
  },
  'DewVial.autoDrink': ['remixed', 'DewVial_AutoDrink'],
  'DewVial.collected': ['remixed', 'DewVial_Collected'],
  'DewVial.full': ['remixed', 'DewVial_Full'],
  'DewVial.empty': ['remixed', 'DewVial_Empty'],
  'DewVial.name': ['remixed', 'DewVial_Name'],
  'DewVial.info': {
    from: ['remixed', 'DewVial_Info'],
    edits: [['sie', 'ihn']],
    reason: '按评审意见订正拼写、标点、语法和误译',
  },
  'Dewdrop.name': ['shattered', 'items.dewdrop.name'],
  'Dewdrop.info': ['remixed', 'Dewdrop_Info'],
  'EquipableItem.unequipCursed': {
    from: ['remixed', 'EquipableItem_Unequip'],
    edits: [
      ['die verfluchte %s nicht entfernen', 'einen verfluchten Gegenstand nicht entfernen: {item}'],
    ],
    reason: '按术语对照表、统一称呼、填入名字用原形，订正原译文',
  },
  'Gold.name': ['shattered', 'items.gold.name'],
  'Gold.collect': ['remixed', 'Gold_Collect'],
  'Gold.pile': {
    own: '自译，未经母语者审校',
  },
  'Gold.one': {
    own: '自译，未经母语者审校',
  },
  'Heap.mimic': {
    from: ['remixed', 'Heap_Mimic'],
    edits: [['c', 'k']],
    reason: '按术语对照表、统一称呼、填入名字用原形，订正原译文',
  },
  'Honeypot.name': ['shattered', 'items.honeypot.name'],
  'Honeypot.info': {
    own: '自译，未经母语者审校',
  },
  'KindOfWeapon.equipCursed': {
    from: ['remixed', 'KindOfWeapon_EquipCursed'],
    edits: [
      ['du dein %s unfreiwillig festhälst', 'sich deine Hand unfreiwillig festkrallt: {item}'],
    ],
    reason: '按术语对照表、统一称呼、填入名字用原形，订正原译文',
  },
  'LloydsBeacon.preventing': {
    from: ['shattered', 'items.artifacts.lloydsbeacon.preventing'],
    edits: [['I', 'L']],
    reason: '按术语对照表、统一称呼、填入名字用原形，订正原译文',
  },
  'LloydsBeacon.creatures': {
    from: ['shattered', 'items.artifacts.lloydsbeacon.creatures'],
    edits: [['I', 'L']],
    reason: '按术语对照表、统一称呼、填入名字用原形，订正原译文',
  },
  'LloydsBeacon.set': ['shattered', 'items.artifacts.lloydsbeacon.return'],
  'LloydsBeacon.info': {
    from: ['remixed', 'LloidsBeacon_Info'],
    edits: [['r', 'rstab']],
    reason: '按术语对照表、统一称呼、填入名字用原形，订正原译文',
  },
  'LloydsBeacon.setAt': {
    from: ['shattered', 'items.artifacts.lloydsbeacon.desc_set'],
    edits: [
      [
        'Das Leuchtfeuer wurde irgendwo auf Ebene %d',
        '\n\nDas Leuchtfeuer wurde irgendwo auf Ebene {depth} des Dungeons',
      ],
    ],
    reason: '只差引号和空白；按术语对照表、统一称呼、填入名字用原形，订正原译文',
  },
  'LloydsBeacon.name': {
    from: ['shattered', 'items.artifacts.lloydsbeacon.name'],
    edits: [['I', 'L']],
    reason: '按术语对照表、统一称呼、填入名字用原形，订正原译文',
  },
  'TomeOfMastery.blinded': ['remixed', 'TomeOfMastery_Blinded'],
  'TomeOfMastery.mastery': ['remixed', 'WndChooseWay_Message'],
  'TomeOfMastery.decideLater': ['shattered', 'windows.wndchooseability.cancel'],
  'TomeOfMastery.remastery': {
    own: '自译，未经母语者审校',
  },
  'TomeOfMastery.ok': {
    own: '自译，未经母语者审校',
  },
  'TomeOfMastery.maybeLater': {
    own: '自译，未经母语者审校',
  },
  'TomeOfMastery.remasteryName': {
    own: '自译，未经母语者审校',
  },
  'TomeOfMastery.name': ['remixed', 'TomeOfMastery_Name'],
  'TomeOfMastery.info': {
    from: ['remixed', 'TomeOfMastery_Info'],
    edits: [
      [
        'getragene Lederbuch ist nicht sehr dick, aber du fühlst irgendwie, das du eine Menge davon erhalten kannst. Bedenke, dass es eine Weile dauert, bis du das Buch gelesen hast',
        'abgenutzte Lederbuch ist nicht besonders dick, aber du spürst irgendwie, dass du viel daraus lernen kannst. Bedenke jedoch, dass das Lesen eine Weile dauern kann',
      ],
    ],
    reason: '按评审意见订正拼写、标点、语法和误译',
  },
  'TomeOfMastery.chosen': {
    from: ['remixed', 'TomeOfMastery_Choose'],
    edits: [['ich entschieden den Weg des %s einzuschlagen', 'einen Weg gewählt: {way}']],
    reason: '按术语对照表、统一称呼、填入名字用原形，订正原译文',
  },
  'Torch.name': ['shattered', 'items.torch.name'],
  'Torch.info': {
    from: ['remixed', 'Torch_Info'],
    edits: [
      [
        'Dämonen Hallen, der für seine schlechte Beleuchtung bekannt ist.',
        'Dämonenhallen, die für ihre schlechte Beleuchtung bekannt sind.',
      ],
    ],
    reason: '按核对意见订正：不写死主角性别，订正误译、漏句和用词',
  },
  'Weightstone.selectWeapon': ['remixed', 'Weightstone_Select'],
  'Weightstone.fast': {
    from: ['remixed', 'Weightstone_Fast'],
    edits: [['Die Attribute vom %s wurden abgestimmt, es', '{item}: Gewicht angepasst, die Waffe']],
    reason: '按术语对照表、统一称呼、填入名字用原形，订正原译文',
  },
  'Weightstone.accurate': {
    from: ['remixed', 'Weightstone_Accurate'],
    edits: [['Die Attribute vom %s wurden abgestimmt, es', '{item}: Gewicht angepasst, die Waffe']],
    reason: '按术语对照表、统一称呼、填入名字用原形，订正原译文',
  },
  'Weightstone.choice': {
    from: ['remixed', 'Weightstone_WndChoice'],
    edits: [['Wie möchtest du dein %s', '{item}: Wie möchtest du']],
    reason: '按术语对照表、统一称呼、填入名字用原形，订正原译文',
  },
  'Weightstone.forSpeed': ['remixed', 'Weightstone_WndSpeed'],
  'Weightstone.forAccuracy': ['remixed', 'Weightstone_WndAccuracy'],
  'Weightstone.cancel': {
    from: ['remixed', 'Weightstone_WndCancel'],
    reason: '更高次序仓库里同一句英文用在别的东西上，不套用',
  },
  'Weightstone.name': ['remixed', 'Weightstone_Name'],
  'Weightstone.info': {
    from: ['remixed', 'Weightstone_Info'],
    edits: [
      [
        'Du kannst den Gewichtsstein dazu verwenden, eine deiner Waffen zu verschnellern oder dessen',
        'Mit einem Gewichtsstein kannst du deine Nahkampfwaffe ausbalancieren, um ihr Tempo oder ihre',
      ],
    ],
    reason: '按评审意见订正拼写、标点、语法和误译',
  },
  'Trade.sale': {
    own: '自译，未经母语者审校',
  },
  'Trade.buy': ['shattered', 'windows.wndtradeitem.buy'],
  'Trade.sell': ['shattered', 'windows.wndtradeitem.sell'],
  'Trade.sellOne': ['shattered', 'windows.wndtradeitem.sell_1'],
  'Trade.sellAll': ['shattered', 'windows.wndtradeitem.sell_all'],
  'Trade.cancel': ['shattered', 'items.stones.stoneofaugmentation$wndaugment.cancel'],
  'Trade.sold': {
    from: ['remixed', 'WndTradeItem_Sold'],
    edits: [['Du hast %1$s für %2$dg verkauft', 'Verkauft: {item} für {price}g']],
    reason: '按术语对照表、统一称呼、填入名字用原形，订正原译文',
  },
  'Trade.bought': {
    from: ['remixed', 'WndTradeItem_Bought'],
    edits: [['Du hast %1$s für %2$dg gekauft', 'Gekauft: {item} für {price}g']],
    reason: '按术语对照表、统一称呼、填入名字用原形，订正原译文',
  },
  'Trade.selectItem': ['remixed', 'Shopkeeper_Sell'],
} satisfies TranslationSources<typeof en>;
