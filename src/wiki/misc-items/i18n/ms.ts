import type { WikiTranslation } from '../../core/translations';
import type { en } from './en';

export default {
  hunger:
    'Rasa lapar dikira pada awal permainan, kemudian setiap {interval} giliran ({rogue}: {rogueInterval}), dan setiap kiraan menambah {step}. Anda lapar apabila nilai lapar mencapai {hungry} dan kebuluran apabila mencapai {starving}. Semasa kebuluran, setiap kiraan mempunyai peluang {chance} untuk mengurangkan {damage} mata hayat.',
  eating: 'Memakan apa-apa makanan mengambil {eat} giliran.',
  seeds: {
    title: 'Benih dan tumbuhannya',
    use: 'Lontar benih, atau tanam di kaki anda (mengambil {turns} giliran), untuk menumbuhkan tumbuhannya. Tumbuhan yang baharu tumbuh tidak terus bertindak, walaupun di bawah makhluk atau di bawah anda: selepas itu mesti ada sesuatu yang memijak atau jatuh di petak tersebut. Tumbuhan bertindak sekali sahaja, apabila makhluk yang berjalan di atas tanah atau sesuatu item menyentuhnya, kemudian layu. Makhluk yang terapung dan terbang melepasinya tanpa mencetuskannya.',
    alchemy:
      'Masukkan sekurang-kurangnya tiga benih ke dalam {pot} untuk mendapat posyen. Peluang mendapat posyen rawak ialah satu dibahagi dengan jumlah benih ({random} jika tiga benih). Jika bukan posyen rawak, jenisnya dipilih mengikut nisbah bilangan setiap jenis benih yang anda masukkan.',
    grass:
      'Tanpa {ring}, memijak {grass} mempunyai peluang {chance} untuk menggugurkan benih rawak. Cincin yang dinaik taraf meningkatkan peluang ini. Dengan cincin yang merosot, benih dan embun tidak gugur. Tiada apa-apa gugur dalam cabaran “{noHerbalism}”.',
    warden:
      'Bagi {warden}, memijak tumbuhan memberikan kesan {barkskin} bernilai satu pertiga daripada hayat maksimum (dibundarkan ke bawah), dan tumbuhan yang layu mungkin meninggalkan benih ({seed}) atau titisan embun ({dew}). Memijak {grass} juga memberikan kesan {barkskin} dengan kekuatan yang sama.',
    common:
      'Harga jualan satu benih ialah {price} emas. Bagi benih rawak, peluang setiap jenis ialah {chance} (tidak sekali-kali {rotberry}), dan di setiap aras biasa peluang anda menemui sesuatu jenis tertentu ialah kira-kira {found}.',
    shop: '{shopkeeper} yang terkena api, hawa sejuk beku atau gas daripada tumbuhan akan beredar, dan barang jualannya lenyap.',
  },
  restores: 'Lapar dikurangkan',
  points: '{points} mata',
  warriorMage:
    'Memakan mana-mana makanan yang disenaraikan di sini juga memulihkan {heal} mata hayat {warrior} dan memberikan satu cas kepada setiap tongkat sakti {mage}.',
  perFloor:
    'Setiap aras biasa meletakkan satu makanan, dan peluang makanan itu daripada jenis ini ialah {chance}. Peluang menemuinya di atas dikira daripada banyak permainan yang dijana, jadi mungkin berbeza sedikit. Dalam cabaran “{noFood}”, makanan itu ditukar menjadi emas.',
  alchemy: 'Tiga benih ini dalam {pot} menghasilkan {potion} dengan peluang {chance}.',
  alchemyRotberry:
    'Satu benih ini bersama dua benih lain dalam {pot} menghasilkan {potion} dengan peluang {chance}. Ia item misi: jika direbus, misi itu tidak dapat diselesaikan.',
  startsWith: 'Setiap adiwira bermula dengan satu.',
  unsellable: 'Tidak boleh dijual: {list}.',
  kept: 'Dikekalkan apabila {ankh} menghidupkan anda semula: {list}.',
  poisonByDepth: 'Kecederaan daripada racun, mengikut aras:',
  poisonByHealth: 'Kecederaan daripada racun, mengikut hayat maksimum anda:',
  head: {
    effect: 'Apa yang berlaku',
    maxHealth: 'Hayat maksimum',
    pile: 'Emas dalam longgokan',
    healed: 'Hayat dipulihkan',
    drops: 'Titisan dalam bebuli',
    healedShare: 'Dipulihkan (daripada hayat maksimum)',
    class: 'Kelas',
    ways: 'Pilih salah satu',
  },
  effect: {
    turns: '{buff} {turns}',
    nothing: 'Tiada kesan lain',
    upTo: '{buff}, paling lama {turns}',
    heal: 'Memulihkan {percent} daripada hayat maksimum',
    cure: 'Menamatkan kesan {list}',
    barkskin: '{buff} (kekuatan {percent} daripada hayat maksimum, berkurang setiap giliran)',
  },
  rules: 'Peraturan umum',
  found: {
    normal: 'aras biasa',
    depth: 'aras {list}',
    depths: 'aras {list}',
    others: 'aras lain',
    about: '{where}, kira-kira {chance}',
    sure: '{where}, sentiasa ada',
  },
  bagSlot: 'Beg itu sendiri mengambil satu slot dalam beg galas anda.',
  slots: 'Slot',
  holds: 'Boleh menyimpan: {list}.',
  byHealthPoison: 'lebih lama jika hayat maksimum lebih tinggi',
  byHealthBarkskin: 'kekuatan kesan bergantung pada hayat maksimum',
  byDepth: 'lebih lama di aras yang lebih dalam',
  bombSurvivor: 'jika terselamat daripada letupan',
  tomeFury: 'memilih berserker ketika cedera parah',
  untilMoved: 'selagi tidak bergerak',
  wardenAnyPlant: 'pelindung memijak mana-mana tumbuhan',
  ChargrilledMeat: {
    '1': 'Diperbuat daripada {meat} yang terbakar: daging yang terletak dalam api pasti masak. Semasa anda mendapat kesan {burning}, setiap giliran satu barang dalam beg galas anda (bukan yang disimpan di dalam beg) dipilih secara rawak, dan daging itu hanya masak jika ia yang terpilih.',
  },
  OverpricedRation: {
    '1': 'Dalam cabaran “{noFood}”, kedai menawarkan emas sebagai gantinya.',
  },
  FrozenCarpaccio: {
    '1': 'Diperbuat daripada {meat} yang dibekukan: daging yang terletak dalam hawa sejuk beku pasti membeku. Apabila anda mendapat kesan {frost}, satu barang dalam beg galas anda (bukan yang disimpan di dalam beg) dipilih secara rawak, dan daging itu hanya membeku jika ia yang terpilih.',
  },
  MysteryMeat: {
    '1': 'Memakannya mentah mungkin memudaratkan anda. Membakarnya menghasilkan {grilled} dan membekukannya menghasilkan {carpaccio}; kedua-duanya tidak memudaratkan.',
  },
  Firebloom: {
    Seed: {
      '1': 'Membakar petaknya, lalu makhluk di situ mendapat kesan {burning} paling lama {burnTurns} giliran. Api merebak ke benda yang boleh terbakar.',
    },
  },
  Icecap: {
    Seed: {
      '1': 'Membekukan petaknya dan petak di sekelilingnya yang tidak menghalang pandangan (paling banyak {cells} petak): makhluk di situ mendapat kesan {frost} selama {frostTurns} giliran, atau sehingga menerima kecederaan. Ia juga memadamkan api dan mengubah {meat} di atas lantai menjadi {carpaccio}.',
    },
  },
  Sorrowmoss: {
    Seed: {
      '1': 'Makhluk yang memijaknya mendapat kesan {poisoned}. Item hanya menyebabkannya layu.',
    },
  },
  Dreamweed: {
    Seed: {
      '1': 'Apabila makhluk memijaknya, ia melepaskan awan gas yang merebak; sesiapa di dalamnya mendapat kesan {vertigo} selama {vertigoTurns} giliran. Item tidak mencetuskan awan itu.',
    },
  },
  Sungrass: {
    Seed: {
      '1': 'Makhluk yang memijaknya mendapat kesan {herbal}: hayat pulih sebanyak {healPercent} daripada hayat maksimum setiap {every} giliran, sehingga ia bergerak atau hayatnya penuh.',
    },
  },
  Earthroot: {
    Seed: {
      '1': 'Makhluk yang memijaknya mendapat kesan {herbalArmor} yang kekal selagi ia tidak bergerak. Bagi adiwira, kesan ini menyerap kecederaan serangan, jumlahnya paling banyak {blockPercent} daripada hayat maksimum; ia tidak menahan racun atau api, dan tidak berkesan pada raksasa.',
    },
  },
  Fadeleaf: {
    Seed: {
      '1': 'Memindahkan makhluk yang memijaknya ke tempat rawak di aras yang sama. Ia juga berkesan pada raksasa.',
      '2': 'Tiada apa-apa dipindahkan di {floor5}, {floor10}, {floor15}, {floor20}, {floor21}, {floor25} atau aras terakhir.',
    },
  },
  Rotberry: {
    Seed: {
      '1': 'Item misi untuk {wandmaker}: bawa benih ini kembali untuk ditukar dengan tongkat sakti. Apabila anda mengambilnya, semua raksasa di aras itu datang ke arah anda.',
      '2': 'Tumbuhan yang sudah tumbuh melepaskan gas toksik, menggugurkan benihnya semula, dan makhluk yang menyentuhnya mendapat kesan {roots} selama {rootsTurns} giliran.',
    },
  },
  IronKey: {
    '1': 'Membuka pintu terkunci di aras tempat ia ditemui. Ia berada di aras yang sama dengan pintu {vault}, {library}, {laboratory}, {crypt}, {treasury}, {statue} atau {armory}; kunci di {pit} ada dalam tulang manusia dan membolehkan anda keluar.',
    '2': 'Pintu gelanggang bos di {floor10} juga terkunci; kuncinya ada dalam peti di bilik sebelum gelanggang itu.',
  },
  GoldenKey: {
    '1': 'Membuka peti berkunci atau peti kristal di aras yang sama. Kunci ini hanya ada apabila {vault} mempunyai peti berkunci atau peti kristal; sesetengah bilik kebal hanya meletakkan hadiahnya di atas kekaki. Jika ada dua peti kristal, kuncinya tetap satu sahaja, jadi anda mendapat isi salah satu daripadanya.',
  },
  SkeletonKey: {
    '1': 'Dijatuhkan oleh bos; membuka jalan turun yang terkunci di aras bos.',
  },
  Keyring: {
    '1': 'Kunci masuk ke dalamnya dengan sendirinya.',
    '2': 'Apabila {ankh} menghidupkan anda semula, gelang kunci dan semua kunci di dalamnya hilang.',
  },
  ScrollHolder: {
    '1': 'Skrol di dalamnya tidak akan terbakar apabila anda terbakar.',
    '2': 'Dalam cabaran “{noScrolls}”, kedai menawarkan emas sebagai gantinya.',
  },
  SeedPouch: {
    '1': 'Apabila dibeli, benih yang sudah anda bawa dipindahkan ke dalamnya, dan benih baharu masuk ke situ dengan sendirinya.',
    '2': 'Dalam cabaran “{noHerbalism}”, kedai menawarkan emas sebagai gantinya.',
  },
  WandHolster: {
    '1': 'Tongkat sakti di dalamnya tetap dicas semula.',
  },
  CorpseDust: {
    '1': 'Dikehendaki oleh {wandmaker}, yang memberikan salah satu daripada dua tongkat sakti sebagai tukaran. Ia berada dalam tulang manusia di aras itu.',
    '2': 'Ia disumpah: membuka tulang manusia yang mengandunginya melepaskan {wraith}. Jika tiada ruang untuk ia muncul, anda kehilangan {curseDamage} daripada hayat semasa anda.',
  },
  PhantomFish: {
    '1': 'Dikehendaki oleh {wandmaker}, yang memberikan salah satu daripada dua tongkat sakti sebagai tukaran. Ia tersembunyi dalam air di aras itu.',
    '2': 'Anda boleh memakannya untuk mendapat kesan {invisibility} selama {invisibilityTurns} giliran, tetapi selepas itu ia tiada lagi.',
  },
  DriedRose: {
    '1': 'Dikehendaki oleh {ghost}, yang memberikan senjata atau zirah sebagai tukaran. Selepas anda menerima misi itu, ia dijatuhkan oleh salah satu {rat}, {gnoll} atau {crab} yang anda bunuh di aras itu, selewat-lewatnya pada bunuhan ke-{maxKills}.',
  },
  RatSkull: {
    '1': 'Dikehendaki oleh {ghost}, yang memberikan senjata atau zirah sebagai tukaran. Selepas anda menerima misi itu, membunuh {rat}, {gnoll} atau {crab} di aras itu akan memunculkan {fetidRat}, yang menjatuhkan tengkorak ini.',
  },
  Pickaxe: {
    '1': '{blacksmith} meminjamkannya untuk misinya dan mengambilnya semula. Ia melombong emas gelap daripada telerang di dinding gua; melombong mengambil {mineTurns} giliran (termasuk mengutip emas) dan menambah rasa lapar sebanyak {mineHunger}.',
    '2': 'Apabila digunakan sebagai senjata, ia memberikan {damage} mata kecederaan dan memerlukan {strength} mata kekuatan. Versi lain misi itu meminta anda menodainya dengan darah dengan membunuh {bat} menggunakannya.',
  },
  DarkGold: {
    '1': 'Apabila {blacksmith} meminta emas gelap, bawa {wanted} bijih dan {pickaxe}. Semuanya diambil, termasuk yang berlebihan. Sebagai balasan, {blacksmith} menempa semula sekali: anda memilih dua item daripada jenis yang sama, item yang tahapnya lebih tinggi dinaik taraf dan yang satu lagi hilang. Kedua-duanya mesti sudah dikenal pasti, tidak disumpah dan tidak merosot.',
  },
  DwarfToken: {
    '1': 'Selepas anda menerima misi {imp}, token ini dijatuhkan oleh {golem} atau {monk}, mengikut yang disebutnya. Bawa {golems} token untuk misi {golem} atau {monks} token untuk misi {monk}.',
    '2': 'Ganjarannya ialah cincin +{rewardLow} atau +{rewardHigh} yang disumpah. Hanya satu token diambil; yang lain kekal pada anda.',
  },
  Amulet: {
    '1': 'Ia berada di {lastFloor}. Selepas mengambilnya, anda boleh menamatkan permainan melalui item itu, atau naik semula dan keluar melalui tangga di aras pertama.',
  },
  Ankh: {
    '1': 'Apabila anda hampir mati, {vial} yang penuh diminum dahulu; jika tidak, anda ditanya sama ada mahu menggunakan {ankh}. Anda hidup semula dengan hayat penuh dan rasa lapar kembali sifar, serta mengekalkan item yang dipakai, item misi dan item istimewa yang lain (tetapi bukan {rotberry}). Semua yang lain hilang: semua emas, kemajuan anda ke tahap seterusnya, dan semua beg anda berserta isinya, jadi kunci dalam {keyring} turut hilang. Sumpahan pada item yang dipakai dibatalkan.',
    '2': 'Di aras biasa, anda kembali di pintu masuknya dan raksasanya ditetapkan semula. Kunci yang hilang bersama {keyring} tidak muncul lagi, jadi pintu dan peti di aras ini yang memerlukannya kekal tertutup. Di aras bos, seluruh aras dibina semula dan anda bermula di pintu masuknya.',
  },
  ArmorKit: {
    '1': 'Dijatuhkan oleh {king}. Menggunakannya mengambil {useTurns} giliran. Zirah kelas yang baharu mengekalkan keperluan kekuatan, nilai zirah dan glif zirah lama, serta boleh menggunakan keupayaan zirah kelas anda.',
    '2': 'Nilai zirah disalin seperti keadaannya pada saat itu: jika digunakan pada zirah yang rosak, zirah kelas kekal dengan nilai yang sudah berkurang untuk selamanya. Baiki zirah itu dahulu.',
  },
  Bomb: {
    '1': 'Meletup di tempat ia mendarat, mencederakan apa yang ada di petak itu dan petak di sekelilingnya, termasuk anda, serta memusnahkan benda yang boleh terbakar. Yang cedera tetapi tidak mati mendapat kesan {paralysis} selama {paralysisTurns} giliran. Zirah mengurangkan kecederaan, dan jika kesemuanya diserap, kesan {paralysis} juga dapat dielakkan. {shopkeeper} yang terkena letupan akan beredar dan barang jualannya lenyap.',
    '2': 'Ditemui sebanyak {quantity} sekali gus.',
    '3': 'Anda boleh menemuinya di {armory}, dan ia juga muncul antara item rawak di aras biasa (di atas lantai atau dalam peti). Kecederaan di bawah ialah terhadap makhluk tanpa zirah.',
  },
  Dewdrop: {
    '1': 'Dikutip dengan berjalan di atasnya dan terus digunakan: ia memulihkan hayat anda. Jika hayat anda penuh dan anda membawa {vial} yang masih ada ruang, ia masuk ke dalam bebuli itu.',
  },
  DewVial: {
    '1': 'Tepat satu muncul dalam setiap permainan, terletak di atas lantai di salah satu aras dari {firstFloor} hingga {vialFloor}. Ia memuatkan {size} titisan; meminumnya mengambil {useTurns} giliran dan mengosongkannya, dan semakin banyak titisan, semakin besar pemulihan daripada setiap titisan. Apabila penuh, ia diminum secara automatik ketika anda hampir mati.',
    '2': 'Jumlah hayat yang dipulihkan dibundarkan ke atas.',
  },
  Gold: {
    '1': 'Ditambah ke dalam wang anda apabila dikutip. Dibelanjakan di kedai.',
  },
  Honeypot: {
    '1': 'Lontar atau pecahkannya untuk melepaskan {bee} yang melawan raksasa bagi pihak anda. Ia kehilangan satu mata hayat setiap kali bertindak, jadi ia tidak bertahan lama.',
    '2': 'Ada peluang {inGarden} untuk {garden} mempunyai satu. Ia juga muncul antara item rawak di aras biasa (di atas lantai atau dalam peti).',
  },
  LloydsBeacon: {
    '1': 'Mula-mula tetapkan suar untuk menandakan tempat anda berdiri, yang mengambil {useTurns} giliran; kemudian anda boleh kembali ke tempat itu, walaupun dari aras lain. Selepas kembali, tanda itu dipadamkan dan suar boleh ditetapkan semula.',
    '2': 'Ia tidak berfungsi di aras bos, atau apabila ada makhluk di petak bersebelahan anda.',
  },
  TomeOfMastery: {
    '1': 'Membacanya memberikan subkelas kepada adiwira anda dan mengambil {turns} giliran; anda tidak boleh membaca semasa buta. Buku kedua membolehkan anda bertukar kepada subkelas yang satu lagi.',
    '2': 'Adiwira yang sudah memperoleh lencana kepakaran kelasnya bermula dengan satu. {tengu} juga menjatuhkan satu, kecuali jika anda mempunyai lencana itu dan belum memilih subkelas.',
    '3': 'Jika anda memilih {berserker} ketika hayat anda {furyBelow} atau kurang, anda terus mendapat kesan keberangan.',
  },
  Torch: {
    '1': 'Menyalakannya mengambil {useTurns} giliran dan memberikan kesan {light} selama {lightTurns} giliran: anda dapat melihat sejauh sekurang-kurangnya {viewDistance} petak. Ini penting di Balai Setan, tempat jarak penglihatan anda semakin pendek apabila anda turun lebih dalam. Satu obor terletak di setiap arasnya, kecuali aras kedai dan aras bos.',
  },
  Weightstone: {
    '1': 'Gunakannya pada senjata jarak dekat atau boomerang, yang mengambil {useTurns} giliran, dan pilih: ketepatan bertambah {accuracy}, atau masa setiap serangan berkurang {delay}. Ia juga memulihkan ketahanan senjata, dan pilihan baharu menggantikan pilihan lama.',
  },
  grassDew:
    'Tanpa {ring}, memijak {grass} mempunyai peluang {chance} untuk menggugurkan titisan embun. Cincin yang dinaik taraf meningkatkan peluang ini; dengan cincin yang merosot, tiada apa-apa gugur. Dalam cabaran “{noHerbalism}” juga tiada apa-apa gugur.',
} satisfies WikiTranslation<typeof en>;
