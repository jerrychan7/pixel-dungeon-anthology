import type { WikiTranslation } from '../../core/translations';
import type { en } from './en';

export default {
  screen: {
    intro: 'Arti setiap hal di layar, dan apa yang terjadi saat diketuk.',
    alt: 'Layar dungeon dengan bagian-bagian bernomor. Daftar di bawah menjelaskan setiap nomor.',
  },
  head: {
    parts: 'Bagian-bagian layar',
    more: 'Hanya muncul sesekali',
    icons: 'Cari menurut ikon',
    marks: 'Tanda di peta',
    numbers: 'Warna teks melayang',
    messageColors: 'Warna pesan',
    tap: 'Mengetuk peta',
    gestures: 'Sentuhan',
    mouse: 'Mouse',
    keyboard: 'Keyboard',
    aiming: 'Melempar dan menembak dari slot cepat',
    stopping: 'Berhenti, beristirahat, dan melanjutkan',
    camera: 'Menggeser dan memperbesar tampilan',
    notAvailable: 'Tidak ada di game ini',
    bag: 'Tas punggung',
    itemSlot: 'Angka dan warna pada barang',
    item: 'Jendela barang',
    wikiLink: 'Tombol Wiki di jendela',
    gameMenu: 'Menu game',
    settings: 'Pengaturan',
    title: 'Layar judul',
    chooseHero: 'Memilih pahlawan',
    rankings: 'Peringkat',
    badges: 'Lencana',
  },
  next: {
    controls: 'Berikutnya: {page}',
  },
  name: {
    hero: 'Potret',
    compass: 'Kompas',
    level: 'Level',
    experience: 'Bilah pengalaman',
    statusIcons: 'Ikon status',
    depth: 'Nomor lantai',
    keys: 'Kunci',
    menu: 'Menu',
    enemies: 'Musuh terlihat',
    pickup: 'Ambil',
    resume: 'Lanjutkan',
    attack: 'Serang',
    messages: 'Pesan',
    wait: 'Tunggu',
    search: 'Cari',
    examine: 'Periksa',
    backpack: 'Tas punggung',
    secondQuickslot: 'Slot cepat kedua',
    quickslot: 'Slot cepat',
    busy: 'Sibuk',
    prompt: 'Bilah petunjuk',
    cancel: 'Batal',
    gold: 'Emas',
    banners: 'Tulisan besar dan pemberitahuan',
    crosshair: 'Garis bidik',
    asleep: 'Tidur',
    alert: 'Menyadarimu',
    targetHealth: 'Bilah HP di atas kepala',
    searched: 'Petak pencarian',
    fog: 'Petak gelap dan redup',
    'tab-backpack': 'Tab tas punggung',
    'tab-seeds': 'Tab kantong benih',
    'tab-scrolls': 'Tab tabung gulungan',
    'tab-wands': 'Tab sarung tongkat',
    'tab-keys': 'Tab gantungan kunci',
    'journal-depth': 'Lantai di jurnal',
    'title-settings': 'Pengaturan di layar judul',
    exit: 'Kembali atau keluar',
    'challenges-off': 'Tantangan, tidak ada yang aktif',
    'challenges-on': 'Tantangan, ada yang aktif',
    starving: 'Kelaparan',
  },
  part: {
    hero: 'Pahlawanmu dengan tampilannya saat ini, yang berubah mengikuti zirah. Potretnya memerah dan meneteskan darah saat HP sangat rendah. Ketuk untuk membuka jendela pahlawan.',
    compass:
      'Menunjuk dari tengah tampilan ke arah tangga turun. Muncul setelah kamu pernah melihat tangga itu atau gulungan pemetaan sihir sudah mengungkapnya.',
    level: 'Level pahlawanmu.',
    experience: 'Garis tipis di sepanjang tepi atas. Saat penuh, levelmu naik.',
    health: 'HP-mu. Di sini tidak ada angkanya, angkanya ada di jendela pahlawan.',
    statusIcons:
      'Efek yang sedang mengenai pahlawanmu. Sisa waktunya tidak ditampilkan. Namanya ada di halaman {tab} pada jendela pahlawan.',
    depth: 'Lantai tempatmu berada.',
    keys: 'Jumlah kunci besi untuk lantai ini yang kamu bawa. Kunci lain tidak dihitung di sini, lihat di tas punggung.',
    menu: 'Membuka menu game.',
    enemies:
      'Jumlah musuh yang terlihat, termasuk yang tidur. Setiap ketukan memindahkan tampilan ke musuh berikutnya dan memasang bilah HP di atasnya. Jika musuh itu sudah berbilah HP, ketukan menghilangkan bilahnya.',
    pickup: 'Ada sesuatu di bawah kakimu. Ketuk untuk mengambil atau membukanya.',
    resume:
      'Muncul saat game menghentikan pahlawanmu, misalnya karena ada musuh baru yang terlihat. Ketuk untuk melanjutkan. Tidak muncul jika kamu sendiri yang menghentikannya dengan ketukan.',
    attack:
      'Menyerang monster yang digambar, yang ada di sebelah pahlawanmu. Jika ada beberapa di sebelahmu, satu dipilih secara acak. Pilihannya tetap sampai monster itu tidak lagi di sebelahmu atau kamu memukul monster lain.',
    messages:
      'Apa yang baru saja terjadi. Baris baru mendorong baris lama keluar, dan kamu tidak bisa menggulir kembali ke pesan lama. Gambar ini tidak menampilkan pesan.',
    wait: 'Ketuk untuk melewatkan satu giliran. Tekan lama untuk beristirahat sampai HP-mu penuh, kamu kelaparan, kamu terluka, atau ada musuh baru yang terlihat.',
    search:
      'Mencari pintu tersembunyi, jebakan, dan benda di sekitar pahlawanmu. Yang berada dalam jangkauan dan terlihat pasti ditemukan. Perlu setidaknya {n} giliran.',
    examine:
      'Ketuk, lalu ketuk satu petak, untuk membaca apa yang ada di sana. Tidak memakan giliran.',
    backpack:
      'Ketuk untuk membuka tas punggung. Tekan lama untuk membuka katalog ramuan dan gulungan.',
    secondQuickslot:
      'Aktifkan di pengaturan di dalam game. Jika tetap kosong, slot ini nonaktif lagi setelah kamu keluar dari game lalu melanjutkan.',
    quickslot:
      'Memakai barang di dalamnya. Saat kosong atau barangnya habis, ketuk untuk memilih barang. Tekan lama untuk menggantinya.',
    busy: 'Titik-titik berputar di bawah potret berarti pahlawanmu sibuk. Bilah alat meredup dan tidak merespons.',
    prompt:
      'Muncul saat kamu perlu memilih petak, dan menyebutkan untuk apa. Tanda silang membatalkan.',
    gold: 'Saat emasmu berubah, jumlahnya tampil sebentar di atas tombol tas punggung. Barang yang kamu ambil terbang ke tombol itu.',
    banners:
      'Tulisan besar menandai bos yang dikalahkan dan akhir permainan. Di bawah tulisan akhir permainan ada tombol untuk memulai lagi. Tulisan besar juga muncul saat kamu mendapat lencana. Penyimpanan yang gagal diberitahukan di bawah bilah status.',
  },
  mark: {
    asleep: 'Di atas monster: ia sedang tidur. Di atas pahlawanmu: sedang beristirahat.',
    alert:
      'Monster itu baru saja menyadari sesuatu: ia melihat pahlawanmu atau tertarik oleh suara. Tanda ini hilang saat monster itu mendapat gilirannya.',
    targetHealth:
      'Bagian hijau adalah sisa HP. Muncul pada monster yang kamu pukul dari dekat, yang kamu lempari atau tembak, atau yang kamu pilih dengan tombol musuh. Hanya satu monster yang memilikinya pada satu waktu.',
    crosshair: 'Slot cepat sedang membidik monster ini.',
    searched: 'Saat kamu mencari, petak yang tercakup berkedip biru.',
    fog: 'Hitam: belum dikunjungi dan tidak diketahui. Redup: sudah dikunjungi tetapi di luar pandangan, dan monster di sana tidak ditampilkan. Redup kebiruan: belum dikunjungi, tetapi diungkap oleh gulungan pemetaan sihir.',
    noLost:
      'Tidak ada tanda untuk monster yang kehilangan jejakmu. Pakai {button} untuk melihat apa yang sedang ia lakukan.',
  },
  numbers: {
    intro: 'Teks yang naik dari atas kepala:',
  },
  floating: {
    default: 'Putih: menunggu dan mencari.',
    positive: 'Hijau: penyembuhan, pengalaman, naik level, dan efek baik.',
    neutral: 'Kuning: serangan yang dihindari atau ditahan, dan emas yang diambil.',
    warning:
      'Oranye: kerusakan yang menyisakan lebih dari setengah HP. Warnanya menunjukkan sisa HP, bukan seberapa keras pukulannya.',
    negative: 'Merah: kerusakan yang menyisakan setengah HP atau kurang, dan efek buruk.',
  },
  log: {
    info: 'Putih: kejadian biasa.',
    positive: 'Hijau: sesuatu yang baik.',
    warning: 'Oranye: peringatan.',
    negative: 'Merah: sesuatu yang buruk.',
    highlight: 'Kuning: sesuatu yang perlu diperhatikan.',
  },
  controls: {
    intro: 'Cara melakukan berbagai hal dengan sentuhan, mouse, dan keyboard.',
  },
  tap: {
    intro: 'Ketuk atau klik sebuah petak. Baris pertama yang cocok menentukan tindakan pahlawanmu:',
    pot: 'Panci peracik: jika sudah terlihat, langsung pilih benih untuk dimasak. Jika belum, berjalan dulu ke arahnya.',
    char: 'Makhluk yang terlihat: serang monster, atau hampiri dan ajak bicara pemberi misi atau penjaga toko.',
    heap: 'Barang yang terlihat: berjalan ke sana lalu ambil, beli, atau buka, walaupun ada di bawah kakimu.',
    door: 'Pintu terkunci: berjalan ke sana dan buka kuncinya.',
    stairs:
      'Tangga: berjalan ke sana lalu naik atau turun, tanpa ditanya lagi. Tangga naik di lantai pertama hanya membawamu keluar jika kamu membawa jimat.',
    else: 'Selain itu: berjalan ke sana. Petak hitam yang tidak diketahui tidak bisa dicapai. Jurang di sebelahmu akan menanyakan dulu apakah kamu mau melompat.',
    busy: 'Saat pahlawanmu sedang melakukan sesuatu, ketukan di mana pun hanya menghentikannya.',
  },
  col: {
    want: 'Untuk',
    how: 'Lakukan ini',
  },
  want: {
    walk: 'Berjalan, menyerang, mengambil, membuka',
    pan: 'Menggeser tampilan',
    zoom: 'Memperbesar atau memperkecil peta',
    hold: 'Menekan lama tombol',
    stop: 'Menghentikan tindakan pahlawanmu',
    close: 'Menutup jendela',
    menu: 'Membuka menu',
    bag: 'Membuka tas punggung',
    focus: 'Berpindah antartombol',
  },
  how: {
    tapCell: 'Ketuk petaknya',
    clickCell: 'Klik petaknya',
    noKeys: 'Tidak bisa, hanya bilah alat dan tombol di sisi layar yang berfungsi',
    dragFinger: 'Geser dengan satu jari',
    dragMouse: 'Geser sambil menahan tombol mouse',
    pinch: 'Cubit atau renggangkan dua jari',
    zoomButtons: 'Pakai tombol zoom di pengaturan',
    holdFinger: 'Tekan selama {n} detik',
    holdMouse: 'Tekan selama {n} detik, atau klik kanan',
    shiftEnter: 'Saat fokus ada pada tombol, tekan Shift dan Enter',
    tapAnywhere: 'Ketuk di mana saja pada peta',
    clickAnywhere: 'Klik di mana saja pada peta',
    esc: 'Tekan Esc',
    tapOutside: 'Ketuk di luar jendela',
    clickOutside: 'Klik di luar jendela',
    menuButton: 'Ketuk tombol menu',
    clickMenuButton: 'Klik tombol menu',
    escMenu: 'Tekan Esc saat tidak ada yang bisa dibatalkan',
    bagButton: 'Ketuk tombol tas punggung',
    clickBagButton: 'Klik tombol tas punggung',
    menuKey:
      'Tekan tombol menu konteks di keyboard untuk membuka tas yang terakhir kamu lihat. Tekan lagi untuk menutupnya',
    tab: 'Tab dan Shift dengan Tab, lalu Enter atau Spasi untuk menekan. Di dalam tab, pakai tombol panah, Home, dan End',
  },
  android:
    'Gerakan atau tombol kembali Android berfungsi seperti Esc jika browser mendukungnya. Di iPhone, menggeser untuk kembali membuatmu keluar dari halaman.',
  closableWhere:
    'Beberapa pertanyaan harus dijawab: mengetuk di luar atau menekan Esc tidak menutupnya.',
  longPressWhere:
    'Hanya tombol tunggu, tas punggung, slot cepat, dan barang di tas punggung yang bisa ditekan lama.',
  aiming: {
    first:
      'Dengan senjata lempar atau tongkat di slot cepat, ketuk sekali untuk membidik. Jika ada musuh terlihat yang bisa dikenai, garis bidik muncul di slot dan di musuh itu.',
    second:
      'Ketuk slot itu lagi untuk melempari atau menembak musuh tersebut, atau ketuk sendiri sebuah petak. Tanpa garis bidik, kamu harus memilih petak.',
    which:
      'Sasaran terakhir tetap dipakai selama masih bisa dikenai. Jika tidak, sasarannya adalah musuh pertama yang bisa dikenai, tidak selalu yang terdekat.',
    cancel: 'Tanda silang di bilah petunjuk, atau Esc, membatalkan.',
  },
  stopping: {
    text: 'Pahlawanmu berhenti sendiri saat ada musuh baru yang terlihat, lalu tombol {button} melanjutkan. Ketukan atau Esc juga menghentikannya.',
    rest: 'Tekan lama {button} untuk beristirahat. Sementara itu “Zz” tampil di atas pahlawanmu.',
    windows:
      'Game tidak berhenti saat jendela terbuka. Pahlawan yang sedang berjalan jauh terus berjalan, bahkan menuruni tangga, dan jendela menampilkan keadaan saat dibuka.',
  },
  camera: {
    text: 'Setelah kamu menggeser, atau memperbesar dan memperkecil dengan dua jari, tampilan berhenti mengikuti pahlawanmu. Satu langkah membuatnya mengikuti lagi. Peta bisa diperbesar dan diperkecil dengan dua jari atau dengan tombol di pengaturan.',
  },
  no: {
    bossBar:
      'Bos tidak punya bilah HP khusus. Bilah HP-nya ada di atas kepala seperti monster lain.',
    turns: 'Efek status tidak menampilkan sisa gilirannya.',
    minimap: 'Tidak ada peta mini, geser tampilan untuk melihat-lihat.',
    keys: 'Keyboard tidak bisa menjalankan pahlawanmu, dan tidak ada tombol huruf untuk mencari atau menunggu. Roda mouse tidak mengubah zoom. Gamepad tidak didukung.',
    tooltips: 'Mengarahkan kursor ke tombol tidak menampilkan keterangan.',
    scrollback: 'Kamu tidak bisa menggulir kembali ke pesan lama.',
  },
  windows: {
    intro: 'Arti angka di tas punggung, dan isi setiap jendela dan menu.',
  },
  bag: {
    text: 'Empat tempat pertama adalah senjata, zirah, dan dua cincin, dan yang kosong menampilkan bentuknya. Tempat terakhir adalah emasmu. Kantong, tabung, sarung, dan gantungan kunci yang kamu punya menambah tab.',
    hold: 'Tekan lama barang yang bisa dipasang di slot cepat untuk menaruhnya di slot pertama, lalu tas punggung tertutup.',
  },
  slot: {
    alt: 'Satu barang dengan angka di masing-masing dari empat tempat.',
    quantity:
      'Jumlah barang, sisa muatan dan muatan maksimum tongkat (tanda tanya jika belum diketahui), isi botol embun, atau lantai tempat kunci dipakai.',
    strength:
      'Syarat Kekuatan senjata atau zirah. Angka setelah titik dua adalah angka pasti, dan merah jika kamu terlalu lemah. Angka oranye dengan tanda tanya hanya syarat yang lazim untuk jenis itu.',
    level:
      'Level peningkatan: hijau di atas nol, merah di bawah nol, oranye jika rusak. Pada nol tidak ditulis apa pun, kecuali jika diketahui terkutuk.',
    durability:
      'Tiga kotak kecil menunjukkan daya tahan: makin sedikit yang hijau, makin aus. Tidak digambar selama levelnya belum diketahui.',
    equipped: 'Latar lebih terang: sedang kamu pakai.',
    unidentified: 'Ungu: belum diidentifikasi.',
    cursed: 'Merah: diketahui terkutuk.',
    faded: 'Ikon dan angka pudar: tidak bisa dipilih sekarang.',
  },
  item: {
    text: 'Nama barang berwarna sesuai level peningkatannya, dan bilah di bawahnya adalah daya tahan. Tombol-tombolnya adalah hal yang bisa kamu lakukan, dan yang kuning adalah hal yang dilakukan slot cepat dengan barang itu.',
  },
  hero: {
    text: 'Kekuatan, HP, pengalaman, emas yang dikumpulkan, dan lantai terdalam. Halaman kedua mendaftar efek statusmu. Dari sini kamu membuka {catalogue} dan {journal}.',
  },
  catalogue: {
    text: 'Semua ramuan dan gulungan. Yang sudah dikenali menampilkan rupanya dan terbuka saat diketuk. Yang kamu bawa menampilkan jumlahnya dan bisa dipakai dari sini. Yang belum dikenali menampilkan tanda tanya beserta namanya dan tidak bisa dibuka.',
    busy: 'Saat pahlawanmu sibuk, tombol tindakan yang dibuka dari sini tidak berfungsi.',
  },
  journal: {
    text: 'Lantai tempat sumur, panci peracik, taman, patung, api persembahan, dan pemberi misi yang sudah kamu temukan. Lantai saat ini disorot. Sebuah catatan hilang setelah habis dipakai atau selesai. Toko tidak dicatat.',
  },
  examine: {
    text: 'Monster menampilkan deskripsinya, HP, efek, dan apa yang sedang ia lakukan. Pada pahlawanmu sendiri, yang terbuka adalah jendela pahlawan. Di tempat lain, kamu membaca tentang barang, tanaman, atau jenis petaknya. Di luar pandangan hanya jenis petaknya yang disebut, dan tempat yang belum dikunjungi tidak diketahui.',
  },
  wikiLink: {
    text: 'Jendela tentang barang, monster, tanaman, atau beberapa jenis petak, termasuk yang kamu buka dari katalog, punya tombol Wiki kecil abu-abu di ujung kanan baris judul jika Wiki membahas hal itu. Tombol itu membuka entrinya di tab baru, dan permainanmu tetap di tempatnya.',
    unknown:
      'Untuk ramuan, gulungan, tongkat, atau cincin yang belum kamu identifikasi, tombol itu hanya membuka halaman kelompok barang itu. Peti, kuburan, kerangka mayat, serta jebakan atau pintu yang belum kamu temukan tidak punya tombol. Jendela beli dan jual di toko juga tidak punya, tetapi tombol itu ada jika kamu memakai Periksa pada barang yang dijual.',
  },
  menu: {
    settings: 'Membuka pengaturan.',
    challenges: 'Menampilkan tantangan permainan ini. Hanya ada jika ada tantangan yang aktif.',
    wiki: 'Membuka Wiki ini di tab baru.',
    start: 'Memulai permainan baru, hanya setelah pahlawanmu mati.',
    rankings: 'Membuka peringkat, hanya setelah pahlawanmu mati.',
    mainMenu: 'Keluar ke layar judul. Permainanmu disimpan.',
    return: 'Menutup menu.',
  },
  settings: {
    inGame: 'Di dalam game:',
    title: 'Di layar judul:',
  },
  set: {
    zoomOut: 'Memperkecil peta.',
    defaultZoom: 'Kembali ke ukuran biasa.',
    zoomIn: 'Memperbesar peta.',
    scaleUp: 'Menampilkan antarmuka satu ukuran lebih besar.',
    immersive: 'Layar penuh. Tidak dicantumkan jika browser tidak bisa melakukannya.',
    music: 'Musik aktif atau mati.',
    sound: 'Efek suara aktif atau mati.',
    brightness: 'Membuat dungeon lebih terang.',
    quickslot: 'Menampilkan slot cepat kedua.',
    language: 'Mengganti bahasa game.',
    agent:
      'Apakah AI di peramban Anda boleh melihat dan memainkan gim. Aktif selama tidak Anda matikan.',
  },
  title: {
    text: 'Ada empat pilihan: {play}, {rankings}, {badges}, dan {about}. Tombol {settings}, tombol bahasa, dan tombol {wiki} yang membuka Wiki ini di tab baru berbagi satu sudut atas, dan panah di sudut atas lainnya kembali ke beranda situs.',
  },
  choose: {
    text: 'Ketuk sebuah kelas untuk memilihnya dan ketuk lagi untuk membaca tentangnya. Setiap kelas punya game tersimpan sendiri, dan memulai permainan baru akan menghapusnya. Tombol tantangan berfungsi setelah kamu pernah memenangkan satu permainan. Beberapa kelas harus dibuka dulu. Saat pertama kali memulai permainan baru, cerita ditampilkan di halaman hitam. Tutup halaman itu untuk masuk ke dungeon.',
  },
  rankings: {
    text: 'Permainan terbaik menurut skor, masing-masing satu baris, dengan cahaya di belakang permainan terbaru. Ketuk satu baris untuk melihat angka-angkanya, perlengkapannya, dan lencana yang didapat dalam permainan itu.',
  },
  badges: {
    text: 'Lencana yang sudah kamu dapat muncul lebih dulu. Ketuk untuk membaca cara mendapatkannya. Yang lain berwarna abu-abu dan tidak bisa dibuka.',
  },
  pages: {
    back: 'Di halaman-halaman ini panah di sudut layar berfungsi untuk kembali, begitu juga Esc. Di layar judul, Esc hanya menutup jendela.',
  },
  button: {
    symbol: '{symbol} ({name})',
  },
  see: 'Selengkapnya: {page}',
} satisfies WikiTranslation<typeof en>;
