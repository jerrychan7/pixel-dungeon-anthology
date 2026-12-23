// Türkçe。取用次序：shattered-pixel-dungeon（提交 0fbf411d7）、remixed-dungeon（提交 b2a2e03d4）（均为 GPLv3）。
// 每一条取自哪里见同目录的 tr.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Mob: {
    died: 'Uzakta bir şeyin öldüğünü duydun',
    description: 'Gerçek açıklama yakında gelecek!',
    yell: '{name}: "{line}" ',
    exp: '{exp}DP',
  },
  Sleeping: { status: '{name} uyuyor' },
  Wandering: { status: '{name} geziniyor' },
  Hunting: { status: '{name} avlanıyor' },
  Fleeing: { status: '{name} kaçıyor' },
  Passive: { status: '{name} pasif' },
  Acidic: { name: 'asidik akrep' },
  Albino: { name: 'albino sıçan' },
  Bandit: { name: 'çılgın haydut' },
  Bat: {
    name: 'vampir yarasa',
    defenseVerb: 'kaçınma',
    desc: 'Mağara kubbelerinin bu çevik ve inatçı sakinleri, her başarılı saldırılarında canlarını yenileyerek kendilerinden çok daha büyük rakipleri yenebilir.',
  },
  Brute: {
    name: 'gnoll zorbası',
    desc: 'Zorbalar tüm gnollerin en iri, en güçlü ve en dayanıklı olanlarıdır. Ağır yaralandıklarında çılgına döner ve düşmanlarına daha da büyük hasar verirler.',
    enraged: '{name} öfkeden deliye döndü!',
    enragedStatus: 'çılgına döndü',
  },
  Crab: {
    name: 'lağım yengeci',
    defenseVerb: 'savuşturma',
    desc: 'Bu devasa yengeçler lağımlarda besin zincirinin tepesindedir. Aşırı hızlıdırlar ve kalın dış iskeletleri ağır darbelere dayanabilir.',
  },
  CursePersonification: {
    name: 'lanetin vücut bulmuş hali',
    desc: 'Bu yaratık üzgün hayalete benziyor, ama içinde karanlık dönüp duruyor. Yüzünde umutsuz bir ifade var.',
  },
  DM300: {
    name: 'DM-300',
    desc: 'Bu makine birkaç yüzyıl önce Cüceler tarafından yapıldı. Sonradan Cüceler makinelerin yerine golemleri, elementalleri ve hatta iblisleri kullanmaya başladı. Bu, sonunda uygarlıklarını çöküşe sürükledi. DM-300 ve benzeri makineler genellikle inşaat ve madencilikte, bazen de şehir savunmasında kullanılırdı.',
    otherName: 'DM-350',
    repairs: 'DM-300 kendini onardı!',
    missionFailed: 'Görev başarısız. Kapanıyor.',
    unauthorised: 'Yetkisiz personel tespit edildi.',
  },
  Elemental: {
    name: 'ateş elementali',
    desc: 'Gezgin ateş elementalleri daha büyük varlıkları çağırmanın bir yan ürünüdür. Doğaları gereği en güçlü iblisbilimciler tarafından bile kontrol edilemeyecek kadar kaotiktirler.',
  },
  Eye: {
    name: 'kötü göz',
    desc: 'Bu iblisin diğer adlarından biri "nefret küresi"dir, çünkü bir düşman gördüğünde ölüm bakışını pervasızca kullanır, çoğu zaman müttefiklerine aldırmaz ve onları da yaralar.',
    deathgaze: '{name} ölüm bakışı seni öldürdü...',
  },
  FetidRat: {
    name: 'pis kokulu sıçan',
    defenseVerb: 'kaçınma',
    desc: 'Bu keseli sıçan sıradan olanlardan çok daha iri. Etrafını pis kokulu bir bulut sarmış.',
  },
  Gnoll: {
    name: 'gözcü gnoll',
    desc: 'Gnoller sırtlana benzeyen insansılardır. Lağımlarda ve zindanlarda yaşar, zaman zaman yeryüzünü yağmalamaya çıkarlar. Gözcü gnoller sürünün sıradan üyeleridir; zorbalar kadar güçlü, şamanlar kadar zeki değillerdir.',
  },
  Golem: {
    name: 'golem',
    defenseVerb: 'engelleme',
    desc: 'Cüceler mekanik bilgilerini yeni edindikleri element bağlama gücüyle birleştirmeye çalıştı. Golemlerin mekanik bedenlerine "ruh" olarak toprak ruhlarını yerleştirdiler; bunların en kolay denetlenen ruhlar olduğuna inanılıyordu. Buna rağmen ayindeki en küçük hata bir felakete yol açabiliyordu.',
  },
  Goo: {
    name: 'Goo',
    desc: 'Goo hakkında pek az şey bilinir. Belki bir yaratık bile değildir; lağımlardaki maddelerin birikip az da olsa özgür irade kazanmış bir yığını olabilir.',
    spawnName: "Goo'nun yavrusu",
    pumping: 'Goo kendini şişiriyor!',
    glurp: 'gluk... gluk...',
    glurpGlurp: 'GLUK-GLUK!',
  },
  King: {
    name: 'Cüce Kralı',
    defenseVerb: 'savuşturma',
    desc: 'Cücelerin son kralı, yaşam ve ölüm süreçlerine dair derin bilgisiyle tanınırdı. Saray halkını, onlara ebedî gençlik vermesi beklenen bir ayine katılmaya ikna etti. Sonunda ebedî gençliğe yalnızca kendisi kavuştu; üstüne bir de ölümsüzler ordusu kazandı.',
    otherName: 'ölümsüz Cüce Kralı',
    cannotKill: 'Beni öldüremezsin, {hero}... Ben... ölümsüzüm...',
    arise: 'Kalkın, köleler!',
    howDare: 'Ne cüretle!',
  },
  Undead: {
    name: 'ölümsüz cüce',
    defenseVerb: 'engelleme',
    desc: "Cüce Kralı'nın iradesiyle dirilen bu ölümsüz cüceler onun saray halkındandı. Şaşırtıcı derecede gür sakallı iskeletler gibi görünürler.",
  },
  Mimic: {
    name: 'mimik',
    desc: 'Mimikler istedikleri şekle girebilen büyülü yaratıklardır. Zindanlarda neredeyse her zaman hazine sandığı kılığını seçerler, çünkü bir maceracıyı nasıl çekeceklerini bilirler.',
  },
  Monk: {
    name: 'cüce keşiş',
    defenseVerb: 'savuşturma',
    desc: 'Bu keşişler kendilerini şehirlerinin sırlarını tüm yabancılardan korumaya adamış fanatiklerdir. Zırh da silah da kullanmaz, yalnızca yakın dövüş sanatına güvenirler.',
    disarm: '{name} silahını elinden düşürdü: {weapon}!',
  },
  Piranha: {
    name: 'dev pirana',
    desc: 'Bu etçil balıklar yeraltı göllerinin doğal sakinleri değildir. Su basmış hazine odalarını korumak için özel olarak yetiştirildiler.',
  },
  Rat: {
    name: 'keseli sıçan',
    desc: 'Keseli sıçanlar lağımların saldırgan ama epey zayıf sakinleridir. Yalnızca kalabalık olduklarında tehlikeli olabilirler.',
  },
  Scorpio: {
    name: 'akrep',
    desc: 'Örümceğe benzeyen bu devasa iblis yaratıklar yakın dövüşten her ne pahasına olursa olsun kaçınır ve uzaktan sakatlayıcı, testere dişli dikenler fırlatır.',
  },
  Senior: { name: 'kıdemli keşiş' },
  Shaman: {
    name: 'şaman gnoll',
    desc: 'En zeki gnoller şaman büyüsünde ustalaşabilir. Gnoll şamanları güç eksikliğini telafi etmek için savaş büyülerini yeğler ve kabiledeki konumlarını sorgulayanlara karşı kullanmaktan çekinmez.',
    lightning: '{name} yıldırımı seni öldürdü...',
  },
  Shielded: { name: 'zırhlı zorba', defenseVerb: 'engelleme' },
  Skeleton: {
    name: 'iskelet',
    defenseVerb: 'engelleme',
    desc: 'İskeletler, şanssız maceracıların ve zindan sakinlerinin kemiklerinden oluşur; derinlerden yayılan kötü büyü onlara can verir. Yeterince hasar aldıklarında kemikleri patlayarak dağılır.',
    explosion: 'Kemik patlamasıyla öldün...',
  },
  Spinner: {
    name: 'mağara örümceği',
    desc: 'Bu yeşilimsi, tüylü mağara örümcekleri doğrudan dövüşten kaçınır; kurbanları ördükleri ağa dolanmış halde zehirli ısırıklarıyla yavaş yavaş ölürken uzakta beklemeyi yeğlerler.',
  },
  Statue: {
    name: 'canlandırılmış heykel',
    desc: 'Bunun zindandaki çirkin heykellerden biri olduğunu sanırsın, ama kızıl parlayan gözleri onu ele veriyor. Heykel taştan olsa da elinde tuttuğu _{weapon}_ gerçek görünüyor.',
  },
  Succubus: {
    name: 'sukubus',
    desc: 'Sukubuslar (biraz gotik bir havayla) baştan çıkarıcı kızlara benzeyen iblislerdir. Sukubus büyüsüyle kahramanı etkisi altına alabilir; kahraman büyü geçene kadar hiçbir şeye saldıramaz.',
  },
  Swarm: {
    name: 'sinek sürüsü',
    defenseVerb: 'kaçınma',
    desc: 'Ölümcül sinek sürüsü öfkeyle vızıldıyor. Büyüsel olmayan her saldırı onu daha küçük ama aynı derecede tehlikeli iki sürüye böler.',
  },
  Tengu: {
    name: 'Tengu',
    desc: "Tengu'lar, yine Tengu adını taşıyan kadim bir suikastçı klanının üyeleridir. Bu suikastçılar bol bol şuriken ve tuzak kullanmalarıyla tanınır.",
    otherName: "Tengu'nun anısı",
    freeAtLast: 'Sonunda özgürüm...',
    gotcha: 'Yakaladım seni, {hero}!',
  },
  Thief: {
    name: 'çılgın hırsız',
    desc: 'Zindanın derin katları her zaman her türden suçlunun saklanma yeri olmuştur. Gün ışığından bu kadar uzun süre uzakta kalınca hepsi aklını koruyamadı. Bu çılgın hırsızlar ve haydutlar kim olduklarını ve neden çaldıklarını çoktan unuttu.',
    stole: '{name} senden bir şey çaldı: {item}!',
    carries: '\n\n{name} üzerinde bir şey taşıyor: _{item}_. Belli ki çalıntı.',
  },
  Warlock: {
    name: 'cüce sihirbaz',
    desc: 'Cücelerin ilgisi mühendislikten gizli sanatlara kayınca şehirde sihirbazlar iktidara geldi. Element büyüsüyle başladılar, ama kısa sürede iblisbilime ve ölü çağırmaya yöneldiler.',
    shadowBolt: '{name} gölge oku seni öldürdü...',
  },
  Wraith: {
    name: 'hayalet',
    defenseVerb: 'kaçınma',
    desc: 'Hayaletimsi intikam ruhu, mezarı veya kabri rahatsız edilmiş bir günahkârın kindar ruhudur. Cisimsiz bir varlık olduğundan sıradan bir silahla vurmak çok zordur.',
  },
  Yog: {
    name: 'Yog-Dzewa',
    otherName: "Yog-Dzewa'nın yankısı",
    desc: 'Yog-Dzewa eski bir tanrıdır, kaos diyarlarından gelen güçlü bir varlık. Bir asır önce kadim cüceler onun iblis ordusuna karşı savaşı kıl payı kazandı, ama tanrının kendisini öldüremedi. Bunun yerine onu bir daha ayağa kalkamayacak kadar zayıf olduğuna inanarak şehirlerinin altındaki salonlara hapsettiler.',
    hope: 'Umut bir yanılsamadır...',
  },
  RottingFist: { name: 'çürüyen yumruk' },
  BurningFist: { name: 'yanan yumruk' },
  Larva: { name: 'tanrının larvası' },
} satisfies Translation<typeof en, 'tr'>;
