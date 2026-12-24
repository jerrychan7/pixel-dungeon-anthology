// 每条 de 译文出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

// own 是没照抄的原因。
export default {
  'Hero.name': {
    from: ['shattered', 'actors.hero.hero.name'],
    edits: [['du', 'Held']],
    reason: '按评审意见订正拼写、标点、语法和误译',
  },
  'Hero.levelUp': {
    from: ['shattered', 'actors.hero.hero.level_up'],
    edits: [['Level Up', 'Stufe gestiegen']],
    reason: '按术语对照表、统一称呼、填入名字用原形，订正原译文',
  },
  'Hero.catchFire': ['shattered', 'actors.buffs.burning.heromsg'],
  'Hero.paralysed': ['remixed', 'Hero_StaParalysis'],
  'Hero.poisoned': ['remixed', 'Hero_StaPoison'],
  'Hero.ooze': ['remixed', 'Hero_StaOoze'],
  'Hero.cantMove': ['remixed', 'Hero_StaRoots'],
  'Hero.weakened': ['remixed', 'Hero_StaWeakness'],
  'Hero.blinded': ['remixed', 'Hero_StaBlindness'],
  'Hero.furious': ['remixed', 'Hero_StaFury'],
  'Hero.furiousStatus': ['remixed', 'Hero_StaFurious'],
  'Hero.charmed': ['shattered', 'actors.buffs.charm.heromsg'],
  'Hero.crippled': ['shattered', 'actors.buffs.cripple.heromsg'],
  'Hero.bleeding': ['remixed', 'Hero_StaBleeding'],
  'Hero.spinning': ['remixed', 'Hero_StaVertigo'],
  'Hero.leave': {
    from: ['remixed', 'Hero_Leave'],
    edits: [['Remixed', 'Pixel']],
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
        'jedoch wurde dir eine weitere Chance gegeben, diesen Dungeon zu bewälti',
        'aber du erhältst noch eine Chance, diesen Dungeon zu bezwin',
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
    edits: [
      [
        'starten mit einem einzigartigen Schwert. Dieses Schwert kann später "umgeschmiedet" werden',
        'beginnen mit einem einzigartigen Kurzschwert. Es kann später „umgeschmiedet“ werden,',
      ],
    ],
    reason: '按术语对照表、统一称呼、填入名字用原形，订正原译文',
  },
  'HeroClass.warriorPerk3': ['remixed', 'HeroClass_WarPerks_2'],
  'HeroClass.warriorPerk4': ['remixed', 'HeroClass_WarPerks_3'],
  'HeroClass.warriorPerk5': {
    from: ['remixed', 'HeroClass_WarPerks_4'],
    edits: [
      [
        'Stärketränke sind von Beginn an bekann',
        'Der Trank der Stärke ist von Beginn an identifizier',
      ],
    ],
    reason: '按术语对照表、统一称呼、填入名字用原形，订正原译文',
  },
  'HeroClass.mage': ['shattered', 'actors.hero.heroclass.mage'],
  'HeroClass.magePerk1': {
    from: ['remixed', 'HeroClass_MagPerks_0'],
    edits: [
      [
        'Wand of Magic Missile. Dieser Stab kann später "entzaubert" werden, um einen andereb S',
        'Zauberstab der magischen Geschosse. Dieser kann später „entzaubert“ werden, um einen anderen Zaubers',
      ],
    ],
    reason:
      '按术语对照表、统一称呼、填入名字用原形，订正原译文；按评审意见订正拼写、标点、语法和误译',
  },
  'HeroClass.magePerk2': {
    from: ['remixed', 'HeroClass_MagPerks_1'],
    edits: [['können schneller nach ihren Stäben greifen', 'laden ihre Zauberstäbe schneller auf']],
    reason: '按术语对照表、统一称呼、填入名字用原形，订正原译文',
  },
  'HeroClass.magePerk3': {
    own: '自译，未经母语者审校',
  },
  'HeroClass.magePerk4': {
    from: ['remixed', 'HeroClass_MagPerks_3'],
    edits: [['S', 'Zaubers']],
    reason: '按术语对照表、统一称呼、填入名字用原形，订正原译文',
  },
  'HeroClass.magePerk5': {
    from: ['remixed', 'HeroClass_MagPerks_5'],
    edits: [['Schriftrollen der Identifikation sind', 'Die Schriftrolle der Identifizierung ist']],
    reason: '按术语对照表、统一称呼、填入名字用原形，订正原译文',
  },
  'HeroClass.rogue': ['shattered', 'actors.hero.heroclass.rogue'],
  'HeroClass.roguePerk1': {
    from: ['remixed', 'HeroClass_RogPerks_0'],
    edits: [['Schattenring', 'Ring der Schatten ']],
    reason: '按术语对照表、统一称呼、填入名字用原形，订正原译文',
  },
  'HeroClass.roguePerk2': {
    from: ['remixed', 'HeroClass_RogPerks_1'],
    edits: [['indem sie ihn ausrüst', 'wenn sie ihn anleg']],
    reason: '订正原译文的错误，按术语对照表统一',
  },
  'HeroClass.roguePerk3': {
    from: ['remixed', 'HeroClass_RogPerks_2'],
    edits: [
      [
        'am besten mit leichter Rüstung, weichen besser aus, wenn sie tragen',
        'geübt im Umgang mit leichter Rüstung und weichen besser aus, wenn sie eine tragen.',
      ],
    ],
    reason: '订正原译文的错误，按术语对照表统一',
  },
  'HeroClass.roguePerk4': {
    from: ['remixed', 'HeroClass_RogPerks_3'],
    edits: [
      [
        'am besten im versteckte Türen und Fallen finden',
        'besser darin, versteckte Türen und Fallen zu finden.',
      ],
    ],
    reason: '按术语对照表、统一称呼、填入名字用原形，订正原译文',
  },
  'HeroClass.roguePerk5': {
    from: ['remixed', 'HeroClass_RogPerks_4'],
    edits: [['können es länger ohne Essen aushalten', 'halten es länger ohne Essen aus.']],
    reason: '去掉仓库译文首尾的空格；按术语对照表、统一称呼、填入名字用原形，订正原译文',
  },
  'HeroClass.roguePerk6': {
    from: ['remixed', 'HeroClass_RogPerks_5'],
    edits: [
      [
        'Schriftrollen des Vermessens sind schon zu Beginn bekann',
        'Die Schriftrolle der magischen Kartographie ist von Beginn an identifizier',
      ],
    ],
    reason: '去掉仓库译文首尾的空格；按术语对照表、统一称呼、填入名字用原形，订正原译文',
  },
  'HeroClass.huntress': ['shattered', 'actors.hero.heroclass.huntress'],
  'HeroClass.huntressPerk1': ['remixed', 'HeroClass_HunPerks_0'],
  'HeroClass.huntressPerk2': {
    from: ['remixed', 'HeroClass_HunPerks_1'],
    edits: [[' aufwertbaren Bum', ', aufwertbaren Bu']],
    reason: '按术语对照表、统一称呼、填入名字用原形，订正原译文',
  },
  'HeroClass.huntressPerk3': ['remixed', 'HeroClass_HunPerks_2'],
  'HeroClass.huntressPerk4': ['remixed', 'HeroClass_HunPerks_3'],
  'HeroClass.huntressPerk5': ['remixed', 'HeroClass_HunPerks_4'],
  'HeroSubClass.gladiator': ['shattered', 'actors.hero.herosubclass.gladiator'],
  'HeroSubClass.gladiatorDesc': {
    from: ['remixed', 'HeroSubClass_DescGlad'],
    edits: [['_ ', '_']],
    reason: '按评审意见订正拼写、标点、语法和误译',
  },
  'HeroSubClass.berserker': ['shattered', 'actors.hero.herosubclass.berserker'],
  'HeroSubClass.berserkerDesc': {
    from: ['remixed', 'HeroSubClass_DescBers'],
    edits: [
      [
        'Wenn ein',
        'Je mehr Gegner den _Berserker_ umzingeln, desto schneller greift er an. Wenn ein',
      ],
    ],
    reason: '1.9.2a 在前面加了一句，这一句自译，未经母语者审校',
  },
  'HeroSubClass.warlock': ['shattered', 'actors.hero.herosubclass.warlock'],
  'HeroSubClass.warlockDesc': {
    from: ['remixed', 'HeroSubClass_DescWarL'],
    edits: [
      [
        ' nimmt er seine Seele in sich auf. Sie heilt seine Wunden und sättigt ihn',
        ', nimmt er dessen Seele in sich auf. Sie heilt seine Wunden und stillt seinen Hunger',
      ],
    ],
    reason: '按术语对照表、统一称呼、填入名字用原形，订正原译文',
  },
  'HeroSubClass.battlemage': ['shattered', 'actors.hero.herosubclass.battlemage'],
  'HeroSubClass.battlemageDesc': {
    from: ['remixed', 'HeroSubClass_DescBatM'],
    edits: [
      [
        'ährend er mit einem Zauberstab in der Hand kämpft, verursacht der _Kampfmagier_ zusätzlichen Schaden, abhängig von der aktuellen Aufladung. Jeder erfolgreiche Treffer stellt eine Aufladung des Zauberstabe',
        'enn der _Kampfmagier_ mit einem Zauberstab in der Hand kämpft, verursacht er zusätzlichen Schaden, abhängig von der aktuellen Anzahl der Ladungen. Jeder erfolgreiche Treffer stellt 1 Ladung dieses Zauberstab',
      ],
    ],
    reason: '订正原译文的错误，按术语对照表统一',
  },
  'HeroSubClass.assassin': ['shattered', 'actors.hero.herosubclass.assassin'],
  'HeroSubClass.assassinDesc': {
    from: ['remixed', 'HeroSubClass_DescAssa'],
    edits: [
      [
        'ssassine_ verursacht zusätzlichen Schaden an seinem Ziel',
        'ttentäter_ verursacht zusätzlichen Schaden an seinem Ziel,',
      ],
    ],
    reason: '按术语对照表、统一称呼、填入名字用原形，订正原译文',
  },
  'HeroSubClass.freerunner': ['shattered', 'actors.hero.herosubclass.freerunner'],
  'HeroSubClass.freerunnerDesc': {
    from: ['remixed', 'HeroSubClass_DescFreR'],
    edits: [
      [
        'Windläufer_ kann fast doppelt so schnell laufen wie die meisten Monster. Während er rennt ist der Windläufer deutlich schwerer zu treffen. Dafür darf er nicht überladen und am Verhungern sei',
        'Freiläufer_ kann fast doppelt so schnell laufen wie die meisten Monster. Während er rennt, ist der Freiläufer deutlich schwerer zu treffen. Dafür darf er nicht überladen sein und nicht am Verhunger',
      ],
    ],
    reason: '按术语对照表、统一称呼、填入名字用原形，订正原译文',
  },
  'HeroSubClass.sniper': ['shattered', 'actors.hero.herosubclass.sniper'],
  'HeroSubClass.sniperDesc': {
    from: ['remixed', 'HeroSubClass_DescSnip'],
    edits: [
      [
        '_Scharfschützen_ sind dazu in der Lage, Schwachpunkte in der gegnerischen Rüstung zu erkennen und diese effektiv zu umgehen',
        '_Scharfschützinnen_ sind dazu in der Lage, Schwachpunkte in der gegnerischen Rüstung zu erkennen und diese effektiv zu umgehen,',
      ],
    ],
    reason: '按核对意见订正：不写死主角性别，订正误译、漏句和用词',
  },
  'HeroSubClass.warden': ['shattered', 'actors.hero.herosubclass.warden'],
  'HeroSubClass.wardenDesc': {
    from: ['remixed', 'HeroSubClass_DescWard'],
    edits: [['Bewahrer', 'Wächterinnen']],
    reason: '按术语对照表、统一称呼、填入名字用原形，订正原译文',
  },
  'Backpack.name': ['shattered', 'items.bags.bag.name'],
} satisfies TranslationSources<typeof en>;
