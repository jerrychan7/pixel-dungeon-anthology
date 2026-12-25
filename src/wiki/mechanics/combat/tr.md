<!-- en: 8a37b421b978 -->
## Bir saldırının sırası {#attack-order}

Yakın dövüş ve fırlatma saldırılarının ikisi de şu sırayla işler:

- Vurup vurmadığın için zar atılır. Iskalarsa saldırı biter.
- Hedefin zırhı için zar atılır: bu sefer ne kadar hasar emeceği belirlenir.
- Saldıranın hasarı için zar atılır ve emilen miktar çıkarılır; sonuç en az sıfırdır.
- Saldıranın ek etkileri: silah efsunu, {gladiator} için kombo hasarı, {battlemageName} için asa şarjları ve benzerleri.
- Hedefin etkileri: kendisini fark etmemiş canavara karşı {assassinName} ek hasarı; vurulan kahraman olunca {ringThorns}, {earthroot} ve zırhın rünü.
- Bu hasar kaynağına karşı direnç ya da bağışıklık hasarı azaltır, ardından can düşer.

Asalar için vurma zarı atılmaz ve zırh onların hasarını azaltmaz.

## Vurup vuramadığın {#hit-chance}

Her iki taraf da sıfır ile kendi isabeti (ya da sıyrılması) arasında rastgele bir sayı seçer. Saldıranın sayısı savunanınkinden küçük değilse saldırı isabet eder.

| Sıyrılmanın isabete oranı | Normal saldırı | Büyülü saldırı |
|---|---|---|
| {hit.0.ratio} | {hit.0.normal} | {hit.0.magic} |
| {hit.1.ratio} | {hit.1.normal} | {hit.1.magic} |
| {hit.2.ratio} | {hit.2.normal} | {hit.2.magic} |
| {hit.3.ratio} | {hit.3.normal} | {hit.3.magic} |
| {hit.4.ratio} | {hit.4.normal} | {hit.4.magic} |

Formül, isabet A ve sıyrılma D olmak üzere:

- A en az D kadarsa vurma şansı 1 − D ÷ (2 × A) olur. Örneğin isabet {ex.hit.attack}, sıyrılma {ex.hit.defense} iken vurma şansı {ex.hit.chance} olur.
- A, D değerinden küçükse vurma şansı A ÷ (2 × D) olur. Örneğin isabet {ex.hit.attack}, sıyrılma {ex.miss.defense} iken vurma şansı {ex.miss.chance} olur; büyülü saldırıda ise {ex.miss.magic}.

Canavarların büyülü saldırılarında saldıranın sayısı {magicFactor} olarak alınır: {eye} bakışı (yan yanayken de) ile {shaman} yıldırımı, {warlock} gölge oku ve {burningFist} saldırısı uzaktan yapıldığında (bu üçü yan yanayken normal saldırır). Zırh büyülü saldırıların hasarını azaltmaz; {ringThorns}, {earthroot} ve zırh rünleri de onlara karşı işlemez.

Her canavar için vurma ve vurulma şansı şu sayfada: [canavarlar](page:monsters).

## Sürpriz saldırılar {#surprise}

Bir canavar son turunda seni fark etmediyse sıyrılması sıfır sayılır ve her zaman vurursun. Buna uyuyan canavarlar, kapı ya da köşe arkasından seni göremeyen canavarlar ve {invisibility} etkisindeyken yaptığın saldırılar girer. Vurulmak onun seni hemen fark etmesini sağlamaz: önce sıranın ona gelmesi gerekir. {paralysis} ya da {frost} etkisindeki canavarın sıyrılması da sıfırdır. {mimic} ve {wraith} ortaya çıkar çıkmaz seni fark eder.

{assassinName}, kendisini fark etmemiş canavara ek hasar verir. Buradaki hasar, zırh ve saldıranın ek etkileri hesaplandıktan sonra kalan hasardır. Ek hasar, birden bu hasarın bir eksiğine kadar bir sayıdır; örneğin {assassin.damage} hasarda {assassin.extra}. Hasar çok küçükse ek hasar {assassin.small} olur, zırh her şeyi emdiğinde de öyle. Ek hasarı almayanlar: {exempt}.

{yog} gövdesi her zaman seni fark etmemiş sayılır: ona yapılan her saldırı isabet eder.

## İsabetin ve sıyrılman {#accuracy-evasion}

