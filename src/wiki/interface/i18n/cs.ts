import type { WikiTranslation } from '../../core/translations';
import type { en } from './en';

export default {
  screen: {
    intro: 'Co je co na obrazovce a co udělá klepnutí.',
    alt: 'Obrazovka kobky s očíslovanými částmi. Seznam níže vysvětluje každé číslo.',
  },
  head: {
    parts: 'Části obrazovky',
    more: 'Zobrazuje se jen někdy',
    icons: 'Hledání podle ikony',
    marks: 'Značky na mapě',
    numbers: 'Barvy plovoucího textu',
    messageColors: 'Barvy zpráv',
    tap: 'Klepnutí na mapu',
    gestures: 'Dotyk',
    mouse: 'Myš',
    keyboard: 'Klávesnice',
    aiming: 'Házení a hůlky z rychlé volby',
    stopping: 'Zastavení, odpočinek a pokračování',
    camera: 'Posun a přiblížení výhledu',
    notAvailable: 'Co v této hře není',
    bag: 'Batoh',
    itemSlot: 'Čísla a barvy na předmětu',
    item: 'Okno předmětu',
    wikiLink: 'Tlačítko Wiki v oknech',
    gameMenu: 'Herní menu',
    settings: 'Nastavení',
    title: 'Hlavní menu',
    chooseHero: 'Výběr hrdiny',
    rankings: 'Žebříček',
    badges: 'Odznaky',
  },
  next: {
    controls: 'Další: {page}',
  },
  name: {
    hero: 'Portrét',
    compass: 'Kompas',
    level: 'Úroveň',
    experience: 'Ukazatel zkušeností',
    statusIcons: 'Ikony efektů',
    depth: 'Číslo podlaží',
    keys: 'Klíče',
    menu: 'Menu',
    enemies: 'Viditelní nepřátelé',
    pickup: 'Sebrat',
    resume: 'Pokračovat',
    attack: 'Zaútočit',
    messages: 'Zprávy',
    wait: 'Čekat',
    search: 'Hledat',
    examine: 'Prozkoumat',
    backpack: 'Batoh',
    secondQuickslot: 'Druhá rychlá volba',
    quickslot: 'Rychlá volba',
    busy: 'Zaneprázdněno',
    prompt: 'Lišta s pokynem',
    cancel: 'Zrušit',
    gold: 'Zlato',
    banners: 'Nápisy a oznámení',
    crosshair: 'Zaměřovač',
    asleep: 'Spánek',
    alert: 'Všiml si tě',
    targetHealth: 'Ukazatel zdraví nad hlavou',
    searched: 'Prohledané políčko',
    fog: 'Černá a ztmavená políčka',
    'tab-backpack': 'Záložka batohu',
    'tab-seeds': 'Záložka váčku na semínka',
    'tab-scrolls': 'Záložka tuby na svitky',
    'tab-wands': 'Záložka pouzdra na hůlky',
    'tab-keys': 'Záložka kroužku na klíče',
    'journal-depth': 'Podlaží v deníku',
    'title-settings': 'Nastavení v hlavním menu',
    exit: 'Zpět nebo odejít',
    'challenges-off': 'Výzvy, žádná zapnutá',
    'challenges-on': 'Výzvy, některé zapnuté',
    starving: 'Hladovění',
  },
  part: {
    hero: 'Tvůj hrdina, jak právě vypadá; vzhled se mění podle zbroje. Při velmi nízkém zdraví zčervená a kape z něj krev. Klepnutím otevřeš okno Hrdina.',
    compass:
      'Ukazuje od středu výhledu ke schodům dolů. Objeví se, jakmile je uvidíš nebo je odhalí svitek magického mapování.',
    level: 'Úroveň hrdiny.',
    experience: 'Tenká čára nahoře. Jakmile se zaplní, postoupíš na další úroveň.',
    health: 'Tvé zdraví. Číslo tu není, najdeš ho v okně Hrdina.',
    statusIcons:
      'Co právě působí na hrdinu. Neukazuje, jak dlouho to ještě potrvá. Názvy jsou v okně Hrdina na záložce {tab}.',
    depth: 'Podlaží, na kterém jsi.',
    keys: 'Kolik železných klíčů k tomuto podlaží neseš. Jiné klíče se tu nepočítají, ty najdeš v batohu.',
    menu: 'Otevře herní menu.',
    enemies:
      'Kolik nepřátel vidíš, včetně spících. Každé klepnutí přesune výhled na dalšího a ukáže nad ním ukazatel zdraví; pokud ho tento nepřítel už má, klepnutí ukazatel odstraní.',
    pickup: 'Něco máš pod nohama. Klepnutím to sebereš nebo otevřeš.',
    resume:
      'Objeví se, když hra hrdinu zastaví, například protože se objeví nový nepřítel. Klepnutím pokračuješ. Po zastavení vlastním klepnutím se neobjeví.',
    attack:
      'Zaútočí na zobrazeného nepřítele, který stojí vedle hrdiny. Když jich vedle stojí víc, jeden se vybere náhodně a zůstane, dokud od hrdiny neodejde nebo nezasáhneš jiného.',
    messages:
      'Co se právě stalo. Nové řádky vytlačují staré a zpátky se listovat nedá. Na obrázku žádná zpráva není.',
    wait: 'Klepnutím necháš uplynout jeden tah. Podržením odpočíváš, dokud nebudeš mít plné zdraví, nezačneš hladovět, neutrpíš poškození nebo se neobjeví nový nepřítel.',
    search: {
      one: 'Hledá kolem hrdiny skryté dveře, pasti a věci. Co je v dosahu a na dohled, se najde vždy. Trvá to aspoň {n} tah.',
      few: 'Hledá kolem hrdiny skryté dveře, pasti a věci. Co je v dosahu a na dohled, se najde vždy. Trvá to aspoň {n} tahy.',
      other:
        'Hledá kolem hrdiny skryté dveře, pasti a věci. Co je v dosahu a na dohled, se najde vždy. Trvá to aspoň {n} tahů.',
    },
    examine: 'Klepni na tlačítko a pak na políčko a dozvíš se, co tam je. Nestojí to žádný tah.',
    backpack: 'Klepnutím otevřeš batoh. Podržením otevřeš katalog lektvarů a svitků.',
    secondQuickslot:
      'Zapíná se v nastavení uvnitř hry. Pokud zůstane prázdná, po opuštění hry a pokračování je zase vypnutá.',
    quickslot:
      'Použije předmět, který v ní je. Když je prázdná nebo se předmět spotřebuje, klepnutím si nějaký vybereš. Podržením ho vyměníš.',
    busy: 'Točící se tečky pod portrétem znamenají, že je hrdina zaneprázdněný; panel nástrojů ztmavne a nereaguje.',
    prompt: 'Objeví se, když je potřeba vybrat políčko, a říká k čemu. Křížkem výběr zrušíš.',
    gold: 'Když se změní množství zlata, nad tlačítkem batohu se na chvíli ukáže částka. Sebrané věci do tohoto tlačítka vlétají.',
    banners:
      'Velké nápisy ohlašují poraženého bosse a konec hry a tlačítkem pod posledním z nich začneš novou hru. Nápis se objeví i při získání odznaku. Neúspěšné uložení se ohlásí pod stavovým řádkem.',
  },
  mark: {
    asleep: 'Nad nepřítelem: spí. Nad hrdinou: odpočívá.',
    alert:
      'Nepřítel si právě něčeho všiml: uviděl hrdinu nebo ho přilákal hluk. Značka zmizí, jakmile je nepřítel na tahu.',
    targetHealth:
      'Zelená část je zbývající zdraví. Ukazatel se objeví u nepřítele, kterého zasáhneš zblízka, na kterého něco hodíš nebo použiješ hůlku nebo kterého vybereš tlačítkem viditelných nepřátel. V jednu chvíli ho má jen jeden nepřítel.',
    crosshair: 'Na tohoto nepřítele míří rychlá volba.',
    searched: 'Právě prohledaná políčka modře bliknou.',
    fog: 'Černá: nenavštívená a neznámá. Ztmavená: navštívená, ale mimo dohled, a nepřátelé tam nejsou vidět. Ztmavená do modra: nenavštívená, ale odhalená svitkem magického mapování.',
    noLost:
      'Nepřítel, který o hrdinovi přestane vědět, nemá žádnou značku. Co dělá, zjistíš tlačítkem {button}.',
  },
  numbers: {
    intro: 'Text, který stoupá nad hlavou:',
  },
  floating: {
    default: 'Bílá: čekání a hledání.',
    positive: 'Zelená: léčení, zkušenosti, nová úroveň a dobré efekty.',
    neutral: 'Žlutá: útok, kterému se cíl vyhne nebo který pohltí, a sebrané zlato.',
    warning:
      'Oranžová: poškození, po kterém zbude víc než polovina zdraví. Barva říká, kolik zdraví zbývá, ne jak silný byl zásah.',
    negative: 'Červená: poškození, po kterém zbude polovina zdraví nebo méně, a špatné efekty.',
  },
  log: {
    info: 'Bílá: běžná událost.',
    positive: 'Zelená: něco dobrého.',
    warning: 'Oranžová: varování.',
    negative: 'Červená: něco špatného.',
    highlight: 'Žlutá: něco, čeho si všimnout.',
  },
  controls: {
    intro: 'Jak se hra ovládá dotykem, myší a klávesnicí.',
  },
  tap: {
    intro: 'Klepni nebo klikni na políčko. Co hrdina udělá, určí první řádek, který platí:',
    pot: 'Alchymický kotlík: pokud ho vidíš, rovnou vybíráš semínko k uvaření; jinak k němu hrdina nejdřív dojde.',
    char: 'Tvor na dohled: na nepřítele hrdina zaútočí, k zadavateli úkolu nebo kupci dojde a promluví s ním.',
    heap: 'Předmět na dohled: hrdina k němu dojde a sebere ho, koupí nebo otevře, i když ho má pod nohama.',
    door: 'Zamčené dveře: hrdina k nim dojde a odemkne je.',
    stairs:
      'Schody: hrdina k nim dojde a bez dalšího dotazu vystoupí nebo sestoupí. Schody nahoru na prvním podlaží ho pustí ven, jen když nese Amulet Yendoru.',
    else: 'Cokoli jiného: hrdina tam dojde. Na černá, neznámá políčka se dojít nedá. U propasti vedle hrdiny se hra nejdřív zeptá, jestli chceš skočit.',
    busy: 'Dokud hrdina něco dělá, klepnutí kamkoli ho jen zastaví.',
  },
  col: {
    want: 'Co chceš',
    how: 'Jak na to',
  },
  want: {
    walk: 'Chodit, útočit, sbírat, otevírat',
    pan: 'Posunout výhled',
    zoom: 'Přiblížit nebo oddálit mapu',
    hold: 'Dlouze stisknout tlačítko',
    stop: 'Zastavit, co hrdina dělá',
    close: 'Zavřít okno',
    menu: 'Otevřít menu',
    bag: 'Otevřít batoh',
    focus: 'Přecházet mezi tlačítky',
  },
  how: {
    tapCell: 'Klepni na políčko',
    clickCell: 'Klikni na políčko',
    noKeys: 'Nelze; fungují jen tlačítka na panelu nástrojů a po stranách',
    dragFinger: 'Táhni jedním prstem',
    dragMouse: 'Táhni se stisknutým tlačítkem myši',
    pinch: 'Roztáhni nebo stáhni dva prsty',
    zoomButtons: 'Použij tlačítka přiblížení v nastavení',
    holdFinger: {
      one: 'Podrž {n} sekundu',
      few: 'Podrž {n} sekundy',
      other: 'Podrž {n} sekund',
    },
    holdMouse: {
      one: 'Podrž {n} sekundu nebo klikni pravým tlačítkem',
      few: 'Podrž {n} sekundy nebo klikni pravým tlačítkem',
      other: 'Podrž {n} sekund nebo klikni pravým tlačítkem',
    },
    shiftEnter: 'Přejdi na tlačítko a stiskni Shift a Enter',
    tapAnywhere: 'Klepni kamkoli na mapu',
    clickAnywhere: 'Klikni kamkoli na mapu',
    esc: 'Stiskni Esc',
    tapOutside: 'Klepni mimo okno',
    clickOutside: 'Klikni mimo okno',
    menuButton: 'Klepni na tlačítko Menu',
    clickMenuButton: 'Klikni na tlačítko Menu',
    escMenu: 'Stiskni Esc, když není co rušit',
    bagButton: 'Klepni na tlačítko batohu',
    clickBagButton: 'Klikni na tlačítko batohu',
    menuKey:
      'Stiskni klávesu místní nabídky: otevře naposledy prohlíženou brašnu a dalším stiskem ji zavře',
    tab: 'Tab a Shift s klávesou Tab; Enter nebo mezerník tlačítko stiskne. V záložkách použij šipky, Home a End',
  },
  android:
    'Gesto nebo tlačítko zpět v Androidu funguje jako Esc, pokud to prohlížeč podporuje. Na iPhonu přejetí zpět opustí stránku.',
  closableWhere: 'Několik dotazů vyžaduje odpověď: klepnutí mimo okno ani Esc je nezavře.',
  longPressWhere:
    'Dlouhý stisk mají jen tlačítka čekání, batohu a rychlé volby a předměty v batohu.',
  aiming: {
    first:
      'Když je v rychlé volbě vrhací zbraň nebo hůlka, klepni na ni jednou a začneš mířit. Pokud lze zasáhnout viditelného nepřítele, objeví se zaměřovač na rychlé volbě i na tomto nepříteli.',
    second:
      'Dalším klepnutím na rychlou volbu na něj hodíš zbraň nebo použiješ hůlku, případně klepni na políčko podle vlastní volby. Bez zaměřovače je potřeba políčko vybrat.',
    which:
      'Poslední cíl zůstává, dokud ho lze zasáhnout; jinak je cílem první nepřítel, kterého lze zasáhnout, ne vždy ten nejbližší.',
    cancel: 'Míření zrušíš křížkem na liště s pokynem nebo klávesou Esc.',
  },
  stopping: {
    text: 'Jakmile se objeví nový nepřítel, hrdina se sám zastaví; tlačítkem {button} pak pokračuje. Zastaví ho také klepnutí nebo Esc.',
    rest: 'Podržením tlačítka {button} odpočíváš. Nad hrdinou se přitom ukazuje „Zz“.',
    windows:
      'Otevřené okno hru nepozastaví. Hrdina na dlouhé cestě jde dál, třeba i po schodech dolů, a okno ukazuje stav z chvíle, kdy se otevřelo.',
  },
  camera: {
    text: 'Po posunutí nebo po přiblížení dvěma prsty výhled přestane sledovat hrdinu; po jednom kroku ho sleduje znovu. Přiblížení mapy se mění dvěma prsty nebo tlačítky v nastavení.',
  },
  no: {
    bossBar: 'Bossové nemají vlastní ukazatel zdraví; mají ho nad hlavou jako každý jiný nepřítel.',
    turns: 'Efekty neukazují, kolik tahů zbývá.',
    minimap: 'Minimapa tu není; na rozhlédnutí posuň výhled.',
    keys: 'Klávesnicí nejde s hrdinou chodit a hledání ani čekání nemá písmennou klávesu. Kolečko myši mapu nepřibližuje. Gamepady nejsou podporované.',
    tooltips: 'Po najetí myší na tlačítko se neukáže žádný popisek.',
    scrollback: 'Ke starým zprávám se nedá vrátit.',
  },
  windows: {
    intro: 'Co znamenají čísla v batohu a co je v jednotlivých oknech a menu.',
  },
  bag: {
    text: 'První čtyři místa patří zbrani, zbroji a dvěma prstenům; prázdná ukazují svůj tvar. Poslední místo je tvé zlato. Váčky, tuby, pouzdra a kroužky na klíče, které vlastníš, přidávají záložky.',
    hold: 'Podržením předmětu, který lze dát do rychlé volby, ho vložíš do první rychlé volby; batoh se zavře.',
  },
  slot: {
    alt: 'Předmět s číslem na každém ze čtyř míst.',
    quantity:
      'Množství; zbývající a nejvyšší počet nabití hůlky (otazník, pokud není známý); jak plná je lahvička s rosou; podlaží, ke kterému klíč patří.',
    strength:
      'Potřebná síla zbraně nebo zbroje. S dvojtečkou je přesná a zčervená, když na předmět nemáš dost síly; oranžová s otazníkem je jen obvyklá pro daný druh.',
    level:
      'Úroveň vylepšení: zelená nad nulou, červená pod nulou, oranžová u rozbitého předmětu. Při nule není nic, pokud o předmětu nevíš, že je prokletý.',
    durability:
      'Tři malé čtverečky ukazují výdrž: čím méně zelených, tím větší opotřebení. Dokud není známá úroveň, nekreslí se.',
    equipped: 'Světlejší pozadí: máš předmět na sobě.',
    unidentified: 'Fialová: neidentifikovaný předmět.',
    cursed: 'Červená: o předmětu víš, že je prokletý.',
    faded: 'Vybledlá ikona a čísla: předmět teď nejde vybrat.',
  },
  item: {
    text: 'Název má barvu úrovně vylepšení a pruh pod ním je výdrž. Tlačítka ukazují, co se dá s předmětem dělat; žluté je to, co s ním udělá rychlá volba.',
  },
  hero: {
    text: 'Síla, zdraví, zkušenosti, sesbírané zlato a nejhlubší dosažené podlaží; druhá stránka vypisuje efekty hrdiny. Odtud otevřeš okna {catalogue} a {journal}.',
  },
  catalogue: {
    text: 'Všechny lektvary a svitky. Známé ukazují svůj vzhled a klepnutím se otevřou; ty, které neseš, ukazují množství a dají se odtud použít. Neznámé mají otazník a svůj název a nedají se otevřít.',
    busy: 'Dokud je hrdina zaneprázdněný, tlačítka akcí otevřená odtud nic nedělají.',
  },
  journal: {
    text: 'Na kterých podlažích jsou nalezené studny, alchymické kotlíky, zahrady, sochy, obětní ohně a zadavatelé úkolů; současné podlaží je zvýrazněné. Záznam zmizí, jakmile se věc vyčerpá nebo dokončí. Obchody se nezapisují.',
  },
  examine: {
    text: 'U nepřítele se ukáže popis, zdraví, efekty a to, co právě dělá. Vlastní hrdina otevře okno Hrdina. Jinde si přečteš o předmětu, rostlině nebo terénu. Mimo dohled se dozvíš jen o terénu a nenavštívená místa jsou neznámá.',
  },
  wikiLink: {
    text: 'Okna o předmětu, nepříteli, rostlině nebo některých druzích terénu, včetně těch otevřených z katalogu, mají na pravém konci řádku s názvem malé šedé tlačítko Wiki, pokud wiki danou věc popisuje. Otevře její záznam na nové kartě; rozehraná hra zůstane, kde je.',
    unknown:
      'U neidentifikovaného lektvaru, svitku, hůlky nebo prstenu otevře jen stránku celého tohoto druhu předmětů. Truhly, hroby, kosterní pozůstatky a neobjevené pasti nebo dveře tlačítko nemají. Obchodní okna pro nákup a prodej ho také nemají; při prozkoumání zboží na prodej se ukáže.',
  },
  menu: {
    settings: 'Otevře nastavení.',
    challenges: 'Ukáže výzvy této hry; je tu, jen když jsou nějaké zapnuté.',
    wiki: 'Otevře tuto wiki na nové kartě.',
    start: 'Začne novou hru; jen po smrti hrdiny.',
    rankings: 'Otevře žebříček; jen po smrti hrdiny.',
    mainMenu: 'Vrátí tě do hlavního menu. Hra se uloží.',
    return: 'Zavře menu.',
  },
  settings: {
    inGame: 'Ve hře:',
    title: 'V hlavním menu:',
  },
  set: {
    zoomOut: 'Zmenší mapu.',
    defaultZoom: 'Vrátí obvyklou velikost.',
    zoomIn: 'Zvětší mapu.',
    scaleUp: 'Vykreslí rozhraní o stupeň větší.',
    immersive: 'Celá obrazovka. Pokud to prohlížeč neumí, tato volba chybí.',
    music: 'Zapne nebo vypne hudbu.',
    sound: 'Zapne nebo vypne zvukové efekty.',
    brightness: 'Zesvětlí kobku.',
    quickslot: 'Zobrazí druhou rychlou volbu.',
    language: 'Změní jazyk hry.',
    agent: 'Zda smí AI ve vašem prohlížeči hru sledovat a ovládat. Zapnuto, dokud to nevypnete.',
  },
  title: {
    text: 'Čtyři položky: {play}, {rankings}, {badges} a {about}. V jednom horním rohu je tlačítko {settings}, tlačítko jazyka a tlačítko {wiki}, které otevře tuto wiki na nové kartě. Šipka v druhém rohu vede zpět na domovskou stránku webu.',
  },
  choose: {
    text: 'Klepnutím vybereš povolání, dalším klepnutím si o něm přečteš. Každé povolání má vlastní uloženou hru a nová hra ji smaže. Tlačítko výzev funguje až po první vyhrané hře. Některá povolání je nejdřív potřeba odemknout. Při první nové hře se na černé stránce ukáže příběh; po jeho zavření vstoupíš do kobky.',
  },
  rankings: {
    text: 'Nejlepší hry podle skóre, každá na jednom řádku; za poslední hrou je záře. Klepnutím na řádek uvidíš čísla, vybavení a odznaky získané v té hře.',
  },
  badges: {
    text: 'Získané odznaky jsou první; klepnutím na odznak si přečteš, za co je. Ostatní jsou šedé a nedají se otevřít.',
  },
  pages: {
    back: 'Na těchto stránkách vede zpět šipka v rohu a také Esc. V hlavním menu Esc jen zavírá okna.',
  },
  button: {
    symbol: '{symbol} ({name})',
  },
  see: 'Více: {page}',
} satisfies WikiTranslation<typeof en>;
