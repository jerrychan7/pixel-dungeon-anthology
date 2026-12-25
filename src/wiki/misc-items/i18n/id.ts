import type { WikiTranslation } from '../../core/translations';
import type { en } from './en';

export default {
  hunger:
    'Rasa lapar dihitung pada awal permainan, lalu setiap {interval} giliran ({rogue}: {rogueInterval}), dan setiap kali dihitung nilainya bertambah {step}. Kamu lapar pada nilai {hungry} dan kelaparan pada nilai {starving}. Saat kelaparan, setiap hitungan berpeluang {chance} mengurangi {damage} HP.',
  eating: 'Memakan makanan apa pun perlu {eat} giliran.',
  seeds: {
    title: 'Benih dan tanamannya',
    use: 'Lempar benih, atau tanam di kakimu (perlu {turns} giliran), untuk menumbuhkan tanamannya. Tanaman yang baru tumbuh tidak langsung bereaksi, walaupun ada makhluk atau kamu di atasnya: sesuatu harus menginjak atau jatuh di petak itu sesudahnya. Tanaman bekerja satu kali, saat makhluk yang berjalan di tanah atau barang menyentuhnya, lalu layu. Makhluk yang melayang atau terbang bisa lewat di atasnya tanpa memicunya.',
    alchemy:
      'Masukkan setidaknya tiga benih ke dalam {pot} untuk mendapat ramuan. Peluang mendapat ramuan acak adalah satu dibagi jumlah benih ({random} jika benihnya tiga). Jika hasilnya bukan ramuan acak, jenisnya dipilih sebanding dengan banyaknya tiap benih yang kamu masukkan.',
    grass:
      'Tanpa {ring}, menginjak {grass} menjatuhkan benih acak dengan peluang {chance}. Cincin yang ditingkatkan menaikkan peluang ini. Dengan cincin yang mutunya menurun, benih dan tetesan embun sama-sama tidak jatuh. Dalam Tantangan “{noHerbalism}”, tidak ada yang jatuh.',
    warden:
      'Bagi {warden}, menginjak tanaman memberi efek {barkskin} sebesar sepertiga HP maksimum (dibulatkan ke bawah), dan tanaman yang layu mungkin meninggalkan benih ({seed}) atau tetesan embun ({dew}). Menginjak {grass} juga memberi efek {barkskin} dengan kekuatan yang sama.',
    common:
      'Harga jual satu benih {price}. Benih acak berpeluang {chance} untuk tiap jenis (tidak pernah {rotberry}), dan di lantai biasa kamu menemukan jenis tertentu dengan peluang sekitar {found}.',
    shop: '{shopkeeper} yang terkena api, hawa beku, atau gas dari tanaman akan pergi, dan barang dagangannya lenyap.',
  },
  restores: 'Lapar berkurang',
  points: '{points} poin',
  warriorMage:
    'Memakan makanan apa pun yang tercantum di sini juga memulihkan {heal} HP {warrior} dan memberi satu muatan pada setiap tongkat {mage}.',
  perFloor:
    'Setiap lantai biasa menaruh satu makanan, dan peluang makanan itu berjenis ini adalah {chance}. Peluang menemukannya di atas dihitung dari banyak permainan yang dibuat, jadi bisa sedikit berbeda. Dalam Tantangan “{noFood}”, makanan itu diubah menjadi emas.',
  alchemy: 'Tiga benih ini di dalam {pot} menghasilkan {potion} dengan peluang {chance}.',
  alchemyRotberry:
    'Satu benih ini dengan dua benih lain di dalam {pot} menghasilkan {potion} dengan peluang {chance}. Ini barang misi: jika diracik, misinya tidak bisa diselesaikan.',
  startsWith: 'Setiap pahlawan memulai dengan satu.',
  unsellable: 'Tidak bisa dijual: {list}.',
  kept: 'Tetap dibawa saat {ankh} menghidupkanmu kembali: {list}.',
  poisonByDepth: 'Kerusakan dari racun, menurut lantai:',
  poisonByHealth: 'Kerusakan dari racun, menurut HP maksimummu:',
  head: {
    effect: 'Yang terjadi',
    maxHealth: 'HP maksimum',
    pile: 'Emas per tumpukan',
    healed: 'HP pulih',
    drops: 'Tetes di botol',
    healedShare: 'HP pulih (proporsi HP maksimum)',
    class: 'Kelas',
    ways: 'Pilih salah satu',
  },
  effect: {
    turns: '{buff} {turns}',
    nothing: 'Tidak ada efek lain',
    upTo: '{buff}, paling lama {turns}',
    heal: 'Memulihkan {percent} dari HP maksimum',
    cure: 'Menghilangkan efek {list}',
    barkskin: '{buff} (kekuatan {percent} dari HP maksimum, melemah setiap giliran)',
  },
  rules: 'Aturan umum',
  found: {
    normal: 'lantai biasa',
    depth: 'lantai {list}',
    depths: 'lantai {list}',
    others: 'lantai lainnya',
    about: '{where}, sekitar {chance}',
    sure: '{where}, selalu',
  },
  bagSlot: 'Tas itu sendiri memakai satu slot tas punggungmu.',
  slots: 'Slot',
  holds: 'Menampung: {list}.',
  byHealthPoison: 'lebih lama jika HP maksimum lebih besar',
  byHealthBarkskin: 'kekuatannya tergantung HP maksimum',
  byDepth: 'lebih lama di lantai yang lebih dalam',
  bombSurvivor: 'jika selamat dari ledakan',
  tomeFury: 'memilih Berserker saat terluka parah',
  untilMoved: 'selama diam di tempat',
  wardenAnyPlant: 'Penjaga menginjak tanaman apa pun',
  ChargrilledMeat: {
    '1': 'Dibuat dari {meat} yang terbakar: daging yang tergeletak di api pasti matang. Saat kamu terkena efek {burning}, setiap giliran satu barang di tas punggungmu (bukan di dalam tas) dipilih secara acak, dan daging hanya matang jika terpilih.',
  },
  OverpricedRation: {
    '1': 'Dalam Tantangan “{noFood}”, toko menjual emas sebagai gantinya.',
  },
  FrozenCarpaccio: {
    '1': 'Dibuat dari {meat} yang membeku: daging yang tergeletak di hawa beku pasti membeku. Saat kamu terkena efek {frost}, satu barang di tas punggungmu (bukan di dalam tas) dipilih secara acak, dan daging hanya membeku jika terpilih.',
  },
  MysteryMeat: {
    '1': 'Memakannya mentah bisa membahayakanmu. Jika dibakar, daging ini menjadi {grilled}. Jika dibekukan, menjadi {carpaccio}. Keduanya tidak berbahaya.',
  },
  Firebloom: {
    Seed: {
      '1': 'Membakar petaknya, sehingga makhluk di situ terkena efek {burning} paling lama {burnTurns} giliran. Api menyebar ke benda yang mudah terbakar.',
    },
  },
  Icecap: {
    Seed: {
      '1': 'Membekukan petaknya dan petak di sekitarnya yang tidak menghalangi pandangan (hingga {cells} petak): makhluk di situ terkena efek {frost} selama {frostTurns} giliran, atau sampai menerima kerusakan. Juga memadamkan api dan mengubah {meat} di tanah menjadi {carpaccio}.',
    },
  },
  Sorrowmoss: {
    Seed: {
      '1': 'Makhluk yang menginjaknya terkena efek {poisoned}. Barang hanya membuatnya layu.',
    },
  },
  Dreamweed: {
    Seed: {
      '1': 'Saat makhluk menginjaknya, keluar awan gas yang menyebar. Siapa pun di dalamnya terkena efek {vertigo} selama {vertigoTurns} giliran. Barang tidak memicu awan itu.',
    },
  },
  Sungrass: {
    Seed: {
      '1': 'Makhluk yang menginjaknya mendapat efek {herbal}: memulihkan {healPercent} dari HP maksimum setiap {every} giliran, sampai ia bergerak atau HP-nya penuh.',
    },
  },
  Earthroot: {
    Seed: {
      '1': 'Makhluk yang menginjaknya mendapat efek {herbalArmor} yang bertahan selama ia tidak bergerak. Pada pahlawan, efek ini menyerap kerusakan serangan, totalnya hingga {blockPercent} dari HP maksimum. Efek ini tidak menahan racun atau api, dan tidak berguna bagi monster.',
    },
  },
  Fadeleaf: {
    Seed: {
      '1': 'Memindahkan makhluk yang menginjaknya ke tempat acak di lantai yang sama. Berlaku juga pada monster.',
      '2': 'Tidak ada yang dipindahkan di {floor5}, {floor10}, {floor15}, {floor20}, {floor21}, {floor25}, atau lantai terakhir.',
    },
  },
  Rotberry: {
    Seed: {
      '1': 'Barang misi dari {wandmaker}: bawa benihnya kembali untuk ditukar dengan tongkat. Mengambilnya membuat semua monster di lantai ini mendatangimu.',
      '2': 'Tanaman yang tumbuh melepaskan gas beracun dan menjatuhkan benihnya lagi, dan makhluk yang menyentuhnya terkena efek {roots} selama {rootsTurns} giliran.',
    },
  },
  IronKey: {
    '1': 'Membuka pintu terkunci di lantai tempat kunci ini ditemukan. Kunci ini ada di lantai yang sama dengan pintu {vault}, {library}, {laboratory}, {crypt}, {treasury}, {statue}, atau {armory}. Kunci di {pit} ada di kerangka mayat dan dipakai untuk keluar.',
    '2': 'Pintu arena bos di {floor10} juga terkunci. Kuncinya ada di peti di ruangan sebelum arena.',
  },
  GoldenKey: {
    '1': 'Membuka peti terkunci atau peti kristal di lantai yang sama. Kunci ini hanya ada jika {vault} berisi peti terkunci atau peti kristal. Sebagian ruang pusaka hanya menaruh hadiahnya di atas alas. Jika ada dua peti kristal, kuncinya tetap satu, jadi kamu hanya mendapat isi salah satunya.',
  },
  SkeletonKey: {
    '1': 'Dijatuhkan oleh bos. Membuka jalan turun yang terkunci di lantai bos.',
  },
  Keyring: {
    '1': 'Kunci masuk ke dalamnya dengan sendirinya.',
    '2': 'Saat {ankh} menghidupkanmu kembali, gantungan kunci dan semua kunci di dalamnya hilang.',
  },
  ScrollHolder: {
    '1': 'Gulungan di dalamnya tidak bisa terbakar saat kamu terbakar.',
    '2': 'Dalam Tantangan “{noScrolls}”, toko menjual emas sebagai gantinya.',
  },
  SeedPouch: {
    '1': 'Saat dibeli, benih yang sudah kamu bawa dipindahkan ke dalamnya, dan benih baru masuk dengan sendirinya.',
    '2': 'Dalam Tantangan “{noHerbalism}”, toko menjual emas sebagai gantinya.',
  },
  WandHolster: {
    '1': 'Tongkat di dalamnya tetap terisi ulang.',
  },
  CorpseDust: {
    '1': 'Dicari oleh {wandmaker}, yang memberikan salah satu dari dua tongkat sebagai gantinya. Ada di kerangka mayat di lantai itu.',
    '2': 'Benda ini terkutuk: membuka kerangka mayat yang berisi debu ini melepaskan {wraith}. Jika tidak ada tempat untuknya, kamu kehilangan {curseDamage} dari HP-mu saat ini.',
  },
  PhantomFish: {
    '1': 'Dicari oleh {wandmaker}, yang memberikan salah satu dari dua tongkat sebagai gantinya. Tersembunyi di air di lantai itu.',
    '2': 'Kamu bisa memakannya untuk mendapat efek {invisibility} selama {invisibilityTurns} giliran, tetapi ikannya lenyap.',
  },
  DriedRose: {
    '1': 'Dicari oleh {ghost}, yang memberikan senjata atau zirah sebagai gantinya. Setelah kamu menerima misinya, mawar ini jatuh dari salah satu {rat}, {gnoll}, atau {crab} yang kamu bunuh di lantai itu, paling lambat pada korban ke-{maxKills}.',
  },
  RatSkull: {
    '1': 'Dicari oleh {ghost}, yang memberikan senjata atau zirah sebagai gantinya. Setelah kamu menerima misinya, membunuh {rat}, {gnoll}, atau {crab} di lantai itu memunculkan {fetidRat}, yang menjatuhkan tengkorak ini.',
  },
  Pickaxe: {
    '1': '{blacksmith} meminjamkannya untuk misinya dan mengambilnya kembali. Alat ini menambang emas gelap dari urat di tembok gua. Menambang perlu {mineTurns} giliran (termasuk mengambil emasnya) dan menambah rasa lapar sebesar {mineHunger}.',
    '2': 'Jika dipakai sebagai senjata, kerusakannya {damage} dan syaratnya {strength} poin Kekuatan. Versi lain misi ini memintamu membunuh {bat} dengan beliung ini agar berlumuran darah.',
  },
  DarkGold: {
    '1': 'Saat {blacksmith} meminta emas gelap, bawa {wanted} bijih dan {pickaxe}. Semua bijih diambil, termasuk kelebihannya. Sebagai balasan, {blacksmith} menempa ulang satu kali: kamu memilih dua barang sejenis, yang levelnya lebih tinggi ditingkatkan dan yang satunya lenyap. Keduanya harus teridentifikasi, tidak terkutuk, dan tidak boleh ada yang mutunya menurun.',
  },
  DwarfToken: {
    '1': 'Setelah kamu menerima misi {imp}, token ini dijatuhkan oleh {golem} atau {monk}, sesuai yang ia sebutkan. Bawa {golems} token untuk misi {golem} atau {monks} token untuk misi {monk}.',
    '2': 'Hadiahnya cincin +{rewardLow} atau +{rewardHigh} yang terkutuk. Hanya satu token yang diambil. Sisanya tetap padamu.',
  },
  Amulet: {
    '1': 'Jimat ini ada di {lastFloor}. Setelah mengambilnya, kamu bisa mengakhiri permainan lewat jimat ini, atau naik kembali dan keluar lewat tangga di lantai pertama.',
  },
  Ankh: {
    '1': 'Saat kamu hampir mati, {vial} yang penuh diminum lebih dulu. Jika tidak ada, kamu ditanya apakah mau memakai {ankh}. Kamu hidup kembali dengan HP penuh dan rasa lapar kembali nol, tetap membawa barang yang kamu pakai serta barang misi dan barang khusus lainnya (tetapi {rotberry} tidak). Semua yang lain hilang: seluruh emas, kemajuanmu menuju level berikutnya, dan tas beserta isinya, jadi kunci di {keyring} juga hilang. Kutukan pada barang yang dipakai dihapus.',
    '2': 'Di lantai biasa, kamu kembali di pintu masuknya dan monsternya diatur ulang. Kunci yang hilang bersama {keyring} tidak muncul lagi, jadi pintu dan peti di lantai ini yang memerlukannya tetap tertutup. Di lantai bos, seluruh lantai dibuat ulang dan kamu mulai di pintu masuknya.',
  },
  ArmorKit: {
    '1': 'Dijatuhkan oleh {king}. Memasangnya perlu {useTurns} giliran. Zirah kelas yang baru mempertahankan syarat Kekuatan, daya serap, dan glyph zirah lama, dan bisa memakai kemampuan kelasmu.',
    '2': 'Daya serap zirah disalin apa adanya pada saat itu. Jika perangkatnya dipakai pada zirah yang rusak, daya serap zirah kelas berkurang secara permanen. Perbaiki dulu zirahnya.',
  },
  Bomb: {
    '1': 'Meledak di tempat jatuhnya, melukai apa pun di petak itu dan petak di sekitarnya, termasuk kamu, dan menghancurkan benda yang mudah terbakar. Yang terluka tetapi tidak mati terkena efek {paralysis} selama {paralysisTurns} giliran. Zirah mengurangi kerusakannya, dan jika seluruhnya diserap, efek {paralysis} juga terhindar. {shopkeeper} yang terkena akan pergi dan barang dagangannya lenyap.',
    '2': 'Ditemukan sebanyak {quantity} sekaligus.',
    '3': 'Bom ada di {armory}, dan juga muncul di antara barang acak di lantai biasa (di tanah atau di peti). Kerusakan di bawah ini untuk makhluk tanpa zirah.',
  },
  Dewdrop: {
    '1': 'Diambil dengan berjalan di atasnya dan langsung terpakai: HP-mu pulih. Jika HP-mu penuh dan kamu membawa {vial} yang belum penuh, tetesan itu masuk ke botol.',
  },
  DewVial: {
    '1': 'Tepat satu muncul per permainan, tergeletak di tanah di salah satu lantai dari {firstFloor} sampai {vialFloor}. Botol ini menampung {size} tetes. Meminumnya perlu {useTurns} giliran dan mengosongkannya. Makin banyak tetesnya, makin besar pemulihan dari tiap tetes. Jika penuh, isinya diminum otomatis saat kamu hampir mati.',
    '2': 'Jumlah HP yang pulih dibulatkan ke atas.',
  },
  Gold: {
    '1': 'Langsung ditambahkan ke emasmu saat diambil. Dibelanjakan di toko.',
  },
  Honeypot: {
    '1': 'Lempar atau pecahkan untuk melepaskan {bee} yang melawan monster untukmu. Ia kehilangan satu HP setiap kali bertindak, jadi tidak bertahan lama.',
    '2': '{garden} berisi satu pot dengan peluang {inGarden}. Pot ini juga muncul di antara barang acak di lantai biasa (di tanah atau di peti).',
  },
  LloydsBeacon: {
    '1': 'Pertama, pasang suar untuk menandai tempatmu berdiri, perlu {useTurns} giliran. Nanti kamu bisa kembali ke titik itu, bahkan dari lantai lain. Setelah kembali, tandanya terhapus dan suar bisa dipasang lagi.',
    '2': 'Tidak bisa dipakai di lantai bos, atau jika ada makhluk di petak sebelahmu.',
  },
  TomeOfMastery: {
    '1': 'Membacanya memberi pahlawanmu subkelas dan perlu {turns} giliran. Kamu tidak bisa membaca saat buta. Buku kedua membuatmu bisa beralih ke subkelas yang lain.',
    '2': 'Pahlawan yang sudah mendapat lencana penguasaan untuk kelasnya memulai dengan satu buku. {tengu} juga menjatuhkan satu, kecuali jika kamu punya lencana itu dan belum memilih subkelas.',
    '3': 'Memilih {berserker} saat HP-mu {furyBelow} atau kurang membuatmu langsung mendapat efek Kemarahan.',
  },
  Torch: {
    '1': 'Menyalakannya perlu {useTurns} giliran dan memberi efek {light} selama {lightTurns} giliran: kamu bisa melihat setidaknya {viewDistance} petak. Ini penting di Aula Iblis, tempat pandanganmu makin pendek saat kamu makin dalam. Satu obor tergeletak di tiap lantainya, kecuali lantai toko dan lantai bos.',
  },
  Weightstone: {
    '1': 'Pakai pada senjata jarak dekat atau bumerang, perlu {useTurns} giliran, lalu pilih: akurasi bertambah {accuracy}, atau waktu tiap serangan berkurang {delay}. Ini juga memulihkan daya tahan senjata, dan pilihan baru menggantikan yang lama.',
  },
  grassDew:
    'Tanpa {ring}, menginjak {grass} menjatuhkan tetesan embun dengan peluang {chance}. Cincin yang ditingkatkan menaikkan peluang ini. Dengan cincin yang mutunya menurun, tidak ada yang jatuh. Dalam Tantangan “{noHerbalism}” juga tidak ada yang jatuh.',
} satisfies WikiTranslation<typeof en>;