Birinci seviye kahramanın isabeti {hero.accuracy}, sıyrılması {hero.evasion} olur; her seviyede sırasıyla {level.accuracy} ve {level.evasion} artar. Örneğin {ex.level}. seviyede isabet {ex.levelAccuracy} olur.

Önce toplama yapılır: fazla gücü olan zırh giymiş bir {rogue}, fazla her güç puanı için {rogueEvasion} sıyrılma kazanır. Sonra aşağıdakilerle çarpılır ve sonuç aşağı yuvarlanır:

- {ringAccuracy} için her seviye: isabet {ring.accuracy}. {ringEvasion} için her seviye: sıyrılma {ring.evasion}. Seviyeler üst üste çarpılır, örneğin +{ex.ringLevel} isabet yüzüğü {ex.ringTwice} verir.
- Her silahın kendi isabeti şu sayfada: [silahlar](page:weapons). {weightstone} ile isabet yönünde dengelenmiş silahta isabet bir kez daha çarpılır: {imbue.accuracy}.
- Bitişik düşmana fırlatırken: isabet {adjacentThrow}.
- {warrior} fırlatırken güç gereksinimi isabet hesabında {warrior.throw} daha yüksek sayılır. {huntress} fırlatırken güç gereksinimi isabet ve hız hesabında {huntress.throw} daha düşük sayılır.
- {paralysis} etkisindeyken: sıyrılma {paralysed}.
- Çok aç olmayan, giydiği zırha gücü yeten ve hareket etmek gibi bir eylemin ortasında olan {freerunnerName}: sıyrılma {freerunner.evasion}.

Çözülmüş örnekler:

- {ex.level}. seviyede, +{ex.ringLevel} isabet yüzüğü takan kahramanın isabeti {ex.ringAccuracy} olur.
- Zırhında {ex.rogueSpare} fazla gücü ve birinci seviye sıyrılma yüzüğü olan birinci seviye {rogue} için sıyrılma {ex.rogueEvasion} olur.

## Zırh {#armor}

Her vurulduğunda zırh, sıfırdan zırh değerine kadar bir tam sayı kadar hasar emer; hepsi eşit olasılıklıdır. Zırh değeri = kademe × ({armor.tier} + yükseltme seviyesi, rün varsa {armor.glyph} daha). Örneğin rünlü, +{ex.plate.level} {plate}, kademe {ex.plate.tier} olduğunda zırh değeri {ex.plate.value} olur. Kırık zırh yükseltilmemiş sayılır. {barkskin} etkisi zırh değerine eklenir.

Canavarların zırhı da aynı şekilde zarla belirlenir. {sniper} fırlatma saldırıları hedefin zırhını yok sayar.

Zırh, vuruş olmayan hasarı emmez: gazlar, yanma, zehir, açlık ve benzerleri. Üç istisna da zırh değerini kullanır:

- Yakalayıcı tuzak: kanamanın şiddeti, sıfır ile zırh değerinin yarısı arasında bir sayı kadar azalır.
- {bomb} patlaması: hasar, sıfırdan zırh değerine kadar (zırh değeri dahil değil) bir sayı kadar azalır.
- Ölen {skeleton} patlaması: hasar, sıfır ile zırh değerinin yarısı arasında bir sayı kadar azalır.

## Verdiğin hasar {#damage}

- Silahsız: güç en fazla {unarmed.threshold} iken hasar her zaman {unarmed.weak}; güç {unarmed.strength} iken {unarmed.strong}.
- Silahla: silahın en düşük ve en yüksek hasarı arasında bir değer; ortadaki değerler uçlardakilerden daha sık çıkar. Ayrıntılar: [silahlar](page:weapons).
- Gücün silahın istediğinden fazlaysa sıfırdan fazla güç puanına kadar bir sayı eklenir. {huntress} bunu yalnızca fırlatırken, diğer sınıflar yalnızca yakın dövüşte alır.
- {fury} etkisindeyken zarla gelen hasar {fury.factor} olur (aşağı yuvarlanır), zırh ise sonra çıkarılır. Örneğin {ex.rolled} gelen ve {ex.blocked} emilen bir vuruş normalde {ex.plain}, bu etki altında {ex.furious} hasar verir. {berserkerName}, herhangi bir nedenle can kaybedip canı maksimum canının {fury.health} kadarına ya da daha azına inince bu duruma girer; canı yeniden bunun üstüne çıkınca durum biter.
- Asayla vuran {battlemageName}, asanın o anki şarj sayısını ekler. Vuruş hasar verirse ve asa dolu değilse önce bir şarj geri gelir; dolu asa bunun yerine fazladan dayanıklılık kaybeder. Örneğin {mage.charges} şarjlı dolu bir {missileWand} {mage.extra} ekler.
- Yakın dövüş silahıyla art arda vuran {gladiator} ek hasar verir: aşağıdaki kombo tablosuna bak.

