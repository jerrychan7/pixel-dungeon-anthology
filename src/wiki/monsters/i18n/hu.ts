import type { WikiTranslation } from '../../core/translations';
import type { en } from './en';

export default {
  respawnPointer: 'A megölt szörnyek helyére lassan újak jönnek, éjszaka gyorsabban. Lásd: {page}.',
  introHit:
    'A találati esélyek olyan harcosra vonatkoznak, akin nincs felszerelés, és a szintje megegyezik a megadott emelet számával. Az a szörny, amely még nem vett észre téged, nem tud kitérni.',
  introResist:
    'Ha a szörny ellenáll egy sebzésforrásnak, az véletlenszerű sebzést okoz neki, nullától a teljes sebzésig. Az immunis szörny semmilyen sebzést nem kap abból a forrásból, és a hozzá tartozó hatás sem éri.',
  introLevel:
    'A tapasztalat után álló hősszint a legmagasabb, amelyen még jár érte tapasztalat. Ha a hős szintje ennél több mint {n} szinttel magasabb, a szokásos zsákmányt sem hagyja hátra.',
  monster: 'Szörny',
  variantTag: 'Ritka változat',
  rangedTag: 'Távolról',
  byWeapon: 'Fegyvertől függ',
  notSpawned:
    'Ezek nem tartoznak az emeletek normál szörnyei közé. Mindegyik bejegyzés leírja, hogyan találkozhatsz velük.',
  hitAgainst:
    'A találati esélyek felszerelés nélküli harcosra vonatkoznak, akinek a szintje megegyezik azzal az emelettel, ahol a szörny gyakorivá válik. Az emelet minden bejegyzésben szerepel.',
  meleeDamage: 'Közelharci sebzés',
  attackTime: 'Egy támadás ideje (kör)',
  speed: 'Mozgási sebesség',
  speedValue: 'a hős sebessége ×{n}',
  flying: 'Repül',
  yes: 'Igen',
  resists: 'Ellenáll ezeknek',
  immune: 'Immunis ezekre',
  experienceValue: '{n}, {level}. hősszintig',
  none: 'Nincs',
  byDepth: 'Emeletenként',
  weapon: 'Fegyver',
  accuracy: 'Pontosság',
  anyScroll: 'Véletlenszerű tekercs',
  anyPotion: 'Véletlenszerű bájital',
  anyWeapon: 'Véletlenszerű fegyver',
  gold: '{n} arany',
  variant:
    'Ennek a szörnynek a ritka változata: {base}. Csak azok között a szörnyek között bukkan fel, amelyek azután érkeznek, hogy az emeletre léptél: amikor ez érkezne: {base}, {chance} eséllyel ez a változat jön helyette.',
  hasVariant: 'Ritka változat: {variant}.',
  bleed:
    'Minden találata {chance} eséllyel okozza ezt a hatást: {effect}. Az erőssége megegyezik a találat sebzésével.',
  steal:
    'Amíg nincs nála semmi, a találatával ellop tőled valamit, amit nem viselsz, és elmenekül. Az egész kupacot viszi, vagy egy egész táskát mindennel együtt. Ha megölöd, hátrahagyja a zsákmányt.',
  fleeGold: 'Menekülés közben minden fegyveres találatkor, amely éri, {n} aranyat hagy hátra.',
  blind: 'A sikeres lopás ezt a hatást is okozza rajtad {turns} körig: {effect}.',
  batHeal: 'Annyi életerőt gyógyul, amennyit sebez, de legfeljebb a teljes életerejéig.',
  enraged:
    'Ha az életereje {health} alá csökken, feldühödik, és a sebzése {damage} lesz. A feldühödés egy körébe kerül.',
  poison:
    'Minden találata {chance} eséllyel okozza ezt a hatást {turns} körig: {effect}. Ezután visszavonul, és hálót sző maga mögött, amíg a hatás véget nem ér, vagy sarokba nem szorul.',
  burn: 'Minden találata {chance} eséllyel okozza ezt a hatást legfeljebb {burn} körig: {effect}. Hamarabb is megszűnhet, annál valószínűbben, minél kevesebb az életerőd, a víz pedig eloltja.',
  frost: 'Ha megfagyasztod, {damage} sebzést kap.',
  disarm:
    'Minden találata {chance} eséllyel kiüti a fegyveredet a kezedből a lábad elé a padlóra. Ezek a kezedben maradnak: {knuckles} és az elátkozott fegyverek.',
  paralyse: 'Minden találata {chance} eséllyel okozza ezt a hatást {turns} körig: {effect}.',
  charm:
    'Minden találata {chance} eséllyel okozza ezt a hatást {turns} körig: {effect}. Amíg véget nem ér, ezt a szörnyet nem támadhatod meg közelharcban. A dobófegyverek és a pálcák a szokásos módon működnek.',
  blink:
    'Ha látja, hová tart, és az a hely több mint {n} mezőnyire van, gyaloglás helyett odateleportál. Ez nem telik időbe, ezért azonnal támadhat. Utána {steps} lépést gyalog kell megtennie, mielőtt újra teleportálhat.',
  keepAway: 'Szomszédos mezőre nem tud támadni: távolról lő, és hátrál előled.',
  cripple: 'Minden találata {chance} eséllyel okozza ezt a hatást {turns} körig: {effect}.',
  splash:
    'Ha fegyverrel eltalálod, sav fröccsen vissza rád: a sebzése nulla és a találatod teljes sebzése között lehet.',
  gas: 'Minden fegyveres találatkor, amely éri, bénítógázt ereszt ki.',
  explosion:
    'Halálakor szétrobban, és mindenkinek, aki mellette áll (neked is), {damage} sebzést okoz. A páncél ebből elnyel valamennyit.',
  split:
    'Ha egy fegyveres találat nem öli meg, és nem is hagyja majdnem holtan, kettéválik, ha van mellette szabad mező, és a két rész megosztja a maradék életerőt. Ezek a hatások átöröklődnek: {burning}, {poison}.',
  shamanZap:
    'Távolról villámot szór: {damage} sebzés ({wet}, ha vízben állsz), a páncél nem véd ellene. Egy villám {time} körbe telik, és {hit} eséllyel talál el. Ha melletted áll, nem szór villámot, csak közelharcban támad.',
  warlockZap:
    'Távolról árnynyilat lő: {damage} sebzés, a páncél nem véd ellene. Egy lövés {time} körbe telik, és {hit} eséllyel talál el. Ha melletted áll, csak közelharcban támad.',
  weaken: 'A találó lövedék {chance} eséllyel okozza ezt a hatást {turns} körig: {effect}.',
  gaze: 'Csak a halálpillantásával támad: {damage} sebzés, a páncél nem véd ellene. Egy használat {time} körbe telik, és {hit} eséllyel talál el. A sugár a vonalában mindenkit eltalálhat, más szörnyeket és lényeket is.',
  curse:
    'Valahányszor cselekszik, {n} életerőt gyógyul: támadás vagy egy helyben állás közben minden körben, járás közben viszont csak {turns} körönként. A találatai egy mezővel hátralöknek, ha az a mező szabad. Halálakor a {ghost} tér vissza a helyére.',
  mimicGold: 'Minden találata {chance} eséllyel a padlóra veri az aranyad {share}-át.',
  statueHit:
    'Nem mozdul, amíg sebzést nem kap, amíg ezek valamelyike nem hat rá: {terror}, {amok}, vagy amíg el nem altatja ez: {lullaby}. A sebzése, sebessége és pontossága a kezében tartott fegyvertől függ, amely megbűvölt.',
  whereStatue: 'Itt áll: {room}.',
  wherePiranha: 'Ennek a helyiségnek a vizében él: {room}. Vízen kívül elpusztul.',
  whereWraith:
    'Ha kinyitsz egy sírt, a feletted, alattad és melletted lévő minden szabad mezőn megjelenik egy. Az elátkozott tárgyat rejtő csontmaradványoknál is előjön egy, ott, ahol a maradványok vannak.',
  whereMimic:
    'Egyes ládák valójában utánzók: közönséges ládák a kazamata {from}. emeletétől lefelé, egyes ládák itt: {treasury} (akár a kazamata {first}. emeletén is), és egy itt: {ratKing}, a kazamata {king}. emeletén. Azt hagyja hátra, ami a ládában volt.',
  whereFetid:
    'Miután elvállaltad a {ghost} küldetését, amelyben ezt kéri: {skull}, akkor jelenik meg, amikor azon az emeleten legközelebb megölöd ezek egyikét: {rat}, {gnoll}, {crab}.',
  whereCurse: 'A {ghost} helyére lép, amikor vállalod, hogy segítesz megtörni az átkát.',
  ifLevel: '{level}. hősszintig',
  ifSkeletonWeapon: '{level}. hősszintig',
  ifStatueWeapon: 'a kezében tartott fegyver',
  ifRose:
    'csak a {ghost} küldetése alatt, amelyben ezt kéri: {rose}; az esély az első ölésre vonatkozik, utána nő, amíg biztos nem lesz',
  ifImp: 'csak amíg a {imp} küldetését végzed erre a szörnyfajtára',
  onHit: 'találatkor',
  source: {
    Electricity: 'villám (forrásai: {wand}, {shock}, {potential}, {trap})',
    ToxicGas: 'mérgező gáz',
    Sleep: 'varázsálom',
  },
  aboutFigures: 'A számokról',
  introDuration: 'Az időtartamok {ring} nélkül értendők. Ez a gyűrű némelyiket lerövidíti.',
  statueDrop: 'Hátrahagyja a kezében tartott fegyvert (az esélyek a fenti táblázatban).',
  ifSkull:
    'csak a {ghost} küldetése alatt, amelyben ezt kéri: {skull}; a szörny máskor nem is jelenik meg',
  statueTable:
    'A táblázat fejlesztés nélküli fegyvereket mutat. A szobor {chance} eséllyel fejlesztett fegyvert tart, és akkor többet sebez. A számítás szerint eddig {count} darab jelent meg ebből: {potion}.',
  betweenRows: 'Csak néhány emelet szerepel, a többi közel áll a szomszédos sorokhoz. ',
  healthStep: 'Az életerő emeletenként {n} ponttal nő.',
  pieces: '{n} darab',
  enchantEffect: '{name} hatása',
  hitRow: 'Találati esély',
  hitValue: '{depth}. emelet: téged {hitsYou} eséllyel talál el, te {youHit} eséllyel találod el',
  floors: 'Emeletek',
  sameAsBase: 'Ami itt nem szerepel, az ugyanaz, mint ennél a szörnynél: {base}.',
  sameDrops: 'Ugyanazt hagyja hátra, mint ez a szörny: {base}.',
  skeletonWeapon:
    'Több sorsolás közül a legkevésbé fejlesztett fegyver marad meg, és gyakoribb az, amelynek az erőigénye közel van az erődhöz. A számítás szerint eddig {count} darab jelent meg ebből: {potion}.',
  splitChance:
    'Ennyi eséllyel hagy hátra a légyraj ezt: {potion}, ha ennyiszer vált szét: {times}. Az esélyek sorban: {list}.',
} satisfies WikiTranslation<typeof en>;
