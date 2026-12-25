import type { WikiTranslation } from '../../core/translations';
import type { en } from './en';

export default {
  respawnPointer:
    'Raksasa yang anda bunuh perlahan-lahan diganti, lebih cepat pada waktu malam. Lihat {page}.',
  introHit:
    'Peluang mengena dikira dengan satria tanpa kelengkapan yang tahapnya sama dengan aras yang disebut. Raksasa yang belum menyedari kehadiran anda tidak boleh mengelak.',
  introResist:
    'Sumber yang ditahan memberikan kecederaan rawak, dari sifar hingga kecederaan penuhnya. Raksasa yang kebal tidak menerima kecederaan daripada sumber itu dan tidak juga mendapat kesannya.',
  introLevel:
    'Tahap selepas pengalaman ialah tahap adiwira tertinggi yang masih mendapatnya. Apabila adiwira melebihi tahap itu lebih daripada {n} tahap, barang jatuhan biasa juga tidak keluar lagi.',
  monster: 'Raksasa',
  variantTag: 'Varian nadir',
  rangedTag: 'Jarak jauh',
  byWeapon: 'Ikut senjata',
  notSpawned:
    'Tidak termasuk dalam raksasa biasa yang muncul di sesuatu aras. Setiap entri menyatakan cara menemuinya.',
  hitAgainst:
    'Peluang mengena dikira dengan satria tanpa kelengkapan yang tahapnya sama dengan aras tempat raksasa itu mula kerap muncul. Setiap entri menyebut aras itu.',
  meleeDamage: 'Kecederaan jarak dekat',
  attackTime: 'Giliran setiap serangan',
  speed: 'Kelajuan pergerakan',
  speedValue: '{n}× kelajuan adiwira',
  flying: 'Terbang',
  yes: 'Ya',
  resists: 'Tahan terhadap',
  immune: 'Kebal terhadap',
  experienceValue: '{n}, sehingga tahap adiwira {level}',
  none: 'Tiada',
  byDepth: 'Mengikut aras',
  weapon: 'Senjata',
  accuracy: 'Ketepatan',
  anyScroll: 'Skrol rawak',
  anyPotion: 'Posyen rawak',
  anyWeapon: 'Senjata rawak',
  gold: '{n} emas',
  variant:
    'Varian nadir bagi {base}. Ia hanya muncul dalam kalangan raksasa yang tiba selepas sesuatu aras dimasuki: setiap {base} yang akan tiba mempunyai peluang {chance} untuk digantikan dengannya.',
  hasVariant: 'Varian nadir: {variant}.',
  bleed:
    'Setiap pukulan mempunyai peluang {chance} untuk mengenakan kesan {effect}, sekuat kecederaan pukulan itu.',
  steal:
    'Selagi ia tidak membawa apa-apa, pukulannya mencuri sesuatu yang tidak anda pakai, lalu ia lari. Ia mengambil seluruh longgokan item itu, atau seluruh beg berserta semua isinya. Barang curian itu dijatuhkan apabila ia dibunuh.',
  fleeGold: 'Semasa melarikan diri, ia menjatuhkan {n} emas setiap kali terkena pukulan senjata.',
  blind: 'Curian yang berjaya juga mengenakan kesan {effect} pada anda selama {turns} giliran.',
  batHeal:
    'Ia memulihkan hayatnya sebanyak kecederaan yang diberikannya, paling banyak sehingga hayat maksimum.',
  enraged:
    'Apabila hayatnya jatuh di bawah {health} mata, ia menjadi berang dan memberikan {damage} mata kecederaan. Ia kehilangan satu giliran ketika menjadi berang.',
  poison:
    'Setiap pukulan mempunyai peluang {chance} untuk mengenakan kesan {effect} selama {turns} giliran. Selepas itu ia berundur sambil meninggalkan sawang di belakangnya, sehingga kesan itu tamat atau ia tersepit di sudut.',
  burn: 'Setiap pukulan mempunyai peluang {chance} untuk mengenakan kesan {effect} paling lama {burn} giliran. Api mungkin padam lebih awal, lebih besar peluangnya jika hayat anda sedikit, dan air memadamkannya.',
  frost: 'Membekukannya memberikan {damage} mata kecederaan.',
  disarm:
    'Setiap pukulan mempunyai peluang {chance} untuk menjatuhkan senjata anda ke lantai di kaki anda. {knuckles} dan senjata yang disumpah kekal di tangan anda.',
  paralyse:
    'Setiap pukulan mempunyai peluang {chance} untuk mengenakan kesan {effect} selama {turns} giliran.',
  charm:
    'Setiap pukulan mempunyai peluang {chance} untuk mengenakan kesan {effect} selama {turns} giliran. Sehingga kesan itu tamat, anda tidak boleh menyerang raksasa ini dari jarak dekat; senjata lontar dan tongkat sakti berfungsi seperti biasa.',
  blink:
    'Apabila ia dapat melihat tempat yang ditujunya dan jaraknya lebih daripada {n} petak, ia berteleportasi ke sana, bukannya berjalan. Ini tidak mengambil masa, jadi ia boleh menyerang serta-merta. Selepas itu ia mesti berjalan {steps} petak sebelum boleh berteleportasi lagi.',
  keepAway:
    'Ia tidak boleh menyerang petak bersebelahan: ia menembak dari jauh dan berundur menjauhi anda.',
  cripple:
    'Setiap pukulan mempunyai peluang {chance} untuk mengenakan kesan {effect} selama {turns} giliran.',
  splash:
    'Memukulnya dengan senjata memercikkan asid kembali kepada anda, dengan kecederaan dari sifar hingga kecederaan penuh pukulan anda.',
  gas: 'Setiap pukulan senjata membuatnya mengeluarkan gas kelumpuhan.',
  explosion:
    'Apabila mati, ia meletup dan memberikan {damage} mata kecederaan kepada semua yang bersebelahan dengannya, termasuk anda. Zirah menyerap sebahagiannya.',
  split:
    'Pukulan senjata yang tidak membunuhnya dan tidak menjadikannya hampir mati akan membelahnya kepada dua yang berkongsi baki hayat, jika ada petak kosong di sebelahnya. Kesan {burning} dan {poison} terbawa bersama.',
  shamanZap:
    'Dari jauh ia melepaskan kilat yang memberikan {damage} mata kecederaan ({wet} jika anda berdiri di dalam air), mengabaikan zirah, {time} giliran setiap tembakan, dengan peluang mengena {hit}. Di sebelah anda, ia tidak melepaskan kilat dan hanya menyerang dari jarak dekat.',
  warlockZap:
    'Dari jauh ia menembakkan panahan bayang yang memberikan {damage} mata kecederaan, mengabaikan zirah, {time} giliran setiap tembakan, dengan peluang mengena {hit}. Di sebelah anda, ia hanya menyerang dari jarak dekat.',
  weaken:
    'Panahan yang mengena mempunyai peluang {chance} untuk mengenakan kesan {effect} selama {turns} giliran.',
  gaze: 'Renungan maut ialah satu-satunya serangannya: {damage} mata kecederaan, mengabaikan zirah, {time} giliran setiap kali, dengan peluang mengena {hit}. Sinarnya boleh mengena semua yang berada di sepanjang garisannya, termasuk raksasa dan makhluk lain.',
  curse:
    'Ia memulihkan {n} mata hayat setiap kali bertindak: setiap giliran semasa menyerang atau tidak bergerak, tetapi hanya setiap {turns} giliran semasa berjalan. Pukulannya menolak anda satu petak ke belakang jika petak itu kosong. Apabila ia mati, {ghost} muncul semula di tempatnya.',
  mimicGold:
    'Setiap pukulan mempunyai peluang {chance} untuk menjatuhkan {share} daripada emas anda ke lantai.',
  statueHit:
    'Ia tidak bergerak sehingga menerima kecederaan, mendapat kesan {terror} atau {amok}, atau ditidurkan oleh {lullaby}. Kecederaan, kelajuan dan ketepatannya ditentukan oleh senjata yang dipegangnya, iaitu senjata yang disihir.',
  whereStatue: 'Berdiri di {room}.',
  wherePiranha: 'Hidup di dalam air di {room}, dan mati jika keluar dari air.',
  whereWraith:
    'Apabila anda membuka makam, satu muncul di setiap petak kosong di atas, di bawah dan di sisi anda. Tulang manusia yang menyimpan item yang disumpah melepaskan satu di tempat tulang itu.',
  whereMimic:
    'Sesetengah peti sebenarnya ialah mimik: peti biasa dari aras {from} ke bawah, sesetengah peti di {treasury} (walaupun di aras {first}), dan satu di {ratKing} di aras {king}. Ia menjatuhkan isi peti itu.',
  whereFetid:
    'Selepas anda menerima misi {ghost} untuk mengambil {skull}, ia muncul pada kali berikutnya anda membunuh {rat}, {gnoll} atau {crab} di aras itu.',
  whereCurse:
    'Mengambil tempat {ghost} apabila anda bersetuju membantunya menghapuskan sumpahannya.',
  ifLevel: 'sehingga tahap adiwira {level}',
  ifSkeletonWeapon: 'sehingga tahap adiwira {level}',
  ifStatueWeapon: 'senjata yang dipegangnya',
  ifRose:
    'hanya semasa misi {ghost} untuk mengambil {rose}; ini peluang pada bunuhan pertama, yang meningkat sehingga pasti',
  ifImp: 'hanya semasa menjalankan misi {imp} untuk raksasa jenis ini',
  onHit: 'apabila pukulan mengena',
  source: {
    Electricity: 'kilat (daripada {wand}, {shock}, {potential} dan {trap})',
    ToxicGas: 'gas toksik',
    Sleep: 'tidur ajaib',
  },
  aboutFigures: 'Tentang angka ini',
  introDuration: 'Tempoh dikira tanpa {ring}, yang memendekkan sesetengah tempoh itu jika dipakai.',
  statueDrop: 'Ia menjatuhkan senjata yang dipegangnya (peluang dalam jadual di atas).',
  ifSkull: 'hanya semasa misi {ghost} untuk mengambil {skull}, satu-satunya masa ia muncul',
  statueTable:
    'Jadual ini menunjukkan senjata yang belum dinaik taraf; ada peluang {chance} patung memegang senjata yang sudah dinaik taraf, lalu memberikan lebih banyak kecederaan. Angka ini mengandaikan {count} {potion} sudah muncul setakat ini.',
  betweenRows:
    'Hanya sebahagian aras disenaraikan; aras yang lain hampir sama dengan baris berdekatan. ',
  healthStep: 'Hayat bertambah {n} mata setiap aras.',
  pieces: 'sebanyak {n}',
  enchantEffect: 'kesan sihir {name}',
  hitRow: 'Peluang mengena',
  hitValue: 'aras {depth}: peluang mengena anda {hitsYou}; peluang anda mengenainya {youHit}',
  floors: 'Aras',
  sameAsBase: 'Apa-apa yang tidak disenaraikan di sini sama seperti {base}.',
  sameDrops: 'Barang jatuhannya sama seperti {base}.',
  skeletonWeapon:
    'Daripada beberapa cabutan, ia menyimpan senjata yang paling rendah tahap naik tarafnya; senjata yang keperluan kekuatannya dekat dengan kekuatan anda lebih kerap muncul. Angka ini mengandaikan {count} {potion} sudah muncul setakat ini.',
  splitChance:
    'Peluang mendapat {potion} daripada kawanan lalat yang sudah dibelah {times} kali, mengikut urutan: {list}.',
} satisfies WikiTranslation<typeof en>;
