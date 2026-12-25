<!-- en: fc420acaa43c -->
## Başta bilinmeyenler {#unknown}

Bu sayfada bir iksiri ya da parşömeni tanımlamak, hangi tür olduğunu öğrenmek demektir. Bir asa, yüzük, silah ya da zırh ise ancak seviyesi ve laneti de bilindiğinde tanımlanmış sayılır.

Her yeni oyun görünüşleri karıştırır: iksir renkleri, parşömen rünleri, asa ahşapları ve yüzük taşları. Bir türü tanımlayana kadar yalnızca görünüşünü görürsün. Bir eşyanın türünü öğrenince o türü her yerde tanırsın.

- İksirler ve parşömenler: hangi tür olduğu.
- Asalar ve yüzükler: hangi tür olduğu, ayrıca o tek eşyanın seviyesi, laneti ve (asalarda) şarj sayısı.
- Silahlar ve zırhlar: o tek eşyanın seviyesi ve laneti. Efsun ya da rün en baştan adında görünür.
- Her zaman bilinenler: {boomerang} dahil menzilli silahlar, yiyecekler, tohumlar ve anahtarlar. {magicMissile} her zaman o asa türü olarak tanınır.

{table.start}

Bilinmeyen son tür kendiliğinden tanımlanır: {potions.kinds} iksirden {potions.after}, {scrolls.kinds} parşömenden {scrolls.after}, {wands.kinds} asadan {wands.after} ya da {rings.kinds} yüzükten {rings.after} tanesi bilindikten sonra.

## İksirler {#potions}

Herhangi bir iksiri içmek onu tanımlar. Fırlatmak ise yalnızca bazılarını tanımlar:

{table.throwing}

## Parşömenler {#scrolls}

Bir parşömeni okumak onu tanımlar; hiçbir görüntüye yer yokken okunan {mirrorImage} hariç. Eşya seçmeni isteyen parşömen okur okumaz tanımlanır. Onu tanımlayan bu okuma olduysa ve hiçbir şey seçmezsen senden onay istenir: ya parşömen harcanır ya da geri dönüp seçersin. Türü zaten biliyorsan vazgeçmek parşömeni sırt çantana geri koyar.

## Asalar {#wands}

- İlk ateşleyiş hangi tür olduğunu gösterir.
- Şarjı kalmamış bir asayı ateşlemek seviyesini de gösterir.
- Şarj harcayan {wand.uses} ateşleyişten sonra o asayla ilgili her şey bilinir.

## Yüzükler {#rings}

- Yüzüğü takmak lanetli olup olmadığını gösterir.
- Haydut, yüzüğün türünü hemen öğrenir.
- Yüzük {ring.turns} tur takılı kaldıktan sonra onunla ilgili her şey bilinir.

## Silahlar ve zırhlar {#weapons-armor}

- Kuşanmak lanetli olup olmadığını gösterir.
- Silah, isabet eden {weapon.hits} vuruştan sonra seviyesini gösterir.
- Zırh, sana yapılan {armor.hits} fiziksel vuruştan sonra seviyesini gösterir.

Sayım eşyaya aittir ve onu çıkarınca korunur.

## Diğer yollar {#other-ways}

- {identifyScroll} bir eşyayla ilgili her şeyi bilinir kılar.
- {wellOfAwareness} bir kez çalışır. Ondan içmek üstündeki her şeyi tanımlar, taşıdıklarının ise yalnızca lanetlerini gösterir. Kuyuya bir eşya atmak bunun yerine o eşyayı tanımlar.
- {upgradeScroll} eşyanın lanetli olmadığını gösterir ama seviyesini göstermez. Kırık eşyada yalnızca onarır ve laneti kaldırır.
- Baştan tanımlı olanlar: dükkânlarda satılan silah ve zırhlar, {ghost}, {wandmaker} ve {imp} görev ödülleri ve bir {statue} tarafından düşürülen silah.

## Bulunan eşyaların seviyeleri {#found-levels}

Rastgele oluşturulan bir eşya normal seviyenin üstünde ya da altında olabilir. Silahlarda, zırhlarda ve yüzüklerde bu zardan çıkan sıfırın altındaki seviye lanetle birlikte gelir. Asalar asla sıfırın altında olmaz. {ratKing} odasında yatan silah ve zırhlar lanetsiz olarak sıfırın altında olabilir. Rastgele düşen silah ve zırhlar ikişer oluşturulur ve güç gereksinimi daha uygun olan tutulur; tablo tek bir eşyanın şanslarını verir. {haggler} ve {thorns} asla rastgele oluşturulmaz: onları {thief}, {bandit} ve {dm300} düşürür; önceki bir kahramanın iskelet kalıntıları da o kahramanın taktığı böyle bir yüzüğü barındırabilir, bu yüzük lanetlidir. Bu yüzükler her zaman +{ring.fixed} olur ve yerden alınınca tamamen tanımlanır.

{table.found}

## Lanetli eşyalar: nasıl çıkarılır {#cursed}

Lanetli silah, zırh ya da yüzük çıkarılamaz. Kurtulmak için:

- {removeCurse} oku. Üstündeki her şeye ve sırt çantandaki eşyalara etki eder, ama diğer çantaların içindeki eşyalara etmez.
- Eşyayı yükselt: {upgradeScroll}, {shortSword} ile yeniden dövmede seçilen silah, birleştirmeden sonra kalan asa ya da {magicMissile} büyüsü bozulurken seçilen asa.
- Yakın dövüş silahında, {boomerang} üzerinde ya da zırhta {enchantScroll} kullan.
- {wellOfHealth} suyundan iç ya da {ankh} ile dirilt: ikisi de üstündekileri serbest bırakır.

Lanetli eşyalar hakkında:

- Laneti eşyayı kuşanınca ya da daha önce tanımlama yoluyla öğrenirsin.
- Lanetli olduğunu bildiğin eşya yarı fiyatına satılır. Kuşanılıyken satılamaz. {blacksmith} onu kabul etmez.
- Önceki bir kahramanın iskelet kalıntılarında kalan ekipman lanetlidir; elde tutulan menzilli silahlar hariç; ancak {boomerang} yine de lanetlidir. Seviyesi bilinmez ve en fazla (kat − {bones.plus}) × {bones.times} ÷ {bones.per} (aşağı yuvarlanır) artı {bones.plus} olur. İçinde lanetli eşya olan kalıntıları açmak o kareye bir {wraith} çağırır; kare doluysa (örneğin üstünde sen duruyorsan) bunun yerine o anki canının yarısını kaybedersin (aşağı yuvarlanır).
- {imp}, aynı anda hem yükseltilmiş hem lanetli bir yüzük verir.

## Negatif seviye {#negative-level}

Lanet ve negatif seviye ayrı şeylerdir: bir eşyada biri diğeri olmadan bulunabilir. Sıfırın altındaki her seviye bir yükseltmeyi geri alır.

- {weapon.tier}. kademe silah: en düşük hasar −{weapon.min}, en yüksek −{weapon.max}, güç gereksinimi +{weapon.str}.
- {armor.tier}. kademe zırh: emilen hasar sınırı −{armor.block} (hiç emmemenin altına inmez), güç gereksinimi +{armor.str}.
- Yüzük: etki tersine döner. Sıfırın iki seviye altındaki {accuracyRing}, isabetinin {ring.accuracy} kadarını bırakır.
- Yalnızca yükseltilmiş eşyalar aşınır, bu yüzden bunlar asla kırılmaz.
