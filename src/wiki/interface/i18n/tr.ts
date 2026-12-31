import type { WikiTranslation } from '../../core/translations';
import type { en } from './en';

export default {
  screen: {
    intro: 'Ekrandaki her şey nedir, dokununca ne olur.',
    alt: 'Parçaları numaralanmış zindan ekranı. Aşağıdaki liste her numarayı açıklar.',
  },
  head: {
    parts: 'Ekranın bölümleri',
    more: 'Yalnızca bazen görünenler',
    icons: 'Simgeye göre bul',
    marks: 'Haritadaki işaretler',
    numbers: 'Yükselen yazıların renkleri',
    messageColors: 'Mesajların renkleri',
    tap: 'Haritaya dokunmak',
    gestures: 'Dokunmatik',
    mouse: 'Fare',
    keyboard: 'Klavye',
    aiming: 'Hızlı yuvadan fırlatma ve ateşleme',
    stopping: 'Durma, dinlenme ve devam etme',
    camera: 'Görünümü kaydırma ve yakınlaştırma',
    notAvailable: 'Bu oyunda olmayanlar',
    bag: 'Sırt çantası',
    itemSlot: 'Eşyanın üstündeki sayılar ve renkler',
    item: 'Eşya penceresi',
    wikiLink: 'Pencerelerdeki Wiki düğmesi',
    gameMenu: 'Oyun menüsü',
    settings: 'Ayarlar',
    title: 'Ana menü',
    chooseHero: 'Kahraman seçimi',
    rankings: 'Sıralama',
    badges: 'Rozetler',
  },
  next: {
    controls: 'Sıradaki: {page}',
  },
  name: {
    hero: 'Portre',
    compass: 'Pusula',
    level: 'Seviye',
    experience: 'Deneyim çubuğu',
    statusIcons: 'Etki simgeleri',
    depth: 'Kat numarası',
    keys: 'Anahtarlar',
    menu: 'Menü',
    enemies: 'Görünen düşmanlar',
    pickup: 'Topla',
    resume: 'Devam et',
    attack: 'Saldır',
    messages: 'Mesajlar',
    wait: 'Bekle',
    search: 'Ara',
    examine: 'İncele',
    backpack: 'Sırt çantası',
    secondQuickslot: 'İkinci hızlı yuva',
    quickslot: 'Hızlı yuva',
    busy: 'Meşgul',
    prompt: 'Yönerge çubuğu',
    cancel: 'İptal',
    gold: 'Altın',
    banners: 'Büyük yazılar ve bildirimler',
    crosshair: 'Nişangâh',
    asleep: 'Uyuyor',
    alert: 'Seni fark etti',
    targetHealth: 'Baş üstündeki can çubuğu',
    searched: 'Aranmış kare',
    fog: 'Karanlık ve loş kareler',
    'tab-backpack': 'Sırt çantası sekmesi',
    'tab-seeds': 'Tohum kesesi sekmesi',
    'tab-scrolls': 'Parşömen kabı sekmesi',
    'tab-wands': 'Asa kılıfı sekmesi',
    'tab-keys': 'Anahtarlık sekmesi',
    'journal-depth': 'Günlükteki kat',
    'title-settings': 'Ana menüdeki ayarlar',
    exit: 'Geri dön veya çık',
    'challenges-off': 'Meydan okumalar, hiçbiri açık değil',
    'challenges-on': 'Meydan okumalar, açık olan var',
    starving: 'Çok aç',
  },
  part: {
    hero: 'Kahramanının şu anki görünümü; zırha göre değişir. Can çok azalınca kızarır ve kan damlatır. Kahraman penceresini açmak için dokun.',
    compass:
      'Görünümün ortasına göre aşağı inen merdivenin yönünü gösterir. Merdiveni gördükten sonra veya bir Sihirli Haritalama Parşömeni onu açığa çıkarınca belirir.',
    level: 'Kahramanının seviyesi.',
    experience: 'En üstteki ince çizgi. Dolunca seviye atlarsın.',
    health: 'Canın. Burada sayı yazmaz; kahraman penceresinde yazar.',
    statusIcons:
      'Kahramanını şu anda etkileyen şeyler. Ne kadar süre kaldığı gösterilmez. Adları kahraman penceresinin “{tab}” sayfasındadır.',
    depth: 'Bulunduğun kat.',
    keys: 'Bu kata ait kaç demir anahtar taşıdığın. Diğer anahtarlar burada sayılmaz; sırt çantasına bak.',
    menu: 'Oyun menüsünü açar.',
    enemies:
      'Kaç düşman gördüğün, uyuyanlar dahil. Her dokunuş görünümü sıradaki düşmana kaydırır ve başının üstüne can çubuğu koyar; çubuk zaten ondaysa dokunmak çubuğu kaldırır.',
    pickup: 'Ayağının altında bir şey var. Almak veya açmak için dokun.',
    resume:
      'Oyun kahramanını durdurunca belirir, örneğin görüş alanına yeni bir düşman girince. Devam etmek için dokun. Kendi dokunuşunla durdurursan belirmez.',
    attack:
      'Gösterilen canavara saldırır; o canavar kahramanının yanındadır. Yanında birkaç canavar varsa biri rastgele seçilir; yanından ayrılana veya sen başkasına vurana kadar o kalır.',
    messages:
      'Az önce olanlar. Yeni satırlar eskileri dışarı iter ve geriye kaydıramazsın. Resimde mesaj yok.',
    wait: 'Bir tur geçirmek için dokun. Canın dolana, çok acıkana, yaralanana veya görüş alanına yeni bir düşman girene kadar dinlenmek için basılı tut.',
    search: {
      one: 'Kahramanının çevresinde gizli kapı, tuzak ve nesne arar. Menzilde ve görüş alanında olan her zaman bulunur. En az {n} tur sürer.',
      other:
        'Kahramanının çevresinde gizli kapı, tuzak ve nesne arar. Menzilde ve görüş alanında olan her zaman bulunur. En az {n} tur sürer.',
    },
    examine: 'Buna, sonra bir kareye dokun: orada ne olduğunu okursun. Tur harcamaz.',
    backpack:
      'Sırt çantasını açmak için dokun. İksir ve parşömen kataloğunu açmak için basılı tut.',
    secondQuickslot:
      'Oyun içindeki ayarlardan aç. Boş kalırsa, oyundan çıkıp devam ettiğinde yine kapalı olur.',
    quickslot:
      'İçindeki eşyayı kullanır. Boşsa veya eşya tükendiyse, dokununca bir eşya seçersin. Değiştirmek için basılı tut.',
    busy: 'Portrenin altında dönen noktalar kahramanının meşgul olduğunu gösterir; araç çubuğu soluklaşır ve tepki vermez.',
    prompt: 'Bir kare seçmen gerektiğinde belirir ve ne için olduğunu söyler. Çarpı iptal eder.',
    gold: 'Altının değişince miktar sırt çantası düğmesinin üstünde kısa bir süre görünür. Topladığın şeyler o düğmeye uçar.',
    banners:
      'Büyük yazılar bir baş düşmanın yenildiğini ve oyunun bittiğini bildirir; sonuncusunun altındaki düğme yeni oyun başlatır. Rozet kazanınca da büyük yazı çıkar. Oyun kaydedilemezse durum çubuğunun altında bildirilir.',
  },
  mark: {
    asleep: 'Canavarın üstünde: uyuyor. Kahramanının üstünde: dinleniyor.',
    alert:
      'Canavar az önce bir şey fark etti: kahramanını gördü veya bir ses onu çekti. İşaret, canavara sıra gelince kaybolur.',
    targetHealth:
      'Yeşil kısım kalan candır. Yakından vurduğun, bir şey fırlattığın, asa ateşlediğin veya düşman düğmesiyle seçtiğin canavarda belirir. Aynı anda yalnızca bir canavarda olur.',
    crosshair: 'Hızlı yuva bu canavara nişan alıyor.',
    searched: 'Az önce aradığın kareler mavi yanıp söner.',
    fog: 'Siyah: gidilmemiş ve bilinmiyor. Loş: gidilmiş ama görüş alanı dışında; oradaki canavarlar gösterilmez. Loş ve mavimsi: gidilmemiş, ama bir Sihirli Haritalama Parşömeni açığa çıkarmış.',
    noLost:
      'İzini kaybeden canavar için bir işaret yoktur. Ne yaptığını görmek için {button} düğmesini kullan.',
  },
  numbers: {
    intro: 'Başların üstünde yükselen yazılar:',
  },
  floating: {
    default: 'Beyaz: bekleme ve arama.',
    positive: 'Yeşil: can yenileme, deneyim, yeni seviye ve iyi etkiler.',
    neutral: 'Sarı: sıyrılınan veya engellenen saldırı ve toplanan altın.',
    warning:
      'Turuncu: geriye canın yarısından fazlasını bırakan hasar. Renk vuruşun ne kadar sert olduğunu değil, ne kadar can kaldığını söyler.',
    negative: 'Kırmızı: geriye canın yarısını veya daha azını bırakan hasar ve kötü etkiler.',
  },
  log: {
    info: 'Beyaz: sıradan bir olay.',
    positive: 'Yeşil: iyi bir şey.',
    warning: 'Turuncu: uyarı.',
    negative: 'Kırmızı: kötü bir şey.',
    highlight: 'Sarı: dikkat etmen gereken bir şey.',
  },
  controls: {
    intro: 'Dokunarak, fareyle ve klavyeyle neyin nasıl yapılacağı.',
  },
  tap: {
    intro:
      'Bir kareye dokun veya tıkla. Duruma uyan ilk satır kahramanının ne yapacağını belirler:',
    pot: 'Simya kazanı: görüyorsan iksir yapmak için hemen bir tohum seçersin; görmüyorsan önce ona doğru yürür.',
    char: 'Gördüğün bir yaratık: canavarsa saldırır; görev veren veya dükkâncıysa yanına gidip konuşur.',
    heap: 'Gördüğün bir eşya: oraya gider ve onu alır, satın alır veya açar; ayağının altında olsa bile.',
    door: 'Kilitli kapı: oraya gider ve kilidi açar.',
    stairs:
      'Merdiven: oraya gider ve başka bir şey sormadan çıkar veya iner. İlk kattaki yukarı çıkan merdiven yalnızca muskayı taşıyorsan dışarı çıkarır.',
    else: 'Diğer her şey: oraya yürür. Siyah, bilinmeyen karelere gidilemez. Yanındaki uçurum önce atlamak isteyip istemediğini sorar.',
    busy: 'Kahramanın zaten bir şey yapıyorken herhangi bir yere dokunmak onu yalnızca durdurur.',
  },
  col: {
    want: 'İstediğin',
    how: 'Yapman gereken',
  },
  want: {
    walk: 'Yürümek, saldırmak, toplamak, açmak',
    pan: 'Görünümü kaydırmak',
    zoom: 'Haritayı yakınlaştırmak',
    hold: 'Düğmeye uzun basmak',
    stop: 'Kahramanının yaptığını durdurmak',
    close: 'Pencereyi kapatmak',
    menu: 'Menüyü açmak',
    bag: 'Sırt çantasını açmak',
    focus: 'Düğmeler arasında gezmek',
  },
  how: {
    tapCell: 'Kareye dokun',
    clickCell: 'Kareye tıkla',
    noKeys: 'Yapılamaz; yalnızca araç çubuğu ve yan düğmeler çalışır',
    dragFinger: 'Tek parmakla sürükle',
    dragMouse: 'Fare tuşunu basılı tutup sürükle',
    pinch: 'İki parmağınla kıstır veya aç',
    zoomButtons: 'Ayarlardaki yakınlaştırma düğmelerini kullan',
    holdFinger: { one: '{n} saniye basılı tut', other: '{n} saniye basılı tut' },
    holdMouse: {
      one: '{n} saniye basılı tut veya sağ tıkla',
      other: '{n} saniye basılı tut veya sağ tıkla',
    },
    shiftEnter: 'Düğme odaktayken Shift ve Enter tuşlarına bas',
    tapAnywhere: 'Haritada herhangi bir yere dokun',
    clickAnywhere: 'Haritada herhangi bir yere tıkla',
    esc: 'Esc tuşuna bas',
    tapOutside: 'Dışına dokun',
    clickOutside: 'Dışına tıkla',
    menuButton: 'Menü düğmesine dokun',
    clickMenuButton: 'Menü düğmesine tıkla',
    escMenu: 'İptal edilecek bir şey yokken Esc tuşuna bas',
    bagButton: 'Sırt çantası düğmesine dokun',
    clickBagButton: 'Sırt çantası düğmesine tıkla',
    menuKey: 'Bağlam menüsü tuşuna bas: en son baktığın çantayı açar, yeniden basınca kapatır',
    tab: 'Tab veya Shift ile Tab tuşlarını kullan; Enter veya Boşluk düğmeye basar. Sekmelerde ok tuşlarını, Home ve End tuşlarını kullan',
  },
  android:
    "Tarayıcı destekliyorsa Android'in geri hareketi veya düğmesi Esc gibi çalışır. iPhone'da geri kaydırmak sayfadan çıkarır.",
  closableWhere:
    'Birkaç soruya yanıt vermek zorunludur: dışına dokunmak veya Esc bu pencereleri kapatmaz.',
  longPressWhere:
    'Uzun basma yalnızca bekleme, sırt çantası ve hızlı yuva düğmelerinde ve sırt çantasındaki eşyalarda vardır.',
  aiming: {
    first:
      'Hızlı yuvada menzilli silah veya asa varken nişan almak için yuvaya bir kez dokun. Vurulabilecek görünür bir düşman varsa yuvada ve o düşmanın üstünde nişangâh belirir.',
    second:
      'Ona fırlatmak veya ateşlemek için yuvaya yeniden dokun ya da bir kareye kendin dokun. Nişangâh yoksa bir kare seçmen gerekir.',
    which:
      'Son hedef hâlâ vurulabiliyorsa korunur; yoksa vurulabilen ilk düşman seçilir, bu her zaman en yakını değildir.',
    cancel: 'Vazgeçmek için yönerge çubuğundaki çarpıya dokun veya Esc tuşuna bas.',
  },
  stopping: {
    text: 'Görüş alanına yeni bir düşman girince kahramanın kendiliğinden durur; sonra {button} düğmesiyle devam edilir. Dokunmak veya Esc de onu durdurur.',
    rest: 'Dinlenmek için {button} düğmesini basılı tut. Bu sırada kahramanının üstünde “Zz” görünür.',
    windows:
      'Pencere açıkken oyun duraklamaz. Uzun bir yol yürüyen kahraman merdivenden inse bile yürümeyi sürdürür; pencere ise açıldığı andaki durumu gösterir.',
  },
  camera: {
    text: 'Sürükledikten veya iki parmakla yakınlaştırdıktan sonra görünüm kahramanını izlemeyi bırakır; bir adım atılınca yeniden izler. Harita iki parmakla veya ayarlardaki düğmelerle yakınlaştırılabilir.',
  },
  no: {
    bossBar:
      'Baş düşmanların ayrı bir can çubuğu yoktur; çubukları her canavarınki gibi başlarının üstündedir.',
    turns: 'Etkilerin kaç tur daha süreceği gösterilmez.',
    minimap: 'Küçük harita yoktur; etrafa bakmak için görünümü sürükle.',
    keys: 'Klavye kahramanını yürütemez; arama veya beklemeye atanmış harf tuşu yoktur. Fare tekerleği yakınlaştırmaz. Oyun kumandaları desteklenmez.',
    tooltips: 'Düğmenin üstünde fareyi bekletmek ipucu göstermez.',
    scrollback: 'Eski mesajlara geri kaydırılamaz.',
  },
  windows: {
    intro: 'Sırt çantasındaki sayıların anlamı ve her pencere ile menüde neler olduğu.',
  },
  bag: {
    text: 'İlk dört yer silah, zırh ve iki yüzüktür; boş yerlerde o eşyanın şekli görünür. Son yerde altının durur. Sahip olduğun kese, kap, kılıf ve anahtarlıklar sekme ekler.',
    hold: 'Hızlı yuvaya konabilen bir eşyayı ilk yuvaya koymak için basılı tut; sırt çantası kapanır.',
  },
  slot: {
    alt: 'Dört yerinde birer numara olan bir eşya.',
    quantity:
      'Adet; asanın kalan ve en fazla şarj sayısı (bilinmiyorsa soru işareti); çiy şişesinin doluluğu; anahtarın ait olduğu kat.',
    strength:
      'Silahın veya zırhın güç gereksinimi. Önünde iki nokta varsa kesindir ve gücün yetmiyorsa kırmızıdır; turuncu ve soru işaretliyse yalnızca o tür için olağan değerdir.',
    level:
      'Yükseltme seviyesi: sıfırın üstündeyse yeşil, altındaysa kırmızı, eşya kırıksa turuncu. Sıfırda bir şey yazmaz; lanetli olduğu biliniyorsa yazar.',
    durability:
      'Üç küçük kare dayanıklılığı gösterir: yeşil kare ne kadar azsa eşya o kadar aşınmıştır. Seviye bilinmiyorken çizilmez.',
    equipped: 'Daha açık arka plan: eşya kuşanılmış.',
    unidentified: 'Mor: tanımlanmamış.',
    cursed: 'Kırmızı: lanetli olduğu biliniyor.',
    faded: 'Soluk simge ve sayılar: şu anda seçilemez.',
  },
  item: {
    text: 'Adın rengi yükseltme seviyesinin rengidir, altındaki çubuk dayanıklılıktır. Düğmeler yapabileceklerindir; sarı olan, hızlı yuvanın bu eşyayla yaptığı şeydir.',
  },
  hero: {
    text: 'Güç, can, deneyim, toplanan altın ve inilen en derin kat; ikinci sayfada üstündeki etkiler listelenir. Buradan şunlar açılır: {catalogue}, {journal}.',
  },
  catalogue: {
    text: 'Tüm iksirler ve parşömenler. Bilinenler görünüşüyle gösterilir ve dokununca açılır; taşıdıklarında adet yazar ve buradan kullanılabilir. Bilinmeyenlerin adının yanında soru işareti vardır ve bunlar açılamaz.',
    busy: 'Kahramanın meşgulken buradan açılan eylem düğmeleri hiçbir şey yapmaz.',
  },
  journal: {
    text: 'Bulduğun kuyuların, simya kazanlarının, bahçelerin, heykellerin, kurban ateşlerinin ve görev verenlerin hangi katta olduğu; bulunduğun kat vurgulanır. Tükenen veya işi biten kayıt silinir. Dükkânlar listelenmez.',
  },
  examine: {
    text: 'Canavarın açıklaması, canı, etkileri ve şu anda ne yaptığı görünür. Kendi kahramanın, kahraman penceresini açar. Başka yerlerde eşyanın, bitkinin veya zeminin açıklamasını okursun. Görüş alanı dışında yalnızca zemin açıklanır, gidilmemiş yerler ise bilinmez.',
  },
  wikiLink: {
    text: 'Eşya, canavar, bitki veya bazı zemin türleriyle ilgili pencerelerde (katalogdan açtıkların dahil), Wiki o şeyi anlatıyorsa başlık satırının sağ ucunda küçük gri bir Wiki düğmesi bulunur. O maddeyi yeni sekmede açar; oyunun olduğu yerde kalır.',
    unknown:
      'Tanımlamadığın iksir, parşömen, asa veya yüzükte yalnızca o türün sayfasını açar. Sandıklarda, mezarlarda, iskelet kalıntılarında ve henüz bulmadığın tuzak veya kapılarda düğme yoktur. Dükkânın alış ve satış pencerelerinde de yoktur; satıştaki malları incelerken ise vardır.',
  },
  menu: {
    settings: 'Ayarları açar.',
    challenges: 'Bu oyunun meydan okumalarını gösterir; yalnızca açık olan varsa bulunur.',
    wiki: "Bu Wiki'yi yeni sekmede açar.",
    start: 'Yeni oyun başlatır; yalnızca kahramanın öldükten sonra.',
    rankings: 'Sıralamayı açar; yalnızca kahramanın öldükten sonra.',
    mainMenu: 'Ana menüye çıkar. Oyun kaydedilir.',
    return: 'Menüyü kapatır.',
  },
  settings: {
    inGame: 'Oyun içinde:',
    title: 'Ana menüde:',
  },
  set: {
    zoomOut: 'Haritayı küçültür.',
    defaultZoom: 'Olağan boyuta döner.',
    zoomIn: 'Haritayı büyütür.',
    scaleUp: 'Arayüzü bir boy büyük çizer.',
    immersive: 'Tam ekran. Tarayıcı yapamıyorsa listede yer almaz.',
    music: 'Müziği açar veya kapatır.',
    sound: 'Ses efektlerini açar veya kapatır.',
    brightness: 'Zindanı daha parlak yapar.',
    quickslot: 'İkinci hızlı yuvayı gösterir.',
    language: 'Oyunun dilini değiştirir.',
    agent:
      'Tarayıcınızdaki bir yapay zekânın oyunu görüp oynayabileceğini belirler. Siz kapatmadıkça açıktır.',
  },
  title: {
    text: "Dört seçenek: {play}, {rankings}, {badges} ve {about}. Üst köşelerin birinde {settings}, dil düğmesi ve bu Wiki'yi yeni sekmede açan {wiki} düğmesi bulunur; diğer köşedeki ok sitenin ana sayfasına döner.",
  },
  choose: {
    text: 'Bir sınıfı seçmek için dokun, hakkındaki bilgileri okumak için yeniden dokun. Her sınıfın kendi kayıtlı oyunu vardır ve yeni oyun başlatmak onu siler. Meydan okumalar düğmesi bir oyun kazandıktan sonra çalışır. Bazı sınıfların önce kilidi açılmalıdır. İlk kez yeni oyun başlattığında siyah bir sayfada bir hikâye gösterilir; zindana girmek için onu kapat.',
  },
  rankings: {
    text: 'Skora göre en iyi oyunlar, her biri bir satır; en son oyunun arkasında bir ışıltı olur. Bir oyunun sayılarını, kuşanılan eşyaları ve o oyunda kazanılan rozetleri görmek için satırına dokun.',
  },
  badges: {
    text: 'Aldığın rozetler başta gelir; nasıl aldığını okumak için birine dokun. Diğerleri gridir ve açılamaz.',
  },
  pages: {
    back: 'Bu sayfalarda köşedeki ok geri döner, Esc de öyle. Ana menüde Esc yalnızca pencereleri kapatır.',
  },
  button: {
    symbol: '{symbol} ({name})',
  },
  see: 'Ayrıntılar: {page}',
} satisfies WikiTranslation<typeof en>;
