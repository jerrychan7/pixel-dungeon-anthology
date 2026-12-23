// 每条 de 译文出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

// own 是没照抄的原因。
export default {
  'Bee.name': ['shattered', 'actors.mobs.bee.name'],
  'Bee.desc': {
    from: ['remixed', 'Bee_Desc'],
    edits: [
      [
        'verteidigen Bienen ihren Stock erbittert. Sie leben jedoch',
        'beschützen goldene Bienen ihren Herrn erbittert. Sie leben allerdings',
      ],
    ],
    reason: '订正原译文的错误，按术语对照表统一',
  },
  'Blacksmith.name': ['shattered', 'actors.mobs.npcs.blacksmith.name'],
  'Blacksmith.gold1': {
    from: ['remixed', 'Blacksmith_Gold1'],
    edits: [
      [
        'dunkles Golderz_ für mich ab, _15 Stück_ sollten genügen. Was willst du? Wie ich dich bezahle? Du gieriger... Okay, okay, ich habe kein Geld',
        'Dunkelgold-Erz_ für mich ab, _15 Stück_ sollten genügen. Was willst du? Wie ich dich bezahle? Du gierige Seele...\nOkay, okay, ich habe kein Geld,',
      ],
    ],
    reason:
      '按术语对照表、统一称呼、填入名字用原形，订正原译文；按评审意见订正拼写、标点、语法和误译',
  },
  'Blacksmith.blood1': {
    from: ['remixed', 'Blacksmith_Blood1'],
    edits: [['r... Okay, okay, ich habe kein Geld', ' Seele...\nOkay, okay, ich habe kein Geld,']],
    reason: '按评审意见订正拼写、标点、语法和误译',
  },
  'Blacksmith.noPickaxe': {
    from: ['shattered', 'actors.mobs.npcs.blacksmith.lost_pick'],
    edits: [['Ist dat´ dein Ernst', 'Willst du mich veräppeln']],
    reason: '按评审意见订正拼写、标点、语法和误译',
  },
  'Blacksmith.gold2': {
    from: ['remixed', 'Blacksmith_Txt3'],
    edits: [['les Golde', 'elgold-E']],
    reason: '按术语对照表、统一称呼、填入名字用原形，订正原译文',
  },
  'Blacksmith.blood2': {
    from: ['remixed', 'Blacksmith_Txt4'],
    edits: [['e', 'e,']],
    reason: '按评审意见订正拼写、标点、语法和误译',
  },
  'Blacksmith.completed': ['remixed', 'Blacksmith_Completed'],
  'Blacksmith.getLost': ['shattered', 'actors.mobs.npcs.blacksmith.get_lost'],
  'Blacksmith.looksBetter': {
    from: ['remixed', 'Blacksmith_LooksBetter'],
    edits: [['Dein/e %s', '{item}']],
    reason: '按术语对照表、统一称呼、填入名字用原形，订正原译文',
  },
  'Blacksmith.differentItems': {
    from: ['remixed', 'Blacksmith_Verify1'],
    edits: [[' S', 's']],
    reason: '按评审意见订正拼写、标点、语法和误译',
  },
  'Blacksmith.sameType': ['remixed', 'Blacksmith_Verify2'],
  'Blacksmith.identify': ['remixed', 'Blacksmith_Verify3'],
  'Blacksmith.cursed': ['remixed', 'Blacksmith_Verify4'],
  'Blacksmith.junk': ['remixed', 'Blacksmith_Verify5'],
  'Blacksmith.cannotReforge': ['remixed', 'Blacksmith_Verify6'],
  'Blacksmith.desc': {
    from: ['remixed', 'Blacksmith_Desc'],
    edits: [
      [
        'beidem: Farbe und Beschaffenheit. Der Trollschmied arbeitet mit unproportional',
        'Farbe und Beschaffenheit. Der Trollschmied arbeitet mit unverhältnismäßig',
      ],
    ],
    reason: '按评审意见订正拼写、标点、语法和误译',
  },
  'Ghost.name': ['shattered', 'actors.mobs.npcs.ghost.name'],
  'Ghost.defenseVerb': ['remixed', 'Ghost_Defense'],
  'Ghost.desc': {
    from: ['shattered', 'actors.mobs.npcs.ghost.desc'],
    edits: [
      [
        'wie ein formloser, schwächlicher Lichtfleck mit einem trauernden Gesicht aus',
        'aus wie ein formloser, schwacher Lichtfleck mit einem traurigen Gesicht',
      ],
    ],
    reason: '按评审意见订正拼写、标点、语法和误译',
  },
  'Ghost.rose1': {
    from: ['remixed', 'Ghost_Rose1'],
    edits: [
      [
        ' bevor ich meine _getrocknete Rose_ wieder habe... Es ist sehr wichtig für mich... Einige Monster haben',
        ', bevor ich meine _vertrocknete Rose_ wieder habe... Sie ist sehr wichtig für mich... Ein Monster hat',
      ],
    ],
    reason:
      '按术语对照表、统一称呼、填入名字用原形，订正原译文；按评审意见订正拼写、标点、语法和误译',
  },
  'Ghost.rose2': {
    from: ['remixed', 'Ghost_Rose2'],
    edits: [['Finde die Rose', '_Finde die Rose_']],
    reason: '订正原译文的错误，按术语对照表统一',
  },
  'Ghost.rose3': {
    from: ['remixed', 'WndSadGhost_Rose'],
    edits: [
      [
        'es! Bitte gebe es mir! Und du kannst einen dieser beiden Gegenstände nehmen, vielleicht werden sie dir noch von nutzen sei',
        'sie! Bitte gib sie mir! Und du kannst einen dieser Gegenstände nehmen, vielleicht sind sie dir auf deiner Reise von Nutze',
      ],
    ],
    reason: '按评审意见订正拼写、标点、语法和误译',
  },
  'Ghost.rat1': {
    from: ['remixed', 'Ghost_Rat1'],
    edits: [
      [
        ' bevor ich mich gerächt habe... Erlege die _stink',
        ', bevor ich mich gerächt habe... Erlege die _verfaul',
      ],
    ],
    reason:
      '按术语对照表、统一称呼、填入名字用原形，订正原译文；按评审意见订正拼写、标点、语法和误译',
  },
  'Ghost.rat2': {
    from: ['remixed', 'Ghost_Rat2'],
    edits: [['Erschlage die Abschäulichkeit', '_Erschlage die Abscheulichkeit_']],
    reason: '订正原译文的错误，按术语对照表统一',
  },
  'Ghost.rat3': {
    from: ['remixed', 'WndSadGhost_Rat'],
    edits: [
      [
        'ehme zum Dank einen dieser Gegenstände, vielleicht werden sie dir später von n',
        'imm zum Dank einen dieser Gegenstände, vielleicht werden sie dir später von N',
      ],
    ],
    reason: '按评审意见订正拼写、标点、语法和误译',
  },
  'Ghost.curse1': {
    own: '自译，未经母语者审校',
  },
  'Ghost.curse2': {
    own: '自译，未经母语者审校',
  },
  'Ghost.yes': {
    own: '自译，未经母语者审校',
  },
  'Ghost.no': {
    own: '自译，未经母语者审校',
  },
  'Ghost.weapon': ['remixed', 'WndSadGhost_Wepon'],
  'Ghost.armor': ['remixed', 'WndSadGhost_Armor'],
  'Ghost.farewell': ['shattered', 'windows.wndsadghost.farewell'],
  'Imp.name': ['shattered', 'actors.mobs.npcs.imp.name'],
  'Imp.defenseVerb': ['remixed', 'Imp_Defense'],
  'Imp.desc': {
    from: ['remixed', 'Imp_Desc'],
    edits: [
      [
        'Kobolde sind niedrige Dämonen. Sie sind weder bekannt wegen ihrer Stärke oder ihrem magischen Talent, aber sie sind recht intelligent und gesellig. Viele Kobolde bevorzugen es unter Nicht-Dämonen zu leb',
        'Wichte sind niedere Dämonen. Sie fallen weder durch Stärke noch durch magisches Talent auf, aber sie sind recht klug und gesellig. Viele Wichte leben lieber unter Nicht-Dämon',
      ],
    ],
    reason: '按评审意见订正拼写、标点、语法和误译',
  },
  'Imp.golems1': {
    from: ['remixed', 'Imp_Golems1'],
    edits: [
      [
        ' ? Ich mag Abenteurer. Du kannst dich immer auf sie verlassen wenn etwas getötet werden muss. Hab ich recht ? Natürlich nur für eine Belohnung ;) In. In meinem Fall sind es _Golems_ die getötet werden müssen. Wie du siehst bau ich mir hier gerade ein kleines Geschäft auf, aber diese Golems sind einfach schlecht für das Geschäft. Es ist wirklich schwer mit einem Haufen Granit zu verhandeln. Also ... könntest du _6 von denen_ töten dann bekommst du eine Belohnung',
        '? Ich liebe Abenteurer! Auf sie ist immer Verlass, wenn etwas getötet werden muss. Hab ich recht? Gegen Belohnung, versteht sich ;)\nIn meinem Fall sind es _Golems_, die getötet werden müssen. Weißt du, ich will hier ein kleines Geschäft aufmachen, aber diese dummen Golems sind schlecht fürs Geschäft! Mit wandelnden Granitbrocken lässt sich sehr schlecht verhandeln, verdammt! Also bitte töte... sagen wir _6 von ihnen_, und die Belohnung gehört dir',
      ],
    ],
    reason: '订正原译文的错误，按术语对照表统一',
  },
  'Imp.monks1': {
    from: ['remixed', 'Imp_Monks1'],
    edits: [
      [
        ' ? Ich mag Abenteurer. Du kannst dich immer auf sie verlassen wenn etwas getötet werden muss. Hab ich recht ? Natürlich nur für eine Belohnung ;) In. In meinem Fall sind es _Mönche_ die getötet werden müssen. Wie du siehst bau ich mir hier gerade ein kleines Geschäft auf, aber diese Mönche kaufen nie etwas und verschrecken nur andere Kunden. Also ... könntest du _ 8 von denen_ töten, dann bekommst du eine Belohnung',
        '? Ich liebe Abenteurer! Auf sie ist immer Verlass, wenn etwas getötet werden muss. Hab ich recht? Gegen Belohnung, versteht sich ;)\nIn meinem Fall sind es _Mönche_, die getötet werden müssen. Weißt du, ich will hier ein kleines Geschäft aufmachen, aber diese Irren kaufen selbst nichts und verschrecken die anderen Kunden. Also bitte töte... sagen wir _8 von ihnen_, und die Belohnung gehört dir',
      ],
    ],
    reason: '按评审意见订正拼写、标点、语法和误译',
  },
  'Imp.golems2': {
    from: ['remixed', 'Imp_Golems2'],
    edits: [['ie Golemjagd ', 'eine Golemjagd']],
    reason: '按评审意见订正拼写、标点、语法和误译',
  },
  'Imp.monks2': {
    from: ['remixed', 'Imp_Monks2'],
    edits: [
      [
        '. Ich wusste doch das dein Kung-Fu besser ist als ihres :) Aber vergiss nicht, dir die Mönch-Abzeichen zu hol',
        '! Ich wusste doch, dass dein Kung-Fu besser ist ;) Vergiss nur nicht, die Marken dieser Mönche mitzunehm',
      ],
    ],
    reason: '按评审意见订正拼写、标点、语法和误译',
  },
  'Imp.cya': ['shattered', 'actors.mobs.npcs.imp.cya'],
  'Imp.hey': ['shattered', 'actors.mobs.npcs.imp.hey'],
  'Imp.message': {
    from: ['shattered', 'windows.wndimpold.message'],
    edits: [
      [
        ' Bezüglich deiner Belohnung, ich hab zwar gerade kein Geld bei mir, aber ich habe etwas viel b',
        '\nBezüglich deiner Belohnung, ich habe zwar gerade kein Geld bei mir, aber ich habe etwas viel B',
      ],
    ],
    reason: '按评审意见订正拼写、标点、语法和误译',
  },
  'Imp.reward': ['shattered', 'windows.wndimpold.reward'],
  'ImpShopkeeper.greetings': ['remixed', 'ImpShopkeeper_Greetings'],
  'ImpShopkeeper.name': ['shattered', 'actors.mobs.npcs.impshopkeeper.name'],
  'ImpShopkeeper.desc': {
    from: ['remixed', 'ImpShopkeeper_Desc'],
    edits: [
      [
        'Kobolde sind niedere Dämonen. Sie sind weder bekannt wegen ihrer Stärke, noch wegen ihres magischen Talents. Dennoch sind sie recht intelligent und gesellig. Viele Kobolde bevorzugen es unter Nicht-Dämonen zu leben und mit ihnen Geschäfte zu mach',
        'Wichte sind niedere Dämonen. Sie fallen weder durch Stärke noch durch magisches Talent auf. Aber sie sind recht klug und gesellig, und viele Wichte leben und handeln lieber unter Nicht-Dämon',
      ],
    ],
    reason: '按评审意见订正拼写、标点、语法和误译',
  },
  'MirrorImage.name': ['shattered', 'actors.mobs.npcs.mirrorimage.name'],
  'MirrorImage.desc': {
    from: ['remixed', 'MirrorImage_Desc'],
    edits: [
      [
        'kommt nahe an dich heran, ist jedoch ein bisschen blasser und flacker',
        'sieht dir sehr ähnlich, ist jedoch blasser und zuck',
      ],
    ],
    reason: '按评审意见订正拼写、标点、语法和误译',
  },
  'RatKing.name': ['shattered', 'actors.mobs.npcs.ratking.name'],
  'RatKing.notSleeping': ['shattered', 'actors.mobs.npcs.ratking.not_sleeping'],
  'RatKing.nonsense': ['shattered', 'actors.mobs.npcs.ratking.what_is_it'],
  'RatKing.desc': ['remixed', 'RatKing_Desc'],
  'Shopkeeper.name': ['shattered', 'actors.mobs.npcs.shopkeeper.name'],
  'Shopkeeper.desc': ['shattered', 'actors.mobs.npcs.shopkeeper.desc'],
  'Wandmaker.name': ['shattered', 'actors.mobs.npcs.wandmaker.name'],
  'Wandmaker.defenseVerb': ['remixed', 'WandMaker_Defense'],
  'Wandmaker.desc': {
    from: ['remixed', 'WandMaker_Desc'],
    edits: [
      [
        ' aber kräftige Gentleman schaut leicht verstört aus. Er wird durch ein magisches',
        ', aber kräftige Gentleman schaut leicht verstört aus. Er wird durch einen magischen',
      ],
    ],
    reason: '按评审意见订正拼写、标点、语法和误译',
  },
  'Wandmaker.message': {
    from: ['remixed', 'WndWandmaker_Message'],
    edits: [
      [
        ' doch, dass dir das nicht viel Ärger gebracht hat. Aber ich halte mein versprechen: Du kannst einen meiner hoch qualitativen Zauberstäbe hab',
        ', es hat dir nicht allzu viel Mühe bereitet. Wie versprochen kannst du dir einen meiner hochwertigen Zauberstäbe aussuch',
      ],
    ],
    reason: '按评审意见订正拼写、标点、语法和误译',
  },
  'Wandmaker.battle': ['remixed', 'WndWandmaker_Battle'],
  'Wandmaker.nonBattle': {
    own: '自译，未经母语者审校',
  },
  'Wandmaker.farewell': {
    from: ['shattered', 'windows.wndwandmaker.farewell'],
    edits: [
      [
        'Möge dir das Glück bei deinem Abenteuer hold sein, %s',
        'Viel Glück bei deiner Mission, {hero}',
      ],
    ],
    reason: '按评审意见订正拼写、标点、语法和误译',
  },
  'Wandmaker.berry1': {
    from: ['remixed', 'WandMaker_Berry1'],
    edits: [
      [
        ' was für eine angenehme Überraschung eine so anständige Person an so einem Ort zu treffen. Ich bin hier weil ich eine seltene Zutat suche: einen _Faulbeerensamen_. Da ich mich der Kunst des Zaubern bediene, kann ich mich zwar gegen die Monster verteidigen, würde mich aber ganz schnell verlaufen. Das ist echt beschämend. Vielleicht könntest du mir ja helfen. Ich würde liebend gerne diesen Dienst mit meinem besten Zauberstab',
        ', was für eine angenehme Überraschung, an so einem Ort eine anständige Person zu treffen! Ich bin wegen einer seltenen Zutat hier: einem _Faulbeere-Samen_. Als Magiebegabter kann ich mich gut gegen die hiesigen Monster wehren, aber ich verlaufe mich im Nu, wie peinlich. Vielleicht könntest du mir helfen? Ich würde deinen Dienst gern mit einem meiner besten Zauberstäbe',
      ],
    ],
    reason: '去掉仓库译文多出的换行；按评审意见订正拼写、标点、语法和误译',
  },
  'Wandmaker.berry2': {
    own: '自译，未经母语者审校',
  },
  'Wandmaker.dust1': {
    from: ['remixed', 'WandMaker_Dust1'],
    edits: [
      [
        ' was für eine angenehme Überraschung eine so anständige Person an so einem Ort zu treffen. Ich bin hier weil ich eine seltene Zutat suche _Leichenstaub_. Meistens bei Überresten von Skelletten auffindbar von denen es hier eine Menge gibt. Da ich mich der Kunst des Zaubern bediene, kann ich mich zwar gegen die Monster verteidigen, würde mich aber ganz schnell verlaufen. Das ist echt beschämend. Vielleicht könntest du mir ja helfen. Ich würde liebend gerne diesen Dienst mit meinem besten Zauberstab',
        ', was für eine angenehme Überraschung, an so einem Ort eine anständige Person zu treffen! Ich bin wegen einer seltenen Zutat hier: _Leichenstaub_. Man findet ihn in den Überresten von Skeletten, und davon gibt es in diesem Dungeon viele. Als Magiebegabter kann ich mich gut gegen die hiesigen Monster wehren, aber ich verlaufe mich im Nu, wie peinlich. Vielleicht könntest du mir helfen? Ich würde deinen Dienst gern mit einem meiner besten Zauberstäbe',
      ],
    ],
    reason:
      '去掉仓库译文多出的换行；按术语对照表、统一称呼、填入名字用原形，订正原译文；按评审意见订正拼写、标点、语法和误译',
  },
  'Wandmaker.dust2': {
    from: ['remixed', 'WandMaker_Dust2'],
    edits: [
      [
        'Leichenstaub, %s? Knochenhaufen sind der offensichtlichste Ort zum Nachschau',
        '_Leichenstaub_, {hero}? Knochenhaufen sind die naheliegendsten Orte zum Such',
      ],
    ],
    reason: '订正原译文的错误，按术语对照表统一',
  },
  'Wandmaker.fish1': {
    own: '自译，未经母语者审校',
  },
  'Wandmaker.fish2': {
    own: '自译，未经母语者审校',
  },
} satisfies TranslationSources<typeof en>;
