import type { WikiTranslation } from '../../core/translations';
import type { en } from './en';

export default {
  spoilerBadges: 'Halaman ini menunjukkan cara mendapatkan setiap lencana.',
  spoilerChallenges:
    'Halaman ini menunjukkan apa yang diubah tiap Tantangan dan cara skor dihitung.',
  intro:
    'Setiap lencana yang kamu dapat tersimpan untuk semua permainan berikutnya. Hitungan di balik sebagian besar lencana mulai lagi dari nol di setiap permainan baru.',
  listTitle: 'Cara daftar lencana menyembunyikan lencana',
  listRule:
    'Daftar di dalam game hanya menampilkan yang terbaik dari tiap kelompok. Dari lencana berjenjang, hanya jenjang tertinggi. Dari lencana bos, hanya yang paling akhir. Lencana empat penyebab kematian menggantikan lencana satuannya. Lencana semua barang menggantikan empat lencana identifikasi. Lencana lain di bagian Kemenangan menggantikan lencana Jimat yang pertama. Lencana semua subkelas menggantikan lencana semua kelas. Lencana yang tersembunyi tetap terhitung sudah didapat.',
  unlocks: 'Apa yang dibuka oleh lencana',
  unlockNeeds: '{what}: membutuhkan {badge}',
  colon: ': ',
  unlockHuntress: 'kelas {name}',
  unlockTome:
    'Setelah suatu kelas pernah mengambil {tome} dari tanah (tas yang penuh tetap dihitung), permainan berikutnya dengan kelas itu dimulai dengan satu buku. Jika kemudian kamu sampai ke {boss} tanpa memilih subkelas, tidak ada buku kedua yang dijatuhkan.',
  run: 'satu permainan',
  across: 'lintas permainan',
  groupGrowth: 'Level, Kekuatan, barang',
  groupKills: 'Pertarungan',
  groupBosses: 'Bos',
  groupCollect: 'Mengumpulkan dan mengidentifikasi',
  groupDeaths: 'Kematian',
  groupVictory: 'Kemenangan',
  groupGames: 'Jumlah permainan',
  level: 'Pahlawan mencapai level di bawah ini.',
  strength:
    'Kekuatan dasar mencapai nilai di bawah ini setelah minum {a} atau {b}. Efek Melemah tidak menurunkannya untuk lencana ini.',
  itemLevel:
    'Punya barang yang levelnya kamu ketahui dan mencapai level di bawah ini. Diperiksa saat kamu mengambil, mengidentifikasi, atau meningkatkannya.',
  monsters:
    'Monster musuh sebanyak ini mati dalam satu permainan. Kematian karena jebakan atau sebab lain ikut dihitung selama kamu masih hidup.',
  piranhas: 'Jumlah yang dibunuh dalam satu permainan: {n} × {piranha}.',
  night:
    'Membunuh {n} kali berturut-turut di malam hari. Suatu lantai dihitung malam jika kamu memasukinya sebelum jam {hour} waktu setempat. Membuka kembali game tersimpan menilai ulang hal ini menurut waktu saat itu. Membunuh di lantai yang tidak dihitung malam mengulang hitungan dari nol.',
  noKill:
    'Sejak pertama kali mencapai suatu lantai sampai pertama kali mencapai lantai berikutnya yang lebih dalam, tidak ada monster musuh yang mati di mana pun di dungeon. Lencana didapat saat kamu turun lewat tangga. Tiba dengan cara jatuh, atau turun dari lantai {shop} ke lantai berikutnya, tidak langsung memberikannya. Namun, sampai kamu mencapai lantai baru yang lebih dalam, naik lalu turun lagi lewat tangga masih memberikannya. Lantai bos tidak dihitung. Menutup lalu membuka kembali game membatalkan kesempatan yang sudah diperoleh maupun rentang yang sedang berjalan.',
  combo:
    'Capai kombo {n} pukulan dengan senjata jarak dekat sebagai {gladiator}. Tangan kosong dan senjata lempar tidak dihitung.',
  grim: 'Pukul dengan senjata ber-enchantment {death} dan bunuh sasaran dengan efek kematian seketikanya.',
  rare: 'Bunuh tiap monster langka ini setidaknya satu kali, dalam permainan mana pun. Monster yang jatuh ke jurang dihitung dalam jumlah monster yang mati, tetapi tidak di sini. Monsternya:',
  boss: 'Kalahkan {boss} di {floor}.',
  bossClasses: 'Kalahkan {boss} satu kali dengan masing-masing dari empat kelas.',
  bossSubclasses:
    'Kalahkan {boss} satu kali dengan masing-masing dari delapan subkelas. Pahlawan tanpa subkelas tidak dihitung.',
  gold: 'Ambil emas sebanyak ini secara total dalam satu permainan. Uang hasil menjual juga dihitung, dan membelanjakannya tidak mengurangi total.',
  food: 'Makan sebanyak ini kali dalam satu permainan. Semua jenis makanan dihitung.',
  cooked: 'Ubah benih menjadi ramuan di panci peracik sebanyak ini kali dalam satu permainan.',
  identified:
    'Kenali {n} dari {total} jenis dalam satu permainan. Jenis terakhir lalu dikenali otomatis. Jenis yang kamu kenal sejak awal ikut dihitung.',
  identifiedRings:
    'Kenali {n} jenis mana pun dari {total} jenis dalam satu permainan, walaupun deskripsinya menyebut semua. Jenis yang kamu kenal sejak awal ikut dihitung.',
  allItems:
    'Sudah mendapat keempat lencana identifikasi di atas, dalam permainan mana pun. Lencana ini diberikan di permainan tempat kamu mendapat salah satunya saat tiga lainnya sudah didapat.',
  bags: 'Dapatkan semua tas ini dalam satu permainan yang sama:',
  soldOn: 'toko di lantai {floors}',
  haggler:
    'Ambil {ring}. Cincin ini tidak termasuk jatuhan cincin acak. Kerangka mayat pahlawan terdahulu juga mungkin berisi cincin ini.',
  thorns:
    'Ambil {ring}. Cincin ini tidak termasuk jatuhan cincin acak. Kerangka mayat pahlawan terdahulu juga mungkin berisi cincin ini.',
  droppedBy: 'Dijatuhkan oleh',
  deathNote:
    'Kematian hanya dihitung jika permainan benar-benar berakhir. Mati lalu dibangkitkan oleh {ankh} tidak dihitung, kecuali jika mati karena glyph.',
  fire: 'Mati karena kerusakan dari efek {what}.',
  poison: 'Mati karena kerusakan dari efek {what}.',
  gas: 'Mati dalam gas beracun. Gas lain tidak dihitung.',
  hunger: 'Mati kelaparan.',
  glyph: 'Mati karena kerusakan dari glyph pada zirahmu sendiri: {list}.',
  fall: 'Mati karena kerusakan akibat jatuh ke jurang.',
  yasd: 'Pernah mati karena api, racun, gas beracun, dan kelaparan, dalam permainan mana pun.',
  victory: 'Ambil {amulet}. Kamu tidak perlu keluar hidup-hidup.',
  victoryClasses: 'Ambil {amulet} dengan masing-masing dari empat kelas.',
  happyEnd: 'Bawa {amulet} ke atas dan tinggalkan lantai pertama.',
  champion:
    'Menang dengan setidaknya satu Tantangan aktif, baik dengan keluar dari dungeon maupun dengan mengakhiri permainan saat mendapat Jimat.',
  games:
    'Selesaikan permainan sebanyak ini secara total: setiap kematian atau kemenangan yang masuk peringkat. Permainan yang kamu tinggalkan tidak dihitung.',
  hidden: 'Catatan tersembunyi',
  hiddenText:
    'Beberapa hal dicatat tanpa lencana tersendiri: kelas mana yang sudah mengalahkan bos pertama, subkelas mana yang sudah mengalahkan bos ketiga, kelas mana yang sudah mengambil Buku tentang Penguasaan (“lencana penguasaan” yang disebut di halaman lain) atau Jimat, monster langka mana yang sudah dibunuh, dan tas mana yang kamu dapat dalam permainan ini.',
  threshold: 'Dibutuhkan',
  comboTable: 'tabel kombo',
  unobtainable: 'Lencana yang tidak bisa didapat',
  unobtainableText:
    'Lencana ini ada di data game, tetapi tidak ada yang memberikannya (fitur donasi yang terkait dengannya tidak ada di game ini):',
  challengesIntro:
    'Tantangan terbuka setelah kamu mendapat lencana {badge}. Pilih sebelum memulai permainan baru, dalam kombinasi apa pun. Pilihan itu tidak bisa diubah selama permainan tersebut.',
  effectsOnRecords:
    'Rumus skor dan urutan peringkat mengabaikan Tantangan, tetapi emas yang menggantikan barang terlarang tetap dihitung untuk skor dan lencana emas. Lencana tetap didapat seperti biasa, kecuali yang tercantum di bawah tiap Tantangan. Menang juga memberi {badge}.',
  goldTitle: 'Arti “diganti emas”',
  goldRule:
    'Setiap kali barang terlarang akan diletakkan di tanah (barang di lantai, dagangan toko, jatuhan monster, hasil peracikan, atau sesuatu yang kamu jatuhkan atau lempar lalu mendarat), barang itu berubah menjadi emas senilai harga jualnya (barang yang belum diidentifikasi dihitung dengan harga saat belum diidentifikasi). Di toko, emas itu gratis diambil. Barang yang langsung masuk ke tasmu tidak diubah.',
  replaced: 'Diganti emas',
  blocks: 'Membuat lencana ini tidak bisa didapat',
  noFood: 'Makanan awalmu tetap ada.',
  noArmor:
    '{cloth} awalmu tetap ada. Hadiah zirah dari {ghost} selalu {cloth} level {level}. Jika tasmu penuh, zirah itu jatuh ke tanah dan berubah menjadi emas. Zirah kelas tetap bisa dibuat, tetapi harga jualnya nol: begitu diletakkan di tanah (dijatuhkan, dilempar, atau dilepas saat tas penuh), zirah itu hilang.',
  noHealing:
    '{well} masih bisa mengubah ramuan lain menjadi Ramuan Penyembuhan. Cara penyembuhan lain tidak terpengaruh. {badge} masih bisa didapat: begitu jenis lainnya dikenali, Ramuan Penyembuhan dikenali otomatis.',
  noHerbalism:
    'Menginjak rumput tinggi tidak menghasilkan benih maupun tetesan embun. Benih dari sumber lain tetap ada. {warden} tetap mendapat zirah kulit kayu dari rumput.',
  swarm:
    'Saat monster yang tidur menyadari sasarannya (biasanya kamu, mungkin juga bayangan cermin), semua monster lain di lantai itu dipanggil ke tempat sasaran berada saat itu. {statue}, {yog}, penjaga toko, dan makhluk lain yang tidak memusuhi mengabaikan panggilan itu.',
  darkness:
    'Jarak pandang lebih pendek di lantai-lantai di bawah ini. Lantai lain tidak berubah, begitu juga jarak pandang monster. Dengan cahaya dari {torch}, kamu tetap bisa melihat sejauh {n} petak.',
  floorsHead: 'Lantai',
  normalHead: 'Normal',
  darkHead: 'Kegelapan',
  noScrolls:
    '{upgrade} masih bisa ditemukan, dan {wipe} tidak terpengaruh. {well} mengubah {upgrade} menjadi {enchant}. Gulungan yang sudah kamu kenal sejak awal tetap dikenal.',
  rankings: 'Peringkat dan skor',
  scoreRule:
    'Skor = (emas yang diambil selama permainan + level pahlawan × lantai terdalam yang dicapai × {k}), dikali {win} jika menang. Uang hasil menjual terhitung sebagai emas yang diambil, dan membelanjakannya tidak mengurangi skor.',
  rankingKept:
    'Peringkat menyimpan {n} permainan, diurutkan menurut skor. Permainan terbaru selalu disimpan, walaupun skornya rendah.',
  identifiedWands:
    'Kenali {n} dari {total} jenis dalam satu permainan. Jenis terakhir lalu dikenali otomatis. Jenis yang kamu kenal sejak awal ikut dihitung. {wand} selalu dikenal dan tidak termasuk dalam {total} jenis itu.',
} satisfies WikiTranslation<typeof en>;
