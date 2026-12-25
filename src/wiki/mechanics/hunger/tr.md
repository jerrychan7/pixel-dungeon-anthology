<!-- en: 861ac6730dc1 -->
## Açlık nasıl artar {#growth}

Her kahramanın bir açlık değeri vardır. Sıfırdan başlar, her {interval} turda {gain} artar ve kahraman yemek yiyince düşer.

| Aşama | Değer | Kaçıncı turda | {rogue} |
|---|---|---|---|
| Aç | {hungry} | {hungryAfter} | {rogue.hungry} |
| Çok aç | {starving} | {starvingAfter} | {rogue.starving} |

{rogue} için değer yalnızca her {rogue.interval} turda bir artar. Tablo, yeni başlayan kahramanın her aşamaya hangi turda ulaştığını gösterir. İlk artış sıfırıncı turdadır; yiyerek sıfıra indirdikten sonra yeniden sayım en fazla bir aralık daha uzun sürer. {shadows} etkisindeyken (görüş alanında düşman yokken {garden} ışığında durursun) aralık {interval} tur yerine {shadows.interval} tur olur ({rogue}: {shadows.rogue}).

## Her aşamanın etkisi {#stages}

**Aç**: bir mesaj ve bir simge, başka bir şey yok.

**Çok aç**:

- Her {interval} turda ({rogue}: {rogue.interval}) {starve.chance} şansla {starve.damage} can kaybedersin; bu, yaptığın işi de yarıda keser. Açlıktan ölebilirsin. Tek istisna: {paralysis} etkisindeyken ve yalnızca bir canın kalmışken zarar vermez. Ortalamada yaklaşık {starve.average} turda bir can gider ({rogue} için daha yavaş).
- Can artık yenilenmez ve iyileşene kadar dinlenme durur.
- {freerunner} sıyrılma ve hız bonusları kaybolur.

## Can yenilenmesi {#regeneration}

Çok aç değilken ve canın dolu değilken her {regen.interval} turda bir can yenilersin. {ringMending} bu aralığı kısaltır; negatif seviyeli olanı uzatır:

| Yüzük seviyesi | Can başına tur |
|---|---|
| {mending.0.level} | {mending.0.interval} |
| {mending.1.level} | {mending.1.interval} |
| {mending.2.level} | {mending.2.interval} |
| {mending.3.level} | {mending.3.interval} |
| {mending.4.level} | {mending.4.interval} |
| {mending.5.level} | {mending.5.interval} |
| {mending.6.level} | {mending.6.interval} |
| {mending.7.level} | {mending.7.interval} |

## Ne ne kadar doyurur {#food}

Yemek {eat.turns} tur sürer. Tablo, açlık değerinin ne kadar düştüğünü gösterir. Değer sıfırın altına inemez; fazlası boşa gider. Örneğin açlık {meal.before} iken {ration.name} yersen {meal.after} kalır.

| Yiyecek | Azalan açlık |
|---|---|
| {ration.name} | {ration.energy} |
| {pasty.name} | {pasty.energy} |
| {overpriced.name} | {overpriced.energy} |
| {mystery.name} | {mystery.energy} |
| {chargrilled.name} | {chargrilled.energy} |
| {carpaccio.name} | {carpaccio.energy} |

- {mystery.name}: {mystery.side} şansla kötü bir şey olur ({burning}, {roots}, {poison} ya da {slowName}). Pişirmek ya da dondurmak bunu ortadan kaldırır.
- {carpaccio.name}: {carpaccio.side} şansla iyi bir şey olur ({invisibility}, {barkskin}, olumsuz etkinin giderilmesi ya da can yenileme).
- {warrior} her öğünde en fazla {warrior.heal} can yeniler. {mage} yemek yiyerek asalarını şarj eder.

## Açlığı değiştiren diğer şeyler {#other-changes}

- Sağlık kuyusundan içmek: açlık sıfıra iner.
- {ankh} ile geri dönmek: seni ne öldürmüş olursa olsun açlık sıfırdan başlar.
- {warlock} deneyim kazanınca (bir öldürmeden ya da deneyim iksirinden): açlık {warlock.energy} düşer ve can yenilenir ({warlock.depth}. katta en fazla {warlock.heal}, daha derin katlarda daha çok).
- Merdivenle yukarı ya da aşağı çıkıp inmek: açlık {stairs} artar.
- {pickaxe} ile kara altın kazmak: {pickaxeCost} artar.
- {metabolism} rünüyle seni iyileştirdiğinde: {metabolismCost} artar.

Son üçü, çok açken açlığa bir şey eklemez ve rün o sırada iyileştirmez.

## {ringSatiety} {#ring-of-satiety}

Her artış, {gain} eksi yüzük seviyesidir ve iki yüzüğün etkisi toplanır. Örneğin +{satiety.example} bir yüzük her artışı {satiety.exampleGain} yapar. Negatif seviyeli yüzük açlığı daha hızlı artırır. Daha yüksek seviyeler de aynı kurala uyar. Tablo {rogue} dışındaki kahramanlar içindir.

| Yüzük seviyesi | Her artış | Aç olduğu tur | Çok aç olduğu tur |
|---|---|---|---|
| {satiety.0.level} | {satiety.0.gain} | {satiety.0.hungry} | {satiety.0.starving} |
| {satiety.1.level} | {satiety.1.gain} | {satiety.1.hungry} | {satiety.1.starving} |
| {satiety.2.level} | {satiety.2.gain} | {satiety.2.hungry} | {satiety.2.starving} |
| {satiety.3.level} | {satiety.3.gain} | {satiety.3.hungry} | {satiety.3.starving} |
| {satiety.4.level} | {satiety.4.gain} | {satiety.4.hungry} | {satiety.4.starving} |
| {satiety.5.level} | {satiety.5.gain} | {satiety.5.hungry} | {satiety.5.starving} |
| {satiety.6.level} | {satiety.6.gain} | {satiety.6.hungry} | {satiety.6.starving} |
| {satiety.7.level} | {satiety.7.gain} | {satiety.7.hungry} | {satiety.7.starving} |

## Yiyecek nereden gelir {#food-sources}

- Her kahraman bir {ration.name} ile başlar.
- Her kata oluşturulurken bir parça yiyecek konur ({floor.ration} {ration.name}, {floor.pasty} {pasty.name}), şu katlar hariç: {floors.none}.
- Depo odalarında ve çukur odalarında fazladan yiyecek bulunabilir.
- {shops.all}. katlardaki dükkânlar {overpriced.name} satar, her biri {shops.rations} tane; tüm malları şu sayfada: [katlar](page:floors). {shopFloor21}
- Bazı canavarlar yiyecek düşürür: [canavarlar](page:monsters).
- “{noFood}” meydan okumasında yerde duracak olan yiyecekler altına dönüşür.
