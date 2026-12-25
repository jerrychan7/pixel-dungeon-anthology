import type { WikiTranslation } from '../../core/translations';
import type { en } from './en';

export default {
  statsNote:
    'A szobákra és a teljes játékra vonatkozó adatok {runs} legenerált játékból származnak; az emeletre megadott esély azt jelenti, hogy legalább egy előfordul ott. A szobákban, a földön és a boltokban lévő tárgyakat tartalmazzák, a szörnyek zsákmányát, a magas fűben talált dolgokat és az élő szobor kezében lévő fegyvert nem.',
  region: {
    '5': 'Csatornák',
    '10': 'Börtön',
    '15': 'Barlangok',
    '20': 'Törpe metropolisz',
    '26': 'Démonok csarnokai',
  },
  bossFloor: 'Főellenséges emelet: {boss}',
  shopFloor: 'Ezen az emeleten van bolt.',
  lastFloor: 'Az utolsó emelet. Nincsenek szörnyek.',
  monsters: 'Szörnyek:',
  startCount: 'Szörnyek száma',
  variant: 'A pótlásként megjelenő szörny {chance} eséllyel a ritka változata lesz.',
  always: 'Ezen az emeleten mindig van:',
  maybe:
    'A játék a generálás szabályai szerint osztja el őket. A véletlen zsákmány és a boltok nincsenek beleszámolva.',
  food: 'Minden normál emeleten létrejön egy ételcsomag vagy egy pástétom (a „Fogyókúrán” kihívásban helyette arany); a főellenség emeletein nem.',
  people: 'Szereplők:',
  feeling: {
    CHASM: 'Szakadékos emelet',
    WATER: 'Elárasztott emelet',
    GRASS: 'Benőtt emelet',
  },
  feelings:
    'Az első emelet és a főellenséges emeletek kivételével egy emeleten a különleges elrendezések mindegyikének {chance} az esélye (a szakadékos sosem jön közvetlenül főellenség előtt; a kazamata {depth}. emeletén csak a szakadékosnak van hatása):',
  view: 'Látótávolság',
  viewCells: { one: '{n} mező', other: '{n} mező' },
  sale: 'Árukínálat',
  item: 'Tárgy',
  saleRandom:
    'Továbbá véletlenszerű bájitalok ×{potions} és véletlenszerű tekercsek ×{scrolls}. Azonosítatlanul: bájital {potion}, tekercs {scroll}. Azonosítás után az ár a fajtától függ: bájitalok {potionKnown}, tekercsek {scrollKnown}.',
  traps: 'Csapdák és terep',
  trapsIntro:
    'A legtöbb csapda eleinte rejtett. Minden csapda egyszer működik. A repülő lények nem hozzák működésbe a csapdákat, a szörnyek pedig a rejtetteket nem. A csapdára dobott tárgy is működésbe hozza.',
  trap: {
    ToxicTrap:
      'Terjedő mérgező gázt enged ki, amely körönként sebez mindenkit, aki benne van és nem immunis rá. A sebzés a maximális életerővel és az emelet számával együtt nő. A csukott ajtó visszatartja a gázt.',
    FireTrap: 'Tüzet gyújt. Aki benne van, legfeljebb {turns} körig ég.',
    ParalyticTrap:
      'Bénítógázt enged ki. Aki benne van és nem immunis rá, megbénul; a gázban töltött minden kör újra {turns} körre állítja a bénulást.',
    PoisonTrap: 'Megmérgezi azt, aki rálép.',
    AlarmTrap:
      'Felébreszti az emelet szörnyeit, és a csapdához vonzza őket. Az élő szobrok a helyükön maradnak.',
    LightningTrap:
      'Elveszi a pillanatnyi életerőd {share}-át. Minden nem teljesen feltöltött pálcád kap egy töltetet.',
    GrippingTrap: 'Vérzést okoz, és {turns} körre lerokkanttá tesz. A páncél csökkenti a vérzést.',
    SummoningTrap:
      'Szörnyeket idéz meg a csapda körül. A számuk (és ennek esélye): {counts}. A főellenséges emeleteken nem tesz semmit.',
  },
  gasNote:
    'Emeletenként: a mérgező gáz sebzése körönként (olyan harcosnál, akinek a szintje megegyezik az emelet számával), a mérgezés időtartama körökben, és a vérzés erőssége páncél nélkül.',
  chasm:
    'A leeső hős a következő emeletre érkezik, elveszíti a maximális életereje {share}-át, és ezt a hatást kapja: Lerokkant. A leeső szörnyek egyszerűen eltűnnek.',
  highGrass:
    'Fűvé változik, ha valaki rálép, vagy tárgy esik rá. Mag esélye: {seed}; harmatcsepp esélye: {dew}. Mindkettőt növeli ez a gyűrű: {ring}. Ha a gyűrű szintje negatív, egyik sem jelenik meg, és a „Terméketlen vidék” kihívásban sem. A vadőr itt ezt a hatást is megkapja: Kéregbőr.',
  roomsNote:
    'Ezek a különleges szobák. Egy emeleten több is lehet, de mindegyik fajtából legfeljebb egy.',
  room: {
    SHOP: 'A boltos a padlóra kirakott árut kínálja eladásra, és megveszi a tárgyaidat.',
    BLACKSMITH:
      'A kovács műhelye, tűzcsapdákkal körülvéve, benne szanaszét heverő fegyverek vagy páncélok.',
    TREASURY:
      'Arany egy szobor körül. A kincstárak {chest}-ában ládákban van, és ilyenkor az egyik láda mindig utánzó.',
    ARMORY: 'Fegyverek, páncélok vagy bombák.',
    LIBRARY: 'Könyvespolcok, szobrok és tekercsek.',
    LABORATORY: 'Egy alkimista üst és bájitalok.',
    VAULT:
      'Egy pálca vagy egy gyűrű. Lábazaton áll, lezárt ládában van, vagy két kristályláda közül lehet választani: mindhárom esélye {each}.',
    TRAPS:
      'Közted és a díj között: mérgezőgáz-csapdák ({toxic}), bénítógáz-csapdák ({paralytic}) vagy szakadék ({chasm}); a főellenség előtti emeleten szakadék helyett idézőcsapdák vannak. A díj {chest} eséllyel ládában van.',
    STORAGE: 'Vegyes készletek.',
    MAGIC_WELL: 'Kút a háromféle varázsvíz egyikével. Egyszer működik.',
    GARDEN:
      'Magas fű. A kertek {jar}-ában ez található: {honeypot}, a többiben ebből kikelt növények vannak: {sungrass}.',
    CRYPT: 'Páncélt rejtő sír. Felnyitásakor egy vagy több ilyen szörny szabadul ki: {wraith}.',
    STATUE:
      'Egy sor szobor és egy élő szobor, amely a fegyverét őrzi. Öld meg, és megkapod a fegyvert.',
    POOL: 'Elárasztott szoba óriáspirájákkal, a túlsó végén lábazaton a díjjal, amely {chest} eséllyel ládában van.',
    RAT_KING: 'A patkánykirály felhalmozott ládái. Az egyikük utánzó.',
    WEAK_FLOOR:
      'Nagyjából a fele szakadék. Ha itt leugrasz vagy leesel, általában a következő emelet egyik vermébe jutsz.',
    PIT: 'Ide érkezel, ha a beszakadó padlón át lezuhansz. A csontmaradványok között van a kulcs és némi zsákmány; ha bármelyik tárgy átkozott, egy lidérc jön elő.',
    ALTAR:
      'Áldozati tűz egy szakadékkal körülvett emelvényen (a főellenség előtti emeleten magas fű veszi körül). A tűzbe lépő lény jelölést kap; ha jelölten hal meg, az áldozatnak számít. Elég sok áldozatért jutalom jár.',
  },
  door: {
    LOCKED: 'Bezárt ajtó.',
    BARRICADE: 'Torlasz vagy könyvespolc zárja el a bejáratot.',
    HIDDEN: 'Rejtett ajtó; kereséssel lehet megtalálni.',
    PLAIN: 'Normál ajtó, lehet rejtett is.',
    OPEN: 'Normál ajtó, soha nem rejtett.',
    ALTAR: 'Csak akkor van ajtaja, ha normál szoba van mellette ({chance}); lehet rejtett is.',
    PIT: 'Kívülről zárva. A bent lévő csontmaradványok között van ez: {key}, hogy aki leesett, kijuthasson.',
  },
  provided: 'Ezen az emeleten ez is megtalálható: {item}.',
  vaultKey: 'A ládákhoz ez a kulcs is kell: {key}. Ezen az emeleten található.',
  floorsSeen:
    'Emeletek: {floors}; esély emeletenként: {chance}; egy játékban legalább egyszer: {game}.',
  contents: 'Tartalom',
  kindColumn: 'Fajta',
  inRoom: 'Esély a szobában',
  kind: {
    weapons: 'Fegyverek',
    armor: 'Páncélok',
    potions: 'Bájitalok',
    scrolls: 'Tekercsek',
    wands: 'Pálcák',
    rings: 'Gyűrűk',
    food: 'Étel',
  },
  piles: 'Tárgykupacok száma: {count}.',
  creatures: 'Bent:',
  count: 'Számuk: {count}.',
  containers: 'Tárolók:',
  heap: {
    CHEST: 'Láda',
    MIMIC: 'Utánzó',
    TOMB: 'Sír',
    SKELETON: 'Csontmaradványok',
    LOCKED_CHEST: 'Lezárt láda',
    CRYSTAL_CHEST: 'Kristályládák',
  },
  water: {
    health:
      'Ha iszol belőle: az életerőd teljesen helyreáll, megszűnik a mérgezés, a lerokkantság, a gyengeség és a vérzés, a viselt tárgyakról lekerül az átok, és elmúlik az éhséged. Ha beledobod ezt: {vial}, megtelik.',
    awareness:
      'Ha iszol belőle: azonosítja a viselt fegyveredet, páncélodat és gyűrűidet, megtudod, mely nálad lévő tárgyak átkozottak, feltárulnak az emelet titkai, és {turns} körig érzékeled a tárgyakat. A beledobott tárgyat azonosítja.',
    transmutation:
      'Ha iszol belőle: a hősöd {turns} körre álruhát ölt. A beledobott tárgy egy másikká változik ugyanabból a fajtából: fegyver, tekercs, bájital, gyűrű, pálca vagy mag. A fejlesztések megmaradnak (a pálca negatív szintje viszont eltűnik).',
  },
  swapColumn: 'Beledobod',
  resultColumn: 'Ezt kapod',
  swapNote:
    'Nem változik: {sword}, és a dobófegyverek sem. Egymássá alakul: {upgrade} és {enchant}. Ez a tárgy: {strength}, erre változik: {might}.',
  altarNeed: 'Felajánlandó tapasztalat',
  altarWorth:
    'A feláldozott szörny tapasztalatértéke ennyivel szorozva számít: {times}. Ha a szinted már olyan magas, hogy a szörny nem ad tapasztalatot, akkor semmit sem ér. A jelölés {turns} körig tart, és megújul, amíg a tűzben maradsz; amíg valami a tűzben áll, a többi szörny odamegy. Ha a hős hal meg jelölten, az is számít.',
  altarReward: 'Jutalom: {item}.',
  altarMark:
    'A jelölést a tűzben állva kapod meg, és a megjelölt hős átadja annak, akit közelharci támadással (puszta kézzel is) vagy dobófegyverrel eltalál, de pálcával lőve nem. Lásd: {mark}.',
  altarAfter:
    'A jutalom után a tűz kialszik, és többé senkit nem jelöl meg. A még tartó jelölések tovább működnek: minden megjelölt szörny halála, amely még ad neked tapasztalatot, újabb jutalmat hoz: {item}. Ha a jutalom után mentést töltesz be, vagy elhagyod az emeletet, a későbbi tekercs már nem ide kerül, és általában nem is érhető el.',
  respawnTitle: 'Új szörnyek és éjszaka',
  respawn:
    'A kazamata {day} körönként ellenőrzi az emeletet: ha kevesebb szörny van rajta a korlátnál, egy újabb jelenik meg egy normál szobában, a látótereden kívül, és kóborol. A korlátot minden ellenőrzéskor újra kisorsolja a játék, ugyanabból a tartományból, mint az emelet szörnyeinek számát. A különleges szobákban lévő szörnyek és a szereplők is beleszámítanak.',
  respawnNone: 'Ezeken az emeleteken nem jelennek meg új szörnyek: {floors}.',
  night:
    'Hogy éjszaka van-e, az minden alkalommal eldől, amikor belépsz egy emeletre, a mentett játék folytatását is beleértve: éjszaka van, ha a készüléked órája szerint még nincs reggel {hour} óra, és ez így marad, amíg azon az emeleten vagy. Éjszaka {night} körönként történik az ellenőrzés, főellenség nélküli emeletre lépve figyelmeztetést kapsz, a megölt ellenségek egy medálhoz is beszámítanak, és a felszín, ahová visszatérsz, éjszakai képet mutat.',
  respawnAmulet:
    'Amint nálad van ez: {amulet}, bármely órában az éjszakai időköz érvényes, és az új szörnyek arrafelé indulnak, ahol vagy.',
  torch: 'A meggyújtott fáklya legalább {cells} mezőre növeli a látótávolságot.',
  usualView:
    'A „{challenge}” kihívás nélkül a látótávolság a legtöbb emeleten {cells} mező; ahol rövidebb, azt az adott emelet leírása jelzi.',
  questSure: '{npc}: egy játékban egyszer jelenik meg, ezen emeletek egyikén: {floors}.',
  questMostly:
    '{npc}: ezek közül legfeljebb egy emeleten jelenik meg: {floors}; a játékok {chance}-ában van jelen.',
  noSpawn:
    'Erre az emeletre a játék nem helyezi le a normál emeleteknek járó ételt és egyéb tárgyakat. Ami itt lenne esedékes, elvész.',
  floorsMostly: 'Jóval gyakoribb ezeken az emeleteken: {floors} ({chance}).',
  goods: 'Az áruk és az árak az egyes boltos emeleteknél szerepelnek: {floors}.',
  dewVial: '{item}: játékonként pontosan egy van, ezen emeletek egyikén: {floors}.',
  bossExit: 'A kijárat zárva van; a nyitásához szükséges kulcsot a főellenség hagyja hátra: {key}.',
  priceHead: 'Ár (azonosítatlan / azonosított)',
  mustHave:
    'A raktárakban, vermekben, csapdaszobákban és medencés szobákban lehetnek olyan dolgok, amelyeket az emeletre mindenképp le kell tenni (kulcsok, étel, erőital, fejlesztéstekercs és hasonlók); a könyvtárakba ezek közül csak a tekercsek, a laboratóriumokba csak a bájitalok kerülhetnek.',
  shopPeople: 'Bent: {keeper}; a kazamata {depth}. emeletén {imp}.',
  gardenShadows: 'Amíg nincs ellenség a látótérben, a fényben állva ezt a hatást kapod: {shadows}.',
  rulesTitle: 'Mindegyikre érvényes szabályok',
  floorsColumn: 'Emeletek',
  regionColumn: 'Régió',
  totalsNote:
    'A régiónként létrejövő bűbájtekercsek átlagos száma a mintának vett játékok alapján.',
  startNote:
    'A szörnyek száma azt mutatja, hányan vannak ott, amikor megérkezel, a különleges szobák nélkül. A megölteket lassan újak pótolják.',
  variantNames: 'Ritka változatok: {names}',
  trapFloors: 'Emeletek: {floors}.',
  summonOne: '{count} ({chance})',
  rule: {
    locked: 'A bezárt ajtót az ugyanazon az emeleten található kulcs nyitja: {key}.',
    door: 'Rejtett ajtó esélye: a kazamata {first}. emeletén nincs; a kazamata {rising}. emeletén {early}-ról {last}-ra nő; a kazamata {fixed}. emeletétől {later}. A kazamata {depth}. emeletén lévő boltnak soha nincs rejtett ajtaja.',
    barricade:
      'A torlaszokat és könyvespolcokat el lehet égetni; ehhez ugyanazon az emeleten a játék elhelyez egy ilyet: {item}.',
  },
  usualFloors: 'Ha egy szobánál nincs más megadva, ezeken az emeleteken jelenhet meg: {floors}.',
  floorsUsual: 'Esély emeletenként: {chance}; egy játékban legalább egyszer: {game}.',
  quantity: 'Darabszám',
  from: {
    fireTrap: 'Tűzcsapda',
    paralyticTrap: 'Bénítógáz-csapda',
    fire: 'Tűz',
    paralyticGas: 'Bénítógáz',
    confusionGas: 'Zavarógáz',
    freezing: 'Fagyás',
    web: 'Pókháló',
    regrowth: 'Újranövő növényzet',
    foliage: 'A kert fénye',
    sacrificialFire: 'Áldozati tűz',
    poisonTrap: 'Mérgezettdárda-csapda',
    grippingTrap: 'Szorító csapda',
    chasm: 'Szakadékba zuhanás',
    highGrass: 'Magas fű letaposása',
    wardenOnly: 'Csak vadőröknek',
    transmutationWell: 'Átalakulás kútja',
  },
} satisfies WikiTranslation<typeof en>;
