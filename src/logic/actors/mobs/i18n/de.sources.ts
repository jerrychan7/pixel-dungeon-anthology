// 每条 de 译文出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

// own 是没照抄的原因。
export default {
  'Mob.died': {
    from: ['remixed', 'Mob_Died'],
    edits: [[' wie etwas in der Ferne', ', wie in der Ferne etwas']],
    reason: '按评审意见订正拼写、标点、语法和误译',
  },
  'Mob.description': ['remixed', 'Mob_Desc'],
  'Mob.yell': {
    own: '自译，未经母语者审校',
  },
  'Mob.exp': {
    own: '自译，未经母语者审校',
  },
  'Sleeping.status': {
    from: ['remixed', 'Mob_StaSleepingStatus'],
    edits: [['r %s', ' Kreatur ({name})']],
    reason:
      '按术语对照表、统一称呼、填入名字用原形，订正原译文；按评审意见订正拼写、标点、语法和误译',
  },
  'Wandering.status': {
    from: ['remixed', 'Mob_StaWanderingStatus'],
    edits: [['r %s läuft herum', ' Kreatur ({name}) streift umher']],
    reason:
      '按术语对照表、统一称呼、填入名字用原形，订正原译文；按评审意见订正拼写、标点、语法和误译',
  },
  'Hunting.status': {
    from: ['remixed', 'Mob_StaHuntingStatus'],
    edits: [['r %s jagd', ' Kreatur ({name}) jagt']],
    reason:
      '按术语对照表、统一称呼、填入名字用原形，订正原译文；按评审意见订正拼写、标点、语法和误译',
  },
  'Fleeing.status': {
    from: ['remixed', 'Mob_StaFleeingStatus'],
    edits: [['r %s flüchte', ' Kreatur ({name}) flieh']],
    reason:
      '按术语对照表、统一称呼、填入名字用原形，订正原译文；按评审意见订正拼写、标点、语法和误译',
  },
  'Passive.status': {
    from: ['remixed', 'Mob_StaPassiveStatus'],
    edits: [['r %s', ' Kreatur ({name})']],
    reason:
      '按术语对照表、统一称呼、填入名字用原形，订正原译文；按评审意见订正拼写、标点、语法和误译',
  },
  'Acidic.name': ['shattered', 'actors.mobs.acidic.name'],
  'Albino.name': ['shattered', 'actors.mobs.albino.name'],
  'Bandit.name': ['shattered', 'actors.mobs.bandit.name'],
  'Bat.name': ['shattered', 'actors.mobs.bat.name'],
  'Bat.defenseVerb': ['remixed', 'Bat_Defense'],
  'Bat.desc': {
    from: ['remixed', 'Bat_Desc'],
    edits: [
      [
        ' dem sie mit jedem erfolgreichen Angriff ihre eigene Gesundheit wieder ',
        'dem sie mit jedem erfolgreichen Angriff ihre eigene Gesundheit wieder',
      ],
    ],
    reason: '按评审意见订正拼写、标点、语法和误译',
  },
  'Brute.name': ['shattered', 'actors.mobs.brute.name'],
  'Brute.desc': {
    from: ['remixed', 'Brute_Desc'],
    edits: [['Schläger', 'Gnoll-Grobiane']],
    reason: '按评审意见订正拼写、标点、语法和误译',
  },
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
  'DM300.desc': {
    from: ['remixed', 'DM300_Desc'],
    edits: [
      ['ie DM-300 und ander', 'er DM-300 und ähnlich'],
      ['möglicherweise', 'schließlich'],
    ],
    reason: '按评审意见订正拼写、标点、语法和误译',
  },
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
  'Golem.desc': {
    from: ['remixed', 'Golem_Desc'],
    edits: [
      [
        ' Kraft der elementaren Beschwörung zu kombinieren. Sie nutzen Erdelementare, um ihre mechanischen Golemkörper zu "beseelen"',
        'en Macht der elementaren Beschwörung zu kombinieren. Sie nutzten Erdgeister, um ihre mechanischen Golemkörper zu "beseelen",',
      ],
    ],
    reason: '按评审意见订正拼写、标点、语法和误译',
  },
  'Goo.name': ['shattered', 'actors.mobs.goo.name'],
  'Goo.desc': {
    own: '自译，未经母语者审校',
  },
  'Goo.spawnName': {
    own: '自译，未经母语者审校',
  },
  'Goo.pumping': ['shattered', 'actors.mobs.goo.pumpup'],
  'Goo.glurp': {
    from: ['shattered', 'actors.mobs.goo.defeated'],
    edits: [['glupp....', 'glupp...']],
    reason: '多出一个句点',
  },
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
  'Undead.desc': {
    from: ['remixed', 'Undead_Desc'],
    edits: [['nden ', 'nden Menge ']],
    reason: '按评审意见订正拼写、标点、语法和误译',
  },
  'Mimic.name': ['shattered', 'actors.mobs.mimic.name'],
  'Mimic.desc': {
    from: ['remixed', 'Mimic_Desc'],
    edits: [
      [
        'cs sind magische Kreaturen, die jede beliebige Form annehmen können. In Verließen wählen sie fast immer die Form einer Schatztruhe, weil sie wissen das man damit Abenteurer zu sich locken kann',
        'ks sind magische Wesen, die jede beliebige Gestalt annehmen können. In Verliesen wählen sie fast immer die Gestalt einer Schatztruhe, weil sie wissen, wie man Abenteurer anlockt',
      ],
      ['In Verliesen', 'In Dungeons'],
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
  'Scorpio.desc': {
    from: ['remixed', 'Scorpio_Desc'],
    edits: [['lähme', 'verkrüppel']],
    reason: '按评审意见订正拼写、标点、语法和误译',
  },
  'Senior.name': ['shattered', 'actors.mobs.senior.name'],
  'Shaman.name': ['shattered', 'actors.mobs.shaman.name'],
  'Shaman.desc': {
    from: ['remixed', 'Shaman_Desc'],
    edits: [
      [
        'schamanen bevorzugen Kampfzauber um ihre fehlende Stärke auszugleichen. Sie zögern nicht, sie auf jeden anzuwenden',
        '-Schamanen bevorzugen Kampfzauber, um ihre fehlende Stärke auszugleichen. Sie zögern nicht, sie auf jeden anzuwenden,',
      ],
    ],
    reason:
      '按术语对照表、统一称呼、填入名字用原形，订正原译文；按评审意见订正拼写、标点、语法和误译',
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
  'Spinner.desc': {
    from: ['remixed', 'Spinner_Desc'],
    edits: [
      [
        ', ängstliche Höhlenspinne versucht es, direkten Kampf zu vermeiden, bevorzugt es in einiger Entfernung zu warten, während ihre Opfer, eingewickelt in ihr klebriges Spinnennetz, langsam an ihrem giftigen Biss sterben',
        'n, pelzigen Höhlenspinnen versuchen, den direkten Kampf zu vermeiden. Sie warten lieber in einiger Entfernung, während ihr Opfer, verstrickt in das ausgeschiedene Spinnennetz, langsam an ihrem giftigen Biss stirbt',
      ],
    ],
    reason: '按评审意见订正拼写、标点、语法和误译',
  },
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
        'Die verführerische Dämonin (auf eine gothische Art ) benutzt ihren Zauber um den Helden zu betören. Durch diesen Zauber kann der Held nicht angreifen, bis der Zauber aufhör',
        'Succubi sind Dämoninnen, die wie verführerische Mädchen (mit leichtem Gothic-Einschlag) aussehen. Mit ihrer Magie betört ein Succubus den Helden, der dann nichts angreifen kann, bis der Zauber nachläss',
      ],
    ],
    reason:
      '按术语对照表、统一称呼、填入名字用原形，订正原译文；按评审意见订正拼写、标点、语法和误译',
  },
  'Swarm.name': ['shattered', 'actors.mobs.swarm.name'],
  'Swarm.defenseVerb': ['remixed', 'Swarm_Defense'],
  'Swarm.desc': {
    from: ['shattered', 'actors.mobs.swarm.desc'],
    edits: [
      [
        'Schwarm Fliegen summt verärgert. Jeder nicht-magischer Angriff wird ihn in zwei kleinere aber genau ',
        'Fliegenschwarm summt verärgert. Jeder nicht-magische Angriff wird ihn in zwei kleinere, aber genau',
      ],
    ],
    reason:
      '按术语对照表、统一称呼、填入名字用原形，订正原译文；按评审意见订正拼写、标点、语法和误译',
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
  'Yog.desc': {
    from: ['remixed', 'Yog_Desc'],
    edits: [
      [
        'e alte Gottheit, ein mächtiges Wesen aus dem Reich des Chaos. Ein Jahrhundert zuvor konnten die alten Zwerge den Krieg gegen seine Armeen von Dämonen endlich gewinnen, waren aber nicht in der Lage, die Gottheit selbst zu töten. Stattdessen haben sie ihn in den Hallen unter ihrer Stadt eingesperrt, daran glaubend, dass er zu schwach sei, sich jemals wieder zu erheben',
        ' Alter Gott, ein mächtiges Wesen aus den Reichen des Chaos. Vor einem Jahrhundert gewannen die alten Zwerge nur knapp den Krieg gegen seine Dämonenarmee, konnten den Gott selbst aber nicht töten. Stattdessen sperrten sie ihn in den Hallen unter ihrer Stadt ein, im Glauben, er sei zu schwach, um sich je wieder zu erheben.',
      ],
    ],
    reason: '按评审意见订正拼写、标点、语法和误译',
  },
  'Yog.hope': ['remixed', 'Yog_Info2'],
  'RottingFist.name': ['shattered', 'actors.mobs.yogfist$rottingfist.name'],
  'BurningFist.name': ['shattered', 'actors.mobs.yogfist$burningfist.name'],
  'Larva.name': ['shattered', 'actors.mobs.yogdzewa$larva.name'],
} satisfies TranslationSources<typeof en>;
