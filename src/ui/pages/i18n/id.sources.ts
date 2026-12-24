// 每条印尼语出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

export default {
  'AboutScene.title': ['shattered', 'scenes.titlescene.about'],
  'AboutScene.text': { own: '自译，未经母语者审校' },
  'AboutScene.portedFrom': { own: '自译，未经母语者审校' },
  'AboutScene.edition': { own: '自译，未经母语者审校' },
  'AboutScene.translations': { own: '自译，未经母语者审校' },
  'AmuletScene.amulet': {
    from: ['remixed', 'Amulet_Name'],
    edits: [],
    reason: '英文只差大小写标点时取这一条，译文照抄',
  },
  'AmuletScene.text': {
    from: ['remixed', 'AmuletScene_Txt'],
    edits: [
      [
        'Anda akhirnya mendapatkannya di tangan Anda, Jimat Yendor. Menggunakan kekuatannya Anda dapat mengambil alih dunia atau membawa damai dan kemakmuran ke orang-orang atau apapun juga. Lagipula, hidup Anda akan berubah selamanya dan permainan ini berakhir di sini. Atau Anda dapat tinggal di sini lebih lama sedikit.',
        'Akhirnya kamu menggenggamnya, Jimat Yendor. Dengan kekuatannya kamu bisa menguasai dunia, atau membawa damai dan kemakmuran bagi umat manusia, atau apa saja. Yang jelas, hidupmu akan berubah selamanya dan permainan ini berakhir di sini. Atau kamu bisa tetap menjadi manusia biasa sedikit lebih lama.',
      ],
    ],
    reason: '称呼统一成 kamu、aku',
  },
  'AmuletScene.exit': ['shattered', 'scenes.amuletscene.exit'],
  'AmuletScene.stay': ['shattered', 'scenes.amuletscene.stay'],
  'BadgesScene.title': ['shattered', 'windows.wndjournal$badgestab.title_main_menu'],
  'BadgesScene.locked': { own: '自译，未经母语者审校' },
  'ExitButton.back': ['shattered', 'windows.wndkeybindings.back'],
  'InterlevelScene.descending': {
    from: ['remixed', 'InterLevelScene_Descending'],
    edits: [['Menurun...', 'Turun...']],
    reason: '界面句子改顺',
  },
  'InterlevelScene.ascending': {
    from: ['shattered', 'scenes.interlevelscene$mode.ascend'],
    edits: [['Naik', 'Naik...']],
    reason: '大小写、标点照英文',
  },
  'InterlevelScene.loading': {
    from: ['remixed', 'InterLevelScene_Loading'],
    edits: [],
    reason: '英文只差大小写标点时取这一条，译文照抄',
  },
  'InterlevelScene.resurrecting': {
    from: ['remixed', 'InterLevelScene_Resurrecting'],
    edits: [],
    reason: '英文只差大小写标点时取这一条，译文照抄',
  },
  'InterlevelScene.returning': {
    from: ['remixed', 'InterLevelScene_Returning'],
    edits: [],
    reason: '英文只差大小写标点时取这一条，译文照抄',
  },
  'InterlevelScene.falling': {
    from: ['remixed', 'InterLevelScene_Falling'],
    edits: [],
    reason: '英文只差大小写标点时取这一条，译文照抄',
  },
  'InterlevelScene.fileNotFound': {
    from: ['remixed', 'InterLevelScene_FileNotFound'],
    edits: [
      ['Berkas tidak di temukan. Untuk beberapa alasan...', 'File tidak ditemukan. Entah mengapa.'],
    ],
    reason: '界面句子改顺',
  },
  'InterlevelScene.error': ['remixed', 'InterLevelScene_ErrorGeneric'],
  'RankingsScene.title': ['remixed', 'RankingsScene_Title'],
  'RankingsScene.noGames': {
    from: ['remixed', 'RankingsScene_NoGames'],
    edits: [['di mainkan.', 'yang dimainkan.']],
    reason: '界面句子改顺',
  },
  'RankingsScene.total': {
    from: ['shattered', 'scenes.rankingsscene.total'],
    edits: [['Game', 'Permainan']],
    reason: '界面句子改顺',
  },
  'RankingsScene.noInfo': ['shattered', 'scenes.rankingsscene.no_info'],
  'RankingsScene.unreadable': { own: '自译，未经母语者审校' },
  'StartScene.selectHero': { own: '自译，未经母语者审校' },
  'StartScene.challenges': ['shattered', 'scenes.heroselectscene.randomize_chals_title'],
  'StartScene.unlock': {
    from: ['remixed', 'StartScene_UnlockElf'],
    edits: [['bunuh bos Raja dengan kelas lainnya', 'kalahkan bos ke-3 dengan kelas lain']],
    reason: '第三个首领不是矮人国王',
  },
  'StartScene.load': ['remixed', 'StartScene_Load'],
  'StartScene.newGame': {
    from: ['remixed', 'StartScene_New'],
    edits: [],
    reason: '英文只差大小写标点时取这一条，译文照抄',
  },
  'StartScene.erase': ['remixed', 'StartScene_Erase'],
  'StartScene.depthLevel': { own: '自译，未经母语者审校' },
  'StartScene.really': {
    from: ['remixed', 'StartScene_Really'],
    edits: [['Apa anda yakin', 'Yakin ingin']],
    reason: '称呼统一成 kamu、aku',
  },
  'StartScene.warning': {
    from: ['remixed', 'StartScene_Warning'],
    edits: [
      ['Permainan kamu saat ini akan di hapus.', 'Kemajuan permainanmu saat ini akan dihapus.'],
    ],
    reason: '界面短句和分写错误',
  },
  'StartScene.yes': {
    from: ['remixed', 'StartScene_Yes'],
    edits: [['Iya,', 'Ya,']],
    reason: '界面短句和分写错误',
  },
  'StartScene.no': {
    from: ['remixed', 'StartScene_No'],
    edits: [['tidak,', 'Tidak,']],
    reason: '大小写、标点照英文',
  },
  'StartScene.winTheGame': {
    from: ['remixed', 'StartScene_WinGame'],
    edits: [['karakter kelas apapun', 'kelas karakter apa pun.']],
    reason: '界面短句和分写错误',
  },
  'StartScene.damagedSave': { own: '自译，未经母语者审校' },
  'SurfaceScene.pet': { own: '自译，未经母语者审校' },
  'SurfaceScene.gameOver': {
    from: ['remixed', 'SurfaceScene_GameOver'],
    edits: [],
    reason: '英文只差大小写标点时取这一条，译文照抄',
  },
  'TitleScene.name': { own: '自译，未经母语者审校' },
  'TitleScene.play': ['shattered', 'scenes.titlescene.play'],
  'TitleScene.rankings': ['shattered', 'scenes.rankingsscene.title'],
  'TitleScene.badges': ['shattered', 'windows.wndjournal$badgestab.title'],
  'TitleScene.about': ['shattered', 'scenes.titlescene.about'],
  'TitleScene.settings': ['shattered', 'scenes.titlescene.settings'],
  'TitleScene.exit': ['shattered', 'windows.wndgame.exit'],
  'TitleScene.stay': { own: '自译，未经母语者审校' },
  'TitleScene.leaveAnyway': { own: '自译，未经母语者审校' },
} satisfies TranslationSources<typeof en>;
