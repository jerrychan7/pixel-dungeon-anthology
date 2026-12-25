import type { WikiTranslation } from '../../core/translations';
import type { en } from './en';

export default {
  about: {
    Amok: 'A szörny a többi szörnyet támadja, amelyet lát; ha egyet sem lát, akkor továbbra is téged.',
    Barkskin: 'Ráadás páncél, amely idővel elkopik.',
    Bleeding: 'Minden körben életerőt veszítesz, egyre kevesebbet.',
    Blindness: 'Csak a szomszédos mezőket látod, és nem tudsz tekercset olvasni.',
    Burning: 'Tűzsebzést szenvedsz.',
    Charm:
      'Azt, aki elbájolt, közelharcban nem tudod megütni; a dobófegyverek és a pálcák a szokásos módon működnek.',
    Combo: 'A gladiátor gyors egymásutánban bevitt találatai többletsebzést okoznak.',
    Cripple: 'Lassabban mozogsz.',
    Disguise: 'Más kasztnak látszol. Csak a külső változik.',
    Frost: 'Teljesen megfagytál: nem tudsz cselekedni.',
    Hunger: 'Enned kell.',
    Invisibility: 'A szörnyek nem látnak.',
    Levitation: 'Csapdák, szakadékok és víz fölött lebegsz.',
    Light: 'A sötét helyeken messzebbre látsz.',
    MindVision: 'Az emelet minden szörnyét érzékeled.',
    Ooze: 'A maró váladék addig mar, amíg le nem mosod.',
    Paralysis: 'Nem tudsz cselekedni.',
    Poison: 'Minden körben életerőt veszítesz; minél több idő van hátra, annál többet.',
    Rage: 'A szörny a zaj felé rohan, és olyan mezőkön is átmegy, amelyeket máskor elkerül, például csapdákon.',
    Roots: 'Nem tudsz mozogni, de támadni igen.',
    Shadows: 'A szörnyek nem látnak, te pedig csak a közvetlenül melletted lévő mezőket látod.',
    Terror: 'A szörny menekül attól, aki megijesztette.',
    Vertigo:
      'Minden lépésed véletlenszerű irányba visz; ha arra nem lehet menni, egy helyben maradsz.',
    Slow: 'Minden cselekvésed tovább tart.',
    Health: 'Amíg egy helyben maradsz, a növények lassan gyógyítanak.',
    HerbalArmor: 'Amíg egy helyben maradsz, a körülötted lévő gyökerek elnyelik a sebzést.',
    Marked: 'Megjelölve az áldozati tűz számára.',
    DeferedDamage: 'Egy varázsjel által visszatartott sebzés, amelyet apránként szenvedsz el.',
  },
  does: {
    barkskin:
      'Az erőssége körönként eggyel csökken. Például {level} erősségnél legfeljebb {armor} ponttal növeli az elnyelt sebzést, és {turns} körig tart.',
    barkskinFrom:
      'A vadőr, ha magas fűbe vagy növényre lép, a maximális életereje harmadának megfelelő erősséget kap (lefelé kerekítve); ennek megevése ({carpaccio}) néha a negyedének megfelelő erősséget ad (lefelé kerekítve). Ha újra megkapod, az erősség csak akkor emelkedik az új értékre, ha az nagyobb; nem adódik össze.',
    bleeding:
      'Minden körben az erőssége a jelenlegi érték fele és a jelenleginél valamivel kisebb érték közötti véletlen számra csökken, és ennyi életerőt veszítesz.',
    burning:
      'Elpusztíthat egy hátizsákban lévő tekercset, megsütheti az ismeretlen húst, és felgyújtja a gyúlékony talajt. Minél több életerőt veszítettél, annál valószínűbb, hogy idő előtt kialszik; teljes életerőnél soha nem alszik ki korábban.',
    charm:
      'Az elbájolt szörny általában nem tudja megtámadni azt, aki elbájolta, de néhány mégis. Ezek itt vannak felsorolva: {glyph}.',
    combo:
      'A kombó megszakad, ha a következő találat túl későn jön. A táblázat ezen az oldalon van: {page}',
    cripple: 'A támadásra nincs hatással.',
    disguise:
      'Ha újra iszol az {well} vizéből, {again} kör adódik hozzá, és másik jelmezt kapsz, de sosem a saját kasztodét.',
    fury: 'Csak a vérengző kapja meg, ha az életereje {health} vagy kevesebb.',
    gases:
      'A mérgező gáz nem sebez, és ezeket a hatásokat sem kapod meg: {list}. Amelyik már rajtad van, az megmarad.',
    hunger:
      'Az éhséget a játék az elején, majd az alábbi időközönként ellenőrzi. Éhezés közben az életerő nem regenerálódik, és minden ellenőrzéskor {chance} eséllyel {damage} sebzést szenvedsz. Amíg rajtad van ez a hatás: {shadows}, az ellenőrzések között több idő telik el.',
    paralysis:
      'Amíg bénult vagy megfagytál, a kitérésed a normál érték {evasion}-a; a bénult szörny egyáltalán nem tud kitérni. A sebzés megszüntetheti a bénulást: minél nagyobb az életerődhöz képest, annál valószínűbb.',
    shadows:
      'Akkor kapod meg, ha a {garden} fényében állsz, és nincs ellenség a látótérben. Ha elmész onnan, {turns} kör múlva megszűnik. Rejtőzés közben az éhség lassabban nő (lassulás: ×{slower}).',
    slowness:
      'Minél több kör van hátra, annál lassabb vagy; ahogy fogy az idő, a sebesség visszatér a normálishoz.',
    sniper:
      'A megjelölt ellenségre dobott következő fegyver a szokásos idő {time}-át veszi igénybe.',
    terror: 'A sebzés megszünteti, kivéve, ha még {turns} vagy több kör van hátra.',
    weakness: 'Amikor elkezdődik, minden pálca kiürül.',
    marked:
      'Ha megjelölve halsz meg, az az emeleten lévő áldozati tűznél áldozatnak számít. Egy szörny csak akkor számít, ha még adna tapasztalatot. A megjelölt hős átadja a jelölést annak, akit közelharci támadással vagy dobófegyverrel eltalál, pálcával lőve viszont nem.',
    herbalArmor:
      'A növénytől kapott védelem a maximális életerőd {share}-ának megfelelő sebzést tud elnyelni. Szörnyeken nincs hatása.',
    deferred:
      'Addig tart, amíg az összes elhalasztott sebzést el nem szenvedted. Az újabb elhalasztott sebzés hozzáadódik.',
    amok: 'Ahhoz a szörnyhöz hasonlóan, amelyiken ez a hatás van: {rage}, olyan mezőkön is átmegy, amelyeket máskor elkerül, például csapdákon.',
    blindness: 'Az elvakított szörny is csak a szomszédos mezőket látja.',
    frost: 'A hátizsákodban lévő ismeretlen húsból fagyott carpaccio lehet.',
    levitation:
      'Amikor megszűnik, leérkezel, és működésbe lép, ami alattad van: a csapda elsül, szakadék fölött pedig lezuhansz.',
  },
  value: {
    upTo: 'legfeljebb {turns}',
    ofNormal: 'a normál érték {speed}-a',
    atLeast: 'legalább {distance} mező',
    ofMaximum: 'a maximális életerő {share}-a',
  },
  ends: {
    reload: 'Elvész, amikor betöltesz egy mentést.',
    burningWater: 'Ha vízbe lépsz, kivéve, ha lebegsz.',
    burningFrost: 'Ha megfagysz.',
    anyDamage: 'Bármilyen sebzés.',
    fury: 'Ha az életerő a küszöb fölé emelkedik.',
    invisibility:
      'Ha ellenség van a látótérben: közelharci támadás, pálca használata, tekercs olvasása vagy a harcos páncéljának ugrása. A dobás nem szünteti meg.',
    ooze: 'Ha vízbe lépsz.',
    roots: 'Lebegés. Ami már lebeg, azt nem lehet meggyökereztetni.',
    shadows: 'Ha ellenség kerül a látótérbe.',
    sniper: 'Bármelyik ellenségre dobott fegyver elhasználja.',
    herbalHealing: 'Ha elmozdulsz, vagy az életerőd teljes lesz.',
    herbalArmor: 'Ha elmozdulsz, vagy elfogy, amit el tud nyelni.',
  },
  ring: 'Lerövidít néhány negatív hatást (a ◆ jelű forrásoktól), és a tűz, a méreg, a mérgező gáz, a villám és néhány szörny mágiájának sebzését véletlenszerű, kisebb értékre csökkentheti.',
  ringCursed: 'A negatív szintű gyűrű semmit sem rövidít le.',
  stack: {
    adds: 'az idő összeadódik',
    replaces: 'az új érték felváltja a régit',
    larger: 'a nagyobb érték marad meg',
  },
  from: {
    always: 'A hősön mindig rajta van',
    berserker: 'A vérengző életereje {percent}% vagy kevesebb lesz',
    gladiator: 'A gladiátor közelharci találatai',
    sniper: 'Dobófegyveres találat orvlövészként vagy harci mágusként',
    markedHero: 'Egy megjelölt hős találata',
    warlock: 'A boszorkánymester tapasztalatot szerez',
  },
  condition: {
    heroOnly: 'csak a hősre',
    sniperTime: 'időtartam: {factor} × a fegyver szokásos támadási ideje',
  },
  strength: 'erősség',
  damageOf: '{damage} sebzés {health} életerőnél',
  hero: {
    rogue: 'Zsivány',
    others: 'Többi kaszt',
  },
  head: {
    ringDuration: 'Hatás időtartama',
    ringResist: 'Sebzés elleni ellenállás esélye',
    ends: 'Idő előtt megszűnik',
    immune: 'Immunis',
    level: 'Kezdő erősség',
    total: 'Összes sebzés',
    average: 'Átlag',
    healthLeft: 'Megmaradt életerő',
    goesOut: 'Kialvás esélye körönként',
    hero: 'Hős',
    hungry: 'Megéhezés ennyi idő után',
    starving: 'Éhezés ennyi idő után',
    damageTaken: 'Elszenvedett sebzés',
    breaks: 'Megszűnés esélye',
    left: 'Hátralévő kör',
    now: 'Sebzés ebben a körben',
    actionTime: 'Egy cselekvés ideje',
    every: 'Ellenőrzés gyakorisága',
    food: 'Étel',
    restores: 'Éhség késleltetése',
  },
  rules: {
    title: 'Ismétlődő hatás és az {ring}',
    repeat: 'Ha a forrás mást nem mond, egy már meglévő hatás újbóli megkapása így működik:',
  },
  food: {
    all: 'teljesen',
  },
  hunger: {
    more: 'Bővebben ezen az oldalon: {page}',
  },
  fact: {
    damagePerTurn: 'Sebzés körönként',
    damageDealt: 'Okozott sebzés',
    speed: 'Mozgási sebesség',
    view: 'Látótávolság',
    strength: 'Erő',
    restores: 'Visszanyert életerő alkalmanként',
    restoresEvery: 'Gyógyítás gyakorisága',
  },
} satisfies WikiTranslation<typeof en>;
