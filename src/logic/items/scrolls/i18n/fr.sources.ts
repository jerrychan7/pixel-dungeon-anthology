// 每条译文出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

// 第三项是取用时去掉的后缀。own 是没照抄的原因。
export default {
  'Scroll.blinded': { own: '原译文不能直接用；自译，未经母语者审校' },
  'Scroll.unknownName': {
    from: ['remixed', 'Scroll_Name'],
    edits: [['\\', '"']],
    reason: '改过字',
  },
  'Scroll.unknownInfo': {
    from: ['remixed', 'Scroll_Info'],
    edits: [
      [
        '%s. Qui sait ce que ça fera une fois lu à voix haute ',
        '{rune}. Qui sait ce que ça fera une fois lu à voix haute ',
      ],
    ],
    reason: '按评审意见订正拼写、标点、语法和误译',
  },
  'InventoryScroll.warning': {
    from: ['remixed', 'InventoryScroll_Warning'],
    edits: [
      [
        " vous vraiment annuler l'effet de ce parchemin ? Il sera consumé de toutes façons",
        "-vous vraiment annuler l'utilisation de ce parchemin ? Il sera consumé de toute façon",
      ],
    ],
    reason: '按评审意见订正拼写、标点、语法和误译',
  },
  'InventoryScroll.yes': {
    from: ['shattered', 'items.scrolls.inventoryscroll.yes'],
    edits: [['je suis sûr', 'vraiment']],
    reason: '按核对意见订正：不写死主角性别，订正误译、漏句和用词',
  },
  'InventoryScroll.no': ['shattered', 'items.scrolls.inventoryscroll.no'],
  'InventoryScroll.title': {
    from: ['remixed', 'InventoryScroll_Title'],
    reason: '更高次序仓库里同一句英文用在别的东西上，不套用',
  },
  'ScrollOfChallenge.name': {
    from: ['remixed', 'ScrollOfChallenge_Name'],
    reason: '更高次序仓库里同一句英文用在别的东西上，不套用',
  },
  'ScrollOfChallenge.roar': {
    from: ['remixed', 'ScrollOfChallenge_Info1'],
    edits: [["sur tout l'étage ", 'dans tout le donjon ']],
    reason:
      '按术语对照表、统一称呼、填入名字用原形，订正原译文；按评审意见订正拼写、标点、语法和误译',
  },
  'ScrollOfChallenge.info': {
    from: ['remixed', 'ScrollOfChallenge_Info'],
    edits: [
      [
        'Quand il est lu à voix haute, ce parchemin va pousser un rugissement de défi qui réveillera tous les monstres et les attirer vers le',
        'Lu à voix haute, ce parchemin pousse un rugissement de défi qui réveille tous les monstres et leur révèle la position du',
      ],
    ],
    reason: '按评审意见订正拼写、标点、语法和误译',
  },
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
    edits: [["C'est %s", 'Identification : {item}']],
    reason:
      '按术语对照表、统一称呼、填入名字用原形，订正原译文；按评审意见订正拼写、标点、语法和误译',
  },
  'ScrollOfIdentify.info': ['remixed', 'ScrollOfIdentify_Info'],
  'ScrollOfLullaby.name': ['shattered', 'items.scrolls.scrolloflullaby.name'],
  'ScrollOfLullaby.melody': ['remixed', 'ScrollOfLullaby_Info1'],
  'ScrollOfLullaby.one': {
    from: ['remixed', 'ScrollOfLullaby_Info2'],
    edits: [[" et le %s s'endort ", " : {name} s'endort "]],
    reason:
      '按术语对照表、统一称呼、填入名字用原形，订正原译文；按评审意见订正拼写、标点、语法和误译',
  },
  'ScrollOfLullaby.many': {
    from: ['remixed', 'ScrollOfLullaby_Info3'],
    edits: [['nt ', 'nt ']],
    reason: '按评审意见订正拼写、标点、语法和误译',
  },
  'ScrollOfLullaby.info': ['remixed', 'ScrollOfLullaby_Info'],
  'ScrollOfMagicMapping.layout': {
    from: ['shattered', 'items.scrolls.scrollofmagicmapping.layout'],
    edits: [['du niveau', "de l'étage"]],
    reason: '按术语对照表统一楼层的叫法，和角色、物品的等级分开',
  },
  'ScrollOfMagicMapping.name': ['shattered', 'items.scrolls.scrollofmagicmapping.name'],
  'ScrollOfMagicMapping.info': {
    from: ['shattered', 'items.scrolls.scrollofmagicmapping.desc'],
    edits: [['du niveau', "de l'étage"]],
    reason: '按术语对照表统一楼层的叫法，和角色、物品的等级分开',
  },
  'ScrollOfMirrorImage.name': ['shattered', 'items.scrolls.scrollofmirrorimage.name'],
  'ScrollOfMirrorImage.info': {
    from: ['remixed', 'ScrollOfMirrorImage_Info'],
    edits: [['rs', 'r']],
    reason: '按评审意见订正拼写、标点、语法和误译',
  },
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
        ' , une fois relâché, recharger complètement tous les sceptr',
        ', une fois relâché, recharger complètement toutes les baguett',
      ],
    ],
    reason: '按术语对照表、统一称呼、填入名字用原形，订正原译文',
  },
  'ScrollOfRecharging.charged.one': {
    from: ['remixed', 'ScrollOfRecharging_Info1a'],
    edits: [[', rechargeant votre sceptr', 's, rechargeant votre baguett']],
    reason: '原译漏了复数的 s；按术语对照表、统一称呼、填入名字用原形，订正原译文',
  },
  'ScrollOfRecharging.charged.other': {
    from: ['remixed', 'ScrollOfRecharging_Info1b'],
    edits: [['sceptr', 'baguett']],
    reason: '按术语对照表、统一称呼、填入名字用原形，订正原译文',
  },
  'ScrollOfRemoveCurse.cleansed': ['remixed', 'ScrollOfRemoveCurse_Proced'],
  'ScrollOfRemoveCurse.notCleansed': ['remixed', 'ScrollOfRemoveCurse_NoProced'],
  'ScrollOfRemoveCurse.name': ['shattered', 'items.scrolls.scrollofremovecurse.name'],
  'ScrollOfRemoveCurse.info': {
    from: ['remixed', 'ScrollOfRemoveCurse_Info'],
    edits: [
      [
        "va extirper instantanément toutes les malédictions qui pourraient empêcher le lecteur d'enlever certains objets maudits",
        "retire instantanément de l'arme, de l'armure, des anneaux et des objets portés par le lecteur tout enchantement maléfique qui l'empêcherait de les enlever",
      ],
    ],
    reason: '按术语对照表、统一称呼、填入名字用原形，订正原译文',
  },
  'ScrollOfTeleportation.teleported': {
    from: ['shattered', 'items.scrolls.scrollofteleportation.tele'],
    edits: [["Vous avez été téléporté en un clin d'œil", "En un clin d'œil, vous voilà"]],
    reason: '按核对意见订正：不写死主角性别，订正误译、漏句和用词',
  },
  'ScrollOfTeleportation.noTeleport': {
    from: ['remixed', 'ScrollOfTeleportation_NoTeleport'],
    edits: [['n ', 'n ']],
    reason: '按评审意见订正拼写、标点、语法和误译',
  },
  'ScrollOfTeleportation.name': ['shattered', 'items.scrolls.scrollofteleportation.name'],
  'ScrollOfTeleportation.info': {
    from: ['remixed', 'ScrollOfTeleportation_Info'],
    edits: [['ge', 'ge du donjon']],
    reason: '按术语对照表、统一称呼、填入名字用原形，订正原译文',
  },
  'ScrollOfTerror.name': ['shattered', 'items.scrolls.scrollofterror.name'],
  'ScrollOfTerror.flash': ['shattered', 'items.scrolls.scrollofterror.none'],
  'ScrollOfTerror.one': {
    from: ['shattered', 'items.scrolls.scrollofterror.one'],
    edits: [[' et le/la %s fuit ', ' : {name} prend la fuite ']],
    reason:
      '按术语对照表、统一称呼、填入名字用原形，订正原译文；按评审意见订正拼写、标点、语法和误译',
  },
  'ScrollOfTerror.many': {
    from: ['shattered', 'items.scrolls.scrollofterror.many'],
    edits: [['ent ', 'ent ']],
    reason: '按评审意见订正拼写、标点、语法和误译',
  },
  'ScrollOfTerror.info': ['remixed', 'ScrollOfTerror_Info'],
  'ScrollOfUpgrade.looksBetter': {
    from: ['remixed', 'ScrollOfUpgrade_LooksBetter'],
    edits: [["votre %s a l'air mieux", '{item} a meilleure allure']],
    reason: '按术语对照表、统一称呼、填入名字用原形，订正原译文',
  },
  'ScrollOfUpgrade.name': ['shattered', 'items.scrolls.scrollofupgrade.name'],
  'ScrollOfUpgrade.title': ['remixed', 'ScrollOfUpgrade_InvTitle'],
  'ScrollOfUpgrade.info': {
    from: ['remixed', 'ScrollOfUpgrade_Info'],
    edits: [
      [
        " sceptre sera plus puissant et aura plus de charges; une arme infligera plus de dommages et atteindra plus souvent sa cible; une armure résistera à plus de coups; l'effet dune bague",
        "e baguette sera plus puissante et aura plus de charges ; une arme infligera plus de dommages et atteindra plus souvent sa cible ; une armure résistera à plus de coups ; l'effet d'un anneau",
      ],
    ],
    reason:
      '按术语对照表、统一称呼、填入名字用原形，订正原译文；按评审意见订正拼写、标点、语法和误译',
  },
  'ScrollOfWipeOut.blinded': { own: '原译文不能直接用；自译，未经母语者审校' },
  'ScrollOfWipeOut.name': {
    own: '自译，未经母语者审校',
  },
  'ScrollOfWipeOut.info': {
    own: '自译，未经母语者审校',
  },
} satisfies TranslationSources<typeof en>;
