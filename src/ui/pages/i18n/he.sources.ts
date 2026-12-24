// 每条עברית出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

export default {
  'AboutScene.title': { own: '自译，未经母语者审校' },
  'AboutScene.text': { own: '自译，未经母语者审校' },
  'AboutScene.portedFrom': { own: '自译，未经母语者审校' },
  'AboutScene.edition': { own: '自译，未经母语者审校' },
  'AboutScene.translations': { own: '自译，未经母语者审校' },
  'AmuletScene.amulet': { own: '自译，未经母语者审校' },
  'AmuletScene.text': { own: '自译，未经母语者审校' },
  'AmuletScene.exit': {
    from: ['remixed', 'AmuletScene_Exit'],
    edits: [['בואו נקרא לזה יום', 'מספיק להיום']],
    reason: '对照英文通读后改正语法和用词',
  },
  'AmuletScene.stay': {
    from: ['remixed', 'AmuletScene_Stay'],
    edits: [['עדיין לא סיימתי', 'זה עוד לא הסוף']],
    reason: '改成不分性别、通顺的说法',
  },
  'BadgesScene.title': {
    from: ['remixed', 'BadgesScene_Title'],
    edits: [['התגים שלך', 'העיטורים שלך']],
    reason: '术语统一',
  },
  'BadgesScene.locked': { own: '自译，未经母语者审校' },
  'ExitButton.back': ['remixed', 'WndHats_BackButton'],
  'InterlevelScene.descending': { own: '自译，未经母语者审校' },
  'InterlevelScene.ascending': { own: '自译，未经母语者审校' },
  'InterlevelScene.loading': {
    from: ['remixed', 'InterLevelScene_Loading'],
    edits: [['נטען...', 'טוענים...']],
    reason: '对照英文通读后改正语法和用词',
  },
  'InterlevelScene.resurrecting': { own: '自译，未经母语者审校' },
  'InterlevelScene.returning': {
    from: ['remixed', 'InterLevelScene_Returning'],
    edits: [['חוזר...', 'חוזרים...']],
    reason: '对照英文通读后改正语法和用词',
  },
  'InterlevelScene.falling': ['remixed', 'InterLevelScene_Falling'],
  'InterlevelScene.fileNotFound': {
    from: ['remixed', 'InterLevelScene_FileNotFound'],
    edits: [['הקובץ לא נמצא. מסיבה כלשהי...', 'הקובץ לא נמצא. מסיבה כלשהי.']],
    reason: '对照英文通读后改正语法和用词',
  },
  'InterlevelScene.error': { own: '自译，未经母语者审校' },
  'RankingsScene.title': { own: '自译，未经母语者审校' },
  'RankingsScene.noGames': {
    from: ['remixed', 'RankingsScene_NoGames'],
    edits: [['עדיין לא שיחקת שום משחק.', 'עדיין לא שוחק אף משחק.']],
    reason: '改成不分性别、通顺的说法',
  },
  'RankingsScene.total': { own: '自译，未经母语者审校' },
  'RankingsScene.noInfo': ['remixed', 'RankingsScene_NoInfo'],
  'RankingsScene.unreadable': { own: '自译，未经母语者审校' },
  'StartScene.selectHero': { own: '自译，未经母语者审校' },
  'StartScene.challenges': ['remixed', 'WndRanking_StaChallenges'],
  'StartScene.unlock': { own: '自译，未经母语者审校' },
  'StartScene.load': {
    from: ['remixed', 'StartScene_Load'],
    edits: [['טען משחק', 'טעינת משחק']],
    reason: '改成不分性别、通顺的说法',
  },
  'StartScene.newGame': ['remixed', 'StartScene_New'],
  'StartScene.erase': { own: '自译，未经母语者审校' },
  'StartScene.depthLevel': { own: '自译，未经母语者审校' },
  'StartScene.really': { own: '自译，未经母语者审校' },
  'StartScene.warning': ['remixed', 'StartScene_Warning'],
  'StartScene.yes': { own: '自译，未经母语者审校' },
  'StartScene.no': ['remixed', 'StartScene_No'],
  'StartScene.winTheGame': {
    from: ['remixed', 'StartScene_WinGame'],
    edits: [
      [
        'כדי לפתוח "אתגרים", נצח את המשחק עם כל סוג דמות.',
        'כדי לפתוח את "אתגרים", יש לנצח במשחק עם מקצוע כלשהו.',
      ],
    ],
    reason: '对照英文改正拼写、标点和写法',
  },
  'StartScene.damagedSave': { own: '自译，未经母语者审校' },
  'SurfaceScene.pet': { own: '自译，未经母语者审校' },
  'SurfaceScene.gameOver': { own: '自译，未经母语者审校' },
  'TitleScene.name': { own: '自译，未经母语者审校' },
  'TitleScene.play': {
    from: ['remixed', 'TitleScene_Play'],
    edits: [['שחק', 'משחק']],
    reason: '改成不分性别、通顺的说法',
  },
  'TitleScene.rankings': ['remixed', 'WndGame_Ranking'],
  'TitleScene.badges': {
    from: ['remixed', 'TitleScene_Badges'],
    edits: [['תגים', 'עיטורים']],
    reason: '术语统一',
  },
  'TitleScene.about': { own: '自译，未经母语者审校' },
  'TitleScene.settings': { own: '自译，未经母语者审校' },
} satisfies TranslationSources<typeof en>;
