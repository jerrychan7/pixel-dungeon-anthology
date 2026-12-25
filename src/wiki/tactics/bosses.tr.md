<!-- en: 32f80fce0698 -->
## Baş düşmanlara karşı neler işe yarar {#what-works}

Tablo yalnızca felç, dehşet, ninni, zehir, ateş ve zehirli gazı karşılaştırır; bir satırda adı geçmeyen şey işe yarar.

{table.works}

Dehşet, {actors.mobs.Goo}, {actors.mobs.Tengu} ve {actors.mobs.King} adlı baş düşmanların bir süre saldırmasını engeller: iksir içme fırsatı. Ninni pek işe yaramaz: yanlarındayken çabuk uyanırlar.

## {actors.mobs.Goo} {#goo}

{table.goo}

{rules}

- Bir kez hareket edince yukarı çıkan merdiveni su basar; baş düşman ölene kadar böyle kalır. Suda her tur {goo.heal} can yeniler.
- Evre: saldırmadan önce {goo.pumpTurns} tur kendini şişirebilir (“!!!”); şiştikten sonraki saldırı {goo.reach} kare uzağa ulaşır.
- Vuruşları seni [balçığa](entry:actors.buffs.Ooze) bulayabilir.

{advice}

- Uyurken önce uzaktan fırlat: [seni fark etmeden sıyrılamaz](page:mechanics/combat#surprise). {items.rings.RingOfShadows} takmıyorsan, havada süzülmüyorsan ve görünmez değilsen yanına yürümek onu her zaman uyandırır.
- “!!!” görünce onunla arandaki mesafe en az {goo.away} kare olacak kadar uzaklaş: [adım atmak zorunda kaldığı anda şişme boşa gider](entry:actors.mobs.Goo). O kadar uzaklaşamıyorsan kal ve vurmaya devam et.
- Onu kuru zemine çek: [su onu iyileştirir](entry:actors.mobs.Goo).
- Balçık kendiliğinden geçmez: [yıkamak](entry:actors.buffs.Ooze) için suya gir, sonra onu yine sudan uzaklaştır.
- {items.potions.PotionOfLiquidFlame} işe yarar: [ateşe bağışık değil](entry:actors.mobs.Goo), ama [su ateşi söndürür](entry:actors.buffs.Burning).

## {actors.mobs.Tengu} {#tengu}

{table.tengu}

{rules}

- Açık bir düz çizgi boyunca her uzaklıktan vurur; seni görüp vuramadığında ışınlanır.
- Evre: {tengu.attacks} numaralı saldırısından itibaren, yanındaysan saldırmak yerine uzağa ışınlanır, sonra yeniden saymaya başlar. Her ışınlanma arenadaki zemini görünür zehirli dart tuzaklarına çevirebilir. Duvar boyundaki kareler hiç değişmez.
- Arena kapısı kilitlidir; {items.keys.IronKey} dışarıdaki odada bir sandıktadır.

{advice}

- Önce anahtarı al: [sandığı dışarıdaki odada](entry:items.keys.IronKey).
- Tuzaklar yüzünden yolunu uzatma: [yenileri görünür](entry:actors.mobs.Tengu) ve uzak bir kareye dokunduğunda kahraman onların çevresinden yürür; her fazla adım sana bir vuruş daha demektir.
- Yalnızca yakın dövüşün varsa doğrudan yaklaş: [uzaklık sana vurmasını engellemez](entry:actors.mobs.Tengu).

## {actors.mobs.DM300} {#dm300}

{table.dm300}

{rules}

- Her tur durduğu yere zehirli gaz salar.
- Evre: kayalar yalnızca o yürürken düşer (yanındakini felç edebilir) ve etkisiz bir tuzağa basarsa kendini onarır.
- Giriş arkandan kapanır ve baş düşman ölene kadar açılmaz.

{advice}

- Yanında kal, geri çekilme: [yan yanayken yürümez](entry:actors.mobs.DM300); uzaklaşırsan peşinden gelir, kaya düşürür ve onarılır.
- İyileştirme getir ve toparlanmak için uzaklaşmak yerine olduğun yerde iç: [her tur daha çok gaz salar](entry:actors.mobs.DM300).
- Sana doğru yürürken uzaktan saldır, sonra yakın dövüşe geç. [Felç işe yarar](page:tactics/bosses#what-works): uzaktan {items.potions.PotionOfParalyticGas} fırlat, o tutulmuşken uzaktan saldır ve gazın dışında kal.
- Ona karşı dehşet kullanma: yürüyüp gider ve etkisiz bir tuzakta [kendini onarır](entry:actors.mobs.DM300).
- {items.potions.PotionOfPurity} içmek seni {purity.turns} tur boyunca [zehirli gazdan ve felçten korur](entry:actors.buffs.GasesImmunity); dövüşü yakın dövüşle bitirmek için iyidir.

## {actors.mobs.King} {#king}

{table.king}

{rules}

- Zırhı ağırdır. Yardakçıları eksikken saldırmak yerine {actors.mobs.King.Undead} çağırmak için bir kaideye yürür; iki kaideyi sırayla kullanır.
- Evre: canı ne kadar azsa aynı anda o kadar çok yardakçı var olabilir ([tablo](entry:actors.mobs.King)).

{advice}

- Kaideye yürürken saldırmaz, o yüzden peşinden git ve vur: [yardakçıları eksikken çağırmaya gider](entry:actors.mobs.King).
- Önce yardakçıları temizleme: [yalnızca yenilerini çağırır](entry:actors.mobs.King).
- Asan varsa kullan: [asa için vurma zarı atılmaz ve zırh onu azaltmaz](page:mechanics/combat#attack-order).
- Yardakçıların etrafını sarmasına izin verme: vuruşları [felç edebilir](entry:actors.mobs.King.Undead).
- Yardakçılar ondan sonra da yaşar ve saldırmayı sürdürür: öylece gidebilirsin, çünkü onları öldürmek [deneyim vermez](entry:actors.mobs.King.Undead).

## {actors.mobs.Yog} {#yog}

{table.yog}

{rules}

- Merdivenden ayrıldığında iki yumrukla birlikte ortaya çıkar ve merdivenler kaybolur. Kendisi ne hareket eder ne saldırır.
- Evre: yumruklar yaşarken çok daha az hasar alır ([oranlar](entry:actors.mobs.Yog)). Onu öldürmek yumrukları da öldürür.
- Ona yakın dövüş ya da menzilli silahla vurmak yanında bir {actors.mobs.Yog.Larva} doğurur.
- {actors.mobs.Yog.RottingFist} suda iyileşir; {actors.mobs.Yog.BurningFist} uzaktan saldırır ve çevresini ateşe verir.

{advice}

- Gövdeden önce yumrukları öldür: [onlar yaşarken gövdeye vurmak büyük oranda boşa gider](entry:actors.mobs.Yog).
- Gövdeye asayla saldır: [yalnızca yakın dövüş ve fırlatma vuruşları larva doğurur](entry:actors.mobs.Yog.Larva).
- {actors.mobs.Yog.RottingFist} ile kuru zeminde dövüş: [su onu iyileştirir](entry:actors.mobs.Yog.RottingFist).
- Asan ya da fırlatacak silahın varsa {actors.mobs.Yog.BurningFist} ile uzaktan dövüş: [uzaktan saldırısı iki kat uzun sürer](entry:actors.mobs.Yog.BurningFist). Yaklaşmak yalnızca çok ağır zırhla kârlıdır.
- Yumruğun yanında dururken su işe yaramaz, çünkü yumruk zemini her tur yeniden tutuşturur: uzaklaş, sonra [suya gir](entry:actors.buffs.Burning).
- Dövüşün ortasında ana menüye çıkıp yeniden yükleme: [orijinalden korunan bir hata gövdeyi daha dayanıklı yapar](entry:actors.mobs.Yog). Ara vermen gerekirse bütün sayfayı kapat ve yeniden aç.
