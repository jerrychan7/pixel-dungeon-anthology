import type { WikiTranslation } from '../../core/translations';
import type { en } from './en';

export default {
  spoilerBadges: 'Ez az oldal megmutatja, hogyan szerezhető meg minden egyes medál.',
  spoilerChallenges:
    'Ez az oldal megmutatja, mit változtat meg minden egyes kihívás, és hogyan számolódik a pontszám.',
  intro:
    'Minden megszerzett medál megmarad az összes későbbi játékra. A legtöbb medál mögötti számláló minden új játékban nulláról indul.',
  listTitle: 'Hogyan rejt el medálokat a lista',
  listRule:
    'A játékban levő lista minden csoportból csak a legjobbat mutatja: a többfokozatú medál legmagasabb fokozatát; a főellenséges medálok közül a legutolsót; a mind a négy halálokért járó medált az egy-egy halálokért járók helyett; az összes tárgyért járó medált a négy azonosítási medál helyett; a „Győzelem” alatt bármelyik másik medált az első amulettes medál helyett; az összes alosztályért járó medált az összes kasztért járó helyett. Az elrejtett medálok is megvannak.',
  unlocks: 'Mit oldanak fel a medálok',
  unlockNeeds: '{what}: ehhez kell: {badge}',
  colon: ': ',
  unlockHuntress: 'a {name} kaszt',
  unlockTome:
    'Ha egy kaszt egyszer felszedte a padlóról ezt: {tome} (a tele hátizsák is számít), a későbbi játékaiban eggyel kezd. Ha ezután úgy érsz ehhez a főellenséghez: {boss}, hogy még nem választottál alosztályt, nem hagy hátra második kötetet.',
  run: 'egy játékban',
  across: 'több játékon át',
  groupGrowth: 'Szint, erő, tárgyak',
  groupKills: 'Harc',
  groupBosses: 'Főellenségek',
  groupCollect: 'Gyűjtés és azonosítás',
  groupDeaths: 'Halálok',
  groupVictory: 'Győzelem',
  groupGames: 'Játékok száma',
  level: 'A hős eléri az alábbi szintet.',
  strength:
    'Az alaperő eléri az alábbi értéket, miután megittad ezt: {a} vagy {b}. A legyengítettség ezeknél a medáloknál nem csökkenti az erőt.',
  itemLevel:
    'Legyen olyan tárgyad, amelynek ismered a szintjét, és ez eléri az alábbi szintet. A játék felszedéskor, azonosításkor és fejlesztéskor ellenőrzi.',
  monsters:
    'Ennyi ellenséges szörny hal meg egy játékban. A csapdák vagy más okok miatti halál is számít, amíg élsz.',
  piranhas: 'Ennyit kell megölni egy játékban: {n} × {piranha}.',
  night:
    '{n} éjszakai ölés egymás után. Egy emelet akkor számít éjszakainak, ha a helyi idő szerint {hour} óra előtt léptél be; a mentés újranyitásakor a játék az akkori idő szerint újra eldönti. Ha nem éjszakainak számító emeleten ölsz, a számláló nullázódik.',
  noKill:
    'Attól, hogy először elérsz egy emeletet, addig, hogy először elérsz egy mélyebbet, a kazamatában sehol nem hal meg ellenséges szörny; a medált akkor kapod meg, amikor lépcsőn mész le. Ha leeséssel érkezel, vagy a {shop}. emeletről mész tovább, ott helyben nem jár, de amíg nem érsz el új, mélyebb emeletet, még megkaphatod, ha felmész, és újra lemész a lépcsőn. A főellenséges emeletek nem számítanak. A játék bezárása és újranyitása törli a már kiérdemelt lehetőséget és a folyamatban levő szakaszt is.',
  combo:
    'Érj el {n} ütéses kombót közelharci fegyverrel a {gladiator} alosztállyal. A puszta kéz és a dobófegyver nem számít.',
  grim: 'Találd el a célpontot ezzel: {death}, és öld meg a bűbáj azonnali halálával.',
  rare: 'Öld meg legalább egyszer az alábbi ritka szörnyek mindegyikét, akár különböző játékokban. A szakadékba zuhanó beleszámít a megölt szörnyek számába, de ide nem. Ezek:',
  boss: 'Öld meg ezt a főellenséget: {boss}. Helye: {floor}.',
  bossClasses: 'Öld meg mind a négy kaszttal egyszer ezt a főellenséget: {boss}.',
  bossSubclasses:
    'Öld meg mind a nyolc alosztállyal egyszer ezt a főellenséget: {boss}. Az alosztály nélküli hős nem számít.',
  gold: 'Szedj fel összesen ennyi aranyat egy játékban. Az eladásból szerzett pénz is számít, a költés pedig nem csökkenti az összeget.',
  food: 'Egyél ennyiszer egy játékban. Minden étel számít.',
  cooked: 'Főzz magokból bájitalt alkimista üstben ennyiszer egy játékban.',
  identified:
    'Ismerj meg egy játékban {n} fajtát (összesen {total} van); az utolsó ekkor magától ismertté válik. A kezdettől ismert fajták is számítanak.',
  identifiedRings:
    'Ismerj meg egy játékban bármelyik {n} fajtát (összesen {total} van), bár a leírás az összeset mondja. A kezdettől ismert fajták is számítanak.',
  allItems:
    'Szerezd meg mind a négy fenti azonosítási medált, akár különböző játékokban. Abban a játékban kapod meg, amelyikben az egyiket úgy szerzed meg, hogy a másik három már megvan.',
  bags: 'Szerezd meg mindezeket a táskákat ugyanabban a játékban:',
  soldOn: 'boltban kapható, emelet: {floors}',
  haggler:
    'Szedj fel egy ilyet: {ring}. Nem szerepel a véletlenszerűen leeső gyűrűk között. Egy korábbi hős csontmaradványaiban is lehet.',
  thorns:
    'Szedj fel egy ilyet: {ring}. Nem szerepel a véletlenszerűen leeső gyűrűk között. Egy korábbi hős csontmaradványaiban is lehet.',
  droppedBy: 'Hátrahagyja',
  deathNote:
    'A halál csak akkor számít, ha a játék tényleg véget ér: ha feltámadsz ({ankh}), nem számít, kivéve a varázsjel okozta halált.',
  fire: 'Halj meg ennek a hatásnak a sebzésétől: {what}.',
  poison: 'Halj meg ennek a hatásnak a sebzésétől: {what}.',
  gas: 'Halj meg mérgező gázban. Más gáz nem számít.',
  hunger: 'Halj éhen.',
  glyph: 'Halj meg a saját páncélod varázsjele okozta sebzéstől: {list}.',
  fall: 'Halj meg a szakadékba zuhanás sebzésétől.',
  yasd: 'Halj meg tűztől, méregtől, mérgező gáztól és éhségtől is, akár különböző játékokban.',
  victory: 'Szedd fel ezt: {amulet}. Nem kell élve kijutnod.',
  victoryClasses: 'Szedd fel mind a négy kaszttal ezt: {amulet}.',
  happyEnd: 'Vidd fel ezt: {amulet}, és hagyd el az első emeletet.',
  champion:
    'Győzz legalább egy bekapcsolt kihívással: vagy hagyd el a kazamatát, vagy fejezd be a játékot az amulettnél.',
  games:
    'Fejezz be összesen ennyi játékot: minden halál vagy győzelem számít, amely felkerül a ranglistára. A feladott játékok nem számítanak.',
  hidden: 'Rejtett feljegyzések',
  hiddenText:
    'Néhány feltételt a játék saját medál nélkül jegyez fel: mely kasztok ölték meg az első főellenséget, mely alosztályok a harmadikat, mely kasztok szedték fel A kiválóság kötetét (ez a más oldalakon említett „kiválóságmedál”) vagy az amulettet, mely ritka szörnyeket ölted meg, és mely táskákat szerezted meg ebben a játékban.',
  threshold: 'Szükséges',
  comboTable: 'kombótáblázat',
  unobtainable: 'Megszerezhetetlen medálok',
  unobtainableText:
    'Ez a medál szerepel a játék adataiban, de semmi sem adja (az adományozás, amelyhez tartozott, nincs benne ebben a játékban):',
  challengesIntro:
    'A Kihívások feloldásához ez a medál kell: {badge}. Új játék kezdése előtt választhatod ki őket, akármilyen összeállításban. Az adott játékban már nem változtathatók meg.',
  effectsOnRecords:
    'A pontszám képlete és a ranglista sorrendje nem veszi figyelembe a kihívásokat, de a tiltott tárgyak helyett kapott arany ugyanúgy beleszámít a pontszámba és az aranyért járó medálokba. A medálok a szokásos módon megszerezhetők, kivéve az egyes kihívásoknál felsoroltakat; a győzelem ezt is megadja: {badge}.',
  goldTitle: 'Mit jelent az, hogy „aranyra cserélve”',
  goldRule:
    'Valahányszor egy tiltott tárgy a padlóra kerülne (az emeleten elhelyezett zsákmány, bolti áru, szörny zsákmánya, alkímia eredménye, vagy amit leteszel, illetve eldobsz, és földet ér), az eladási árával egyenlő aranyra változik (az azonosítatlan tárgy az azonosítatlan árán számít). A boltban ez az arany ingyen elvihető. A közvetlenül a hátizsákodba kerülő tárgyak nem változnak.',
  replaced: 'Aranyra cserélve',
  blocks: 'Emiatt nem szerezhetők meg ezek a medálok',
  noFood: 'A kezdéskor kapott étel megmarad.',
  noArmor:
    'A kezdő {cloth} megmarad. A {ghost} páncéljutalma mindig ez: {cloth}, +{level} szinten; tele hátizsáknál a padlóra esik, és arannyá változik. Kasztpáncél továbbra is készíthető, de az eladási ára nulla: amint a padlóra kerül (leteszed, eldobod, vagy tele hátizsáknál leveszed), elvész.',
  noHealing:
    'Az {well} egy másik bájitalt továbbra is gyógyitallá változtathat. A gyógyulás többi módja nem változik. Ez a medál továbbra is megszerezhető, mert ha a többi fajtát már ismered, a gyógyital magától ismertté válik: {badge}.',
  noHerbalism:
    'A magas fű letaposásakor nem lesz sem mag, sem harmatcsepp. A más forrásból származó magok megmaradnak. A {warden} a fűtől továbbra is megkapja a kéregpáncélt.',
  swarm:
    'Amikor egy alvó szörny észreveszi a célpontját (általában téged, esetleg egy tükörképet), az emelet összes többi szörnyét odahívja, ahol a célpont abban a pillanatban van. Nem hallgat a hívásra: {statue}, {yog}, a boltosok és a többi nem ellenséges lény.',
  darkness:
    'Az alábbi emeleteken rövidebb a látótávolság; a többi emelet nem változik, és az sem, hogy a szörnyek meddig látnak. A {torch} fényénél még ekkor is {n} mezőnyire látsz.',
  floorsHead: 'Emeletek',
  normalHead: 'Normál',
  darkHead: 'Sötétségben',
  noScrolls:
    'A {upgrade} továbbra is megtalálható, és az {wipe} nem változik. Az {well} a {upgrade} helyett ezt adja: {enchant}. A kezdettől ismert tekercsek ismertek maradnak.',
  rankings: 'Ranglista és pontszám',
  scoreRule:
    'Pontszám = (a játékban felszedett arany + a hős szintje × az elért legmélyebb emelet × {k}), győzelem esetén az egész × {win}. Az eladásból szerzett pénz felszedettnek számít, és a költés nem csökkenti.',
  rankingKept:
    'A ranglista {n} játékot őriz meg, pontszám szerint rendezve. A legutóbbi mindig megmarad, akkor is, ha kevés a pontja.',
  identifiedWands:
    'Ismerj meg egy játékban {n} fajtát (összesen {total} van); az utolsó ekkor magától ismertté válik. A kezdettől ismert fajták is számítanak. A {wand} mindig ismert, és nem tartozik az összesen {total} fajta közé.',
} satisfies WikiTranslation<typeof en>;