### Kombo tablosu {#combo}

Yakın dövüş silahıyla art arda vuran {gladiator}, {combo.from}. vuruştan itibaren ek hasar alır. Sonraki vuruşa kadar geçen süre tablodaki tur sayısını aşarsa sayım baştan başlar.

| Vuruş | Ek hasar | Sonrakine en fazla tur |
|---|---|---|
| {combo.early} | {combo.none} | {combo.window1} |
| {combo.hit.2} | {combo.bonus.2} | {combo.window.2} |
| {combo.hit.3} | {combo.bonus.3} | {combo.window.3} |
| {combo.hit.4} | {combo.bonus.4} | {combo.window.4} |
| {combo.hit.5} | {combo.bonus.5} | {combo.window.5} |

Bundan sonraki her vuruş {combo.step} daha fazla ekler ve {combo.shrink} tur daha az süre tanır. Örneğin {combo.last}. vuruşta {ex.combo.damage} hasara {ex.combo.extra} eklenir. Her tur bir vuruşla zincir {combo.last}. vuruşta biter; bir vuruşu {combo.window1} turdan uzun süren silahlarla zincir kurulamaz.

## Yetersiz güç {#low-strength}

Eşyanın güç gereksiniminin gücünden kaç puan yüksek olduğuna bak; her puan üst üste çarpılır. Silah ve zırh ayrı ayrı hesaplanır.

| Eksik puan | Silah: kalan isabet | Silah: saldırı süresi |
|---|---|---|
| {short.0.points} | {short.0.accuracy} | {short.0.delay} |
| {short.1.points} | {short.1.accuracy} | {short.1.delay} |
| {short.2.points} | {short.2.accuracy} | {short.2.delay} |
| {short.3.points} | {short.3.accuracy} | {short.3.delay} |

| Eksik puan | Zırh: kalan sıyrılma | Zırh: yürüme süresi |
|---|---|---|
| {short.0.points} | {short.0.evasion} | {short.0.step} |
| {short.1.points} | {short.1.evasion} | {short.1.step} |
| {short.2.points} | {short.2.evasion} | {short.2.step} |
| {short.3.points} | {short.3.evasion} | {short.3.step} |

Örneğin gücü iki puan eksik olan birinci seviye kahramanın isabeti {ex.shortAccuracy} olur. Yetersiz güç silahın hasarını ve zırh değerini düşürmez.

## Saldırı hızı {#attack-speed}

Bir saldırı, silahın kendi süresi kadar sürer (silahsızken bir tur, ayrıntılar: [silahlar](page:weapons)); bu süre şunlarla çarpılır:

- Yukarıdaki güç cezası.
- Hız yönünde dengelenmiş silah: {imbue.speed}.
- {berserkerName} için çevresindeki sekiz karede en az {berserker.from} yaratık varsa, dost düşman fark etmeden her biri yakın dövüş saldırı süresinden {berserker.share} kadar düşürür. İki yaratıkla süre {berserker.two}, sekiz karenin hepsi doluyken {berserker.eight} olur.
- {ringHaste} için her seviye, yaptığın her şeyi {ring.haste} hızlandırır.
- {slowName} etkisindeyken süre (1 + kalan tur ÷ {slow.divisor}) ile çarpılır: {slow.turns} tur kalmışken {slow.factor}, {slow.half} tur kalmışken {slow.halfFactor}.
- {sniper} ya da {battlemageName} fırlatışı isabet edince hedefi işaretler; ona yapılan sonraki fırlatışın süresi {sniperMark} olur. İşaret yalnızca silahın olağan saldırı süresinin {markLasts} kadar sürer, bu yüzden hemen tekrar fırlat.

Örneğin {spear} ile bir vuruş, gücün yetiyorsa {ex.spear.fit} tur, bir puan eksikse {ex.spear.short} tur sürer.

{crippleName} etkisi yalnızca yürümeyi etkiler (süre {cripple}), saldırmayı etkilemez. Çok aç olmayan ve giydiği zırha gücü yeten {freerunnerName}, {freerunner.speed} hızla koşar.
