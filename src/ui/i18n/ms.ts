// Bahasa Melayu（马来语）。取自 pd.ignore 下的 remixed-dungeon（提交 b2a2e03d4），均为 GPLv3；
// 其余自译，未经母语者审校。每一条取自哪里见同目录的 ms.sources.ts。2026-12-24 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  ActionLabel: {
    drink: 'MINUM',
    drop: 'LEPASKAN',
    throw: 'LONTAR',
    endTheGame: 'TAMATKAN',
    apply: 'GUNA',
    equip: 'PAKAI',
    unequip: 'TANGGALKAN',
    shatter: 'PECAHKAN',
    set: 'TETAPKAN',
    return: 'KEMBALI',
    read: 'BACA',
    light: 'NYALAKAN',
    spectralBlades: 'BILAH SPEKTRUM',
    moltenEarth: 'TANAH LEBUR',
    smokeBomb: 'BOM ASAP',
    heroicLeap: 'LOMPATAN ADIWIRA',
    open: 'BUKA',
    eat: 'MAKAN',
    mine: 'MELOMBONG',
    zap: 'TEMBAK',
    merge: 'GABUNG',
    disenchant: 'NYAHSIHIR',
    reforge: 'TEMPA SEMULA',
    plant: 'TANAM',
  },
  About: {
    sourceCode: 'Kod sumber edisi ini',
    licenses: 'Lesen',
  },
  Language: {
    loadFailed: 'Tidak dapat memuatkan {name}. Memaparkan bahasa Inggeris.',
    retry: 'Cuba lagi',
    retrying: 'Mencuba lagi…',
    connectionFailed: 'Tidak dapat memuatkan {name}. Semak sambungan anda.',
    refresh: 'Permainan telah dikemas kini. Sila muat semula halaman.',
    close: 'Tutup',
  },
  App: {
    newVersion: 'Versi baharu sudah sedia.',
    update: 'Kemas kini',
    pageTitle: 'Pixel Dungeon Anthology: Edisi Web',
    readingSaves: 'Membaca permainan tersimpan...',
    loadingImages: 'Memuatkan imej',
    imageProgress: 'Kemajuan pemuatan imej',
    retry: 'Cuba lagi',
    slow: 'Ini mengambil masa yang lama. Anda boleh terus menunggu, atau muat semula halaman.',
    saveFailed:
      'Permainan tidak dapat disimpan. Jika anda menutup halaman sekarang, kemajuan anda akan hilang.',
    saveFull:
      'Gagal menyimpan: storan pelayar penuh. Kosongkan sedikit ruang. Jangan padam data laman ini, nanti simpanan permainan anda hilang.',
    close: 'Tutup',
    pageFailed: 'Halaman gagal dimuatkan. Semak sambungan anda dan cuba lagi.',
    newerSave:
      'Simpanan ini ditulis oleh versi permainan yang lebih baharu. Muat semula halaman untuk mendapatkan versi terkini. Simpanan anda tidak diubah. Jika mesej ini masih kelihatan selepas memuat semula, cuba lagi kemudian.',
    refresh: 'Muat semula',
  },
  Failure: {
    openSavesDetail: 'Pelayar tidak dapat membuka pangkalan data permainan tersimpan.',
    saveSlowDetail: 'Menyimpan permainan mengambil masa terlalu lama.',
    seeConsole: 'Butirannya ada dalam konsol pelayar.',
    startFailed: 'Permainan gagal dimulakan. Sila muat semula halaman.',
    unsupported: 'Pelayar ini tidak dapat menjalankan permainan.',
    unsupportedDetail:
      'Pelayar ini tidak mempunyai ciri yang diperlukan untuk menyimpan (navigator.locks dan IndexedDB). Ini berlaku apabila pelayar terlalu lama, atau permainan dibuka daripada alamat http pada rangkaian setempat: gunakan https atau localhost.',
    tooOldDetail: 'Pelayar ini terlalu lama. Sila kemas kini atau gunakan pelayar lain.',
    readSaves: 'Tidak dapat membaca permainan tersimpan.',
    openElsewhere:
      'Permainan sudah dibuka dalam tab lain. Tutup tab itu, kemudian tekan Cuba lagi.',
    images:
      'Tidak dapat memuatkan imej. Jika mencuba lagi tidak membantu, sila muat semula halaman.',
    imagesDetail: 'Imej yang gagal dimuatkan: {count} ({names}).',
    crashed: 'Sesuatu tidak kena dalam permainan. Sila muat semula halaman.',
    screen: 'Sesuatu tidak kena pada skrin. Sila muat semula halaman.',
    screenStart: 'Tidak dapat memulakan skrin.',
    webgl2:
      'Pelayar ini tidak dapat membuka WebGL2, jadi kurungan bawah tanah tidak dapat dilukis. Gunakan pelayar yang lebih baharu, atau hidupkan pecutan perkakasan dalam tetapan pelayar.',
    endRun: 'Sesuatu tidak kena semasa menamatkan pengembaraan ini. Sila muat semula halaman.',
    listSeparator: ', ',
  },
} satisfies Translation<typeof en, 'ms'>;
