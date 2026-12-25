import type { WikiTranslation } from '../../core/translations';
import type { en } from './en';

export default {
  intro:
    'Enchantment ada pada senjata dan bisa aktif saat pukulanmu kena. Glyph ada pada zirah dan bisa aktif saat kamu terkena pukulan. Satu barang hanya bisa memuat satu.',
  sources:
    'Sumber: membaca {scroll} memasangnya pada senjata jarak dekat, {boomerang}, atau zirah, dan yang sudah ada diganti dengan yang berbeda. Gulungan itu juga menghapus kutukan dan memperbaiki barang sepenuhnya. Senjata jarak dekat atau zirah yang kamu temukan mungkin sudah punya (senjata: {weapon}, zirah: {armor}). Senjata yang dipegang {statue} selalu ber-enchantment.',
  price:
    'Senjata jarak dekat ber-enchantment, atau zirah ber-glyph selain zirah kelas, harganya {percent} lebih mahal.',
  broken: 'Untuk peluang dan efek, level di bawah nol dihitung nol, begitu juga barang yang rusak.',
  blockTitle: 'Zirah ber-glyph menyerap lebih banyak',
  block:
    'Apa pun glyph-nya, zirah ber-glyph bisa menyerap lebih banyak kerusakan. Zirah kelas mempertahankan daya serap dari saat dibuat: glyph yang ditambahkan belakangan tidak menaikkannya.',
  classGold: 'Zirah kelas memakan {gold} emas per pukulan.',
  extraBlock: 'Tambahan kerusakan diserap (maksimum)',
  weaponList: 'Enchantment senjata',
  glyphList: 'Glyph zirah',
  glow: 'Warna cahaya',
  share: 'Proporsi saat dipilih acak',
  harmsYou: 'Ada biaya atau risiko bagi pemakai',
  yes: 'Ya',
  fast: ' (berkedip lebih cepat)',
  statuses: 'Efek status:',
  immune: 'Tidak berpengaruh pada:',
  partly: 'Hanya berpengaruh sebagian pada:',
  extraDamage: 'Kerusakan tambahan',
  setOnFire: 'Peluang membakar',
  poisonTotal: 'Total kerusakan racun',
  healUpTo: 'Pemulihan maksimum (dari kerusakan)',
  hitDamage: 'Kerusakan pukulan',
  picked: 'Bertindak sebagai',
  averageExtra: 'Rata-rata kerusakan tambahan',
  rooted: '{roots} (giliran)',
  shield: 'Kerusakan yang diserap',
  attackerCharmed: 'Penyerang: durasi {charm}',
  youCharmed: 'Kamu: durasi {charm}',
  attackerFrozen: 'Penyerang: durasi {freeze}',
  youBurn: 'Kamu: durasi {burn}',
  upTo: 'paling lama {turns}',
  armorColumn: 'Zirah',
  goldPerHit: 'Emas per pukulan yang diterima',
  onAttacker: 'Pada penyerang',
  onWearer: 'Pada pemakai',
  whenHeroHit: 'Saat {statue} memakainya melawanmu',
  fire: 'Menimbulkan kerusakan api tambahan dan mungkin menimbulkan efek {burn} pada sasaran.',
  poison:
    'Menimbulkan efek {poison} pada sasaran. Sasaran menerima kerusakan setiap giliran. Jika aktif lagi, waktunya diulang dari awal dan tidak menumpuk.',
  death:
    'Mencoba membunuh sasaran seketika. Musuh yang tahan sebagai gantinya menerima kerusakan acak, dari nol hingga sebesar HP-nya saat ini. Musuh yang kebal tidak menerima apa pun. Saat {statue} memakainya melawanmu, kamu juga bisa langsung terbunuh.',
  paralysis:
    'Menimbulkan efek {paralysis} pada sasaran. Menerima kerusakan bisa mengakhirinya lebih cepat.',
  slowness: 'Menimbulkan efek {slow} pada sasaran. Makin lama sisanya, makin lambat sasaran.',
  leech:
    'Setiap pukulan yang kena memulihkan sejumlah acak HP-mu, dari nol hingga proporsi di bawah ini. HP tidak bisa melebihi HP maksimum.',
  shock:
    'Petir menyambar sasaran dengan kerusakan tambahan, kurang dari setengah kerusakan pukulan (setidaknya satu). Lalu petir melompat ke makhluk di sebelahnya, kawan maupun lawan. Kerusakan setiap lompatan setidaknya setengah dari yang sebelumnya tetapi lebih kecil, jadi rantainya akan habis. Petir tidak pernah melompat kembali ke penyerang. Kerusakan di air menjadi dua kali lipat.',
  instability:
    'Setiap pukulan yang kena bertindak sebagai salah satu enchantment lain yang dipilih acak. Peluang di bawah ini adalah peluang pilihan itu aktif.',
  horror:
    'Menimbulkan efek {fear} sehingga sasaran kabur. Setiap kali aktif, efeknya bertambah {terror} giliran. Melukai sasaran saat sisanya kurang dari {terror} giliran selalu mengakhiri efek ini. Jika sisanya {terror} giliran atau lebih, efeknya bertahan. Saat {statue} memakainya melawanmu, yang kamu terima adalah efek {dizzy}, {vertigo} giliran setiap kali.',
  luck: 'Mengundi ulang kerusakanmu, sebanyak level peningkatan ditambah satu kali. Setiap undian ulang dikurangi nomor urutnya (yang pertama dikurangi satu, yang kedua dikurangi dua, dan seterusnya), lalu hasil terbaik yang dipakai. Undian ulang tidak dikurangi zirah sasaran, jadi sasaran berzirah memberi keuntungan lebih besar, dan senjata yang lebih bagus memberi tambahan lebih banyak.',
  tempering:
    'Setiap pukulan yang kena memulihkan daya tahan ({restored} poin), jadi senjata yang masih bisa dipakai tidak aus sampai rusak. Senjata yang sudah rusak tidak diperbaiki.',
  affection:
    'Penyerang di petak sebelah mungkin terkena efek {charm}, dan kamu juga terkena efek itu darinya. Selama efek itu berlangsung, kamu tidak bisa menyerang musuh tersebut dari jarak dekat. Senjata lempar dan tongkat tetap bisa dipakai seperti biasa. Jika aktif lagi, sisa waktunya bertambah. Peluangnya berhenti naik pada level {level}.',
  antiEntropy:
    'Mungkin menimbulkan efek {freeze} pada penyerang di petak sebelah dan efek {burn} padamu. Melukai penyerang yang membeku akan mencairkannya.',
  autoRepair:
    'Setiap pukulan yang kamu terima menghabiskan emas dan memulihkan satu poin daya tahan. Pukulan yang sama lalu membuat zirah aus seperti biasa, jadi pada dasarnya zirah berhenti aus. Zirah yang rusak tidak diperbaiki. Kamu tetap membayar walaupun daya tahan zirah masih penuh, juga untuk zirah yang belum pernah ditingkatkan atau mutunya menurun, yang memang tidak bisa aus. Jika emasmu tidak cukup, tidak terjadi apa-apa.',
  bounce:
    'Mungkin mendorong penyerang di petak sebelah sejauh satu petak, jika petak di belakangnya kosong. Jebakan dan jurang dianggap kosong, jadi penyerang bisa memicu jebakan atau jatuh (yang terbang tidak jatuh).',
  displacement:
    'Mungkin memindahkanmu ke petak kosong acak yang terlihat. Makin banyak lantai kosong yang bisa kamu lihat, makin besar peluang berhasilnya. Tidak berpengaruh di lantai bos.',
  entanglement:
    'Mungkin membuatmu terkena efek {roots} dan memberimu {shield}, yang menyerap kerusakan dari serangan biasa sampai kamu bergerak. Gas, api, dan sihir tidak ditahannya, begitu juga pukulan yang memicunya. Makin tinggi levelnya, makin singkat kamu tertahan. Saat melayang, kamu tidak terkena efek {roots}.',
  metabolism:
    'Mungkin mengubah makanan menjadi HP: memulihkan kurang dari {share} HP maksimummu dan menambah rasa lapar sebanyak {turns} giliran. Tidak berpengaruh saat kamu kelaparan atau HP-mu penuh.',
  multiplicity:
    'Jika ada tempat, mungkin menciptakan {image} di sebelahmu, dengan mengorbankan hingga {share} dari HP maksimummu. Ini bisa membunuhmu.',
  potential:
    'Saat musuh di petak sebelah memukulmu, petir mungkin menyambar kalian berdua. Musuh menerima kerusakan hingga sebesar kerusakan pukulan itu, dan kamu menerima hingga sebesar kerusakan yang diterimanya.',
  stench:
    'Mungkin melepaskan gas beracun di bawah penyerang di petak sebelah. Gasnya menyebar dan bisa melukaimu juga.',
  viscosity:
    'Mungkin menahan kerusakan suatu pukulan dan menimpakannya padamu belakangan, {n} poin per giliran. Kerusakan tertahan ini menumpuk.',
  orange: 'jingga',
  indigo: 'ungu tua',
  black: 'hitam',
  gold: 'kuning',
  darkRed: 'merah tua',
  blue: 'biru',
  darkGrey: 'abu-abu tua',
  brightGreen: 'hijau terang',
  dustyPink: 'merah muda pudar',
  white: 'putih',
  pink: 'merah muda',
  deepBlue: 'biru tua',
  beige: 'krem',
  skyBlue: 'biru langit',
  red: 'merah',
  green: 'hijau',
  purple: 'ungu',
  lightBlue: 'biru muda',
  darkGreen: 'hijau tua',
  rulesTitle: 'Aturan umum',
  higher: 'Pada level {level}:',
  glyphTrigger:
    'Glyph hanya bereaksi pada serangan biasa dari musuh yang kena. Jebakan, gas, api, dan sihir seperti tembakan dan sorotan tidak memicunya.',
  weaponSelf:
    'Enchantment pada senjatamu sendiri tidak melukaimu secara langsung. Sasaran yang dibakar di atas sesuatu yang mudah terbakar tetap bisa menimbulkan kebakaran yang membakarmu.',
  instabilityScene:
    'Dihitung untuk {sword} dengan Kekuatan yang pas, sasaran tanpa zirah, dan HP-mu tidak penuh: kerusakan yang bisa ditimbulkan pukulan {sword} menentukan seberapa sering sebagian pilihan aktif, dan saat HP penuh pilihan vampir tidak pernah aktif.',
  luckStrength: 'Tabel berikut mengandaikan Kekuatan yang pas untuk senjatanya.',
  luckBare: '{sword} melawan sasaran tanpa zirah:',
  luckArmored: '{sword} melawan sasaran dengan zirah seperti {foe} (menyerap hingga {n}):',
  frozenElemental: 'Membekukan {elemental} juga menimbulkan {damage} poin kerusakan padanya.',
  openCells: '{cells} petak kosong',
  transmutation:
    'Sumur Transmutasi mengubah senjata jarak dekat ber-enchantment (bukan {sword}) menjadi senjata lain dengan enchantment acak yang baru.',
  classLevel:
    'Zirah kelas tidak mempertahankan level zirah asalnya dan tidak bisa ditingkatkan, jadi glyph-nya selalu bekerja seperti pada kolom {level}.',
  glyphShare: 'Jika dipilih acak, setiap glyph punya proporsi yang sama: {share}.',
  immuneAttacker: 'Tidak berpengaruh pada penyerang ini (kamu masih bisa terkena):',
  durationTurns: 'Durasi (giliran)',
  loss: 'Peningkatan bisa menghilangkan enchantment atau glyph. Peluangnya ada di halaman {page}.',
  ignoresCharm: 'Musuh ini tetap menyerangmu walaupun terpesona:',
  always: 'Peluangnya {chance} di semua level.',
  sameExtra: 'Rata-rata kerusakan tambahan: {n} di semua level.',
  pumped: '{goo} yang sedang memompa diri juga mengabaikan efek pesona.',
} satisfies WikiTranslation<typeof en>;
