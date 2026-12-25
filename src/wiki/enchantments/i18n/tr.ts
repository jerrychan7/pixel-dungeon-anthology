import type { WikiTranslation } from '../../core/translations';
import type { en } from './en';

export default {
  intro:
    'Efsunlar silahlarda bulunur ve sen vurunca devreye girebilir. Rünler zırhlarda bulunur ve sen vurulunca devreye girebilir. Bir eşyada aynı anda yalnızca bir tane olur.',
  sources:
    'Kaynaklar: {scroll} okuyunca şunlardan birine efsun ya da rün eklenir: yakın dövüş silahı, {boomerang}, zırh. Varsa eskisi farklı bir tanesiyle değişir; ayrıca lanet kalkar ve eşya tamamen onarılır. Bulduğun yakın dövüş silahında veya zırhta zaten bir tane olabilir (silah: {weapon}, zırh: {armor}). {statue} tarafından tutulan silah her zaman efsunludur.',
  price:
    'Efsunlu yakın dövüş silahı ya da sınıf zırhı olmayan rünlü zırh {percent} daha değerlidir.',
  broken: 'Şanslar ve etkiler için sıfırın altındaki seviye sıfır sayılır; kırık eşya da öyle.',
  blockTitle: 'Rünlü zırh daha çok hasar emer',
  block:
    'Hangi rün olursa olsun, rünlü zırh daha fazla hasar emebilir. Sınıf zırhının zırh değeri yapıldığı andaki gibi kalır: sonradan eklenen rün bunu artırmaz.',
  classGold: 'Sınıf zırhında vuruş başına {gold} altın harcanır.',
  extraBlock: 'Emilen ek hasar (en fazla)',
  weaponList: 'Silah efsunları',
  glyphList: 'Zırh rünleri',
  glow: 'Parıltı',
  share: 'Rastgele seçimdeki payı',
  harmsYou: 'Giyene bedeli veya riski',
  yes: 'Var',
  fast: ' (daha hızlı yanıp söner)',
  statuses: 'Etkiler:',
  immune: 'Şunlara etkisi yoktur:',
  partly: 'Şunlara yalnızca kısmen etki eder:',
  extraDamage: 'Ek hasar',
  setOnFire: 'Ateşe verme şansı',
  poisonTotal: 'Toplam zehir hasarı',
  healUpTo: 'En fazla can yenileme (verilen hasarın payı)',
  hitDamage: 'Vuruşun hasarı',
  picked: 'Seçilen efsun',
  averageExtra: 'Ortalama ek hasar',
  rooted: '{roots} etkisi (tur)',
  shield: 'Emilen hasar',
  attackerCharmed: 'Saldırgan: {charm} etkisi, süre',
  youCharmed: 'Sen: {charm} etkisi, süre',
  attackerFrozen: 'Saldırgan: {freeze} etkisi, süre',
  youBurn: 'Sen: {burn} etkisi, süre',
  upTo: 'en fazla {turns}',
  armorColumn: 'Zırhlar',
  goldPerHit: 'Alınan vuruş başına harcanan altın',
  onAttacker: 'Saldırganda',
  onWearer: 'Giyende',
  whenHeroHit: '{statue} bunu sana karşı kullanınca',
  fire: 'Ek ateş hasarı verir ve hedefe {burn} etkisi verebilir.',
  poison:
    'Hedefe {poison} etkisi verir. Hedef her tur hasar alır. Yeniden uygulanınca süre baştan başlar; süreler toplanmaz.',
  death:
    'Hedefi anında öldürmeye çalışır. Direnç gösteren düşmanlar bunun yerine sıfır ile mevcut canları arasında rastgele hasar alır; bağışık olanlar hiç hasar almaz. {statue} bunu sana karşı kullanınca seni de anında öldürebilir.',
  paralysis: 'Hedefe {paralysis} etkisi verir. Hasar almak etkiyi erken bitirebilir.',
  slowness: 'Hedefe {slow} etkisi verir. Kalan süre ne kadar uzunsa hedef o kadar yavaşlar.',
  leech:
    'Her isabet, sıfırdan aşağıdaki paya kadar rastgele miktarda can yeniler. Canın maksimumu aşamaz.',
  shock:
    'Yıldırım hedefe, vuruşun yarısından az (en az bir) ek hasar verir. Sonra dost düşman ayırmadan yanındaki yaratıklara sıçrar. Her sıçrayışın hasarı bir öncekinin en az yarısıdır ama ondan küçüktür, bu yüzden zincir tükenir. Saldırana asla geri sıçramaz. Sudaki hasar iki katıdır.',
  instability:
    'Her isabet, rastgele seçilen başka bir efsun gibi işler. Aşağıdaki şans, seçilen efsunun devreye girme şansıdır.',
  horror:
    'Hedefe {fear} etkisi verir ve hedef kaçar; her seferinde {terror} tur eklenir. {terror} turdan az kalmışken hasar vermek etkiyi her zaman bitirir; {terror} tur ya da daha fazlası kaldıysa etki sürer. {statue} bunu sana karşı kullanınca bunun yerine {dizzy} etkisi verir, her seferinde {vertigo} tur.',
  luck: 'Hasarın, yükseltme seviyesinden bir fazla kez yeniden hesaplanır. Her yeni hesap sıra numarası kadar azaltılır (ilki bir, ikincisi iki ve böyle sürer) ve en iyi sonuç geçerli olur. Hedefin zırhı bu yeni hesapları azaltmaz, bu yüzden zırhlı hedeflere karşı kazanç daha büyüktür; daha iyi silah da daha çok kazandırır.',
  tempering:
    'Her isabet dayanıklılığı yeniler ({restored} puan), bu yüzden hâlâ sağlam olan silah kırılacak kadar aşınmaz. Kırık silahı onarmaz.',
  affection:
    'Bitişikteki saldırgan {charm} etkisi alabilir; aynı etkiyi sen de ondan alırsın. Etki sürerken o düşmana yakın dövüşte saldıramazsın; menzilli silahlar ve asalar her zamanki gibi çalışır. Yeniden uygulanınca kalan süreye eklenir. Şans {level} seviyesinden sonra artmaz.',
  antiEntropy:
    'Bitişikteki saldırgana {freeze} etkisi, sana da {burn} etkisi verebilir. Donan saldırgana hasar vermek onu çözer.',
  autoRepair:
    'Aldığın her vuruş altın harcatır ve bir puan dayanıklılık yeniler; aynı vuruş ardından zırhı her zamanki gibi aşındırır, yani sonuçta zırh artık aşınmaz. Kırık zırh onarılmaz. Zırh hasarsızken de, hiç aşınmayan (hiç yükseltilmemiş ya da yıpranmış) zırhta da ödersin. Altın yetmezse hiçbir şey olmaz.',
  bounce:
    'Bitişikteki saldırganı, arkasındaki kare boşsa bir kare itebilir. Tuzaklar ve uçurumlar boş sayılır, bu yüzden saldırgan bir tuzağı tetikleyebilir ya da düşebilir (uçanlar düşmez).',
  displacement:
    'Seni görüş alanındaki rastgele boş bir kareye ışınlayabilir. Görebildiğin boş zemin ne kadar çoksa işe yarama şansı o kadar yüksektir. Baş düşman katlarında hiçbir şey yapmaz.',
  entanglement:
    'Sana {roots} etkisiyle birlikte {shield} etkisi verebilir; bu koruma sen hareket edene kadar normal saldırıların hasarını emer. Gazı, ateşi, büyüyü ve kendisini tetikleyen vuruşu durdurmaz. Seviye yükseldikçe köklenme süresi kısalır. Havada süzülürken köklenmezsin.',
  metabolism:
    'Tokluğu cana çevirebilir: maksimum canının {share} kadarından azını yeniler ve {turns} turluk açlığa mal olur. Çok açken ya da canın doluyken hiçbir şey yapmaz.',
  multiplicity:
    'Yer varsa yanında bir {image} oluşturabilir; bedeli maksimum canının en fazla {share} kadarıdır. Bu seni öldürebilir.',
  potential:
    'Bitişik bir düşman sana vurunca ikinize de yıldırım çarpabilir. Düşman en fazla vuruşun hasarı kadar, sen de en fazla onun aldığı kadar hasar alırsın.',
  stench:
    'Bitişikteki saldırganın altına zehirli gaz salabilir. Gaz yayılır ve sana da zarar verebilir.',
  viscosity:
    'Bir vuruşun hasarını erteleyip sonradan tur başına {n} puan olarak sana verebilir. Birikir.',
  orange: 'turuncu',
  indigo: 'koyu mor',
  black: 'siyah',
  gold: 'sarı',
  darkRed: 'koyu kırmızı',
  blue: 'mavi',
  darkGrey: 'koyu gri',
  brightGreen: 'parlak yeşil',
  dustyPink: 'gül kurusu',
  white: 'beyaz',
  pink: 'pembe',
  deepBlue: 'koyu mavi',
  beige: 'bej',
  skyBlue: 'gök mavisi',
  red: 'kırmızı',
  green: 'yeşil',
  purple: 'mor',
  lightBlue: 'açık mavi',
  darkGreen: 'koyu yeşil',
  rulesTitle: 'Genel kurallar',
  higher: '{level} seviyesinde:',
  glyphTrigger:
    'Rünler yalnızca düşmanın isabet eden normal saldırısına tepki verir. Tuzaklar, gaz, ateş ve atış ya da ışın gibi büyüler rünleri tetiklemez.',
  weaponSelf:
    'Kendi silahındaki efsun sana doğrudan zarar vermez. Yine de yanıcı bir şeyin üstünde ateşe verilen hedef, seni de yakan bir yangın başlatabilir.',
  instabilityScene:
    'Hesap şu duruma göredir: gücün {sword} için tam yetiyor, hedef zırhsız ve canın dolu değil. Bazı seçimlerin ne sıklıkla işlediği {sword} vuruşlarının hasarına bağlıdır; canın doluyken vampirik efsun seçimi hiç işlemez.',
  luckStrength: 'Tablolar, gücünün silaha tam yettiğini varsayar.',
  luckBare: 'Zırhsız hedefe karşı {sword}:',
  luckArmored: '{foe} kadar zırhlı bir hedefe karşı {sword} (hedef en fazla {n} hasar emer):',
  frozenElemental: '{elemental} dondurulunca ayrıca {damage} hasar alır.',
  openCells: '{cells} boş kare',
  transmutation:
    'Dönüşüm kuyusu efsunlu bir yakın dövüş silahını ({sword} hariç) yeni rastgele efsunlu başka bir yakın dövüş silahına dönüştürür.',
  classLevel:
    'Sınıf zırhı, yapıldığı zırhın seviyesini korumaz ve yükseltilemez; bu yüzden rünü her zaman {level} sütunundaki gibi işler.',
  glyphShare: 'Rastgele seçimde her rünün payı aynıdır: {share}.',
  immuneAttacker: 'Şu saldırganlara etkisi yoktur (seni yine de etkileyebilir):',
  durationTurns: 'Süre (tur)',
  loss: 'Yükseltme efsunu ya da rünü silebilir; şanslar şu sayfada: {page}.',
  ignoresCharm: 'Şu düşmanlar büyülenmiş olsa da sana saldırmayı sürdürür:',
  always: 'Şans her seviyede {chance}.',
  sameExtra: 'Her seviyede ortalama ek hasar: {n}.',
  pumped: 'Büyülenme, kendini şişiren {goo} üzerinde de saldırıyı engellemez.',
} satisfies WikiTranslation<typeof en>;
