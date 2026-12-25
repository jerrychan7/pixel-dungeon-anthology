import type { WikiTranslation } from '../../core/translations';
import type { en } from './en';

export default {
  allRings: 'Semua cincin',
  looks: 'Rupa sebelum dikenal pasti (dirawak semula setiap permainan)',
  charges: 'Cas',
  recharge: 'Giliran setiap cas',
  mageRecharge: 'Giliran setiap cas (ahli sihir)',
  uses: 'Penggunaan sebelum rosak',
  wornTurns: 'Giliran dipakai sebelum rosak',
  never: 'Tidak rosak',
  melee: 'Kecederaan jarak dekat',
  notSold: 'Kedai tidak menjual tongkat sakti atau cincin.',
  share: 'Peratusan tongkat sakti rawak',
  onTarget: 'Kecederaan',
  jump: 'Kecederaan selepas lompatan',
  water: 'Kecederaan dalam air',
  range: 'Jarak (petak)',
  oneTarget: 'Satu sasaran',
  twoTargets: 'Dua sasaran',
  threeTargets: 'Tiga sasaran',
  burning: 'Terbakar (giliran)',
  radius: 'Jejari (petak)',
  centerDamage: 'Kecederaan di tengah',
  edgeDamage: 'Kecederaan di tepi',
  paralysisChance: 'Peluang lumpuh di tengah',
  poisonTotal: 'Jumlah kecederaan',
  effectTurns: 'Giliran',
  actionTime: 'Giliran bagi tindakan satu giliran pada mulanya',
  sheep: 'Kambing biri-biri',
  sheepTurns: 'Tempoh kambing biri-biri (giliran)',
  blinkDistance: 'Jarak (petak)',
  reachDistance: 'Jangkauan (petak)',
  accuracy: 'Ketepatan',
  evasion: 'Pengelakan',
  actionCost: 'Masa setiap tindakan',
  regenTurns: 'Giliran setiap mata hayat',
  hungerRate: 'Kelajuan lapar',
  wake: 'Musuh yang tidur terjaga (setiap giliran)',
  spot: 'Musuh yang merayau melihat anda (setiap giliran)',
  noRingOf: '{label}, tanpa cincin: {value}',
  noRing: 'Tanpa cincin: {value}',
  powerBonus: 'Perubahan tahap tongkat sakti',
  resist: 'Peluang menahan',
  debuffTime: 'Tempoh kesan negatif',
  seed: 'Benih',
  dew: 'Titisan embun',
  recharging:
    'Tongkat sakti dalam beg galas turut dicas semula. Semakin tinggi tahap tongkat sakti, semakin pantas tongkat sakti ahli sihir dicas semula.',
  generatedWand:
    'Tongkat sakti yang dijana secara rawak ialah +{a} ({zero}), +{b} ({one}) atau +{c} ({two}).',
  meleeRule: 'Hanya ahli sihir boleh memakai tongkat sakti sebagai senjata jarak dekat.',
  mergeExample: 'Contohnya, +{a} dan +{b} menghasilkan +{result}.',
  slowness:
    'Semakin banyak giliran berbaki, semakin perlahan sasaran. Sasaran kembali laju apabila kesan itu beransur habis, jadi “separuh kelajuan” dalam penerangan permainan tidak tepat. Menembak sekali lagi menambah masa yang berbaki.',
  amok: 'Menembak sekali lagi menambah masa yang berbaki.',
  flock:
    'Kambing biri-biri tidak boleh dibunuh, menghalang pandangan dan mencetuskan perangkap di bawahnya. Bilangannya mungkin kurang di tempat sempit.',
  ringBreak:
    'Cincin +{from} atau lebih tinggi haus semasa dipakai. Cincin yang rosak berfungsi sebagai +{broken}.',
  stackAdd: 'Tahap dua cincin jenis ini dijumlahkan. Dua +{one} menghasilkan {value}.',
  stackSatiety: 'Tahap dua cincin jenis ini dijumlahkan. Dua +{one} menghasilkan {value}.',
  stackMending: 'Tahap dua cincin jenis ini dijumlahkan. Dua +{one} menghasilkan {value}.',
  haste: 'Ia tidak mempercepat pengecasan tongkat sakti atau pertambahan lapar setiap giliran.',
  shadows:
    'Jadual ini untuk musuh sejauh {distance} petak yang dapat melihat anda dan tidak terbang. Musuh yang lebih dekat lebih mudah menyedari anda.',
  elementsSources: 'Sumber yang boleh ditahan:',
  fromAvalanche: 'di tengah; lebih rendah semakin jauh dari tengah',
  missileCharges: 'Cas ({wand})',
  missileAt: 'Kecederaan {wand} +{base}',
  battlemage: '{name}: bonus',
  disenchant:
    'Nyahsihir (hanya jika sudah dinaik taraf): {wand} dimusnahkan dan tahap satu tongkat sakti lain bertambah satu. Ia mengambil {turns}.',
  lightning:
    'Kilat melompat ke makhluk rawak di sebelah makhluk yang terkena, dan terus melompat selagi ada makhluk yang belum terkena dan kecederaan masih berbaki, semakin sedikit setiap kali. Anda juga boleh terkena. Makhluk yang berdiri di dalam air menerima kecederaan dua kali ganda, kecuali jika ia terbang. {ring} boleh menahannya.',
  disintegration:
    'Sinar menembusi semua makhluk di laluannya dalam jarak tembakan, dan setiap makhluk tambahan menjadikannya lebih kuat terhadap semua makhluk itu. Ia memusnahkan pintu dan papan tanda serta meratakan lalang. {ring} tidak mengubah jaraknya.',
  firebolt:
    'Ia juga menyalakan petak tempat ia jatuh dan petak mudah terbakar di sepanjang laluan. Kesan {burning} bertahan paling lama {turns}; kesan itu mungkin padam awal, dan air memadamkannya.',
  power:
    'Ia mengubah kecederaan, tempoh dan jarak kesan tongkat sakti (bukan cas atau pengecasan semula, bukan kecederaan jarak dekat, dan bukan jarak {wand}). Kesan tongkat sakti tidak pernah turun di bawah +{base}.',
  detection:
    'Memakainya melakukan carian sekali. Dengan dua cincin, hanya tahap positif yang lebih tinggi dikira, dan tahap negatif dijumlahkan.',
  haggler:
    'Harga kedai didarab dengan {factor}; harga jualan anda tidak berubah. Ia tidak boleh dinaik taraf dan tidak pernah rosak.',
  elements:
    'Menahan bukan bermakna kebal: apabila ia berlaku, pukulan sebanyak {amount} mata memberikan {damage} sahaja. Lajur tempoh hanya melibatkan sumber yang mengambil kira cincin ini, antaranya {list}. Tempoh tetap, seperti kelumpuhan daripada {avalanche}, tidak berubah.',
  allWands: 'Semua tongkat sakti',
  selfCondition: 'apabila kesan mengenai diri sendiri',
  searchRadius: 'Jejari carian dalam petak (semasa mencari dan berjalan)',
  noticeChance: 'Peluang bagi setiap petak tersembunyi semasa berjalan, berbanding tanpa cincin',
  herbalism:
    'Peluang setiap kali lalang dipijak. Cincin bertahap negatif menghentikan kedua-dua jatuhan, sama ada disumpah atau tidak; cincin disumpah yang bertahap positif masih menaikkan peluangnya. Sesetengah cabaran menghentikan jatuhan itu sama sekali.',
  grassWall: 'Petak lalang: mengena dinding panjang',
  grassTarget: 'Petak lalang: mengena makhluk di tempat lapang',
  selfZap:
    'Jika anda membidik dinding atau apa-apa yang tidak boleh anda masuki tepat di sebelah anda (bukan pintu tertutup), tembakan berhenti pada diri anda. Setiap tongkat sakti menyatakan kesannya.',
  selfHit: 'Jika membidik dinding bersebelahan: anda terkena sendiri.',
  selfLightning:
    'Jika membidik dinding bersebelahan: kilat mengena anda dan boleh terus melompat dari anda.',
  selfAvalanche:
    'Jika membidik dinding bersebelahan: batu jatuh di sekeliling anda dan mengena anda.',
  selfRegrowth:
    'Jika membidik dinding bersebelahan: sekiranya anda berdiri di atas lantai atau rumput, lalang tumbuh di bawah anda dan anda diakarkan.',
  selfTeleport: 'Jika membidik dinding bersebelahan: anda diteleportasikan ke tempat rawak.',
  selfAmok:
    'Jika membidik dinding bersebelahan: anda mendapat kesan {vertigo} (bukan kesan Mengamok) selama {turns}.',
  selfFlock: 'Jika membidik dinding bersebelahan: kambing biri-biri muncul di sekeliling anda.',
  selfBlink: 'Jika membidik dinding bersebelahan: anda kekal di tempat.',
  selfNothing: 'Jika membidik dinding bersebelahan: tiada apa berlaku, tetapi satu cas digunakan.',
  teleport: 'Naik taraf tidak mengubah kesan teleportasi.',
  wandBreak:
    'Hanya tongkat sakti yang dinaik taraf akan haus. Tongkat sakti yang rosak mengekalkan had casnya, tetapi kesannya, kecederaan jarak dekat dan kelajuan pengecasan semula ahli sihir kembali kepada +{base}; jarak {wand} kekal.',
  zapTime:
    'Menembak mengambil {turns}, walaupun tiada cas lagi (tiada apa berlaku ketika itu). Tembakan terus melepasi petak kosong sehingga terkena dinding atau sesuatu yang menghalang pandangan, seperti pintu tertutup atau lalang. Makhluk di laluan menghentikannya, kecuali {through}.',
  merge:
    'Gabung: dengan dua tongkat sakti jenis yang sama, tongkat yang padanya anda memilih Gabung habis digunakan dan tongkat yang anda pilih selepas itu mendapat tahap yang lebih tinggi antara kedua-duanya tambah satu. Cas yang berbaki dalam tongkat yang habis digunakan akan hilang. Ia mengambil {turns}.',
  battlemageRule:
    'Subkelas {name} yang memukul dengan tongkat sakti mula-mula mendapat satu cas (jika pukulan itu memberikan kecederaan dan tongkat sakti belum penuh), kemudian menambah kecederaan sebanyak cas semasa, jadi tiada tambahan jika zirah menyerap pukulan itu dan tiada cas. Dengan tongkat sakti yang penuh, kecederaan tambahan masih dikenakan dan tongkat sakti haus sedikit. Kecederaan tambahan paling banyak sama dengan had cas, jadi nilainya lebih tinggi bagi {wand}.',
  regrowth:
    'Lantai biasa di sepanjang laluan bertukar menjadi rumput. Lalang merebak dari tempat tembakan berhenti jika petak itu lantai atau rumput, dan sesiapa yang berdiri di dalamnya mendapat kesan {roots}. Banyaknya yang tumbuh bergantung pada dinding di sekeliling.',
  avalanche:
    'Batu jatuh di tempat tembakan berhenti dan mencederakan makhluk di kawasan itu, termasuk anda. Yang terselamat mungkin lumpuh selama {turns}; kecederaan seterusnya boleh menamatkannya awal. Kecederaan dan peluang lumpuh berkurang semakin jauh dari tengah. Setiap perangkap di kawasan itu dicetuskan dan lalang dipijak rata.',
  blink:
    'Anda bergerak sejauh tembakan itu, paling jauh mengikut jarak di bawah. Jika ada makhluk di laluan, anda berhenti di sebelahnya. Pendaratan boleh mencetuskan perangkap atau menjatuhkan anda ke dalam jurang.',
  reach:
    'Perangkap pada petak di sepanjang laluan dicetuskan, lalang dipijak rata, dan pintu terbuka tertutup. Makhluk pertama yang ditemui bertukar tempat dengan anda. Longgokan barang pertama menghentikan tembakan: barang yang terbiar di lantai datang kepada anda; peti, makam dan tulang manusia dibuka dari jauh; barang jualan, peti berkunci dan peti kristal dibiarkan.',
  satiety:
    'Pada +{stop}, lapar berhenti bertambah; jika jumlah tahap melebihinya, lapar berkurang semula. Sebaik sahaja anda kebuluran, cincin ini tidak berbuat apa-apa.',
  gasElectric: 'gas toksik, perangkap panahan kilat',
  ringShare:
    '{haggler} dan {thorns} tidak pernah muncul secara rawak. Setiap satu daripada {count} cincin lain membentuk {share} daripada cincin rawak.',
  ringLevels:
    'Cincin yang ditemui secara rawak ialah {goodLevels} ({good}), atau disumpah pada {badLevels} ({bad}). {haggler} dan {thorns} sentiasa +{fixed}. Ganjaran misi daripada {imp} lebih tinggi tetapi disumpah. Cincin yang disumpah tidak boleh ditanggalkan sehingga sumpahan itu dibatalkan, contohnya dengan {scroll}. Memakai cincin mengambil {turns}.',
  wandmakerWand:
    'Tongkat sakti yang diberikan oleh {wandmaker} satu tahap lebih tinggi daripada yang rawak.',
  cursedPrice:
    'Harga bagi tahap negatif ialah harga cincin yang disumpah; apabila sumpahan itu dibatalkan, harga jualannya {list}.',
  accuracyNote:
    'Angka itu didarab dengan nilai ketepatan anda, bukan peluang mengena: lihat {page}.',
  evasionNote:
    'Angka itu didarab dengan nilai pengelakan anda, bukan peluang mengelak: lihat {page}.',
  thorns:
    'Hanya serangan biasa dipantulkan: bahagian rawak daripada kecederaan yang tinggal selepas diserap zirah anda, {damage} bagi pukulan {amount} mata. Panahan kilat jarak jauh {shaman}, panahan {warlock}, renungan {eye} dan serangan jarak jauh {fist} tidak dipantulkan. Ia tidak boleh dinaik taraf dan tidak pernah rosak.',
  shopkeeper:
    '{shopkeeper} terus beredar sebaik sahaja menerima kecederaan atau apa-apa kesan, jadi berhati-hatilah dengan tongkat sakti yang mengena beberapa makhluk sekali gus.',
  effectNote:
    '{ring} menjadikan kesan tongkat sakti lebih kuat atau lebih lemah, kecuali teleportasi.',
  poison: 'Racun memberikan kecederaan setiap giliran, semakin sedikit apabila hampir tamat.',
  higher: 'Pada +{level}:',
  tableTop:
    'Jadual hanya menyenaraikan sehingga +{shown}; tahap yang lebih tinggi mengikut peraturan yang sama.',
  onlyFirst:
    'Memakai dua {power}, {elements} atau {herbalism} tidak menggandakan kesan: hanya satu berfungsi, biasanya yang dipakai dahulu. Jika cincin itu dinaik taraf atau rosak, cincin yang satu lagi mengambil alih.',
  teleportFails: 'Tiada apa-apa boleh diteleportasikan di {floors} atau aras terakhir.',
  startsWith: 'Kelas {hero} bermula dengan satu.',
  startsOnly: 'Kelas {hero} bermula dengan satu; ia tidak pernah muncul secara rawak.',
  foundRange: 'kira-kira {min}–{max}%, kira-kira {vault}% daripadanya di {room}',
  foundSame: 'kira-kira {max}%, kira-kira {vault}% daripadanya di {room}',
  meatOnly: 'hanya daripada {meat}',
} satisfies WikiTranslation<typeof en>;
