import type { WikiTranslation } from '../../core/translations';
import type { en } from './en';

export default {
  about: {
    Amok: 'Nepřítel útočí na ostatní nepřátele, které vidí; když žádného nevidí, jde dál po tobě.',
    Barkskin: 'Zbroj navíc, která postupně mizí.',
    Bleeding: 'Každý tah ztrácíš zdraví, čím dál méně.',
    Blindness: 'Vidíš jen sousední políčka a nemůžeš číst svitky.',
    Burning: 'Utrpíš poškození ohněm.',
    Charm:
      'Toho, kdo tě okouzlil, nemůžeš napadnout zblízka; vrhací zbraně a hůlky fungují jako obvykle.',
    Combo: 'Rychle po sobě jdoucí zásahy gladiátora působí poškození navíc.',
    Cripple: 'Pohyb je zpomalený.',
    Disguise: 'Vypadáš jako jiné povolání. Mění se jen vzhled.',
    Frost: 'Jsi zmrzlý na kost: nemůžeš nic dělat.',
    Hunger: 'Musíš se najíst.',
    Invisibility: 'Nepřátelé tě nevidí.',
    Levitation: 'Vznášíš se nad pastmi, propastmi a vodou.',
    Light: 'Na tmavých místech vidíš dál.',
    MindVision: 'Vnímáš všechny nepřátele na podlaží.',
    Ooze: 'Žíravý sliz tě rozežírá, dokud ho nesmyješ.',
    Paralysis: 'Nemůžeš nic dělat.',
    Poison: 'Každý tah ztrácíš zdraví; čím víc času zbývá, tím víc to bolí.',
    Rage: 'Nepřítel se žene za hlukem a přejde i políčka, kterým se jinak vyhýbá, například pasti.',
    Roots: 'Nemůžeš se pohnout, ale útočit můžeš.',
    Shadows: 'Nepřátelé tě nevidí a ty vidíš jen sousední políčka.',
    Terror: 'Nepřítel prchá před tím, kdo ho vystrašil.',
    Vertigo: 'Každý krok vede náhodným směrem; pokud se tam nedá projít, zůstaneš na místě.',
    Slow: 'Všechno, co děláš, trvá déle.',
    Health: 'Dokud stojíš na místě, byliny tě pomalu léčí.',
    HerbalArmor: 'Dokud stojíš na místě, kořeny kolem tebe pohlcují poškození.',
    Marked: 'Označení pro obětní oheň.',
    DeferedDamage: 'Poškození zadržené runou, které se splácí po troškách.',
  },
  does: {
    barkskin:
      'Každý tah ztratí jednu intenzitu. Například při intenzitě {level} zvýší pohlcované poškození až o {armor} a trvá {turns} tahů.',
    barkskinFrom:
      'Strážkyně, která vstoupí do vysoké trávy nebo na rostlinu, získá intenzitu ve výši třetiny maximálního zdraví (zaokrouhleno dolů); když sní {carpaccio}, někdy získá čtvrtinu (zaokrouhleno dolů). Opětovné získání jen zvedne intenzitu na novou hodnotu, pokud je vyšší; nesčítá se.',
    bleeding:
      'Každý tah klesne intenzita na náhodnou hodnotu mezi polovinou a o něco méně než současnou a ty ztratíš právě tolik zdraví.',
    burning:
      'Může zničit svitek v batohu nebo upéct tajemné maso a zapaluje hořlavou zem. Čím více zdraví ti chybí, tím spíše oheň zhasne dřív; při plném zdraví dřív nezhasne nikdy.',
    charm:
      'Okouzlený nepřítel obvykle nemůže napadnout toho, kdo ho okouzlil, ale někteří to přesto dokážou. Jsou vypsáni u položky {glyph}.',
    combo: 'Řetěz skončí, když další zásah přijde příliš pozdě. Tabulka je na této stránce: {page}',
    cripple: 'Útoky to neovlivňuje.',
    disguise:
      'Když se znovu napiješ ze studny ({well}), přidá se {again} tahů a převlek se změní na jiný, nikdy na tvé vlastní povolání.',
    fury: 'Získá ji jen berserkr, a to při zdraví {health} nebo méně.',
    gases:
      'Toxický plyn ti neškodí a nezískáš žádný z těchto efektů: {list}. Ty, které už máš, zůstanou.',
    hunger:
      'Hlad se vyhodnotí na začátku a potom v intervalu uvedeném níže. Během hladovění se přestane obnovovat zdraví a při každém vyhodnocení je {chance} šance, že utrpíš {damage} poškození. Dokud na tobě působí efekt {shadows}, je interval delší.',
    paralysis:
      'Během paralýzy nebo zmrazení je tvé vyhýbání na {evasion} běžné hodnoty; paralyzovaný nepřítel se nemůže vyhýbat vůbec. Poškození může paralýzu ukončit: čím větší je v poměru k tvému zdraví, tím je to pravděpodobnější.',
    shadows:
      'Získáš ho, když stojíš ve světle místnosti {garden} a nevidíš žádného nepřítele. Vyprchá {turns} tahů poté, co odejdeš. Dokud jsi skrytý, hlad postupuje {slower}krát pomaleji.',
    slowness:
      'Čím více tahů zbývá, tím jsi pomalejší; jak efekt dobíhá, rychlost se vrací k normálu.',
    sniper: 'Další vrhací zbraň hozená na označeného nepřítele zabere {time} obvyklého času.',
    terror: 'Poškození ji ukončí, pokud ovšem nezbývá ještě {turns} tahů nebo více.',
    weakness: 'Na začátku se vybijí všechny hůlky.',
    marked:
      'Smrt se značkou se počítá jako oběť obětnímu ohni na tomto podlaží. Nepřítel se počítá jen tehdy, pokud by ti za něj ještě byly zkušenosti. Označený hrdina přenáší označení na toho, koho zasáhne útokem zblízka nebo vrhací zbraní, ale ne použitím hůlky.',
    herbalArmor:
      'Po sešlápnutí rostliny dokáže pohltit poškození ve výši {share} tvého maximálního zdraví. Nepřátelům nepomáhá.',
    deferred:
      'Trvá, dokud se nesplatí všechno odložené poškození. Nové odložené poškození se přičítá.',
    amok: 'Stejně jako nepřítel s efektem {rage} přejde i políčka, kterým se jinak vyhýbá, například pasti.',
    blindness: 'Oslepený nepřítel také vidí jen sousední políčka.',
    frost: 'Tajemné maso v batohu se může změnit ve zmražené maso.',
    levitation:
      'Když skončí, dopadneš a spustíš, co je pod tebou: past se spustí a nad propastí spadneš.',
  },
  value: {
    upTo: 'až {turns}',
    ofNormal: '{speed} běžné hodnoty',
    atLeast: 'alespoň {distance} políček',
    ofMaximum: '{share} maximálního zdraví',
  },
  ends: {
    reload: 'Zmizí po načtení uložené hry.',
    burningWater: 'Vstup do vody, pokud se nevznášíš.',
    burningFrost: 'Zmrazení.',
    anyDamage: 'Jakékoli poškození.',
    fury: 'Zdraví vystoupí nad hranici.',
    invisibility:
      'Když vidíš nepřítele: útok zblízka, použití hůlky, přečtení svitku nebo skok válečníkovy zbroje. Hod ho neukončí.',
    ooze: 'Vstup do vody.',
    roots: 'Levitace. Kdo se už vznáší, nemůže být uvězněn.',
    shadows: 'V dohledu se objeví nepřítel.',
    sniper: 'Spotřebuje se hodem zbraně na kteréhokoli nepřítele.',
    herbalHealing: 'Pohyb nebo dosažení plného zdraví.',
    herbalArmor: 'Pohyb nebo vyčerpání toho, co dokáže pohltit.',
  },
  ring: 'Zkracuje některé negativní efekty (zdroje označené ◆) a může snížit poškození ohněm, otravou, toxickým plynem, bleskem a kouzly některých nepřátel na nižší náhodnou hodnotu.',
  ringCursed: 'Prsten se zápornou úrovní nezkracuje nic.',
  stack: {
    adds: 'čas se sčítá',
    replaces: 'nahradí starou hodnotu',
    larger: 'zůstane větší hodnota',
  },
  from: {
    always: 'Hrdina ho má vždy',
    berserker: 'Berserkrovi klesne zdraví na {percent} % nebo méně',
    gladiator: 'Zásahy gladiátora zblízka',
    sniper: 'Zásah vrhací zbraní za střelkyni nebo bojového mága',
    markedHero: 'Zásah od označeného hrdiny',
    warlock: 'Černokněžník získá zkušenosti',
  },
  condition: {
    heroOnly: 'jen hrdina',
    sniperTime: 'trvá {factor}krát déle než obvyklý útok zbraní',
  },
  strength: 'intenzita',
  damageOf: '{damage} poškození při zdraví {health}',
  hero: {
    rogue: 'Zloděj',
    others: 'Ostatní povolání',
  },
  head: {
    ringDuration: 'Trvání efektu',
    ringResist: 'Šance odolat poškození',
    ends: 'Končí dřív',
    immune: 'Imunní',
    level: 'Počáteční intenzita',
    total: 'Celkové poškození',
    average: 'Průměr',
    healthLeft: 'Zbývající zdraví',
    goesOut: 'Zhasne (každý tah)',
    hero: 'Hrdina',
    hungry: 'Hlad po',
    starving: 'Hladovění po',
    damageTaken: 'Utrpěné poškození',
    breaks: 'Šance na ukončení',
    left: 'Zbývá tahů',
    now: 'Poškození v tomto tahu',
    actionTime: 'Čas na akci',
    every: 'Interval',
    food: 'Jídlo',
    restores: 'Oddálí hlad o',
  },
  rules: {
    title: 'Když se efekt opakuje, a {ring}',
    repeat: 'Pokud zdroj neuvádí jinak, získání efektu, který už máš, funguje takto:',
  },
  food: {
    all: 'všechno',
  },
  hunger: {
    more: 'Více na této stránce: {page}',
  },
  fact: {
    damagePerTurn: 'Poškození za tah',
    damageDealt: 'Způsobené poškození',
    speed: 'Rychlost pohybu',
    view: 'Dohled',
    strength: 'Síla',
    restores: 'Pokaždé obnoví zdraví',
    restoresEvery: 'Obnovuje každých',
  },
} satisfies WikiTranslation<typeof en>;
