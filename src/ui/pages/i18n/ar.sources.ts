// 每条العربية出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

export default {
  'AboutScene.title': {
    from: ['shattered', 'scenes.titlescene.about'],
    edits: [['عن', 'حول اللعبة']],
    reason: '对照英文通读后改正语法和用词',
  },
  'AboutScene.text': { own: '自译，未经母语者审校' },
  'AboutScene.portedFrom': { own: '自译，未经母语者审校' },
  'AboutScene.edition': { own: '自译，未经母语者审校' },
  'AboutScene.translations': { own: '自译，未经母语者审校' },
  'AmuletScene.amulet': ['shattered', 'items.amulet.name'],
  'AmuletScene.text': {
    from: ['remixed', 'AmuletScene_Txt'],
    edits: [
      [
        'أخيراً تمسكه بين يديك، تميمة يندور. باستخدام قوتها يمكنك السيطرة على العالم أو جلب السلام والازدهار للناس أو أي شيء آخر. في أي حال، ستتغير حياتك للأبد وستنتهي اللعبة هنا. أو يمكنك البقاء مجرد بشري عادي لفترة أطول قليلاً.',
        'أخيرًا صارت تميمة يندور بين يديك. بقوتها يمكنك السيطرة على العالم أو جلب السلام والرخاء للناس أو ما شئت. في كل الأحوال ستتغير حياتك إلى الأبد وستنتهي هذه اللعبة هنا. أو يمكنك أن تبقى من البشر الفانين مدة أطول قليلًا.',
      ],
    ],
    reason: '对照英文通读后改正语法和用词',
  },
  'AmuletScene.exit': {
    from: ['shattered', 'scenes.amuletscene.exit'],
    edits: [['لننهي عملنا لهذا اليوم.', 'لنكتفِ بهذا اليوم']],
    reason: '对照英文改正拼写、标点和写法',
  },
  'AmuletScene.stay': {
    from: ['shattered', 'scenes.amuletscene.stay'],
    edits: [['لم أنته بعد.', 'لم أنتهِ بعد']],
    reason: '对照英文改正拼写、标点和写法',
  },
  'BadgesScene.title': ['shattered', 'windows.wndjournal$badgestab.title_main_menu'],
  'BadgesScene.locked': { own: '自译，未经母语者审校' },
  'ExitButton.back': {
    from: ['shattered', 'windows.wndkeybindings.back'],
    edits: [['عوده', 'رجوع']],
    reason: '对照英文改正拼写、标点和写法',
  },
  'InterlevelScene.descending': {
    from: ['shattered', 'scenes.interlevelscene$mode.descend'],
    edits: [['النزول', 'جارٍ النزول...']],
    reason: '对照英文通读后改正语法和用词',
  },
  'InterlevelScene.ascending': {
    from: ['shattered', 'scenes.interlevelscene$mode.ascend'],
    edits: [['الصعود', 'جارٍ الصعود...']],
    reason: '对照英文通读后改正语法和用词',
  },
  'InterlevelScene.loading': {
    from: ['shattered', 'scenes.interlevelscene$mode.continue'],
    edits: [['تحميل', 'جارٍ التحميل...']],
    reason: '对照英文通读后改正语法和用词',
  },
  'InterlevelScene.resurrecting': {
    from: ['shattered', 'scenes.interlevelscene$mode.resurrect'],
    edits: [['البعث', 'جارٍ البعث...']],
    reason: '对照英文通读后改正语法和用词',
  },
  'InterlevelScene.returning': {
    from: ['shattered', 'scenes.interlevelscene$mode.return'],
    edits: [['عوده', 'جارٍ العودة...']],
    reason: '对照英文通读后改正语法和用词',
  },
  'InterlevelScene.falling': {
    from: ['shattered', 'scenes.interlevelscene$mode.fall'],
    edits: [['سقوط', 'جارٍ السقوط...']],
    reason: '对照英文通读后改正语法和用词',
  },
  'InterlevelScene.fileNotFound': {
    from: ['remixed', 'InterLevelScene_FileNotFound'],
    edits: [['لم يتم العثور على الملف. لسبب ما...', 'لم يُعثر على الملف. لسبب ما.']],
    reason: '对照英文改正拼写、标点和写法',
  },
  'InterlevelScene.error': { own: '自译，未经母语者审校' },
  'RankingsScene.title': { own: '自译，未经母语者审校' },
  'RankingsScene.noGames': ['shattered', 'scenes.rankingsscene.no_games'],
  'RankingsScene.total': {
    from: ['shattered', 'scenes.rankingsscene.total'],
    edits: [['ادوار لعبت', 'الجولات الملعوبة: ']],
    reason: '对照英文改正拼写、标点和写法',
  },
  'RankingsScene.noInfo': ['shattered', 'scenes.rankingsscene.no_info'],
  'RankingsScene.unreadable': { own: '自译，未经母语者审校' },
  'StartScene.selectHero': { own: '自译，未经母语者审校' },
  'StartScene.challenges': ['shattered', 'scenes.heroselectscene.randomize_chals_title'],
  'StartScene.unlock': { own: '自译，未经母语者审校' },
  'StartScene.load': { own: '自译，未经母语者审校' },
  'StartScene.newGame': {
    from: ['shattered', 'scenes.startscene.new'],
    edits: [['لعبه جديده', 'لعبة جديدة']],
    reason: '对照英文改正拼写、标点和写法',
  },
  'StartScene.erase': { own: '自译，未经母语者审校' },
  'StartScene.depthLevel': { own: '自译，未经母语者审校' },
  'StartScene.really': { own: '自译，未经母语者审校' },
  'StartScene.warning': { own: '自译，未经母语者审校' },
  'StartScene.yes': {
    from: ['shattered', 'windows.wndgame.start'],
    edits: [['ابدا مرحله جديده', 'نعم، ابدأ لعبة جديدة']],
    reason: '对照英文改正拼写、标点和写法',
  },
  'StartScene.no': ['remixed', 'StartScene_No'],
  'StartScene.winTheGame': {
    from: ['remixed', 'StartScene_WinGame'],
    edits: [
      [
        'لفتح "التحديات"، أكمل اللعبة مع أي فئة شخصية.',
        'لفتح «التحديات»، أكمل اللعبة فائزًا بأي فئة شخصية.',
      ],
    ],
    reason: '对照英文改正拼写、标点和写法',
  },
  'StartScene.damagedSave': { own: '自译，未经母语者审校' },
  'SurfaceScene.pet': { own: '自译，未经母语者审校' },
  'SurfaceScene.gameOver': {
    from: ['shattered', 'scenes.surfacescene.exit'],
    edits: [['لقد مت', 'انتهت اللعبة']],
    reason: '改成不分性别、通顺的说法',
  },
  'TitleScene.name': { own: '自译，未经母语者审校' },
  'TitleScene.play': { own: '自译，未经母语者审校' },
  'TitleScene.rankings': ['shattered', 'scenes.titlescene.rankings'],
  'TitleScene.badges': {
    from: ['shattered', 'windows.wndjournal$badgestab.title'],
    edits: [['شاره', 'الشارات']],
    reason: '对照英文通读后改正语法和用词',
  },
  'TitleScene.about': {
    from: ['shattered', 'scenes.titlescene.about'],
    edits: [['عن', 'حول اللعبة']],
    reason: '对照英文通读后改正语法和用词',
  },
  'TitleScene.settings': ['shattered', 'scenes.titlescene.settings'],
  'TitleScene.exit': {
    from: ['shattered', 'windows.wndgame.exit'],
    edits: [['مغادره اللعبه', 'مغادرة اللعبة']],
    reason: '对照英文改正拼写、标点和写法',
  },
  'TitleScene.stay': { own: '自译，未经母语者审校' },
  'TitleScene.leaveAnyway': { own: '自译，未经母语者审校' },
} satisfies TranslationSources<typeof en>;
