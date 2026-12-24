// Bahasa Melayu（马来语）。取自 pd.ignore 下的 remixed-dungeon（提交 b2a2e03d4），均为 GPLv3；
// 其余自译，未经母语者审校。每一条取自哪里见同目录的 ms.sources.ts。2026-12-24 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  AboutScene: {
    title: 'Perihal',
    text: 'Kod & grafik: Watabou\nMuzik: Cube_Code\n\nPermainan ini diilhamkan oleh Brogue karya Brian Walker. Cubalah di Windows, Mac OS atau Linux - memang hebat! ;)\n\nLawati laman web rasmi untuk maklumat lanjut:',
    portedFrom: 'Diadaptasi daripada {game}',
    edition:
      'Edisi ini ialah penulisan semula Pixel Dungeon dari awal dalam TypeScript, dikeluarkan di bawah GPLv3. Grafiknya daripada Pixel Dungeon karya Watabou (GPLv3), digabungkan menjadi satu imej dan ditukar kepada WebP.',
    translations:
      'Terjemahan diambil daripada Shattered Pixel Dungeon, Easier Sprouted PD dan Remixed Dungeon, dengan perubahan dan tambahan.',
  },
  AmuletScene: {
    amulet: 'Azimat Yendor',
    text: 'Akhirnya anda menggenggamnya, Azimat Yendor. Dengan kuasanya anda boleh menguasai dunia, atau membawa keamanan dan kemakmuran kepada manusia, atau apa-apa sahaja. Apa pun, hidup anda akan berubah selamanya dan permainan ini berakhir di sini. Atau anda boleh kekal sebagai manusia biasa sedikit lebih lama.',
    exit: 'Mari kita tamatkan pengembaraan ini',
    stay: 'Saya belum selesai lagi',
  },
  BadgesScene: {
    title: 'Lencana Anda',
    locked: 'Lencana terkunci',
  },
  ExitButton: {
    back: 'Kembali',
  },
  InterlevelScene: {
    descending: 'Menurun...',
    ascending: 'Menaik...',
    loading: 'Memuatkan...',
    resurrecting: 'Menghidupkan semula...',
    returning: 'Kembali...',
    falling: 'Jatuh...',
    fileNotFound: 'Fail tidak ditemui. Entah mengapa.',
    error: 'Alamak ada masalah...',
  },
  RankingsScene: {
    title: 'Kedudukan Tertinggi',
    noGames: 'Tiada permainan telah dimainkan setakat ini.',
    total: 'Permainan dimainkan: ',
    noInfo: 'Tiada maklumat tambahan',
    unreadable: 'Tidak dapat membaca kedudukan.',
  },
  StartScene: {
    selectHero: 'Pilih Adiwira Anda',
    challenges: 'Cabaran',
    unlock: 'Untuk membuka kelas watak ini, bunuh bos ke-3 dengan mana-mana kelas lain',
    load: 'Muat Permainan',
    newGame: 'Permainan Baharu',
    erase: 'Padam permainan semasa',
    depthLevel: 'Aras: {depth}, tahap: {level}',
    really: 'Anda pasti mahu mulakan permainan baharu?',
    warning: 'Kemajuan permainan semasa anda akan dipadamkan.',
    yes: 'Ya, mulakan permainan baharu',
    no: 'Tidak, kembali ke menu utama',
    winTheGame: 'Untuk membuka "Cabaran", menangi permainan dengan mana-mana kelas watak.',
    damagedSave:
      'Permainan tersimpan kelas ini tidak dapat dibaca. Salinannya akan disimpan apabila anda memulakan permainan baharu.',
  },
  SurfaceScene: {
    pet: 'Haiwan peliharaan',
    gameOver: 'Permainan Tamat',
  },
  TitleScene: {
    name: 'Pixel Dungeon',
    play: 'Main',
    rankings: 'Kedudukan',
    badges: 'Lencana',
    about: 'Perihal',
    settings: 'Tetapan',
    exit: 'Keluar Permainan',
    stay: 'Kekal di sini',
    leaveAnyway: 'Tetap keluar',
  },
} satisfies Translation<typeof en, 'ms'>;
