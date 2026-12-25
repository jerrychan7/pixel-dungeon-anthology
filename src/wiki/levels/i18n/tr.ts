import type { WikiTranslation } from '../../core/translations';
import type { en } from './en';

export default {
  statsNote:
    'Oda ve oyun geneli sayıları, üretilen {runs} oyundan alındı; bir kattaki şans, o katta en az bir tane olma şansıdır. Odalardaki, yerdeki ve dükkânlardaki eşyalar sayılır; canavarlardan düşen ganimet, uzun çimende bulunanlar ve canlandırılmış heykelin tuttuğu silah sayılmaz.',
  region: {
    '5': 'Lağımlar',
    '10': 'Hapishane',
    '15': 'Mağaralar',
    '20': 'Cüce Metropolü',
    '26': 'İblis Salonları',
  },
  bossFloor: 'Baş düşman katı: {boss}',
  shopFloor: 'Bu katta bir dükkân var.',
  lastFloor: 'Son kat. Canavar yok.',
  monsters: 'Canavarlar',
  startCount: 'Canavar sayısı',
  variant: 'Öldürülenin yerine gelen yeni canavar {chance} şansla nadir türden olur.',
  always: 'Bu katta her zaman bulunur:',
  maybe: 'Üretim kurallarına göre dağıtılır. Rastgele ganimet ve dükkânlar sayılmaz.',
  food: 'Her sıradan kata bir yiyecek tayını ya da etli börek konur (“Diyette” meydan okumasında onun yerine altın); patron katlarına konmaz.',
  people: 'Karakterler:',
  feeling: {
    CHASM: 'Uçurumlu kat',
    WATER: 'Su basmış kat',
    GRASS: 'Çimen bürümüş kat',
  },
  feelings:
    'İlk kat ve baş düşman katları dışında, bir kat her özel düzeni {chance} şansla alır (baş düşmandan hemen önceki kat asla uçurumlu olmaz; {depth}. katta yalnızca uçurumlu düzenin etkisi vardır):',
  view: 'Görüş mesafesi',
  viewCells: { one: '{n} kare', other: '{n} kare' },
  sale: 'Satılanlar',
  item: 'Eşya',
  saleRandom:
    'Ayrıca rastgele iksir ×{potions} ve rastgele parşömen ×{scrolls}. Tanımlanmamışken: iksir {potion}, parşömen {scroll}. Tanımlandıktan sonra fiyat türe göre değişir: iksirler {potionKnown}, parşömenler {scrollKnown}.',
  traps: 'Tuzaklar ve arazi',
  trapsIntro:
    'Tuzakların çoğu başta gizlidir. Bir tuzak bir kez işler. Havada süzülen hiç kimse (sen dahil) tuzakları tetiklemez, canavarlar da gizli tuzakları tetiklemez. Tuzağın üstüne fırlatılan eşya onu tetikler.',
  trap: {
    ToxicTrap:
      'Yayılan zehirli gaz salar; gaz, içindeki bağışık olmayan herkese her tur hasar verir. Maksimum can ve kat arttıkça hasar büyür. Kapalı kapı gazı tutar.',
    FireTrap: 'Ateş çıkarır. İçindeki herkes en fazla {turns} tur yanar.',
    ParalyticTrap:
      'Felç gazı salar. İçindeki bağışık olmayan herkes felç olur; gazda geçen her tur, süreyi yeniden {turns} tura çıkarır.',
    PoisonTrap: 'Üstüne basanı zehirler.',
    AlarmTrap:
      'Kattaki canavarları uyandırır ve tuzağa çeker. Canlandırılmış heykeller yerinde kalır.',
    LightningTrap:
      'Şu anki canının {share} kadarını götürür. Tam dolu olmayan her asan bir şarj kazanır.',
    GrippingTrap: 'Kanamaya yol açar ve {turns} tur sakatlar. Zırh kanamayı azaltır.',
    SummoningTrap:
      'Tuzağın çevresine canavar çağırır: {counts}. Baş düşman katlarında hiçbir şey yapmaz.',
  },
  gasNote:
    'Kata göre: tur başına zehirli gaz hasarı (seviyesi kat numarasına eşit bir savaşçı için), zehirlenme süresi (tur) ve zırhsızken kanama.',
  chasm:
    'Düşen kahraman bir sonraki kata iner, maksimum canının {share} kadarını kaybeder ve sakatlanır. Düşen canavarlar yok olur.',
  highGrass:
    'Biri üstünden geçince ya da üstüne eşya düşünce çimene dönüşür. Tohum şansı: {seed}; çiy damlası şansı: {dew}. {ring} ikisini de artırır; negatif seviyeli olanı ikisini de keser, “Kurak arazi” meydan okuması da öyle. Gardiyan burada ayrıca kabuk derili etkisi kazanır.',
  roomsNote:
    'Bunlar özel odalardır. Bir katta birkaç özel oda olabilir; her türden bir katta en fazla bir tane bulunur.',
  room: {
    SHOP: 'Dükkâncı, yere dizili malları satar ve senden eşya satın alır.',
    BLACKSMITH: 'Demircinin ateş tuzaklarıyla çevrili atölyesi; etrafta silah ya da zırh durur.',
    TREASURY:
      'Bir heykelin çevresinde altın. Hazine odalarının {chest} kadarında altın sandıklardadır; o zaman sandıklardan biri her zaman mimiktir.',
    ARMORY: 'Silah, zırh ya da bomba.',
    LIBRARY: 'Kitaplıklar, heykeller ve parşömenler.',
    LABORATORY: 'Bir simya kazanı ve iksirler.',
    VAULT:
      'Bir asa ya da yüzük. Kaide üstünde, kilitli sandıkta ya da yalnızca birini alabileceğin iki kristal sandıkta durur: her biri {each} şansla.',
    TRAPS:
      'Seninle ödül arasında zehirli gaz tuzakları ({toxic}), felç gazı tuzakları ({paralytic}) ya da uçurum ({chasm}) bulunur; baş düşmandan önceki katta uçurumun yerini yaratık çağırma tuzakları alır. Ödül {chest} şansla sandıktadır.',
    STORAGE: 'Çeşitli malzemeler.',
    MAGIC_WELL: 'Üç sihirli sudan birini içeren bir kuyu. Yalnızca bir kez işe yarar.',
    GARDEN:
      'Uzun çimen. Bahçelerin {jar} kadarında {honeypot} bulunur, diğerlerine {sungrass} ekilidir.',
    CRYPT: 'İçinde zırh olan bir mezar. Açılınca bir ya da birkaç {wraith} salar.',
    STATUE:
      'Bir sıra heykel ve silahını koruyan bir canlandırılmış heykel. Silahı almak için onu öldür.',
    POOL: 'Piranaların olduğu, su basmış bir oda; uzak uçtaki kaidede bir ödül var ve ödül {chest} şansla sandıktadır.',
    RAT_KING: 'Sıçan kralının sandık dolu hazinesi. Sandıklardan biri mimiktir.',
    WEAK_FLOOR:
      'Yaklaşık yarısı uçurumdur. Buradan atlamak ya da düşmek seni genellikle sonraki kattaki çukur odasına indirir.',
    PIT: 'Çürük zeminden düşünce indiğin yer. İskelet kalıntılarında anahtar ve biraz ganimet vardır; aralarında lanetli bir şey varsa bir hayalet çıkar.',
    ALTAR:
      'Uçurumla çevrili bir platformda kurban ateşi (baş düşmandan önceki katta uzun çimenle çevrili). Ateşe giren yaratık işaretlenir; işaretliyken ölmek kurban sayılır. Yeterince kurban bir ödül kazandırır.',
  },
  door: {
    LOCKED: 'Kilitli kapı.',
    BARRICADE: 'Barikat ya da kitaplıkla kapatılmış kapı.',
    HIDDEN: 'Gizli kapı; bulmak için ara.',
    PLAIN: 'Normal kapı, gizli olabilir.',
    OPEN: 'Normal kapı, asla gizli değil.',
    ALTAR: 'Yalnızca yanında normal bir oda varsa kapı olur ({chance}); gizli olabilir.',
    PIT: 'Dışarıdan kilitlidir. İçeri düşen çıkabilsin diye {key} içerideki iskelet kalıntılarındadır.',
  },
  provided: 'Bu katta ayrıca bir {item} bulunur.',
  vaultKey: 'Sandıklar için ayrıca bu katta bulunan {key} gerekir.',
  floorsSeen:
    'Katlar: {floors}; kat başına şans {chance}. Bir oyunda en az bir kez çıkma şansı {game}.',
  contents: 'İçindekiler',
  kindColumn: 'Tür',
  inRoom: 'Odada olma şansı',
  kind: {
    weapons: 'Silahlar',
    armor: 'Zırhlar',
    potions: 'İksirler',
    scrolls: 'Parşömenler',
    wands: 'Asalar',
    rings: 'Yüzükler',
    food: 'Yiyecek',
  },
  piles: 'Eşya yığını sayısı: {count}.',
  creatures: 'İçeridekiler:',
  count: 'Sayı: {count}.',
  containers: 'Kaplar:',
  heap: {
    CHEST: 'Sandık',
    MIMIC: 'Mimik',
    TOMB: 'Mezar',
    SKELETON: 'İskelet kalıntıları',
    LOCKED_CHEST: 'Kilitli sandık',
    CRYSTAL_CHEST: 'Kristal sandıklar',
  },
  water: {
    health:
      'İçince: canın tamamen dolar; zehir, sakatlık, güçsüzlük ve kanama biter, üstündeki eşyaların laneti kalkar ve açlığın geçer. İçine atılan bir {vial} dolar.',
    awareness:
      'İçince: kuşandığın silah, giydiğin zırh ve taktığın yüzükler tanımlanır, taşıdığın eşyalardan hangilerinin lanetli olduğunu öğrenirsin, kattaki gizli şeyler açığa çıkar ve {turns} tur boyunca eşyaları sezersin. İçine atılan eşya tanımlanır.',
    transmutation:
      'İçince: {turns} tur boyunca kahramanın kılık değiştirir. İçine atılan eşya aynı türden başka bir eşyaya dönüşür: silah, parşömen, iksir, yüzük, asa ya da tohum. Yükseltmeler korunur (asanın negatif seviyesi ise sıfırlanır).',
  },
  swapColumn: 'Attığın',
  resultColumn: 'Aldığın',
  swapNote:
    '{sword} ve menzilli silahlar değişmez. {upgrade} ile {enchant} birbirine dönüşür; {strength} ise {might} olur.',
  altarNeed: 'Sunulacak deneyim',
  altarWorth:
    'Kurban edilen her canavar, deneyiminin {times} katı sayılır. Seviyen, canavarın sana deneyim veremeyeceği kadar yükseldiyse hiç sayılmaz. İşaret {turns} tur sürer ve ateşte kaldıkça yenilenir; ateşte biri dururken diğer canavarlar oraya gelir. Kahraman işaretliyken ölürse o da kurban sayılır.',
  altarReward: 'Ödül: {item}.',
  altarMark:
    'Ateşte durunca işaretlenirsin. İşaretliyken yakın dövüş saldırısıyla (çıplak elle de) ya da menzilli silahla vurduğuna işaret geçer, ama asa ateşlemekle geçmez. Ayrıntılar: {mark}.',
  altarAfter:
    'Ödülden sonra ateş söner ve yeni işaret koymaz. Süresi dolmamış işaretler işlemeye devam eder: öldüğünde sana hâlâ deneyim veren her işaretli canavar bir {item} daha kazandırır. Ödülden sonra kayıtlı oyunu yükler ya da kattan ayrılırsan sonraki parşömen artık buraya düşmez ve genellikle ona ulaşılamaz.',
  respawnTitle: 'Yeni canavarlar ve gece',
  respawn:
    'Zindan {day} turda bir bulunduğun katı denetler: canavar sayısı sınırın altındaysa görüş alanının dışında, normal bir odada bir canavar daha belirir ve dolaşır. Sınır her denetimde, katın canavar sayısıyla aynı aralıktan yeniden seçilir. Özel odalardaki canavarlar ve karakterler de bu sınıra sayılır.',
  respawnNone: 'Şu katlarda yeni canavar çıkmaz: {floors}.',
  night:
    'Gece olup olmadığı bir kata her girişinde belirlenir (kayıtlı oyuna devam etmek dahil): cihazının saatine göre henüz sabah {hour} olmadıysa gecedir ve o katta kaldığın sürece öyle kalır. Gece denetim {night} turda bir yapılır, baş düşmanı olmayan bir kata girince uyarılırsın, öldürdüklerin ayrıca bir rozet için sayılır ve döndüğün yeryüzü gece haliyle gösterilir.',
  respawnAmulet:
    '{amulet} eline geçtikten sonra gece aralığı günün her saatinde geçerlidir ve yeni canavarlar bulunduğun yere yönelir.',
  torch: 'Yanan meşale görüş mesafeni en az {cells} kareye çıkarır.',
  usualView:
    '“{challenge}” meydan okuması olmadan çoğu katta görüş mesafesi {cells} karedir; daha kısa olan katlarda bu belirtilir.',
  questSure: '{npc} bir oyunda bir kez, {floors}. katlardan birinde ortaya çıkar.',
  questMostly:
    '{npc} {floors}. katlardan en fazla birinde ortaya çıkar; bir oyunda bulunma şansı {chance}.',
  noSpawn:
    'Bu kata, normal bir kata verilen yiyecek ve diğer eşyalar konmaz. Burada çıkması gerekenler kaybolur.',
  floorsMostly: 'Şu katlarda çok daha sık: {floors} ({chance}).',
  goods: 'Mallar ve fiyatlar her dükkân katının altında listelenir: {floors}.',
  dewVial: '{item}: her oyunda tam bir tane, {floors}. katlardan birinde.',
  bossExit: 'Çıkış kilitlidir; baş düşman onu açan bir {key} düşürür.',
  priceHead: 'Fiyat (tanımlanmamış / tanımlanmış)',
  mustHave:
    'Depo, çukur odası, tuzak odası ve havuzda kata konması zorunlu olan şeyler bulunabilir (anahtar, yiyecek, Güç İksiri, Yükseltme Parşömeni vb.); kütüphaneye bunlardan yalnızca parşömenler, laboratuvara yalnızca iksirler konur.',
  shopPeople: 'İçeridekiler: {keeper}; {depth}. katta {imp}.',
  gardenShadows: 'Görüş alanında düşman yokken ışıkta durmak {shadows} etkisi verir.',
  rulesTitle: 'Hepsi için geçerli kurallar',
  floorsColumn: 'Katlar',
  regionColumn: 'Bölge',
  totalsNote: 'Örnek oyunlarda her bölgede üretilen ortalama Efsunlama Parşömeni sayısı.',
  startNote:
    'Canavar sayısı, kata vardığında orada olan canavarların sayısıdır; özel odalardakiler hariç. Öldürülenlerin yerine zamanla yenisi gelir.',
  variantNames: 'Nadir türler: {names}',
  trapFloors: 'Katlar: {floors}.',
  summonOne: '{count} ({chance})',
  rule: {
    locked: 'Kilitli kapı, aynı katta bulunan {key} ile açılır.',
    door: 'Gizli kapı şansı: {first}. katta yok; {rising}. katlarda {early} ile başlayıp {last} değerine yükselir; {fixed}. kattan itibaren {later}. {depth}. kattaki dükkânın kapısı asla gizli olmaz.',
    barricade: 'Barikatlar ve kitaplıklar yakılarak açılır: aynı kata bir {item} konur.',
  },
  usualFloors: 'Aksi belirtilmedikçe bir oda şu katlarda çıkabilir: {floors}.',
  floorsUsual: 'Kat başına şans {chance}; bir oyunda en az bir kez çıkma şansı {game}.',
  quantity: 'Adet',
  from: {
    fireTrap: 'Ateş tuzağı',
    paralyticTrap: 'Felç gazı tuzağı',
    fire: 'Ateş',
    paralyticGas: 'Felç gazı',
    confusionGas: 'Sersemletici gaz',
    freezing: 'Donma',
    web: 'Örümcek ağı',
    regrowth: 'Yeniden büyüyen bitkiler',
    foliage: 'Bahçenin ışığı',
    sacrificialFire: 'Kurban ateşi',
    poisonTrap: 'Zehirli dart tuzağı',
    grippingTrap: 'Yakalayıcı tuzak',
    chasm: 'Uçuruma düşmek',
    highGrass: 'Uzun çimeni çiğnemek',
    wardenOnly: 'Yalnızca gardiyan',
    transmutationWell: 'Dönüşüm kuyusu',
  },
} satisfies WikiTranslation<typeof en>;
