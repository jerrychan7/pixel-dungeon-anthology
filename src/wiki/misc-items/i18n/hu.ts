import type { WikiTranslation } from '../../core/translations';
import type { en } from './en';

export default {
  hunger:
    'Az éhség a játék elején, majd {interval} körönként ({rogue}: {rogueInterval} körönként) {step} ponttal nő. {hungry} pontnál megéhezel, {starving} pontnál pedig már éhezel. Éhezés közben minden ilyen alkalommal {chance} eséllyel {damage} életerőt veszítesz.',
  eating: 'Bármilyen étel megevése {eat} körbe telik.',
  seeds: {
    title: 'Magok és növényeik',
    use: 'Dobd el a magot, vagy ültesd el oda, ahol állsz (ez {turns} körbe telik), és kinő belőle a növény. Az új növény nem lép rögtön működésbe, akkor sem, ha lény van rajta, vagy te magad: utána valaminek rá kell lépnie vagy rá kell esnie arra a mezőre. Egyszer működik, amikor egy földön járó lény vagy egy tárgy hozzáér, majd elhervad. A lebegő és repülő lények átmennek felette.',
    alchemy:
      'Tegyél legalább három magot ebbe: {pot}, és bájitalt kapsz. A véletlenszerű bájital esélye egy a betett magok számából (három magnál {random}); különben a fajtát a játék a betett magfajták arányában sorsolja.',
    grass:
      '{grass} letaposásakor {chance} eséllyel hull ki egy véletlenszerű mag, ha nem viseled ezt: {ring}. A fejlesztett gyűrű növeli ezt az esélyt; megromlott gyűrűvel sem mag, sem harmat nem hull. A „{noHerbalism}” kihívásban semmi sem hull.',
    warden:
      'Ha a {warden} növényre lép, ezt a hatást kapja: {barkskin}, amelynek erőssége a maximális életerő harmada (lefelé kerekítve), az elhervadó növény pedig hátrahagyhat egy magot ({seed}) vagy egy harmatcseppet ({dew}). {grass} letaposásakor is ezt kapja, ugyanilyen erősséggel: {barkskin}.',
    common:
      'Egy mag eladási ára {price} arany. A véletlenszerű mag {chance} eséllyel lesz egy-egy fajta (ez sosem lehet: {rotberry}), és egy normál emeleten egy adott fajtát körülbelül {found} eséllyel találsz meg.',
    shop: 'Ha a {shopkeeper} belekerül egy növény tüzébe, hidegébe vagy gázába, elmegy, és az áru eltűnik.',
  },
  restores: 'Éhségcsökkentés',
  points: '{points} pont',
  warriorMage:
    'Az itt felsorolt ételek bármelyikét megéve a {warrior} {heal} életerőt is visszanyer, a {mage} pálcái pedig egy-egy töltetet kapnak.',
  perFloor:
    'Minden normál emeleten egy étel van elhelyezve, és {chance} az esélye, hogy ez ilyen fajta. A fenti megtalálási esély sok legenerált játékból van kiszámolva, ezért kissé eltérhet. A „{noFood}” kihívásban az étel arannyá változik.',
  alchemy: 'Ha három ilyen magot teszel ebbe: {pot}, {chance} eséllyel ezt kapod: {potion}.',
  alchemyRotberry:
    'Ha egy ilyen magot két másik maggal teszel ebbe: {pot}, {chance} eséllyel ezt kapod: {potion}. Ez küldetéstárgy: ha italt főzöl belőle, a küldetést nem lehet teljesíteni.',
  startsWith: 'Minden hős eggyel kezd.',
  unsellable: 'Nem adható el: {list}.',
  kept: 'Ha ezzel támadsz fel: {ankh}, ezek megmaradnak: {list}.',
  poisonByDepth: 'A méreg sebzése emelet szerint:',
  poisonByHealth: 'A méreg sebzése a maximális életerőd szerint:',
  head: {
    effect: 'Mi történik',
    maxHealth: 'Maximális életerő',
    pile: 'Arany egy kupacban',
    healed: 'Visszanyert életerő',
    drops: 'Harmatcsepp a fiolában',
    healedShare: 'Gyógyulás (a maximális életerő százalékában)',
    class: 'Kaszt',
    ways: 'Ezek egyike választható',
  },
  effect: {
    turns: '{buff} {turns}',
    nothing: 'Semmi más',
    upTo: '{buff}, legfeljebb {turns}ig',
    heal: 'Visszaadja a maximális életerő {percent}-át',
    cure: 'Megszünteti ezeket: {list}',
    barkskin: '{buff} (erőssége a maximális életerő {percent}-a, körönként gyengül)',
  },
  rules: 'Általános szabályok',
  found: {
    normal: 'normál emeletek',
    depth: '{list}. emelet',
    depths: '{list}. emelet',
    others: 'a többi emelet',
    about: '{where}: körülbelül {chance}',
    sure: '{where}: mindig',
  },
  bagSlot: 'Maga a táska is elfoglal egy helyet a hátizsákodban.',
  slots: 'Férőhely',
  holds: 'Ezek férnek bele: {list}.',
  byHealthPoison: 'több maximális életerővel tovább tart',
  byHealthBarkskin: 'erőssége a maximális életerőtől függ',
  byDepth: 'mélyebb emeleteken tovább tart',
  bombSurvivor: 'ha túléli a robbanást',
  tomeFury: 'ha súlyosan sérülten a vérengzőt választod',
  untilMoved: 'amíg egy helyben állsz',
  wardenAnyPlant: 'bármely növényre lépő vadőr',
  ChargrilledMeat: {
    '1': 'Megégett húsból lesz ({meat}): a tűzben heverő hús mindig megsül. Amíg ezt a hatást viseled: {burning}, a játék minden körben véletlenszerűen kiválaszt egy tárgyat a hátizsákodból (táskában lévőt nem), és a hús csak akkor sül meg, ha rá esik a választás.',
  },
  OverpricedRation: {
    '1': 'A „{noFood}” kihívásban a bolt aranyat kínál helyette.',
  },
  FrozenCarpaccio: {
    '1': 'Megfagyott húsból lesz ({meat}): a fagyban heverő hús mindig megfagy. Amikor ezt a hatást kapod: {frost}, a játék véletlenszerűen kiválaszt egy tárgyat a hátizsákodból (táskában lévőt nem), és a hús csak akkor fagy meg, ha rá esik a választás.',
  },
  MysteryMeat: {
    '1': 'Nyersen megenni ártalmas lehet. Ha megégeted, ez lesz belőle: {grilled}, ha megfagyasztod, ez: {carpaccio}; egyik sem ártalmas.',
  },
  Firebloom: {
    Seed: {
      '1': 'Lángra lobbantja a mezőjét, és az ott álló lény legfeljebb {burnTurns} körig ezt a hatást viseli: {burning}. A tűz átterjed az éghető dolgokra.',
    },
  },
  Icecap: {
    Seed: {
      '1': 'Lefagyasztja a saját mezőjét és a körülötte lévő, a látást nem akadályozó mezőket (legfeljebb {cells} mezőt): az ott lévő lények {frostTurns} körig ezt a hatást viselik: {frost}, de a sebzés hamarabb megszünteti. A tüzet is eloltja, és a földön heverő húsból ({meat}) ez lesz: {carpaccio}.',
    },
  },
  Sorrowmoss: {
    Seed: {
      '1': 'A rálépő lény ezt a hatást kapja: {poisoned}. Egy tárgytól csak elhervad.',
    },
  },
  Dreamweed: {
    Seed: {
      '1': 'Ha egy lény rálép, terjedő felhőt bocsát ki; aki benne van, {vertigoTurns} körig ezt a hatást kapja: {vertigo}. Tárgy nem hozza működésbe a felhőt.',
    },
  },
  Sungrass: {
    Seed: {
      '1': 'A rálépő lény ezt a hatást kapja: {herbal}. {every} körönként visszanyeri a maximális életereje {healPercent}-át, amíg el nem mozdul, vagy teljesen fel nem gyógyul.',
    },
  },
  Earthroot: {
    Seed: {
      '1': 'A rálépő lény ezt a hatást kapja: {herbalArmor}, amely addig tart, amíg nem mozdul. A hősnél a támadások sebzését nyeli el, összesen legfeljebb a maximális életerő {blockPercent}-át; a méreg és a tűz ellen nem véd, a szörnyeknek pedig semmit sem ad.',
    },
  },
  Fadeleaf: {
    Seed: {
      '1': 'A rálépő lényt az emelet egy véletlenszerű helyére teleportálja. Szörnyekre is hat.',
      '2': 'Ezeken a helyeken semmi sem teleportálódik: {floor5}, {floor10}, {floor15}, {floor20}, {floor21}, {floor25} és az utolsó emelet.',
    },
  },
  Rotberry: {
    Seed: {
      '1': 'Küldetéstárgy, az {wandmaker} kéri: vidd vissza neki a magot, és pálcát kapsz érte. Ha felszeded, az emelet összes szörnye elindul feléd.',
      '2': 'A kinőtt növény mérgező gázt bocsát ki, újra elejti a magját, és a hozzáérő lény {rootsTurns} körig ezt a hatást kapja: {roots}.',
    },
  },
  IronKey: {
    '1': 'Egy bezárt ajtót nyit azon az emeleten, ahol megtaláltad. Ugyanazon az emeleten hever, mint ezeknek a szobáknak az ajtaja: {vault}, {library}, {laboratory}, {crypt}, {treasury}, {statue}, {armory}. Ha ebben a szobában vagy: {pit}, a kulcs a csontmaradványok között van, és ezzel jutsz ki.',
    '2': 'A főellenség arénájának ajtaja is be van zárva itt: {floor10}. A kulcsa egy ládában van az aréna előtti szobában.',
  },
  GoldenKey: {
    '1': 'Egy lezárt ládát vagy egy kristályládát nyit ugyanazon az emeleten. Csak akkor van ott, ha ebben a szobában: {vault}, lezárt láda vagy kristályládák vannak; van olyan kincseskamra, ahol a tárgy csak egy lábazaton hever. Két kristályládához is csak egy kulcs van, így a kettő közül csak az egyiket kapod meg.',
  },
  SkeletonKey: {
    '1': 'Egy főellenség hagyja hátra, és a főellenséges emelet lezárt lejáratát nyitja.',
  },
  Keyring: {
    '1': 'A kulcsok maguktól belekerülnek.',
    '2': 'Amikor az {ankh} feltámaszt, a kulcskarika és a rajta lévő összes kulcs elvész.',
  },
  ScrollHolder: {
    '1': 'A benne lévő tekercsek nem éghetnek el, amikor lángra kapsz.',
    '2': 'A „{noScrolls}” kihívásban a bolt aranyat kínál helyette.',
  },
  SeedPouch: {
    '1': 'Megvételekor a nálad lévő magok átkerülnek bele, az újak pedig maguktól oda mennek.',
    '2': 'A „{noHerbalism}” kihívásban a bolt aranyat kínál helyette.',
  },
  WandHolster: {
    '1': 'A benne lévő pálcák tovább töltődnek.',
  },
  CorpseDust: {
    '1': 'Az {wandmaker} kéri, és két pálca egyikét adja érte. Az emeleten a csontmaradványok között hever.',
    '2': 'Átkozott: ha kinyitod az őt rejtő csontmaradványokat, megjelenik ez a szörny: {wraith}. Ha nincs neki hely, a pillanatnyi életerőd {curseDamage}-át veszíted el.',
  },
  PhantomFish: {
    '1': 'Az {wandmaker} kéri, és két pálca egyikét adja érte. Az emeleten a vízben rejtőzik.',
    '2': 'Meg is eheted: {invisibilityTurns} körig ezt a hatást kapod: {invisibility}, de a hal akkor elvész.',
  },
  DriedRose: {
    '1': 'A {ghost} kéri tőled, és egy fegyvert vagy páncélt ad érte. Miután elvállaltad a küldetést, az adott emeleten ezek egyike hagyja hátra: {rat}, {gnoll}, {crab}. Legfeljebb {maxKills} szörnyet kell megölnöd érte.',
  },
  RatSkull: {
    '1': 'A {ghost} kéri tőled, és egy fegyvert vagy páncélt ad érte. Miután elvállaltad a küldetést, ha az adott emeleten megölöd ezek egyikét: {rat}, {gnoll}, {crab}, előjön ez a szörny: {fetidRat}, és az hagyja hátra.',
  },
  Pickaxe: {
    '1': 'A {blacksmith} kölcsönadja a küldetéséhez, majd visszaveszi. A barlangok falának ereiből sötét aranyat bányászhatsz vele; a bányászat (az arany felszedésével együtt) {mineTurns} körbe telik, és {mineHunger} ponttal növeli az éhséget.',
    '2': 'Fegyverként kézben tartva {damage} sebzést okoz, és az erőigénye {strength}. A küldetés másik változata azt kéri, hogy vérezd be: ehhez öld meg vele ezt a szörnyet: {bat}.',
  },
  DarkGold: {
    '1': 'Amikor a {blacksmith} sötét aranyat kér, vigyél neki {wanted} darabot, és ezt is: {pickaxe}. Az összes aranyat elveszi, a fölöslegeset is. Cserébe egyszer átkovácsol: két azonos fajtájú tárgyat választasz, a magasabb szintűt fejleszti, a másik elvész. Mindkettőnek azonosítottnak kell lennie, és egyik sem lehet átkozott vagy megromlott.',
  },
  DwarfToken: {
    '1': 'Miután elvállaltad a {imp} küldetését, a megnevezett szörny ({golem} vagy {monk}) hagyja hátra ezeket. A {golem} küldetéséhez {golems} darab kell, a {monk} küldetéséhez {monks}.',
    '2': 'A jutalom egy átkozott gyűrű +{rewardLow} vagy +{rewardHigh} szinten. Csak egy fémlapot vesz el, a többi nálad marad.',
  },
  Amulet: {
    '1': 'Itt hever: {lastFloor}. Miután felszedted, a tárgy használatával befejezheted a játékot, vagy visszamászhatsz, és az első emeleten a lépcsőn távozhatsz.',
  },
  Ankh: {
    '1': 'Mielőtt meghalnál, először a tele {vial} tartalmát iszod meg; ha ilyen nincs, a játék megkérdezi, akarod-e használni ezt: {ankh}. Teljes életerővel és nullára állított éhséggel térsz vissza, és megmaradnak a viselt tárgyaid, a küldetéstárgyak és más különleges tárgyak (kivéve: {rotberry}). Minden más elvész: az összes arany, a következő szintig szerzett tapasztalat és a táskáid a teljes tartalmukkal, tehát ennek a kulcsai is: {keyring}. A viselt tárgyakról lekerül az átok.',
    '2': 'Normál emeleten a bejáratnál térsz vissza, és az emelet szörnyei újraindulnak. Az elveszett kulcsok ({keyring}) nem jelennek meg újra, ezért az emelet ezekkel nyíló ajtói és ládái zárva maradnak. Főellenséges emeleten az egész emelet újra létrejön, és a bejáratánál kezdesz.',
  },
  ArmorKit: {
    '1': 'A {king} hagyja hátra. A használata {useTurns} körbe telik. Az új kasztpáncél megtartja a régi páncél erőigényét, páncélértékét és varázsjelét, és használhatod vele a kasztod képességét.',
    '2': 'A kasztpáncél a pillanatnyi páncélértéket veszi át: ha törött páncélból készíted, végleg a csökkent érték marad meg. Előbb javítsd meg a páncélt.',
  },
  Bomb: {
    '1': 'Ott robban fel, ahová esik, megsebzi, ami azon a mezőn és a körülötte lévő mezőkön van, téged is, és elpusztítja az éghető dolgokat. Aki megsérül, de nem hal meg, {paralysisTurns} körig ezt a hatást kapja: {paralysis}. A páncél csökkenti a sebzést, és ha az egészet elnyeli, ez a hatás is elmarad: {paralysis}. Ha a {shopkeeper} is belekerül, elmegy, és az áru eltűnik.',
    '2': 'Egyszerre {quantity} darabot találhatsz.',
    '3': 'Megtalálható itt: {armory}, és a normál emeletek véletlenszerű tárgyai között is előfordul (a padlón vagy ládában). Az alábbi sebzés páncél nélküli lényre vonatkozik.',
  },
  Dewdrop: {
    '1': 'Ha rálépsz, felszeded, és azonnal hat: gyógyít. Ha teljes az életerőd, és nálad van a még nem teli {vial}, akkor inkább abba gyűlik.',
  },
  DewVial: {
    '1': 'Játékonként pontosan egy jelenik meg, a padlón hever az egyik emeleten ebben a tartományban: {firstFloor} – {vialFloor}. {size} csepp fér bele; inni belőle {useTurns} körbe telik, és ez kiüríti. Minél több a csepp, annál aránytalanul többet gyógyít. Ha tele van, a halálod pillanatában magától megiszod.',
    '2': 'A visszanyert életerőt felfelé kerekíti.',
  },
  Gold: {
    '1': 'Felszedéskor a pénzedhez adódik. A boltokban költheted el.',
  },
  Honeypot: {
    '1': 'Dobd el vagy törd össze, és kiszabadul belőle az {bee}, amely érted harcol a szörnyek ellen. Minden cselekvésekor egy életerőt veszít, így nem él sokáig.',
    '2': 'A kertben ({garden}) {inGarden} eséllyel van egy. A normál emeletek véletlenszerű tárgyai között is előfordul (a padlón vagy ládában).',
  },
  LloydsBeacon: {
    '1': 'Először állítsd be, hogy megjelölje, ahol állsz (ez {useTurns} körbe telik); később visszatérhetsz arra a helyre, akár másik emeletről is. A visszatérés törli a jelölést, és a jeladót újra beállíthatod.',
    '2': 'Nem működik főellenséges emeleten, sem akkor, ha lény van melletted.',
  },
  TomeOfMastery: {
    '1': 'Elolvasásakor a hősöd alosztályt kap; ez {turns} körbe telik, és vakon nem tudod elolvasni. Egy második kötettel átválthatsz a másikra.',
    '2': 'Az a hős, aki már megszerezte a kaszt kiválóságmedálját, eggyel kezd. {tengu} is hátrahagy egyet, kivéve, ha megvan a medálod, de még nem választottál alosztályt.',
    '3': 'Ha a {berserker} utat akkor választod, amikor az életerőd {furyBelow} vagy kevesebb, azonnal elönt a harag.',
  },
  Torch: {
    '1': 'A meggyújtása {useTurns} körbe telik, és {lightTurns} körig ezt a hatást adja: {light}. Ilyenkor legalább {viewDistance} mezőre látsz. A démonok csarnokaiban számít, ahol minél mélyebbre mész, annál kevesebbet látsz. Ott minden emeleten hever egy, kivéve a bolt emeletét és a főellenséges emeletet.',
  },
  Weightstone: {
    '1': 'Használd egy közelharci fegyveren vagy bumerángon (ez {useTurns} körbe telik), és válassz: {accuracy}-kal nagyobb pontosság, vagy a támadások {delay}-kal kevesebb ideig tartanak. A fegyver tartósságát is helyreállítja, és az új választás a régi helyébe lép.',
  },
  grassDew:
    '{grass} letaposásakor {chance} eséllyel hull ki egy harmatcsepp, ha nem viseled ezt: {ring}. A fejlesztett gyűrű növeli ezt az esélyt; megromlott gyűrűvel semmi sem hull. A „{noHerbalism}” kihívásban sem hull semmi.',
} satisfies WikiTranslation<typeof en>;
