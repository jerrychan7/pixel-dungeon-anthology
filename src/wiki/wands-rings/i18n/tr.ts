import type { WikiTranslation } from '../../core/translations';
import type { en } from './en';

export default {
  allRings: 'Tüm yüzükler',
  looks: 'Tanımlamadan önceki görünümleri (her oyunda karıştırılır)',
  charges: 'Şarj sayısı',
  recharge: 'Şarj başına tur',
  mageRecharge: 'Şarj başına tur (büyücü)',
  uses: 'Kırılana kadar kullanım',
  wornTurns: 'Takılıyken kırılma süresi (tur)',
  never: 'Kırılmaz',
  melee: 'Yakın dövüş hasarı',
  notSold: 'Dükkânlar asa ve yüzük satmaz.',
  share: 'Rastgele asalar içindeki payı',
  onTarget: 'Hasar',
  jump: 'Sıçrama sonrası hasar',
  water: 'Sudaki hasar',
  range: 'Menzil (kare)',
  oneTarget: 'Tek hedef',
  twoTargets: 'İki hedef',
  threeTargets: 'Üç hedef',
  burning: 'Yanma (tur)',
  radius: 'Yarıçap (kare)',
  centerDamage: 'Merkez hasarı',
  edgeDamage: 'Kenar hasarı',
  paralysisChance: 'Merkezde felç şansı',
  poisonTotal: 'Toplam hasar',
  effectTurns: 'Tur',
  actionTime: 'Bir turluk eylemin süresi (başta)',
  sheep: 'Koyun sayısı',
  sheepTurns: 'Koyunların ömrü (tur)',
  blinkDistance: 'Mesafe (kare)',
  reachDistance: 'Erişim (kare)',
  accuracy: 'İsabet',
  evasion: 'Sıyrılma',
  actionCost: 'Her eylemin süresi',
  regenTurns: 'Can puanı başına tur',
  hungerRate: 'Açlık artış hızı',
  wake: 'Uyuyan düşmanın uyanması (her turda)',
  spot: 'Gezen düşmanın seni fark etmesi (her turda)',
  noRingOf: '{label}, yüzüksüz: {value}',
  noRing: 'Yüzüksüz: {value}',
  powerBonus: 'Asa seviyesi değişimi',
  resist: 'Direnme şansı',
  debuffTime: 'Olumsuz etki süresi',
  seed: 'Tohum',
  dew: 'Çiy damlası',
  recharging:
    'Sırt çantasındaki asalar da şarj olur. Büyücüde asanın seviyesi ne kadar yüksekse şarj o kadar hızlıdır.',
  generatedWand: 'Rastgele üretilen asa +{a} ({zero}), +{b} ({one}) veya +{c} ({two}) olur.',
  meleeRule: 'Asayı yakın dövüş silahı olarak yalnızca büyücü kuşanabilir.',
  mergeExample: 'Örneğin +{a} ve +{b} birleşince +{result} olur.',
  slowness:
    'Kalan tur ne kadar çoksa hedef o kadar yavaştır. Etki geçtikçe yeniden hızlanır; bu yüzden oyunun açıklamasındaki “hızının yarısı” sözü tam doğru değildir. Yeniden ateşlemek kalan süreye ekleme yapar.',
  amok: 'Yeniden ateşlemek kalan süreye ekleme yapar.',
  flock:
    'Koyunlar öldürülemez, görüşü kapatır ve altlarındaki tuzakları tetikler. Dar yerlerde daha az koyun çıkabilir.',
  ringBreak: '+{from} ve üzeri yüzükler takılıyken aşınır. Kırık yüzük +{broken} gibi işler.',
  stackAdd:
    'Bu yüzükten iki tane takılırsa seviyeleri toplanır. İki +{one} yüzüğün sonucu: {value}.',
  stackSatiety:
    'Bu yüzükten iki tane takılırsa seviyeleri toplanır. İki +{one} yüzüğün sonucu: {value}.',
  stackMending:
    'Bu yüzükten iki tane takılırsa seviyeleri toplanır. İki +{one} yüzüğün sonucu: {value}.',
  haste: 'Asaların şarj olmasını da açlığın artmasını da tur başına hızlandırmaz.',
  shadows:
    'Tablo, {distance} kare uzakta, seni görebilen ve uçmayan bir düşman içindir. Daha yakındaki düşmanlar daha kolay fark eder.',
  elementsSources: 'Direnç gösterilen kaynaklar:',
  fromAvalanche: 'merkezde; dışa doğru azalır',
  missileCharges: 'Şarj sayısı ({wand})',
  missileAt: '{wand} için hasar (+{base})',
  battlemage: 'Ek hasar: {name}',
  disenchant:
    'Büyüsünü bozma (yalnızca yükseltilmişse): {wand} yok olur ve başka bir asa bir seviye kazanır. {turns} sürer.',
  lightning:
    'Yıldırım, vurduğu yaratığın yanındaki rastgele bir yaratığa sıçrar; yeni biri ve kalan hasar oldukça, her seferinde daha az hasar vererek sıçramayı sürdürür. Sana da sıçrayabilir. Sudaki yaratıklar, uçmuyorlarsa, iki kat hasar alır. {ring} ile buna direnilebilir.',
  disintegration:
    'Işın, menzil içinde yolundaki herkesin içinden geçer ve her fazladan yaratık, ışını hepsine karşı güçlendirir. Kapıları ve tabelaları yok eder, uzun çimeni ezer. {ring} menzilini değiştirmez.',
  firebolt:
    'Düştüğü kareyi ve yol üstündeki yanıcı kareleri de tutuşturur. {burning} etkisi en fazla {turns} sürer; erken sönebilir, su da söndürür.',
  power:
    'Asaların hasarını, süresini ve menzilini değiştirir (şarj sayısını, şarj hızını, yakın dövüş hasarını ve {wand} menzilini değiştirmez). Bir asanın etkisi asla +{base} seviyesinin altına inmez.',
  detection:
    'Takınca bir kez arama yapar. İki yüzükte yalnızca yüksek olan pozitif seviye sayılır; negatif seviyeler ise toplanır.',
  haggler:
    'Dükkân fiyatları {factor} ile çarpılır; satıştan aldığın para değişmez. Yükseltilemez ve asla kırılmaz.',
  elements:
    'Direnmek bağışıklık değildir: direnç gerçekleşince {amount} hasarlık bir vuruş {damage} hasar verir. Süre sütunu yalnızca bu yüzüğü hesaba katan kaynakları etkiler, bunlar arasında şunlar var: {list}. {avalanche} yüzünden gelen felç gibi sabit süreler aynı kalır.',
  allWands: 'Tüm asalar',
  selfCondition: 'etki sana denk geldiğinde',
  searchRadius: 'Kare olarak arama yarıçapı (ararken ve yürürken)',
  noticeChance: 'Yürürken gizli kare başına fark etme şansı (yüzüksüze göre)',
  herbalism:
    'Uzun çimen her ezildiğindeki şanslar. Negatif seviyeli yüzük, lanetli olsun olmasın, ikisinin de düşmesini engeller; pozitif seviyeli lanetli yüzük yine de şansı artırır. Bazı meydan okumalarda bunlar hiç düşmez.',
  grassWall: 'Uzun çimen (kare): uzun duvara çarpınca',
  grassTarget: 'Uzun çimen (kare): açıktaki yaratığa çarpınca',
  selfZap:
    'Hemen yanındaki bir duvara veya üzerine yürüyemeyeceğin başka bir şeye (kapalı kapı hariç) nişan alırsan atış senin üzerinde durur. Bunun ne yaptığı her asada ayrıca yazar.',
  selfHit: 'Bitişik duvara nişan alınca: sana vurur.',
  selfLightning:
    'Bitişik duvara nişan alınca: yıldırım sana çarpar, senden de başkalarına sıçrayabilir.',
  selfAvalanche: 'Bitişik duvara nişan alınca: kayalar çevrene düşer ve sana da çarpar.',
  selfRegrowth:
    'Bitişik duvara nişan alınca: zemin veya çimen üzerindeysen altında uzun çimen biter ve seni köklendirir.',
  selfTeleport: 'Bitişik duvara nişan alınca: rastgele bir yere ışınlanırsın.',
  selfAmok: 'Bitişik duvara nişan alınca: {turns} boyunca {vertigo} etkisi alırsın (cinnet değil).',
  selfFlock: 'Bitişik duvara nişan alınca: koyunlar çevrende belirir.',
  selfBlink: 'Bitişik duvara nişan alınca: olduğun yerde kalırsın.',
  selfNothing: 'Bitişik duvara nişan alınca: hiçbir şey olmaz ama bir şarj harcanır.',
  teleport: 'Yükseltmeler ışınlamanın yaptığını değiştirmez.',
  wandBreak:
    'Yalnızca yükseltilmiş asalar aşınır. Kırık asanın şarj sınırı değişmez, ama etkileri, yakın dövüş hasarı ve büyücüdeki şarj hızı +{base} seviyesine iner; {wand} için menzil aynı kalır.',
  zapTime:
    'Asayı ateşlemek {turns} sürer; şarj kalmadığında da böyledir (o zaman hiçbir şey olmaz). Atış boş karede durmaz, bir duvara ya da kapalı kapı veya uzun çimen gibi görüşü kapatan bir şeye çarpana kadar gider. Yoldaki yaratıklar atışı durdurur; şunlar hariç: {through}.',
  merge:
    'Birleştirme: aynı türden iki asada, üzerinde birleştirmeyi seçtiğin asa tükenir, ardından seçtiğin asa ise iki seviyeden yüksek olanın bir fazlasını alır. Tükenen asada kalan şarjlar kaybolur. {turns} sürer.',
  battlemageRule:
    'Bir {name} asayla vurunca önce bir şarj kazanır (vuruş hasar veriyorsa ve asa dolu değilse), sonra mevcut şarj sayısı kadar hasar ekler; yani zırh vuruşun tamamını emerse ve hiç şarj yoksa bir şey eklenmez. Asa doluyken ek hasar yine uygulanır ve asa biraz aşınır. En yüksek ek hasar şarj sınırına eşittir, bu yüzden {wand} için daha yüksektir.',
  regrowth:
    'Yol üstündeki düz zemin çimene dönüşür. Atışın bittiği kare zemin veya çimense oradan uzun çimen yayılır ve içinde duran {roots} etkisi alır. Ne kadar çimen biteceği çevredeki duvarlara bağlıdır.',
  avalanche:
    'Kayalar atışın bittiği yere düşer ve alandaki herkese (sen dahil) hasar verir. Hayatta kalanlar {turns} boyunca felç olabilir; sonradan alınan hasar felci erken bitirebilir. Hasar ve felç şansı merkezden uzaklaştıkça azalır. Alandaki her tuzak tetiklenir, uzun çimen ezilir.',
  blink:
    'Atışın gittiği yere kadar, en fazla aşağıdaki mesafeye gidersin. Yolda bir yaratık varsa onun yanında durursun. İndiğin yerde bir tuzak tetiklenebilir veya uçuruma düşebilirsin.',
  reach:
    'Yol üstündeki karelerde tuzaklar tetiklenir, uzun çimen ezilir ve açık kapılar kapanır. Karşılaşılan ilk yaratık seninle yer değiştirir. İlk eşya yığını atışı durdurur: yerdeki eşyalar sana gelir; sandıklar, mezarlar ve iskelet kalıntıları uzaktan açılır; satılık mallara, kilitli sandıklara ve kristal sandıklara dokunulmaz.',
  satiety:
    '+{stop} seviyesinde açlık artık artmaz; toplam seviye bunu aşarsa açlık geriler. Çok aç kaldıktan sonra yüzüğün hiçbir etkisi olmaz.',
  gasElectric: 'zehirli gaz, yıldırım tuzakları',
  ringShare:
    '{haggler} ve {thorns} rastgele asla çıkmaz. Diğer {count} yüzüğün her biri rastgele yüzüklerin {share} kadarını oluşturur.',
  ringLevels:
    'Rastgele bulunan yüzük {goodLevels} ({good}) ya da lanetli ve {badLevels} ({bad}) olur. {haggler} ve {thorns} her zaman +{fixed} olur. Görev ödülü olarak {imp} tarafından verilen yüzük daha yüksek seviyeli ama lanetlidir. Lanetli yüzük, laneti kaldırılmadan (örneğin {scroll} ile) çıkarılamaz. Yüzük takmak {turns} sürer.',
  wandmakerWand:
    'Görev ödülü olarak {wandmaker} tarafından verilen asalar rastgele asalardan bir seviye yüksektir.',
  cursedPrice:
    'Negatif seviyelerin fiyatları lanetli yüzük içindir; laneti kaldırılınca şu fiyatlara satılır: {list}.',
  accuracyNote: 'Bu sayı vurma şansını değil, isabet değerini çarpar. Ayrıntılar: {page}.',
  evasionNote: 'Bu sayı sıyrılma şansını değil, sıyrılma değerini çarpar. Ayrıntılar: {page}.',
  thorns:
    'Yalnızca normal saldırılar yansır: zırhından sonra kalan hasarın rastgele bir kısmı, {amount} hasarlık vuruşta {damage}. Şu uzaktan saldırılar yansımaz: {shaman} (yıldırım), {warlock} (gölge oku), {eye} (ölüm bakışı) ve {fist} (menzilli saldırı). Yükseltilemez ve asla kırılmaz.',
  shopkeeper:
    '{shopkeeper}, hasar veya bir etki alır almaz gider; bu yüzden birkaç yaratığa birden vuran asalara dikkat et.',
  effectNote: '{ring}, ışınlama dışındaki asa etkilerinin gücünü değiştirir.',
  poison: 'Zehir her turda hasar verir; sonuna yaklaştıkça hasar azalır.',
  higher: '+{level} seviyesinde:',
  tableTop: 'Tablolar +{shown} seviyesine kadar gösterir; daha yüksek seviyeler aynı kuralı izler.',
  onlyFirst:
    '{power}, {elements} veya {herbalism}: bunlardan iki yüzüğün etkisi toplanmaz, yalnızca biri çalışır; normalde ilk takılan. O yükseltilir veya kırılırsa diğeri devreye girer.',
  teleportFails: 'Şu katlarda ve son katta hiçbir şey ışınlanmaz: {floors}.',
  startsWith: '{hero} oyuna bir tanesiyle başlar.',
  startsOnly: '{hero} oyuna bir tanesiyle başlar; rastgele asla çıkmaz.',
  foundRange: 'yaklaşık %{min}–{max}; bunların yaklaşık %{vault} kadarı {room} içinde',
  foundSame: 'yaklaşık %{max}; bunların yaklaşık %{vault} kadarı {room} içinde',
  meatOnly: 'yalnızca {meat} ile',
} satisfies WikiTranslation<typeof en>;
