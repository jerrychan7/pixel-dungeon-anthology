import type { WikiTranslation } from '../../core/translations';
import type { en } from './en';

export default {
  about: {
    Amok: 'Monster menyerang monster lain yang dilihatnya; jika tidak ada yang terlihat, ia tetap menyerangmu.',
    Barkskin: 'Zirah tambahan yang lama-lama hilang.',
    Bleeding: 'HP-mu berkurang setiap giliran, makin lama makin sedikit.',
    Blindness: 'Kamu hanya melihat petak di sebelahmu dan tidak bisa membaca gulungan.',
    Burning: 'Kamu menerima kerusakan api.',
    Charm:
      'Kamu tidak bisa memukul jarak dekat yang memesonamu; senjata lempar dan tongkat tetap berfungsi seperti biasa.',
    Combo: 'Pukulan gladiator yang beruntun dengan cepat menimbulkan kerusakan tambahan.',
    Cripple: 'Gerakan melambat.',
    Disguise: 'Kamu terlihat seperti kelas lain. Hanya penampilan yang berubah.',
    Frost: 'Membeku: kamu tidak bisa bertindak.',
    Hunger: 'Kamu perlu makan.',
    Invisibility: 'Monster tidak bisa melihatmu.',
    Levitation: 'Kamu melayang di atas jebakan, jurang, dan air.',
    Light: 'Kamu bisa melihat lebih jauh di tempat gelap.',
    MindVision: 'Kamu merasakan semua monster di lantai ini.',
    Ooze: 'Cairan kaustik menggerogotimu sampai kamu membasuhnya.',
    Paralysis: 'Kamu tidak bisa bertindak.',
    Poison: 'HP-mu berkurang setiap giliran; makin lama sisa waktunya, makin sakit.',
    Rage: 'Monster menyerbu ke arah suara dan mau melewati petak yang biasanya dihindarinya, seperti jebakan.',
    Roots: 'Kamu tidak bisa bergerak, tetapi masih bisa menyerang.',
    Shadows:
      'Monster tidak bisa melihatmu, dan kamu hanya melihat petak yang bersebelahan denganmu.',
    Terror: 'Monster kabur dari yang menakutinya.',
    Vertigo: 'Setiap langkah menuju arah acak; jika arah itu terhalang, kamu tetap di tempat.',
    Slow: 'Semua tindakanmu makan waktu lebih lama.',
    Health: 'Tanaman obat menyembuhkanmu pelan-pelan selama kamu diam di tempat.',
    HerbalArmor: 'Akar di sekelilingmu menyerap kerusakan selama kamu diam di tempat.',
    Marked: 'Ditandai untuk api persembahan.',
    DeferedDamage: 'Kerusakan yang ditahan sebuah glyph, lalu dibayar sedikit demi sedikit.',
  },
  does: {
    barkskin:
      'Intensitasnya turun satu setiap giliran. Misalnya, pada intensitas {level}, kerusakan yang diserap bisa bertambah hingga {armor} dan efeknya berlangsung {turns} giliran.',
    barkskinFrom:
      'Penjaga yang melangkah ke rumput tinggi atau ke atas tanaman mendapat intensitas sepertiga HP maksimum (dibulatkan ke bawah); memakan {carpaccio} kadang memberi seperempat (dibulatkan ke bawah). Jika didapat lagi, intensitasnya hanya naik ke nilai baru bila nilai itu lebih tinggi; tidak menumpuk.',
    bleeding:
      'Setiap giliran intensitas turun ke nilai acak antara setengah dan sedikit di bawah intensitas saat ini, dan HP-mu berkurang sebanyak itu.',
    burning:
      'Api bisa menghanguskan gulungan di tas punggung atau memanggang daging misterius, serta membakar tanah yang mudah terbakar. Makin banyak HP-mu yang hilang, makin besar peluang api padam lebih awal; saat HP penuh, api tidak pernah padam lebih awal.',
    charm:
      'Monster yang terpesona biasanya tidak bisa menyerang yang memesonanya, tetapi sebagian tetap bisa. Daftarnya ada di {glyph}.',
    combo: 'Rangkaian terputus jika pukulan berikutnya terlambat. Tabelnya ada di halaman {page}.',
    cripple: 'Serangan tidak terpengaruh.',
    disguise:
      'Minum lagi dari {well} menambah {again} giliran dan mengganti samaran dengan yang lain, tidak pernah kelasmu sendiri.',
    fury: 'Hanya Berserker yang mendapatkannya, saat HP {health} atau kurang.',
    gases:
      'Gas beracun tidak menimbulkan kerusakan, dan kamu tidak terkena satu pun efek ini: {list}. Efek yang sudah ada tidak hilang.',
    hunger:
      'Rasa lapar diperiksa di awal, lalu setiap selang waktu di bawah ini. Saat kelaparan, HP berhenti pulih dan setiap pemeriksaan berpeluang {chance} menimbulkan {damage} poin kerusakan. Selang waktunya lebih panjang selama kamu terkena efek {shadows}.',
    paralysis:
      'Saat lumpuh atau membeku, penghindaranmu tinggal {evasion} dari biasanya; monster yang lumpuh sama sekali tidak bisa menghindar. Menerima kerusakan bisa mengakhiri kelumpuhan: makin besar kerusakannya dibanding HP-mu, makin besar peluangnya.',
    shadows:
      'Didapat dengan berdiri dalam cahaya {garden} saat tidak ada musuh terlihat, dan hilang {turns} giliran setelah kamu pergi. Selama tersembunyi, rasa lapar bertambah {slower} kali lebih lambat.',
    slowness:
      'Makin banyak giliran tersisa, makin lambat kamu; kecepatanmu kembali normal seiring efeknya habis.',
    sniper: 'Lemparan berikutnya ke musuh yang dibidik hanya makan {time} dari waktu biasanya.',
    terror:
      'Menerima kerusakan mengakhiri efek ini, kecuali jika sisanya masih {turns} giliran atau lebih.',
    weakness: 'Muatan semua tongkat dikosongkan saat efek ini mulai.',
    marked:
      'Mati saat masih ditandai dihitung sebagai persembahan untuk api persembahan di lantai itu. Monster hanya dihitung jika masih bisa memberimu pengalaman. Pahlawan yang ditandai menularkan tanda itu kepada apa pun yang ia kenai dengan serangan jarak dekat atau senjata lempar, tetapi tidak dengan menembakkan tongkat.',
    herbalArmor:
      'Zirah dari tanaman ini bisa menyerap kerusakan sebesar {share} dari HP maksimummu. Tidak berpengaruh bagi monster.',
    deferred:
      'Berlangsung sampai semua kerusakan yang ditunda sudah dibayar. Kerusakan tunda yang baru ditambahkan.',
    amok: 'Seperti monster yang terkena efek {rage}, ia mau berjalan melewati petak yang biasanya dihindarinya, misalnya jebakan.',
    blindness: 'Monster yang buta juga hanya melihat petak di sebelahnya.',
    frost: 'Daging misterius di tas punggungmu bisa berubah menjadi carpaccio beku.',
    levitation:
      'Saat berakhir, kamu mendarat dan memicu apa yang ada di bawahmu: jebakan akan terpicu, dan di atas jurang kamu jatuh.',
  },
  value: {
    upTo: 'paling lama {turns}',
    ofNormal: '{speed} dari biasanya',
    atLeast: 'setidaknya {distance} petak',
    ofMaximum: '{share} dari HP maksimum',
  },
  ends: {
    reload: 'Hilang saat game tersimpan dimuat.',
    burningWater: 'Melangkah ke air, kecuali jika kamu melayang.',
    burningFrost: 'Dibekukan.',
    anyDamage: 'Menerima kerusakan apa pun.',
    fury: 'HP naik melewati batas.',
    invisibility:
      'Saat ada musuh terlihat: serangan jarak dekat, memakai tongkat, membaca gulungan, atau lompatan zirah pejuang. Melempar tidak mengakhirinya.',
    ooze: 'Melangkah ke air.',
    roots: 'Melayang. Yang sudah melayang tidak bisa terkena efek ini.',
    shadows: 'Ada musuh yang mulai terlihat.',
    sniper: 'Melempar senjata ke musuh mana pun menghabiskannya.',
    herbalHealing: 'Bergerak, atau HP sudah penuh.',
    herbalArmor: 'Bergerak, atau daya serapnya habis.',
  },
  ring: 'Cincin ini memperpendek beberapa efek negatif (sumber bertanda ◆) dan mungkin mengurangi kerusakan dari api, racun, gas beracun, petir, dan sihir beberapa monster menjadi angka acak yang lebih kecil.',
  ringCursed: 'Cincin dengan level negatif tidak memperpendek apa pun.',
  stack: {
    adds: 'waktunya dijumlahkan',
    replaces: 'mengganti nilai lama',
    larger: 'nilai yang lebih besar dipakai',
  },
  from: {
    always: 'Pahlawan selalu memilikinya',
    berserker: 'HP Berserker turun ke {percent}% atau kurang',
    gladiator: 'Pukulan jarak dekat Gladiator',
    sniper: 'Lemparan yang kena dari Penembak jitu atau Penyihir tarung',
    markedHero: 'Terkena pukulan pahlawan yang ditandai',
    warlock: 'Dukun mendapat pengalaman',
  },
  condition: {
    heroOnly: 'hanya pahlawan',
    sniperTime: 'berlangsung {factor} kali waktu serangan biasa senjata itu',
  },
  strength: 'intensitas',
  damageOf: '{damage} poin kerusakan saat sisa {health} HP',
  hero: {
    rogue: 'Pengembara',
    others: 'Kelas lain',
  },
  head: {
    ringDuration: 'Lama efek',
    ringResist: 'Peluang menahan kerusakan',
    ends: 'Berakhir lebih awal',
    immune: 'Kebal',
    level: 'Intensitas awal',
    total: 'Total kerusakan',
    average: 'Rata-rata',
    healthLeft: 'Sisa HP',
    goesOut: 'Peluang padam per giliran',
    hero: 'Pahlawan',
    hungry: 'Lapar setelah',
    starving: 'Kelaparan setelah',
    damageTaken: 'Kerusakan diterima',
    breaks: 'Peluang berakhir',
    left: 'Sisa giliran',
    now: 'Kerusakan giliran ini',
    actionTime: 'Waktu per tindakan',
    every: 'Diperiksa setiap',
    food: 'Makanan',
    restores: 'Lapar tertunda',
  },
  rules: {
    title: 'Saat efek berulang, dan {ring}',
    repeat:
      'Kecuali sumbernya menyatakan lain, mendapat efek yang sudah kamu miliki berlaku begini:',
  },
  food: {
    all: 'seluruhnya',
  },
  hunger: {
    more: 'Selengkapnya di halaman {page}.',
  },
  fact: {
    damagePerTurn: 'Kerusakan per giliran',
    damageDealt: 'Kerusakan yang ditimbulkan',
    speed: 'Kecepatan gerak',
    view: 'Jarak pandang',
    strength: 'Kekuatan',
    restores: 'HP pulih setiap kali',
    restoresEvery: 'Pulih setiap',
  },
} satisfies WikiTranslation<typeof en>;
