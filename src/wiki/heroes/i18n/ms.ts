import type { WikiTranslation } from '../../core/translations';
import type { en } from './en';

export default {
  compare: 'Empat kelas',
  classColumn: 'Kelas',
  health: 'Hayat',
  strength: 'Kekuatan',
  weapon: 'Senjata',
  carried: 'Turut dibawa',
  quickslot: 'Slot pantas',
  known: 'Dikenal pasti sejak awal',
  unlock: 'Buka kunci',
  none: 'tiada',
  always: 'sedia terbuka',
  unlockShort: 'selepas membunuh {boss}',
  quantity: '{item} × {n}',
  common:
    'Setiap kelas juga bermula dengan {armor} (sudah dipakai), {food} dan {keyring}. Semua kelengkapan permulaan sudah dikenal pasti.',
  unlockHuntress:
    '{huntress} dikunci sehingga {boss} (aras {depth}) dibunuh sekali, dalam mana-mana permainan dengan mana-mana kelas.',
  traits: 'Ciri kelas',
  quoted: '“{text}”',
  warrior1: 'Kekuatan permulaan ialah {str}; kelas lain bermula dengan {base}.',
  warrior2: '{sword} boleh ditempa semula: lihat {upgrading}.',
  warrior3:
    'Semasa melontar, ketepatan dikira seolah-olah senjata itu memerlukan {points} mata kekuatan lebih banyak. Kecederaan dan masa lontaran tidak terjejas.',
  warrior4: 'Memakan apa-apa makanan juga memulihkan paling banyak {heal} mata hayat.',
  warrior5: '{potion} sudah dikenal pasti sejak awal.',
  mage1: '{wand} boleh dinyahsihir: lihat {upgrading}.',
  mage2:
    'Bagi ahli sihir, hanya tongkat sakti yang sudah dinaik taraf dicas semula dengan lebih pantas: masa untuk satu cas ialah {base} giliran dibahagi dengan punca kuasa dua bagi (tahap tongkat sakti tambah satu). Tongkat sakti yang belum dinaik taraf, termasuk tongkat sakti permulaan, dicas semula sama pantas seperti bagi kelas lain, walaupun teks permainan tidak menyebutnya. Tongkat sakti yang rosak dikira belum dinaik taraf.',
  chargeLevel: 'Tahap tongkat sakti',
  chargeMage: 'Ahli sihir: giliran setiap cas',
  chargeOther: 'Kelas lain',
  mage3:
    'Memakan apa-apa makanan memulihkan {charge} cas kepada setiap tongkat sakti yang anda bawa, sama ada yang dipakai atau yang disimpan dalam beg galas.',
  mage4:
    'Hanya ahli sihir boleh memakai tongkat sakti sebagai senjata. Tiada keperluan kekuatan; lihat {wands} untuk kecederaan jarak dekatnya.',
  mage5: '{scroll} sudah dikenal pasti sejak awal.',
  rogue1: 'Cincin permulaan ialah {ring} +{level}, sudah dipakai.',
  rogue2: 'Memakai cincin yang jenisnya belum diketahui akan mendedahkan jenisnya, bukan tahapnya.',
  rogue3:
    'Setiap mata kekuatan yang melebihi keperluan zirah yang dipakai menambah {bonus} pengelakan. Ini berlaku dengan apa-apa zirah; zirah yang lebih ringan cuma meninggalkan lebih banyak lebihan kekuatan. Teks permainan hanya menyebut zirah ringan.',
  rogue4:
    'Peluang untuk menyedari petak tersembunyi semasa berjalan lebih tinggi: {low} pada tahap {first} dan {high} mulai tahap {last}, berbanding {otherLow} dan {otherHigh} bagi kelas lain. Selepas permainan tersimpan dimuatkan, peluang dikira seolah-olah pada tahap {first}; lihat {noticing}.',
  rogue5:
    'Rasa lapar bertambah sekali setiap {rogue} giliran, bukannya setiap {other} giliran. Lihat {hunger}.',
  rogue6: '{scroll} sudah dikenal pasti sejak awal.',
  huntress1: 'Hayat permulaan ialah {health}, bukannya {base}.',
  huntress2:
    '{boomerang} kembali selepas dilontar dan, tidak seperti senjata lontar lain, boleh dinaik taraf.',
  huntress3:
    'Lebihan kekuatan menambah kecederaan senjata lontar, bukan senjata jarak dekat, terbalik daripada kelas lain. Semasa melontar, ketepatan dan kelajuan juga dikira seolah-olah senjata itu memerlukan {points} mata kekuatan lebih sedikit.',
  huntress4:
    'Titisan embun memulihkan {extra} mata hayat lebih banyak: {near} di aras {first} hingga {every} dan {far} mulai aras {from}, manakala kelas lain mendapat {otherNear} dan {otherFar}.',
  huntress5:
    'Raksasa yang berada tepat {distance} petak jauhnya kelihatan walaupun di sebalik dinding.',
  throwEquip:
    '{rogue} dan {huntress} juga boleh memakai senjata lontar di slot senjata; kelas lain tidak boleh.',
  armorTitle: 'Keupayaan zirah kelas',
  armorFrom: 'Keupayaan ini datang daripada {armor}.',
  subclassTitle: 'Subkelas dan Buku Besar Kepakaran',
  tomeWhere:
    'Subkelas diperoleh dengan membaca {tome}; setiap kelas mempunyai dua pilihan. {tengu}, bos aras {depth}, menjatuhkannya, dengan pengecualian di bawah.',
  tomeBadge:
    'Mengambil buku itu buat kali pertama memberikan lencana kepakaran bagi kelas tersebut.',
  choices: 'Subkelas: {first}, {second}.',
  gladiator:
    'Hanya pukulan dengan senjata jarak dekat dikira (bukan tangan kosong, tongkat sakti atau senjata lontar). Mulai pukulan ke-{from} dalam satu kombo, setiap pukulan menambah sebahagian daripada kecederaannya selepas ditolak zirah: {bonus} pada mulanya, {step} lagi bagi setiap pukulan seterusnya. Kombo terputus jika pukulan seterusnya datang terlalu lewat. Lihat {combo}.',
  berserkerFury:
    'Selepas kehilangan hayat, jika hayat yang tinggal ialah {share} daripada maksimum atau kurang, anda mendapat kesan {fury}: kecederaan × {factor}, sama ada dengan senjata jarak dekat, tangan kosong atau senjata lontar, sehingga hayat melebihi {share} semula. Anda juga mendapatnya jika anda memilih subkelas ini ketika hayat {share} atau kurang, atau jika hayat yang dibayar untuk lompatan adiwira meninggalkan anda pada paras itu.',
  berserkerSpeed:
    'Apabila sekurang-kurangnya {from} makhluk berada di petak sekeliling, termasuk kawan (teks permainan menyebut musuh), serangan jarak dekat lebih pantas: masanya berkurang {two} dengan {from} makhluk, {each} lagi bagi setiap tambahan seorang, dan berkurang {eight} apabila kesemua lapan petak penuh. Lontaran tidak terjejas. Lihat {speed}.',
  warlock:
    'Tercetus setiap kali anda memperoleh pengalaman, termasuk daripada {experience}; teks permainan menyebut selepas membunuh musuh, tetapi bunuhan yang tidak memberikan pengalaman tidak memberikan apa-apa. Ia memulihkan {min} mata hayat di aras {first} hingga {every}, {step} lagi bagi setiap {every} aras selepas itu, {max} mulai aras {from}, dan mengundurkan rasa lapar sebanyak {hunger} giliran.',
  battlemage:
    'Memerlukan tongkat sakti di slot senjata. Pukulan yang memberikan kecederaan mula-mula memulihkan {charge} cas kepada tongkat sakti itu, kemudian menambah bilangan cas semasanya kepada kecederaan: mulai {empty} dengan tongkat sakti kosong sehingga cas maksimumnya ({cap} untuk tongkat sakti permulaan, paling banyak {most} selepas naik taraf). Tongkat sakti yang penuh tidak mendapat cas dan, jika sudah dinaik taraf, kehilangan satu mata ketahanan.',
  battlemageMark: 'Lontaran yang mengena turut menandakan sasaran, seperti {sniper}.',
  assassin:
    'Serangan jarak dekat (termasuk tangan kosong) dan senjata lontar memberikan kecederaan tambahan kepada raksasa yang belum menyedari kehadiran anda, dan pukulan yang lebih kuat boleh menambah lebih banyak: contohnya, pukulan yang sepatutnya memberikan {damage} mata kecederaan mendapat tambahan {min} hingga {max} mata. Tembakan tongkat sakti tidak mendapat bonus, dan {exempt} tidak menerima kecederaan tambahan ini. Lihat {surprise}.',
  freerunnerSpeed:
    'Selagi anda tidak kebuluran dan kekuatan anda cukup untuk zirah yang dipakai, anda bergerak pada {speed} kali kelajuan biasa.',
  freerunnerEvasion:
    'Dengan syarat yang sama, pengelakan × {evasion} semasa anda sedang menuju ke sesuatu tempat, termasuk berjalan untuk menyerang atau mengambil sesuatu. Terkena pukulan menghentikan perjalanan, dan bonus ini hilang sehingga anda berjalan semula. Anda tidak mendapat bonus jika berdiri diam atau menyerang dari tempat anda berada.',
  sniper:
    'Senjata lontar mengabaikan zirah sasaran. Lontaran yang mengena menandakan sasaran selama {mark} kali masa serangan biasa senjata itu; jika lontaran anda yang seterusnya ditujukan kepada sasaran bertanda itu, ia mengambil {half} daripada masa biasa. Lontaran anda yang seterusnya ke arah mana-mana makhluk menghabiskan tanda lama. Serangan jarak dekat, termasuk bilah spektrum, tidak mendapat apa-apa.',
  wardenBark:
    'Melangkah ke dalam lalang atau memijak tumbuhan memberikan kesan {barkskin} sebanyak satu pertiga daripada hayat maksimum anda (dibundarkan ke bawah); ia menambah zirah dan berkurang satu setiap giliran.',
  wardenLoot:
    'Setiap kali tumbuhan dicetuskan, oleh sesiapa atau apa sahaja, ia mungkin meninggalkan benih ({seed}) dan titisan embun ({dew}). Lalang tidak memberikan apa-apa tambahan.',
  allTitle: 'Sama bagi semua adiwira',
  growth:
    'Setiap tahap menambah hayat maksimum, ketepatan dan pengelakan, bukan kekuatan. Untuk jumlahnya dan pengalaman yang diperlukan bagi setiap tahap, lihat {levels}.',
  cap: 'Tiada had tahap. Setelah anda melebihi tahap {limit}, tiada raksasa memberikan pengalaman lagi; {experience} masih meningkatkan tahap anda.',
  searching:
    'Mencari memeriksa petak dalam jarak paling jauh {distance} petak dan sentiasa menemui apa yang tersembunyi di situ. Ia mengambil {turns} giliran jika tiada apa-apa ditemui; apabila ada yang ditemui, ia mungkin mengambil {long} giliran: peluangnya {low} pada tahap {first} dan {high} mulai tahap {last} ({rogueLow} dan {rogueHigh} bagi {rogue}). {ring} mengubah jarak itu. Tentang menyedari sesuatu semasa berjalan: {noticing}.',
  regeneration:
    'Anda memulihkan {health} mata hayat setiap {turns} giliran kecuali jika kebuluran. Lihat {regen}.',
  strengthLinks: 'Kekuatan: {potion} meningkatkannya; lihat {short} dan {damage}.',
  lowStrength: 'kekuatan tidak mencukupi',
  spareStrength: 'kecederaan anda',
  comboLink: 'jadual kombo',
  armorShared: 'Sama bagi semua keupayaan zirah kelas',
  armorKit: 'Zirah kelas dibuat dengan {kit} yang dijatuhkan oleh {king} di aras {depth}.',
  upgradingSection: '“Menaik taraf item”',
  noticingSection: '“Menyedari benda tersembunyi”',
  levelsSection: '“Pengalaman dan tahap adiwira”',
  wandsLink: 'halaman tongkat sakti',
} satisfies WikiTranslation<typeof en>;
