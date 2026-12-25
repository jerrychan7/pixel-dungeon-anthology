import type { WikiTranslation } from '../../core/translations';
import type { en } from './en';

export default {
  weapon: 'Zbraň',
  meleeTitle: 'Zbraně na blízko',
  strengthTitle: 'Potřebná síla',
  upgradeTitle: 'Vylepšení',
  wearTitle: 'Výdrž',
  foundTitle: 'Náhodné nálezy',
  changeTitle: 'Úpravy zbraně',
  thrownTitle: 'Vrhací zbraně',
  classTitle: 'Epická zbroj',
  missing: 'Chybějící síla',
  accuracy: 'Přesnost',
  attackTime: 'Tahů na útok',
  timeFactor: 'Doba útoku',
  dodge: 'Vyhýbání',
  moveSpeed: 'Rychlost pohybu',
  spare: 'Přebytečná síla',
  extraDamage: 'Poškození navíc na zásah',
  upTo: 'až {n}',
  strengthNeed: 'Potřebná síla',
  hits: 'Zásahů do rozbití',
  blocks: 'Pohltí na zásah',
  blocksGlyph: 'S runou',
  quantity: 'Nachází se po',
  each: 'Prodejní cena za kus',
  throwTime: 'Tahů na hod',
  onHit: 'Při zásahu',
  getTitle: 'Kde ji získat',
  sold: 'Obchod na {depth}. podlaží: {price} zlata',
  randomFind: 'V kobce se může objevit jako náhodná zbraň.',
  randomArmor: 'V kobce se může objevit jako náhodná zbroj.',
  rooms: 'Místnosti',
  source: 'Vyrábí se z',
  madeCell: 'potřebuje {str}, pohltí {blocks}',
  weaponShort: 'Pokud na zbraň nemáš dost síly, zasahuješ s ní méně často a útočíš pomaleji.',
  weaponSpare:
    'Přebytečná síla přidává k zásahům zblízka náhodné poškození. Lovkyně ho dostává u zásahů vrhacími zbraněmi, ne zblízka.',
  thrownNeed:
    'Při házení potřebuje válečník pro plnou přesnost o {warrior} víc síly, než je uvedeno. Lovkyně potřebuje o {huntress} méně pro přesnost a o {speed} méně pro rychlost.',
  adjacent: 'Hod na sousedního nepřítele má {factor} obvyklé přesnosti.',
  thrownLoss:
    'Vrhací zbraň, která zasáhne, se spotřebuje. Ta, která mine, dopadne na zem a dá se sebrat. Bumerang se vrací v obou případech.',
  upgradeWeapon:
    'Každé vylepšení zbraně na blízko sníží potřebnou sílu o jednu a zvýší poškození. Zhoršená zbraň (s úrovní pod nulou) potřebuje víc síly a působí menší poškození.',
  upgradeArmorText: 'Každé vylepšení zbroje sníží potřebnou sílu o jednu a zbroj pak pohltí víc.',
  wear: 'Opotřebovává se jen vylepšená výbava. Předměty na úrovni nula nebo nižší se nikdy nerozbijí. Každý tvůj zásah vylepšenou zbraní a každý zásah, který utrpíš ve vylepšené zbroji, ji jednou opotřebí. Jakmile znáš úroveň předmětu, dostaneš varování, když se bude blížit rozbití, a také když se rozbije; předmět s neznámou úrovní nevaruje vůbec.',
  brokenEffect:
    'Rozbitý předmět bojuje jako předmět na úrovni nula. Potřebná síla zůstává, jaká byla, a prodá se za polovinu.',
  identifyWeapon: 'Úroveň neidentifikované zbraně se odhalí po {hits} zásazích.',
  identifyArmor: 'Úroveň neidentifikované zbroje se odhalí, když v ní utrpíš {hits} zásahů.',
  cursed: 'Prokletý předmět nejde sundat, a jakmile víš, že je prokletý, prodá se za polovinu.',
  enchantedPrice: 'Očarovaná zbraň nebo zbroj s runou se prodá za {factor} uvedené ceny.',
  shopRule:
    'Prodejní ceny platí pro předmět, který není prokletý. Čím hlouběji je obchod, tím jsou ceny vyšší.',
  stone:
    'Předmět {stone} vyváží zbraň jedním, nebo druhým směrem: na rychlost trvají útoky {time} obvyklého času; na přesnost je přesnost {accuracy}.',
  rogueSpare:
    'Zloději pomáhá každý bod přebytečné síly s vyhýbáním tolik co {levels} postup na další úroveň.',
  armorShort: 'Pokud na zbroj nemáš dost síly, hůř se vyhýbáš a pohybuješ se pomaleji.',
  classMade:
    'Epická zbroj vznikne, když na libovolnou zbroj použiješ předmět {kit}, který upustí nepřítel {king}. Zachová si potřebnou sílu, pohlcování poškození a runu té zbroje v podobě, v jaké jsou v tu chvíli.',
  classFixed:
    'Potom už nejde vylepšit, nikdy se neopotřebuje a nemá prodejní cenu. Nosit ji může jen odpovídající povolání.',
  incendiaryFire: 'Založí požár, pokud políčko může hořet.',
  bleedingFromDamage: 'Intenzita se rovná poškození zásahu.',
  thrownHeld:
    'Vzít vrhací zbraň do ruky může jen lovkyně a zloděj. Při boji zblízka se každým zásahem jedna spotřebuje, kromě bumerangu.',
  foundWeapon:
    'Náhodně vytvořená zbraň na blízko už může být vylepšená nebo zhoršená; zhoršená je prokletá. Přibližně {special} jich je očarovaných. Ze dvou náhodných kandidátů si hra nechá toho, jehož potřebná síla je blíž té, kterou bys v tu chvíli měl mít.',
  foundArmor:
    'Náhodně vytvořená zbroj už může být vylepšená nebo zhoršená; zhoršený kus je prokletý. Runu jich nese {special}. Ze dvou náhodných kandidátů si hra nechá toho, jehož potřebná síla je blíž té, kterou bys v tu chvíli měl mít.',
  ratKing:
    'Výjimka: v truhlách, které má {king}, jsou zbraně a zbroje zhoršené ještě víc, aniž by dostaly prokletí. Mohou mít úroveň až {lowest} a nemusí být prokleté. Vrhací zbraně tam leží po jedné.',
  statueWeapon:
    'Zbraň, kterou upustí {statue}, je vždy očarovaná, nikdy není prokletá ani zhoršená.',
  equipSpeed:
    'Výměna zbroje trvá déle, když je tvůj pohyb zpomalený, například kvůli příliš těžké zbroji.',
  equipTime: 'Počet tahů na nasazení: {one}. Na výměnu za tu, kterou používáš: {swap}.',
  beforePick:
    'Šance na každou úroveň u jednoho náhodného kandidáta. Výběr jednoho ze dvou skutečné šance trochu posune.',
  repair:
    'Jakékoli vylepšení obnoví plnou výdrž. U rozbitého předmětu {upgrade} jen opraví a úroveň nepřidá.',
  repairEnchant: '{enchant} také opraví, ale nahradí očarování nebo runu jinými.',
  repairStone:
    'Předmět {stone} také opraví zbraň, ale musíš zvolit vyvážení, které zbraň ještě nemá.',
  repairTempering: 'Očarování {tempering} obnoví při každém zásahu jedno použití.',
  repairAuto:
    'Runa {autoRepair} obnoví jedno použití pokaždé, když utrpíš zásah, a stojí to zlato: {gold}, tím víc, čím těžší je zbroj. Bez dostatku zlata se neopraví nic.',
  beyondHits: 'Nad {top} ubírá každá úroveň o {step} víc, až po {floor} od úrovně {level}.',
  reforge:
    'Zbraň {sword} s úrovní alespoň jedna se dá překovat: spotřebuje se a jiná zbraň na blízko získá úroveň a očarování si zachová.',
  smith:
    'Až splníš jeho úkol, {smith} ti jednou sloučí dva předměty stejného druhu. Oba musí být identifikované, neprokleté a nezhoršené. Ten s vyšší úrovní získá úroveň a druhý zmizí. Jako při každém vylepšení může přijít o očarování nebo runu.',
  classWorn:
    'Schopnost funguje, jen když máš zbroj na sobě. Poškození, které pohltí, se určilo při její výrobě.',
  classNpc:
    'Schopnosti zasahují i tvory, kteří nejsou nepřátelé. Takto zasažený {shopkeeper} uteče a všechno zboží na prodej zmizí.',
  healthCost:
    'Použití schopnosti stojí třetinu tvého současného zdraví a potřebuješ k němu zdraví alespoň {minimum}.',
  warriorArmor:
    'Hrdinský skok: skočíš na vybrané políčko. Všichni vedle místa dopadu získají efekt {paralysis} na {turns} tahů. {berserker}, kterému zůstane {share} % zdraví nebo méně, získá efekt {fury}.',
  mageArmor:
    'Roztavená země: všichni v dohledu získají efekt {burning} a také {roots} na {turns} tahů.',
  rogueArmor:
    'Dýmovnice: přeskočíš na volné políčko v dohledu. Všichni, které jsi mohl vidět, získají efekt {blindness} na {turns} tahů a nepřátelé o tobě ztratí přehled.',
  huntressArmor:
    'Spektrální čepele: zaútočíš na všechny v dohledu zbraní, kterou držíš v ruce, za dobu jednoho útoku.',
  onEmptyCell: 'Hozeno na prázdné políčko',
  lasts: '{status}: {turns} tahů',
  bleeds: '{status}, na začátku ve výši způsobeného poškození',
  furyCondition: 'Jen berserkr, když po skoku zůstane dost málo zdraví.',
  starts: 'Počáteční předmět pro povolání',
  labelled: '{label}: {value}',
  rulesTitle: 'Obecná pravidla',
  seeNotes: '{line} (viz Obecná pravidla)',
  soldSometimes: 'Obchod na {depth}. podlaží: {price} zlata, v nabídce s {chance} šancí',
  beyondTable:
    'Tabulky končí na {top}. Každá další úroveň se mění o stejné hodnoty jako poslední dva řádky.',
  losesEnchantment:
    'Vylepšení očarované zbraně může očarování odstranit; čím vyšší úroveň, tím je to pravděpodobnější. Šance: {page}.',
  losesGlyph:
    'Vylepšení zbroje s runou může runu odstranit; čím vyšší úroveň, tím je to pravděpodobnější. Šance: {page}.',
} satisfies WikiTranslation<typeof en>;
