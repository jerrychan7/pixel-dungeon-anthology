// Esperanto。取用次序：shattered-pixel-dungeon（提交 0fbf411d7）（均为 GPLv3）。
// 每一条取自哪里见同目录的 eo.sources.ts。2026-12-24 整理。
// 来源里没有的条目是自译，未经母语者审校；改过旧译文的地方见出处。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Bee: {
    name: 'orkolora abelo',
    desc: 'Malgraŭ sia malgrandeco, oraj abeloj kutime fervore protektas sian mastron. Tamen ili ne vivas longe.',
  },
  Blacksmith: {
    name: 'trolo forĝisto',
    gold1:
      'He, homo! Volas utili, ĉu? Prenu ĉi tiun pioĉon kaj minu por mi _ombran oron_, _15 pecoj_ sufiĉos. Kion signifas, kiel mi pagos? Vi avidulo…\nBone, bone, mi ne havas monon por pagi, sed mi povas forĝi ion por vi. Konsideru vin bonŝanca, mi estas la sola forĝisto ĉi tie.',
    blood1:
      'He, homo! Volas utili, ĉu? Prenu ĉi tiun pioĉon kaj _mortigu vesperton_ per ĝi, mi bezonas ĝian sangon sur la pinto. Kion signifas, kiel mi pagos? Vi avidulo…\nBone, bone, mi ne havas monon por pagi, sed mi povas forĝi ion por vi. Konsideru vin bonŝanca, mi estas la sola forĝisto ĉi tie.',
    noPickaxe: 'Ĉu vi mokas min? Kie estas mia pioĉo?!',
    gold2: 'Erco de ombra oro. 15 pecoj. Serioze, ĉu estas tiel malfacile?',
    blood2: 'Mi diris, ke mi bezonas vespertan sangon sur la pioĉo. Hop-hop!',
    completed: 'Ho, vi revenis… Pli bone malfrue ol neniam.',
    getLost: 'Mi estas okupata. For!',
    looksBetter: 'via aĵo nun certe aspektas pli bone: {item}',
    differentItems: 'Elektu 2 malsamajn aĵojn, ne la saman aĵon dufoje!',
    sameType: 'Elektu 2 aĵojn de la sama speco!',
    identify: 'Mi devas scii, pri kio mi laboras, unue identigu ilin!',
    cursed: 'Mi ne laboras pri malbenitaj aĵoj!',
    junk: 'Ĝi estas rubaĵo, la kvalito estas tro malbona!',
    cannotReforge: 'Mi ne povas reforĝi ĉi tiujn aĵojn!',
    desc: 'Ĉi tiu trola forĝisto aspektas kiel ĉiuj troloj: li estas alta kaj maldika, kaj lia haŭto similas ŝtonon kaj laŭ koloro kaj laŭ teksturo. La trola forĝisto metiumas per neproporcie malgrandaj iloj.',
  },
  Ghost: {
    name: 'trista fantomino',
    defenseVerb: 'evitita',
    desc: 'La fantomino estas preskaŭ nevidebla. Ŝi aspektas kiel senforma punkto de lumeto kun ĉagrenplena vizaĝo.',
    rose1:
      'Saluton, aventuristo… Iam mi estis kiel vi – forta kaj memfida… Kaj nun mi estas morta… Sed mi ne povas forlasi ĉi tiun lokon… Ne antaŭ ol mi rehavos mian _sekigitan rozon_… Ĝi estas tre grava por mi… Iu monstro ŝtelis ĝin de mia korpo…',
    rose2: 'Bonvolu… Helpu min… _Trovu la rozon_…',
    rose3:
      'Jes! Jes!!! Jen ĝi! Bonvolu doni ĝin al mi! Kaj vi povas preni unu el ĉi tiuj aĵoj, eble ili utilos al vi dum via vojaĝo…',
    rat1: 'Saluton, aventuristo… Iam mi estis kiel vi – forta kaj memfida… Kaj nun mi estas morta… Sed mi ne povas forlasi ĉi tiun lokon… Ne antaŭ ol mi venĝos… Mortigu la _haladzan rataĉon_, kiu prenis mian vivon…',
    rat2: 'Bonvolu… Helpu min… _Mortigu la abomenaĵon_…',
    rat3: 'Jes! La malbela kreaĵo estas mortigita kaj mi finfine povas ripozi… Bonvolu preni unu el ĉi tiuj aĵoj, eble ili utilos al vi dum via vojaĝo…',
    curse1:
      'Saluton, aventuristo… Iam mi estis kiel vi – forta kaj memfida… Kaj nun mi estas morta… Sed mi ne povas forlasi ĉi tiun lokon, ĉar min ligas terura malbeno… Bonvolu… Helpu min… _Detruu la malbenon_…',
    curse2:
      'Dankon, {hero}! La malbeno estas rompita kaj mi finfine povas ripozi… Bonvolu preni unu el ĉi tiuj aĵoj, eble ili utilos al vi dum via vojaĝo…',
    yes: 'Jes, mi faros tion por vi',
    no: 'Ne, mi ne povas helpi vin',
    weapon: 'Armilo de la fantomino',
    armor: 'Defendaĵo de la fantomino',
    farewell: 'Adiaŭ, aventuristo!',
  },
  Imp: {
    name: 'ambicia koboldo',
    defenseVerb: 'evitita',
    desc: 'Koboldoj estas malgrandaj demonoj. Ili elstaras nek pro sia forto nek pro magia talento, sed ili estas sufiĉe inteligentaj kaj societemaj. Multaj koboldoj preferas vivi inter ne-demonoj.',
    golems1:
      'Ĉu vi estas aventuristo? Mi amas aventuristojn! Oni ĉiam povas fidi ilin, se io devas esti mortigita. Ĉu ne? Kontraŭ rekompenco, kompreneble ;)\nMiakaze mortigendaj estas _golemoj_. Vidu, mi intencas komenci etan komercon ĉi tie, sed tiuj stultaj golemoj estas malbonaj por la komerco! Estas tre malfacile negoci kun vagantaj buloj de granito, fulmo ilin frapu! Do bonvolu mortigi… ni diru _6 el ili_, kaj la rekompenco estas via.',
    monks1:
      'Ĉu vi estas aventuristo? Mi amas aventuristojn! Oni ĉiam povas fidi ilin, se io devas esti mortigita. Ĉu ne? Kontraŭ rekompenco, kompreneble ;)\nMiakaze mortigendaj estas _monaĥoj_. Vidu, mi intencas komenci etan komercon ĉi tie, sed tiuj frenezuloj mem nenion aĉetas kaj fortimigos aliajn klientojn. Do bonvolu mortigi… ni diru _8 el ili_, kaj la rekompenco estas via.',
    golems2: 'Kiel progresas via golema safario?',
    monks2:
      'Ho, vi ankoraŭ vivas! Mi sciis, ke via kungfuo estas pli forta ;) Nur ne forgesu preni la ĵetonojn de tiuj monaĥoj.',
    cya: 'Ĝis la revido, {hero}!',
    hey: 'Sss, {hero}!',
    message:
      'Bonege! Vi estas mia heroo!\nParolante pri via rekompenco, mi ne havas monon enpoŝe nun, tamen mi havas ion pli bonan por vi. Tio ĉi estas hereda ringo de mia familio: mia avo deprenis ĝin de fingro de mortinta paladino.',
    reward: 'Preni la ringon',
  },
  ImpShopkeeper: {
    greetings: 'Saluton, amiko!',
    name: 'ambicia koboldo',
    desc: 'Koboldoj estas malgrandaj demonoj. Ili elstaras nek pro sia forto nek pro magia talento. Sed ili estas sufiĉe inteligentaj kaj societemaj, kaj multaj koboldoj preferas vivi kaj komerci inter ne-demonoj.',
  },
  MirrorImage: {
    name: 'spegula figuro',
    desc: 'Ĉi tiu iluzio forte similas al vi, sed ĝi estas pli pala kaj iom spasmas.',
  },
  RatKing: {
    name: 'Ratreĝo',
    notSleeping: 'Mi ne dormas!',
    nonsense:
      'Kio estas tio? Mi ne havas tempon por tiu ĉi absurdo. Mia reĝlando ne regos per si mem!',
    desc: 'Ĉi tiu rato estas iom pli granda ol ordinara kangureca rato, kaj sur la kapo ĝi portas etan kronon.',
  },
  Shopkeeper: {
    name: 'komercisto',
    desc: 'Tiu ĉi dikulo pli bone konvenus al komerca kvartalo de iu urbego ol al subteraĵa labirinto. Liaj prezoj klarigas kial li preferas komerci tie ĉi.',
  },
  Wandmaker: {
    name: 'maljuna vergisto',
    defenseVerb: 'sorbita',
    desc: 'Ĉi tiu maljuna sed ankoraŭ vigla sinjoro havas iom konfuzitan mienon. Lin protektas magia ŝildo.',
    message:
      'Ho, mi vidas, ke vi sukcesis! Mi esperas, ke tio ne tro ĝenis vin. Kiel mi promesis, vi povas elekti unu el miaj altkvalitaj vergoj.',
    battle: 'Batala vergo',
    nonBattle: 'Nebatala vergo',
    farewell: 'Bonan ŝancon kun via tasko, {hero}!',
    berry1:
      'Ho, kia agrabla surprizo renkonti decan personon en tia loko! Mi venis ĉi tien pro malofta ingredienco – _semo de putrober-arbusto_. Kiel magiuzanto mi tute kapablas defendi min kontraŭ la lokaj monstroj, sed mi tuj perdas la vojon, tio estas tre embarasa. Ĉu vi eble povus helpi min? Mi volonte pagus vian servon per unu el miaj plej bonaj vergoj.',
    berry2: 'Ĉu vi jam havas _semon de putrober-arbusto_, {hero}? Ne? Ne zorgu, mi ne hastas.',
    dust1:
      'Ho, kia agrabla surprizo renkonti decan personon en tia loko! Mi venis ĉi tien pro malofta ingredienco – _kadavra pulvoro_. Ĝin oni povas kolekti el skeletaj restaĵoj, kaj da ili estas sufiĉe en la labirinto. Kiel magiuzanto mi tute kapablas defendi min kontraŭ la lokaj monstroj, sed mi tuj perdas la vojon, tio estas tre embarasa. Ĉu vi eble povus helpi min? Mi volonte pagus vian servon per unu el miaj plej bonaj vergoj.',
    dust2:
      'Ĉu vi jam trovis _kadavran pulvoron_, {hero}? Ostamasoj estas la plej evidentaj serĉlokoj.',
    fish1:
      'Ho, kia agrabla surprizo renkonti decan personon en tia loko! Mi venis ĉi tien pro malofta ingredienco: _fantoma fiŝo_. Vi povas kapti ĝin per nuraj manoj, sed en la akvo estas tre malfacile rimarki ĝin. Kiel magiuzanto mi tute kapablas defendi min kontraŭ la lokaj monstroj, sed mi tuj perdas la vojon, tio estas tre embarasa. Ĉu vi eble povus helpi min? Mi volonte pagus vian servon per unu el miaj plej bonaj vergoj.',
    fish2: 'Ĉu vi jam havas _fantoman fiŝon_, {hero}? Provu serĉi ĝin en iu el la lokaj lagetoj.',
  },
} satisfies Translation<typeof en, 'eo'>;
