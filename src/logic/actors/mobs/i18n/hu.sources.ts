// 每条匈牙利语译文出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

export default {
  'Mob.died': {
    from: ['remixed', 'Mob_Died'],
    edits: [['Hallod hogy valami meghalt a távolban', 'Hallod, hogy valami meghalt a távolban']],
    reason: '对照英文改正，未经母语者审校',
  },
  'Mob.description': ['remixed', 'Mob_Desc'],
  'Mob.yell': { own: '自译，未经母语者审校' },
  'Mob.exp': { own: '自译，未经母语者审校' },
  'Sleeping.status': {
    from: ['remixed', 'Mob_StaSleepingStatus'],
    edits: [['Ez a %s alszik', '{name}: alszik']],
    reason: '对照英文改正，未经母语者审校',
  },
  'Wandering.status': {
    from: ['remixed', 'Mob_StaWanderingStatus'],
    edits: [['Ez a %s kóborol', '{name}: kóborol']],
    reason: '对照英文改正，未经母语者审校',
  },
  'Hunting.status': {
    from: ['remixed', 'Mob_StaHuntingStatus'],
    edits: [['Ez a %s vadászik', '{name}: vadászik']],
    reason: '对照英文改正，未经母语者审校',
  },
  'Fleeing.status': {
    from: ['remixed', 'Mob_StaFleeingStatus'],
    edits: [['Ez a %s menekül', '{name}: menekül']],
    reason: '对照英文改正，未经母语者审校',
  },
  'Passive.status': {
    from: ['remixed', 'Mob_StaPassiveStatus'],
    edits: [['Ez a %s békés', '{name}: nem támad']],
    reason: '对照英文改正，未经母语者审校',
  },
  'Acidic.name': ['shattered', 'actors.mobs.acidic.name'],
  'Albino.name': ['shattered', 'actors.mobs.albino.name'],
  'Bandit.name': ['shattered', 'actors.mobs.bandit.name'],
  'Bat.name': ['shattered', 'actors.mobs.bat.name'],
  'Bat.defenseVerb': {
    from: ['remixed', 'Bat_Defense'],
    edits: [['kikerülve', 'elhajolt']],
    reason: '对照英文改正，未经母语者审校',
  },
  'Bat.desc': ['remixed', 'Bat_Desc'],
  'Brute.name': ['shattered', 'actors.mobs.brute.name'],
  'Brute.desc': {
    from: ['remixed', 'Brute_Desc'],
    edits: [
      [
        'A nehézfiúk a legnagyobbak, legerősebbek és legkeményebbek a gnollok között. Amikor súlyosan sérülnek megvadulnak, és még több sebzést okoznak az ellenfeleiknek.',
        'A vadállatok a legnagyobb, legerősebb és legszívósabb gnollok. Súlyosan megsebesülve megvadulnak, és még nagyobb sebzést okoznak az ellenségeiknek.',
      ],
    ],
    reason: '对照英文改正，未经母语者审校',
  },
  'Brute.enraged': ['remixed', 'Brute_Enraged'],
  'Brute.enragedStatus': ['shattered', 'actors.mobs.brute.enraged'],
  'Crab.name': ['shattered', 'actors.mobs.crab.name'],
  'Crab.defenseVerb': ['shattered', 'actors.mobs.monk.parried'],
  'Crab.desc': ['remixed', 'Crab_Desc'],
  'CursePersonification.name': { own: '自译，未经母语者审校' },
  'CursePersonification.desc': { own: '自译，未经母语者审校' },
  'DM300.name': { own: '自译，未经母语者审校' },
  'DM300.desc': {
    from: ['remixed', 'DM300_Desc'],
    edits: [
      [
        'A gépezetet a Törpök építették néhány évszázaddal ezelőtt. Később a Törpök elkezdték a gépeket gólemekkel, elementálokkal, és még démonokkal is helyettesíteni. Végül is később ez vezetett a civilizációjuk hanyatlásához is. A DM-300 és a hasonló gépek általában építkezésekhez és bányászáshoz voltak használva, és néhány esetben a város védelmében is fontos szerepet játszottak.',
        'Ezt a gépezetet a törpék építették több évszázaddal ezelőtt. Később a törpék a gépeket gólemekre, elementálokra, sőt démonokra kezdték cserélni. Végül ez vezetett civilizációjuk hanyatlásához. A DM-300-at és a hasonló gépeket általában építkezésre és bányászatra, néha a város védelmére használták.',
      ],
    ],
    reason: '对照英文改正，未经母语者审校',
  },
  'DM300.otherName': { own: '自译，未经母语者审校' },
  'DM300.repairs': {
    from: ['remixed', 'DM300_Info1'],
    edits: [['DM-300 javítja magát!', 'A DM-300 megjavítja magát!']],
    reason: '对照英文改正，未经母语者审校',
  },
  'DM300.missionFailed': ['remixed', 'DM300_Info2'],
  'DM300.unauthorised': { own: '自译，未经母语者审校' },
  'Elemental.name': ['shattered', 'actors.mobs.elemental$fireelemental.name'],
  'Elemental.desc': {
    from: ['remixed', 'FireElemental_Desc'],
    edits: [
      [
        'A kóborló tűz elemetálok valami sokkal nagyob teremtmény megidézésének a melléktermékei. Túlságosan kaotikus természetűek és ezáltal irányíthatatlanok még a leghatalmasabb démonológusok számára is.',
        'A kóborló tűzelementálok hatalmasabb lények megidézésének melléktermékei. Természetük túl kaotikus ahhoz, hogy akár a leghatalmasabb démonológus is irányíthassa őket.',
      ],
    ],
    reason: '对照英文改正，未经母语者审校',
  },
  'Eye.name': ['shattered', 'actors.mobs.eye.name'],
  'Eye.desc': {
    from: ['remixed', 'Eye_Desc'],
    edits: [
      [
        'Ezt a démont úgy is ismerik mint a "gyűlölet gömbje", mivel amikor megpillant egy ellenséget, azonnal halálsugarat bocsájt ki rá, attól függetlenül, hogy a közelben van e szövetségese vagy sem, így ilyenkor gyakran azokat is megsebzi.',
        'Ennek a démonnak az egyik másik neve a „gyűlölet gömbje”, mert ha ellenséget lát, meggondolatlanul használja a halálpillantását, sokszor a szövetségeseivel sem törődve és őket is megsebezve.',
      ],
    ],
    reason: '对照英文改正，未经母语者审校',
  },
  'Eye.deathgaze': {
    from: ['remixed', 'Eye_Kill'],
    edits: [['%s halálsugara megölt téged...', '{name} halálpillantása végzett veled...']],
    reason: '对照英文改正，未经母语者审校',
  },
  'FetidRat.name': ['shattered', 'actors.mobs.fetidrat.name'],
  'FetidRat.defenseVerb': {
    from: ['remixed', 'Bat_Defense'],
    edits: [['kikerülve', 'elhajolt']],
    reason: '对照英文改正，未经母语者审校',
  },
  'FetidRat.desc': {
    from: ['remixed', 'FetidRat_Desc'],
    edits: [
      [
        'Ez az erszényes patkány sokkal nagyobb mint a normális példányok. Valami féle felhő veszi körül.',
        'Ez az erszényes patkány sokkal nagyobb a szokásosnál. Bűzös felhő veszi körül.',
      ],
    ],
    reason: '对照英文改正，未经母语者审校',
  },
  'Gnoll.name': ['shattered', 'actors.mobs.gnoll.name'],
  'Gnoll.desc': ['shattered', 'actors.mobs.gnoll.desc'],
  'Golem.name': ['shattered', 'actors.mobs.golem.name'],
  'Golem.defenseVerb': {
    from: ['shattered', 'actors.mobs.golem.def_verb'],
    edits: [['védte', 'blokkolt']],
    reason: '对照英文改正，未经母语者审校',
  },
  'Golem.desc': {
    from: ['remixed', 'Golem_Desc'],
    edits: [
      [
        'A Törpök megpróbálták kombinálni a mérnöki tudásukat ujdonsült elementál összeállító erejükkel. A föld szellemét használták különböző mehanikus gólemek lelkeként, amivel úgy hitték sokkal jobban lehet majd őket irányítani. Ennek ellenére a szertartás során a legkisebb hiba is végzetes lázadást eredményezhet.',
        'A törpék megpróbálták ötvözni mérnöki tudásukat az elemek megkötésének újonnan szerzett hatalmával. A föld szellemeit használták a gólemek gépi testének „lelkeként”, mert ezeket tartották a legirányíthatóbbnak. Ennek ellenére a szertartás legkisebb hibája is lázadáshoz vezethetett.',
      ],
    ],
    reason: '对照英文改正，未经母语者审校',
  },
  'Goo.name': ['shattered', 'actors.mobs.goo.name'],
  'Goo.desc': { own: '自译，未经母语者审校' },
  'Goo.spawnName': { own: '自译，未经母语者审校' },
  'Goo.pumping': ['shattered', 'actors.mobs.goo.pumpup'],
  'Goo.glurp': ['shattered', 'actors.mobs.goo.defeated'],
  'Goo.glurpGlurp': ['shattered', 'actors.mobs.goo.notice'],
  'King.name': {
    from: ['remixed', 'King_Name'],
    edits: [['A törpök királya', 'törpekirály']],
    reason: '对照英文改正，未经母语者审校',
  },
  'King.defenseVerb': ['shattered', 'actors.mobs.monk.parried'],
  'King.desc': { own: '自译，未经母语者审校' },
  'King.otherName': { own: '自译，未经母语者审校' },
  'King.cannotKill': {
    from: ['remixed', 'King_Info1'],
    edits: [
      [
        'Nem tudsz megölni, %s... Én... halhatatlan vagyok...',
        'Nem ölhetsz meg, {hero}... Én... halhatatlan vagyok...',
      ],
    ],
    reason: '对照英文改正，未经母语者审校',
  },
  'King.arise': {
    from: ['remixed', 'King_Info2'],
    edits: [['Emelkedjetek, rabszolgák!', 'Keljetek fel, rabszolgák!']],
    reason: '对照英文改正，未经母语者审校',
  },
  'King.howDare': {
    from: ['remixed', 'King_Info3'],
    edits: [['Hogy merészelsz!', 'Hogy merészeled!']],
    reason: '对照英文改正，未经母语者审校',
  },
  'Undead.name': {
    from: ['remixed', 'Undead_Name'],
    edits: [['élőhalott törp', 'élőholt törpe']],
    reason: '对照英文改正，未经母语者审校',
  },
  'Undead.defenseVerb': {
    from: ['shattered', 'actors.mobs.npcs.blacksmith.def_verb'],
    edits: [['védte', 'blokkolt']],
    reason: '对照英文改正，未经母语者审校',
  },
  'Undead.desc': {
    from: ['remixed', 'Undead_Desc'],
    edits: [
      [
        'Ezek az élőhalott törpök a Törpök Királyának akaratából éledtek fel aki hűséges alattvalóit szólította. Úgy néznek ki mint egy normális csontváz, csak sokkoló mennyiségű arcszőrzettel.',
        'Ezek az élőholt törpék, akiket a törpekirály akarata támasztott fel, egykor az udvarához tartoztak. Csontváznak látszanak, elképesztő mennyiségű arcszőrzettel.',
      ],
    ],
    reason: '对照英文改正，未经母语者审校',
  },
  'Mimic.name': ['shattered', 'actors.mobs.mimic.name'],
  'Mimic.desc': { own: '自译，未经母语者审校' },
  'Monk.name': ['shattered', 'actors.mobs.monk.name'],
  'Monk.defenseVerb': ['shattered', 'actors.mobs.monk.parried'],
  'Monk.desc': {
    from: ['remixed', 'Monk_Desc'],
    edits: [
      [
        'Ezek a szerzetesek fanatikusok, akik arra szentelték az életüket hogy a városuk titkait védjék minden idegentől. Nem használnak semmilyen fegyvert vagy páncélt, kizárolag a pusztakezes harcra támaszkodnak.',
        'Ezek a szerzetesek fanatikusok, akik annak szentelték magukat, hogy megvédjék városuk titkait minden idegentől. Nem használnak sem páncélt, sem fegyvert, kizárólag a pusztakezes harc művészetére hagyatkoznak.',
      ],
    ],
    reason: '对照英文改正，未经母语者审校',
  },
  'Monk.disarm': {
    from: ['remixed', 'Monk_Disarm'],
    edits: [['%1$s kiütötte a %2$st a kezedből!', '{name} kiütötte a kezedből: {weapon}!']],
    reason: '对照英文改正，未经母语者审校',
  },
  'Piranha.name': ['shattered', 'actors.mobs.piranha.name'],
  'Piranha.desc': {
    from: ['remixed', 'Piranha_Desc'],
    edits: [
      [
        'Ezek a húsevő halak nem őshonosak ilyen földalatti tavakban. Külön azért lettek idehozva hogy ilyen elárasztott kincseskamrákat védjenek velük.',
        'Ezek a húsevő halak nem őshonosak ilyen földalatti tavakban. Kifejezetten az elárasztott kincseskamrák védelmére tenyésztették őket.',
      ],
    ],
    reason: '对照英文改正，未经母语者审校',
  },
  'Rat.name': ['shattered', 'actors.mobs.rat.name'],
  'Rat.desc': {
    from: ['remixed', 'Rat_Desc'],
    edits: [
      [
        'Az erszényes patkányok agresszívak, de elég gyenge lakói a csatornáknak. Egyedül nagy számban veszélyesek.',
        'Az erszényes patkányok agresszívak, de elég gyenge lakói a csatornáknak. Csak nagy számban veszélyesek.',
      ],
    ],
    reason: '对照英文改正，未经母语者审校',
  },
  'Scorpio.name': ['shattered', 'actors.mobs.scorpio.name'],
  'Scorpio.desc': {
    from: ['remixed', 'Scorpio_Desc'],
    edits: [['Messziröl', 'Messziről']],
    reason: '对照英文核对后改正',
  },
  'Senior.name': ['shattered', 'actors.mobs.senior.name'],
  'Shaman.name': ['shattered', 'actors.mobs.shaman.name'],
  'Shaman.desc': {
    from: ['remixed', 'Shaman_Desc'],
    edits: [
      [
        'A leginteligensebb gnollok tudják csak elsajátítani a sámánidztikud mágiát. A gnoll sámánok a csatában a varázslatokat részesítik előnyben mivel nem különösebben erősek, egyáltalán nem haboznak használni tudásokat ha valaki megkérdőjelezi helyüket a falkában.',
        'A legértelmesebb gnollok képesek elsajátítani a sámánmágiát. A gnoll sámánok az erő hiányát harci varázslatokkal pótolják, és habozás nélkül bevetik azok ellen, akik megkérdőjelezik a törzsben betöltött helyüket.',
      ],
    ],
    reason: '对照英文改正，未经母语者审校',
  },
  'Shaman.lightning': {
    from: ['remixed', 'Shaman_Killed'],
    edits: [['%s villám gömbje megölt téged...', '{name} villámcsapása végzett veled...']],
    reason: '对照英文改正，未经母语者审校',
  },
  'Shielded.name': {
    from: ['remixed', 'Shielded_Name'],
    edits: [['páncélos nehézfiú', 'pajzsos vadállat']],
    reason: '对照英文改正，未经母语者审校',
  },
  'Shielded.defenseVerb': {
    from: ['shattered', 'actors.mobs.npcs.blacksmith.def_verb'],
    edits: [['védte', 'blokkolt']],
    reason: '对照英文改正，未经母语者审校',
  },
  'Skeleton.name': ['shattered', 'actors.mobs.skeleton.name'],
  'Skeleton.defenseVerb': {
    from: ['shattered', 'actors.mobs.skeleton.def_verb'],
    edits: [['védte', 'blokkolt']],
    reason: '对照英文改正，未经母语者审校',
  },
  'Skeleton.desc': {
    from: ['remixed', 'Skeleton_Desc'],
    edits: [
      [
        'A csontvázak a szerencsétlen kalandorok és a kazamata korábbi lakóinak tetemeiből állnak, amelyet a mélységből jövő gonosz mágia keltett életre. Miután elég sérülés érte őket egy szilánkos robbanással esnek szét elemi darabokra.',
        'A csontvázak a szerencsétlenül járt kalandorok és a kazamata lakóinak csontjaiból állnak, amelyeket a mélyből áradó gonosz mágia keltett életre. Ha elég sérülés éri őket, csontrobbanás kíséretében szétesnek.',
      ],
    ],
    reason: '对照英文改正，未经母语者审校',
  },
  'Skeleton.explosion': ['shattered', 'actors.mobs.skeleton.explo_kill'],
  'Spinner.name': ['shattered', 'actors.mobs.spinner.name'],
  'Spinner.desc': {
    from: ['remixed', 'Spinner_Desc'],
    edits: [
      [
        'Ezek a zöldes szőrös barlangi pókok megpróbálják elkerülni a közvetlen harcot, általában a távolból kivárják ameddig az áldozatuk belegabalyodik a finoman szőtt hálójukba majd szépen lassan belehal mérgező harapásukba.',
        'Ezek a zöldes szőrös barlangi pókok megpróbálják elkerülni a közvetlen harcot, általában a távolból kivárják, ameddig az áldozatuk belegabalyodik a finoman szőtt hálójukba, majd szépen lassan belehal mérgező harapásukba.',
      ],
    ],
    reason: '对照英文改正，未经母语者审校',
  },
  'Statue.name': ['shattered', 'actors.mobs.statue.name'],
  'Statue.desc': {
    from: ['remixed', 'Statue_Desc'],
    edits: [
      [
        'Azt hihetnéd hogy ez csak egy másik ronda szobra ennek a kazamatának, de a vörösen izzó szeme hamar elfeledteti veled ezt. Míg a szobor maga kőből készült addíg a _%s_ a kezében valódinak tűnik.',
        'Azt hihetnéd, hogy ez csak a kazamata egy újabb ronda szobra, de vörösen izzó szeme elárulja. Bár maga a szobor kőből van, a kezében tartott _{weapon}_ valódinak látszik.',
      ],
    ],
    reason: '对照英文改正，未经母语者审校',
  },
  'Succubus.name': {
    from: ['shattered', 'actors.mobs.succubus.name'],
    edits: [['parázna', 'szukkubusz']],
    reason: '对照英文改正，未经母语者审校',
  },
  'Succubus.desc': {
    from: ['remixed', 'Succubus_Desc'],
    edits: [
      [
        'A szukkubuszok démonok amik csábító női alakban jelennek meg (enyhén gót beütéső cicababaként). A varázserejét használva, a szukkubusz bármilyen hőst el tud csábítani, aki ezáltal képtelen lesz támadni ameddig a hatás aktív.',
        'A szukkubuszok csábító (kissé gótikus stílusú) lánynak látszó démonok. Mágiájával a szukkubusz elbájolhatja a hőst, aki a bűbáj elmúltáig semmit sem tud megtámadni.',
      ],
    ],
    reason: '对照英文改正，未经母语者审校',
  },
  'Swarm.name': ['shattered', 'actors.mobs.swarm.name'],
  'Swarm.defenseVerb': {
    from: ['remixed', 'Swarm_Defense'],
    edits: [['kikerülve', 'elhajolt']],
    reason: '对照英文改正，未经母语者审校',
  },
  'Swarm.desc': {
    from: ['shattered', 'actors.mobs.swarm.desc'],
    edits: [
      [
        'A halálos légyraj dühösen zümmög. Minden nem mágikus támadás két kisebb, de egyformán veszélyes rajjá osztja őket.',
        'A halálos légyraj dühösen zümmög. Minden nem mágikus támadás két kisebb, de ugyanolyan veszélyes rajra osztja.',
      ],
    ],
    reason: '对照英文改正，未经母语者审校',
  },
  'Tengu.name': ['shattered', 'actors.mobs.tengu.name'],
  'Tengu.desc': { own: '自译，未经母语者审校' },
  'Tengu.otherName': { own: '自译，未经母语者审校' },
  'Tengu.freeAtLast': {
    from: ['shattered', 'actors.mobs.tengu.defeated'],
    edits: [['Végre szabad vagyok...', 'Végre szabad...']],
    reason: '对照英文改正，未经母语者审校',
  },
  'Tengu.gotcha': ['shattered', 'actors.mobs.tengu.notice_gotcha'],
  'Thief.name': ['shattered', 'actors.mobs.thief.name'],
  'Thief.desc': { own: '自译，未经母语者审校' },
  'Thief.stole': {
    from: ['remixed', 'Thief_Stole'],
    edits: [['A %1$s ellopta tőled a %2$st!', '{name} ellopta tőled: {item}!']],
    reason: '对照英文改正，未经母语者审校',
  },
  'Thief.carries': {
    from: ['remixed', 'Thief_Carries'],
    edits: [
      [
        'A %1$s egy _%2$s_t hordoz. Egyértelműen lopott.',
        '\n\nEz a szörny ({name}) magánál hord egy nyilvánvalóan lopott tárgyat: _{item}_.',
      ],
    ],
    reason: '对照英文改正，未经母语者审校',
  },
  'Warlock.name': ['shattered', 'actors.mobs.warlock.name'],
  'Warlock.desc': { own: '自译，未经母语者审校' },
  'Warlock.shadowBolt': {
    from: ['remixed', 'Warlock_Killed'],
    edits: [['A %s árnyék gömbje megölt téged...', '{name} árnynyilaza végzett veled...']],
    reason: '对照英文改正，未经母语者审校',
  },
  'Wraith.name': ['shattered', 'actors.mobs.wraith.name'],
  'Wraith.defenseVerb': {
    from: ['remixed', 'Wraith_Defense'],
    edits: [['kikerülve', 'elhajolt']],
    reason: '对照英文改正，未经母语者审校',
  },
  'Wraith.desc': ['shattered', 'actors.mobs.wraith.desc'],
  'Yog.name': { own: '自译，未经母语者审校' },
  'Yog.otherName': { own: '自译，未经母语者审校' },
  'Yog.desc': {
    from: ['remixed', 'Yog_Desc'],
    edits: [
      [
        'Yog-Dzewa egy Öreg Isten, egy hatalmas erejű entitás a káosz síkjáról. Egy évezreddel ezelőtt, az ősi törp birodalom hatalmas áldozatok árán épphogy meg tudta nyerni a háborút a démoni seregei ellen, azonban képtelenek voltak elpusztítani magát az Öreg Istent. Helyette bebörtönözték egy a városuk alatt fekvő tárnában, reménykedve hogy sosem lesz újra ereje ahhoz hogy támadjon.',
        'Yog-Dzewa egy öreg isten, a káosz birodalmainak hatalmas lénye. Egy évszázaddal ezelőtt az ősi törpék alig nyerték meg a háborút a démonserege ellen, magát az istent pedig nem tudták megölni. Ehelyett a városuk alatti csarnokokba zárták, mert úgy hitték, túl gyenge ahhoz, hogy valaha is újra felemelkedjen.',
      ],
    ],
    reason: '对照英文改正，未经母语者审校',
  },
  'Yog.hope': {
    from: ['remixed', 'Yog_Info2'],
    edits: [['A remény csupán illúzió...', 'A remény csak illúzió...']],
    reason: '对照英文改正，未经母语者审校',
  },
  'RottingFist.name': ['shattered', 'actors.mobs.yogfist$rottingfist.name'],
  'BurningFist.name': ['shattered', 'actors.mobs.yogfist$burningfist.name'],
  'Larva.name': ['shattered', 'actors.mobs.yogdzewa$larva.name'],
} satisfies TranslationSources<typeof en>;
