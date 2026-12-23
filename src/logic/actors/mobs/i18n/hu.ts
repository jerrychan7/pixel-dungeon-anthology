// 匈牙利语。取自 pd.ignore 下的 shattered-pixel-dungeon（提交 0fbf411d7）和 remixed-dungeon（提交 b2a2e03d4），均为 GPLv3。
// 每一条取自哪里见同目录的 hu.sources.ts。没有译文的键显示英文。2026-12-24 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Mob: {
    died: 'Hallod, hogy valami meghalt a távolban',
    description: 'Hamarosan valódi leírás kerül ide!',
    yell: '{name}: "{line}" ',
    exp: '{exp} TP',
  },
  Sleeping: {
    status: '{name}: alszik',
  },
  Wandering: {
    status: '{name}: kóborol',
  },
  Hunting: {
    status: '{name}: vadászik',
  },
  Fleeing: {
    status: '{name}: menekül',
  },
  Passive: {
    status: '{name}: nem támad',
  },
  Acidic: {
    name: 'savas skorpió',
  },
  Albino: {
    name: 'albínó patkány',
  },
  Bandit: {
    name: 'őrült bandita',
  },
  Bat: {
    name: 'vámpírdenevér',
    defenseVerb: 'elhajolt',
    desc: 'Ezek az élénk és kitartó barlanglakók sokkal nagyobb ellenfeleket is legyőzhetnek minden sikeres ütés utáni életerő-újratöltésükkel.',
  },
  Brute: {
    name: 'gnoll vadállat',
    desc: 'A vadállatok a legnagyobb, legerősebb és legszívósabb gnollok. Súlyosan megsebesülve megvadulnak, és még nagyobb sebzést okoznak az ellenségeiknek.',
    enraged: '{name} feldühödik!',
    enragedStatus: 'feldühített',
  },
  Crab: {
    name: 'csatornarák',
    defenseVerb: 'hárított',
    desc: 'Ezek az óriási rákok a tápláléklánc tetején vannak a csatornákban. Hihetetlen gyorsak és vastag páncéljuk erős ütéseknek is ellenáll.',
  },
  CursePersonification: {
    name: 'megtestesült átok',
    desc: 'Ez a lény a bánatos kísértetre hasonlít, de sötétség kavarog benne. Arcán kétségbeesés tükröződik.',
  },
  DM300: {
    name: 'DM-300',
    desc: 'Ezt a gépezetet a törpék építették több évszázaddal ezelőtt. Később a törpék a gépeket gólemekre, elementálokra, sőt démonokra kezdték cserélni. Végül ez vezetett civilizációjuk hanyatlásához. A DM-300-at és a hasonló gépeket általában építkezésre és bányászatra, néha a város védelmére használták.',
    otherName: 'DM-350',
    repairs: 'A DM-300 megjavítja magát!',
    missionFailed: 'Küldetés sikertelen. Leállítás.',
    unauthorised: 'Illetéktelen személyzet észlelve.',
  },
  Elemental: {
    name: 'tűzelementál',
    desc: 'A kóborló tűzelementálok hatalmasabb lények megidézésének melléktermékei. Természetük túl kaotikus ahhoz, hogy akár a leghatalmasabb démonológus is irányíthassa őket.',
  },
  Eye: {
    name: 'gonosz szem',
    desc: 'Ennek a démonnak az egyik másik neve a "gyűlölet gömbje", mert ha ellenséget lát, meggondolatlanul használja a halálpillantását, sokszor a szövetségeseivel sem törődve és őket is megsebezve.',
    deathgaze: '{name} halálpillantása végzett veled...',
  },
  FetidRat: {
    name: 'poshadó patkány',
    defenseVerb: 'elhajolt',
    desc: 'Ez az erszényes patkány sokkal nagyobb a szokásosnál. Bűzös felhő veszi körül.',
  },
  Gnoll: {
    name: 'gnoll felderítő',
    desc: 'A gnollok hiénaszerű humanoidok. Csatornákban és földalatti börtönökben élnek, de időről időre felmerészkednek a felszínre fosztogatni. A csapataik gyakori tagjai a gnoll felderítők, akik nem olyan erősek, mint a vadállatok, és nem olyan intelligensek, mint a sámánok.',
  },
  Golem: {
    name: 'gólem',
    defenseVerb: 'blokkolt',
    desc: 'A Törpök megpróbálták kombinálni a mérnöki tudásukat ujdonsült elementál összeállító erejükkel. A föld szellemét használták különböző mehanikus gólemek lelkeként, amivel úgy hitték sokkal jobban lehet majd őket irányítani. Ennek ellenére a szertartás során a  legkisebb hiba is végzetes lázadást eredményezhet.',
  },
  Goo: {
    name: 'Ragacs',
    desc: 'A Ragacsról keveset tudni. Könnyen lehet, hogy nem is élőlény, hanem a csatornából származó anyagok halmaza, amely a szabad akarat csíráira tett szert.',
    spawnName: 'Ragacs ivadéka',
    pumping: 'A Ragacs felpumpálja magát!',
    glurp: 'taccs... taccs...',
    glurpGlurp: 'TACCS-TACCS!',
  },
  King: {
    name: 'törpekirály',
    defenseVerb: 'hárított',
    desc: 'A törpék utolsó királya arról volt ismert, hogy mélyen értette az élet és a halál folyamatait. Rábeszélte udvara tagjait, hogy vegyenek részt egy szertartáson, amely örök fiatalságot adott volna nekik. Végül egyedül ő kapta meg azt – bónuszként pedig egy élőholt sereget.',
    otherName: 'élőholt törpekirály',
    cannotKill: 'Nem ölhetsz meg, {hero}... Én... halhatatlan vagyok...',
    arise: 'Keljetek fel, rabszolgák!',
    howDare: 'Hogy merészeled!',
  },
  Undead: {
    name: 'élőholt törpe',
    defenseVerb: 'blokkolt',
    desc: 'Ezek az élőholt törpék, akiket a törpekirály akarata támasztott fel, egykor az udvarához tartoztak. Csontváznak látszanak, elképesztő mennyiségű arcszőrzettel.',
  },
  Mimic: {
    name: 'utánzó',
    desc: 'Az utánzók mágikus lények, amelyek bármilyen alakot felvehetnek. A kazamatákban szinte mindig kincsesláda alakját választják, mert tudják, hogyan csalogassanak magukhoz egy kalandort.',
  },
  Monk: {
    name: 'szerzetes törpe',
    defenseVerb: 'hárított',
    desc: 'Ezek a szerzetesek fanatikusok, akik annak szentelték magukat, hogy megvédjék városuk titkait minden idegentől. Nem használnak sem páncélt, sem fegyvert, kizárólag a pusztakezes harc művészetére hagyatkoznak.',
    disarm: '{name} kiütötte a kezedből: {weapon}!',
  },
  Piranha: {
    name: 'óriáspirája',
    desc: 'Ezek a húsevő halak nem őshonosak ilyen földalatti tavakban. Külön azért lettek idehozva hogy ilyen elárasztott kincseskamrákat védjenek velük.',
  },
  Rat: {
    name: 'erszényes patkány',
    desc: 'Az erszényes patkányok agresszívak, de elég gyenge lakói a csatornáknak. Egyedül nagy számban veszélyesek.',
  },
  Scorpio: {
    name: 'skorpió',
    desc: 'Ezek a hatalmas pókszerű démoni teremtmények mindenképp kerülik a közelharcot. Messziröl bénító fogazott tüskéket lőnek az ellenfelük felé.',
  },
  Senior: {
    name: 'rangidős szerzetes',
  },
  Shaman: {
    name: 'gnoll sámán',
    desc: 'A legértelmesebb gnollok képesek elsajátítani a sámánmágiát. A gnoll sámánok az erő hiányát harci varázslatokkal pótolják, és habozás nélkül bevetik azok ellen, akik megkérdőjelezik a törzsben betöltött helyüket.',
    lightning: '{name} villámcsapása végzett veled...',
  },
  Shielded: {
    name: 'páncélos vadállat',
    defenseVerb: 'blokkolt',
  },
  Skeleton: {
    name: 'csontváz',
    defenseVerb: 'blokkolt',
    desc: 'A csontvázak a szerencsétlenül járt kalandorok és a kazamata lakóinak csontjaiból állnak, amelyeket a mélyből áradó gonosz mágia keltett életre. Ha elég sérülés éri őket, csontrobbanás kíséretében szétesnek.',
    explosion: 'Megöltek a szétrobbanó csontok...',
  },
  Spinner: {
    name: 'barlangi pók',
    desc: 'Ezek a zöldes szőrös barlangi pókok megpróbálják elkerülni a közvetlen harcot, általában a távolból kivárják ameddig az áldozatuk belegabalyodik a finoman szőtt hálójukba majd szépen lassan belehal mérgező harapásukba.',
  },
  Statue: {
    name: 'élő szobor',
    desc: 'Azt hihetnéd, hogy ez csak a kazamata egy újabb ronda szobra, de vörösen izzó szeme elárulja. Bár maga a szobor kőből van, a kezében tartott _{weapon}_ valódinak látszik.',
  },
  Succubus: {
    name: 'szukkubusz',
    desc: 'A szukkubuszok csábító (kissé gótikus stílusú) lánynak látszó démonok. Mágiájával a szukkubusz elbájolhatja a hőst, aki a bűbáj elmúltáig semmit sem tud megtámadni.',
  },
  Swarm: {
    name: 'légyraj',
    defenseVerb: 'elhajolt',
    desc: 'A halálos légyraj dühösen zümmög. Minden nem mágikus támadás két kisebb, de egyformán veszélyes rajjá osztja őket.',
  },
  Tengu: {
    name: 'Tengu',
    desc: 'Tengu egy ősi orgyilkos klán tagja, amelyet szintén Tengunak hívnak. Ezek az orgyilkosok a shurikenek és csapdák széles körű használatáról ismertek.',
    otherName: 'Tengu emléke',
    freeAtLast: 'Végre szabad...',
    gotcha: 'Megvagy, {hero}!',
  },
  Thief: {
    name: 'őrült tolvaj',
    desc: 'A kazamata mélyebb szintjei mindig is mindenféle bűnözők búvóhelyei voltak. Nem mind tudták megőrizni ép elméjüket a napfénytől távol töltött hosszú idő alatt. Ezek az őrült tolvajok és banditák már rég elfelejtették, kik ők és miért lopnak.',
    stole: '{name} ellopta tőled: {item}!',
    carries: '\n\nEz a szörny ({name}) magánál hord egy nyilvánvalóan lopott tárgyat: _{item}_.',
  },
  Warlock: {
    name: 'törpe boszorkánymester',
    desc: 'Amikor a törpék érdeklődése a mérnöki tudományról a titkos művészetek felé fordult, a boszorkánymesterek kerültek hatalomra a városban. Elemi mágiával kezdték, de hamar áttértek a démonológiára és a halottidézésre.',
    shadowBolt: '{name} árnynyilaza végzett veled...',
  },
  Wraith: {
    name: 'lidérc',
    defenseVerb: 'elhajolt',
    desc: 'A lidérc egy bosszúra szomjazó bűnös lelke, akinek a sírhelyét megzavarták. Mivel túlvilági lény, nagyon nehéz hagyományos fegyverrel eltalálni.',
  },
  Yog: {
    name: 'Yog-Dzewa',
    otherName: 'Yog-Dzewa visszhangja',
    desc: 'Yog-Dzewa egy öreg isten, a káosz birodalmainak hatalmas lénye. Egy évszázaddal ezelőtt az ősi törpék alig nyerték meg a háborút a démonserege ellen, magát az istent pedig nem tudták megölni. Ehelyett a városuk alatti csarnokokba zárták, mert úgy hitték, túl gyenge ahhoz, hogy valaha is újra felemelkedjen.',
    hope: 'A remény csak illúzió...',
  },
  RottingFist: {
    name: 'rothadó ököl',
  },
  BurningFist: {
    name: 'égő ököl',
  },
  Larva: {
    name: 'istenség lárvája',
  },
} satisfies Translation<typeof en, 'hu'>;
