// 匈牙利语。取自 pd.ignore 下的 shattered-pixel-dungeon（提交 0fbf411d7）和 remixed-dungeon（提交 b2a2e03d4），均为 GPLv3。
// 每一条取自哪里见同目录的 hu.sources.ts。没有译文的键显示英文。2026-12-24 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Item: {
    packFull: 'A hátizsákod túl tele van, ez nem fér el: {item}',
    throwPrompt: 'Válaszd ki, merre dobod',
    broken: 'A sok használattól eltört: {item}.',
    goingToBreak: 'A sok használattól hamarosan eltörik: {item}.',
  },
  Amulet: {
    name: 'Yendor amulettje',
    info: 'Yendor amulettje a leghatalmasabb ismert, ismeretlen eredetű ereklye. Azt mondják, az amulett bármilyen kívánságot képes teljesíteni, ha gazdája akaratereje elég erős ahhoz, hogy erre "rávegye".',
  },
  Ankh: {
    name: 'ankh',
    info: 'A halhatatlanság ősi jelképe lehetővé teszi, hogy a halál után visszatérj az életbe. Feltámadáskor minden nem viselt tárgy elvész.',
  },
  ArmorKit: {
    selectArmor: 'Válassz ki egy páncélt a fejlesztéshez',
    upgraded: 'a páncéljavító készlettel fejlesztetted ezt: {item}',
    name: 'páncéljavító készlet',
    info: 'E kis szerszámokból és anyagokból álló készlettel bárki bármilyen páncélt "epikus páncéllá" alakíthat, amely megtartja az eredeti páncél minden tulajdonságát, viselőjének pedig a kasztjától függő különleges képességet is ad. Sem szabó-, sem bőrműves-, sem kovácstudás nem kell hozzá.',
  },
  Bomb: {
    name: 'bomba',
    killed: 'Felrobbantottad magad egy bombával...',
    info: 'Ez egy viszonylag kis bomba, fekete lőporral töltve. A kanóca kényelmes módon magától meggyullad, amikor a bombát eldobod.',
  },
  DewVial: {
    autoDrink: 'A harmatfiola kiürült, hogy begyógyítsa a sebeidet.',
    collected: 'Egy harmatcseppet gyűjtöttél a harmatfioládba.',
    full: 'Tele a harmatfiolád!',
    empty: 'Üres a harmatfiolád!',
    name: 'harmatfiola',
    info: 'Ebben az apró edényben eltehetsz a fölös harmatból, hogy később megidd. Ha a fiola tele van, halálos veszély pillanatában a harmat magától felhasználódik.',
  },
  Dewdrop: {
    name: 'harmatcsepp',
    info: 'Egy kristálytiszta harmatcsepp.',
  },
  EquipableItem: {
    unequipCursed: 'Átkozott tárgyat nem tudsz levenni: {item}!',
  },
  Gold: {
    name: 'aranykupac',
    collect: 'Gyűjtsd az aranyérméket, hogy később elkölthesd őket egy boltban.',
    pile: '{amount} aranyérméből álló kupac. {hint}',
    one: 'Egy aranyérme. {hint}',
  },
  Heap: {
    mimic: 'Ez egy utánzó!',
  },
  Honeypot: {
    name: 'mézesbödön',
    info: 'Ebben a kis mézesbödönben nincs sok méz, de van benne egy aranyméh, amely nem akar kijönni.',
  },
  KindOfWeapon: {
    equipCursed: 'megrándulsz, ahogy a markod akaratlanul rászorul erre: {item}',
  },
  LloydsBeacon: {
    preventing: 'A hely erős mágikus aurája miatt nem tudod használni a lloydjeladót!',
    creatures: 'A közel álló lények pszichés aurája miatt most nem tudod használni a lloydjeladót.',
    set: 'Sikeresen megjelölted ezt a helyet a lloydjeladóval, most már bármikor visszatérhetsz ide.',
    info: 'A lloydjeladó egy bonyolult mágikus eszköz, amellyel visszatérhetsz egy olyan helyre, ahol már jártál.',
    setAt: '\n\nEzt a jeladót valahol a Pixel Dungeon {depth}. emeletén állítottad be.',
    name: 'lloydjeladó',
  },
  TomeOfMastery: {
    blinded: 'Vakon nem tudsz olvasni',
    mastery: 'Melyik utat követed?',
    decideLater: 'Később döntöm el',
    remastery: 'Át akarod képezni magad erre: {way}?',
    ok: 'Igen, átképzem magam',
    maybeLater: 'Talán később',
    remasteryName: 'Az átképzés kötete',
    name: 'A kiválóság kötete',
    info: 'Ez a viseltes, bőrkötésű könyv nem túl vastag, de valahogy érzed, hogy sokat meríthetsz belőle. Ne feledd azonban, hogy az elolvasása időbe telhet.',
    chosen: 'Ezt az utat választottad: {way}!',
  },
  Torch: {
    name: 'fáklya',
    info: 'Nélkülözhetetlen a Démonok Csarnokaiban, amelyek hírhedten gyéren vannak megvilágítva.',
  },
  Weightstone: {
    selectWeapon: 'Válaszd ki a kiegyensúlyozandó fegyvert',
    fast: 'kiegyensúlyoztad, hogy gyorsabb legyen: {item}',
    accurate: 'kiegyensúlyoztad, hogy pontosabb legyen: {item}',
    choice: 'Hogyan szeretnéd kiegyensúlyozni ezt: {item}?',
    forSpeed: 'Gyorsaságra',
    forAccuracy: 'Pontosságra',
    cancel: 'Hagyjuk',
    name: 'súlykő',
    info: 'A súlykővel kiegyensúlyozhatod a közelharci fegyveredet, hogy gyorsabb vagy pontosabb legyen.',
  },
  Trade: {
    sale: 'ELADÓ: {item} – {price} arany',
    buy: 'Vásárlás {price} aranyért',
    sell: 'Eladás {price} aranyért',
    sellOne: '1 darab eladása {price} aranyért',
    sellAll: 'Mind eladása {price} aranyért',
    cancel: 'Hagyjuk',
    sold: 'Eladtad ezt: {item}, {price} aranyért',
    bought: 'Megvetted ezt: {item}, {price} aranyért',
    selectItem: 'Válaszd ki a tárgyat amit el akarsz adni.',
  },
} satisfies Translation<typeof en, 'hu'>;
