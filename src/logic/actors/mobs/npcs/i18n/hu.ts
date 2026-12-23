// 匈牙利语。取自 pd.ignore 下的 shattered-pixel-dungeon（提交 0fbf411d7）和 remixed-dungeon（提交 b2a2e03d4），均为 GPLv3。
// 每一条取自哪里见同目录的 hu.sources.ts。没有译文的键显示英文。2026-12-24 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Bee: {
    name: 'aranyméh',
    desc: 'Apró termetük ellenére az aranyméhek hevesen védik a gazdájukat. Nem élnek azonban sokáig.',
  },
  Blacksmith: {
    name: 'troll kovács',
    gold1:
      'Hé, ember! Hasznossá akarod tenni magad, he? Fogd ezt a csákányt és bányássz nekem egy kis _sötétarany-ércet_, _15 darab_ elég lesz. Hogy érted, mivel fizetek? Te kapzsi...\nJól van, jól van, pénzem nincs, hogy fizessek, de tudok neked kovácsolni valamit. Örülj neki, én vagyok az egyetlen kovács a környéken.',
    blood1:
      'Hé, ember! Hasznossá akarod tenni magad, he? Fogd ezt a csákányt és _ölj meg vele egy denevért_, a vére kell a csákány fejére. Hogy érted, mivel fizetek? Te kapzsi...\nJól van, jól van, pénzem nincs, hogy fizessek, de tudok neked kovácsolni valamit. Örülj neki, én vagyok az egyetlen kovács a környéken.',
    noPickaxe: "Szórakozó' velem? Hol a csákányom?!",
    gold2: 'Sötétarany-érc. 15 darab. Őszintén, ilyen nehéz?',
    blood2: 'Mondtam, hogy denevérvér kell a csákányra. Hipp-hopp!',
    completed: 'Ó, visszajöttél... Jobb későn, mint soha.',
    getLost: "Dó'gom van. Haggyá'!",
    looksBetter: 'most határozottan jobban néz ki: {item}',
    differentItems: 'Válassz 2 különböző tárgyat, ne ugyanazt kétszer!',
    sameType: 'Válassz 2 azonos típusú tárgyat!',
    identify: 'Tudnom kell, mivel dolgozom, előbb azonosítsd őket!',
    cursed: 'Elátkozott tárgyakkal nem dolgozom!',
    junk: 'Ez limlom, túl gyenge a minősége!',
    cannotReforge: 'Ezeket a tárgyakat nem tudom átkovácsolni!',
    desc: 'Ez a troll kovács úgy néz ki, mint minden troll: magas és szikár, a bőre pedig színre és tapintásra is kőre emlékeztet. A troll kovács aránytalanul kicsi szerszámokkal bütyköl.',
  },
  Ghost: {
    name: 'bánatos kísértet',
    defenseVerb: 'elhajolt',
    desc: 'A kísértet alig látszik. Úgy néz ki, mint egy alaktalan, szomorú arcú, halovány fényfolt.',
    rose1:
      'Üdv, kalandor... Valaha olyan voltam, mint te – erős és magabiztos... Most pedig halott vagyok... De nem hagyhatom el ezt a helyet... Amíg nincs meg az _elszáradt rózsám_, addig nem... Nagyon fontos nekem... Valami szörny ellopta a holttestemről...',
    rose2: 'Kérlek... Segíts... _Találd meg a rózsát_...',
    rose3:
      'Igen! IGEN!! Ez az! Kérlek add oda nekem! Cserébe neked adom valamelyik tárgyamat, később talán még hasznát veszed az utad során...',
    rat1: 'Üdv, kalandor... Valaha olyan voltam, mint te – erős és magabiztos... Most pedig halott vagyok... De nem hagyhatom el ezt a helyet... Amíg nem állok bosszút, addig nem... Öld meg a _poshadó patkányt_, amely az életemet vette...',
    rat2: 'Kérlek... Segíts... _Öld meg a szörnyszülöttet_...',
    rat3: 'Igen! Végre békében nyugodhatok most, hogy az a förtelmes teremtmény már nincs többé... Kérlek, fogadd el valamelyik tárgyamat, később talán még hasznát veszed az utad során...',
    curse1:
      'Üdv, kalandor... Valaha olyan voltam, mint te – erős és magabiztos... Most pedig halott vagyok... De nem hagyhatom el ezt a helyet, mert egy szörnyű átok köt ide... Kérlek... Segíts... _Törd meg az átkot_...',
    curse2:
      'Köszönöm, {hero}! Az átok megtört, végre megnyugodhatok... Kérlek, vedd el e tárgyak egyikét, talán hasznát veszed az utad során...',
    yes: 'Igen, megteszem neked',
    no: 'Nem, nem tudok segíteni',
    weapon: 'A kísértet fegyvere',
    armor: 'A kísértet páncélja',
    farewell: 'Isten veled, kalandor!',
  },
  Imp: {
    name: 'becsvágyó kisördög',
    defenseVerb: 'elhajolt',
    desc: 'A kisördögök alsóbbrendű démonok. Sem erejükkel, sem mágikus tehetségükkel nem tűnnek ki, de elég okosak és barátságosak. Sok kisördög inkább a nem démonok között él.',
    golems1:
      'Kalandor vagy? Imádom a kalandorokat! Mindig lehet rájuk számítani, ha valamit meg kell ölni. Igazam van? Persze jutalomért ;)\nAz én esetemben a _gólemeket_ kell megölni. Tudod, egy kis üzletet nyitnék itt, de ezek az ostoba gólemek ártanak az üzletnek! Nagyon nehéz kóborló gránittömbökkel alkudozni, a fene egye meg őket! Úgyhogy kérlek, ölj meg... mondjuk _6-ot közülük_, és a jutalom a tiéd.',
    monks1:
      'Kalandor vagy? Imádom a kalandorokat! Mindig lehet rájuk számítani, ha valamit meg kell ölni. Igazam van? Persze jutalomért ;)\nAz én esetemben a _szerzeteseket_ kell megölni. Tudod, egy kis üzletet nyitnék itt, de ezek a holdkórosok maguk semmit sem vesznek, a többi vevőt pedig elijesztik. Úgyhogy kérlek, ölj meg... mondjuk _8-at közülük_, és a jutalom a tiéd.',
    golems2: 'Hogy megy a gólem szafari?',
    monks2:
      'Ó, még élsz! Tudtam, hogy a te kung-fud erősebb ;) Csak el ne felejtsd összeszedni a szerzetesek fémlapjait.',
    cya: 'Minden jót, {hero}!',
    hey: 'Pszt, {hero}!',
    message:
      'Igen, ezaz! Te vagy a hősöm!\nAmi a jutalmadat illeti, nincs most nálam pénz, de van valamim számodra, ami annál is jobb. Ez a gyűrű családi örökség: a nagyapám szedte le egy halott rendlovag ujjáról.',
    reward: 'Elteszem a gyűrűt',
  },
  ImpShopkeeper: {
    greetings: 'Üdv, barátom!',
    name: 'becsvágyó kisördög',
    desc: 'A kisördögök alsóbbrendű démonok. Sem erejükkel, sem mágikus tehetségükkel nem tűnnek ki. De elég okosak és barátságosak, és sok kisördög inkább a nem démonok között él és üzletel.',
  },
  MirrorImage: {
    name: 'tükörkép',
    desc: 'Ez az illúzió nagyon hasonlít rád, de halványabb, és kissé rángatózik.',
  },
  RatKing: {
    name: 'patkánykirály',
    notSleeping: 'Nem alszom!',
    nonsense:
      'Mi az? Nincs időm erre az ostobaságra. A királyságom ügyei nem oldódnak meg maguktól!',
    desc: 'Ez a patkány egy kicsit nagyobb egy átlagos erszényes patkánynál és egy parányi koronát visel.',
  },
  Shopkeeper: {
    name: 'boltos',
    desc: 'Ez a vaskos fickó sokkal jobban illene egy nagyváros kereskedelmi negyedébe, mint egy kazamatába. Az árai megmagyarázzák, miért szeret inkább itt üzletelni.',
  },
  Wandmaker: {
    name: 'öreg pálcakészítő',
    defenseVerb: 'elnyelte',
    desc: 'Ez az öreg, de szívós úriember kissé zavaros ábrázattal néz rád. Egy mágikus pajzs veszi körbe.',
    message:
      'Oh, látom sikerrel jártál! Remélem nem okozott túl nagy gondot. Ahogy ígértem, választhatsz egyet a kiváló minőségű pálcáim közül.',
    battle: 'Harci pálca',
    nonBattle: 'Nem harci pálca',
    farewell: 'Sok szerencsét a küldetésed során, {hero}!',
    berry1:
      'Ó, micsoda kellemes meglepetés egy rendes emberrel találkozni egy ilyen helyen! Egy ritka hozzávalóért jöttem: egy _mállóbogyó magjáért_. Mágiahasználó lévén jól meg tudom védeni magam a helyi szörnyektől, de pillanatok alatt eltévedek, ami nagyon kínos. Talán tudnál segíteni? Szívesen fizetnék a szolgálatodért az egyik legjobb pálcámmal.',
    berry2: 'Jutottál valamire a _mállóbogyó magjával_, {hero}? Nem? Ne aggódj, nem sietek.',
    dust1:
      'Ó, micsoda kellemes meglepetés egy rendes emberrel találkozni egy ilyen helyen! Egy ritka hozzávalóért jöttem: _hullaporért_. Csontmaradványokból lehet összegyűjteni, és azokból rengeteg van a kazamatában. Mágiahasználó lévén jól meg tudom védeni magam a helyi szörnyektől, de pillanatok alatt eltévedek, ami nagyon kínos. Talán tudnál segíteni? Szívesen fizetnék a szolgálatodért az egyik legjobb pálcámmal.',
    dust2:
      'Jutottál valamire a _hullaporral_, {hero}? A csontrakások a legkézenfekvőbb helyek a keresésre.',
    fish1:
      'Ó, micsoda kellemes meglepetés egy rendes emberrel találkozni egy ilyen helyen! Egy ritka hozzávalóért jöttem: egy _fantomhalért_. Puszta kézzel is meg lehet fogni, de nagyon nehéz észrevenni a vízben. Mágiahasználó lévén jól meg tudom védeni magam a helyi szörnyektől, de pillanatok alatt eltévedek, ami nagyon kínos. Talán tudnál segíteni? Szívesen fizetnék a szolgálatodért az egyik legjobb pálcámmal.',
    fish2:
      'Jutottál valamire a _fantomhallal_, {hero}? Próbáld meg az itteni tavacskák valamelyikében keresni.',
  },
} satisfies Translation<typeof en, 'hu'>;
