import type { WikiTranslation } from '../../core/translations';
import type { en } from './en';

export default {
  about: {
    Amok: 'Raksasa menyerang raksasa lain yang dapat dilihatnya; jika tiada dalam pandangan, ia tetap menyerang anda.',
    Barkskin: 'Zirah tambahan yang semakin hilang.',
    Bleeding: 'Anda kehilangan hayat setiap giliran, semakin lama semakin sedikit.',
    Blindness: 'Anda hanya melihat petak bersebelahan dan tidak boleh membaca skrol.',
    Burning: 'Anda menerima kecederaan api.',
    Charm:
      'Anda tidak boleh menyerang dari jarak dekat makhluk yang memukau anda; senjata lontar dan tongkat sakti berfungsi seperti biasa.',
    Combo: 'Pukulan gladiator yang berturut-turut dengan cepat memberikan kecederaan tambahan.',
    Cripple: 'Pergerakan menjadi perlahan.',
    Disguise: 'Anda kelihatan seperti kelas lain. Hanya rupa yang berubah.',
    Frost: 'Beku sepenuhnya: anda tidak boleh bertindak.',
    Hunger: 'Anda perlu makan.',
    Invisibility: 'Raksasa tidak dapat melihat anda.',
    Levitation: 'Anda terapung melepasi perangkap, jurang dan air.',
    Light: 'Anda dapat melihat lebih jauh di tempat gelap.',
    MindVision: 'Anda mengesan setiap raksasa di aras ini.',
    Ooze: 'Lendir kaustik menghakis anda sehingga anda membasuhnya.',
    Paralysis: 'Anda tidak boleh bertindak.',
    Poison:
      'Anda kehilangan hayat setiap giliran; semakin banyak masa berbaki, semakin teruk kesannya.',
    Rage: 'Raksasa meluru ke arah bunyi dan akan melintasi petak yang biasanya dielakkannya, seperti perangkap.',
    Roots: 'Anda tidak boleh bergerak, tetapi masih boleh menyerang.',
    Shadows:
      'Raksasa tidak dapat melihat anda, dan anda hanya nampak petak yang bersebelahan dengan anda.',
    Terror: 'Raksasa melarikan diri daripada makhluk yang menakutkannya.',
    Vertigo: 'Setiap langkah menuju arah rawak; jika arah itu terhalang, anda kekal di tempat.',
    Slow: 'Semua yang anda lakukan mengambil masa lebih lama.',
    Health: 'Herba memulihkan hayat anda perlahan-lahan selagi anda tidak bergerak.',
    HerbalArmor: 'Akar di sekeliling anda menyerap kecederaan selagi anda tidak bergerak.',
    Marked: 'Ditanda untuk api korban.',
    DeferedDamage: 'Kecederaan yang ditangguhkan oleh glif, diterima sedikit demi sedikit.',
  },
  does: {
    barkskin:
      'Keamatannya berkurang satu setiap giliran. Contohnya, pada keamatan {level}, ia menambah paling banyak {armor} pada kecederaan yang diserap dan bertahan {turns} giliran.',
    barkskinFrom:
      'Pelindung yang memijak lalang atau tumbuhan mendapat keamatan sebanyak satu pertiga daripada hayat maksimum (dibundarkan ke bawah); memakan {carpaccio} kadangkala memberikan satu perempat (dibundarkan ke bawah). Mendapatnya lagi hanya menaikkan keamatan kepada nilai baharu jika nilai itu lebih tinggi; nilainya tidak dijumlahkan.',
    bleeding:
      'Setiap giliran, keamatan turun kepada nilai rawak antara separuh dan sedikit di bawah nilai semasa, dan anda kehilangan hayat sebanyak itu.',
    burning:
      'Ia boleh memusnahkan skrol di dalam beg galas, atau memasak daging misteri, dan menyalakan tanah yang mudah terbakar. Semakin banyak hayat anda hilang, semakin besar peluang ia padam awal; apabila hayat penuh, ia tidak pernah padam awal.',
    charm:
      'Raksasa yang dipukau biasanya tidak boleh menyerang makhluk yang memukaunya, tetapi sesetengahnya masih boleh. Raksasa itu disenaraikan di bawah {glyph}.',
    combo:
      'Rantaian tamat jika pukulan seterusnya datang terlalu lewat. Jadualnya ada di halaman ini: {page}',
    cripple: 'Serangan tidak terjejas.',
    disguise:
      'Minum daripada {well} sekali lagi menambah {again} giliran dan menukar anda kepada kostum lain, tetapi tidak sekali-kali kostum kelas anda sendiri.',
    fury: 'Hanya berserker yang mendapatnya, apabila hayat {health} atau kurang.',
    gases:
      'Gas toksik tidak memberikan kecederaan, dan anda tidak mendapat mana-mana kesan ini: {list}. Kesan yang sudah ada tidak hilang.',
    hunger:
      'Lapar disemak pada permulaan dan kemudian mengikut selang di bawah. Semasa kebuluran, hayat tidak lagi pulih sendiri dan setiap semakan mempunyai peluang {chance} untuk memberikan {damage} mata kecederaan. Selang itu lebih panjang semasa anda mendapat kesan {shadows}.',
    paralysis:
      'Semasa lumpuh atau membeku, pengelakan anda hanya {evasion} daripada biasa; raksasa yang lumpuh tidak boleh mengelak langsung. Kecederaan boleh menamatkan kelumpuhan: semakin besar kecederaan berbanding hayat anda, semakin besar peluangnya.',
    shadows:
      'Diperoleh apabila berdiri dalam cahaya {garden} tanpa musuh dalam pandangan, dan hilang {turns} giliran selepas anda pergi. Semasa tersembunyi, selang semakan lapar ialah {slower} kali selang biasa.',
    slowness:
      'Semakin banyak giliran berbaki, semakin perlahan anda; kelajuan beransur kembali kepada biasa apabila kesan itu hampir habis.',
    sniper: 'Lontaran seterusnya ke arah sasaran bertanda mengambil {time} daripada masa biasa.',
    terror: 'Kecederaan menamatkannya, kecuali jika {turns} giliran atau lebih masih berbaki.',
    weakness: 'Semua tongkat sakti dikosongkan apabila kesan ini bermula.',
    marked:
      'Mati semasa ditanda dikira sebagai korban kepada api korban di aras itu. Raksasa hanya dikira jika ia masih akan memberi anda pengalaman. Adiwira yang ditanda memindahkan tanda korban kepada apa-apa yang dipukulnya dengan serangan jarak dekat atau senjata lontar, tetapi tidak dengan menembakkan tongkat sakti.',
    herbalArmor:
      'Apabila diperoleh daripada tumbuhan itu, ia boleh menyerap kecederaan sebanyak {share} daripada hayat maksimum anda. Ia tidak memberi apa-apa kesan kepada raksasa.',
    deferred:
      'Ia berterusan sehingga semua kecederaan yang ditangguhkan sudah diterima. Kecederaan tertangguh yang baharu ditambah kepadanya.',
    amok: 'Seperti raksasa yang mendapat kesan {rage}, ia akan melintasi petak yang biasanya dielakkannya, seperti perangkap.',
    blindness: 'Raksasa yang buta juga hanya melihat petak bersebelahan dengannya.',
    frost: 'Daging misteri dalam beg galas anda mungkin bertukar menjadi carpaccio beku.',
    levitation:
      'Apabila ia tamat, anda mendarat dan mencetuskan apa yang ada di bawah anda: perangkap dicetuskan, dan di atas jurang anda jatuh.',
  },
  value: {
    upTo: 'paling lama {turns}',
    ofNormal: '{speed} daripada biasa',
    atLeast: 'sekurang-kurangnya {distance} petak',
    ofMaximum: '{share} daripada hayat maksimum',
  },
  ends: {
    reload: 'Hilang apabila permainan tersimpan dimuatkan.',
    burningWater: 'Melangkah ke dalam air, kecuali jika anda terapung.',
    burningFrost: 'Dibekukan.',
    anyDamage: 'Menerima apa-apa kecederaan.',
    fury: 'Hayat naik melebihi ambang.',
    invisibility:
      'Semasa musuh dalam pandangan: serangan jarak dekat, menggunakan tongkat sakti, membaca skrol atau lompatan zirah satria. Melontar tidak menamatkannya.',
    ooze: 'Melangkah ke dalam air.',
    roots: 'Mula terapung. Apa-apa yang sudah terapung tidak boleh diakarkan.',
    shadows: 'Musuh masuk ke dalam pandangan.',
    sniper: 'Melontar senjata ke arah mana-mana musuh menghabiskannya.',
    herbalHealing: 'Bergerak, atau hayat menjadi penuh.',
    herbalArmor: 'Bergerak, atau had penyerapannya habis.',
  },
  ring: 'Cincin ini memendekkan sesetengah kesan negatif (sumber bertanda ◆) dan mempunyai peluang mengurangkan kecederaan api, racun, gas toksik, kilat dan sihir sesetengah raksasa kepada jumlah rawak yang lebih rendah.',
  ringCursed: 'Cincin dengan tahap negatif tidak memendekkan apa-apa.',
  stack: {
    adds: 'masa dijumlahkan',
    replaces: 'menggantikan nilai lama',
    larger: 'nilai yang lebih besar dikekalkan',
  },
  from: {
    always: 'Adiwira sentiasa memilikinya',
    berserker: 'Hayat berserker turun kepada {percent}% atau kurang',
    gladiator: 'Pukulan jarak dekat gladiator',
    sniper: 'Mengena dengan senjata lontar sebagai penembak hendap atau ahli sihir perang',
    markedHero: 'Dipukul oleh adiwira yang ditanda',
    warlock: 'Dukun mendapat pengalaman',
  },
  condition: {
    heroOnly: 'adiwira sahaja',
    sniperTime: 'bertahan {factor} kali masa serangan biasa senjata itu',
  },
  strength: 'keamatan',
  damageOf: '{damage} kecederaan pada {health} hayat',
  hero: {
    rogue: 'Pengembara',
    others: 'Kelas lain',
  },
  head: {
    ringDuration: 'Tempoh kesan',
    ringResist: 'Peluang menahan kecederaan',
    ends: 'Tamat awal',
    immune: 'Kebal',
    level: 'Keamatan awal',
    total: 'Jumlah kecederaan',
    average: 'Purata',
    healthLeft: 'Hayat berbaki',
    goesOut: 'Peluang padam setiap giliran',
    hero: 'Adiwira',
    hungry: 'Lapar selepas',
    starving: 'Kebuluran selepas',
    damageTaken: 'Kecederaan diterima',
    breaks: 'Peluang tamat',
    left: 'Giliran berbaki',
    now: 'Kecederaan giliran ini',
    actionTime: 'Masa setiap tindakan',
    every: 'Selang semakan',
    food: 'Makanan',
    restores: 'Lapar ditangguhkan',
  },
  rules: {
    title: 'Apabila kesan berulang, dan {ring}',
    repeat:
      'Kecuali jika sumbernya menyatakan sebaliknya, mendapat kesan yang sudah ada berlaku begini:',
  },
  food: {
    all: 'semuanya',
  },
  hunger: {
    more: 'Maklumat lanjut di halaman ini: {page}',
  },
  fact: {
    damagePerTurn: 'Kecederaan setiap giliran',
    damageDealt: 'Kecederaan diberikan',
    speed: 'Kelajuan pergerakan',
    view: 'Jarak penglihatan',
    strength: 'Kekuatan',
    restores: 'Hayat dipulihkan setiap kali',
    restoresEvery: 'Selang pemulihan',
  },
} satisfies WikiTranslation<typeof en>;
