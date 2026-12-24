// Беларуская。取用次序：shattered-pixel-dungeon（提交 0fbf411d7）（均为 GPLv3）。
// 每一条取自哪里见同目录的 be.sources.ts。2026-12-24 整理。
// 来源里没有的条目是自译，未经母语者审校；改过旧译文的地方见出处。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  AboutScene: {
    title: 'Аб гульні',
    text: 'Код і графіка: Watabou\nМузыка: Cube_Code\n\nГэтая гульня натхнёна гульнёй Brogue Браяна Уокера. Паспрабуйце яе на Windows, Mac OS або Linux — яна цудоўная! ;)\n\nДадатковыя звесткі — на афіцыйным сайце:',
    portedFrom: 'Партавана з {game}',
    edition:
      'Гэтае выданне — напісаная з нуля на TypeScript версія Pixel Dungeon, выпушчаная пад ліцэнзіяй GPLv3. Графіка ўзята з Pixel Dungeon ад Watabou (GPLv3), сабрана ў адну выяву і пераўтворана ў WebP.',
    translations:
      'Пераклады ўзяты з Shattered Pixel Dungeon, Easier Sprouted PD і Remixed Dungeon, са зменамі і дадаткамі.',
  },
  AmuletScene: {
    amulet: 'Кудмень Эндора',
    text: 'Нарэшце вы трымаеце яго ў руках — Кудмень Эндора. З яго сілай вы можаце захапіць свет, або прынесці людзям мір і дабрабыт, або яшчэ што-небудзь. Так ці інакш, ваша жыццё назаўсёды зменіцца, і гульня тут скончыцца. А можна яшчэ крыху пабыць простым смяротным.',
    exit: 'На сёння хопіць',
    stay: 'Яшчэ не час',
  },
  BadgesScene: {
    title: 'Вашыя медалі',
    locked: 'Закрыты медаль',
  },
  ExitButton: {
    back: 'Назад',
  },
  InterlevelScene: {
    descending: 'Спуск',
    ascending: "Пад'ём",
    loading: 'Загрузка',
    resurrecting: 'Уваскрашэнне',
    returning: 'Вяртанне',
    falling: 'Падзенне',
    fileNotFound: 'Файл не знойдзены. Чамусьці.',
    error: 'Нешта пайшло не так...',
  },
  RankingsScene: {
    title: 'Найлепшыя вынікі',
    noGames: 'Не было пачата яшчэ ніводнага забегу.',
    total: 'Забегаў пачата: ',
    noInfo: 'Няма дадатковай інфармацыі',
    unreadable: 'Не ўдалося прачытаць рэйтынг.',
  },
  StartScene: {
    selectHero: 'Выберыце героя',
    challenges: 'Выклікі',
    unlock: 'Каб адкрыць гэты клас, забіце 3-га боса любым іншым класам',
    load: 'Загрузіць гульню',
    newGame: 'Новая гульня',
    erase: 'Сцерці бягучую гульню',
    depthLevel: 'Паверх: {depth}, узровень: {level}',
    really: 'Вы сапраўды хочаце пачаць новую гульню?',
    warning: 'Ваш бягучы прагрэс будзе сцёрты.',
    yes: 'Так, пачаць новую гульню',
    no: 'Не, вярнуцца ў галоўнае меню',
    winTheGame: 'Каб адкрыць «Выклікі», выйграйце гульню любым класам.',
    damagedSave:
      'Захаваную гульню гэтага класа не прачытаць. Калі вы пачняце новую, яе копія захаваецца.',
  },
  SurfaceScene: {
    pet: 'Гадаванец',
    gameOver: 'Гульня скончана',
  },
  TitleScene: {
    name: 'Pixel Dungeon',
    play: 'Гуляць',
    rankings: 'Рэйтынг',
    badges: 'Медалі',
    about: 'Аб гульні',
    settings: 'Налады',
    exit: 'Выйсці',
    stay: 'Застацца',
    leaveAnyway: 'Усё адно выйсці',
  },
} satisfies Translation<typeof en, 'be'>;
