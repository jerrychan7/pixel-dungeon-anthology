// 每条印尼语出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

export default {
  'AboutScene.title': ['shattered', 'scenes.titlescene.about'],
  'AboutScene.text': { own: '自译，未经母语者审校' },
  'AboutScene.edition': { own: '自译，未经母语者审校' },
  'AboutScene.translations': { own: '自译，未经母语者审校' },
  'AmuletScene.amulet': {
    from: ['shattered', 'items.amulet.name'],
    edits: [['jimat yendor', 'Jimat Yendor']],
    reason: '对照英文订正并统一术语',
  },
  'AmuletScene.text': {
    from: ['remixed', 'AmuletScene_Txt'],
    edits: [
      [
        'Anda akhirnya mendapatkannya di tangan Anda, Jimat Yendor. Menggunakan kekuatannya Anda dapat mengambil alih dunia atau membawa damai dan kemakmuran ke orang-orang atau apapun juga. Lagipula, hidup Anda akan berubah selamanya dan permainan ini berakhir di sini. Atau Anda dapat tinggal di sini lebih lama sedikit.',
        'Akhirnya kamu menggenggamnya, Jimat Yendor. Dengan kekuatannya kamu bisa menguasai dunia, atau membawa damai dan kemakmuran bagi umat manusia, atau apa saja. Yang jelas, hidupmu akan berubah selamanya dan permainan ini berakhir di sini. Atau kamu bisa tetap menjadi manusia biasa sedikit lebih lama.',
      ],
    ],
    reason: '对照英文订正并统一术语',
  },
  'AmuletScene.exit': ['shattered', 'scenes.amuletscene.exit'],
  'AmuletScene.stay': ['shattered', 'scenes.amuletscene.stay'],
  'BadgesScene.title': ['shattered', 'windows.wndjournal$badgestab.title_main_menu'],
  'BadgesScene.locked': { own: '自译，未经母语者审校' },
  'ExitButton.back': ['shattered', 'windows.wndkeybindings.back'],
  'InterlevelScene.descending': {
    from: ['shattered', 'scenes.interlevelscene$mode.descend'],
    edits: [['Turun', 'Turun...']],
    reason: '对照英文订正并统一术语',
  },
  'InterlevelScene.ascending': {
    from: ['shattered', 'scenes.interlevelscene$mode.ascend'],
    edits: [['Naik', 'Naik...']],
    reason: '对照英文订正并统一术语',
  },
  'InterlevelScene.loading': {
    from: ['shattered', 'scenes.interlevelscene$mode.continue'],
    edits: [['Memuat', 'Memuat...']],
    reason: '对照英文订正并统一术语',
  },
  'InterlevelScene.resurrecting': { own: '自译，未经母语者审校' },
  'InterlevelScene.returning': {
    from: ['shattered', 'scenes.interlevelscene$mode.return'],
    edits: [['Kembali', 'Kembali...']],
    reason: '对照英文订正并统一术语',
  },
  'InterlevelScene.falling': {
    from: ['shattered', 'scenes.interlevelscene$mode.fall'],
    edits: [['Jatuh!!!', 'Jatuh...']],
    reason: '对照英文订正并统一术语',
  },
  'InterlevelScene.fileNotFound': {
    from: ['remixed', 'InterLevelScene_FileNotFound'],
    edits: [
      ['Berkas tidak di temukan. Untuk beberapa alasan...', 'File tidak ditemukan. Entah mengapa.'],
    ],
    reason: '对照英文订正并统一术语',
  },
  'InterlevelScene.error': ['remixed', 'InterLevelScene_ErrorGeneric'],
  'RankingsScene.title': ['remixed', 'RankingsScene_Title'],
  'RankingsScene.noGames': {
    from: ['shattered', 'scenes.rankingsscene.no_games'],
    edits: [['game', 'permainan']],
    reason: '对照英文订正并统一术语',
  },
  'RankingsScene.total': {
    from: ['shattered', 'scenes.rankingsscene.total'],
    edits: [['Game', 'Permainan']],
    reason: '对照英文订正并统一术语',
  },
  'RankingsScene.noInfo': ['shattered', 'scenes.rankingsscene.no_info'],
  'RankingsScene.unreadable': { own: '自译，未经母语者审校' },
  'StartScene.selectHero': { own: '自译，未经母语者审校' },
  'StartScene.challenges': ['shattered', 'scenes.heroselectscene.randomize_chals_title'],
  'StartScene.unlock': {
    from: ['remixed', 'StartScene_UnlockElf'],
    edits: [['bunuh bos Raja dengan kelas lainnya', 'kalahkan bos ke-3 dengan kelas lain']],
    reason: '对照英文订正并统一术语',
  },
  'StartScene.load': ['remixed', 'StartScene_Load'],
  'StartScene.newGame': ['shattered', 'scenes.startscene.new'],
  'StartScene.erase': ['remixed', 'StartScene_Erase'],
  'StartScene.depthLevel': { own: '自译，未经母语者审校' },
  'StartScene.really': {
    from: ['remixed', 'StartScene_Really'],
    edits: [['Apa anda yakin', 'Yakin ingin']],
    reason: '对照英文订正并统一术语',
  },
  'StartScene.warning': {
    from: ['remixed', 'StartScene_Warning'],
    edits: [
      ['Permainan kamu saat ini akan di hapus.', 'Kemajuan permainanmu saat ini akan dihapus.'],
    ],
    reason: '对照英文订正并统一术语',
  },
  'StartScene.yes': {
    from: ['remixed', 'StartScene_Yes'],
    edits: [['Iya,', 'Ya,']],
    reason: '对照英文订正并统一术语',
  },
  'StartScene.no': {
    from: ['remixed', 'StartScene_No'],
    edits: [['tidak,', 'Tidak,']],
    reason: '对照英文订正并统一术语',
  },
  'StartScene.winTheGame': {
    from: ['remixed', 'StartScene_WinGame'],
    edits: [['karakter kelas apapun', 'kelas karakter apa pun.']],
    reason: '对照英文订正并统一术语',
  },
  'StartScene.damagedSave': { own: '自译，未经母语者审校' },
  'SurfaceScene.pet': { own: '自译，未经母语者审校' },
  'SurfaceScene.gameOver': {
    from: ['remixed', 'SurfaceScene_GameOver'],
    edits: [],
    reason: '次序更高的译文不能用：和英文相同；次序更高的仓库里同一句英文用在别的东西上，不套用',
  },
  'TitleScene.name': { own: '自译，未经母语者审校' },
  'TitleScene.play': ['shattered', 'scenes.titlescene.play'],
  'TitleScene.rankings': ['shattered', 'scenes.titlescene.rankings'],
  'TitleScene.badges': ['shattered', 'windows.wndjournal$badgestab.title'],
  'TitleScene.about': ['shattered', 'scenes.titlescene.about'],
  'TitleScene.settings': ['shattered', 'scenes.titlescene.settings'],
} satisfies TranslationSources<typeof en>;
