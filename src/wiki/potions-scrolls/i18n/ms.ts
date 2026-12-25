import type { WikiTranslation } from '../../core/translations';
import type { en } from './en';

export default {
  potionLooks: 'Kemungkinan rupa',
  scrollLooks: 'Kemungkinan rune',
  drinking: 'Diminum',
  throwing: 'Dilontar',
  reading: 'Dibaca',
  where: 'Cara mendapatkannya',
  potionShare: 'Peratusan antara posyen rawak',
  scrollShare: 'Peratusan antara skrol rawak',
  notRandom: 'tidak pernah muncul secara rawak',
  notSold: 'tidak dijual',
  startKnown: 'Sudah dikenal pasti sejak awal oleh: {classes}',
  region: 'Aras',
  count: 'Bilangan',
  average: 'Purata',
  quota: 'Diperuntukkan bagi setiap wilayah, dikira sepanjang permainan:',
  lost: 'Aras {depth} tidak pernah meletakkan item yang diperuntukkan untuknya, jadi bahagian itu hilang.',
  inShop: 'Setiap kedai menjual sekurang-kurangnya {n}.',
  inRoom: 'Aras yang mempunyai bilik ini turut mempunyai satu posyen ini: {room}',
  brew: '{pot}: {n} benih ini menghasilkan posyen ini dengan peluang {chance}: {seed}',
  brewOne:
    '{pot}: satu benih ini bersama {others} benih lain menghasilkan posyen ini dengan peluang {chance}: {seed}',
  fromWell: 'Anda memperolehnya dengan melontar item lain ke dalam {well}, iaitu: {from}',
  fromAltar: 'Ganjaran kerana mengorbankan cukup banyak makhluk di bilik ini: {room}',
  noHealing: 'Dengan cabaran “{challenge}”, ia diganti dengan emas.',
  potionRandom:
    'Padanan warna dengan posyen dirawakkan setiap permainan. Selagi anda belum mengenali sesuatu posyen, ia dinamakan mengikut warnanya.',
  potionUnknownPrice: 'Setiap posyen yang belum dikenal pasti sama nilainya:',
  potionThrowRule:
    'Posyen yang dilontar pecah di tempat ia jatuh. Ia tidak pecah di dalam perigi atau jurang. Melontarnya ke kaki sendiri sama seperti meminumnya.',
  potionAsk:
    'Setelah posyen dikenali, permainan bertanya dahulu sebelum anda minum {harmful}, atau melontar {helpful}.',
  potionWell:
    'Posyen yang dilontar ke dalam {well} keluar sebagai posyen lain. Pengecualian: {strength} dan {might} kedua-duanya keluar sebagai {might}.',
  healDrink: 'Memulihkan semua hayat dan menghilangkan: {effects}',
  expDrink: 'Tahap anda meningkat sebanyak {n}.',
  strengthDrink: 'Kekuatan +{n}, secara kekal.',
  mightDrink: 'Kekuatan +{str} dan hayat maksimum +{hp}, secara kekal.',
  buffDrink: 'Anda mendapat kesan {effect} selama {turns} giliran.',
  invisibilityEnds:
    'Jika ada musuh dalam pandangan, serangan jarak dekat, penggunaan tongkat sakti, pembacaan skrol atau lompatan zirah satria menamatkannya. Senjata lontar tidak menamatkannya.',
  noEffectThrown:
    'Jika dilontar ke mana-mana selain kaki sendiri, posyen ini hanya pecah tanpa kesan kepada sesiapa dan kekal belum dikenal pasti: {list}',
  breaksInSight: 'Melihat salah satu posyen ini pecah menyebabkannya dikenal pasti: {list}',
  asDrunk: 'Meminum salah satu posyen ini sama seperti memecahkannya di kaki sendiri: {list}',
  gasSpread:
    'Melepaskan awan yang merebak. Di kawasan lapang ia meliputi paling banyak {tiles} petak dan lenyap selepas kira-kira {turns} giliran; dinding mengubah kedua-duanya.',
  toxicHurts:
    'Makhluk di dalam awan, termasuk anda, menerima kecederaan setiap giliran kecuali jika kebal. Kecederaan itu bertambah mengikut hayat maksimum dan aras:',
  maxHealth: 'Hayat maksimum {n}',
  paralyses:
    'Makhluk di dalam awan, termasuk anda, mendapat kesan {effect} kecuali jika kebal, dan kesan itu bertahan {turns} giliran selepas keluar dari awan. Menerima kecederaan mungkin menamatkannya lebih awal.',
  gasesCancel:
    'Di tempat kedua-duanya bertemu, gas daripada {toxic} menghapuskan gas daripada {paralytic} yang lebih nipis, dan ia sendiri tidak menjadi lebih nipis.',
  flameBreaks:
    'Membakar petak itu; jika tiada apa-apa yang boleh terbakar, api bertahan {turns} giliran. Api merebak ke benda mudah terbakar di sebelahnya, seperti rumput dan pintu.',
  burningDoes:
    'Makhluk di dalam api mendapat kesan {effect} kecuali jika kebal: {damage} mata kecederaan setiap giliran selama paling lama {turns} giliran. Air memadamkannya kecuali jika anda sedang terapung. Semasa anda terbakar, skrol yang berada terus dalam beg galas boleh hangus.',
  frostBreaks:
    'Membekukan petak yang jaraknya paling banyak {reach} petak, tanpa menembusi dinding, dan memadamkan api di situ.',
  frozenDoes:
    'Makhluk di situ, termasuk anda, mendapat kesan {effect} selama {turns} giliran kecuali jika kebal, dan tidak boleh bertindak. Apa-apa kecederaan menamatkannya. Ia juga memadamkan api pada badan.',
  purityClears:
    'Menghapuskan gas daripada {toxic} dan {paralytic} dalam jarak paling banyak {reach} petak. Posyen ini dikenal pasti hanya jika ada gas yang dihapuskan atau anda berada dalam jarak itu.',
  scrollRandom:
    'Padanan rune dengan skrol dirawakkan setiap permainan. {wipe} sentiasa kelihatan sama.',
  scrollUnknownPrice: 'Setiap skrol yang belum dikenal pasti sama nilainya:',
  scrollRule:
    'Membaca mengambil satu giliran dan mengenal pasti skrol itu ({mirror} hanya jika sekurang-kurangnya satu {image} muncul). Anda tidak boleh membaca semasa buta.',
  scrollBurns:
    'Skrol yang terbiar di lantai hangus dalam api, kecuali {wipe}. Skrol di dalam {holder} selamat apabila anda terbakar.',
  scrollChallenge:
    'Dengan cabaran “{challenge}”, skrol diganti dengan emas, kecuali {upgrade} dan {wipe}.',
  identifyRead: 'Pilih satu item untuk dikenal pasti.',
  mappingRead: 'Mendedahkan seluruh aras, termasuk pintu tersembunyi dan perangkap.',
  rechargeRead: 'Mengecas penuh setiap tongkat sakti yang anda bawa.',
  uncurseRead:
    'Membatalkan sumpahan pada item yang anda pakai dan item yang berada terus dalam beg galas (bukan yang di dalam beg lain di dalamnya), serta menamatkan kesan {effect}.',
  teleportRead: 'Memindahkan anda ke tempat rawak di aras ini.',
  teleportFails: 'Di aras berikut anda tidak berpindah, dan skrol tetap habis digunakan: {floors}',
  challengeRead:
    'Raksasa di aras ini mengetahui kedudukan anda dan menuju ke situ, dan setiap {mimic} menampakkan diri. Raksasa dalam pandangan juga mendapat kesan {effect}; bilangan gilirannya sama dengan jarak raksasa itu dari anda dalam petak.',
  terrorRead:
    'Raksasa dalam pandangan mendapat kesan {effect} dan lari daripada anda selama {turns} giliran. Kecederaan selepas giliran pertama menamatkannya.',
  lullabyRead: 'Raksasa dalam pandangan tertidur sehingga dikejutkan oleh sesuatu.',
  psionicRead:
    'Raksasa dalam pandangan menerima kecederaan dan mendapat kesan {effect} selama {target} giliran. Anda turut mendapat kesan itu, selama {hero} giliran.',
  psionicDamage: 'Kecederaan bergantung pada hayat maksimum raksasa:',
  mirrorRead:
    'Mewujudkan paling banyak {images} {image} milik anda di petak kosong yang bersebelahan dengan anda. Satu demi satu, mereka meluncur keluar dari anda dan melawan raksasa yang mereka sendiri dapat lihat.',
  mirrorImage:
    'Setiap satu mempunyai {health} mata hayat dan lenyap sebaik sahaja pukulannya sendiri mengena sekali. Ia mengekalkan ketepatan anda, dan satu nilai kecederaan yang ditetapkan semasa ia muncul. Gas daripada {toxic} dan kesan {burning} tidak mencederakannya.',
  upgradeRead:
    'Pilih satu item: tahapnya bertambah {n} dan sebarang sumpahannya dibatalkan. Item yang rosak dibaiki, bukannya bertambah tahap.',
  enchantRead:
    'Pilih satu senjata atau zirah: ia mendapat sihir atau glif rawak, sebarang sumpahannya dibatalkan dan ia dibaiki.',
  wipeRead:
    'Membunuh makhluk di aras ini, kecuali bos. Pemberi misi dan pekedai turut mati. Pengalaman dan barang jatuhan mengikut peraturan biasa.',
  wipeShop: 'Barang jualan menjadi percuma, dan setiap peti {mimic} menjadi longgokan biasa.',
  wipeBurns:
    'Jika skrol ini berada terus dalam beg galas semasa anda terbakar dan api memilihnya, ada peluang {chance} untuk ia hangus.',
  wipeBag:
    'Ia boleh disimpan dalam {holder} seperti skrol lain, dan di situ ia tidak terkena api apabila anda terbakar.',
  shopkeeper:
    'Membaca salah satu skrol ini semasa {shopkeeper} dalam pandangan menyebabkan dia beredar, dan barang jualannya hilang: {list}',
  unaffected: 'Tidak berkesan terhadap: {list}',
  resisted: 'Mungkin kurang mencederakan: {list}',
  whenDrunk: 'apabila diminum',
  inFrost: 'di dalam kawasan beku',
  rageCondition: 'raksasa dalam pandangan; bilangan giliran sama dengan jarak dalam petak',
  onEnemies: 'raksasa dalam pandangan',
  onYou: 'pembaca skrol',
  shopOnFloors: 'Harga kedai di aras {floors}',
  immunityBlocks:
    'Semasa anda kebal, gas daripada {gas} tidak mencederakan anda, dan anda tidak mendapat: {list}',
  images: '{image} milik anda dalam pandangan turut terkesan oleh: {list}',
  deaf: 'Yang berikut tidak datang: {list}',
  wipeSkeleton: '{skeleton} masih meletup apabila mati dan boleh mencederakan anda.',
  noneChance: 'Tiada langsung',
  shopRandomPotions: 'Setiap kedai juga menjual {n} posyen rawak.',
  shopRandomScrolls: 'Setiap kedai juga menjual skrol rawak, sebanyak: {n}',
  laboratory:
    'Posyen yang terdapat di {room}: {n}. Sebahagiannya mungkin posyen yang diperuntukkan untuk aras itu.',
  library:
    'Skrol yang terdapat di {room}: {n}. Sebahagiannya mungkin skrol yang diperuntukkan untuk aras itu.',
  brewQuest:
    '{seed} ialah barang yang diminta dalam salah satu misi {wandmaker}: jika anda merebusnya menjadi posyen, misi itu tidak dapat diselesaikan.',
  brewMore:
    'Jika longgokan lebih daripada {n} benih dimasukkan sekali gus ke dalam {pot}, semuanya habis untuk satu posyen sahaja. Peluang mendapat posyen rawak ialah satu dibahagi dengan bilangan benih, jadi lebih banyak benih menjadikan posyen yang sepadan lebih mungkin terhasil.',
  foundNone: 'Tiada satu pun di aras {depth}.',
  frozenElemental: '{elemental} turut menerima {damage} mata kecederaan pada saat dibekukan.',
  pickRule:
    'Skrol berikut meminta anda memilih satu item: {list}. Jika skrol itu belum dikenal pasti dan anda membatalkan pemilihan lalu mengesahkannya, skrol itu habis digunakan dan giliran itu terpakai. Skrol yang sudah dikenal pasti dikembalikan ke beg galas dan tiada giliran berlalu.',
  mindVisionRule:
    'Semasa anda mendapat kesan {effect}, setiap raksasa di aras ini, dan mana-mana {shopkeeper}, dikira berada dalam pandangan bagi skrol berikut: {list}',
  rageMeans:
    'Kesan {effect} tidak menghalang mereka melihat: satu-satunya akibatnya ialah mereka tidak lagi mengelak perangkap dan petak berbahaya lain semasa bergerak.',
  labFloors: 'Aras {floors} sering mempunyai {room}.',
  foundSplit:
    'kira-kira {lab} di aras biasa yang sering mempunyai makmal, kira-kira {other} di aras biasa yang lain',
  foundEven: 'aras biasa, kira-kira {chance}',
  quotaFloorTitle: 'Peluang sesuatu aras mendapat satu daripada salinan yang diperuntukkan:',
  upgradeMayStrip:
    'Menaik taraf item yang mempunyai sihir atau glif boleh menghilangkannya. Peluang: {page}',
  potionRulesTitle: 'Peraturan semua posyen',
  scrollRulesTitle: 'Peraturan semua skrol',
  potionRiskTitle: 'Meminum posyen yang belum dikenal pasti',
  scrollRiskTitle: 'Membaca skrol yang belum dikenal pasti',
  riskWhat: 'Apa yang berlaku',
  riskShare: 'Peratusan',
  potionRiskNote:
    'Peratusan dikira antara posyen yang dijana secara rawak; posyen yang diperuntukkan seperti {strength} tidak dihitung. Jenis yang sudah anda kenali tidak mungkin menjadi posyen yang belum dikenali, jadi peratusan berubah.',
  scrollRiskNote:
    'Peratusan dikira antara skrol yang dijana secara rawak; skrol yang diperuntukkan seperti {upgrade} tidak dihitung. Baris-baris bertindih. Jenis yang sudah anda kenali tidak mungkin menjadi skrol yang belum dikenali, jadi peratusan berubah.',
  riskToxic: 'Gas toksik di kaki anda: {potion}',
  riskParalytic: 'Gas kelumpuhan di kaki anda: {potion}',
  riskFlame: 'Anda terbakar: {potion}',
  riskFrost: 'Anda membeku: {potion}',
  riskSafe: 'Tiada yang memudaratkan',
  riskChallenge: 'Raksasa di aras ini datang mencari anda: {scroll}',
  riskBlind: 'Anda menjadi buta (raksasa dalam pandangan tercedera): {scroll}',
  riskTeleport: 'Anda dipindahkan ke tempat lain di aras ini: {scroll}',
  riskPick: 'Anda mesti memilih item; membatalkan dan mengesahkannya membazirkan skrol: {scroll}',
  riskShop: 'Pekedai dalam pandangan beredar dan barang jualannya hilang: {scroll}',
  inGas: 'di dalam gasnya',
  inFire: 'di dalam api yang dinyalakannya',
  ordinaryFloors: 'Aras biasa ialah aras yang bukan aras bos dan tidak mempunyai kedai.',
  potionShopkeeper:
    'Memecahkan salah satu posyen ini pada {shopkeeper} menyebabkan dia beredar, dan barang jualannya hilang: {list}',
} satisfies WikiTranslation<typeof en>;
