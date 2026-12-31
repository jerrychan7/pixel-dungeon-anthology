import type { WikiTranslation } from '../../core/translations';
import type { en } from './en';

export default {
  screen: {
    intro: 'Maksud setiap benda pada skrin, dan apa yang berlaku apabila diketik.',
    alt: 'Skrin kurungan bawah tanah dengan bahagian bernombor. Senarai di bawah menerangkan setiap nombor.',
  },
  head: {
    parts: 'Bahagian pada skrin',
    more: 'Muncul sekali-sekala sahaja',
    icons: 'Cari mengikut ikon',
    marks: 'Tanda pada peta',
    numbers: 'Warna teks terapung',
    messageColors: 'Warna mesej',
    tap: 'Mengetik peta',
    gestures: 'Sentuhan',
    mouse: 'Tetikus',
    keyboard: 'Papan kekunci',
    aiming: 'Melontar dan menembak dari slot pantas',
    stopping: 'Berhenti, berehat dan menyambung',
    camera: 'Menggerakkan dan mengezum paparan',
    notAvailable: 'Tiada dalam permainan ini',
    bag: 'Beg galas',
    itemSlot: 'Nombor dan warna pada item',
    item: 'Tetingkap item',
    wikiLink: 'Butang Wiki dalam tetingkap',
    gameMenu: 'Menu permainan',
    settings: 'Tetapan',
    title: 'Menu utama',
    chooseHero: 'Memilih adiwira',
    rankings: 'Kedudukan',
    badges: 'Lencana',
  },
  next: {
    controls: 'Seterusnya: {page}',
  },
  name: {
    hero: 'Potret',
    compass: 'Kompas',
    level: 'Tahap',
    experience: 'Bar pengalaman',
    statusIcons: 'Ikon kesan',
    depth: 'Nombor aras',
    keys: 'Kunci',
    menu: 'Menu',
    enemies: 'Musuh kelihatan',
    pickup: 'Ambil',
    resume: 'Sambung',
    attack: 'Serang',
    messages: 'Mesej',
    wait: 'Tunggu',
    search: 'Cari',
    examine: 'Periksa',
    backpack: 'Beg galas',
    secondQuickslot: 'Slot pantas kedua',
    quickslot: 'Slot pantas',
    busy: 'Sibuk',
    prompt: 'Bar arahan',
    cancel: 'Batal',
    gold: 'Emas',
    banners: 'Sepanduk dan makluman',
    crosshair: 'Tanda bidik',
    asleep: 'Tidur',
    alert: 'Menyedari anda',
    targetHealth: 'Bar hayat di atas kepala',
    searched: 'Petak digeledah',
    fog: 'Petak gelap dan malap',
    'tab-backpack': 'Tab beg galas',
    'tab-seeds': 'Tab kantung benih',
    'tab-scrolls': 'Tab pemegang skrol',
    'tab-wands': 'Tab sarung tongkat sakti',
    'tab-keys': 'Tab gelang kunci',
    'journal-depth': 'Aras dalam jurnal',
    'title-settings': 'Tetapan di menu utama',
    exit: 'Kembali atau keluar',
    'challenges-off': 'Cabaran, tiada yang aktif',
    'challenges-on': 'Cabaran, ada yang aktif',
    starving: 'Kebuluran',
  },
  part: {
    hero: 'Rupa adiwira anda sekarang; ia berubah mengikut zirah. Potret menjadi merah dan menitiskan darah apabila hayat sangat rendah. Ketik untuk membuka tetingkap adiwira.',
    compass:
      'Menunjuk dari tengah paparan ke arah tangga turun. Ia muncul sebaik sahaja anda pernah melihat tangga itu atau Skrol Pemetaan Ajaib telah mendedahkannya.',
    level: 'Tahap adiwira anda.',
    experience: 'Garis nipis di sepanjang bahagian atas. Apabila penuh, tahap anda meningkat.',
    health: 'Hayat anda. Di sini tiada nombor; nombornya ada dalam tetingkap adiwira.',
    statusIcons:
      'Kesan yang sedang dialami adiwira anda. Masa yang tinggal tidak ditunjukkan. Namanya ada di halaman “{tab}” dalam tetingkap adiwira.',
    depth: 'Aras tempat anda berada.',
    keys: 'Bilangan kunci besi untuk aras ini yang anda bawa. Kunci lain tidak dikira di sini; lihat dalam beg galas.',
    menu: 'Membuka menu permainan.',
    enemies:
      'Bilangan musuh yang anda nampak, termasuk yang tidur. Setiap ketikan mengalihkan paparan ke musuh seterusnya dan meletakkan bar hayat di atasnya; jika musuh itu sudah mempunyai bar, ketikan membuang bar itu.',
    pickup: 'Ada sesuatu di bawah kaki anda. Ketik untuk mengambil atau membukanya.',
    resume:
      'Muncul apabila permainan menghentikan adiwira anda, contohnya kerana musuh baharu kelihatan. Ketik untuk menyambung. Butang ini tidak muncul jika anda sendiri yang menghentikannya dengan ketikan.',
    attack:
      'Menyerang raksasa yang dipaparkan, yang bersebelahan dengan adiwira anda. Jika ada beberapa di sebelah anda, satu dipilih secara rawak; pilihan itu kekal sehingga raksasa itu tidak lagi bersebelahan atau anda memukul raksasa lain.',
    messages:
      'Perkara yang baru berlaku. Baris baharu menolak baris lama keluar, dan anda tidak boleh menatal ke belakang. Gambar ini tidak menunjukkan sebarang mesej.',
    wait: 'Ketik untuk membiarkan satu giliran berlalu. Tekan lama untuk berehat sehingga hayat anda penuh, anda kebuluran, anda cedera atau musuh baharu kelihatan.',
    search:
      'Mencari pintu, perangkap dan objek yang tersembunyi di sekeliling adiwira anda. Apa yang berada dalam jangkauan dan dalam pandangan pasti ditemui. Ia mengambil sekurang-kurangnya {n} giliran.',
    examine:
      'Ketik butang ini, kemudian satu petak, untuk membaca apa yang ada di situ. Tidak mengambil giliran.',
    backpack: 'Ketik untuk membuka beg galas. Tekan lama untuk membuka katalog posyen dan skrol.',
    secondQuickslot:
      'Hidupkan dalam tetapan di dalam permainan. Jika slot ini kekal kosong, ia dimatikan semula selepas anda keluar dari permainan dan menyambungnya.',
    quickslot:
      'Menggunakan item di dalamnya. Apabila kosong atau sudah habis digunakan, ketik untuk memilih item. Tekan lama untuk menukarnya.',
    busy: 'Titik berpusing di bawah potret bermaksud adiwira anda sibuk; bar alat menjadi malap dan tidak bertindak balas.',
    prompt:
      'Muncul apabila anda perlu memilih satu petak, dan menyatakan untuk apa. Pangkah membatalkannya.',
    gold: 'Apabila emas anda berubah, jumlahnya dipaparkan di atas butang beg galas seketika. Barang yang anda ambil terbang masuk ke butang itu.',
    banners:
      'Sepanduk besar menandakan bos yang dikalahkan dan tamatnya permainan, dan butang di bawah sepanduk tamat permainan memulakan semula. Sepanduk juga muncul apabila anda memperoleh lencana. Kegagalan menyimpan dimaklumkan di bawah bar status.',
  },
  mark: {
    asleep: 'Di atas raksasa: ia sedang tidur. Di atas adiwira anda: sedang berehat.',
    alert:
      'Raksasa baru menyedari sesuatu: ia nampak adiwira anda atau tertarik oleh bunyi. Tanda ini hilang apabila raksasa itu mengambil gilirannya.',
    targetHealth:
      'Bahagian hijau ialah hayat yang tinggal. Bar ini muncul pada raksasa yang anda pukul dari jarak dekat, yang anda sasarkan dengan lontaran atau tembakan, atau yang anda pilih dengan butang musuh. Hanya satu raksasa mempunyainya pada satu masa.',
    crosshair: 'Slot pantas sedang membidik raksasa ini.',
    searched: 'Petak yang baru anda geledah berkelip biru.',
    fog: 'Hitam: belum dilawati dan tidak diketahui. Malap: sudah dilawati tetapi di luar pandangan, dan raksasa di situ tidak ditunjukkan. Malap dan kebiruan: belum dilawati, tetapi didedahkan oleh Skrol Pemetaan Ajaib.',
    noLost:
      'Tiada tanda untuk raksasa yang sudah kehilangan jejak anda. Gunakan “{button}” untuk melihat apa yang sedang dilakukannya.',
  },
  numbers: {
    intro: 'Teks yang naik di atas kepala:',
  },
  floating: {
    default: 'Putih: menunggu dan mencari.',
    positive: 'Hijau: penyembuhan, pengalaman, tahap baharu dan kesan baik.',
    neutral: 'Kuning: serangan yang dielak atau ditepis, dan emas yang diambil.',
    warning:
      'Jingga: kecederaan yang masih meninggalkan lebih daripada separuh hayat. Warna menunjukkan baki hayat, bukan kekuatan pukulan itu.',
    negative: 'Merah: kecederaan yang meninggalkan separuh hayat atau kurang, dan kesan buruk.',
  },
  log: {
    info: 'Putih: peristiwa biasa.',
    positive: 'Hijau: perkara baik.',
    warning: 'Jingga: amaran.',
    negative: 'Merah: perkara buruk.',
    highlight: 'Kuning: perkara yang perlu diberi perhatian.',
  },
  controls: {
    intro: 'Cara melakukan sesuatu dengan sentuhan, tetikus dan papan kekunci.',
  },
  tap: {
    intro:
      'Ketik atau klik satu petak. Baris pertama yang sepadan menentukan tindakan adiwira anda:',
    pot: 'Periuk alkimia: jika anda dapat melihatnya, terus pilih benih untuk dimasak; jika tidak, berjalan ke arahnya dahulu.',
    char: 'Makhluk yang anda nampak: menyerang raksasa, atau berjalan ke situ dan bercakap dengan pemberi misi atau pekedai.',
    heap: 'Item yang anda nampak: berjalan ke situ lalu mengambil, membeli atau membukanya, walaupun item itu di bawah kaki anda.',
    door: 'Pintu terkunci: berjalan ke situ dan membuka kuncinya.',
    stairs:
      'Tangga: berjalan ke situ lalu naik atau turun, tanpa ditanya lagi. Jalan naik di aras pertama hanya membenarkan anda keluar jika anda membawa azimat.',
    else: 'Yang lain: berjalan ke situ. Petak hitam yang tidak diketahui tidak boleh dicapai. Jika anda mengetik jurang di sebelah anda, permainan bertanya dahulu sama ada anda mahu melompat.',
    busy: 'Semasa adiwira anda sedang melakukan sesuatu, ketikan di mana-mana hanya menghentikannya.',
  },
  col: {
    want: 'Tujuan',
    how: 'Caranya',
  },
  want: {
    walk: 'Berjalan, menyerang, mengambil, membuka',
    pan: 'Menggerakkan paparan',
    zoom: 'Mengezum peta',
    hold: 'Menekan lama butang',
    stop: 'Menghentikan tindakan adiwira',
    close: 'Menutup tetingkap',
    menu: 'Membuka menu',
    bag: 'Membuka beg galas',
    focus: 'Beralih antara butang',
  },
  how: {
    tapCell: 'Ketik petak itu',
    clickCell: 'Klik petak itu',
    noKeys: 'Tidak boleh; hanya bar alat dan butang di tepi berfungsi',
    dragFinger: 'Seret dengan satu jari',
    dragMouse: 'Seret sambil menekan butang tetikus',
    pinch: 'Cubit dengan dua jari',
    zoomButtons: 'Gunakan butang zum dalam tetapan',
    holdFinger: 'Tekan lama selama {n} saat',
    holdMouse: 'Tekan lama selama {n} saat, atau klik kanan',
    shiftEnter: 'Semasa fokus pada butang, tekan Shift dan Enter',
    tapAnywhere: 'Ketik mana-mana tempat pada peta',
    clickAnywhere: 'Klik mana-mana tempat pada peta',
    esc: 'Tekan Esc',
    tapOutside: 'Ketik di luar tetingkap',
    clickOutside: 'Klik di luar tetingkap',
    menuButton: 'Ketik butang menu',
    clickMenuButton: 'Klik butang menu',
    escMenu: 'Tekan Esc apabila tiada apa-apa untuk dibatalkan',
    bagButton: 'Ketik butang beg galas',
    clickBagButton: 'Klik butang beg galas',
    menuKey:
      'Tekan kekunci menu konteks; ia membuka beg yang terakhir anda lihat, dan tekan sekali lagi untuk menutupnya',
    tab: 'Tab, serta Shift dengan Tab; Enter atau Space untuk menekan. Dalam tab, gunakan kekunci anak panah, Home dan End',
  },
  android:
    'Gerak isyarat atau butang kembali Android berfungsi seperti Esc jika pelayar menyokongnya. Pada iPhone, leretan ke belakang meninggalkan halaman.',
  closableWhere:
    'Beberapa soalan mesti dijawab: mengetik di luar tetingkap atau menekan Esc tidak menutupnya.',
  longPressWhere:
    'Hanya butang tunggu, beg galas dan slot pantas serta item dalam beg galas boleh ditekan lama.',
  aiming: {
    first:
      'Jika ada senjata lontar atau tongkat sakti dalam slot pantas, ketik slot sekali untuk membidik. Jika ada musuh dalam pandangan yang boleh dikenai, tanda bidik muncul pada slot dan pada musuh itu.',
    second:
      'Ketik slot sekali lagi untuk melontar atau menembak ke arah musuh itu, atau ketik satu petak sendiri. Tanpa tanda bidik, anda mesti memilih petak.',
    which:
      'Sasaran terakhir dikekalkan selagi ia masih boleh dikenai; jika tidak, dipilih musuh pertama yang boleh dikenai, tidak semestinya yang paling dekat.',
    cancel: 'Pangkah pada bar arahan, atau Esc, membatalkan bidikan.',
  },
  stopping: {
    text: 'Adiwira anda berhenti sendiri apabila musuh baharu kelihatan; butang “{button}” kemudian menyambung. Ketikan atau Esc juga menghentikannya.',
    rest: 'Tekan lama “{button}” untuk berehat. Sementara itu “Zz” dipaparkan di atas adiwira anda.',
    windows:
      'Permainan tidak berhenti semasa tetingkap dibuka. Adiwira yang berjalan jauh terus bergerak, malah menuruni tangga, dan tetingkap menunjukkan keadaan semasa ia dibuka.',
  },
  camera: {
    text: 'Selepas anda menyeret, atau mengezum dengan dua jari, paparan berhenti mengikut adiwira anda; satu langkah membuatnya mengikut semula. Peta boleh dizum dengan dua jari atau dengan butang dalam tetapan.',
  },
  no: {
    bossBar:
      'Bos tidak mempunyai bar hayat tersendiri; bar hayatnya di atas kepala seperti raksasa lain.',
    turns: 'Kesan tidak menunjukkan berapa giliran yang tinggal.',
    minimap: 'Tiada peta mini; seret paparan untuk melihat sekeliling.',
    keys: 'Papan kekunci tidak boleh membuat adiwira anda berjalan, dan tiada kekunci huruf untuk mencari atau menunggu. Roda tetikus tidak mengezum. Alat kawalan permainan tidak disokong.',
    tooltips: 'Menghalakan penuding pada butang tidak memaparkan petua alat.',
    scrollback: 'Mesej lama tidak boleh ditatal semula.',
  },
  windows: {
    intro: 'Maksud nombor dalam beg galas, dan kandungan setiap tetingkap dan menu.',
  },
  bag: {
    text: 'Empat tempat pertama ialah senjata, zirah dan dua cincin; tempat yang kosong menunjukkan bentuknya. Tempat terakhir ialah emas anda. Kantung benih, pemegang skrol, sarung tongkat sakti dan gelang kunci yang anda miliki menambah tab.',
    hold: 'Tekan lama item yang boleh diletakkan dalam slot pantas untuk memasukkannya ke slot pertama; beg galas tertutup.',
  },
  slot: {
    alt: 'Satu item dengan satu nombor di setiap satu daripada empat tempat.',
    quantity:
      'Kuantiti; cas yang tinggal dan cas maksimum tongkat sakti (tanda soal jika tidak diketahui); berapa penuh bebuli embun; aras untuk sesuatu kunci.',
    strength:
      'Kekuatan yang diperlukan oleh senjata atau zirah. Selepas tanda titik bertindih, nilainya tepat, dan berwarna merah jika anda terlalu lemah; jika berwarna jingga dengan tanda soal, ia hanya nilai biasa bagi jenis itu.',
    level:
      'Tahap naik taraf: hijau jika melebihi sifar, merah jika kurang, jingga jika rosak. Tiada apa-apa pada sifar, kecuali jika item diketahui disumpah.',
    durability:
      'Tiga petak kecil menunjukkan ketahanan: semakin sedikit yang hijau, semakin haus. Tidak dilukis selagi tahapnya tidak diketahui.',
    equipped: 'Latar lebih cerah: anda sedang memakainya.',
    unidentified: 'Ungu: belum dikenal pasti.',
    cursed: 'Merah: diketahui disumpah.',
    faded: 'Ikon dan nombor pudar: tidak boleh dipilih sekarang.',
  },
  item: {
    text: 'Nama item berwarna mengikut tahap naik taraf, dan bar di bawahnya ialah ketahanan. Butang menunjukkan apa yang boleh anda lakukan; butang kuning ialah tindakan slot pantas dengan item itu.',
  },
  hero: {
    text: 'Kekuatan, hayat, pengalaman, emas terkumpul dan aras paling dalam; halaman kedua menyenaraikan kesan yang sedang anda alami. Dari sini anda membuka “{catalogue}” dan “{journal}”.',
  },
  catalogue: {
    text: 'Semua posyen dan skrol. Yang sudah dikenal pasti menunjukkan rupanya dan terbuka apabila diketik; yang anda bawa menunjukkan kuantiti dan boleh digunakan dari sini. Yang belum dikenal pasti menunjukkan tanda soal bersama namanya dan tidak boleh dibuka.',
    busy: 'Semasa adiwira anda sibuk, butang tindakan yang dibuka dari sini tidak berbuat apa-apa.',
  },
  journal: {
    text: 'Menunjukkan aras tempat anda menemui perigi, periuk alkimia, taman, patung, api korban dan pemberi misi; aras semasa diserlahkan. Sesuatu catatan hilang sebaik sahaja habis digunakan atau selesai. Kedai tidak disenaraikan.',
  },
  examine: {
    text: 'Raksasa menunjukkan keterangannya, hayat, kesan dan apa yang sedang dilakukannya. Memeriksa adiwira anda sendiri membuka tetingkap adiwira. Di tempat lain, anda membaca tentang item, tumbuhan atau jenis petak. Di luar pandangan hanya jenis petak diberitahu, dan tempat yang belum dilawati tidak diketahui.',
  },
  wikiLink: {
    text: 'Tetingkap tentang item, raksasa, tumbuhan atau beberapa jenis petak, termasuk yang anda buka dari katalog, mempunyai butang Wiki kecil berwarna kelabu di hujung kanan baris tajuk jika Wiki merangkumi perkara itu. Butang itu membuka entri tersebut dalam tab baharu; permainan anda kekal di tempatnya.',
    unknown:
      'Bagi posyen, skrol, tongkat sakti atau cincin yang belum anda kenal pasti, butang itu hanya membuka halaman jenisnya. Peti, makam, tulang manusia, serta perangkap atau pintu yang belum anda temui tidak mempunyai butang. Tetingkap beli dan jual di kedai juga tiada butang, tetapi butang itu ada apabila anda memeriksa barang jualan.',
  },
  menu: {
    settings: 'Membuka tetapan.',
    challenges: 'Menunjukkan cabaran permainan ini; hanya ada jika ada cabaran yang aktif.',
    wiki: 'Membuka Wiki ini dalam tab baharu.',
    start: 'Memulakan permainan baharu; hanya selepas adiwira anda mati.',
    rankings: 'Membuka kedudukan; hanya selepas adiwira anda mati.',
    mainMenu: 'Keluar ke menu utama. Permainan disimpan.',
    return: 'Menutup menu.',
  },
  settings: {
    inGame: 'Di dalam permainan:',
    title: 'Di menu utama:',
  },
  set: {
    zoomOut: 'Mengecilkan peta.',
    defaultZoom: 'Kembali ke saiz biasa.',
    zoomIn: 'Membesarkan peta.',
    scaleUp: 'Melukis antara muka satu saiz lebih besar.',
    immersive: 'Skrin penuh. Tidak disenaraikan jika pelayar tidak dapat melakukannya.',
    music: 'Muzik hidup atau mati.',
    sound: 'Kesan bunyi hidup atau mati.',
    brightness: 'Mencerahkan kurungan bawah tanah.',
    quickslot: 'Menunjukkan slot pantas kedua.',
    language: 'Menukar bahasa permainan.',
    agent:
      'Sama ada AI dalam pelayar anda boleh melihat dan bermain permainan ini. Aktif selagi tidak dimatikan.',
  },
  title: {
    text: 'Empat pilihan: “{play}”, “{rankings}”, “{badges}” dan “{about}”. Butang “{settings}”, butang bahasa dan butang “{wiki}” yang membuka Wiki ini dalam tab baharu berkongsi satu penjuru atas, dan anak panah di penjuru atas yang satu lagi kembali ke laman utama tapak web.',
  },
  choose: {
    text: 'Ketik satu kelas watak untuk memilihnya dan ketik sekali lagi untuk membaca tentangnya. Setiap kelas mempunyai permainan tersimpan sendiri, dan memulakan permainan baharu akan memadamnya. Butang cabaran berfungsi setelah anda pernah memenangi satu permainan. Sesetengah kelas perlu dibuka dahulu. Kali pertama anda memulakan permainan baharu, sebuah cerita dipaparkan pada halaman hitam; tutup halaman itu untuk memasuki kurungan bawah tanah.',
  },
  rankings: {
    text: 'Permainan terbaik mengikut skor, satu baris setiap satu, dengan cahaya di belakang permainan yang terkini. Ketik satu baris untuk melihat angkanya, kelengkapannya dan lencana yang diperoleh dalam permainan itu.',
  },
  badges: {
    text: 'Lencana yang anda miliki disenaraikan dahulu; ketik satu untuk membaca cara anda memperolehnya. Yang lain berwarna kelabu dan tidak boleh dibuka.',
  },
  pages: {
    back: 'Di halaman-halaman ini anak panah di penjuru berfungsi untuk kembali, begitu juga Esc. Di menu utama, Esc hanya menutup tetingkap.',
  },
  button: {
    symbol: '{symbol} ({name})',
  },
  see: 'Maklumat lanjut: {page}',
} satisfies WikiTranslation<typeof en>;
