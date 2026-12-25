<!-- en: 845a82434625 -->
## Deneyim ve kahraman seviyeleri {#hero-levels}

L seviyesinden sonrakine geçmek {xp.base} + {xp.step} × L deneyim ister: başta {xp.first}. Artan deneyim sonraki seviyeye aktarılır. {experiencePotion}, sonraki seviye için eksik olan deneyimin tam kendisini verir. {ankh} ile dirilmek, sonraki seviye için biriken deneyimi siler. Tablo yalnızca bazı seviyeleri gösterir; gerisi formülle bulunur.

{table.xp}

Her seviye +{gain.health} maksimum can (ve o kadar can yenileme), +{gain.attack} isabet ve +{gain.defense} sıyrılma verir. Kahraman {start.attack} isabet ve {start.defense} sıyrılmayla başlar. Seviyeler güç vermez.

Başlangıç canı sınıfa bağlıdır: [kahramanlar](page:heroes#compare).

## Gizli şeyleri fark etmek {#noticing}

Kahraman yürürken yakındaki gizli kapıyı ya da tuzağı fark edebilir. Her gizli kare için şans {awareness.last}. seviyeye kadar artar, sonra aynı kalır. Bilerek aramak, yanındaki gizli şeyleri her zaman bulur.

Kayıtlı oyunu yüklemek, bu şansı kahraman {awareness.first}. seviyedeymiş gibi hesaplar. Bu yalnızca sonradan {awareness.last}. seviyeye ya da daha düşük bir seviyeye atlanınca düzelir; yani {awareness.last}. seviyeden itibaren başlangıç değerinde kalır.

{table.awareness}

## Canavarlardan deneyim {#monster-experience}

Canavar yalnızca kahramanın seviyesi o canavarın sınırını aşmamışken deneyim verir. Canavarı sen de öldürsen başka bir şey de öldürse deneyimi alırsın. Rastgele eşya düşürme, kahraman bu sınırın en fazla {loot.margin} seviye üstündeyken sürer, daha yukarıda durur; karşılaştırılan seviye, bu canavarın deneyimini aldıktan sonraki seviyedir.

{table.mobs}

{mimic} katla birlikte güçlenir ve daha çok deneyim verir:

{table.mimic}

Deneyim vermeyenler: {none}.

## Alt sınıflar {#subclasses}

{tomeItem} okumak bir alt sınıf verir; onu {tome.depth}. kattaki {tengu} düşürür. Kitabın nasıl alınacağı ve sekiz alt sınıfın her birinin ne yaptığı şurada: [kahramanlar](page:heroes#subclasses).

## Eşya yükseltme {#upgrading}

{upgradeScroll} silahlarda, zırhlarda, asalarda ve yüzüklerde işe yarar. Yükseltilemeyenler bumerang dışındaki menzilli silahlar ile şunlardır: {notUpgradable}. Yükseltme ayrıca laneti kaldırır, dayanıklılığı yeniler ve eşyanın lanetli olmadığını gösterir. Tanımlanmamış bir eşyanın seviyesini açığa çıkarmaz. Kırık eşyada parşömen seviye eklemez, yalnızca onarır ve laneti kaldırır.

{table.upgrade}

Seviye eklemenin diğer yolları:

- Görevden sonra {blacksmith} bir kez yeniden döver: ona aynı türden iki eşya ver; ikisi de tanımlı olmalı, ne lanetli ne de sıfırın altında olmalı. Seviyesi yüksek olan yükseltilir, diğeri yok olur.
- Yükseltilmiş bir {shortSword} yeniden dövmede harcanabilir: tükenir ve başka bir yakın dövüş silahı ({boomerang} olmaz) yükseltilir. Bu {reforge.turns} tur sürer.
- Aynı türden birden fazla asa taşıyorsan birleştirebilirsin. Görev ya da tanımlama gerekmez. Birleştirmeyi başlattığın asa kaybolur; seçtiğin asa kalır ve ikisinin yüksek olanından bir seviye yukarıda olur. Bu {merge.turns} tur sürer. Sonucun seviyesi yalnızca iki seviye de biliniyorsa gösterilir.
- Yükseltilmiş bir {magicMissile} için büyü bozulabilir: asa kaybolur ve seçtiğin başka bir asa yükseltilir. Bu {disenchant.turns} tur sürer.

## Efsunu kaybetmek {#enchantment-loss}

Efsunlu bir silahı ya da rünlü bir zırhı yükseltmek efsunu ya da rünü silebilir. Yükseltmeden önceki seviye L için şans (L − {loss.one}) / L olur. {loss.one} seviyesinde ve altında asla olmaz. Tablonun üstündeki seviyeler de aynı kurala uyar. {shortSword} ile yeniden dövmek efsunu her zaman korur; {blacksmith} dövünce ise efsun, diğer yükseltmelerde olduğu gibi silinebilir. {enchantScroll} yalnızca yakın dövüş silahlarında, {boomerang} üzerinde ve zırhta işe yarar: seviyeyi değiştirmeden yeni bir efsun ya da rün verir.

{table.loss}

## Dayanıklılık {#durability}

Yalnızca yükseltilmiş eşyalar aşınır. Silah her isabet eden vuruşta, zırh yediğin her vuruşta, asa her ateşleyişte, yüzük de takılı her turda bir kullanım kaybeder. Eşyanın seviyesini biliyorsan kırılmak üzereyken ve kırıldığında uyarılırsın; seviyesi bilinmeyen eşya hiç uyarı vermez. Onarılana kadar kırık silah, zırh ya da asa yükseltilmemiş gibi etki eder; ancak istediği güç ve asanın en yüksek şarj sayısı yükseltilmiş haliyle kalır. Kırık yüzük birinci seviye yüzük gibi çalışır. {upgradeScroll} hepsini onarır. {enchantScroll} yakın dövüş silahlarını, {boomerang} eşyasını ve zırhı onarır. {weightstone} bir yakın dövüş silahını ya da {boomerang} eşyasını onarır; o anki dengeden farklı bir denge seçmen gerekir. Her ek seviye eşyayı aynı sayıda kullanım daha erken kırar; bu, +{durability.floor} seviyesinde ulaşılan en düşük değere kadar sürer. Kırılana kadar kullanım sayısı:

{table.durability}

## Lanetler: lanetli ekipman nasıl çıkarılır {#curses}

Lanetli silah, zırh ya da yüzük bir kez kuşanılınca çıkarılamaz. Laneti kaldırmanın yolları:

- {removeCurse} oku. Üstündeki her şeye ve sırt çantandaki eşyalara etki eder, ama diğer çantaların içindeki eşyalara etmez.
- Eşyayı yükselt. Her yükseltme lanetini kaldırır: {upgradeScroll}, {shortSword} ile yeniden dövme, birleştirme ya da {magicMissile} büyüsünü bozma.
- Yakın dövüş silahında, {boomerang} üzerinde ya da zırhta {enchantScroll} kullan.
- {wellOfHealth} suyundan iç ya da {ankh} ile dirilt: ikisi de üstündeki her şeyi serbest bırakır.
