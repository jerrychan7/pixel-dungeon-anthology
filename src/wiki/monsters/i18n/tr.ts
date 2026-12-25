import type { WikiTranslation } from '../../core/translations';
import type { en } from './en';

export default {
  respawnPointer:
    'Öldürdüğün canavarların yerine yavaş yavaş yenileri gelir, gece daha hızlı. Ayrıntılar: {page}.',
  introHit:
    'Vurma şansları, hiçbir ekipmanı olmayan ve seviyesi belirtilen kata eşit bir savaşçıya göredir. Seni fark etmemiş canavar sıyrılamaz.',
  introResist:
    'Direnç gösterilen bir kaynak, sıfır ile tam hasarı arasında rastgele hasar verir. Bağışık canavar o kaynaktan hasar almaz ve onun etkisine de girmez.',
  introLevel:
    'Deneyimden sonra yazan seviye, o deneyimi hâlâ alabilen en yüksek kahraman seviyesidir. Kahraman bu seviyeyi {n} seviyeden fazla aşınca normal ganimet de düşmez olur.',
  monster: 'Canavar',
  variantTag: 'Nadir tür',
  rangedTag: 'Menzilli',
  byWeapon: 'Silaha göre',
  notSpawned:
    'Katların normal canavarları arasında değiller. Her maddede onlarla nasıl karşılaşılacağı yazar.',
  hitAgainst:
    'Vurma şansları, ekipmansız ve seviyesi canavarın yaygınlaşmaya başladığı kata eşit bir savaşçıya göredir. Kat her maddede yazar.',
  meleeDamage: 'Yakın dövüş hasarı',
  attackTime: 'Saldırı başına tur',
  speed: 'Hareket hızı',
  speedValue: 'Kahramanınkinin {n} katı',
  flying: 'Uçar',
  yes: 'Evet',
  resists: 'Direnç',
  immune: 'Bağışıklık',
  experienceValue: '{n}, {level}. kahraman seviyesine kadar',
  none: 'Yok',
  byDepth: 'Katlara göre',
  weapon: 'Silah',
  accuracy: 'İsabet',
  anyScroll: 'Rastgele bir parşömen',
  anyPotion: 'Rastgele bir iksir',
  anyWeapon: 'Rastgele bir silah',
  gold: '{n} altın',
  variant:
    'Nadir bir {base} türü. Yalnızca kata girildikten sonra gelen canavarlar arasında çıkar: gelecek olan her {base} yerine {chance} şansla bu gelir.',
  hasVariant: 'Nadir tür: {variant}.',
  bleed: 'Her vuruşu {chance} şansla, o vuruşun hasarı kadar güçlü {effect} etkisi verir.',
  steal:
    'Elinde bir şey yokken vuruşu, kuşanmadığın bir şeyini çalar ve kaçar. Yığının tamamını ya da içindekilerle birlikte bütün bir çantayı alır. Öldürülünce çaldığını düşürür.',
  fleeGold: 'Kaçarken yediği her silah vuruşunda {n} altın düşürür.',
  blind: 'Başarılı bir hırsızlık sana ayrıca {turns} tur süren {effect} etkisi verir.',
  batHeal: 'Verdiği hasar kadar can yeniler, en fazla maksimum canına kadar.',
  enraged:
    'Canı {health} değerinin altına düşünce çılgına döner ve {damage} hasar verir. Çılgına dönmek ona bir tura mal olur.',
  poison:
    'Her vuruşu {chance} şansla {turns} tur süren {effect} etkisi verir. Ardından geri çekilir; etki bitene ya da köşeye sıkışana kadar arkasında ağ örer.',
  burn: 'Her vuruşu {chance} şansla en fazla {burn} tur süren {effect} etkisi verir. Daha erken sönebilir: canın ne kadar azsa bu o kadar olasıdır. Su da söndürür.',
  frost: 'Dondurulunca {damage} hasar alır.',
  disarm:
    'Her vuruşu {chance} şansla silahını ayağının dibine düşürür. {knuckles} ve lanetli silahlar elinde kalır.',
  paralyse: 'Her vuruşu {chance} şansla {turns} tur süren {effect} etkisi verir.',
  charm:
    'Her vuruşu {chance} şansla {turns} tur süren {effect} etkisi verir. Etki bitene kadar bu canavara yakın dövüşte vuramazsın; menzilli silahlar ve asalar her zamanki gibi işler.',
  blink:
    'Gideceği yeri görebiliyorsa ve orası {n} kareden daha uzaksa, yürümek yerine oraya ışınlanır. Bu hiç zaman almaz, yani hemen saldırabilir. Yeniden ışınlanmadan önce {steps} adım yürümek zorundadır.',
  keepAway: 'Komşu kareye saldıramaz: uzaktan atış yapar ve senden geri çekilir.',
  cripple: 'Her vuruşu {chance} şansla {turns} tur süren {effect} etkisi verir.',
  splash:
    'Ona silahla vurunca sana asit sıçrar: hasarı sıfır ile senin vuruşunun tam hasarı arasında değişir.',
  gas: 'Ona yapılan her silah vuruşunda felç gazı salar.',
  explosion:
    'Ölünce patlar ve sen dahil yanındaki herkese {damage} hasar verir. Zırh bunun bir kısmını emer.',
  split:
    'Bir silah vuruşu onu ne öldürür ne de ölmek üzere bırakırsa ve yanında boş bir kare varsa ikiye bölünür, kalan can iki parça arasında paylaşılır. {burning} ve {poison} etkileri yeni parçaya da geçer.',
  shamanZap:
    'Uzaktan yıldırım atar: {damage} hasar (suda duruyorsan {wet}), zırhı yok sayar, her atış {time} tur sürer, vurma şansı {hit}. Yanındayken yıldırım atmaz, yalnızca yakın dövüşte vurur.',
  warlockZap:
    'Uzaktan gölge oku atar: {damage} hasar, zırhı yok sayar, her atış {time} tur sürer, vurma şansı {hit}. Yanındayken yalnızca yakın dövüşte vurur.',
  weaken: 'İsabet eden atış {chance} şansla {turns} tur süren {effect} etkisi verir.',
  gaze: 'Tek saldırısı ölüm bakışıdır: {damage} hasar, zırhı yok sayar, her kullanım {time} tur sürer, vurma şansı {hit}. Işın, hat üzerindeki herkese vurabilir, diğer canavarlara ve yaratıklara da.',
  curse:
    'Her eyleminde {n} can yeniler: saldırırken ya da dururken her tur, yürürken ise yalnızca {turns} turda bir. Vuruşları, arkandaki kare boşsa seni bir kare geriye iter. Ölünce yerine {ghost} geri döner.',
  mimicGold: 'Her vuruşu {chance} şansla altınının {share} kadarını yere düşürür.',
  statueHit:
    'Hasar alana, {terror} ya da {amok} etkisine girene veya {lullaby} ile uyutulana kadar kıpırdamaz. Hasarı, hızı ve isabeti elindeki efsunlu silahtan gelir.',
  whereStatue: '{room} içinde durur.',
  wherePiranha: '{room} içindeki suda yaşar, sudan çıkınca ölür.',
  whereWraith:
    'Bir mezarı açınca senin üstündeki, altındaki ve yanlarındaki her boş karede birer tane belirir. İçinde lanetli eşya olan iskelet kalıntıları ise bulundukları yerde bir tane salar.',
  whereMimic:
    'Bazı sandıklar mimiktir: {from}. kattan itibaren normal sandıklar, {treasury} içindeki bazı sandıklar ({first}. katta bile) ve {king}. katta {ratKing} içindeki bir sandık. Sandığın içindekini düşürür.',
  whereFetid:
    '{ghost} için {skull} getirme görevini kabul ettikten sonra, o katta ilk kez bir {rat}, {gnoll} ya da {crab} öldürdüğünde ortaya çıkar.',
  whereCurse:
    'Lanetten kurtulmasına yardım etmeyi kabul ettiğinde {ghost} yerine bu canavar belirir.',
  ifLevel: 'kahraman seviyesi en fazla {level} iken',
  ifSkeletonWeapon: 'kahraman seviyesi en fazla {level} iken',
  ifStatueWeapon: 'elinde tuttuğu silah',
  ifRose:
    'yalnızca {ghost} için {rose} getirme görevi sırasında; bu, ilk öldürmedeki şanstır ve kesinleşene kadar artar',
  ifImp: 'yalnızca {imp} için bu canavar türüyle ilgili görevi yaparken',
  onHit: 'vuruşu isabet edince',
  source: {
    Electricity: 'yıldırım (kaynakları: {wand}, {shock}, {potential} ve {trap})',
    ToxicGas: 'zehirli gaz',
    Sleep: 'büyülü uyku',
  },
  aboutFigures: 'Bu sayılar hakkında',
  introDuration: 'Süreler {ring} olmadan verilir; bu yüzük bazılarını kısaltır.',
  statueDrop: 'Elinde tuttuğu silahı düşürür (şanslar yukarıdaki tabloda).',
  ifSkull: 'yalnızca {ghost} için {skull} getirme görevi sırasında; yalnızca o zaman ortaya çıkar',
  statueTable:
    'Tablo yükseltilmemiş silahları gösterir; heykel {chance} şansla yükseltilmiş bir silah tutar ve o zaman daha çok hasar verir. Sayılar, şimdiye kadar {count} {potion} çıktığı varsayılarak hesaplanır.',
  betweenRows: 'Yalnızca bazı katlar yazılıdır; diğerleri komşu satırlara yakındır. ',
  healthStep: 'Can her katta {n} artar.',
  pieces: '{n} adet',
  enchantEffect: '{name} efsunu',
  hitRow: 'Vurma şansları',
  hitValue: '{depth}. kat: sana vurma şansı {hitsYou}; ona vurma şansın {youHit}',
  floors: 'Katlar',
  sameAsBase: 'Burada yazmayan her şey {base} ile aynıdır.',
  sameDrops: 'Ganimeti {base} ile aynıdır.',
  skeletonWeapon:
    'Birkaç çekilişten en az yükseltilmiş silahı alır; güç gereksinimi gücüne yakın olanlar daha sık çıkar. Sayılar, şimdiye kadar {count} {potion} çıktığı varsayılarak hesaplanır.',
  splitChance: '{times} kez bölünmüş sinek sürüsünden {potion} düşme şansı, sırasıyla: {list}.',
} satisfies WikiTranslation<typeof en>;
