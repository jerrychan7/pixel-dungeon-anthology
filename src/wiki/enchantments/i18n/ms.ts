import type { WikiTranslation } from '../../core/translations';
import type { en } from './en';

export default {
  intro:
    'Sihir terdapat pada senjata dan boleh bertindak apabila pukulan anda mengena. Glif terdapat pada zirah dan boleh bertindak apabila anda dipukul. Sesuatu item hanya boleh mempunyai satu pada satu masa.',
  sources:
    'Sumber: membaca {scroll} meletakkan satu pada senjata jarak dekat, {boomerang} atau zirah, dan menggantikan yang sedia ada dengan yang berbeza; ia juga membatalkan sumpahan dan membaiki item itu sepenuhnya. Senjata jarak dekat atau zirah yang anda temui mungkin sudah mempunyainya (senjata: {weapon}, zirah: {armor}). Senjata yang dipegang oleh {statue} sentiasa disihir.',
  price:
    'Senjata jarak dekat yang disihir, atau zirah berglif selain zirah kelas, bernilai {percent} lebih tinggi.',
  broken:
    'Bagi peluang dan kesan, tahap di bawah sifar dikira sebagai sifar, begitu juga item yang rosak.',
  blockTitle: 'Zirah berglif menyerap lebih banyak',
  block:
    'Walau apa pun glifnya, zirah berglif boleh menyerap lebih banyak kecederaan. Zirah kelas mengekalkan perlindungan yang ada semasa ia dibuat: glif yang ditambah kemudian tidak menaikkannya.',
  classGold: 'Zirah kelas memakan {gold} emas setiap kali anda dipukul.',
  extraBlock: 'Tambahan kecederaan diserap (maksimum)',
  weaponList: 'Sihir pada senjata',
  glyphList: 'Glif zirah',
  glow: 'Cahaya',
  share: 'Peratusan apabila dipilih secara rawak',
  harmsYou: 'Ada kos atau risiko bagi pemakai',
  yes: 'Ya',
  fast: ' (berkelip lebih laju)',
  statuses: 'Kesan berkaitan:',
  immune: 'Tiada kesan pada:',
  partly: 'Hanya berkesan sebahagiannya pada:',
  extraDamage: 'Kecederaan tambahan',
  setOnFire: 'Peluang membakar',
  poisonTotal: 'Jumlah kecederaan racun',
  healUpTo: 'Memulihkan paling banyak (daripada kecederaan diberikan)',
  hitDamage: 'Kecederaan pukulan',
  picked: 'Bertindak sebagai',
  averageExtra: 'Purata kecederaan tambahan',
  rooted: 'Kesan {roots} (giliran)',
  shield: 'Kecederaan diserap',
  attackerCharmed: 'Penyerang: tempoh kesan {charm}',
  youCharmed: 'Anda: tempoh kesan {charm}',
  attackerFrozen: 'Penyerang: tempoh kesan {freeze}',
  youBurn: 'Anda: tempoh kesan {burn}',
  upTo: 'paling lama {turns}',
  armorColumn: 'Zirah',
  goldPerHit: 'Emas dibelanjakan setiap kali dipukul',
  onAttacker: 'Pada penyerang',
  onWearer: 'Pada pemakai',
  whenHeroHit: 'Apabila {statue} menggunakannya terhadap anda',
  fire: 'Memberikan kecederaan api tambahan dan mungkin mengenakan kesan {burn} pada sasaran.',
  poison:
    'Mengenakan kesan {poison} pada sasaran. Sasaran menerima kecederaan setiap giliran. Jika dikenakan lagi, kiraan masanya bermula semula; tempohnya tidak ditambah.',
  death:
    'Cuba membunuh sasaran serta-merta. Musuh yang tahan terhadapnya sebaliknya menerima kecederaan rawak, dari sifar hingga hayat semasanya; yang kebal tidak menerima apa-apa. Apabila {statue} menggunakannya terhadap anda, ia juga boleh membunuh anda terus.',
  paralysis:
    'Mengenakan kesan {paralysis} pada sasaran. Menerima kecederaan boleh menamatkannya lebih awal.',
  slowness:
    'Mengenakan kesan {slow} pada sasaran. Semakin lama baki tempohnya, semakin perlahan sasaran.',
  leech:
    'Setiap pukulan yang mengena memulihkan hayat anda dengan jumlah rawak, dari sifar hingga bahagian di bawah. Hayat tidak boleh melebihi hayat maksimum anda.',
  shock:
    'Kilat mengenai sasaran dengan kecederaan tambahan, kurang daripada separuh kecederaan pukulan itu (sekurang-kurangnya satu). Kemudian ia melompat ke makhluk di sebelahnya, kawan atau lawan. Setiap lompatan sekurang-kurangnya separuh daripada yang sebelumnya tetapi lebih kecil daripadanya, jadi rantaian itu akhirnya habis. Ia tidak pernah melompat balik kepada penyerang. Kecederaan di dalam air digandakan dua.',
  instability:
    'Setiap pukulan yang mengena bertindak sebagai salah satu sihir lain, dipilih secara rawak. Peluang di bawah ialah peluang sihir yang dipilih itu berkesan.',
  horror:
    'Mengenakan kesan {fear} supaya sasaran melarikan diri; setiap kali menambah {terror} giliran. Mencederakannya ketika baki kurang daripada {terror} giliran sentiasa menamatkan kesan itu; jika bakinya {terror} giliran atau lebih, kesan itu kekal. Apabila {statue} menggunakannya terhadap anda, ia sebaliknya mengenakan kesan {dizzy}, {vertigo} giliran setiap kali.',
  luck: 'Mengira semula kecederaan anda secara rawak, sekali lebih banyak daripada tahap naik taraf. Setiap kiraan semula dikurangkan mengikut nombor urutannya (yang pertama sebanyak satu, yang kedua sebanyak dua, dan seterusnya) dan hasil terbaik diambil. Kiraan semula tidak dikurangkan oleh zirah sasaran, jadi terhadap sasaran berzirah faedahnya lebih besar, dan senjata yang lebih baik memberikan faedah lebih besar.',
  tempering:
    'Setiap pukulan yang mengena memulihkan ketahanan ({restored} mata), jadi senjata yang masih berfungsi tidak haus sehingga rosak. Ia tidak membaiki senjata yang sudah rosak.',
  affection:
    'Penyerang bersebelahan mungkin mendapat kesan {charm}, dan anda turut mendapatnya daripadanya. Selagi kesan itu berlangsung, anda tidak boleh menyerang musuh itu dari jarak dekat; senjata lontar dan tongkat sakti berfungsi seperti biasa. Jika dikenakan lagi, masanya ditambah pada baki. Peluangnya berhenti meningkat pada {level}.',
  antiEntropy:
    'Mungkin mengenakan kesan {freeze} pada penyerang bersebelahan dan kesan {burn} pada anda. Mencederakan penyerang yang membeku mencairkannya.',
  autoRepair:
    'Setiap pukulan yang anda terima membelanjakan emas dan memulihkan satu mata ketahanan; pukulan yang sama kemudian menghauskan zirah seperti biasa, jadi pada hakikatnya zirah berhenti haus. Zirah yang sudah rosak tidak dibaiki. Anda tetap membayar walaupun ketahanan zirah masih penuh, dan juga bagi zirah yang tidak pernah dinaik taraf atau yang merosot, yang langsung tidak haus. Jika emas tidak cukup, tiada apa-apa berlaku.',
  bounce:
    'Mungkin menolak penyerang bersebelahan sejauh satu petak, jika petak di belakangnya kosong. Perangkap dan jurang dikira kosong, jadi penyerang boleh mencetuskan perangkap atau terjatuh (yang terbang tidak jatuh).',
  displacement:
    'Mungkin meneleportkan anda ke petak kosong rawak dalam pandangan. Semakin banyak lantai kosong yang anda nampak, semakin besar kemungkinan ia berjaya. Tidak berkesan di aras bos.',
  entanglement:
    'Mungkin mengenakan kesan {roots} pada anda dan memberi anda {shield}, yang menyerap kecederaan daripada serangan biasa sehingga anda bergerak. Ia tidak menghalang gas, api atau sihir, mahupun pukulan yang mencetuskannya. Semakin tinggi tahapnya, semakin singkat masa anda diakarkan. Semasa terbang, anda tidak diakarkan.',
  metabolism:
    'Mungkin menukar kekenyangan menjadi hayat: memulihkan kurang daripada {share} daripada hayat maksimum anda dan menambah rasa lapar sebanyak {turns} giliran. Tidak berkesan semasa kebuluran atau apabila hayat penuh.',
  multiplicity:
    'Jika ada ruang, mungkin mewujudkan {image} di sebelah anda, dengan kos paling banyak {share} daripada hayat maksimum anda. Ini boleh membunuh anda.',
  potential:
    'Apabila musuh bersebelahan memukul anda, kilat mungkin menyambar anda dan musuh itu. Musuh menerima paling banyak sebesar kecederaan pukulan itu, dan anda menerima paling banyak sebesar yang diterima musuh.',
  stench:
    'Mungkin melepaskan gas toksik di bawah penyerang bersebelahan. Gas itu merebak dan boleh mencederakan anda juga.',
  viscosity:
    'Mungkin menangguhkan kecederaan sesuatu pukulan dan mengenakannya pada anda kemudian, {n} mata setiap giliran. Ia terkumpul.',
  orange: 'jingga',
  indigo: 'ungu tua',
  black: 'hitam',
  gold: 'kuning',
  darkRed: 'merah tua',
  blue: 'biru',
  darkGrey: 'kelabu tua',
  brightGreen: 'hijau terang',
  dustyPink: 'merah jambu pudar',
  white: 'putih',
  pink: 'merah jambu',
  deepBlue: 'biru pekat',
  beige: 'kuning air',
  skyBlue: 'biru langit',
  red: 'merah',
  green: 'hijau',
  purple: 'ungu',
  lightBlue: 'biru muda',
  darkGreen: 'hijau tua',
  rulesTitle: 'Peraturan umum',
  higher: 'Pada {level}:',
  glyphTrigger:
    'Glif hanya bertindak balas terhadap serangan biasa musuh yang mengena. Perangkap, gas, api dan sihir seperti tembakan dan pancaran tidak mencetuskannya.',
  weaponSelf:
    'Sihir pada senjata anda sendiri tidak mencederakan anda secara langsung. Sasaran yang dibakar di atas sesuatu yang mudah terbakar masih boleh mencetuskan kebakaran yang membakar anda.',
  instabilityScene:
    'Dikira bagi {sword} dengan kekuatan yang cukup-cukup, sasaran tanpa zirah, dan hayat anda tidak penuh: kecederaan yang boleh diberikan oleh {sword} menentukan kekerapan sesetengah pilihan berkesan, dan apabila hayat penuh, pilihan menghisap hayat tidak pernah berkesan.',
  luckStrength: 'Jadual mengandaikan kekuatan yang cukup-cukup untuk senjata itu.',
  luckBare: '{sword} terhadap sasaran tanpa zirah:',
  luckArmored: '{sword} terhadap sasaran berzirah seperti {foe} (menyerap paling banyak {n}):',
  frozenElemental: 'Membekukan {elemental} turut memberikan {damage} mata kecederaan kepadanya.',
  openCells: '{cells} petak kosong',
  transmutation:
    'Perigi Transmutasi menukar senjata jarak dekat yang disihir (kecuali {sword}) kepada senjata lain dengan sihir rawak yang baharu.',
  classLevel:
    'Zirah kelas tidak mengekalkan tahap zirah asalnya dan tidak boleh dinaik taraf, jadi glifnya sentiasa berfungsi seperti dalam lajur {level}.',
  glyphShare: 'Apabila dipilih secara rawak, setiap glif mempunyai peratusan yang sama: {share}.',
  immuneAttacker: 'Tiada kesan pada penyerang ini (anda masih boleh terkena):',
  durationTurns: 'Tempoh (giliran)',
  loss: 'Naik taraf boleh menghilangkan sihir atau glif; peluangnya ada di halaman {page}.',
  ignoresCharm: 'Musuh ini tetap menyerang anda walaupun terpukau:',
  always: 'Peluangnya {chance} pada setiap tahap.',
  sameExtra: 'Purata kecederaan tambahan: {n} pada setiap tahap.',
  pumped: '{goo} yang sedang mengepam dirinya juga mengabaikan pukauan itu.',
} satisfies WikiTranslation<typeof en>;
