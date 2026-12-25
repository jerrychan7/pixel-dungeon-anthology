import type { WikiTranslation } from '../../core/translations';
import type { en } from './en';

export default {
  allRings: 'Semua cincin',
  looks: 'Wujud sebelum diidentifikasi (diacak setiap permainan)',
  charges: 'Muatan',
  recharge: 'Giliran per muatan',
  mageRecharge: 'Giliran per muatan (penyihir)',
  uses: 'Jumlah pakai sampai rusak',
  wornTurns: 'Giliran dipakai sampai rusak',
  never: 'Tidak pernah',
  melee: 'Kerusakan jarak dekat',
  notSold: 'Toko tidak menjual tongkat atau cincin.',
  share: 'Proporsi di antara tongkat acak',
  onTarget: 'Kerusakan',
  jump: 'Kerusakan setelah lompatan',
  water: 'Kerusakan di air',
  range: 'Jangkauan (petak)',
  oneTarget: 'Satu sasaran',
  twoTargets: 'Dua sasaran',
  threeTargets: 'Tiga sasaran',
  burning: 'Terbakar (giliran)',
  radius: 'Radius (petak)',
  centerDamage: 'Kerusakan di pusat',
  edgeDamage: 'Kerusakan di tepi',
  paralysisChance: 'Peluang lumpuh di pusat',
  poisonTotal: 'Total kerusakan',
  effectTurns: 'Giliran',
  actionTime: 'Lama tindakan satu giliran di awal',
  sheep: 'Domba',
  sheepTurns: 'Domba bertahan (giliran)',
  blinkDistance: 'Jarak (petak)',
  reachDistance: 'Jangkauan (petak)',
  accuracy: 'Akurasi',
  evasion: 'Penghindaran',
  actionCost: 'Waktu setiap tindakan',
  regenTurns: 'Giliran per satu HP',
  hungerRate: 'Kecepatan lapar',
  wake: 'Musuh tidur terbangun (per giliran)',
  spot: 'Musuh berkeliaran melihatmu (per giliran)',
  noRingOf: '{label}, tanpa cincin: {value}',
  noRing: 'Tanpa cincin: {value}',
  powerBonus: 'Perubahan level tongkat',
  resist: 'Peluang menahan',
  debuffTime: 'Lama efek negatif',
  seed: 'Benih',
  dew: 'Tetesan embun',
  recharging:
    'Tongkat di tas punggung juga terisi ulang. Pada penyihir, makin tinggi level tongkat, makin cepat pengisian ulangnya.',
  generatedWand: 'Tongkat yang muncul acak bisa +{a} ({zero}), +{b} ({one}), atau +{c} ({two}).',
  meleeRule: 'Hanya penyihir yang bisa memakai tongkat sebagai senjata jarak dekat.',
  mergeExample: 'Misalnya +{a} dan +{b} menjadi +{result}.',
  slowness:
    'Makin banyak giliran tersisa, makin lambat sasarannya. Kecepatannya pulih seiring efeknya memudar, jadi “kecepatan setengah” dalam deskripsi di game tidak akurat. Menembaknya lagi menambah sisa waktu.',
  amok: 'Menembak lagi menambah sisa waktu.',
  flock:
    'Domba tidak bisa dibunuh, menghalangi pandangan, dan memicu jebakan di bawahnya. Jumlahnya mungkin lebih sedikit di tempat sempit.',
  ringBreak:
    'Cincin +{from} atau lebih tinggi menjadi aus selama dipakai. Cincin yang rusak berfungsi sebagai +{broken}.',
  stackAdd: 'Level dua cincin ini dijumlahkan. Dua cincin +{one} menghasilkan {value}.',
  stackSatiety: 'Level dua cincin ini dijumlahkan. Dua cincin +{one} menghasilkan {value}.',
  stackMending: 'Level dua cincin ini dijumlahkan. Dua cincin +{one} menghasilkan {value}.',
  haste:
    'Cincin ini tidak membuat tongkat terisi ulang atau rasa lapar bertambah lebih cepat per giliran.',
  shadows:
    'Tabel ini untuk musuh berjarak {distance} petak yang bisa melihatmu dan tidak terbang. Musuh yang lebih dekat lebih mudah menyadarimu.',
  elementsSources: 'Sumber yang bisa ditahan:',
  fromAvalanche: 'di pusat; makin jauh makin rendah',
  missileCharges: 'Muatan ({wand})',
  missileAt: 'Kerusakan {wand} +{base}',
  battlemage: 'Bonus {name}',
  disenchant:
    'Melucuti sihir (hanya jika sudah ditingkatkan): {wand} hancur dan level satu tongkat lain naik satu. Butuh {turns}.',
  lightning:
    'Petir melompat ke satu makhluk acak di petak sebelah sasaran yang terkena, dan terus melompat selama masih ada yang belum terkena dan kerusakannya masih tersisa. Kerusakannya makin kecil di setiap lompatan. Kamu pun bisa terkena. Makhluk yang berdiri di air menerima kerusakan dua kali lipat, kecuali jika terbang. {ring} bisa menahannya.',
  disintegration:
    'Sinarnya menembus semua makhluk di jalurnya dalam jangkauan, dan setiap makhluk tambahan membuatnya lebih kuat terhadap mereka semua. Sinar ini menghancurkan pintu dan papan petunjuk serta meratakan rumput tinggi. {ring} tidak mengubah jangkauannya.',
  firebolt:
    'Tongkat ini juga membakar petak tempat tembakannya mendarat dan petak mudah terbakar di sepanjang jalur. Efek {burning} berlangsung paling lama {turns}; efek itu bisa padam lebih awal, dan air memadamkannya.',
  power:
    'Cincin ini mengubah kerusakan, lama efek, dan jangkauan tongkat (bukan muatan atau pengisian ulang, bukan kerusakan jarak dekat, dan bukan jangkauan {wand}). Efek tongkat tidak pernah turun di bawah +{base}.',
  detection:
    'Saat cincin dipakai, pencarian dilakukan satu kali. Dari dua cincin, untuk level positif hanya yang lebih tinggi yang dihitung, sedangkan level negatif dijumlahkan.',
  haggler:
    'Harga beli di toko dikalikan {factor}; harga jual tidak berubah. Cincin ini tidak bisa ditingkatkan dan tidak pernah rusak.',
  elements:
    'Menahan bukan berarti kebal: saat berhasil, pukulan {amount} poin hanya menimbulkan {damage} poin kerusakan. Kolom lama efek hanya berlaku untuk sumber yang memperhitungkan cincin ini, di antaranya {list}. Lama yang tetap, seperti kelumpuhan dari {avalanche}, tidak berubah.',
  allWands: 'Semua tongkat',
  selfCondition: 'saat efeknya mengenai dirimu sendiri',
  searchRadius: 'Radius pencarian dalam petak (saat mencari dan berjalan)',
  noticeChance: 'Peluang per petak tersembunyi saat berjalan, dibandingkan tanpa cincin',
  herbalism:
    'Peluang setiap kali rumput tinggi diinjak. Cincin dengan level negatif menghentikan kedua jatuhan itu, terkutuk atau tidak; cincin terkutuk dengan level positif tetap menaikkan peluangnya. Sebagian Tantangan menghentikan jatuhan itu sama sekali.',
  grassWall: 'Petak rumput tinggi: mengenai tembok panjang',
  grassTarget: 'Petak rumput tinggi: mengenai makhluk di tempat terbuka',
  selfZap:
    'Jika kamu membidik tembok atau hal lain di sebelahmu yang tidak bisa kamu masuki (bukan pintu tertutup), tembakannya berhenti di dirimu sendiri. Akibatnya dijelaskan di tiap tongkat.',
  selfHit: 'Membidik tembok di sebelah: tembakan mengenaimu.',
  selfLightning: 'Membidik tembok di sebelah: petir mengenaimu dan bisa melompat lagi dari dirimu.',
  selfAvalanche: 'Membidik tembok di sebelah: batu jatuh di sekitarmu dan mengenaimu.',
  selfRegrowth:
    'Membidik tembok di sebelah: jika kamu berdiri di lantai atau rumput, rumput tinggi tumbuh di bawahmu dan membuatmu berakar.',
  selfTeleport: 'Membidik tembok di sebelah: kamu dipindahkan ke tempat acak.',
  selfAmok: 'Membidik tembok di sebelah: kamu terkena efek {vertigo} (bukan Amuk) selama {turns}.',
  selfFlock: 'Membidik tembok di sebelah: domba muncul di sekelilingmu.',
  selfBlink: 'Membidik tembok di sebelah: kamu tetap di tempat.',
  selfNothing: 'Membidik tembok di sebelah: tidak terjadi apa-apa, tetapi satu muatan terpakai.',
  teleport: 'Peningkatan tidak mengubah efek teleportasinya.',
  wandBreak:
    'Hanya tongkat yang sudah ditingkatkan yang bisa aus. Tongkat yang rusak tetap punya batas muatan yang sama, tetapi efek, kerusakan jarak dekat, dan kecepatan pengisian ulang penyihir kembali ke +{base}; jangkauan {wand} tidak berubah.',
  zapTime:
    'Menembakkan tongkat makan waktu {turns}, juga saat muatannya habis (lalu tidak terjadi apa-apa). Tembakan terus melaju melewati petak kosong sampai mengenai tembok atau sesuatu yang menghalangi pandangan, seperti pintu tertutup atau rumput tinggi. Makhluk di jalur menghentikan tembakan, kecuali tembakan {through}.',
  merge:
    'Menggabungkan: dari dua tongkat sejenis, tongkat tempat kamu memilih menggabungkan habis terpakai, dan tongkat yang kamu pilih sesudahnya mendapat level yang lebih tinggi dari keduanya ditambah satu. Sisa muatan tongkat yang terpakai hilang. Butuh {turns}.',
  battlemageRule:
    'Saat {name} memukul dengan tongkat, tongkat lebih dulu mendapat satu muatan (jika pukulannya menimbulkan kerusakan dan tongkat belum penuh), lalu kerusakan bertambah sebanyak muatan saat itu. Jadi tidak ada tambahan jika zirah menyerap seluruh pukulan dan tidak ada muatan. Saat tongkat penuh, kerusakan tambahan tetap berlaku dan tongkatnya sedikit aus. Kerusakan tambahan paling banyak sama dengan batas muatan, jadi lebih tinggi untuk {wand}.',
  regrowth:
    'Lantai kosong di sepanjang jalur berubah menjadi rumput. Rumput tinggi menyebar dari tempat tembakan berakhir jika petak itu lantai atau rumput, dan siapa pun yang berdiri di dalamnya terkena efek {roots}. Banyaknya rumput yang tumbuh bergantung pada tembok di sekitarnya.',
  avalanche:
    'Batu jatuh di tempat tembakan berakhir dan melukai makhluk di area itu, termasuk kamu. Yang selamat mungkin lumpuh selama {turns}; kerusakan berikutnya bisa mengakhirinya lebih awal. Kerusakan dan peluang lumpuh makin kecil jika makin jauh dari pusat. Semua jebakan di area itu terpicu dan rumput tinggi terinjak rata.',
  blink:
    'Kamu berpindah sejauh tembakan, paling jauh sesuai jarak di bawah. Jika ada makhluk di jalur, kamu berhenti di sebelahnya. Saat mendarat, kamu bisa memicu jebakan atau jatuh ke jurang.',
  reach:
    'Di petak sepanjang jalur, jebakan terpicu, rumput tinggi terinjak rata, dan pintu terbuka menutup. Makhluk pertama yang ditemui bertukar tempat denganmu. Tumpukan barang pertama menghentikan tembakan: barang lepas berpindah kepadamu; peti, kuburan, dan kerangka mayat dibuka dari jauh; barang dagangan, peti terkunci, dan peti kristal tidak terpengaruh.',
  satiety:
    'Pada +{stop} rasa lapar berhenti bertambah; jika jumlah level melebihinya, rasa lapar justru berkurang. Setelah kamu kelaparan, cincin ini tidak berpengaruh.',
  gasElectric: 'gas beracun, jebakan petir',
  ringShare:
    '{haggler} dan {thorns} tidak pernah muncul secara acak. Masing-masing dari {count} cincin lainnya punya proporsi {share} di antara cincin acak.',
  ringLevels:
    'Cincin yang ditemukan secara acak berlevel {goodLevels} ({good}), atau terkutuk dengan level {badLevels} ({bad}). {haggler} dan {thorns} selalu +{fixed}. Hadiah misi dari {imp} levelnya lebih tinggi tetapi terkutuk. Cincin terkutuk tidak bisa dilepas sebelum kutukannya dihapus, misalnya dengan {scroll}. Memakai cincin butuh {turns}.',
  wandmakerWand: 'Tongkat pemberian {wandmaker} satu level lebih tinggi daripada tongkat acak.',
  cursedPrice:
    'Harga untuk level negatif berlaku bagi cincin terkutuk; setelah kutukannya dihapus, harga jualnya {list}.',
  accuracyNote: 'Angka ini mengalikan nilai akurasimu, bukan peluang kena: lihat {page}.',
  evasionNote: 'Angka ini mengalikan nilai penghindaranmu, bukan peluang menghindar: lihat {page}.',
  thorns:
    'Hanya serangan biasa yang dipantulkan: sebagian acak dari kerusakan yang tersisa setelah diserap zirahmu, yaitu {damage} untuk pukulan {amount} poin. Petir jarak jauh {shaman}, sambaran kegelapan {warlock}, tatapan {eye}, dan serangan jarak jauh {fist} tidak dipantulkan. Cincin ini tidak bisa ditingkatkan dan tidak pernah rusak.',
  shopkeeper:
    '{shopkeeper} langsung pergi begitu terkena kerusakan atau efek status, jadi hati-hati dengan tongkat yang mengenai beberapa makhluk.',
  effectNote: '{ring} mengubah kekuatan efek tongkat, kecuali teleportasi.',
  poison: 'Racun menimbulkan kerusakan setiap giliran, makin kecil saat mendekati akhir.',
  higher: 'Pada +{level}:',
  tableTop: 'Tabel hanya sampai +{shown}; level di atasnya tetap mengikuti aturan yang sama.',
  onlyFirst:
    'Dua {power}, {elements}, atau {herbalism} tidak menumpuk: hanya satu yang bekerja, biasanya yang lebih dulu dipakai. Jika yang itu ditingkatkan atau rusak, yang lain menggantikannya.',
  teleportFails: 'Teleportasi tidak berfungsi di {floors} atau di lantai terakhir.',
  startsWith: '{hero} memulai permainan dengan satu cincin ini.',
  startsOnly: '{hero} memulai permainan dengan tongkat ini; tongkat ini tidak pernah muncul acak.',
  foundRange: 'sekitar {min}–{max}%, kira-kira {vault}% darinya di {room}',
  foundSame: 'sekitar {max}%, kira-kira {vault}% darinya di {room}',
  meatOnly: 'hanya dari {meat}',
} satisfies WikiTranslation<typeof en>;
