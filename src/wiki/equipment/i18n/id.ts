import type { WikiTranslation } from '../../core/translations';
import type { en } from './en';

export default {
  weapon: 'Senjata',
  meleeTitle: 'Senjata jarak dekat',
  strengthTitle: 'Syarat Kekuatan',
  upgradeTitle: 'Peningkatan',
  wearTitle: 'Daya tahan',
  foundTitle: 'Temuan acak',
  changeTitle: 'Mengubah senjata',
  thrownTitle: 'Senjata lempar',
  classTitle: 'Zirah kelas',
  missing: 'Kekurangan Kekuatan',
  accuracy: 'Akurasi',
  attackTime: 'Giliran per serangan',
  timeFactor: 'Waktu serangan',
  dodge: 'Penghindaran',
  moveSpeed: 'Kecepatan gerak',
  spare: 'Kelebihan Kekuatan',
  extraDamage: 'Kerusakan tambahan per pukulan',
  upTo: 'hingga {n}',
  strengthNeed: 'Syarat Kekuatan',
  hits: 'Pukulan sampai rusak',
  blocks: 'Kerusakan diserap per pukulan',
  blocksGlyph: 'Dengan glyph',
  quantity: 'Jumlah per tumpukan',
  each: 'Harga jual per buah',
  throwTime: 'Giliran per lemparan',
  onHit: 'Saat kena',
  getTitle: 'Cara mendapatkan',
  sold: 'Toko lantai {depth}: {price} emas',
  randomFind: 'Bisa muncul sebagai senjata acak di dungeon.',
  randomArmor: 'Bisa muncul sebagai zirah acak di dungeon.',
  rooms: 'Ruangan',
  source: 'Zirah asal',
  madeCell: 'syarat {str}, serap {blocks}',
  weaponShort:
    'Senjata yang membutuhkan Kekuatan lebih dari yang kamu punya lebih jarang kena dan menyerang lebih lambat.',
  weaponSpare:
    'Kelebihan Kekuatan menambah kerusakan acak pada pukulan jarak dekat. Pemburu mendapatkannya pada lemparan yang kena, bukan pada pukulan jarak dekat.',
  thrownNeed:
    'Saat melempar, Pejuang butuh Kekuatan {warrior} poin di atas yang tertera untuk akurasi penuh. Pemburu butuh {huntress} poin lebih sedikit untuk akurasi dan {speed} poin lebih sedikit untuk kecepatan.',
  adjacent: 'Melempar ke musuh di petak sebelah hanya punya {factor} dari akurasi biasanya.',
  thrownLoss:
    'Senjata lempar yang kena habis terpakai. Yang meleset jatuh ke tanah dan bisa diambil. Bumerang kembali, baik kena maupun meleset.',
  upgradeWeapon:
    'Setiap peningkatan senjata jarak dekat menurunkan syarat Kekuatannya satu poin dan menaikkan kerusakannya. Senjata yang mutunya menurun membutuhkan Kekuatan lebih banyak dan kerusakannya lebih kecil.',
  upgradeArmorText:
    'Setiap peningkatan zirah menurunkan syarat Kekuatannya satu poin dan membuatnya menyerap lebih banyak.',
  wear: 'Hanya barang yang sudah ditingkatkan yang bisa aus. Barang level nol atau lebih rendah tidak pernah rusak. Daya tahan berkurang satu kali pada setiap pukulanmu yang kena dengan senjata yang ditingkatkan, dan pada setiap pukulan yang kamu terima saat memakai zirah yang ditingkatkan. Jika level barang sudah kamu ketahui, kamu diperingatkan saat barang itu hampir rusak dan saat rusak. Barang yang levelnya belum diketahui tidak memberi peringatan sama sekali.',
  brokenEffect:
    'Barang yang rusak bertarung seperti barang level nol. Syarat Kekuatannya tetap, dan harga jualnya setengah.',
  identifyWeapon:
    'Level senjata yang belum teridentifikasi diketahui setelah {hits} pukulan yang kena.',
  identifyArmor:
    'Level zirah yang belum teridentifikasi diketahui setelah kamu terkena {hits} pukulan saat memakainya.',
  cursed:
    'Barang terkutuk tidak bisa dilepas, dan harga jualnya setengah setelah kamu tahu barang itu terkutuk.',
  enchantedPrice:
    'Harga jual senjata ber-enchantment atau zirah ber-glyph adalah {factor} dari harga yang tertera.',
  shopRule:
    'Harga jual berlaku untuk barang yang tidak terkutuk. Makin dalam tokonya, makin mahal harga di toko.',
  stone:
    '{stone} menyeimbangkan senjata ke salah satu arah. Untuk kecepatan, serangan memakan {time} dari waktu biasanya. Untuk akurasi, akurasinya menjadi {accuracy}.',
  rogueSpare:
    'Bagi Pengembara, setiap poin kelebihan Kekuatan membantu penghindaran sebanyak naik {levels} level.',
  armorShort:
    'Zirah yang membutuhkan Kekuatan lebih dari yang kamu punya membuatmu lebih sulit menghindar dan bergerak lebih lambat.',
  classMade:
    'Zirah kelas dibuat dengan memakai {kit}, yang dijatuhkan oleh {king}, pada zirah apa pun. Syarat Kekuatan, daya serap kerusakan, dan glyph zirah itu dipertahankan seperti pada saat itu.',
  classFixed:
    'Sesudahnya zirah ini tidak bisa ditingkatkan, tidak pernah aus, dan tidak punya harga jual. Hanya kelas yang sesuai yang bisa memakainya.',
  incendiaryFire: 'Menyalakan api jika petaknya bisa terbakar.',
  bleedingFromDamage: 'Kekuatan perdarahannya sama dengan kerusakan pukulan itu.',
  thrownHeld:
    'Hanya Pemburu dan Pengembara yang bisa memasang senjata lempar sebagai senjata di tangan. Jika dipakai menyerang jarak dekat, setiap pukulan yang kena menghabiskan satu, kecuali bumerang.',
  foundWeapon:
    'Senjata jarak dekat yang dibuat secara acak mungkin sudah ditingkatkan atau mutunya menurun. Yang mutunya menurun terkutuk. Sekitar {special} ber-enchantment. Dari dua calon acak, game menyimpan yang syarat Kekuatannya lebih dekat dengan Kekuatan yang seharusnya sudah kamu miliki saat itu.',
  foundArmor:
    'Zirah yang dibuat secara acak mungkin sudah ditingkatkan atau mutunya menurun. Yang mutunya menurun terkutuk. Sebanyak {special} punya glyph. Dari dua calon acak, game menyimpan yang syarat Kekuatannya lebih dekat dengan Kekuatan yang seharusnya sudah kamu miliki saat itu.',
  ratKing:
    'Pengecualian: peti milik {king} membuat mutu senjata dan zirah menurun lebih jauh tanpa menambah kutukan. Levelnya bisa serendah {lowest} dan barangnya belum tentu terkutuk. Senjata lempar di sana hanya satu buah.',
  statueWeapon:
    'Senjata yang dijatuhkan oleh {statue} selalu ber-enchantment, tidak pernah terkutuk, dan tidak pernah berupa senjata yang mutunya menurun.',
  equipSpeed:
    'Mengganti zirah lebih lama saat gerakmu melambat, misalnya karena zirah yang terlalu berat.',
  equipTime:
    'Giliran untuk memakai satu: {one}. Untuk menukarnya dengan yang sedang dipakai: {swap}.',
  beforePick:
    'Peluang tiap level untuk satu calon acak. Karena satu dari dua calon yang disimpan, peluang sebenarnya sedikit bergeser.',
  repair:
    'Peningkatan apa pun memulihkan seluruh daya tahan. Pada barang yang rusak, {upgrade} hanya memperbaiki dan tidak menambah level.',
  repairEnchant:
    '{enchant} juga memperbaiki, tetapi mengganti enchantment atau glyph dengan yang lain.',
  repairStone:
    '{stone} juga memperbaiki senjata, tetapi kamu harus memilih keseimbangan yang belum dimiliki senjata itu.',
  repairTempering: '{tempering} memulihkan satu kali pakai pada setiap pukulan yang kena.',
  repairAuto:
    '{autoRepair} memulihkan satu kali pakai setiap kali kamu terkena pukulan, dengan biaya {gold} emas, makin berat zirahnya makin mahal. Jika emasmu tidak cukup, tidak ada yang diperbaiki.',
  beyondHits:
    'Di atas {top}, setiap level mengurangi {step} pukulan lagi, sampai menjadi {floor} pukulan mulai level {level}.',
  reforge:
    '{sword} level satu atau lebih bisa ditempa ulang: pedang ini habis terpakai dan senjata jarak dekat lain naik satu level, dengan enchantment-nya tetap ada.',
  smith:
    'Setelah kamu menyelesaikan misinya, {smith} mau menggabungkan dua barang sejenis, satu kali saja. Keduanya harus sudah teridentifikasi, tidak terkutuk, dan bukan barang yang mutunya menurun. Barang yang levelnya lebih tinggi naik satu level dan yang lain lenyap. Seperti pada peningkatan biasa, enchantment atau glyph-nya bisa hilang.',
  classWorn:
    'Kemampuan ini hanya bekerja selama zirahnya dipakai. Kerusakan yang diserap zirah sudah ditetapkan saat zirah dibuat.',
  classNpc:
    'Kemampuan kelas juga mengenai makhluk yang bukan musuh. {shopkeeper} yang terkena akan kabur, dan semua barang dagangan lenyap.',
  healthCost:
    'Memakai kemampuan ini menghabiskan sepertiga HP-mu saat ini dan memerlukan setidaknya {minimum} HP.',
  warriorArmor:
    'Lompatan heroik: melompat ke petak yang dipilih. Semua makhluk di sebelah tempat mendarat terkena efek {paralysis} selama {turns} giliran. {berserker} yang HP-nya tersisa {share}% atau kurang mendapat efek {fury}.',
  mageArmor:
    'Tanah leleh: semua makhluk yang terlihat terkena efek {burning}, serta efek {roots} selama {turns} giliran.',
  rogueArmor:
    'Bom asap: melompat ke petak kosong yang terlihat. Semua makhluk yang tadinya bisa kamu lihat terkena efek {blindness} selama {turns} giliran, dan musuh kehilangan jejakmu.',
  huntressArmor:
    'Bilah spektral: menyerang semua makhluk yang terlihat dengan senjata di tanganmu, dalam waktu satu serangan.',
  onEmptyCell: 'Dilempar ke petak kosong',
  lasts: '{status}: {turns} giliran',
  bleeds: '{status}, mulai dari sebesar kerusakan yang ditimbulkan',
  furyCondition: 'Hanya Berserker, jika HP cukup rendah setelah lompatan.',
  starts: 'Barang awal milik',
  labelled: '{label}: {value}',
  rulesTitle: 'Aturan umum',
  seeNotes: '{line} (lihat Aturan umum)',
  soldSometimes: 'Toko lantai {depth}: {price} emas, tersedia dengan peluang {chance}',
  beyondTable:
    'Tabel hanya sampai {top}. Setiap level di atasnya berubah sebesar selisih dua baris terakhir.',
  losesEnchantment:
    'Meningkatkan senjata ber-enchantment bisa menghilangkan enchantment-nya. Makin tinggi levelnya, makin besar kemungkinannya. Peluangnya: {page}.',
  losesGlyph:
    'Meningkatkan zirah ber-glyph bisa menghilangkan glyph-nya. Makin tinggi levelnya, makin besar kemungkinannya. Peluangnya: {page}.',
} satisfies WikiTranslation<typeof en>;
