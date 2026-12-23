// 每条匈牙利语译文出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

export default {
  'Bee.name': ['shattered', 'actors.mobs.bee.name'],
  'Bee.desc': { own: '自译，未经母语者审校' },
  'Blacksmith.name': ['shattered', 'actors.mobs.npcs.blacksmith.name'],
  'Blacksmith.gold1': {
    from: ['remixed', 'Blacksmith_Gold1'],
    edits: [
      [
        'Hej ember! Nem akarod hasznosítani magad, he? Vedd ezt a csákányt és bányásszá nekem némi _sötét arany rögöt_, _15 darab_ elég kell hogy legyen. Hogy érted azt hogy hogyan fogok fizetni? Te kapzsi kis... Rendben, rendben, nincsen pénzem amivel ki tudnálak fizetni, de van valami ami szerintem megteszi. Nagy szerencséd van, a környéken én vagyok az egyetlen kovács.',
        'Hé, ember! Hasznossá akarod tenni magad, he? Fogd ezt a csákányt és bányássz nekem egy kis _sötétarany-ércet_, _15 darab_ elég lesz. Hogy érted, mivel fizetek? Te kapzsi...\nJól van, jól van, pénzem nincs, hogy fizessek, de tudok neked kovácsolni valamit. Örülj neki, én vagyok az egyetlen kovács a környéken.',
      ],
    ],
    reason: '对照英文改正，未经母语者审校',
  },
  'Blacksmith.blood1': {
    from: ['remixed', 'Blacksmith_Blood1'],
    edits: [
      [
        'Hej ember! Nem akarod hasznosítani magad, he? Vedd ezt a csákányt és _ölj meg egy denevért_ vele, a csákányt át kell itatni a vérével. Hogy érted azt hogy hogyan fogok fizetni? Te kapzsi kis... Rendben, rendben, nincsen pénzem amivel ki tudnálak fizetni, de van valami ami szerintem megteszi. Nagy szerencséd van, a környéken én vagyok az egyetlen kovács.',
        'Hé, ember! Hasznossá akarod tenni magad, he? Fogd ezt a csákányt és _ölj meg vele egy denevért_, a vére kell a csákány fejére. Hogy érted, mivel fizetek? Te kapzsi...\nJól van, jól van, pénzem nincs, hogy fizessek, de tudok neked kovácsolni valamit. Örülj neki, én vagyok az egyetlen kovács a környéken.',
      ],
    ],
    reason: '对照英文改正，未经母语者审校',
  },
  'Blacksmith.noPickaxe': ['shattered', 'actors.mobs.npcs.blacksmith.lost_pick'],
  'Blacksmith.gold2': {
    from: ['remixed', 'Blacksmith_Txt3'],
    edits: [
      [
        'Sötét aranyérc. 15 darab. Őszintén, ilyen nehéz?',
        'Sötétarany-érc. 15 darab. Őszintén, ilyen nehéz?',
      ],
    ],
    reason: '对照英文改正，未经母语者审校',
  },
  'Blacksmith.blood2': {
    from: ['remixed', 'Blacksmith_Txt4'],
    edits: [
      [
        'Mondom legyen denevér véres a csákány. Hip Hopp!',
        'Mondtam, hogy denevérvér kell a csákányra. Hipp-hopp!',
      ],
    ],
    reason: '对照英文改正，未经母语者审校',
  },
  'Blacksmith.completed': {
    from: ['remixed', 'Blacksmith_Completed'],
    edits: [
      ["Oh, vissza jöttél... Jobb később min' soha", 'Ó, visszajöttél... Jobb későn, mint soha.'],
    ],
    reason: '对照英文改正，未经母语者审校',
  },
  'Blacksmith.getLost': ['shattered', 'actors.mobs.npcs.blacksmith.get_lost'],
  'Blacksmith.looksBetter': {
    from: ['remixed', 'Blacksmith_LooksBetter'],
    edits: [['a/az %s-d határozottan jobban néz ki', 'most határozottan jobban néz ki: {item}']],
    reason: '对照英文改正，未经母语者审校',
  },
  'Blacksmith.differentItems': {
    from: ['remixed', 'Blacksmith_Verify1'],
    edits: [
      [
        'Válasz 2 különböző tárgyat, ne ugya azt kétszer!',
        'Válassz 2 különböző tárgyat, ne ugyanazt kétszer!',
      ],
    ],
    reason: '对照英文改正，未经母语者审校',
  },
  'Blacksmith.sameType': {
    from: ['remixed', 'Blacksmith_Verify2'],
    edits: [['Válasz 2 ugyan olyan tipusú tárgyat!', 'Válassz 2 azonos típusú tárgyat!']],
    reason: '对照英文改正，未经母语者审校',
  },
  'Blacksmith.identify': {
    from: ['remixed', 'Blacksmith_Verify3'],
    edits: [
      [
        'Tudnom kell hogy mivel dolgozom, először azonosítsd nekem!',
        'Tudnom kell, mivel dolgozom, előbb azonosítsd őket!',
      ],
    ],
    reason: '对照英文改正，未经母语者审校',
  },
  'Blacksmith.cursed': {
    from: ['remixed', 'Blacksmith_Verify4'],
    edits: [['Nem dolgozok olyan tárggyal amin átok ül!', 'Elátkozott tárgyakkal nem dolgozom!']],
    reason: '对照英文改正，未经母语者审校',
  },
  'Blacksmith.junk': {
    from: ['remixed', 'Blacksmith_Verify5'],
    edits: [['Ez egy hulladék, a minősége túl rossz!', 'Ez limlom, túl gyenge a minősége!']],
    reason: '对照英文改正，未经母语者审校',
  },
  'Blacksmith.cannotReforge': {
    from: ['remixed', 'Blacksmith_Verify6'],
    edits: [
      ['Ilyen tárgyakat nem tudok újrakovácsolni!', 'Ezeket a tárgyakat nem tudom átkovácsolni!'],
    ],
    reason: '对照英文改正，未经母语者审校',
  },
  'Blacksmith.desc': {
    from: ['remixed', 'Blacksmith_Desc'],
    edits: [
      [
        'Ez a troll kovács úgy néz ki mint a többi troll: magas és girhes, a bőre emlékeztet a kőre mind színben és kinézetben. A troll kovács éppen aránytalanul kicsi szerszámokkal.',
        'Ez a troll kovács úgy néz ki, mint minden troll: magas és szikár, a bőre pedig színre és tapintásra is kőre emlékeztet. A troll kovács aránytalanul kicsi szerszámokkal bütyköl.',
      ],
    ],
    reason: '对照英文改正，未经母语者审校',
  },
  'Ghost.name': ['shattered', 'actors.mobs.npcs.ghost.name'],
  'Ghost.defenseVerb': {
    from: ['remixed', 'Ghost_Defense'],
    edits: [['kikerülve', 'elhajolt']],
    reason: '对照英文改正，未经母语者审校',
  },
  'Ghost.desc': ['shattered', 'actors.mobs.npcs.ghost.desc'],
  'Ghost.rose1': {
    from: ['remixed', 'Ghost_Rose1'],
    edits: [
      [
        'Heló kalandor... Valaha én olyan voltam mint te - erős és magabiztos... És most halott vagyok... De nem hagyhatom el ezt a helyet... Addig nem, amíg nem szerzem meg a _száraz rózsámat_... Nagyon fontos nekem... Valami szörnyeteg ellopta a testemből...',
        'Üdv, kalandor... Valaha olyan voltam, mint te – erős és magabiztos... Most pedig halott vagyok... De nem hagyhatom el ezt a helyet... Amíg nincs meg az _elszáradt rózsám_, addig nem... Nagyon fontos nekem... Valami szörny ellopta a holttestemről...',
      ],
    ],
    reason: '对照英文改正，未经母语者审校',
  },
  'Ghost.rose2': { own: '自译，未经母语者审校' },
  'Ghost.rose3': ['remixed', 'WndSadGhost_Rose'],
  'Ghost.rat1': {
    from: ['remixed', 'Ghost_Rat1'],
    edits: [
      [
        'Heló kalandor... Valaha én olyan voltam mint te - erős és magabiztos... És most halott vagyok... De nem hagyhatom el ezt a helyet... Addig nem, amíg nem nyerem el a bosszúmat... Öld meg a _bűzös patkányt_, aki elvette az életemet...',
        'Üdv, kalandor... Valaha olyan voltam, mint te – erős és magabiztos... Most pedig halott vagyok... De nem hagyhatom el ezt a helyet... Amíg nem állok bosszút, addig nem... Öld meg a _poshadó patkányt_, amely az életemet vette...',
      ],
    ],
    reason: '对照英文改正，未经母语者审校',
  },
  'Ghost.rat2': { own: '自译，未经母语者审校' },
  'Ghost.rat3': {
    from: ['remixed', 'WndSadGhost_Rat'],
    edits: [
      [
        'Igen! Végre békében nyugodhatok most hogy az a förtelmes teremtmény már nincs többé... Kérlek fogadd el valamelyik tárgyamat, később talán még hasznát veszed az utad során...',
        'Igen! Végre békében nyugodhatok most, hogy az a förtelmes teremtmény már nincs többé... Kérlek, fogadd el valamelyik tárgyamat, később talán még hasznát veszed az utad során...',
      ],
    ],
    reason: '对照英文改正，未经母语者审校',
  },
  'Ghost.curse1': { own: '自译，未经母语者审校' },
  'Ghost.curse2': { own: '自译，未经母语者审校' },
  'Ghost.yes': { own: '自译，未经母语者审校' },
  'Ghost.no': { own: '自译，未经母语者审校' },
  'Ghost.weapon': {
    from: ['remixed', 'WndSadGhost_Wepon'],
    edits: [['A Szellem fegyvere', 'A kísértet fegyvere']],
    reason: '对照英文改正，未经母语者审校',
  },
  'Ghost.armor': {
    from: ['remixed', 'WndSadGhost_Armor'],
    edits: [['A Szellem páncélja', 'A kísértet páncélja']],
    reason: '对照英文改正，未经母语者审校',
  },
  'Ghost.farewell': ['shattered', 'windows.wndsadghost.farewell'],
  'Imp.name': {
    from: ['shattered', 'actors.mobs.npcs.imp.name'],
    edits: [['nagyravágyó kobold', 'becsvágyó kisördög']],
    reason: '对照英文改正，未经母语者审校',
  },
  'Imp.defenseVerb': {
    from: ['remixed', 'Imp_Defense'],
    edits: [['kikerülve', 'elhajolt']],
    reason: '对照英文改正，未经母语者审校',
  },
  'Imp.desc': {
    from: ['remixed', 'Imp_Desc'],
    edits: [
      [
        'Az ördögfiókák kisebb démonok. Nem híresek túl nagy erejükről, vagy hatalmas varázs tudományukról, de elég okosak és barátságosak. A legtöbb ördögfióka kerüli a többi démon társoságát, és él tőlük külön.',
        'A kisördögök alsóbbrendű démonok. Sem erejükkel, sem mágikus tehetségükkel nem tűnnek ki, de elég okosak és barátságosak. Sok kisördög inkább a nem démonok között él.',
      ],
    ],
    reason: '对照英文改正，未经母语者审校',
  },
  'Imp.golems1': { own: '自译，未经母语者审校' },
  'Imp.monks1': {
    from: ['remixed', 'Imp_Monks1'],
    edits: [
      [
        'Te kalandor vagy? Imádom a kalandorokat! Mindig számíthatsz rájuk ha valamit meg kell ölni. Nem de bár? Egy kis adományért cserébe természetesen ;) Az én esetemben a _szerzetesek_ azok akiket meg kellene ölni. Tudod, egy kis vállalkozást fogok itt indítani, de ezek a holdkórosok nem vesznek semmit sem maguknak, csak elijesztik a többi vevőmet. Szóval kérlek, ölj meg... mondjuk _8-at belőlük_ és a jutalom a tied.',
        'Kalandor vagy? Imádom a kalandorokat! Mindig lehet rájuk számítani, ha valamit meg kell ölni. Igazam van? Persze jutalomért ;)\nAz én esetemben a _szerzeteseket_ kell megölni. Tudod, egy kis üzletet nyitnék itt, de ezek a holdkórosok maguk semmit sem vesznek, a többi vevőt pedig elijesztik. Úgyhogy kérlek, ölj meg... mondjuk _8-at közülük_, és a jutalom a tiéd.',
      ],
    ],
    reason: '对照英文改正，未经母语者审校',
  },
  'Imp.golems2': ['remixed', 'Imp_Golems2'],
  'Imp.monks2': {
    from: ['remixed', 'Imp_Monks2'],
    edits: [
      [
        'Oh, még mindig életben vagy! Tudtam hogy a te kung-fu-d erősebb ;) Csak ne felejtsd összegyűjteni a szerzetesek érmiét.',
        'Ó, még élsz! Tudtam, hogy a te kung-fud erősebb ;) Csak el ne felejtsd összeszedni a szerzetesek fémlapjait.',
      ],
    ],
    reason: '对照英文改正，未经母语者审校',
  },
  'Imp.cya': ['shattered', 'actors.mobs.npcs.imp.cya'],
  'Imp.hey': ['shattered', 'actors.mobs.npcs.imp.hey'],
  'Imp.message': ['shattered', 'windows.wndimpold.message'],
  'Imp.reward': ['shattered', 'windows.wndimpold.reward'],
  'ImpShopkeeper.greetings': {
    from: ['remixed', 'ImpShopkeeper_Greetings'],
    edits: [['Szia barátom!', 'Üdv, barátom!']],
    reason: '对照英文改正，未经母语者审校',
  },
  'ImpShopkeeper.name': {
    from: ['shattered', 'actors.mobs.npcs.impshopkeeper.name'],
    edits: [['nagyravágyó kobold', 'becsvágyó kisördög']],
    reason: '对照英文改正，未经母语者审校',
  },
  'ImpShopkeeper.desc': {
    from: ['remixed', 'ImpShopkeeper_Desc'],
    edits: [
      [
        'Az ördögfiókák kisebb démonok. Nem híresek túl nagy erejükről, vagy hatalmas varázs tudományukról, de elég okosak és barátságosak. A legtöbb ördögfióka kerüli a többi démon társoságát, és él tőlük külön.',
        'A kisördögök alsóbbrendű démonok. Sem erejükkel, sem mágikus tehetségükkel nem tűnnek ki. De elég okosak és barátságosak, és sok kisördög inkább a nem démonok között él és üzletel.',
      ],
    ],
    reason: '对照英文改正，未经母语者审校',
  },
  'MirrorImage.name': ['shattered', 'actors.mobs.npcs.mirrorimage.name'],
  'MirrorImage.desc': {
    from: ['remixed', 'MirrorImage_Desc'],
    edits: [
      [
        'Az illúzió nagyon hasonlít rád, de kicsit halványabb és picit rángatózik.',
        'Ez az illúzió nagyon hasonlít rád, de halványabb, és kissé rángatózik.',
      ],
    ],
    reason: '对照英文改正，未经母语者审校',
  },
  'RatKing.name': ['shattered', 'actors.mobs.npcs.ratking.name'],
  'RatKing.notSleeping': ['shattered', 'actors.mobs.npcs.ratking.not_sleeping'],
  'RatKing.nonsense': ['shattered', 'actors.mobs.npcs.ratking.what_is_it'],
  'RatKing.desc': ['remixed', 'RatKing_Desc'],
  'Shopkeeper.name': ['shattered', 'actors.mobs.npcs.shopkeeper.name'],
  'Shopkeeper.desc': ['shattered', 'actors.mobs.npcs.shopkeeper.desc'],
  'Wandmaker.name': ['shattered', 'actors.mobs.npcs.wandmaker.name'],
  'Wandmaker.defenseVerb': {
    from: ['remixed', 'WandMaker_Defense'],
    edits: [['elnyelve', 'elnyelte']],
    reason: '对照英文改正，未经母语者审校',
  },
  'Wandmaker.desc': {
    from: ['remixed', 'WandMaker_Desc'],
    edits: [
      [
        'Ez az öreg de szívós úriember kissé zavaros ábrázattal néz rád. Egy mágikus pajzs veszi körbe.',
        'Ez az öreg, de szívós úriember kissé zavaros ábrázattal néz rád. Egy mágikus pajzs veszi körbe.',
      ],
    ],
    reason: '对照英文改正，未经母语者审校',
  },
  'Wandmaker.message': ['remixed', 'WndWandmaker_Message'],
  'Wandmaker.battle': {
    from: ['remixed', 'WndWandmaker_Battle'],
    edits: [['Csata pálca', 'Harci pálca']],
    reason: '对照英文改正，未经母语者审校',
  },
  'Wandmaker.nonBattle': { own: '自译，未经母语者审校' },
  'Wandmaker.farewell': ['shattered', 'windows.wndwandmaker.farewell'],
  'Wandmaker.berry1': {
    from: ['remixed', 'WandMaker_Berry1'],
    edits: [
      [
        'Oh, milyen kellemes meglepetés egy illedelmes személlyel találkozni egy ilyen helyen! Egy nagyon ritka alapanyag miatt jöttem ide - a _Zombogyó magjáért_. Mágia használóként, elég könnyen meg tudom védeni magam az itteni szörnyetegektől, de hamar eltévednék, ami elég nagy szégyen. Valószínűleg te tudnál nekem segíteni ugye? Boldogan adnám neked oda az egyik legjobb pálcámat fizetségül cserébe.',
        'Ó, micsoda kellemes meglepetés egy rendes emberrel találkozni egy ilyen helyen! Egy ritka hozzávalóért jöttem: egy _mállóbogyó magjáért_. Mágiahasználó lévén jól meg tudom védeni magam a helyi szörnyektől, de pillanatok alatt eltévedek, ami nagyon kínos. Talán tudnál segíteni? Szívesen fizetnék a szolgálatodért az egyik legjobb pálcámmal.',
      ],
    ],
    reason: '对照英文改正，未经母语者审校',
  },
  'Wandmaker.berry2': { own: '自译，未经母语者审校' },
  'Wandmaker.dust1': {
    from: ['remixed', 'WandMaker_Dust1'],
    edits: [
      [
        'Oh, milyen kellemes meglepetés egy illedelmes személlyel találkozni egy ilyen helyen! Egy nagyon ritka alapanyag miatt jöttem ide - egy adag _hullaporért_. Ezeket csontvázmaradványoknál kell keresned amiből bőségesen akad itt a kazamatában. Mágia használóként, elég könnyen meg tudom védeni magam az itteni szörnyetegektől, de hamar eltévednék, ami elég nagy szégyen. Valószínűleg te tudnál nekem segíteni ugye? Boldogan adnám neked oda az egyik legjobb pálcámat fizetségül cserébe.',
        'Ó, micsoda kellemes meglepetés egy rendes emberrel találkozni egy ilyen helyen! Egy ritka hozzávalóért jöttem: _hullaporért_. Csontmaradványokból lehet összegyűjteni, és azokból rengeteg van a kazamatában. Mágiahasználó lévén jól meg tudom védeni magam a helyi szörnyektől, de pillanatok alatt eltévedek, ami nagyon kínos. Talán tudnál segíteni? Szívesen fizetnék a szolgálatodért az egyik legjobb pálcámmal.',
      ],
    ],
    reason: '对照英文改正，未经母语者审校',
  },
  'Wandmaker.dust2': { own: '自译，未经母语者审校' },
  'Wandmaker.fish1': { own: '自译，未经母语者审校' },
  'Wandmaker.fish2': { own: '自译，未经母语者审校' },
} satisfies TranslationSources<typeof en>;
