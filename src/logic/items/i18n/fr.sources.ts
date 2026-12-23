// 每条译文出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

// 第三项是取用时去掉的后缀。own 是没照抄的原因。
export default {
  'Item.packFull': {
    from: ['remixed', 'Item_PackFull'],
    edits: [["Vous n'avez plus de place pour %s", 'Plus de place dans votre sac pour : {item}']],
    reason:
      '按术语对照表、统一称呼、填入名字用原形，订正原译文；按评审意见订正拼写、标点、语法和误译',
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
        'des artefacts d\'origine inconnue. On dit que l\'amulette est capable de satisfaire tous les souhaits si la volonté de son porteur est suffisante pour la "persuader" de le faire',
        "artefact connu d'origine inconnue. On dit qu'elle peut exaucer n'importe quel souhait si la volonté de son propriétaire est assez forte pour l'en « persuader »",
      ],
    ],
    reason: '订正原译文的错误，按术语对照表统一；按评审意见订正拼写、标点、语法和误译',
  },
  'Ankh.name': ['shattered', 'items.ankh.name'],
  'Ankh.info': {
    from: ['remixed', 'Ankh_Info'],
    edits: [
      [
        "cien symbole d'immortalité offre la vie après la mort. La résurrection implique cependant la perte de tous les objets non-équipé",
        "tique symbole d'immortalité accorde le pouvoir de revenir à la vie après la mort. Lors de la résurrection, tous les objets non équipés sont perdu",
      ],
    ],
    reason: '订正原译文的错误，按术语对照表统一',
  },
  'ArmorKit.selectArmor': ['remixed', 'ArmorKit_SelectArmor'],
  'ArmorKit.upgraded': {
    from: ['remixed', 'ArmorKit_Upgraded'],
    edits: [
      [
        'Vous utilisez votre kit pour améliorer votre %s',
        'Kit pour armure utilisé. Objet amélioré : {item}.',
      ],
    ],
    reason:
      '按术语对照表、统一称呼、填入名字用原形，订正原译文；按评审意见订正拼写、标点、语法和误译',
  },
  'ArmorKit.name': ['remixed', 'ArmorKit_Name'],
  'ArmorKit.info': {
    from: ['remixed', 'ArmorKit_Info'],
    edits: [
      [
        "Utiliser cet ensemble de petits outils et matériaux permet à quiconque de transformer n'importe quelle armure en \"armure épique\" qui gardera les propriétés de l'armure originale, mais offrira à son porteur une capacité spéciale en fonction de sa classe. Aucune compétence de couture, de travail du cuir, ou de forge n'est requise",
        "Avec ce kit de petits outils et matériaux, n'importe qui peut transformer n'importe quelle armure en « armure épique », qui conserve toutes les propriétés de l'originale et donne en plus à son porteur une capacité spéciale selon sa classe. Aucun talent de couture, de travail du cuir ou de forge n'est requis",
      ],
    ],
    reason: '订正原译文的错误，按术语对照表统一；按评审意见订正拼写、标点、语法和误译',
  },
  'Bomb.name': ['shattered', 'items.bombs.bomb.name'],
  'Bomb.killed': {
    own: '自译，未经母语者审校',
  },
  'Bomb.info': {
    own: '自译，未经母语者审校',
  },
  'DewVial.autoDrink': ['remixed', 'DewVial_AutoDrink'],
  'DewVial.collected': {
    from: ['remixed', 'DewVial_Collected'],
    edits: [['rosée dans le pot', 'perle de rosée dans le pot à rosée']],
    reason: '按术语对照表、统一称呼、填入名字用原形，订正原译文',
  },
  'DewVial.full': {
    from: ['remixed', 'DewVial_Full'],
    edits: [['n ', 'n ']],
    reason: '按评审意见订正拼写、标点、语法和误译',
  },
  'DewVial.empty': {
    from: ['remixed', 'DewVial_Empty'],
    edits: [['de ', 'de ']],
    reason: '按评审意见订正拼写、标点、语法和误译',
  },
  'DewVial.name': ['remixed', 'DewVial_Name'],
  'DewVial.info': ['remixed', 'DewVial_Info'],
  'Dewdrop.name': ['shattered', 'items.dewdrop.name'],
  'Dewdrop.info': {
    from: ['remixed', 'Dewdrop_Info'],
    edits: [['goutt', 'perl']],
    reason: '按术语对照表、统一称呼、填入名字用原形，订正原译文',
  },
  'EquipableItem.unequipCursed': {
    from: ['remixed', 'EquipableItem_Unequip'],
    edits: [
      [
        'Vous ne pouvez pas enlever la %s maudite ',
        'Impossible de retirer un objet maudit : {item} ',
      ],
    ],
    reason:
      '按术语对照表、统一称呼、填入名字用原形，订正原译文；按评审意见订正拼写、标点、语法和误译',
  },
  'Gold.name': ['shattered', 'items.gold.name'],
  'Gold.collect': {
    from: ['remixed', 'Gold_Collect'],
    edits: [
      [
        "Collectez les pièces d'or pour les dépenser aux marchés plus tard",
        "Ramassez des pièces d'or pour les dépenser plus tard dans une boutique",
      ],
    ],
    reason: '按评审意见订正拼写、标点、语法和误译',
  },
  'Gold.pile': {
    own: '自译，未经母语者审校',
  },
  'Gold.one': {
    own: '自译，未经母语者审校',
  },
  'Heap.mimic': {
    from: ['remixed', 'Heap_Mimic'],
    edits: [['ophrys ', 'mimique ']],
    reason:
      '按术语对照表、统一称呼、填入名字用原形，订正原译文；按评审意见订正拼写、标点、语法和误译',
  },
  'Honeypot.name': ['shattered', 'items.honeypot.name'],
  'Honeypot.info': {
    own: '自译，未经母语者审校',
  },
  'KindOfWeapon.equipCursed': {
    from: ['remixed', 'KindOfWeapon_EquipCursed'],
    edits: [[' sur votre %s', ' : {item}.']],
    reason:
      '按术语对照表、统一称呼、填入名字用原形，订正原译文；按评审意见订正拼写、标点、语法和误译',
  },
  'LloydsBeacon.preventing': {
    from: ['shattered', 'items.artifacts.lloydsbeacon.preventing'],
    edits: [['d ', 'd ']],
    reason: '按评审意见订正拼写、标点、语法和误译',
  },
  'LloydsBeacon.creatures': ['shattered', 'items.artifacts.lloydsbeacon.creatures'],
  'LloydsBeacon.set': ['shattered', 'items.artifacts.lloydsbeacon.return'],
  'LloydsBeacon.info': {
    from: ['remixed', 'LloidsBeacon_Info'],
    edits: [[' l', ' L']],
    reason: '按术语对照表、统一称呼、填入名字用原形，订正原译文',
  },
  'LloydsBeacon.setAt': {
    from: ['shattered', 'items.artifacts.lloydsbeacon.desc_set'],
    edits: [
      [
        'Cette balise a été réglée quelque part dans le niveau %d de Pixel Dunge',
        "\n\nCette balise a été réglée quelque part à l'étage {depth} du donj",
      ],
    ],
    reason: '只差引号和空白；按术语对照表、统一称呼、填入名字用原形，订正原译文',
  },
  'LloydsBeacon.name': ['shattered', 'items.artifacts.lloydsbeacon.name'],
  'TomeOfMastery.blinded': ['remixed', 'TomeOfMastery_Blinded'],
  'TomeOfMastery.mastery': {
    from: ['remixed', 'WndChooseWay_Message'],
    edits: [['s ', 's ']],
    reason: '按评审意见订正拼写、标点、语法和误译',
  },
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
    edits: [['es ', 'es-']],
    reason: '按评审意见订正拼写、标点、语法和误译',
  },
  'TomeOfMastery.chosen': {
    from: ['remixed', 'TomeOfMastery_Choose'],
    edits: [['la voie du %s ', 'votre voie : {way} ']],
    reason:
      '按术语对照表、统一称呼、填入名字用原形，订正原译文；按评审意见订正拼写、标点、语法和误译',
  },
  'Torch.name': ['shattered', 'items.torch.name'],
  'Torch.info': ['remixed', 'Torch_Info'],
  'Weightstone.selectWeapon': ['remixed', 'Weightstone_Select'],
  'Weightstone.fast': {
    from: ['remixed', 'Weightstone_Fast'],
    edits: [
      [
        'Vous équilibrez votre %s pour la rendre plus rapid',
        '{item} : équilibrage réussi, plus de vitess',
      ],
    ],
    reason:
      '按术语对照表、统一称呼、填入名字用原形，订正原译文；按评审意见订正拼写、标点、语法和误译',
  },
  'Weightstone.accurate': {
    from: ['remixed', 'Weightstone_Accurate'],
    edits: [
      [
        'Vous équilibrez votre %s pour la rendre plus précis',
        '{item} : équilibrage réussi, plus de précision',
      ],
    ],
    reason:
      '按术语对照表、统一称呼、填入名字用原形，订正原译文；按评审意见订正拼写、标点、语法和误译',
  },
  'Weightstone.choice': {
    from: ['remixed', 'Weightstone_WndChoice'],
    edits: [['Comment voulez vous équilibrer votre %s ', "{item} : comment l'équilibrer "]],
    reason:
      '按术语对照表、统一称呼、填入名字用原形，订正原译文；按评审意见订正拼写、标点、语法和误译',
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
    edits: [['mé', 'mê']],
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
    edits: [['ous avez vendu votre %1$s pour %2$d', 'endu : {item} pour {price}']],
    reason:
      '按术语对照表、统一称呼、填入名字用原形，订正原译文；按评审意见订正拼写、标点、语法和误译',
  },
  'Trade.bought': {
    from: ['remixed', 'WndTradeItem_Bought'],
    edits: [['Vous avez acheté %1$s pour %2$d', 'Acheté : {item} pour {price}']],
    reason:
      '按术语对照表、统一称呼、填入名字用原形，订正原译文；按评审意见订正拼写、标点、语法和误译',
  },
  'Trade.selectItem': ['remixed', 'Shopkeeper_Sell'],
} satisfies TranslationSources<typeof en>;
