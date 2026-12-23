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
        'dunkles Golderz_ für mich ab, _15 Stück_ sollten genügen. Was willst du? Wie ich dich bezahle? Du gieriger... ',
        'Dunkelgold-Erz_ für mich ab, _15 Stück_ sollten genügen. Was willst du? Wie ich dich bezahle? Du gieriger...\n',
      ],
    ],
    reason: '按术语对照表、统一称呼、填入名字用原形，订正原译文',
  },
  'Blacksmith.blood1': ['remixed', 'Blacksmith_Blood1'],
  'Blacksmith.noPickaxe': ['shattered', 'actors.mobs.npcs.blacksmith.lost_pick'],
  'Blacksmith.gold2': {
    from: ['remixed', 'Blacksmith_Txt3'],
    edits: [['les Golde', 'elgold-E']],
    reason: '按术语对照表、统一称呼、填入名字用原形，订正原译文',
  },
  'Blacksmith.blood2': ['remixed', 'Blacksmith_Txt4'],
  'Blacksmith.completed': ['remixed', 'Blacksmith_Completed'],
  'Blacksmith.getLost': ['shattered', 'actors.mobs.npcs.blacksmith.get_lost'],
  'Blacksmith.looksBetter': {
    from: ['remixed', 'Blacksmith_LooksBetter'],
    edits: [['Dein/e %s', '{item}']],
    reason: '按术语对照表、统一称呼、填入名字用原形，订正原译文',
  },
  'Blacksmith.differentItems': ['remixed', 'Blacksmith_Verify1'],
  'Blacksmith.sameType': ['remixed', 'Blacksmith_Verify2'],
  'Blacksmith.identify': ['remixed', 'Blacksmith_Verify3'],
  'Blacksmith.cursed': ['remixed', 'Blacksmith_Verify4'],
  'Blacksmith.junk': ['remixed', 'Blacksmith_Verify5'],
  'Blacksmith.cannotReforge': ['remixed', 'Blacksmith_Verify6'],
  'Blacksmith.desc': ['remixed', 'Blacksmith_Desc'],
  'Ghost.name': ['shattered', 'actors.mobs.npcs.ghost.name'],
  'Ghost.defenseVerb': ['remixed', 'Ghost_Defense'],
  'Ghost.desc': ['shattered', 'actors.mobs.npcs.ghost.desc'],
  'Ghost.rose1': {
    from: ['remixed', 'Ghost_Rose1'],
    edits: [['ge', 'Ver']],
    reason: '按术语对照表、统一称呼、填入名字用原形，订正原译文',
  },
  'Ghost.rose2': {
    from: ['remixed', 'Ghost_Rose2'],
    edits: [['Finde die Rose', '_Finde die Rose_']],
    reason: '订正原译文的错误，按术语对照表统一',
  },
  'Ghost.rose3': ['remixed', 'WndSadGhost_Rose'],
  'Ghost.rat1': {
    from: ['remixed', 'Ghost_Rat1'],
    edits: [['stink', 'verfaul']],
    reason: '按术语对照表、统一称呼、填入名字用原形，订正原译文',
  },
  'Ghost.rat2': {
    from: ['remixed', 'Ghost_Rat2'],
    edits: [['Erschlage die Abschäulichkeit', '_Erschlage die Abscheulichkeit_']],
    reason: '订正原译文的错误，按术语对照表统一',
  },
  'Ghost.rat3': ['remixed', 'WndSadGhost_Rat'],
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
  'Imp.desc': ['remixed', 'Imp_Desc'],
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
  'Imp.monks1': ['remixed', 'Imp_Monks1'],
  'Imp.golems2': ['remixed', 'Imp_Golems2'],
  'Imp.monks2': ['remixed', 'Imp_Monks2'],
  'Imp.cya': ['shattered', 'actors.mobs.npcs.imp.cya'],
  'Imp.hey': ['shattered', 'actors.mobs.npcs.imp.hey'],
  'Imp.message': ['shattered', 'windows.wndimpold.message'],
  'Imp.reward': ['shattered', 'windows.wndimpold.reward'],
  'ImpShopkeeper.greetings': ['remixed', 'ImpShopkeeper_Greetings'],
  'ImpShopkeeper.name': ['shattered', 'actors.mobs.npcs.impshopkeeper.name'],
  'ImpShopkeeper.desc': ['remixed', 'ImpShopkeeper_Desc'],
  'MirrorImage.name': ['shattered', 'actors.mobs.npcs.mirrorimage.name'],
  'MirrorImage.desc': ['remixed', 'MirrorImage_Desc'],
  'RatKing.name': ['shattered', 'actors.mobs.npcs.ratking.name'],
  'RatKing.notSleeping': ['shattered', 'actors.mobs.npcs.ratking.not_sleeping'],
  'RatKing.nonsense': ['shattered', 'actors.mobs.npcs.ratking.what_is_it'],
  'RatKing.desc': ['remixed', 'RatKing_Desc'],
  'Shopkeeper.name': ['shattered', 'actors.mobs.npcs.shopkeeper.name'],
  'Shopkeeper.desc': ['shattered', 'actors.mobs.npcs.shopkeeper.desc'],
  'Wandmaker.name': ['shattered', 'actors.mobs.npcs.wandmaker.name'],
  'Wandmaker.defenseVerb': ['remixed', 'WandMaker_Defense'],
  'Wandmaker.desc': ['remixed', 'WandMaker_Desc'],
  'Wandmaker.message': ['remixed', 'WndWandmaker_Message'],
  'Wandmaker.battle': ['remixed', 'WndWandmaker_Battle'],
  'Wandmaker.nonBattle': {
    own: '自译，未经母语者审校',
  },
  'Wandmaker.farewell': ['shattered', 'windows.wndwandmaker.farewell'],
  'Wandmaker.berry1': {
    from: ['remixed', 'WandMaker_Berry1'],
    reason: '去掉仓库译文多出的换行',
  },
  'Wandmaker.berry2': {
    own: '自译，未经母语者审校',
  },
  'Wandmaker.dust1': {
    from: ['remixed', 'WandMaker_Dust1'],
    edits: [
      [
        'an so einem Ort zu treffen. Ich bin hier weil ich eine seltene Zutat suche _Leichenstaub_. Meistens bei Überresten von Skel',
        'in so einem Dungeon zu treffen. Ich bin hier weil ich eine seltene Zutat suche _Leichenstaub_. Meistens bei Überresten von Ske',
      ],
    ],
    reason: '去掉仓库译文多出的换行；按术语对照表、统一称呼、填入名字用原形，订正原译文',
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
