import type { WikiTranslation } from '../../core/translations';
import type { en } from './en';

export default {
  compare: 'A négy kaszt',
  classColumn: 'Kaszt',
  health: 'Életerő',
  strength: 'Erő',
  weapon: 'Fegyver',
  carried: 'További felszerelés',
  quickslot: 'Gyorsmező',
  known: 'Kezdettől ismert',
  unlock: 'Feloldás',
  none: 'nincs',
  always: 'kezdettől',
  unlockShort: '{boss} legyőzése után',
  quantity: '{item} × {n}',
  common:
    'Minden kaszt ezekkel is kezd: {armor} (viselve), {food} és {keyring}. A teljes kezdőfelszerelés azonosítva van.',
  unlockHuntress:
    'A {huntress} zárva van, amíg legalább egyszer meg nem ölöd ezt a főellenséget ({depth}. emelet), akármelyik játékban és akármelyik kaszttal: {boss}.',
  traits: 'Kasztjellemzők',
  quoted: '„{text}”',
  warrior1: 'Az erő {str}; a többi kaszt {base} erővel kezd.',
  warrior2: 'A {sword} átkovácsolható, lásd: {upgrading}.',
  warrior3:
    'Dobáskor a pontosság úgy számít, mintha a fegyver erőigénye {points} ponttal nagyobb lenne. A sebzés és a dobás ideje nem változik.',
  warrior4: 'Bármilyen étel elfogyasztása legfeljebb {heal} életerőt is visszaad.',
  warrior5: '{potion} a kezdetektől azonosítva van.',
  mage1: 'A {wand} varázstalanítható, lásd: {upgrading}.',
  mage2:
    'Mágusnál csak a fejlesztett pálcák töltődnek vissza gyorsabban: egy töltet ideje {base} kör, osztva a „pálca szintje plusz egy” négyzetgyökével. A nem fejlesztett pálca pontosan olyan gyorsan töltődik vissza, mint bárki másnál, a kezdőpálca is, bár a játék szövege ezt nem mondja. A törött pálca nem fejlesztettnek számít.',
  chargeLevel: 'Pálca szintje',
  chargeMage: 'Mágus: kör töltetenként',
  chargeOther: 'Többiek',
  mage3:
    'Bármilyen étel elfogyasztása {charge} töltetet ad vissza minden nálad levő pálcának, akár kézben tartod, akár a hátizsákban van.',
  mage4:
    'Csak a mágus tarthat pálcát kézben fegyverként. Ennek nincs erőigénye; a közelharci sebzést lásd itt: {wands}.',
  mage5: '{scroll} a kezdetektől azonosítva van.',
  rogue1: 'A kezdőgyűrű, amelyet már viselsz: {ring} +{level}.',
  rogue2: 'Ha ismeretlen fajtájú gyűrűt veszel fel, kiderül a fajtája, de a szintje nem.',
  rogue3:
    'Minden erőpont, amellyel a viselt páncél erőigényét meghaladod, {bonus} ponttal növeli a kitérést. Bármilyen páncéllal működik; a könnyebb páncél egyszerűen több fölös pontot hagy. A játék szövege csak a könnyű páncélt említi.',
  rogue4:
    'Járás közben nagyobb eséllyel veszel észre rejtett mezőt: {first}. hősszinten {low}, {last}. szinttől {high}, a többi kasztnál pedig {otherLow} és {otherHigh}. Mentés betöltése után ez úgy számít, mintha {first}. szintű lennél; lásd: {noticing}.',
  rogue5: 'Az éhség nem {other}, hanem {rogue} körönként nő egyet. Lásd: {hunger}.',
  rogue6: '{scroll} a kezdetektől azonosítva van.',
  huntress1: 'A kezdő életerő {health}, nem {base}.',
  huntress2:
    'A {boomerang} eldobás után visszatér, és a többi dobófegyverrel ellentétben fejleszthető.',
  huntress3:
    'A fölös erő a dobófegyverek sebzését növeli, a közelharci fegyverekét nem, vagyis fordítva, mint a többi kasztnál. Dobáskor a pontosság és a sebesség is úgy számít, mintha a fegyver erőigénye {points} ponttal kisebb lenne.',
  huntress4:
    'Egy harmatcsepp {extra} ponttal többet gyógyít: {first}–{every}. emeleten {near}, {from}. emelettől {far} pontot, míg mások {otherNear}, illetve {otherFar} pontot kapnak.',
  huntress5: 'A pontosan {distance} mezőnyire levő szörnyeket falakon át is látod.',
  throwEquip:
    'A {rogue} és a {huntress} dobófegyvert is tarthat kézben fegyverként; a többi kaszt nem.',
  armorTitle: 'A kasztpáncél képessége',
  armorFrom: 'A képesség ehhez a páncélhoz tartozik: {armor}.',
  subclassTitle: 'Alosztályok és A kiválóság kötete',
  tomeWhere:
    'Alosztályt ennek az elolvasásával kapsz: {tome}. Minden kaszt kettő közül választhat. A kötetet a {depth}. emelet főellensége hagyja hátra ({tengu}), az alábbi kivétellel.',
  tomeBadge: 'A kötet első felszedéséért megkapod a kaszt kiválóságmedálját.',
  choices: 'Alosztályok: {first}, {second}.',
  gladiator:
    'Csak a közelharci fegyverrel bevitt találat számít (puszta kéz, pálca és dobófegyver nem). Egy sorozatban {from}. találattól kezdve minden találat ráadásként a páncél utáni sebzésének egy részét is beviszi: először ennyit: {bonus}, majd minden további találatnál ennyivel többet: {step}. A sorozat megszakad, ha a következő találat túl későn jön. Lásd: {combo}.',
  berserkerFury:
    'Ha életerő-vesztés után a maximális életerő {share}-a vagy kevesebb marad, ezt a hatást kapod: {fury}. Ekkor a sebzés × {factor}, közelharci fegyverrel, puszta kézzel és dobófegyverrel egyaránt, amíg az életerő újra {share} fölé nem emelkedik. Akkor is megkapod, ha {share} vagy kevesebb életerővel választod ezt az alosztályt, vagy ha a hősi ugrás életerőben fizetett ára után ennyi marad.',
  berserkerSpeed:
    'Ha a szomszédos mezőkön legalább {from} lény áll, a barátságosakat is beleértve (a játék szövege ellenségeket mond), a közelharci támadások gyorsabbak: ha a lények száma {from}, {two}-kal rövidebb ideig tartanak, minden további lénnyel még {each}-kal, mind a nyolc mező foglaltsága esetén pedig {eight}-kal. A dobást ez nem érinti. Lásd: {speed}.',
  warlock:
    'Működésbe lép, valahányszor tapasztalatot szerzel, akkor is, ha ez a forrása: {experience}. A játék szövege az ellenség megölését említi, de a tapasztalatot nem adó ölésre semmi sem történik. {first}–{every}. emeleten {min} életerőt ad vissza, utána {every} emeletenként {step} ponttal többet, {from}. emelettől {max} életerőt, és {hunger} környit visszavesz az éhségből.',
  battlemage:
    'Kézben tartott pálca kell hozzá. A sebzést okozó találat először {charge} töltetet ad vissza a pálcának, majd a pillanatnyi töltetszámot hozzáadja a sebzéshez: üres pálcánál {empty} a többlet, a felső határ pedig a pálca legnagyobb töltetszáma (a kezdőpálcánál {cap}, fejlesztések után legfeljebb {most}). A tele pálca nem kap töltetet, és ha fejlesztett, elveszít egy tartósságpontot.',
  battlemageMark: 'A célba érő dobás meg is jelöli a célpontot, ahogy az {sniper} teszi.',
  assassin:
    'A közelharci támadások (puszta kézzel is) és a dobófegyverek többletsebzést okoznak annak a szörnynek, amely még nem vett észre téged, és az erősebb ütéshez több is adódhat: például egy {damage} sebzést okozó ütéshez {min}–{max} sebzés adódik hozzá. A pálcalövés nem kap többletet, és ezek nem szenvedik el ezt a többletsebzést: {exempt}. Lásd: {surprise}.',
  freerunnerSpeed:
    'Amíg nem éhezel, és az erőd eléri a páncélod erőigényét, a mozgási sebességed a normál sebesség × {speed}.',
  freerunnerEvasion:
    'Ugyanezekkel a feltételekkel a kitérés × {evasion}, amíg úton vagy valahová, akkor is, ha támadni vagy valamit felszedni mész. Ha eltalálnak, a járás megszakad, és a bónusz megszűnik, amíg újra el nem indulsz. Egy helyben állva vagy helyből támadva nincs bónusz.',
  sniper:
    'A dobófegyver figyelmen kívül hagyja a célpont páncélját. A célba érő dobás megjelöli a célpontot, a jelölés ideje a fegyver szokásos támadási ideje × {mark}. Ha a következő dobásod a megjelölt célpontra megy, a szokásos idő {half}-a alatt történik meg. A következő dobásod, akármelyik lényre megy, elhasználja a régi jelölést. A közelharci támadás, a kísértetpengék is, semmit sem kap ebből.',
  wardenBark:
    'Ha magas fűbe vagy növényre lépsz, ezt a hatást kapod: {barkskin}. Az értéke a maximális életerőd harmada (lefelé kerekítve); hozzáadódik a páncélhoz, és körönként eggyel csökken.',
  wardenLoot:
    'Amikor egy növény működésbe lép, akárki vagy akármi váltja ki, hátrahagyhat egy magot ({seed}) és egy harmatcseppet ({dew}). A magas fű nem ad többet.',
  allTitle: 'Minden hősre érvényes szabályok',
  growth:
    'Minden szint növeli a maximális életerőt, a pontosságot és a kitérést, az erőt nem. A mértéket és a szintekhez szükséges tapasztalatot lásd itt: {levels}.',
  cap: 'Nincs legmagasabb szint. Ha már {limit}. szint fölött vagy, egyik szörny sem ad többé tapasztalatot; ettől viszont továbbra is szintet lépsz: {experience}.',
  searching:
    'A keresés a legfeljebb {distance} mezőnyire levő mezőket vizsgálja át, és mindig megtalálja, ami ott rejtőzik. Ha nincs mit találni, {turns} körbe telik; ha talál valamit, {long} körbe is telhet, ennek esélye {first}. szinten {low}, {last}. szinttől {high} (a {rogue} esetében {rogueLow} és {rogueHigh}). {ring} módosítja a távolságot. A járás közbeni észrevételről lásd: {noticing}.',
  regeneration:
    'Amíg nem éhezel, {turns} körönként {health} életerőt nyersz vissza. Lásd: {regen}.',
  strengthLinks: 'Erő: ez növeli: {potion}. Lásd még: {short}, {damage}.',
  lowStrength: 'kevés erő',
  spareStrength: 'a sebzésed',
  comboLink: 'a kombók táblázata',
  armorShared: 'Minden kasztpáncél-képességre érvényes',
  armorKit:
    'A kasztpáncél ezzel készül: {kit}. Ezt a {depth}. emelet főellensége hagyja hátra: {king}.',
  upgradingSection: '„Tárgyak fejlesztése”',
  noticingSection: '„Rejtett dolgok észrevétele”',
  levelsSection: '„Tapasztalat és hősszintek”',
  wandsLink: 'a pálcák oldala',
} satisfies WikiTranslation<typeof en>;
