import type { WikiTranslation } from '../../core/translations';
import type { en } from './en';

export default {
  spoilerBadges: 'Ĉi tiu paĝo montras, kiel oni gajnas ĉiun ordenon.',
  spoilerChallenges:
    'Ĉi tiu paĝo montras, kion ĉiu defio ŝanĝas kaj kiel la poentaro estas kalkulata.',
  intro:
    'Ĉiu gajnita ordeno restas por ĉiuj postaj ludoj. La kalkuliloj de la plej multaj ordenoj rekomencas de nulo en ĉiu nova ludo.',
  listTitle: 'Kiel la listo kaŝas ordenojn',
  listRule:
    'La listo en la ludo montras nur la plej bonan el ĉiu grupo: la plej altan nivelon de ŝtupa ordeno; la plej lastan el la ordenoj pri ĉefmonstroj; la ordenon pri ĉiuj kvar mortokaŭzoj anstataŭ la unuopaj; la ordenon pri ĉiuj aĵoj anstataŭ la kvar pri identigado; ĉiun alian ordenon sub “Venko” anstataŭ la unua ordeno pri la amuleto; la ordenon pri ĉiuj specialiĝoj anstataŭ tiu pri ĉiuj klasoj. La kaŝitaj ordenoj tamen restas gajnitaj.',
  unlocks: 'Kion ordenoj malŝlosas',
  unlockNeeds: '{what}: necesas {badge}',
  colon: ': ',
  unlockHuntress: 'la klaso {name}',
  unlockTome:
    'Post kiam klaso kolektis la libron {tome} de la planko (ankaŭ se la dorsosako estas plena), ĝiaj postaj ludoj komenciĝas kun unu. Se vi tiam atingas la ĉefmonstron {boss}, ne elektinte specialiĝon, ĝi ne faligas duan.',
  run: 'en unu ludo',
  across: 'tra pluraj ludoj',
  groupGrowth: 'Nivelo, povo, aĵoj',
  groupKills: 'Batalado',
  groupBosses: 'Ĉefmonstroj',
  groupCollect: 'Kolektado kaj identigado',
  groupDeaths: 'Mortoj',
  groupVictory: 'Venko',
  groupGames: 'Nombro de ludoj',
  level: 'La heroo atingas la suban nivelon.',
  strength:
    'La baza povo atingas la suban valoron post trinko de {a} aŭ {b}. Senforteco ne malaltigas ĝin por ĉi tiuj ordenoj.',
  itemLevel:
    'Havu aĵon, kies nivelon vi konas kaj kiu atingas la suban nivelon. Tio estas kontrolata, kiam vi kolektas, identigas aŭ plibonigas ĝin.',
  monsters:
    'En unu ludo mortas la sube donita nombro da malamikaj monstroj. Mortoj pro kaptiloj aŭ aliaj kaŭzoj kalkuliĝas, dum vi vivas.',
  piranhas: {
    one: 'Nombro de mortoj en unu ludo: {n} × {piranha}.',
    other: 'Nombro de mortoj en unu ludo: {n} × {piranha}.',
  },
  night: {
    one: '{n} nokta mortigo sinsekve. Keletaĝo validas kiel nokta, se vi eniris ĝin antaŭ la horo {hour} laŭ loka tempo; remalfermo de konservita ludo juĝas tion denove laŭ la tiama horo. Mortigo en keletaĝo, kiu ne validas kiel nokta, nuligas la kalkulon.',
    other:
      '{n} noktaj mortigoj sinsekve. Keletaĝo validas kiel nokta, se vi eniris ĝin antaŭ la horo {hour} laŭ loka tempo; remalfermo de konservita ludo juĝas tion denove laŭ la tiama horo. Mortigo en keletaĝo, kiu ne validas kiel nokta, nuligas la kalkulon.',
  },
  noKill:
    'De kiam vi unuafoje atingas keletaĝon ĝis vi unuafoje atingas la sekvan pli profundan, neniu malamika monstro mortas ie ajn en la labirinto; la ordenon vi ricevas, kiam vi iras malsupren per ŝtuparo. Alveno per falo, aŭ iro de la keletaĝo {shop} al la sekva, donas nenion tuj, sed ĝis vi atingas novan pli profundan keletaĝon, regrimpo kaj nova malsupreniro per ŝtuparo ankoraŭ donas ĝin. Ĉefmonstraj keletaĝoj ne kalkuliĝas. Fermo kaj remalfermo de Pixel Dungeon nuligas kaj jam gajnitan ŝancon kaj la kurantan intervalon.',
  combo: {
    one: 'Kiel {gladiator}, atingu fraparon de {n} bato per proksimbatala armilo. Nudaj manoj kaj ĵetarmiloj ne kalkuliĝas.',
    other:
      'Kiel {gladiator}, atingu fraparon de {n} batoj per proksimbatala armilo. Nudaj manoj kaj ĵetarmiloj ne kalkuliĝas.',
  },
  grim: 'Trafu per armilo kun la ensorĉo {death} kaj mortigu la celon per ĝia tuja mortigo.',
  rare: 'Mortigu ĉiun el ĉi tiuj maloftaj monstroj almenaŭ unufoje, en ajnaj ludoj. Monstro, kiu falas en abismon, kalkuliĝas en la sumo de mortigitaj monstroj, sed ne ĉi tie. Ili estas:',
  boss: 'Mortigu la ĉefmonstron {boss} ({floor}).',
  bossClasses: 'Mortigu la ĉefmonstron {boss} unufoje per ĉiu el la kvar klasoj.',
  bossSubclasses:
    'Mortigu la ĉefmonstron {boss} unufoje per ĉiu el la ok specialiĝoj. Heroo sen specialiĝo ne kalkuliĝas.',
  gold: 'Kolektu entute la sube donitan kvanton da oro en unu ludo. Mono el vendado ankaŭ kalkuliĝas, kaj elspezado ne malpliigas la sumon.',
  food: 'Manĝu la sube donitan nombron da fojoj en unu ludo. Ĉia manĝaĵo kalkuliĝas.',
  cooked:
    'Faru eliksiron el semoj en alĥemia kuirpoto la sube donitan nombron da fojoj en unu ludo.',
  identified: {
    one: 'Konu {n} el la {total} specoj en unu ludo; la lasta tiam identiĝas aŭtomate. La specoj konataj de la komenco kalkuliĝas.',
    other:
      'Konu {n} el la {total} specoj en unu ludo; la lasta tiam identiĝas aŭtomate. La specoj konataj de la komenco kalkuliĝas.',
  },
  identifiedRings: {
    one: 'Konu ajnan {n} el la {total} specoj en unu ludo, kvankam la priskribo diras “ĉiuj”. La specoj konataj de la komenco kalkuliĝas.',
    other:
      'Konu ajnajn {n} el la {total} specoj en unu ludo, kvankam la priskribo diras “ĉiuj”. La specoj konataj de la komenco kalkuliĝas.',
  },
  allItems:
    'Gajnu ĉiujn kvar suprajn ordenojn pri identigado, en ajnaj ludoj. Ĝi estas donata en la ludo, en kiu vi gajnas unu el ili, kiam la aliaj tri jam estas gajnitaj.',
  bags: 'Akiru ĉiujn jenajn sakojn en la sama ludo:',
  soldOn: 'vendejo; keletaĝo: {floors}',
  haggler:
    'Kolektu la aĵon {ring}. Ĝi ne estas inter la hazarde aperantaj ringoj. Ankaŭ la skeletaj restaĵoj de antaŭa heroo povas enteni ĝin.',
  thorns:
    'Kolektu la aĵon {ring}. Ĝi ne estas inter la hazarde aperantaj ringoj. Ankaŭ la skeletaj restaĵoj de antaŭa heroo povas enteni ĝin.',
  droppedBy: 'Faligas ĝin',
  deathNote:
    'Morto kalkuliĝas nur, kiam la ludo vere finiĝas: se {ankh} revivigas vin, la morto ne kalkuliĝas, escepte de mortoj pro skribaĵo.',
  fire: 'Mortu pro damaĝo de la efiko {what}.',
  poison: 'Mortu pro damaĝo de la efiko {what}.',
  gas: 'Mortu en toksa gaso. Aliaj gasoj ne kalkuliĝas.',
  hunger: 'Mortu pro malsato.',
  glyph: 'Mortu pro damaĝo, kiun kaŭzas la skribaĵo sur via propra defendaĵo: {list}.',
  fall: 'Mortu pro la damaĝo de falo en abismon.',
  yasd: 'Mortu pro fajro, veneno, toksa gaso kaj malsato, pro ĉiu almenaŭ unufoje, en ajnaj ludoj.',
  victory: 'Kolektu la aĵon {amulet}. Ne necesas eliri viva.',
  victoryClasses: 'Kolektu la aĵon {amulet} per ĉiu el la kvar klasoj.',
  happyEnd: 'Portu la aĵon {amulet} supren kaj eliru el la unua keletaĝo.',
  champion:
    'Venku kun almenaŭ unu aktiva defio, ĉu forlasante la labirinton, ĉu finante la ludon ĉe la amuleto.',
  games:
    'Finu entute la sube donitan nombron da ludoj: kalkuliĝas ĉiu morto aŭ venko, kiu eniras la rangliston. Forlasitaj ludoj ne kalkuliĝas.',
  hidden: 'Kaŝitaj registroj',
  hiddenText:
    'Kelkaj kondiĉoj estas registrataj sen propra ordeno: kiuj klasoj mortigis la unuan ĉefmonstron, kiuj specialiĝoj mortigis la trian, kiuj klasoj kolektis la Tomon de majstreco (la “ordeno de majstreco”, kiun mencias aliaj paĝoj) aŭ la amuleton, kiuj maloftaj monstroj estis mortigitaj, kaj kiujn sakojn vi akiris en ĉi tiu ludo.',
  threshold: 'Necesas',
  comboTable: 'tabelo de fraparoj',
  unobtainable: 'Negajneblaj ordenoj',
  unobtainableText:
    'Ĉi tiu ordeno ekzistas en la datumoj de la ludo, sed nenio aljuĝas ĝin (la funkcio por donacoj, al kiu ĝi apartenis, ne estas parto de ĉi tiu ludo):',
  challengesIntro:
    'La defioj malŝlosiĝas, kiam vi havas la ordenon {badge}. Elektu ilin antaŭ ol komenci novan ludon, en ajna kombino. Dum tiu ludo vi ne povas ŝanĝi ilin.',
  effectsOnRecords:
    'La formulo de la poentaro kaj la ordo de la ranglisto ignoras la defiojn, sed la oro, kiu anstataŭas malpermesitajn aĵojn, tamen kalkuliĝas en la poentaro kaj por la ordenoj pri oro. Ordenoj estas gajneblaj kiel kutime, krom tiuj listigitaj sub ĉiu defio; venko donas ankaŭ la ordenon {badge}.',
  goldTitle: 'Kion signifas “anstataŭigata per oro”',
  goldRule:
    'Ĉiufoje, kiam malpermesita aĵo estus metita sur la plankon – trovaĵoj de la keletaĝo, varoj en vendejo, faligaĵoj de monstroj, rezultoj de alĥemio, aŭ aĵo, kiun vi lasas fali aŭ ĵetas kaj kiu alteriĝas – ĝi fariĝas oro egala al sia vendoprezo (neidentigita aĵo validas laŭ sia prezo kiel neidentigita). En vendejo tiun oron vi povas preni senpage. Aĵoj, kiuj iras rekte en vian dorsosakon, ne ŝanĝiĝas.',
  replaced: 'Anstataŭigataj per oro',
  blocks: 'Malebligas ĉi tiujn ordenojn',
  noFood: 'La manĝaĵo, kun kiu vi komencas, restas.',
  noArmor:
    'Vi konservas la komencan defendaĵon ({cloth}). La defendaĵa rekompenco de {ghost} ĉiam estas {cloth} kun nivelo {level}; se la dorsosako estas plena, ĝi falas sur la plankon kaj fariĝas oro. Klasan defendaĵon vi ankoraŭ povas fari, sed ĝia vendoprezo estas nulo: kiam ĝi estas metita sur la plankon (lasita fali, ĵetita aŭ demetita kun plena dorsosako), ĝi perdiĝas.',
  noHealing:
    '{well} ankoraŭ povas transformi alian eliksiron en eliksiron de sano. Aliaj manieroj resaniĝi ne estas tuŝataj. La ordeno {badge} ankoraŭ estas gajnebla: kiam vi konas la aliajn specojn, ĉi tiu identiĝas aŭtomate.',
  noHerbalism:
    'Tretado de alta herbo donas nek semojn nek roserojn. Semoj el aliaj fontoj restas. La specialiĝo {warden} ankoraŭ ricevas ŝelhaŭton de herbo.',
  swarm:
    'Kiam dormanta monstro rimarkas sian celon (kutime vin, eble spegulan figuron), ĉiuj aliaj monstroj en la keletaĝo estas vokataj al la loko, kie la celo estas en tiu momento. La vokon ignoras: {statue}, {yog}, komercistoj kaj aliaj nemalamikaj kreaĵoj.',
  darkness: {
    one: 'En la sube listigitaj keletaĝoj la vidatingo estas pli mallonga; en la aliaj ĝi ne ŝanĝiĝas, kaj ankaŭ la vidatingo de monstroj restas sama. Dum {torch} lumas por vi, vi eĉ tiam vidas {n} ĉelon for.',
    other:
      'En la sube listigitaj keletaĝoj la vidatingo estas pli mallonga; en la aliaj ĝi ne ŝanĝiĝas, kaj ankaŭ la vidatingo de monstroj restas sama. Dum {torch} lumas por vi, vi eĉ tiam vidas {n} ĉelojn for.',
  },
  floorsHead: 'Keletaĝoj',
  normalHead: 'Kutime',
  darkHead: 'Mallumen',
  noScrolls:
    '{upgrade} ankoraŭ estas trovebla, kaj {wipe} ne estas tuŝata. En {well}, {upgrade} fariĝas {enchant}. La skribrulaĵoj, kiujn vi konas de la komenco, restas konataj.',
  rankings: 'Ranglisto kaj poentaro',
  scoreRule:
    'Poentaro = (oro kolektita en la ludo + nivelo de la heroo × plej profunda atingita keletaĝo × {k}), ĉe venko multiplikita per {win}. Mono el vendado kalkuliĝas kiel kolektita, kaj elspezado ne malpliigas ĝin.',
  rankingKept: {
    one: 'La ranglisto konservas {n} ludon, ordigitan laŭ poentaro. La plej lasta ĉiam restas, eĉ kun malalta poentaro.',
    other:
      'La ranglisto konservas {n} ludojn, ordigitajn laŭ poentaro. La plej lasta ĉiam restas, eĉ kun malalta poentaro.',
  },
  identifiedWands: {
    one: 'Konu {n} el la {total} specoj en unu ludo; la lasta tiam identiĝas aŭtomate. La specoj konataj de la komenco kalkuliĝas. {wand} ĉiam estas konata kaj ne estas unu el la {total}.',
    other:
      'Konu {n} el la {total} specoj en unu ludo; la lasta tiam identiĝas aŭtomate. La specoj konataj de la komenco kalkuliĝas. {wand} ĉiam estas konata kaj ne estas unu el la {total}.',
  },
} satisfies WikiTranslation<typeof en>;
