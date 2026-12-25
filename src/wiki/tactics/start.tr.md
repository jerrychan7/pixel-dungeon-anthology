<!-- en: f7bc77697729 -->
## Sürpriz ve kapılar {#surprise}

{rules}

- Seni fark etmemiş canavar sıyrılamaz: saldırın her zaman isabet eder ([sürpriz](page:mechanics/combat#surprise)). Uyuyan canavarlar da öyle.
- Kapalı kapı görüşü engeller.

{advice}

- Bir canavar seni takip edince kapalı kapının hemen yanında bekle: içeri girerken seni henüz görmemiştir, bu yüzden vuruşun [ıskalayamaz](page:mechanics/combat#surprise). Hızlı olanlar ({actors.mobs.Crab}, {actors.mobs.Bat}) seni önce görebilir.
- Uyuyan canavara uzaktan bir şey fırlat: [fark etmemiş canavar sıyrılamaz](page:mechanics/combat#surprise). {items.rings.RingOfShadows} takmıyorsan, havada süzülmüyorsan ve görünmez değilsen yanına yürümek onu kesin uyandırır; uyanmak ona bir tura mal olur, yani yine önce sen vurursun ama sıyrılabilir.

## Arama {#searching}

{rules}

- Gizli kapılar ve gizli tuzaklar bulunana kadar görünmez. Aramak yanındakileri her zaman bulur; yanlarından geçerken bulmak ise şansa kalır ([gizli şeyleri fark etmek](page:mechanics/levelling#noticing)).

{advice}

- Çıkmaz yolda ya da uzun bir duvar boyunca ara: [yanındaki gizli kapı her zaman bulunur](page:mechanics/levelling#noticing).

## Dinlenme {#resting}

{rules}

- Her {regen} turda bir can yenilersin, [ama çok açken yenilemezsin](page:mechanics/hunger#regeneration).
- Dinlenme can dolana kadar sürer; yeni bir düşman, hasar ya da çok aç duruma düşmek onu durdurur.
- Öldürülen canavarların [yerine zamanla yenileri gelir](page:floors).

{advice}

- Dövüşten sonra çok aç değilsen sonraki kapıyı açmadan önce dinlen: [can zamanla geri gelir](page:mechanics/hunger#regeneration).
- Gerektiğinden uzun dinlenme: zaman geçer, [açlık artar](page:mechanics/hunger#growth) ve yiyecek sınırlıdır.
- Bir {items.food.Food} yaklaşık {food.turns} tur idare eder; bu da yalnızca {food.heal} can [yenilemeye](page:mechanics/hunger#regeneration) yeter: büyük kayıpta iyileştirme kullan.

## Yiyecek {#food}

{rules}

- {items.food.Food} açlığı {food.energy} azaltır. {hungry} değerinde aç olursun; {starving} değerinde çok aç olur ve can kaybedersin ([aşamalar](page:mechanics/hunger#stages)).
- Baş düşman katlarına, son dükkânın bulunduğu kata ve en alt kata yiyecek konmaz; diğer her kata bir tane konur ([yiyecek nereden gelir](page:mechanics/hunger#food-sources)).

{advice}

- Acıktığında ye, daha önce değil: [açlık sıfırın altına inemez](page:mechanics/hunger#food), erken yemek bir kısmını boşa harcar.
- Çok acıkmadan ye: çok aç kahramanın [canı yenilenmez, üstelik can kaybeder](page:mechanics/hunger#stages).
- Katlar arasında gidip gelme: [merdivenden her geçiş açlığı artırır](page:mechanics/hunger#other-changes).

## Bilinmeyen iksiri denemek {#testing-potions}

{rules}

- {items.potions.PotionOfToxicGas}, {items.potions.PotionOfLiquidFlame} ve {items.potions.PotionOfParalyticGas} içene zarar verir ya da onu olduğu yerde tutar. Tür bilinince oyun, içmeden önce sana sorar.
- Bazıları fırlatılarak tanımlanır ([iksirler nasıl tanımlanır](page:mechanics/identification#potions)).
- Zehirli gaz [derin katlarda daha çok hasar](page:floors) verir.

{advice}

- İksir denemeden önce okumak istediğin parşömenleri oku: {items.potions.PotionOfLiquidFlame} [sırt çantandaki parşömenleri yakabilir](entry:actors.buffs.Burning).
- Çevrede canavar yokken, suyun içinde ya da hemen yanında iç: [su ateşi söndürür](entry:actors.buffs.Burning).
- Yakında bir kapı olması da işe yarar: zehirli gazsa dışarı çık; kapalı kapı [gazı tutar](page:floors). İkisi birden olmuyorsa suyu seç.
- Felç olmuşken hareket edemezsin ve [daha kötü sıyrılırsın](page:mechanics/combat#accuracy-evasion).
- {actors.mobs.npcs.Shopkeeper} karşısında iksir ya da parşömen deneme: [mallarıyla birlikte gider](entry:actors.mobs.npcs.Shopkeeper).
- {items.potions.PotionOfStrength} türünü öğrenir öğrenmez onu iç: [güç kalıcıdır](entry:items.potions.PotionOfStrength).
- İksirleri erken dene: [zehirli gaz derinde daha çok hasar verir](page:floors).
- Fırlatmak daha güvenlidir, ama [yalnızca bazı türler böyle tanımlanır](page:mechanics/identification#potions) ve fırlatılan {items.potions.PotionOfStrength} gider.

## Bilinmeyen parşömeni okumak {#testing-scrolls}

{rules}

- Parşömeni okumak onu tanımlar. Eşyaya etki eden parşömenler, üstünde ya da sırt çantanda taşıdığın bir eşyayı seçmeni ister ([parşömenler nasıl tanımlanır](page:mechanics/identification#scrolls)).
- {items.scrolls.ScrollOfChallenge} kattaki her canavarı sana çeker; {items.scrolls.ScrollOfTeleportation} seni katta başka bir yere gönderir.
- [Körlük](entry:actors.buffs.Blindness) etkisindeyken okuyamazsın.

{advice}

- Okurken yanında tanımlanmamış ya da yükseltmek istediğin ekipman bulunsun: [eşya isteyen parşömen](page:mechanics/identification#scrolls) ancak böyle işe yarar.
- Önce yakındaki canavarları temizle: {items.scrolls.ScrollOfChallenge} [bütün katı çağırır](entry:items.scrolls.ScrollOfChallenge).

## Lanetli ekipman {#curses}

{rules}

- Lanetli silah, zırh ve yüzükler [çıkarılamaz](page:mechanics/identification#cursed). Rastgele oluşturulan ekipmanın bir kısmı lanetlidir ([bulunan eşyaların seviyeleri](page:mechanics/identification#found-levels)).

{advice}

- Acelen yoksa tanımlanmamış ekipmanı kuşanma: [kuşanınca ortaya çıkan lanet onu üstünde tutar](page:mechanics/identification#cursed).
- Lanetli bir eşyayla kaldıysan önce {items.scrolls.ScrollOfRemoveCurse} kullan. {items.scrolls.ScrollOfUpgrade} da [kurtarır](page:mechanics/identification#cursed), ama sayıları azdır: yalnızca elinde tutmak istediğin ekipmana değer.

## Anahtarlar ve özel odalar {#rooms}

{rules}

- Kilitli bir oda için {items.keys.IronKey} aynı katta oluşturulur.
- {rooms.STORAGE}, {rooms.TRAPS} ya da {rooms.POOL} odalarından birinin olduğu kata, ona uyan iksir de konur: {items.potions.PotionOfLiquidFlame}, {items.potions.PotionOfLevitation} ya da {items.potions.PotionOfInvisibility}.

{advice}

- Kilitli kapıda anahtarı bu katta ara: [o burada](entry:items.keys.IronKey).
- Bu üç odadan birinin olduğu katta bulduğun bilinmeyen iksirleri atma ve hemen içme: [oda için gereken iksir onların arasında](entry:items.potions.PotionOfLiquidFlame).
- {actors.mobs.Piranha} ile kapı eşiğinden dövüşme: içerideki ilk kare sudur ve seni orada ısırabilir. Kapı açık kalsın diye eşiğe bir şey bırak, bir kare geri çekil ve fırlat: [sudan çıkamaz](entry:actors.mobs.Piranha).

## Yükseltme parşömenleri nereye harcanır {#upgrading}

{rules}

- İlk bölgenin kaç {items.scrolls.ScrollOfUpgrade} vereceği sabit değildir ([kaç tane çıkar](entry:items.scrolls.ScrollOfUpgrade)).
- Yükseltmek, silahın ya da zırhın istediği gücü azaltır; silahın kademesi ne kadar yüksekse her seviye en yüksek hasara o kadar çok ekler ([yükseltme](page:mechanics/levelling#upgrading)).
- Yükseltilmiş ekipman [aşınır](page:mechanics/levelling#durability); bir yükseltme daha onu onarır.
- +{enchant.lose} seviyesinden itibaren efsunlu silahı ya da rünlü zırhı yükseltmek [büyüyü silebilir](page:mechanics/levelling#enchantment-loss).

{advice}

- Parşömenleri elinde tutacağın yüksek kademeli ekipmana harca: [her seviye ona daha çok katar](page:mechanics/levelling#upgrading). Bedeli: [seviye ne kadar yüksekse o kadar hızlı aşınır](page:mechanics/levelling#durability).
- Gücünün yetmediği ekipmana yükseltmeler yardımcı olabilir: [her seviye gereksinimi düşürür](page:mechanics/levelling#upgrading).
- Bir tanesini saklıyorsan ekipman kırılmadan kullan: [yükseltme dayanıklılığı yeniler](page:mechanics/levelling#durability), ama kırık ekipmanı yalnızca onarır ve [seviye eklemez](entry:items.scrolls.ScrollOfUpgrade).
- Diğer yollar: yükseltilmiş {items.weapon.melee.ShortSword} ile yeniden dövmek, [asaları](page:wands) birleştirmek ve {actors.mobs.npcs.Blacksmith} tarafından [yeniden dövme](entry:actors.mobs.npcs.Blacksmith) (aynı türden iki tane sakla).

## Mezarlar, kalıntılar, sandıklar ve heykeller {#dangers}

{rules}

- Mezar açmak, senin üstündeki, altındaki ve yanlarındaki boş karelerin her birine bir {actors.mobs.Wraith} çağırır; bazı sandıklar {actors.mobs.Mimic} olur.

{advice}

- Bir asada her {actors.mobs.Wraith} için bir şarj olana kadar mezarları kapalı bırak ve onları çevrende az boş kare varken aç: [asa için vurma zarı atılmaz](page:mechanics/combat#attack-order), yakın dövüş ise onlara nadiren isabet eder.
- İskelet kalıntılarını aramadan önce en yakın kapıyı aklında tut: içlerindeki lanetli eşya bir {actors.mobs.Wraith} [çağırır](page:mechanics/identification#cursed). Dışarı çık, kapının hemen yanında bekle; o içeri girerken vuruşun [ıskalayamaz](page:mechanics/combat#surprise).
- Yaralıyken sandıkları kapalı bırak: [biri mimik olabilir](entry:actors.mobs.Mimic).
- Hazır olana kadar {actors.mobs.Statue} ile uğraşma: [hasar alana kadar kıpırdamaz](entry:actors.mobs.Statue), ama o görüş alanındayken {items.scrolls.ScrollOfTerror} ya da {items.scrolls.ScrollOfLullaby} okumak da onu harekete geçirir.
- Yaralıyken {rooms.ALTAR} ateşinden uzak dur: [canavarları çeker](entry:rooms.ALTAR).

## Çiy şişesi ve yukarı çıkmak {#dew-vial}

{rules}

- Canın tükendiğinde yalnızca dolu bir {items.DewVial} kendiliğinden içilir. Şişe ne kadar doluysa her payı o kadar çok can yeniler.
- Canın doluyken üstünden geçtiğin {items.Dewdrop} şişeye girer.
- Ayrıldığın katlar, yerdeki her şeyle birlikte olduğu gibi saklanır.

{advice}

- Canın doluyken çiy topla ve neredeyse dolu şişeyi sakla: [yalnızca dolu olan hayatını kurtarır](entry:items.DewVial).
- Taşıyamadığını ya da henüz kullanamadığını bırak, sonra dönüp al: katlar bıraktığın gibi saklanır, ama merdivenler [açlığı artırır](page:mechanics/hunger#other-changes).
