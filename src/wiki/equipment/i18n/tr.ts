import type { WikiTranslation } from '../../core/translations';
import type { en } from './en';

export default {
  weapon: 'Silah',
  meleeTitle: 'Yakın dövüş silahları',
  strengthTitle: 'Güç gereksinimi',
  upgradeTitle: 'Yükseltme',
  wearTitle: 'Dayanıklılık',
  foundTitle: 'Rastgele bulunanlar',
  changeTitle: 'Silahı değiştirme',
  thrownTitle: 'Menzilli silahlar',
  classTitle: 'Sınıf zırhı',
  missing: 'Eksik güç',
  accuracy: 'İsabet',
  attackTime: 'Saldırı başına tur',
  timeFactor: 'Saldırı süresi',
  dodge: 'Sıyrılma',
  moveSpeed: 'Hareket hızı',
  spare: 'Fazla güç',
  extraDamage: 'Vuruş başına ek hasar',
  upTo: 'en fazla {n}',
  strengthNeed: 'Güç gereksinimi',
  hits: 'Kırılana kadar vuruş',
  blocks: 'Vuruş başına emilen hasar',
  blocksGlyph: 'Rün varken',
  quantity: 'Bir yığındaki adet',
  each: 'Tanesinin satış fiyatı',
  throwTime: 'Fırlatma başına tur',
  onHit: 'İsabet edince',
  getTitle: 'Nereden bulunur',
  sold: '{depth}. kat dükkânı: {price} altın',
  randomFind: 'Zindanda rastgele silah olarak çıkabilir.',
  randomArmor: 'Zindanda rastgele zırh olarak çıkabilir.',
  rooms: 'Odalar',
  source: 'Yapıldığı zırh',
  madeCell: 'güç {str}, emilen hasar {blocks}',
  weaponShort: 'Güç gereksinimi gücünü aşan silahla daha seyrek vurur ve daha yavaş saldırırsın.',
  weaponSpare:
    'Fazla güç, yakın dövüş vuruşlarına rastgele ek hasar verir. Avcıda bu ek hasar yakın dövüş vuruşlarında değil, menzilli vuruşlarda geçerlidir.',
  thrownNeed:
    'Fırlatırken savaşçının tam isabet için gösterilenden {warrior} fazla güce ihtiyacı vardır. Avcıda gereksinim isabet için {huntress}, hız için {speed} daha azdır.',
  adjacent: 'Bitişik düşmana fırlatınca isabet normalin {factor} kadarıdır.',
  thrownLoss:
    'İsabet eden menzilli silah tükenir. Iskalayan yere düşer ve geri alınabilir. Bumerang iki durumda da geri döner.',
  upgradeWeapon:
    'Yakın dövüş silahının her yükseltmesi güç gereksinimini bir azaltır ve hasarını artırır. Yıpranmış silah daha çok güç ister ve daha az hasar verir.',
  upgradeArmorText:
    'Zırhın her yükseltmesi güç gereksinimini bir azaltır ve daha fazla hasar emmesini sağlar.',
  wear: 'Yalnızca yükseltilmiş ekipman aşınır. Seviyesi sıfır ya da altında olan eşyalar asla kırılmaz. Yükseltilmiş silahla isabet eden her vuruşun ve yükseltilmiş zırhla aldığın her vuruş bir kullanım harcar. Seviyesini bildiğin eşya kırılmak üzereyken ve kırılınca uyarılırsın; seviyesi bilinmeyen eşya için hiç uyarı gelmez.',
  brokenEffect:
    'Kırık eşya dövüşte sıfır seviyesindeki gibidir. Güç gereksinimi aynı kalır ve yarı fiyatına satılır.',
  identifyWeapon: 'Tanımlanmamış silahın seviyesi {hits} isabetli vuruştan sonra öğrenilir.',
  identifyArmor: 'Tanımlanmamış zırhın seviyesi, onu giyerken {hits} kez vurulunca öğrenilir.',
  cursed: 'Lanetli eşya çıkarılamaz; lanetli olduğunu öğrendiysen yarı fiyatına satılır.',
  enchantedPrice: 'Efsunlu silah ya da rünlü zırh, listedeki fiyatın {factor} kadarına satılır.',
  shopRule:
    'Satış fiyatları lanetli olmayan eşya içindir. Dükkân ne kadar derindeyse o kadar pahalıya satar.',
  stone:
    '{stone} bir silahı iki yönden birine dengeler: hız seçilirse saldırı normal sürenin {time} kadarını alır; isabet seçilirse isabet normalin {accuracy} kadarı olur.',
  rogueSpare: 'Haydutta her fazla güç puanı sıyrılmaya {levels} seviye atlamak kadar katkı yapar.',
  armorShort:
    'Güç gereksinimi gücünü aşan zırhla daha kötü sıyrılır ve daha yavaş hareket edersin.',
  classMade:
    '{king} bir {kit} düşürür; bunu herhangi bir zırhta kullanınca sınıf zırhı elde edersin. Kullandığın zırhın o anki güç gereksinimi, emdiği hasar ve rünü korunur.',
  classFixed:
    'Sonradan yükseltilemez, asla aşınmaz ve satış fiyatı yoktur. Yalnızca ilgili sınıf giyebilir.',
  incendiaryFire: 'Kare yanabiliyorsa ateş çıkarır.',
  bleedingFromDamage: 'Gücü vuruşun hasarına eşittir.',
  thrownHeld:
    'Menzilli silahları yalnızca avcı ve haydut kuşanabilir. Yakın dövüşte kullanılırsa her isabet bir tanesini tüketir; bumerang hariç.',
  foundWeapon:
    'Rastgele üretilen yakın dövüş silahı baştan yükseltilmiş ya da yıpranmış olabilir; yıpranmış olan lanetlidir. Rastgele üretilen silahların yaklaşık {special} kadarı efsunludur. Oyun iki rastgele adaydan, güç gereksinimi o aşamada sahip olman gereken güce daha yakın olanı tutar.',
  foundArmor:
    'Rastgele üretilen zırh baştan yükseltilmiş ya da yıpranmış olabilir; yıpranmış olan lanetlidir. Rastgele üretilen zırhların {special} kadarında rün vardır. Oyun iki rastgele adaydan, güç gereksinimi o aşamada sahip olman gereken güce daha yakın olanı tutar.',
  ratKing:
    'İstisna: {king} ile aynı odadaki sandıklarda silah ve zırhların seviyesi ayrıca düşürülür, ama bu yüzden lanet eklenmez. Seviye {lowest} değerine kadar inebilir ve yıpranmış eşya lanetsiz de olabilir. Oradaki menzilli silahlar tek tek çıkar.',
  statueWeapon:
    '{statue} tarafından düşürülen silah her zaman efsunludur; asla lanetli ya da yıpranmış olmaz.',
  equipSpeed:
    'Hareketin yavaşlamışsa, örneğin zırh fazla ağır olduğu için, zırh değiştirmek daha uzun sürer.',
  equipTime: 'Kuşanmak için gereken tur: {one}. Kullandığınla değiştirmek için: {swap}.',
  beforePick:
    'Tek bir rastgele aday için her seviyenin şansı. İkisinden birinin tutulması gerçek şansları biraz kaydırır.',
  repair:
    'Her yükseltme dayanıklılığı tamamen yeniler. Kırık eşyada {upgrade} yalnızca onarır, seviye eklemez.',
  repairEnchant:
    'Eşya {enchant} ile de onarılır, ama efsun ya da rün farklı bir tanesiyle değişir.',
  repairStone: 'Silah {stone} ile de onarılır, ama silahta olmayan bir denge seçmen gerekir.',
  repairTempering: '{tempering} her isabette bir kullanım geri kazanır.',
  repairAuto:
    '{autoRepair} sen her vurulduğunda {gold} altın karşılığında bir kullanım geri kazanır; zırh ne kadar ağırsa o kadar pahalıdır. Altın yetmezse hiçbir şey onarılmaz.',
  beyondHits:
    '{top} üzerinde her seviye {step} vuruş daha eksiltir; {level} seviyesinden itibaren sayı {floor} olarak kalır.',
  reforge:
    'Seviyesi en az bir olan {sword} yeniden dövülebilir: kılıç harcanır, başka bir yakın dövüş silahı bir seviye kazanır ve efsununu korur.',
  smith:
    'Verdiği görevi bitirirsen {smith} aynı türden iki eşyayı bir kez birleştirir. İkisi de tanımlanmış olmalı, lanetli ya da yıpranmış olmamalı. Seviyesi yüksek olan bir seviye kazanır, diğeri yok olur. Her yükseltmede olduğu gibi efsunu veya rünü silinebilir.',
  classWorn:
    'Yetenek yalnızca zırh üzerindeyken çalışır. Zırhın emdiği hasar, yapıldığı anda sabitlenir.',
  classNpc:
    'Yetenekler düşman olmayan yaratıkları da vurur. Bu yolla vurulan {shopkeeper} kaçar ve satıştaki tüm mallar yok olur.',
  healthCost:
    'Yeteneği kullanmak mevcut canının üçte birine mal olur ve en az {minimum} can gerektirir.',
  warriorArmor:
    'Kahramanca atılma: seçtiğin kareye atlarsın. İndiğin yerin yanındaki herkes {turns} tur boyunca {paralysis} etkisi alır. Canı maksimumun %{share} kadarına ya da altına düşmüş bir {berserker}, {fury} etkisi alır.',
  mageArmor:
    'Erimiş toprak: görüş alanındaki herkes {burning} etkisi ve {turns} tur boyunca {roots} etkisi alır.',
  rogueArmor:
    'Duman bombası: görüş alanındaki boş bir kareye sıçrarsın. Görebildiğin herkes {turns} tur boyunca {blindness} etkisi alır ve düşmanlar izini kaybeder.',
  huntressArmor:
    'Hayalet bıçaklar: görüş alanındaki herkese elindeki silahla, tek bir saldırı süresinde saldırırsın.',
  onEmptyCell: 'Boş kareye fırlatınca',
  lasts: '{status} etkisi: {turns} tur',
  bleeds: '{status} etkisi, başlangıç gücü verilen hasar kadar',
  furyCondition: 'Yalnızca çılgın savaşçıda ve atılma sırasında canı yeterince düşükse.',
  starts: 'Başlangıç eşyası olduğu sınıflar',
  labelled: '{label}: {value}',
  rulesTitle: 'Genel kurallar',
  seeNotes: '{line} (bkz. Genel kurallar)',
  soldSometimes: '{depth}. kat dükkânı: {price} altın, {chance} şansla satılır',
  beyondTable:
    'Tablolar {top} seviyesinde biter. Üstündeki her seviye, son iki satır arasındaki kadar değişir.',
  losesEnchantment:
    'Efsunlu silahı yükseltmek efsunu silebilir; seviye ne kadar yüksekse bu o kadar olasıdır. Şanslar: {page}.',
  losesGlyph:
    'Rünlü zırhı yükseltmek rünü silebilir; seviye ne kadar yüksekse bu o kadar olasıdır. Şanslar: {page}.',
} satisfies WikiTranslation<typeof en>;
