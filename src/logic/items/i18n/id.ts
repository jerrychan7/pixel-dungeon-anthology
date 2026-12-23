// Bahasa Indonesia（印尼语）。取自 pd.ignore 下的 shattered-pixel-dungeon（提交 0fbf411d7）、remixed-dungeon（提交 b2a2e03d4），均为 GPLv3；
// 其余自译，未经母语者审校。每一条取自哪里见同目录的 id.sources.ts。2026-12-24 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Item: {
    packFull: 'Tas punggungmu terlalu penuh untuk {item}',
    throwPrompt: 'Pilih arah lemparan',
    broken: '{item} milikmu rusak karena terlalu sering dipakai.',
    goingToBreak: '{item} milikmu akan segera rusak karena terlalu sering dipakai.',
  },
  Amulet: {
    name: 'Jimat Yendor',
    info: 'Jimat Yendor adalah artefak paling sakti yang pernah dikenal, asal-usulnya tidak diketahui. Konon jimat ini bisa mengabulkan keinginan apa pun jika tekad pemiliknya cukup kuat untuk "membujuknya".',
  },
  Ankh: {
    name: 'Ankh',
    info: 'Lambang keabadian kuno ini memberi kemampuan untuk hidup kembali setelah mati. Saat bangkit, semua barang yang tidak dipakai akan hilang.',
  },
  ArmorKit: {
    selectArmor: 'Pilih zirah untuk ditingkatkan',
    upgraded: 'kamu memakai perangkat zirah untuk meningkatkan {item} milikmu',
    name: 'perangkat zirah',
    info: 'Dengan perangkat berisi alat dan bahan kecil ini, siapa pun bisa mengubah zirah apa saja menjadi "zirah epik", yang mempertahankan semua sifat zirah aslinya sekaligus memberi pemakainya kemampuan khusus sesuai kelasnya. Tidak perlu keahlian menjahit, mengolah kulit, atau menempa.',
  },
  Bomb: {
    name: 'bom',
    killed: 'Kamu membunuh dirimu sendiri dengan bom...',
    info: 'Bom yang relatif kecil, berisi serbuk mesiu hitam. Praktisnya, sumbunya menyala sendiri saat bom dilemparkan.',
  },
  DewVial: {
    autoDrink: 'Isi botol embun dihabiskan untuk menyembuhkan lukamu.',
    collected: 'Kamu menampung setetes embun ke dalam botol embun.',
    full: 'Botol embunmu penuh!',
    empty: 'Botol embunmu kosong!',
    name: 'botol embun',
    info: 'Kamu bisa menyimpan kelebihan embun di wadah mungil ini untuk diminum nanti. Jika botolnya penuh, embun itu akan otomatis diminum saat nyawamu terancam.',
  },
  Dewdrop: {
    name: 'tetesan embun',
    info: 'Setetes embun sebening kristal.',
  },
  EquipableItem: {
    unequipCursed: 'Kamu tidak bisa melepaskan {item} yang terkutuk!',
  },
  Gold: {
    name: 'emas',
    collect: 'Kumpulkan koin emas untuk dibelanjakan di toko nanti.',
    pile: 'Setumpuk {amount} koin emas. {hint}',
    one: 'Satu koin emas. {hint}',
  },
  Heap: {
    mimic: 'Ini adalah mimik!',
  },
  Honeypot: {
    name: 'pot madu',
    info: 'Madu di pot kecil ini tidak banyak, tetapi ada lebah emas di dalamnya yang tidak mau pergi.',
  },
  KindOfWeapon: {
    equipCursed: 'kamu meringis saat genggamanmu tanpa sadar mengencang pada {item} milikmu',
  },
  LloydsBeacon: {
    preventing: 'Aura sihir kuat di tempat ini mencegahmu memakai suar Lloyd!',
    creatures: 'Aura batin makhluk di sekitarmu membuatmu tidak bisa memakai suar Lloyd saat ini.',
    set: 'Suar Lloyd berhasil dipasang di tempatmu sekarang; kini kamu bisa kembali ke sini kapan saja.',
    info: 'Suar Lloyd adalah alat sihir rumit yang memungkinkanmu kembali ke tempat yang pernah kamu kunjungi.',
    setAt: '\n\nSuar ini dipasang di suatu tempat di lantai {depth} Pixel Dungeon.',
    name: 'suar Lloyd',
  },
  TomeOfMastery: {
    blinded: 'Kamu tidak bisa membaca saat buta',
    mastery: 'Jalan mana yang akan kamu tempuh?',
    decideLater: 'Kuputuskan nanti',
    remastery: 'Mau beralih spesialisasi ke {way}?',
    ok: 'Ya, aku mau beralih',
    maybeLater: 'Mungkin nanti',
    remasteryName: 'Buku Penguasaan Ulang',
    name: 'Buku tentang Penguasaan',
    info: 'Buku bersampul kulit usang ini tidak begitu tebal, tetapi entah mengapa kamu merasa bisa belajar banyak darinya. Ingat, membacanya mungkin memerlukan waktu.',
    chosen: 'Kamu telah memilih jalan {way}!',
  },
  Torch: {
    name: 'obor',
    info: 'Barang yang mutlak diperlukan di Aula Iblis, yang terkenal remang-remang.',
  },
  Weightstone: {
    selectWeapon: 'Pilih senjata untuk diseimbangkan',
    fast: 'kamu menyeimbangkan {item} milikmu agar lebih cepat',
    accurate: 'kamu menyeimbangkan {item} milikmu agar lebih akurat',
    choice: 'Bagaimana kamu ingin menyeimbangkan {item} milikmu?',
    forSpeed: 'Untuk kecepatan',
    forAccuracy: 'Untuk akurasi',
    cancel: 'Tidak jadi',
    name: 'pemberat',
    info: 'Dengan batu pemberat, kamu bisa menyeimbangkan senjata jarak dekatmu untuk menambah kecepatan atau akurasinya.',
  },
  Trade: {
    sale: 'DIJUAL: {item} - {price}g',
    buy: 'Beli dengan harga {price}g',
    sell: 'Jual untuk {price}g',
    sellOne: 'Jual 1 untuk {price}g',
    sellAll: 'Jual semua untuk {price}g',
    cancel: 'Tidak jadi',
    sold: 'Kamu telah menjual {item} milikmu seharga {price}g',
    bought: 'Kamu telah membeli {item} seharga {price}g',
    selectItem: 'Pilih barang untuk dijual',
  },
} satisfies Translation<typeof en, 'id'>;
