import type { WikiTranslation } from '../../core/translations';
import type { en } from './en';

export default {
  compare: 'Empat kelas',
  classColumn: 'Kelas',
  health: 'HP',
  strength: 'Kekuatan',
  weapon: 'Senjata',
  carried: 'Juga dibawa',
  quickslot: 'Slot cepat',
  known: 'Dikenal sejak awal',
  unlock: 'Cara membuka',
  none: 'tidak ada',
  always: 'sejak awal',
  unlockShort: 'setelah mengalahkan {boss}',
  quantity: '{item} × {n}',
  common:
    'Setiap kelas juga memulai dengan {armor} (sedang dipakai), satu {food}, dan {keyring}. Semua perlengkapan awal sudah teridentifikasi.',
  unlockHuntress:
    '{huntress} terkunci sampai {boss} (lantai {depth}) pernah dikalahkan satu kali, dalam permainan apa pun dengan kelas apa pun.',
  traits: 'Sifat kelas',
  quoted: '“{text}”',
  warrior1: 'Kekuatannya {str} poin, sedangkan kelas lain mulai dengan {base}.',
  warrior2: '{sword} bisa ditempa ulang: lihat {upgrading}.',
  warrior3:
    'Saat melempar, akurasi dihitung seolah-olah senjata itu membutuhkan {points} poin Kekuatan lebih banyak. Kerusakan dan waktu melempar tidak terpengaruh.',
  warrior4: 'Makan apa pun juga memulihkan hingga {heal} HP.',
  warrior5: '{potion} sudah teridentifikasi sejak awal.',
  mage1: '{wand} bisa dilucuti sihirnya: lihat {upgrading}.',
  mage2:
    'Pada penyihir, hanya tongkat yang sudah ditingkatkan yang terisi ulang lebih cepat: waktu untuk satu muatan adalah {base} giliran dibagi akar kuadrat dari level tongkat ditambah satu. Tongkat yang belum ditingkatkan terisi ulang persis secepat pada kelas lain, termasuk tongkat awal, walaupun teks game tidak menyebutkannya. Tongkat yang rusak dihitung belum ditingkatkan.',
  chargeLevel: 'Level tongkat',
  chargeMage: 'Penyihir: giliran per muatan',
  chargeOther: 'Kelas lain',
  mage3:
    'Makan apa pun mengembalikan {charge} muatan ke setiap tongkat yang kamu bawa, baik yang dipakai maupun yang ada di tas.',
  mage4:
    'Hanya penyihir yang bisa memakai tongkat sebagai senjata. Tidak ada syarat Kekuatan. Untuk kerusakan jarak dekatnya, lihat {wands}.',
  mage5: '{scroll} sudah teridentifikasi sejak awal.',
  rogue1: 'Cincin awalnya adalah {ring} +{level}, sudah dipakai.',
  rogue2: 'Memakai cincin yang belum dikenal mengungkap jenisnya, tetapi tidak levelnya.',
  rogue3:
    'Setiap poin Kekuatan di atas syarat zirah yang dipakai menambah {bonus} penghindaran. Ini berlaku untuk zirah apa pun. Zirah yang lebih ringan hanya menyisakan lebih banyak kelebihan Kekuatan. Teks game hanya menyebut zirah ringan.',
  rogue4:
    'Peluang menyadari petak tersembunyi saat berjalan lebih tinggi: {low} di level {first} dan {high} mulai level {last}, sedangkan kelas lain {otherLow} dan {otherHigh}. Setelah memuat game tersimpan, peluangnya dihitung seolah-olah di level {first}. Lihat {noticing}.',
  rogue5:
    'Rasa lapar bertambah sekali setiap {rogue} giliran, bukan setiap {other}. Lihat {hunger}.',
  rogue6: '{scroll} sudah teridentifikasi sejak awal.',
  huntress1: 'HP awalnya {health}, bukan {base}.',
  huntress2:
    '{boomerang} kembali setelah dilempar dan, tidak seperti senjata lempar lain, bisa ditingkatkan.',
  huntress3:
    'Kelebihan Kekuatan menambah kerusakan senjata lempar, bukan senjata jarak dekat, kebalikan dari kelas lain. Saat melempar, akurasi dan kecepatan juga dihitung seolah-olah senjata itu membutuhkan {points} poin Kekuatan lebih sedikit.',
  huntress4:
    'Tetesan embun memulihkan {extra} HP lebih banyak: {near} di lantai {first} sampai {every} dan {far} mulai lantai {from}, sedangkan kelas lain mendapat {otherNear} dan {otherFar}.',
  huntress5:
    'Monster yang jaraknya tepat {distance} petak tetap terlihat walaupun terhalang tembok.',
  throwEquip:
    '{rogue} dan {huntress} juga bisa memakai senjata lempar di slot senjata. Kelas lain tidak bisa.',
  armorTitle: 'Kemampuan zirah kelas',
  armorFrom: 'Kemampuan ini ada pada {armor}.',
  subclassTitle: 'Subkelas dan Buku tentang Penguasaan',
  tomeWhere:
    'Subkelas didapat dengan membaca {tome}. Setiap kelas punya dua pilihan. {tengu}, bos lantai {depth}, menjatuhkan buku itu, dengan pengecualian di bawah.',
  tomeBadge: 'Mengambil buku itu untuk pertama kali memberi lencana penguasaan kelas tersebut.',
  choices: 'Subkelas: {first}, {second}.',
  gladiator:
    'Hanya pukulan dengan senjata jarak dekat yang dihitung (bukan tangan kosong, tongkat, atau senjata lempar). Mulai pukulan ke-{from} dalam satu rangkaian, setiap pukulan mendapat tambahan sebagian dari kerusakannya setelah dikurangi zirah: {bonus} pada awalnya, lalu bertambah {step} untuk tiap pukulan berikutnya. Rangkaian putus jika pukulan berikutnya terlambat. Lihat {combo}.',
  berserkerFury:
    'Setelah kehilangan HP, jika yang tersisa {share} dari HP maksimummu atau kurang, kamu mendapat efek {fury}: kerusakan × {factor}, baik dengan senjata jarak dekat, tangan kosong, maupun senjata lempar, sampai HP-mu di atas {share} lagi. Kamu juga mendapatnya jika memilih subkelas ini saat HP-mu {share} atau kurang, atau jika HP yang dibayar untuk lompatan heroik membuat HP-mu tinggal sebanyak itu.',
  berserkerSpeed:
    'Jika ada setidaknya {from} makhluk di petak sekitarmu, termasuk kawan (teks game hanya menyebut musuh), serangan jarak dekat lebih cepat: waktunya {two} lebih singkat dengan {from} makhluk, {each} lebih singkat lagi untuk tiap tambahan satu, dan {eight} lebih singkat jika kedelapan petak terisi. Melempar tidak terpengaruh. Lihat {speed}.',
  warlock:
    'Terpicu setiap kali kamu mendapat pengalaman, termasuk dari {experience}. Teks game menyebut setelah membunuh musuh, tetapi membunuh tanpa mendapat pengalaman tidak berpengaruh apa pun. Efek ini memulihkan {min} HP di lantai {first} sampai {every}, bertambah {step} setiap {every} lantai setelahnya, menjadi {max} mulai lantai {from}, dan mengurangi rasa lapar sebanyak {hunger} giliran.',
  battlemage:
    'Membutuhkan tongkat di slot senjata. Pukulan yang menimbulkan kerusakan lebih dulu mengembalikan {charge} muatan ke tongkat itu, lalu menambahkan jumlah muatannya saat ini ke kerusakan: dari {empty} dengan tongkat kosong hingga muatan maksimum tongkat ({cap} untuk tongkat awal, paling banyak {most} setelah ditingkatkan). Tongkat yang penuh tidak mendapat muatan dan, jika sudah ditingkatkan, kehilangan satu poin daya tahan.',
  battlemageMark: 'Lemparan yang kena juga menandai sasaran, seperti yang dilakukan {sniper}.',
  assassin:
    'Serangan jarak dekat (termasuk tangan kosong) dan senjata lempar memberi kerusakan tambahan pada monster yang belum menyadarimu, dan pukulan yang lebih keras bisa menambah lebih banyak: misalnya, pukulan yang seharusnya menimbulkan {damage} mendapat tambahan {min} sampai {max}. Tembakan tongkat tidak mendapat bonus, dan {exempt} tidak menerima kerusakan tambahan ini. Lihat {surprise}.',
  freerunnerSpeed:
    'Selama kamu tidak kelaparan dan Kekuatanmu memenuhi syarat zirahmu, kecepatan gerakmu {speed} kali kecepatan normal.',
  freerunnerEvasion:
    'Dengan syarat yang sama, penghindaran × {evasion} selama kamu sedang berjalan menuju suatu tempat, termasuk mendekat untuk menyerang atau mengambil sesuatu. Terkena pukulan menghentikan langkahmu, dan bonus hilang sampai kamu berjalan lagi. Berdiri diam atau menyerang dari tempatmu tidak mendapat bonus.',
  sniper:
    'Senjata lempar mengabaikan zirah sasaran. Lemparan yang kena menandai sasaran selama {mark} kali waktu serangan biasa senjata itu. Jika lemparan berikutnya diarahkan ke sasaran bertanda, waktunya {half} dari waktu biasanya. Lemparan berikutnya ke makhluk mana pun menghabiskan tanda lama. Serangan jarak dekat, termasuk bilah spektral, tidak mendapat apa pun.',
  wardenBark:
    'Melangkah ke rumput tinggi atau ke atas tanaman memberi efek {barkskin} sebesar sepertiga HP maksimummu (dibulatkan ke bawah). Nilainya ditambahkan ke nilai zirah dan turun satu tiap giliran.',
  wardenLoot:
    'Setiap kali tanaman terpicu, oleh siapa pun atau apa pun, tanaman itu mungkin meninggalkan benih ({seed}) dan tetesan embun ({dew}). Rumput tinggi tidak memberi tambahan apa pun.',
  allTitle: 'Berlaku untuk semua pahlawan',
  growth:
    'Setiap level menaikkan HP maksimum, akurasi, dan penghindaran, bukan Kekuatan. Untuk besarnya dan pengalaman yang dibutuhkan tiap level, lihat {levels}.',
  cap: 'Tidak ada level tertinggi. Setelah kamu di atas level {limit}, tidak ada monster yang memberi pengalaman lagi. {experience} masih menaikkan levelmu.',
  searching:
    'Mencari memeriksa petak sejauh {distance} dan selalu menemukan yang tersembunyi di situ. Butuh {turns} giliran jika tidak ada yang ditemukan. Jika ada yang ditemukan, mungkin butuh {long} giliran: peluangnya {low} di level {first} dan {high} mulai level {last} ({rogueLow} dan {rogueHigh} untuk {rogue}). {ring} mengubah jaraknya. Untuk menyadari sesuatu saat berjalan, lihat {noticing}.',
  regeneration:
    'Kamu memulihkan {health} HP setiap {turns} giliran kecuali jika kelaparan. Lihat {regen}.',
  strengthLinks: 'Kekuatan dinaikkan oleh {potion}. Lihat juga {short} dan {damage}.',
  lowStrength: 'Kekuatan yang kurang',
  spareStrength: 'kerusakanmu',
  comboLink: 'tabel kombo',
  armorShared: 'Berlaku untuk semua kemampuan zirah kelas',
  armorKit: 'Zirah kelas dibuat dengan {kit} yang dijatuhkan {king} di lantai {depth}.',
  upgradingSection: '“Meningkatkan barang”',
  noticingSection: '“Menyadari hal tersembunyi”',
  levelsSection: '“Pengalaman dan level pahlawan”',
  wandsLink: 'halaman tongkat',
} satisfies WikiTranslation<typeof en>;
