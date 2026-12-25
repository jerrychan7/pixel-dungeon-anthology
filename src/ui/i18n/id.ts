// Bahasa Indonesia（印尼语）。取自 pd.ignore 下的 shattered-pixel-dungeon（提交 0fbf411d7）、remixed-dungeon（提交 b2a2e03d4），均为 GPLv3；
// 其余自译，未经母语者审校。每一条取自哪里见同目录的 id.sources.ts。2026-12-24 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  ActionLabel: {
    drink: 'MINUM',
    drop: 'JATUHKAN',
    throw: 'LEMPAR',
    endTheGame: 'AKHIRI PERMAINAN',
    apply: 'TERAPKAN',
    equip: 'PAKAI',
    unequip: 'LEPASKAN',
    shatter: 'PECAHKAN',
    set: 'PASANG',
    return: 'KEMBALI',
    read: 'BACA',
    light: 'NYALAKAN',
    spectralBlades: 'BILAH SPEKTRAL',
    moltenEarth: 'TANAH LELEH',
    smokeBomb: 'BOM ASAP',
    heroicLeap: 'LOMPATAN HEROIK',
    open: 'BUKA',
    eat: 'MAKAN',
    mine: 'TAMBANG',
    zap: 'TEMBAK',
    merge: 'GABUNGKAN',
    disenchant: 'LUCUTI SIHIR',
    reforge: 'TEMPA ULANG',
    plant: 'TANAM',
  },
  About: {
    sourceCode: 'Kode sumber edisi ini',
    licenses: 'Lisensi',
  },
  Language: {
    loadFailed: 'Tidak bisa memuat {name}. Menampilkan bahasa Inggris.',
    retry: 'Coba lagi',
    retrying: 'Mencoba lagi…',
    connectionFailed: 'Tidak bisa memuat {name}. Periksa koneksimu.',
    refresh: 'Game sudah diperbarui. Muat ulang halaman.',
    close: 'Tutup',
  },
  App: {
    newVersion: 'Versi baru sudah siap.',
    update: 'Perbarui',
    pageTitle: 'Pixel Dungeon Anthology: Edisi Web',
    readingSaves: 'Membaca game tersimpan...',
    loadingImages: 'Memuat gambar',
    imageProgress: 'Kemajuan pemuatan gambar',
    retry: 'Coba lagi',
    slow: 'Ini memakan waktu lama. Kamu bisa terus menunggu, atau muat ulang halaman.',
    saveFailed: 'Game tidak bisa disimpan. Jika halaman ditutup sekarang, kemajuanmu akan hilang.',
    saveFull:
      'Gagal menyimpan: penyimpanan browser penuh. Kosongkan sebagian ruang. Jangan hapus data situs ini, nanti simpanan permainan Anda hilang.',
    close: 'Tutup',
    pageFailed: 'Halaman gagal dimuat. Periksa koneksimu lalu coba lagi.',
    newerSave:
      'Simpanan ini ditulis oleh versi game yang lebih baru. Muat ulang halaman untuk mendapatkan versi terbaru. Simpanan Anda tidak diubah. Jika pesan ini masih muncul setelah memuat ulang, coba lagi nanti.',
    refresh: 'Muat ulang',
  },
  Failure: {
    openSavesDetail: 'Browser tidak bisa membuka basis data game tersimpan.',
    saveSlowDetail: 'Menyimpan game terlalu lama.',
    seeConsole: 'Rinciannya ada di konsol browser.',
    startFailed: 'Game gagal dimulai. Muat ulang halaman.',
    unsupported: 'Browser ini tidak bisa menjalankan game.',
    unsupportedDetail:
      'Browser ini tidak punya fitur yang diperlukan untuk menyimpan (navigator.locks dan IndexedDB). Ini terjadi jika versi browser sudah usang, atau game dibuka dari alamat http di jaringan lokal: gunakan https atau localhost.',
    tooOldDetail: 'Versi browser ini sudah usang. Perbarui atau gunakan browser lain.',
    readSaves: 'Tidak bisa membaca game tersimpan.',
    openElsewhere: 'Game sudah terbuka di tab lain. Tutup tab itu, lalu tekan Coba lagi.',
    images: 'Tidak bisa memuat gambar. Jika mencoba lagi tidak membantu, muat ulang halaman.',
    imagesDetail: 'Gambar yang gagal dimuat: {count} ({names}).',
    crashed: 'Terjadi kesalahan di dalam game. Muat ulang halaman.',
    screen: 'Terjadi kesalahan pada layar. Muat ulang halaman.',
    screenStart: 'Layar tidak bisa dimulai.',
    webgl2:
      'Browser ini tidak bisa membuka WebGL2, sehingga dungeon tidak bisa digambar. Gunakan browser yang lebih baru, atau aktifkan akselerasi perangkat keras di pengaturan browser.',
    endRun: 'Terjadi kesalahan saat mengakhiri permainan ini. Muat ulang halaman.',
    listSeparator: ', ',
  },
} satisfies Translation<typeof en, 'id'>;
