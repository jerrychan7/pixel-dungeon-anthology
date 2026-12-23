// 每条 de 译文出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

// own 是没照抄的原因。
export default {
  'Mob.died': ['remixed', 'Mob_Died'],
  'Mob.description': ['remixed', 'Mob_Desc'],
  'Mob.yell': {
    own: '自译，未经母语者审校',
  },
  'Mob.exp': {
    own: '自译，未经母语者审校',
  },
  'Sleeping.status': {
    from: ['remixed', 'Mob_StaSleepingStatus'],
    edits: [['Dieser %s', '{name}:']],
    reason: '按术语对照表、统一称呼、填入名字用原形，订正原译文',
  },
  'Wandering.status': {
    from: ['remixed', 'Mob_StaWanderingStatus'],
    edits: [['Dieser %s', '{name}:']],
    reason: '按术语对照表、统一称呼、填入名字用原形，订正原译文',
  },
  'Hunting.status': {
    from: ['remixed', 'Mob_StaHuntingStatus'],
    edits: [['Dieser %s jagd', '{name}: jagt']],
    reason: '按术语对照表、统一称呼、填入名字用原形，订正原译文',
  },
  'Fleeing.status': {
    from: ['remixed', 'Mob_StaFleeingStatus'],
    edits: [['Dieser %s', '{name}:']],
    reason: '按术语对照表、统一称呼、填入名字用原形，订正原译文',
  },
  'Passive.status': {
    from: ['remixed', 'Mob_StaPassiveStatus'],
    edits: [['Dieser %s', '{name}:']],
    reason: '按术语对照表、统一称呼、填入名字用原形，订正原译文',
  },
  'Acidic.name': ['shattered', 'actors.mobs.acidic.name'],
  'Albino.name': ['shattered', 'actors.mobs.albino.name'],
  'Bandit.name': ['shattered', 'actors.mobs.bandit.name'],
  'Bat.name': ['shattered', 'actors.mobs.bat.name'],
  'Bat.defenseVerb': ['remixed', 'Bat_Defense'],
  'Bat.desc': ['remixed', 'Bat_Desc'],
  'Brute.name': ['shattered', 'actors.mobs.brute.name'],
  'Brute.desc': ['remixed', 'Brute_Desc'],
  'Brute.enraged': {
    from: ['remixed', 'Brute_Enraged'],
    edits: [['Der %s', '{name}']],
    reason: '按术语对照表、统一称呼、填入名字用原形，订正原译文',
  },
  'Brute.enragedStatus': ['shattered', 'actors.mobs.brute.enraged'],
  'Crab.name': ['shattered', 'actors.mobs.crab.name'],
  'Crab.defenseVerb': ['shattered', 'actors.mobs.monk.parried'],
  'Crab.desc': ['remixed', 'Crab_Desc'],
  'CursePersonification.name': {
    own: '自译，未经母语者审校',
  },
  'CursePersonification.desc': {
    own: '自译，未经母语者审校',
  },
  'DM300.name': ['shattered', 'actors.mobs.dm300.name'],
  'DM300.desc': ['remixed', 'DM300_Desc'],
  'DM300.otherName': {
    own: '自译，未经母语者审校',
  },
  'DM300.repairs': ['remixed', 'DM300_Info1'],
  'DM300.missionFailed': ['remixed', 'DM300_Info2'],
  'DM300.unauthorised': {
    own: '自译，未经母语者审校',
  },
  'Elemental.name': ['shattered', 'actors.mobs.elemental$fireelemental.name'],
  'Elemental.desc': {
    from: ['remixed', 'FireElemental_Desc'],
    edits: [['geister', 'elementare']],
    reason: '去掉仓库译文首尾的空格；按术语对照表、统一称呼、填入名字用原形，订正原译文',
  },
  'Eye.name': ['shattered', 'actors.mobs.eye.name'],
  'Eye.desc': ['remixed', 'Eye_Desc'],
  'Eye.deathgaze': {
    from: ['remixed', 'Eye_Kill'],
    edits: [['Der Todesblick des %s', '{name}: Der Todesblick']],
    reason: '按术语对照表、统一称呼、填入名字用原形，订正原译文',
  },
  'FetidRat.name': ['shattered', 'actors.mobs.fetidrat.name'],
  'FetidRat.defenseVerb': ['remixed', 'Bat_Defense'],
  'FetidRat.desc': ['remixed', 'FetidRat_Desc'],
  'Gnoll.name': ['shattered', 'actors.mobs.gnoll.name'],
  'Gnoll.desc': {
    from: ['shattered', 'actors.mobs.gnoll.desc'],
    edits: [['; S', ' s']],
    reason: '按术语对照表、统一称呼、填入名字用原形，订正原译文',
  },
  'Golem.name': ['shattered', 'actors.mobs.golem.name'],
  'Golem.defenseVerb': ['shattered', 'actors.mobs.golem.def_verb'],
  'Golem.desc': ['remixed', 'Golem_Desc'],
  'Goo.name': ['shattered', 'actors.mobs.goo.name'],
  'Goo.desc': {
    own: '自译，未经母语者审校',
  },
  'Goo.spawnName': {
    own: '自译，未经母语者审校',
  },
  'Goo.pumping': ['shattered', 'actors.mobs.goo.pumpup'],
  'Goo.glurp': ['shattered', 'actors.mobs.goo.defeated'],
  'Goo.glurpGlurp': {
    own: '自译，未经母语者审校',
  },
  'King.name': {
    from: ['remixed', 'King_Name'],
    reason: '按译名表（remixed:King_Name）',
  },
  'King.defenseVerb': ['remixed', 'King_Defense'],
  'King.desc': {
    from: ['remixed', 'King_Desc'],
    edits: [
      [
        'Zwergenkönig war bekannt für sein weit reichendes Verständnis der Prozesse des Lebens und des Todes. Er überzeugte Mitglieder seines Gerichts an einem Ritual teilzunehmen, welches ihnen ewige Jugend bewilligen sollte. Am Ende war er der Einzige, der sie bekam - und eine Armee der Untoten als Bonus',
        'König der Zwerge war für sein tiefes Verständnis der Vorgänge von Leben und Tod bekannt. Er überredete Mitglieder seines Hofes zu einem Ritual, das ihnen ewige Jugend verleihen sollte. Am Ende war er der Einzige, der sie bekam – und eine Armee von Untoten als Zugabe',
      ],
    ],
    reason: '订正原译文的错误，按术语对照表统一',
  },
  'King.otherName': {
    own: '自译，未经母语者审校',
  },
  'King.cannotKill': {
    from: ['remixed', 'King_Info1'],
    edits: [['Ihr könnt mich nicht töten, %s', 'Du kannst mich nicht töten, {hero}']],
    reason: '按术语对照表、统一称呼、填入名字用原形，订正原译文',
  },
  'King.arise': ['remixed', 'King_Info2'],
  'King.howDare': {
    from: ['remixed', 'King_Info3'],
    edits: [['önnt Ihr', 'annst du']],
    reason: '按术语对照表、统一称呼、填入名字用原形，订正原译文',
  },
  'Undead.name': ['remixed', 'Undead_Name'],
  'Undead.defenseVerb': ['shattered', 'actors.mobs.npcs.blacksmith.def_verb'],
  'Undead.desc': ['remixed', 'Undead_Desc'],
  'Mimic.name': ['shattered', 'actors.mobs.mimic.name'],
  'Mimic.desc': {
    from: ['remixed', 'Mimic_Desc'],
    edits: [
      [
        'cs sind magische Kreaturen, die jede beliebige Form annehmen können. In Verließen wählen sie fast immer die Form einer Schatztruhe, weil sie wissen das man damit Abenteurer zu sich locken kann',
        'ks sind magische Wesen, die jede beliebige Gestalt annehmen können. In Verliesen wählen sie fast immer die Gestalt einer Schatztruhe, weil sie wissen, wie man Abenteurer anlockt',
      ],
    ],
    reason: '订正原译文的错误，按术语对照表统一',
  },
  'Monk.name': ['shattered', 'actors.mobs.monk.name'],
  'Monk.defenseVerb': ['shattered', 'actors.mobs.monk.parried'],
  'Monk.desc': ['remixed', 'Monk_Desc'],
  'Monk.disarm': {
    from: ['remixed', 'Monk_Disarm'],
    edits: [
      [
        'Der %1$s hat dein %2$s aus deinen Händen geschmettert',
        '{name} hat dich entwaffnet. Aus deiner Hand geschlagen: {weapon}',
      ],
    ],
    reason: '按术语对照表、统一称呼、填入名字用原形，订正原译文',
  },
  'Piranha.name': ['shattered', 'actors.mobs.piranha.name'],
  'Piranha.desc': ['remixed', 'Piranha_Desc'],
  'Rat.name': ['shattered', 'actors.mobs.rat.name'],
  'Rat.desc': ['remixed', 'Rat_Desc'],
  'Scorpio.name': ['shattered', 'actors.mobs.scorpio.name'],
  'Scorpio.desc': ['remixed', 'Scorpio_Desc'],
  'Senior.name': ['shattered', 'actors.mobs.senior.name'],
  'Shaman.name': ['shattered', 'actors.mobs.shaman.name'],
  'Shaman.desc': {
    from: ['remixed', 'Shaman_Desc'],
    edits: [['ls', 'l-S']],
    reason: '按术语对照表、统一称呼、填入名字用原形，订正原译文',
  },
  'Shaman.lightning': {
    from: ['remixed', 'Shaman_Killed'],
    edits: [['Der Blitzschlag des %s', '{name}: Der Blitzschlag']],
    reason: '按术语对照表、统一称呼、填入名字用原形，订正原译文',
  },
  'Shielded.name': ['remixed', 'Shielded_Name'],
  'Shielded.defenseVerb': ['shattered', 'actors.mobs.npcs.blacksmith.def_verb'],
  'Skeleton.name': ['shattered', 'actors.mobs.skeleton.name'],
  'Skeleton.defenseVerb': ['shattered', 'actors.mobs.skeleton.def_verb'],
  'Skeleton.desc': {
    from: ['remixed', 'Skeleton_Desc'],
    edits: [
      [
        'Verlieses, belebt durch Einflüsse dunkler Magie aus den tieferen Ebenen. Wenn sie stark genug geschädigt wurd',
        'Dungeons, belebt durch Einflüsse dunkler Magie aus den tieferen Ebenen. Wenn sie genug Schaden genommen hab',
      ],
    ],
    reason: '按术语对照表、统一称呼、填入名字用原形，订正原译文',
  },
  'Skeleton.explosion': ['shattered', 'actors.mobs.skeleton.explo_kill'],
  'Spinner.name': ['shattered', 'actors.mobs.spinner.name'],
  'Spinner.desc': ['remixed', 'Spinner_Desc'],
  'Statue.name': ['shattered', 'actors.mobs.statue.name'],
  'Statue.desc': {
    from: ['remixed', 'Statue_Desc'],
    edits: [
      [
        'Während du denkst, dass es wieder nur eine hässliche Statue ist, stellst du fest, dass die Augen rot leuchten. Die Statue ist aus Stein während das _%s_ echt aussieht',
        'Man könnte meinen, es sei nur eine weitere hässliche Statue in diesem Dungeon, doch ihre rot glühenden Augen verraten sie. Die Statue selbst ist aus Stein, aber die Waffe, die sie führt, sieht echt aus: _{weapon}_',
      ],
    ],
    reason:
      '改自 remixed:Statue_Desc：去掉多出的换行；按术语对照表、统一称呼、填入名字用原形，订正原译文',
  },
  'Succubus.name': ['shattered', 'actors.mobs.succubus.name'],
  'Succubus.desc': {
    from: ['remixed', 'Succubus_Desc'],
    edits: [
      [
        'verführerische Dämonin (auf eine gothische Art )',
        'Succubus, eine verführerische Dämonin (auf eine gothische Art),',
      ],
    ],
    reason: '按术语对照表、统一称呼、填入名字用原形，订正原译文',
  },
  'Swarm.name': ['shattered', 'actors.mobs.swarm.name'],
  'Swarm.defenseVerb': ['remixed', 'Swarm_Defense'],
  'Swarm.desc': {
    from: ['shattered', 'actors.mobs.swarm.desc'],
    edits: [
      [
        'Schwarm Fliegen summt verärgert. Jeder nicht-magischer',
        'Fliegenschwarm summt verärgert. Jeder nicht-magische',
      ],
    ],
    reason: '按术语对照表、统一称呼、填入名字用原形，订正原译文',
  },
  'Tengu.name': ['shattered', 'actors.mobs.tengu.name'],
  'Tengu.desc': {
    from: ['remixed', 'Tengu_Desc'],
    edits: [
      [
        ' sind Mitglieder eines uralten Assassinen-Clans. Auch der Clan hört auf den Namen Tengu. Seine Assassinen sind berüchtigt für ihren exzessiven Einsatz von Shuriken sowie das Legen von Fallen',
        's sind Mitglieder eines alten Attentäterclans, der ebenfalls Tengu heißt. Diese Attentäter sind für den ausgiebigen Einsatz von Wurfsternen und Fallen bekannt',
      ],
    ],
    reason: '订正原译文的错误，按术语对照表统一',
  },
  'Tengu.otherName': {
    own: '自译，未经母语者审校',
  },
  'Tengu.freeAtLast': ['shattered', 'actors.mobs.tengu.defeated'],
  'Tengu.gotcha': ['shattered', 'actors.mobs.tengu.notice_gotcha'],
  'Thief.name': ['shattered', 'actors.mobs.thief.name'],
  'Thief.desc': {
    from: ['remixed', 'Thief_Desc'],
    edits: [
      [
        'r Gewölbe waren immer ein Versteck für alle möglichen Verbrecher. Nicht alle konnten während ihrer ausgedehnten Aufenthalte im Dunkeln, weit weg vom Tageslicht, einen klaren Verstand bewahren. Vor langer Zeit vergaßen diese verrückten Diebe und Bandit',
        's Dungeons waren schon immer ein Versteck für Verbrecher aller Art. Nicht alle konnten während ihres langen Aufenthalts fern vom Tageslicht einen klaren Verstand bewahren. Längst haben diese verrückten Diebe und Banditen vergess',
      ],
    ],
    reason: '订正原译文的错误，按术语对照表统一',
  },
  'Thief.stole': {
    from: ['remixed', 'Thief_Stole'],
    edits: [['%1$s hat %2$s von dir gestohlen', '{name} hat dich bestohlen: {item}']],
    reason: '按术语对照表、统一称呼、填入名字用原形，订正原译文',
  },
  'Thief.carries': {
    from: ['remixed', 'Thief_Carries'],
    edits: [
      [
        '%1$s trägt ein _%2$s_. Wahrscheinlich gesto',
        '\n\n{name} trägt etwas bei sich: _{item}_. Offensichtlich gestoh',
      ],
    ],
    reason:
      '更高次序仓库的这一条换行数和英文不同；按术语对照表、统一称呼、填入名字用原形，订正原译文',
  },
  'Warlock.name': ['shattered', 'actors.mobs.warlock.name'],
  'Warlock.desc': {
    from: ['remixed', 'Warlock_Desc'],
    edits: [
      [
        'm Maschinenbau zur obskuren Kunst wandelte, kamen die Hexenmeister an die Macht. Es fing alles mit Elementarzauber an, wurde jedoch schnell zu Dämonologie und Nekromantie',
        'n der Technik den arkanen Künsten zuwandte, kamen in der Stadt die Hexenmeister an die Macht. Sie begannen mit Elementarmagie, gingen aber bald zu Dämonologie und Nekromantie über',
      ],
    ],
    reason: '订正原译文的错误，按术语对照表统一',
  },
  'Warlock.shadowBolt': {
    from: ['remixed', 'Warlock_Killed'],
    edits: [["%s's", '{name}: Der']],
    reason: '按术语对照表、统一称呼、填入名字用原形，订正原译文',
  },
  'Wraith.name': ['shattered', 'actors.mobs.wraith.name'],
  'Wraith.defenseVerb': ['remixed', 'Wraith_Defense'],
  'Wraith.desc': {
    from: ['shattered', 'actors.mobs.wraith.desc'],
    edits: [['Dies ist ein rachsüchtiges', 'Ein Spuk ist das rachsüchtige']],
    reason: '按术语对照表、统一称呼、填入名字用原形，订正原译文',
  },
  'Yog.name': ['remixed', 'Yog_Name'],
  'Yog.otherName': {
    own: '自译，未经母语者审校',
  },
  'Yog.desc': ['remixed', 'Yog_Desc'],
  'Yog.hope': ['remixed', 'Yog_Info2'],
  'RottingFist.name': ['shattered', 'actors.mobs.yogfist$rottingfist.name'],
  'BurningFist.name': ['shattered', 'actors.mobs.yogfist$burningfist.name'],
  'Larva.name': ['shattered', 'actors.mobs.yogdzewa$larva.name'],
} satisfies TranslationSources<typeof en>;
