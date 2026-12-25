import type { WikiTranslation } from '../../../core/translations';
import type { en } from './en';

export default {
  anthology: {
    full: 'Pixel Dungeon Anthology: webes kiadás',
    short: 'Pixel Dungeon Anthology',
  },
  image: {
    alt: 'Hősök, szörnyek és tárgyak a Pixel Dungeonből',
  },
  directory: {
    title: 'Wikik',
    description:
      'Wikik a Pixel Dungeon Anthology játékaihoz: mindegyik egy játék tárgyait, szörnyeit, emeleteit és szabályait írja le.',
  },
  home: {
    title: 'Pixel Dungeon Wiki: tárgyak, szörnyek és szabályok, {version}',
    description:
      'Útmutató az eredeti Pixel Dungeon {version} verziójához: tárgyak, szörnyek, emeletek, hatások és taktika, a számok a játék kódjából valók.',
  },
  'interface/screen': {
    title: 'A kazamata képernyője: minden ikon és gomb',
    description:
      'Mit jelent a Pixel Dungeon képernyőjén minden sáv, ikon, térképjel és lebegő szám, és mit tesz a koppintás, feliratozott képpel.',
  },
  'interface/controls': {
    title: 'Irányítás: érintés, egér és billentyűzet',
    description:
      'A Pixel Dungeon a böngészőben érintéssel, egérrel és billentyűzettel: koppintás, pihenés, dobás, lövés pálcával, görgetés és nagyítás.',
  },
  'interface/windows': {
    title: 'Ablakok és menük: a hátizsák és a többi',
    description:
      'A Pixel Dungeon hátizsákjának számai és színei, valamint a tárgy, a hős, a Katalógus, a napló és a beállítások ablakának tartalma.',
  },
  heroes: {
    title: 'Hősök: kasztok, alosztályok, képességek',
    description:
      'A harcos, a mágus, a zsivány és a vadásznő kezdő felszerelése, kasztvonásai és páncélképessége, két-két alosztálya és A kiválóság kötete.',
  },
  weapons: {
    title: 'Fegyverek: sebzés, erőigény és pontosság',
    description:
      'A Pixel Dungeon összes fegyvere ({n} darab): sebzés, erőigény, sebesség és pontosság, a közelharci és a dobófegyverek külön táblázatban, lelőhellyel.',
  },
  armor: {
    title: 'Páncélok: elnyelt sebzés, erőigény, fejlesztés',
    description:
      'Mennyi sebzést nyel el a Pixel Dungeon minden páncélja ({n} darab), mekkora az erőigénye, mit változtat a fejlesztés, és hol található.',
  },
  potions: {
    title: 'Bájitalok: hatás, ár és gyakoriság',
    description:
      'Mit tesz a Pixel Dungeon minden bájitala ({n} darab) megiva vagy eldobva, mennyit ér, mennyire gyakori, és melyik emeleteken található.',
  },
  scrolls: {
    title: 'Tekercsek: hatás, ár és gyakoriság',
    description:
      'Mit tesz a Pixel Dungeon minden tekercse ({n} darab), mennyit ér, mennyire gyakori, és hány fejlesztéstekercs jut egy-egy régióra.',
  },
  wands: {
    title: 'Pálcák: sebzés és hatás minden szinten',
    description:
      'A Pixel Dungeon összes pálcája ({n} darab): sebzés, időtartam és visszatöltődés minden szinten, a lövedék útja és a lelőhelyek.',
  },
  rings: {
    title: 'Gyűrűk: bónusz minden fejlesztési szinten',
    description:
      'Milyen bónuszt ad a Pixel Dungeon minden gyűrűje ({n} darab) az egyes szinteken, összeadódik-e két egyforma, és hol találhatók.',
  },
  food: {
    title: 'Ételek és magok: éhség, gyógyulás, növény',
    description:
      'Mennyire laktatnak a Pixel Dungeon ételei és mi a mellékhatásuk, mit tesznek a magokból ({n} féle) kinövő növények, és hol találhatók.',
  },
  'other-items': {
    title: 'Egyéb tárgyak: kulcs, táska, küldetéstárgy',
    description:
      'Mire jók a Pixel Dungeonben a kulcsok, táskák, küldetéstárgyak, bombák, harmatcseppek és fáklyák, mi marad meg ankh után, mi nem adható el, mi honnan van.',
  },
  monsters: {
    title: 'Szörnyek: élet, sebzés, találati esély, zsákmány',
    description:
      'A Pixel Dungeon összes normál szörnye ({n} féle): életerő, sebzés, találati esély, páncél, emeletek, zsákmány, ellenállás és különleges támadás.',
  },
  bosses: {
    title: 'Főellenségek: számok, támadások, zsákmány',
    description:
      'Az eredeti Pixel Dungeon minden főellenségének életereje, sebzése, támadásai, immunitása és zsákmánya. Spoileres; megjelenítés előtt rákérdez.',
  },
  characters: {
    title: 'Szereplők: küldetések, jutalmak, boltosok',
    description:
      'Hol bukkan fel a Pixel Dungeon négy küldetésadója, mit kér és mit ad, továbbá a boltosok, a patkánykirály, a méhek és a tükörképek.',
  },
  effects: {
    title: 'Hatások: mi okozza és meddig tart',
    description:
      'Mit tesz a mérgezés, az égés, a bénulás, a láthatatlanság és a Pixel Dungeon többi hatása, mi okozza, meddig tart, és mi szünteti meg.',
  },
  enchantments: {
    title: 'Bűbájok és varázsjelek: esély és hatás',
    description:
      'Mit tesz a Pixel Dungeon minden fegyverbűbája és varázsjele a páncélon, szintenként mekkora eséllyel működik, és mennyire gyakori.',
  },
  floors: {
    title: 'Emeletek: szörnyek, csapdák és tárgyak',
    description:
      'A Pixel Dungeon minden emeletének szörnyei, csapdái, bolti árui és tárgyai, az új szörnyek érkezésének üteme és az éjszakai változások.',
  },
  rooms: {
    title: 'Szobák: mit rejt a különleges szoba',
    description:
      'A Pixel Dungeonben melyik emeleteken fordul elő bolt, könyvtár, kincstár, kripta, varázskút és más különleges szoba, és mi van benne.',
  },
  badges: {
    title: 'Medálok: így szerezhető meg mindegyik',
    description:
      'Az eredeti Pixel Dungeon minden medáljának megszerzése csoportonként, és mit nyit meg egy-egy medál. Spoileres; megjelenítés előtt rákérdez.',
  },
  challenges: {
    title: 'Kihívások és pontszám: minden szabály',
    description:
      'Mit változtat a Pixel Dungeon minden kihívása, melyik medálokat zárja ki, és hogyan számít a pontszám. Spoileres; megjelenítés előtt rákérdez.',
  },
  'mechanics/combat': {
    title: 'Találat és sebzés: találati esély és páncél',
    description:
      'Hogyan dől el a Pixel Dungeonben a találat, hogyan számít a sebzés és a páncél, mit változtat a meglepetésszerű támadás és a hiányzó erő.',
  },
  'mechanics/hunger': {
    title: 'Éhség: mikor leszel éhes és mikor éhezel',
    description:
      'Milyen gyorsan nő az éhség a Pixel Dungeonben, mikor leszel éhes és mikor fogy az életerőd, meddig elég egy étel, és mi más a zsiványnál.',
  },
  'mechanics/levelling': {
    title: 'Szintlépés: tapasztalat, fejlesztés, tartósság',
    description:
      'A Pixel Dungeon minden hősszintjéhez szükséges tapasztalat és amit a szint ad, valamint a tárgyak fejlesztése, a tartósság és az átkok.',
  },
  'mechanics/identification': {
    title: 'Azonosítás: italok, tekercsek, felszerelés',
    description:
      'Hogyan azonosíthatók a Pixel Dungeonben a bájitalok, tekercsek, pálcák, gyűrűk, fegyverek és páncélok, mit találhatsz, és mi veszi le az átkot.',
  },
  'tactics/start': {
    title: 'Taktika: az első emeletek és a túlélés',
    description:
      'A Pixel Dungeon első emeleteinek túlélése: meglepetésszerű támadás, keresés, pihenés, ismeretlen bájitalok próbája, minden tanács a szabályával.',
  },
  'tactics/regions': {
    title: 'Taktika: az öt régió veszélyei és küldetései',
    description:
      'A Pixel Dungeon öt régiójának veszélyei, küldetései és a felkészülés, minden tanács a szabályával. Spoileres; megjelenítés előtt rákérdez.',
  },
  'tactics/bosses': {
    title: 'Taktika: főellenségek és a harc ellenük',
    description:
      'Hogyan viselkednek a Pixel Dungeon főellenségei, hogyan küzdj ellenük, és mely hatások fognak rajtuk. Spoileres; megjelenítés előtt rákérdez.',
  },
  'tactics/classes': {
    title: 'Taktika: kasztok és a játékstílusuk',
    description:
      'Így játssz a harcossal, a mágussal, a zsivánnyal és a vadásznővel a Pixel Dungeonben: erősségek, kezdés, alosztályok, a tanácsok szabályaival.',
  },
  example: {
    title: 'Példa: az oldalak építőelemei',
    description:
      'Csak a helyi előnézetben létező oldal, amely megmutatja, milyen részekből építhető fel a wiki egy-egy oldala.',
  },
} satisfies WikiTranslation<typeof en>;
