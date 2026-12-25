import type { WikiTranslation } from '../../core/translations';
import type { en } from './en';

export default {
  potionLooks: 'Olası görünümler',
  scrollLooks: 'Olası rünler',
  drinking: 'İçince',
  throwing: 'Fırlatınca',
  reading: 'Okuyunca',
  where: 'Nereden bulunur',
  potionShare: 'Rastgele iksirlerdeki payı',
  scrollShare: 'Rastgele parşömenlerdeki payı',
  notRandom: 'rastgele asla çıkmaz',
  notSold: 'satılmaz',
  startKnown: 'Baştan tanımlanmış olduğu sınıflar: {classes}',
  region: 'Katlar',
  count: 'Sayı',
  average: 'Ortalama',
  quota: 'Her bölge için ayrılan sayı (tüm oyun boyunca sayılır):',
  lost: '{depth}. kata ayrılanlar hiç yerleştirilmez, bu yüzden o pay yok olur.',
  inShop: 'Her dükkân en az {n} tane satar.',
  inRoom: 'Şu odanın bulunduğu katta bundan bir tane daha olur: {room}',
  brew: '{pot}: bu tohumdan {n} tane kullanırsan {chance} şansla bu iksir çıkar: {seed}',
  brewOne:
    '{pot}: bu tohumdan bir tane ile {others} tane başka tohum kullanırsan {chance} şansla bu iksir çıkar: {seed}',
  fromWell: 'Bunu elde etmek için {well} içine şunu fırlat: {from}',
  fromAltar: 'Şu odada yeterince yaratık kurban etmenin ödülü: {room}',
  noHealing: '“{challenge}” meydan okumasında bunun yerini altın alır.',
  potionRandom:
    'Hangi rengin hangi iksir olduğu her oyunda yeniden karışır. Bir iksir, sen onu tanıyana kadar rengiyle anılır.',
  potionUnknownPrice: 'Tanımlanmamış her iksirin değeri aynıdır:',
  potionThrowRule:
    'Fırlatılan iksir düştüğü yerde parçalanır. Kuyuda ya da uçurumda parçalanmaz. Kendi ayağının dibine fırlatmak içmekle aynıdır.',
  potionAsk:
    'İksir tanındıktan sonra oyun bazılarında önce sana sorar. İçmeden önce sorulanlar: {harmful}. Fırlatmadan önce sorulanlar: {helpful}.',
  potionWell:
    '{well} içine fırlatılan iksir başka bir iksire dönüşür. İstisnalar: {strength} ve {might}, ikisi de şuna dönüşür: {might}.',
  healDrink: 'Canın tamamen dolar ve şu etkiler silinir: {effects}',
  expDrink: '{n} seviye atlarsın.',
  strengthDrink: 'Kalıcı olarak güç +{n}.',
  mightDrink: 'Kalıcı olarak güç +{str} ve maksimum can +{hp}.',
  buffDrink: '{turns} tur boyunca {effect} etkisi alırsın.',
  invisibilityEnds:
    'Görüş alanında düşman varken yakın dövüşte saldırmak, asa kullanmak, parşömen okumak ya da savaşçı zırhıyla atılmak bunu bitirir. Menzilli silahlar bitirmez.',
  noEffectThrown:
    'Kendi ayağının dibinden başka bir yere fırlatılırsa bunlar yalnızca parçalanır, kimseyi etkilemez ve tanımlanmamış kalır: {list}',
  breaksInSight: 'Bunlardan birinin parçalandığını görmek onu tanımlar: {list}',
  asDrunk: 'Bunlardan birini içersen iksir kendi ayağının dibinde parçalanmış olur: {list}',
  gasSpread:
    'Yayılan bir bulut salar. Açık alanda en fazla {tiles} kare kaplar ve yaklaşık {turns} tur sonra dağılır; duvarlar ikisini de değiştirir.',
  toxicHurts:
    'Buluttaki herkes (sen dahil), bağışık değilse her tur hasar alır. Hasar, maksimum can ve kat arttıkça büyür:',
  maxHealth: 'Maksimum can {n}',
  paralyses:
    'Buluttaki herkes (sen dahil), bağışık değilse {effect} etkisi alır; etki, buluttan çıktıktan sonra {turns} tur daha sürer. Hasar almak etkiyi erken bitirebilir.',
  gasesCancel:
    'İki gazın buluştuğu yerde {toxic} ile çıkan gaz, {paralytic} ile çıkan daha seyrek gazı temizler ve kendisi seyrelmez.',
  flameBreaks:
    'Kareyi ateşe verir; yakacak bir şey yoksa ateş {turns} tur sürer. Ateş, yanındaki çimen ve kapı gibi yanıcı şeylere yayılır.',
  burningDoes:
    'Ateşteki yaratık, bağışık değilse {effect} etkisi alır: en fazla {turns} tur boyunca her tur {damage} hasar. Havada süzülmüyorsan su bunu söndürür. Sen yanarken sırt çantanda açıkta duran parşömenler yanabilir.',
  frostBreaks:
    'En fazla {reach} kare uzağa kadar her yeri dondurur (duvarların içinden geçmez) ve oradaki ateşi söndürür.',
  frozenDoes:
    'Oradaki herkes (sen dahil), bağışık değilse {turns} tur boyunca {effect} etkisi alır ve hiçbir eylem yapamaz. Herhangi bir hasar etkiyi bitirir. Donmak yanmayı da bitirir.',
  purityClears:
    'En fazla {reach} kare uzağa kadar {toxic} ve {paralytic} ile çıkan gazları temizler. Yalnızca temizlenecek gaz varsa ya da sen bu menzildeysen tanımlanır.',
  scrollRandom:
    'Hangi rünün hangi parşömen olduğu her oyunda yeniden karışır. {wipe} her zaman aynı görünür.',
  scrollUnknownPrice: 'Tanımlanmamış her parşömenin değeri aynıdır:',
  scrollRule:
    'Okumak bir tur sürer ve parşömeni tanımlar ({mirror} yalnızca en az bir {image} ortaya çıkarsa). Körken okuyamazsın.',
  scrollBurns:
    'Yerde açıkta duran parşömenler ateşte yanar, {wipe} hariç. {holder} içindeki parşömenler sen yanarken güvendedir.',
  scrollChallenge:
    '“{challenge}” meydan okumasında parşömenlerin yerini altın alır; {upgrade} ve {wipe} hariç.',
  identifyRead: 'Tanımlamak için bir eşya seç.',
  mappingRead: 'Gizli kapılar ve tuzaklar dahil tüm katı gösterir.',
  rechargeRead: 'Taşıdığın her asanın şarjını doldurur.',
  uncurseRead:
    'Üzerindekilerin ve doğrudan sırt çantanda duranların (içindeki çantalardakiler hariç) lanetini kaldırır ve {effect} etkisini siler.',
  teleportRead: 'Seni bu katta rastgele bir yere taşır.',
  teleportFails: 'Şu katlarda yerin değişmez, parşömen yine de harcanır: {floors}',
  challengeRead:
    'Kattaki canavarlar yerini öğrenip oraya yönelir ve her {mimic} kendini belli eder. Görüş alanındaki canavarlar ayrıca, sana uzaklıkları kaç kareyse o kadar tur {effect} etkisi alır.',
  terrorRead:
    'Görüş alanındaki canavarlar {effect} etkisiyle {turns} tur boyunca senden kaçar. İlk turdan sonra alınan hasar bunu bitirir.',
  lullabyRead: 'Görüş alanındaki canavarlar uykuya dalar ve bir şey uyandırana kadar uyur.',
  psionicRead:
    'Görüş alanındaki canavarlar hasar alır ve {target} tur boyunca {effect} etkisi alır. Sen de {hero} tur boyunca bu etkiyi alırsın.',
  psionicDamage: 'Hasar, canavarın maksimum canına bağlıdır:',
  mirrorRead:
    'Yanındaki boş karelerde en fazla {images} {image} oluşturur. Bunlar senin içinden teker teker süzülüp çıkar ve kendi görebildikleri canavarlarla dövüşür.',
  mirrorImage:
    'Her birinin {health} canı vardır ve kendi vuruşu bir kez isabet edince kaybolur. İsabeti seninkiyle aynıdır; hasarı ise ortaya çıktığı anda bir kez belirlenir. {toxic} ile çıkan gaz ve {burning} etkisi bu görüntülere zarar vermez.',
  upgradeRead:
    'Bir eşya seç: {n} seviye kazanır ve varsa laneti kalkar. Kırık eşya seviye kazanmaz, onarılır.',
  enchantRead:
    'Bir silah ya da zırh seç: rastgele bir efsun veya rün kazanır, varsa laneti kalkar ve onarılır.',
  wipeRead:
    'Baş düşmanlar hariç kattaki yaratıkları öldürür. Görev verenler ve dükkâncılar da ölür. Deneyim ve ganimet her zamanki kurallara göre verilir.',
  wipeShop: 'Satıştaki mallar bedava olur ve her {mimic} sandığı normal bir eşya yığınına dönüşür.',
  wipeBurns:
    'Sırt çantanda açıkta dururken sen yanarsan: ateş bu parşömeni seçerse {chance} şansla yanar.',
  wipeBag:
    'Diğer parşömenler gibi {holder} içine girer; oradayken senin yanman bu parşömene zarar veremez.',
  shopkeeper:
    '{shopkeeper} görüş alanındayken bunlardan birini okursan çekip gider ve mallar yok olur: {list}',
  unaffected: 'Şunlara etkisi yoktur: {list}',
  resisted: 'Şunlara daha az hasar verebilir: {list}',
  whenDrunk: 'içilince',
  inFrost: 'donma alanında',
  rageCondition: 'görüş alanındaki canavarlar; tur sayısı kare olarak uzaklığa eşittir',
  onEnemies: 'görüş alanındaki canavarlar',
  onYou: 'okuyan',
  shopOnFloors: 'Dükkân fiyatı ({floors}. katlar)',
  immunityBlocks: 'Bağışıkken {gas} yüzünden hasar almazsın ve şu etkiler sana işlemez: {list}',
  images: 'Şunlar görüş alanındaki kendi {image} üzerinde de etkilidir: {list}',
  deaf: 'Şunlar gelmez: {list}',
  wipeSkeleton: 'Bir {skeleton} ölürken yine patlar ve sana hasar verebilir.',
  noneChance: 'Hiç çıkmaması',
  shopRandomPotions: 'Her dükkân ayrıca rastgele {n} iksir satar.',
  shopRandomScrolls: 'Her dükkânın ayrıca sattığı rastgele parşömen sayısı: {n}',
  laboratory: '{room} içinde duran iksirler: {n}. Bazıları o kata ayrılanlardan olabilir.',
  library: '{room} içinde duran parşömenler: {n}. Bazıları o kata ayrılanlardan olabilir.',
  brewQuest:
    '{wandmaker} tarafından verilen görevlerden biri şunu ister: {seed}. Bunu iksir yapımında kullanırsan o görevi tamamlayamazsın.',
  brewMore:
    '{pot} içine tek seferde {n} tohumdan büyük bir yığın koyarsan tohumların hepsi tek bir iksire harcanır. Rastgele iksir çıkma şansı bir bölü tohum sayısıdır: tohum ne kadar çoksa tohuma uyan iksir o kadar olasıdır.',
  foundNone: '{depth}. katta hiç yoktur.',
  frozenElemental: '{elemental} donduğu anda ayrıca {damage} hasar alır.',
  pickRule:
    'Şunlar bir eşya seçmeni ister: {list}. Tanımlanmamış bir parşömende seçmekten vazgeçip onaylarsan parşömen harcanır ve tur geçer. Bilinen parşömen sırt çantana geri döner ve tur geçmez.',
  mindVisionRule:
    '{effect} etkisi sürerken kattaki her canavar ve varsa {shopkeeper}, şu parşömenler için görüş alanında sayılır: {list}',
  rageMeans:
    '{effect} etkisi görmelerini engellemez: tek sonucu, hareket ederken tuzaklardan ve diğer tehlikeli karelerden artık kaçınmamalarıdır.',
  labFloors: 'Şu katlarda sık sık {room} bulunur: {floors}',
  foundSplit:
    'sık sık laboratuvar bulunan normal katlarda yaklaşık {lab}, diğer normal katlarda yaklaşık {other}',
  foundEven: 'normal katlarda yaklaşık {chance}',
  quotaFloorTitle: 'Ayrılan kopyalardan birinin belirli bir katta bulunma şansı:',
  upgradeMayStrip:
    'Efsunlu ya da rünlü bir eşyayı yükseltmek efsunu veya rünü silebilir. Şanslar: {page}',
  potionRulesTitle: 'Tüm iksirlerin kuralları',
  scrollRulesTitle: 'Tüm parşömenlerin kuralları',
  potionRiskTitle: 'Tanımlanmamış iksir içmek',
  scrollRiskTitle: 'Tanımlanmamış parşömen okumak',
  riskWhat: 'Ne olur',
  riskShare: 'Payı',
  potionRiskNote:
    'Paylar yalnızca rastgele üretilen iksirlere göredir; {strength} gibi ayrılanlar sayılmaz. Bildiğin türler bilinmeyen iksir olamaz, bu yüzden paylar değişir.',
  scrollRiskNote:
    'Paylar yalnızca rastgele üretilen parşömenlere göredir; {upgrade} gibi ayrılanlar sayılmaz. Satırlar birbiriyle örtüşür. Bildiğin türler bilinmeyen parşömen olamaz, bu yüzden paylar değişir.',
  riskToxic: 'Ayağının dibinde zehirli gaz: {potion}',
  riskParalytic: 'Ayağının dibinde felç gazı: {potion}',
  riskFlame: 'Alev alırsın: {potion}',
  riskFrost: 'Donarsın: {potion}',
  riskSafe: 'Zararlı bir şey olmaz',
  riskChallenge: 'Kattaki canavarlar üstüne gelir: {scroll}',
  riskBlind: 'Kör olursun (görüş alanındaki canavarlar hasar alır): {scroll}',
  riskTeleport: 'Katta başka bir yere taşınırsın: {scroll}',
  riskPick: 'Bir eşya seçmen gerekir; vazgeçip onaylarsan parşömen boşa gider: {scroll}',
  riskShop: 'Görüş alanındaki dükkâncı gider ve mallar yok olur: {scroll}',
  inGas: 'gazının içinde',
  inFire: 'çıkardığı ateşte',
  ordinaryFloors: 'Normal kat, baş düşman katı olmayan ve dükkân bulunmayan kattır.',
  potionShopkeeper:
    '{shopkeeper} üzerinde bunlardan birini parçalarsan çekip gider ve mallar yok olur: {list}',
} satisfies WikiTranslation<typeof en>;
