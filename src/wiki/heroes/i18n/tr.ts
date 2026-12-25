import type { WikiTranslation } from '../../core/translations';
import type { en } from './en';

export default {
  compare: 'Dört sınıfın karşılaştırması',
  classColumn: 'Sınıf',
  health: 'Can',
  strength: 'Güç',
  weapon: 'Silah',
  carried: 'Diğer eşyalar',
  quickslot: 'Hızlı yuva',
  known: 'Baştan tanımlı',
  unlock: 'Kilidi açma',
  none: 'yok',
  always: 'açık',
  unlockShort: '{boss} ölünce',
  quantity: '{item} × {n}',
  common:
    'Her sınıfta ayrıca şunlar bulunur: {armor} (giyili), bir {food} ve bir {keyring}. Tüm başlangıç eşyaları tanımlıdır.',
  unlockHuntress:
    '{boss} ({depth}. kat) bir kez öldürülene kadar {huntress} kilitlidir; hangi oyunda, hangi sınıfla öldürüldüğü fark etmez.',
  traits: 'Sınıf özellikleri',
  quoted: '“{text}”',
  warrior1: 'Güç {str} puandır; diğer sınıflarda {base}.',
  warrior2: '{sword} yeniden dövülebilir. Ayrıntılar: {upgrading}.',
  warrior3:
    'Fırlatırken isabet, silahın güç gereksinimi {points} puan daha fazlaymış gibi hesaplanır. Hasar ve atış süresi etkilenmez.',
  warrior4: 'Yenen her yiyecek ayrıca en fazla {heal} can yeniler.',
  warrior5: '{potion} en baştan tanımlıdır.',
  mage1: 'Şu asanın büyüsü bozulabilir: {wand}. Ayrıntılar: {upgrading}.',
  mage2:
    'Büyücüde yalnızca yükseltilmiş asalar daha hızlı şarj olur: bir şarjın süresi, {base} turun asa seviyesinin bir fazlasının kareköküne bölümüdür. Yükseltilmemiş asa, başlangıç asası dahil, diğer sınıflardakiyle tam aynı hızda şarj olur; oyunun metni bunu söylemez. Kırık asa yükseltilmemiş sayılır.',
  chargeLevel: 'Asa seviyesi',
  chargeMage: 'Büyücü: şarj başına tur',
  chargeOther: 'Diğerleri',
  mage3:
    'Yenen her yiyecek, taşıdığın her asaya (kuşanılmış ya da sırt çantasında) {charge} şarj kazandırır.',
  mage4:
    'Yalnızca büyücü bir asayı silah olarak kuşanabilir. Güç gereksinimi yoktur. Yakın dövüş hasarı için: {wands}.',
  mage5: '{scroll} en baştan tanımlıdır.',
  rogue1: 'Başlangıçta takılı olan yüzük: {ring} +{level}.',
  rogue2: 'Türü bilinmeyen bir yüzüğü takınca türü öğrenilir, seviyesi öğrenilmez.',
  rogue3:
    'Giyili zırhın güç gereksinimini aşan her güç puanı sıyrılma değerine {bonus} ekler. Her zırhta geçerlidir; hafif zırhta yalnızca daha çok fazla güç kalır. Oyunun metni yalnızca hafif zırhtan söz eder.',
  rogue4:
    'Yürürken gizli bir kareyi fark etme şansı daha yüksektir: {first}. seviyede {low}, {last}. seviyeden itibaren {high}; diğer sınıflarda ise {otherLow} ve {otherHigh}. Kayıtlı oyun yüklendikten sonra {first}. seviyedeymiş gibi hesaplanır. Ayrıntılar: {noticing}.',
  rogue5: 'Açlık {other} turda bir değil, {rogue} turda bir artar. Ayrıntılar: {hunger}.',
  rogue6: '{scroll} en baştan tanımlıdır.',
  huntress1: 'Başlangıç canı {base} değil, {health} puandır.',
  huntress2:
    '{boomerang} fırlatıldıktan sonra geri döner ve diğer menzilli silahlardan farklı olarak yükseltilebilir.',
  huntress3:
    'Fazla güç, yakın dövüş silahlarının değil menzilli silahların hasarını artırır: diğer sınıfların tersi. Fırlatırken isabet ve hız da silahın güç gereksinimi {points} puan daha azmış gibi hesaplanır.',
  huntress4:
    'Her çiy damlası {extra} fazla can yeniler: {first}–{every}. katlarda {near}, {from}. kattan itibaren {far}; diğer sınıflarda {otherNear} ve {otherFar}.',
  huntress5: 'Tam {distance} kare uzaktaki canavarlar duvarların ardından bile görünür.',
  throwEquip:
    '{rogue} ve {huntress} menzilli silahları silah yuvasına da kuşanabilir; diğer sınıflar kuşanamaz.',
  armorTitle: 'Sınıf zırhının yeteneği',
  armorFrom: 'Yetenek {armor} üzerindedir.',
  subclassTitle: 'Alt sınıflar ve Ustalık Kitabı',
  tomeWhere:
    'Alt sınıf, bir {tome} okunarak kazanılır; her sınıfın seçebileceği iki alt sınıf vardır. Kitabı {depth}. katın baş düşmanı {tengu} düşürür; istisnası aşağıda.',
  tomeBadge: 'İlk kez bir kitabı yerden almak, sınıfın ustalık rozetini kazandırır.',
  choices: 'Alt sınıflar: {first}, {second}.',
  gladiator:
    'Yalnızca yakın dövüş silahıyla isabet eden vuruşlar sayılır (çıplak el, asa ve menzilli silah sayılmaz). Kombonun {from}. vuruşundan itibaren her vuruş, zırhtan sonraki hasarının bir payını ek olarak verir: ilkinde {bonus}, sonraki her vuruşta {step} daha fazla. Sıradaki vuruş çok geç gelirse kombo kopar. Ayrıntılar: {combo}.',
  berserkerFury:
    'Can kaybettikten sonra canın, maksimum canının {share} kadarı ya da daha azıysa {fury} etkisi alırsın: yakın dövüş silahı, çıplak el ve menzilli silah hasarı × {factor} olur; can yeniden {share} üstüne çıkana kadar sürer. Bu alt sınıfı canın {share} ya da daha azken seçersen veya kahramanca atılma için ödenen can seni bu düzeye indirirse de aynı etkiyi alırsın.',
  berserkerSpeed:
    'Çevrendeki karelerde en az {from} yaratık varsa (dostlar dahil; oyunun metni “düşman” der) yakın dövüş saldırıları hızlanır: {from} yaratıkla süre {two} kısalır, her ek yaratıkla {each} daha kısalır, sekiz karenin hepsi doluyken {eight} kısalır. Fırlatma etkilenmez. Ayrıntılar: {speed}.',
  warlock:
    'Her deneyim kazandığında tetiklenir; bir {experience} ile kazanılan deneyim de dahil. Oyunun metni “düşman öldürdükten sonra” der, ama deneyim vermeyen bir öldürme hiçbir şey yapmaz. {first}–{every}. katlarda {min} can yeniler, sonraki her {every} katta {step} daha fazla, {from}. kattan itibaren {max}; ayrıca açlığı {hunger} tur geri alır.',
  battlemage:
    'Silah yuvasında bir asa gerekir. Hasar veren vuruş önce asaya {charge} şarj kazandırır, sonra asanın o anki şarj sayısını hasara ekler: boş asada {empty}, en fazla asanın şarj sınırı kadar (başlangıç asasında {cap}, yükseltmelerden sonra en fazla {most}). Dolu asa şarj kazanmaz; yükseltilmişse bir dayanıklılık puanı kaybeder.',
  battlemageMark: 'İsabet eden bir fırlatma da {sniper} gibi hedefi işaretler.',
  assassin:
    'Yakın dövüş saldırıları (çıplak el dahil) ve menzilli silahlar, seni fark etmemiş bir canavara ek hasar verir; daha sert bir vuruş daha fazlasını ekleyebilir: örneğin {damage} hasar verecek bir vuruş {min}–{max} ek hasar alır. Asa ateşlerken bu bonus yoktur. Bu ek hasarı almayanlar: {exempt}. Ayrıntılar: {surprise}.',
  freerunnerSpeed:
    'Çok aç değilken gücün zırhına yetiyorsa normal hızının {speed} katıyla hareket edersin.',
  freerunnerEvasion:
    'Aynı koşullarda, bir yere giderken sıyrılma × {evasion} olur; saldırmak ya da bir şey toplamak için yürümek de buna dahildir. Vurulmak yürüyüşü durdurur ve yeniden yürüyene kadar bonus kalkar. Yerinde dururken ya da bulunduğun yerden saldırırken bonus yoktur.',
  sniper:
    'Menzilli silahlar hedefin zırhını yok sayar. İsabet eden fırlatma hedefi, silahın normal saldırı süresinin {mark} katı boyunca işaretler; sonraki fırlatman yine işaretli hedefeyse normal sürenin yalnızca {half} kadarını alır. Herhangi bir yaratığa yaptığın sonraki fırlatma eski işareti tüketir. Yakın dövüş saldırıları, hayalet bıçaklar dahil, hiçbir şey kazanmaz.',
  wardenBark:
    'Uzun çimene ya da bir bitkiye basmak, maksimum canının üçte biri kadar (aşağı yuvarlanır) {barkskin} etkisi verir; bu değer zırha eklenir ve her tur bir azalır.',
  wardenLoot:
    'Bir bitki kim ya da ne tarafından tetiklenirse tetiklensin, tohum ({seed}) ve çiy damlası ({dew}) bırakabilir. Uzun çimen fazladan bir şey vermez.',
  allTitle: 'Tüm kahramanlarda ortak',
  growth:
    'Her seviye maksimum canı, isabeti ve sıyrılmayı artırır, gücü artırmaz. Miktarlar ve her seviyenin gerektirdiği deneyim için: {levels}.',
  cap: 'En yüksek seviye yoktur. {limit}. seviyenin üstüne çıkınca artık hiçbir canavar deneyim vermez; bir {experience} yine de seviye atlatır.',
  searching:
    'Aramak en fazla {distance} kare uzağa kadar kontrol eder ve orada gizli olanı her zaman bulur. Bir şey bulunmazsa {turns} tur sürer; bulunursa {long} tur sürebilir: bunun şansı {first}. seviyede {low}, {last}. seviyeden itibaren {high} ({rogue} için {rogueLow} ve {rogueHigh}). {ring} ile mesafe değişir. Yürürken fark etme: {noticing}.',
  regeneration: 'Çok aç değilsen her {turns} turda {health} can yenilersin. Ayrıntılar: {regen}.',
  strengthLinks: 'Güç: {potion} ile artar. İlgili bölümler: {short}, {damage}.',
  lowStrength: 'yetersiz güç',
  spareStrength: 'verdiğin hasar',
  comboLink: 'kombo tablosu',
  armorShared: 'Tüm sınıf zırhı yetenekleri',
  armorKit: 'Sınıf zırhı, {king} tarafından {depth}. katta düşürülen {kit} ile yapılır.',
  upgradingSection: '“Eşya yükseltme”',
  noticingSection: '“Gizli şeyleri fark etme”',
  levelsSection: '“Deneyim ve kahraman seviyeleri”',
  wandsLink: 'asalar sayfası',
} satisfies WikiTranslation<typeof en>;
