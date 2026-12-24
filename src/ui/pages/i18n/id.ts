// Bahasa Indonesia（印尼语）。取自 pd.ignore 下的 shattered-pixel-dungeon（提交 0fbf411d7）、remixed-dungeon（提交 b2a2e03d4），均为 GPLv3；
// 其余自译，未经母语者审校。每一条取自哪里见同目录的 id.sources.ts。2026-12-24 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  AboutScene: {
    title: 'Tentang',
    text: 'Kode & grafis: Watabou\nMusik: Cube_Code\n\nGame ini terinspirasi dari Brogue karya Brian Walker. Cobalah di Windows, Mac OS, atau Linux - seru sekali! ;)\n\nKunjungi situs resmi untuk info lebih lanjut:',
    portedFrom: 'Diadaptasi dari {game}',
    edition:
      'Edisi ini adalah penulisan ulang Pixel Dungeon dari nol dalam TypeScript, dirilis di bawah GPLv3. Grafisnya berasal dari Pixel Dungeon karya Watabou (GPLv3), digabung menjadi satu gambar dan diubah ke WebP.',
    translations:
      'Terjemahan diambil dari Shattered Pixel Dungeon, Easier Sprouted PD, dan Remixed Dungeon, dengan perubahan dan tambahan.',
  },
  AmuletScene: {
    amulet: 'Jimat Yendor',
    text: 'Akhirnya kamu menggenggamnya, Jimat Yendor. Dengan kekuatannya kamu bisa menguasai dunia, atau membawa damai dan kemakmuran bagi umat manusia, atau apa saja. Yang jelas, hidupmu akan berubah selamanya dan permainan ini berakhir di sini. Atau kamu bisa tetap menjadi manusia biasa sedikit lebih lama.',
    exit: 'Cukup untuk hari ini',
    stay: 'Aku belum selesai',
  },
  BadgesScene: {
    title: 'Lencanamu',
    locked: 'Lencana terkunci',
  },
  ExitButton: {
    back: 'Kembali',
  },
  InterlevelScene: {
    descending: 'Turun...',
    ascending: 'Naik...',
    loading: 'Memuat...',
    resurrecting: 'Membangkitkan...',
    returning: 'Kembali...',
    falling: 'Jatuh...',
    fileNotFound: 'File tidak ditemukan. Entah mengapa.',
    error: 'Ada yang salah...',
  },
  RankingsScene: {
    title: 'Peringkat Teratas',
    noGames: 'Belum ada permainan yang dimainkan.',
    total: 'Permainan dimainkan: ',
    noInfo: 'Tidak ada informasi tambahan',
    unreadable: 'Tidak bisa membaca peringkat.',
  },
  StartScene: {
    selectHero: 'Pilih Pahlawanmu',
    challenges: 'Tantangan',
    unlock: 'Untuk membuka kelas karakter ini, kalahkan bos ke-3 dengan kelas lain',
    load: 'Muat Permainan',
    newGame: 'Permainan Baru',
    erase: 'Hapus permainan saat ini',
    depthLevel: 'Lantai: {depth}, level: {level}',
    really: 'Yakin ingin memulai permainan baru?',
    warning: 'Kemajuan permainanmu saat ini akan dihapus.',
    yes: 'Ya, mulai permainan baru',
    no: 'Tidak, kembali ke menu utama',
    winTheGame: 'Untuk membuka "Tantangan", menangkan permainan dengan kelas karakter apa pun.',
    damagedSave:
      'Game tersimpan kelas ini tidak bisa dibaca. Salinannya akan disimpan saat kamu memulai permainan baru.',
  },
  SurfaceScene: {
    pet: 'Peliharaan',
    gameOver: 'Permainan Berakhir',
  },
  TitleScene: {
    name: 'Pixel Dungeon',
    play: 'Main',
    rankings: 'Peringkat',
    badges: 'Lencana',
    about: 'Tentang',
    settings: 'Pengaturan',
    exit: 'Keluar Game',
    stay: 'Tetap di sini',
    leaveAnyway: 'Tetap keluar',
  },
} satisfies Translation<typeof en, 'id'>;
