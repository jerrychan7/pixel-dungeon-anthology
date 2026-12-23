// 每条译文出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

// 第三项是取用时去掉的后缀。own 是没照抄的原因。
export default {
  'Scroll.blinded': ['shattered', 'items.scrolls.scroll.blinded'],
  'Scroll.unknownName': {
    from: ['remixed', 'Scroll_Name'],
    reason: '只差引号和空白',
  },
  'Scroll.unknownInfo': {
    from: ['remixed', 'Scroll_Info'],
    reason: '只差引号和空白',
  },
  'InventoryScroll.warning': ['remixed', 'InventoryScroll_Warning'],
  'InventoryScroll.yes': ['shattered', 'items.scrolls.inventoryscroll.yes'],
  'InventoryScroll.no': ['shattered', 'items.scrolls.inventoryscroll.no'],
  'InventoryScroll.title': ['remixed', 'InventoryScroll_Title'],
  'ScrollOfChallenge.name': ['remixed', 'ScrollOfChallenge_Name'],
  'ScrollOfChallenge.roar': {
    from: ['remixed', 'ScrollOfChallenge_Info1'],
    edits: [[' dessen Echo die Umgebung ', ', dessen Echo den ganzen Dungeon er']],
    reason: '按术语对照表、统一称呼、填入名字用原形，订正原译文',
  },
  'ScrollOfChallenge.info': ['remixed', 'ScrollOfChallenge_Info'],
  'ScrollOfEnchantment.glows': {
    own: '自译，未经母语者审校',
  },
  'ScrollOfEnchantment.name': {
    own: '自译，未经母语者审校',
  },
  'ScrollOfEnchantment.title': {
    own: '自译，未经母语者审校',
  },
  'ScrollOfEnchantment.info': {
    own: '自译，未经母语者审校',
  },
  'ScrollOfIdentify.name': ['shattered', 'items.scrolls.scrollofidentify.name'],
  'ScrollOfIdentify.title': ['remixed', 'ScrollOfIdentify_InvTitle'],
  'ScrollOfIdentify.itIs': {
    from: ['remixed', 'ScrollOfIdentify_Info1'],
    edits: [['Es ist ein(e) %s', 'Identifiziert: {item}']],
    reason: '按术语对照表、统一称呼、填入名字用原形，订正原译文',
  },
  'ScrollOfIdentify.info': ['remixed', 'ScrollOfIdentify_Info'],
  'ScrollOfLullaby.name': ['shattered', 'items.scrolls.scrolloflullaby.name'],
  'ScrollOfLullaby.melody': ['remixed', 'ScrollOfLullaby_Info1'],
  'ScrollOfLullaby.one': {
    own: '自译，未经母语者审校',
  },
  'ScrollOfLullaby.many': ['remixed', 'ScrollOfLullaby_Info3'],
  'ScrollOfLullaby.info': ['remixed', 'ScrollOfLullaby_Info'],
  'ScrollOfMagicMapping.layout': ['shattered', 'items.scrolls.scrollofmagicmapping.layout'],
  'ScrollOfMagicMapping.name': ['shattered', 'items.scrolls.scrollofmagicmapping.name'],
  'ScrollOfMagicMapping.info': ['shattered', 'items.scrolls.scrollofmagicmapping.desc'],
  'ScrollOfMirrorImage.name': ['shattered', 'items.scrolls.scrollofmirrorimage.name'],
  'ScrollOfMirrorImage.info': ['remixed', 'ScrollOfMirrorImage_Info'],
  'ScrollOfPsionicBlast.name': {
    from: ['remixed', 'ScrollOfPsionicBlast_Name'],
    reason: '更高次序仓库里同一句英文用在别的东西上，不套用',
  },
  'ScrollOfPsionicBlast.info': ['remixed', 'ScrollOfPsionicBlast_Info'],
  'ScrollOfRecharging.name': ['shattered', 'items.scrolls.scrollofrecharging.name'],
  'ScrollOfRecharging.nothing': ['remixed', 'ScrollOfRecharging_Info2'],
  'ScrollOfRecharging.info': {
    from: ['remixed', 'ScrollOfRecharging_Info'],
    edits: [
      [
        'Magische Energie, die in diesem Pergament gebunden ist, wird, wenn sie freigelassen wird, alle Stäbe des Leser wieder A',
        'magische Energie, die in diesem Pergament gebunden ist, wird, wenn sie freigelassen wird, alle Zauberstäbe des Lesers wieder a',
      ],
    ],
    reason: '按术语对照表、统一称呼、填入名字用原形，订正原译文',
  },
  'ScrollOfRecharging.charged.one': {
    from: ['remixed', 'ScrollOfRecharging_Info1a'],
    edits: [['S', 'Zaubers']],
    reason: '按术语对照表、统一称呼、填入名字用原形，订正原译文',
  },
  'ScrollOfRecharging.charged.other': {
    from: ['remixed', 'ScrollOfRecharging_Info1b'],
    edits: [['S', 'Zaubers']],
    reason: '按术语对照表、统一称呼、填入名字用原形，订正原译文',
  },
  'ScrollOfRemoveCurse.cleansed': ['remixed', 'ScrollOfRemoveCurse_Proced'],
  'ScrollOfRemoveCurse.notCleansed': ['remixed', 'ScrollOfRemoveCurse_NoProced'],
  'ScrollOfRemoveCurse.name': ['shattered', 'items.scrolls.scrollofremovecurse.name'],
  'ScrollOfRemoveCurse.info': ['remixed', 'ScrollOfRemoveCurse_Info'],
  'ScrollOfTeleportation.teleported': ['shattered', 'items.scrolls.scrollofteleportation.tele'],
  'ScrollOfTeleportation.noTeleport': {
    from: ['remixed', 'ScrollOfTeleportation_NoTeleport'],
    edits: [['T', 't']],
    reason: '按术语对照表、统一称呼、填入名字用原形，订正原译文',
  },
  'ScrollOfTeleportation.name': ['shattered', 'items.scrolls.scrollofteleportation.name'],
  'ScrollOfTeleportation.info': {
    from: ['remixed', 'ScrollOfTeleportation_Info'],
    edits: [['s momentanen Levels T', 'r aktuellen Ebene dieses Dungeons t']],
    reason: '按术语对照表、统一称呼、填入名字用原形，订正原译文',
  },
  'ScrollOfTerror.name': ['shattered', 'items.scrolls.scrollofterror.name'],
  'ScrollOfTerror.flash': {
    from: ['shattered', 'items.scrolls.scrollofterror.none'],
    edits: [['en', '']],
    reason: '按术语对照表、统一称呼、填入名字用原形，订正原译文',
  },
  'ScrollOfTerror.one': {
    from: ['shattered', 'items.scrolls.scrollofterror.one'],
    edits: [['en helles, rotes Licht aus und %s', ' helles, rotes Licht aus: {name}']],
    reason: '按术语对照表、统一称呼、填入名字用原形，订正原译文',
  },
  'ScrollOfTerror.many': {
    from: ['shattered', 'items.scrolls.scrollofterror.many'],
    edits: [['en', '']],
    reason: '按术语对照表、统一称呼、填入名字用原形，订正原译文',
  },
  'ScrollOfTerror.info': ['remixed', 'ScrollOfTerror_Info'],
  'ScrollOfUpgrade.looksBetter': {
    from: ['remixed', 'ScrollOfUpgrade_LooksBetter'],
    edits: [['Dein/e %s', '{item}']],
    reason: '按术语对照表、统一称呼、填入名字用原形，订正原译文',
  },
  'ScrollOfUpgrade.name': ['shattered', 'items.scrolls.scrollofupgrade.name'],
  'ScrollOfUpgrade.title': ['remixed', 'ScrollOfUpgrade_InvTitle'],
  'ScrollOfUpgrade.info': {
    from: ['remixed', 'ScrollOfUpgrade_Info'],
    edits: [
      [
        'r Zettel wird einen einzelnen Gegenstand verbessern und erhöht dessen Qualität. Ein Stab wird stärker und kann öfters genutzt werden, eine Waffe wird mehr Schaden machen und trifft häufiger, eine Rüstung wird mehr Treffer abhalten oder der Effekt eines Ringes wird verstärkt werden. Waffen und Rüstungen brauchen weniger Kraft um getragen zu werden und eventuelle Flüche werden',
        ' Schriftrolle wird einen einzelnen Gegenstand verbessern und dessen Qualität erhöhen. Ein Stab wird stärker und kann öfters genutzt werden, eine Waffe wird mehr Schaden machen und trifft häufiger, eine Rüstung wird mehr Treffer abhalten oder der Effekt eines Ringes wird verstärkt werden. Waffen und Rüstungen brauchen weniger Kraft um getragen zu werden und jeder Fluch wird',
      ],
    ],
    reason: '按术语对照表、统一称呼、填入名字用原形，订正原译文',
  },
  'ScrollOfWipeOut.blinded': ['shattered', 'items.scrolls.scroll.blinded'],
  'ScrollOfWipeOut.name': {
    own: '自译，未经母语者审校',
  },
  'ScrollOfWipeOut.info': {
    own: '自译，未经母语者审校',
  },
} satisfies TranslationSources<typeof en>;
