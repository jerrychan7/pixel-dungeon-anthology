// 每条 fr 译文出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

// own 是没照抄的原因。
export default {
  'Hero.name': {
    from: ['shattered', 'actors.hero.hero.name'],
    edits: [['vou', 'héro']],
    reason: '按评审意见订正拼写、标点、语法和误译',
  },
  'Hero.levelUp': {
    from: ['remixed', 'Hero_LevelUp'],
    edits: [['r ', 'r ']],
    reason: '按评审意见订正拼写、标点、语法和误译',
  },
  'Hero.catchFire': {
    from: ['remixed', 'Hero_StaBurning'],
    edits: [['u ', 'u ']],
    reason: '按评审意见订正拼写、标点、语法和误译',
  },
  'Hero.paralysed': {
    from: ['remixed', 'Hero_StaParalysis'],
    edits: [['é ', 'é ']],
    reason: '按评审意见订正拼写、标点、语法和误译',
  },
  'Hero.poisoned': {
    from: ['remixed', 'Hero_StaPoison'],
    edits: [['é ', 'é ']],
    reason: '按评审意见订正拼写、标点、语法和误译',
  },
  'Hero.ooze': {
    own: '自译，未经母语者审校',
  },
  'Hero.cantMove': {
    from: ['shattered', 'actors.buffs.roots.heromsg'],
    edits: [['é ', 'é ']],
    reason: '按评审意见订正拼写、标点、语法和误译',
  },
  'Hero.weakened': {
    from: ['remixed', 'Hero_StaWeakness'],
    edits: [['i ', 'i ']],
    reason: '按评审意见订正拼写、标点、语法和误译',
  },
  'Hero.blinded': {
    from: ['remixed', 'Hero_StaBlindness'],
    edits: [['é ', 'é ']],
    reason: '按评审意见订正拼写、标点、语法和误译',
  },
  'Hero.furious': {
    from: ['remixed', 'Hero_StaFury'],
    edits: [['x ', 'x ']],
    reason: '按评审意见订正拼写、标点、语法和误译',
  },
  'Hero.furiousStatus': ['remixed', 'Hero_StaFurious'],
  'Hero.charmed': {
    from: ['shattered', 'actors.buffs.charm.heromsg'],
    edits: [['é ', 'é ']],
    reason: '按评审意见订正拼写、标点、语法和误译',
  },
  'Hero.crippled': {
    from: ['remixed', 'Hero_StaCripple'],
    edits: [['é ', 'é ']],
    reason: '按评审意见订正拼写、标点、语法和误译',
  },
  'Hero.bleeding': {
    from: ['remixed', 'Hero_StaBleeding'],
    edits: [['z ', 'z ']],
    reason: '按评审意见订正拼写、标点、语法和误译',
  },
  'Hero.spinning': {
    from: ['remixed', 'Hero_StaVertigo'],
    edits: [['s ', 's ']],
    reason: '按评审意见订正拼写、标点、语法和误译',
  },
  'Hero.leave': {
    from: ['remixed', 'Hero_Leave'],
    edits: [['simplement Remixed', 'facilement Pixel']],
    reason: '订正原译文的错误，按术语对照表统一',
  },
  'Hero.somethingElse': ['remixed', 'Hero_SomethingElse'],
  'Hero.lockedChest': ['remixed', 'Hero_LockedChest'],
  'Hero.lockedDoor': {
    from: ['shattered', 'actors.hero.hero.locked_door'],
    edits: [['.', '']],
    reason: '按评审意见订正拼写、标点、语法和误译',
  },
  'Hero.noticed': ['shattered', 'actors.hero.hero.noticed_smth'],
  'Hero.search': ['shattered', 'actors.hero.hero.search'],
  'Hero.newLevel': {
    own: '自译，未经母语者审校',
  },
  'Hero.youNowHave': {
    own: '自译，未经母语者审校',
  },
  'WndResurrect.message': {
    from: ['remixed', 'WndResurrect_Message'],
    edits: [
      [
        'vous recevez une chance de plus de finir ce donjon. La prendrez vous ',
        'on vous accorde une autre chance de vaincre ce donjon. La saisissez-vous ',
      ],
    ],
    reason: '订正原译文的错误，按术语对照表统一；按评审意见订正拼写、标点、语法和误译',
  },
  'WndResurrect.yes': {
    from: ['remixed', 'WndResurrect_Yes'],
    edits: [['i ', 'i ']],
    reason: '按评审意见订正拼写、标点、语法和误译',
  },
  'WndResurrect.no': ['remixed', 'WndResurrect_No'],
  'HeroClass.warrior': ['shattered', 'actors.hero.heroclass.warrior'],
  'HeroClass.warriorPerk1': ['remixed', 'HeroClass_WarPerks_0'],
  'HeroClass.warriorPerk2': {
    from: ['remixed', 'HeroClass_WarPerks_1'],
    edits: [
      [
        '"reforgée" pour améliorer une autre arme de mé',
        '« reforgée » pour améliorer une autre arme de mê',
      ],
    ],
    reason:
      '按术语对照表、统一称呼、填入名字用原形，订正原译文；按评审意见订正拼写、标点、语法和误译',
  },
  'HeroClass.warriorPerk3': ['remixed', 'HeroClass_WarPerks_2'],
  'HeroClass.warriorPerk4': ['remixed', 'HeroClass_WarPerks_3'],
  'HeroClass.warriorPerk5': {
    from: ['remixed', 'HeroClass_WarPerks_4'],
    edits: [['es potions de force sont identifiées', 'a potion de force est identifiée']],
    reason: '按术语对照表、统一称呼、填入名字用原形，订正原译文',
  },
  'HeroClass.mage': {
    own: '自译，未经母语者审校',
  },
  'HeroClass.magePerk1': {
    from: ['remixed', 'HeroClass_MagPerks_0'],
    edits: [['"désenchantée"', '« désenchantée »']],
    reason: '按评审意见订正拼写、标点、语法和误译',
  },
  'HeroClass.magePerk2': {
    from: ['remixed', 'HeroClass_MagPerks_1'],
    edits: [['ite', 'ite.']],
    reason: '按评审意见订正拼写、标点、语法和误译',
  },
  'HeroClass.magePerk3': {
    from: ['remixed', 'HeroClass_MagPerks_2'],
    edits: [
      [
        'Lorsque consommés, les aliments restaurent 1 charge de chaque baguette dans',
        'Chaque aliment consommé restaure 1 charge à toutes les baguettes de',
      ],
    ],
    reason: '按评审意见订正拼写、标点、语法和误译',
  },
  'HeroClass.magePerk4': {
    from: ['remixed', 'HeroClass_MagPerks_3'],
    edits: [['-à-', ' à ']],
    reason: '按评审意见订正拼写、标点、语法和误译',
  },
  'HeroClass.magePerk5': {
    from: ['remixed', 'HeroClass_MagPerks_5'],
    edits: [
      [
        "s Parchemins d'Identification sont identifiés",
        " parchemin d'identification est identifié",
      ],
    ],
    reason: '按术语对照表、统一称呼、填入名字用原形，订正原译文',
  },
  'HeroClass.rogue': ['shattered', 'actors.hero.heroclass.rogue'],
  'HeroClass.roguePerk1': {
    from: ['remixed', 'HeroClass_RogPerks_0'],
    edits: [['ténè', 'om']],
    reason: '按术语对照表、统一称呼、填入名字用原形，订正原译文',
  },
  'HeroClass.roguePerk2': ['remixed', 'HeroClass_RogPerks_1'],
  'HeroClass.roguePerk3': {
    from: ['remixed', 'HeroClass_RogPerks_2'],
    edits: [
      ["sont plus à l'aise avec les armures légères, ils", 'maîtrisent les armures légères et'],
    ],
    reason: '订正原译文的错误，按术语对照表统一',
  },
  'HeroClass.roguePerk4': ['remixed', 'HeroClass_RogPerks_3'],
  'HeroClass.roguePerk5': ['remixed', 'HeroClass_RogPerks_4'],
  'HeroClass.roguePerk6': {
    from: ['remixed', 'HeroClass_RogPerks_5'],
    edits: [
      [
        's parchemins de vision magique sont identifiés',
        ' parchemin de cartographie magique est identifié',
      ],
    ],
    reason: '按术语对照表、统一称呼、填入名字用原形，订正原译文',
  },
  'HeroClass.huntress': ['shattered', 'actors.hero.heroclass.huntress'],
  'HeroClass.huntressPerk1': ['remixed', 'HeroClass_HunPerks_0'],
  'HeroClass.huntressPerk2': ['remixed', 'HeroClass_HunPerks_1'],
  'HeroClass.huntressPerk3': {
    from: ['remixed', 'HeroClass_HunPerks_2'],
    edits: [['\\', '']],
    reason: '改自 remixed:HeroClass_HunPerks_2：去掉多出的反斜杠',
  },
  'HeroClass.huntressPerk4': {
    from: ['remixed', 'HeroClass_HunPerks_3'],
    edits: [['en buvant la', 'grâce aux perles de']],
    reason:
      '按术语对照表、统一称呼、填入名字用原形，订正原译文；按评审意见订正拼写、标点、语法和误译',
  },
  'HeroClass.huntressPerk5': ['remixed', 'HeroClass_HunPerks_4'],
  'HeroSubClass.gladiator': ['shattered', 'actors.hero.herosubclass.gladiator'],
  'HeroSubClass.gladiatorDesc': {
    from: ['remixed', 'HeroSubClass_DescGlad'],
    edits: [['mé', 'mê']],
    reason: '按评审意见订正拼写、标点、语法和误译',
  },
  'HeroSubClass.berserker': {
    from: ['remixed', 'HeroSubClass_NameBers'],
    edits: [['z', 's']],
    reason: '按译名表（remixed:HeroSubClass_NameBers）；按评审意见订正拼写、标点、语法和误译',
  },
  'HeroSubClass.berserkerDesc': {
    from: ['remixed', 'HeroSubClass_DescBers'],
    edits: [['z', 's']],
    reason: '按评审意见订正拼写、标点、语法和误译',
  },
  'HeroSubClass.warlock': ['shattered', 'actors.hero.herosubclass.warlock'],
  'HeroSubClass.warlockDesc': ['remixed', 'HeroSubClass_DescWarL'],
  'HeroSubClass.battlemage': ['shattered', 'actors.hero.herosubclass.battlemage'],
  'HeroSubClass.battlemageDesc': {
    from: ['remixed', 'HeroSubClass_DescBatM'],
    edits: [
      [
        ' sceptre à la main, le _Mage de bataille_ inflige des dégâts supplémentaires en fonction du nombre de charges du sceptre. Chaque attaque réussie restaure 1 charge à ce sceptr',
        'e baguette à la main, le _Mage de guerre_ inflige des dégâts supplémentaires selon le nombre de charges actuel. Chaque coup réussi restaure 1 charge à cette baguett',
      ],
    ],
    reason: '按术语对照表、统一称呼、填入名字用原形，订正原译文',
  },
  'HeroSubClass.assassin': {
    own: '自译，未经母语者审校',
  },
  'HeroSubClass.assassinDesc': ['remixed', 'HeroSubClass_DescAssa'],
  'HeroSubClass.freerunner': ['shattered', 'actors.hero.herosubclass.freerunner'],
  'HeroSubClass.freerunnerDesc': {
    from: ['remixed', 'HeroSubClass_DescFreR'],
    edits: [
      [
        'Coureur_ se déplace presque deux fois plus vite que la plupart des monstres. Quand il court, le cour',
        'Traceur_ se déplace presque deux fois plus vite que la plupart des monstres. Quand il court, le trac',
      ],
    ],
    reason: '按术语对照表、统一称呼、填入名字用原形，订正原译文',
  },
  'HeroSubClass.sniper': ['shattered', 'actors.hero.herosubclass.sniper'],
  'HeroSubClass.sniperDesc': {
    from: ['remixed', 'HeroSubClass_DescSnip'],
    edits: [
      [
        "es _Snipers_ sont capables de détecter les points faibles dans l'armure d'un ennemi, infligeant des dégats ignorant cette protection lors de l'utilisation d'armes",
        "a _Tireuse d'élite_ sait détecter les points faibles de l'armure ennemie et les ignorer quand elle utilise une arme",
      ],
    ],
    reason: '去掉仓库译文首尾的空格；按术语对照表、统一称呼、填入名字用原形，订正原译文',
  },
  'HeroSubClass.warden': ['shattered', 'actors.hero.herosubclass.warden'],
  'HeroSubClass.wardenDesc': {
    from: ['remixed', 'HeroSubClass_DescWard'],
    edits: [
      [
        'plus de rosée et des graines sur les plantes. Fouler des herbes haut',
        'des perles de rosée et les graines des plantes. Fouler les hautes herb',
      ],
    ],
    reason:
      '按术语对照表、统一称呼、填入名字用原形，订正原译文；按评审意见订正拼写、标点、语法和误译',
  },
  'Backpack.name': ['shattered', 'items.bags.bag.name'],
} satisfies TranslationSources<typeof en>;
