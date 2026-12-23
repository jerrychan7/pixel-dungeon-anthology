// 每条 fr 译文出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

// own 是没照抄的原因。
export default {
  'Hero.name': ['shattered', 'actors.hero.hero.name'],
  'Hero.levelUp': ['remixed', 'Hero_LevelUp'],
  'Hero.catchFire': ['remixed', 'Hero_StaBurning'],
  'Hero.paralysed': ['remixed', 'Hero_StaParalysis'],
  'Hero.poisoned': ['remixed', 'Hero_StaPoison'],
  'Hero.ooze': {
    own: '自译，未经母语者审校',
  },
  'Hero.cantMove': ['shattered', 'actors.buffs.roots.heromsg'],
  'Hero.weakened': ['remixed', 'Hero_StaWeakness'],
  'Hero.blinded': ['remixed', 'Hero_StaBlindness'],
  'Hero.furious': ['remixed', 'Hero_StaFury'],
  'Hero.furiousStatus': ['remixed', 'Hero_StaFurious'],
  'Hero.charmed': ['shattered', 'actors.buffs.charm.heromsg'],
  'Hero.crippled': ['remixed', 'Hero_StaCripple'],
  'Hero.bleeding': ['remixed', 'Hero_StaBleeding'],
  'Hero.spinning': ['remixed', 'Hero_StaVertigo'],
  'Hero.leave': {
    from: ['remixed', 'Hero_Leave'],
    edits: [['simplement Remixed', 'facilement Pixel']],
    reason: '订正原译文的错误，按术语对照表统一',
  },
  'Hero.somethingElse': ['remixed', 'Hero_SomethingElse'],
  'Hero.lockedChest': ['remixed', 'Hero_LockedChest'],
  'Hero.lockedDoor': ['shattered', 'actors.hero.hero.locked_door'],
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
        'vous recevez une chance de plus de finir ce donjon. La prendrez ',
        'on vous accorde une autre chance de vaincre ce donjon. La saisissez-',
      ],
    ],
    reason: '订正原译文的错误，按术语对照表统一',
  },
  'WndResurrect.yes': ['remixed', 'WndResurrect_Yes'],
  'WndResurrect.no': ['remixed', 'WndResurrect_No'],
  'HeroClass.warrior': ['shattered', 'actors.hero.heroclass.warrior'],
  'HeroClass.warriorPerk1': ['remixed', 'HeroClass_WarPerks_0'],
  'HeroClass.warriorPerk2': {
    from: ['remixed', 'HeroClass_WarPerks_1'],
    edits: [[' mé', ' mê']],
    reason: '按术语对照表、统一称呼、填入名字用原形，订正原译文',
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
  'HeroClass.magePerk1': ['remixed', 'HeroClass_MagPerks_0'],
  'HeroClass.magePerk2': ['remixed', 'HeroClass_MagPerks_1'],
  'HeroClass.magePerk3': ['remixed', 'HeroClass_MagPerks_2'],
  'HeroClass.magePerk4': ['remixed', 'HeroClass_MagPerks_3'],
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
    edits: [['en buvant la', 'avec la perle de']],
    reason: '按术语对照表、统一称呼、填入名字用原形，订正原译文',
  },
  'HeroClass.huntressPerk5': ['remixed', 'HeroClass_HunPerks_4'],
  'HeroSubClass.gladiator': ['shattered', 'actors.hero.herosubclass.gladiator'],
  'HeroSubClass.gladiatorDesc': ['remixed', 'HeroSubClass_DescGlad'],
  'HeroSubClass.berserker': {
    from: ['remixed', 'HeroSubClass_NameBers'],
    reason: '按译名表（remixed:HeroSubClass_NameBers）',
  },
  'HeroSubClass.berserkerDesc': ['remixed', 'HeroSubClass_DescBers'],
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
        'la perle de rosée et les graines des plantes. Fouler les hautes herb',
      ],
    ],
    reason: '按术语对照表、统一称呼、填入名字用原形，订正原译文',
  },
  'Backpack.name': ['shattered', 'items.bags.bag.name'],
} satisfies TranslationSources<typeof en>;
