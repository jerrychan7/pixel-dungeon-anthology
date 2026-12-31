// Беларуская。取用次序：shattered-pixel-dungeon（提交 0fbf411d7）（均为 GPLv3）。
// 每一条取自哪里见同目录的 be.sources.ts。2026-12-24 整理。
// 来源里没有的条目是自译，未经母语者审校；改过旧译文的地方见出处。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Language: {
    label: 'Мова',
    saveFailed: 'Не ўдалося захаваць гульню, таму мова не змянілася.',
    unreviewed: 'Часткова не правераны носьбітам мовы',
    cancel: 'Скасаваць',
    keep: 'Не змяняць мову',
    reload: 'Абнавіць старонку',
  },
  WndItem: {
    durability: 'Трываласць',
  },
  WndHero: {
    catalogus: 'Каталог',
    hero: 'Герой',
    stats: 'Характарыстыкі',
    buffs: 'Эфекты',
    journal: 'Запісы',
    strength: 'Сіла',
    health: 'Здароўе',
    experience: 'Досвед',
    goldCollected: 'Сабрана золата',
    maximumDepth: 'Макс. глыбіня',
  },
  WndCatalogus: {
    title: 'Каталог',
    potions: 'зеллі',
    scrolls: 'скруткі',
  },
  BadgesList: {
    title: 'Медалі',
  },
  WndBag: {
    bags: 'Сумкі',
    backpack: 'заплечнік',
    noWeapon: 'без зброі',
    noArmor: 'без даспеху',
    noRing: 'без пярсцёнка',
  },
  WndBlacksmith: {
    name: 'троль-каваль',
    prompt:
      'Добра, дамова ёсць дамова, вось што я магу для цябе зрабіць: перакаваць 2 рэчы ў адну, лепшай якасці.',
    select: 'Выберы прадмет для перакоўкі',
    firstItem: 'першы прадмет',
    secondItem: 'другі прадмет',
    reforge: 'Перакаваць іх',
  },
  WndChallenges: {
    title: 'Выклікі',
  },
  WndClass: {
    mastery: 'Майстэрства',
  },
  WndError: {
    title: 'ПАМЫЛКА',
  },
  WndGame: {
    menuLabel: 'Меню',
    settings: 'Налады',
    challenges: 'Выклікі',
    start: 'Пачаць новую гульню',
    rankings: 'Рэйтынг',
    mainMenu: 'Галоўнае меню',
    return: 'Працягнуць',
  },
  WndJournal: {
    title: 'Запісы',
  },
  WndStory: {
    label: 'Гісторыя',
  },
  WndRanking: {
    label: 'Рэйтынг',
    stats: 'Даныя',
    items: 'Прадметы',
    badges: 'Медалі',
    levelTitle: '{className}, узровень {level}',
    challenges: 'Выклікі',
    strength: 'Сіла',
    health: 'Здароўе',
    gameDuration: 'Працягласць забегу',
    maximumDepth: 'Макс. глыбіня',
    mobsKilled: 'Монстраў забіта',
    goldCollected: 'Сабрана золата',
    foodEaten: "Ежы з'едзена",
    potionsCooked: 'Зварана зелляў',
    ankhsUsed: 'Выкарыстана анхаў',
    error: 'Не атрымалася загрузіць дадатковую інфармацыю',
  },
  WndSettings: {
    label: 'Налады',
    zoomOut: 'Аддаліць',
    defaultZoom: 'Звычайны маштаб',
    zoomIn: 'Наблізіць',
    scaleUp: 'Павялічыць інтэрфейс',
    immersive: 'Поўнаэкранны рэжым',
    brightness: 'Яркасць',
    quickslot: 'Другі хуткі слот',
    music: 'Музыка',
    sound: 'Гукавыя эфекты',
    agent: 'Дазволіць ШІ ў браўзеры бачыць гульню і гуляць',
  },
  WndLicenses: {
    originalGame: 'Арыгінальная гульня',
    translations: 'Пераклады',
    languageIcon: 'Значок кнопкі мовы',
    fonts: 'Шрыфты',
    libraries: 'Бібліятэкі',
    fullRecord: 'Поўны спіс ліцэнзій',
    loading: 'Загрузка…',
    loadFailed: 'Не ўдалося загрузіць тэкст ліцэнзіі.',
    openFile: 'Адкрыць файл',
  },
} satisfies Translation<typeof en, 'be'>;
