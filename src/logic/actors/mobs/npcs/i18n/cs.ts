// 捷克语。取自 pd.ignore 下的 shattered-pixel-dungeon（提交 0fbf411d7，GPLv3），其余自译、未经母语者审校。
// 每一条取自哪里见同目录的 cs.sources.ts。没有译文的键显示英文。2026-12-24 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Bee: {
    name: 'Zlatá včela',
    desc: 'Zlaté včely jsou sice malé, ale svého pána brání zuřivě. Nežijí však dlouho.',
  },
  Blacksmith: {
    name: 'Trollí kovář',
    gold1:
      'Hej, člověče! Chceš bejt k něčemu, co? Vem si tenhle krumpáč a nakopej mi _temnou zlatou rudu_, _15 kousků_ by mělo stačit. Jak to myslíš, jak zaplatím? Ty hamounskej...\nNo jo, dobře, peníze na placení nemám, ale můžu ti něco ukovat. Měj radost, jsem tu jedinej kovář široko daleko.',
    blood1:
      'Hej, člověče! Chceš bejt k něčemu, co? Vem si tenhle krumpáč a _zabij s ním netopýra_, potřebuju na hrotu jeho krev. Jak to myslíš, jak zaplatím? Ty hamounskej...\nNo jo, dobře, peníze na placení nemám, ale můžu ti něco ukovat. Měj radost, jsem tu jedinej kovář široko daleko.',
    noPickaxe: 'Děláš si ze mě srandu? Kde je můj krumpáč?!',
    gold2: 'Temná zlatá ruda. 15 kousků. Vážně, je to tak těžký?',
    blood2: 'Povídám, že na krumpáči potřebuju netopýří krev. Hejbni sebou!',
    completed: 'Á, už jsi zpátky... Lepší pozdě než nikdy.',
    getLost: 'Mám práci. Ztrať se!',
    looksBetter: 'tvůj předmět ({item}) teď rozhodně vypadá lépe',
    differentItems: 'Vyber 2 různé předměty, ne jeden a tentýž dvakrát!',
    sameType: 'Vyber 2 předměty stejného druhu!',
    identify: 'Musím vědět, s čím pracuju, nejdřív je identifikuj!',
    cursed: 'S prokletými předměty nepracuju!',
    junk: 'To je šunt, kvalita je mizerná!',
    cannotReforge: 'Tyhle předměty překovat nemůžu!',
    desc: 'Tento trollí kovář vypadá jako všichni trollové: je vysoký a hubený a jeho kůže barvou i texturou připomíná kámen. Trollí kovář si kutí s nepřiměřeně malými nástroji.',
  },
  Ghost: {
    name: 'Smutný duch',
    defenseVerb: 'úhyb',
    desc: 'Duch je stěží viditelný. Vypadá jako beztvárná silueta slabého světla se smutnou tváří.',
    rose1:
      'Zdravím tě, dobrodruhu... Kdysi to se mnou bylo jako s tebou - samá síla a jistota... A teď je po mně... Ale nemůžu odsud odejít... Ne dokud nezískám svou _suchou růži_... Moc mi na ní záleží... Nějaká nestvůra ji ukradla z mého těla...',
    rose2: 'Prosím... Pomoz mi... _Najdi tu růži_...',
    rose3:
      'Ano! Ano!!! To je ona! Prosím, dej mi ji! A vezmi si jeden z těchto předmětů, snad ti na cestě poslouží...',
    rat1: 'Zdravím tě, dobrodruhu... Kdysi to se mnou bylo jako s tebou - samá síla a jistota... A teď je po mně... Ale nemůžu odsud odejít... Ne dokud nedojde pomsta... Zabij tu _páchnoucí krysu_, která mě připravila o život...',
    rat2: 'Prosím... Pomoz mi... _Zabij tu zrůdu_...',
    rat3: 'Ano! Ta ohavná bestie je mrtvá a já konečně můžu spočinout... Vezmi si prosím jeden z těchto předmětů, snad ti na cestě poslouží...',
    curse1:
      'Zdravím tě, dobrodruhu... Kdysi to se mnou bylo jako s tebou - samá síla a jistota... A teď je po mně... Ale nemůžu odsud odejít, poutá mě hrozná kletba... Prosím... Pomoz mi... _Znič tu kletbu_...',
    curse2:
      '{hero}! Děkuji! Kletba je zlomena a já konečně můžu spočinout... Vezmi si prosím jeden z těchto předmětů, snad ti na cestě poslouží...',
    yes: 'Ano, udělám to pro tebe',
    no: 'Ne, nemůžu ti pomoct',
    weapon: 'Duchova zbraň',
    armor: 'Duchova zbroj',
    farewell: 'Sbohem, dobrodruhu!',
  },
  Imp: {
    name: 'Ambiciózní imp',
    defenseVerb: 'úhyb',
    desc: 'Impové jsou nižší démoni. Nevynikají silou ani magickým nadáním, ale jsou docela chytří a společenští. Mnozí impové raději žijí mezi nedémony.',
    golems1:
      'Dobrodruh, co? Dobrodruhy miluju! Vždycky se na ně dá spolehnout, když je potřeba něco zabít. Nemám pravdu? Za odměnu, samozřejmě ;)\nV mém případě jde o _golemy_. Víš, chci tu rozjet malý obchod, ale tihle pitomí golemové mu škodí! S potulnými kusy žuly se moc těžko vyjednává, hrom do nich! Takže prosím, zabij... dejme tomu _6 z nich_ a odměna je tvoje.',
    monks1:
      'Dobrodruh, co? Dobrodruhy miluju! Vždycky se na ně dá spolehnout, když je potřeba něco zabít. Nemám pravdu? Za odměnu, samozřejmě ;)\nV mém případě jde o _mnichy_. Víš, chci tu rozjet malý obchod, ale tihle blázni sami nic nekoupí a ostatní zákazníky odeženou. Takže prosím, zabij... dejme tomu _8 z nich_ a odměna je tvoje.',
    golems2: 'Jak pokračuje tvoje safari na golemy?',
    monks2:
      'Ou, ty stále žiješ! To se dalo čekat, tvoje kung-fu je silnější ;) Jen nezapomeň sebrat mnichům žetony.',
    cya: '{hero}... Uvidíme se!',
    hey: '{hero}! Psst!',
    message:
      'Ach, ano! To byl hrdinský čin!\nCo se týče odměny, hotovost teď u sebe nemám, ale mám pro tebe něco lepšího. Tohle je náš rodinný prsten: můj děda ho sundal z prstu mrtvého paladina.',
    reward: 'Vzít si prsten',
  },
  ImpShopkeeper: {
    greetings: 'Zdravím tě, příteli!',
    name: 'Ambiciózní imp',
    desc: 'Impové jsou nižší démoni. Nevynikají silou ani magickým nadáním. Jsou ale docela chytří a společenští a mnozí z nich raději žijí a podnikají mezi nedémony.',
  },
  MirrorImage: {
    name: 'Zrcadlový odraz',
    desc: 'Tento přelud se ti velmi podobá, jen je bledší a trochu se cuká.',
  },
  RatKing: {
    name: 'Krysí král',
    notSleeping: 'Já rozhodně nespím!',
    nonsense: 'Co to má být? Nemám na tyhle nesmysly čas. Mé království si nemůže vládnout samo!',
    desc: 'Tato krysa je o něco větší než obyčejná vačnatá krysa a na hlavě má maličkou korunku.',
  },
  Shopkeeper: {
    name: 'Kupec',
    desc: 'Tenhle statný chlápek vypadá příhodněji pro obchodní čtvrť v nějakém velikém městě než pro kobku. Jeho ceny ovšem vysvětlují, proč upřednostňuje podnikat raději tady.',
  },
  Wandmaker: {
    name: 'Starý výrobce hůlek',
    defenseVerb: 'pohlceno',
    desc: 'Tento starý, ale čilý pán se tváří trochu zmateně. Chrání ho magický štít.',
    message:
      'Ou, vidím, že je hotovo! Doufám, že to pro tebe nebylo příliš obtížné. Jak jsem slíbil, můžeš si vybrat jednu z mých kvalitních hůlek.',
    battle: 'Bojová hůlka',
    nonBattle: 'Nebojová hůlka',
    farewell: '{hero}! Hodně štěstí ve tvém poslání!',
    berry1:
      'Ó, jaké milé překvapení potkat na takovém místě slušného člověka! Hledám tu vzácnou přísadu - _semínko Hnilůvky_. Jako uživatel magie se zdejším nestvůrám ubráním, ale ztrácím se tu coby dup, je to velmi trapné. Snad mi s tím pomůžeš? Rád za tvou službu zaplatím jednou ze svých nejlepších hůlek.',
    berry2: '{hero}! Máš už _semínko Hnilůvky_? Ne? To nevadí, nespěchám.',
    dust1:
      'Ó, jaké milé překvapení potkat na takovém místě slušného člověka! Hledám tu vzácnou přísadu - _mrtvolný prach_. Dá se získat z kosterních pozůstatků a těch je v kobce dost a dost. Jako uživatel magie se zdejším nestvůrám ubráním, ale ztrácím se tu coby dup, je to velmi trapné. Snad mi s tím pomůžeš? Rád za tvou službu zaplatím jednou ze svých nejlepších hůlek.',
    dust2: '{hero}! Máš už _mrtvolný prach_? Nejlepší je hledat v hromadách kostí.',
    fish1:
      'Ó, jaké milé překvapení potkat na takovém místě slušného člověka! Hledám tu vzácnou přísadu: _přízračnou rybu_. Dá se chytit holýma rukama, ale ve vodě je velmi těžké si jí všimnout. Jako uživatel magie se zdejším nestvůrám ubráním, ale ztrácím se tu coby dup, je to velmi trapné. Snad mi s tím pomůžeš? Rád za tvou službu zaplatím jednou ze svých nejlepších hůlek.',
    fish2: '{hero}! Máš už _přízračnou rybu_? Zkus ji hledat v některé ze zdejších tůní.',
  },
} satisfies Translation<typeof en, 'cs'>;
