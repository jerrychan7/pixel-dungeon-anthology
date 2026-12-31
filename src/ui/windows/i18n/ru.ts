// ru 的译文。取自 pd.ignore 下几个仓库的译文（均为 GPLv3）：shattered-pixel-dungeon（提交 0fbf411d7）、
// espd（提交 a370e2d7）、remixed-dungeon（提交 b2a2e03d4）。每一条取自哪里见同目录的 ru.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Language: {
    label: 'Язык',
    saveFailed: 'Не удалось сохранить игру, поэтому язык не изменён.',
    unreviewed: 'Часть перевода не проверена носителем языка',
    cancel: 'Отмена',
    keep: 'Не менять язык',
    reload: 'Обновить страницу',
  },
  WndItem: {
    durability: 'Прочность',
  },
  WndHero: {
    catalogus: 'Каталог',
    hero: 'Герой',
    stats: 'Хар-ки',
    buffs: 'Эфф-ты',
    journal: 'Журнал',
    strength: 'Сила',
    health: 'Здоровье',
    experience: 'Опыт',
    goldCollected: 'Собрано золота',
    maximumDepth: 'Макс. глубина',
  },
  WndCatalogus: {
    title: 'Каталог',
    potions: 'Зелья',
    scrolls: 'Свитки',
  },
  BadgesList: {
    title: 'Медали',
  },
  WndBag: {
    bags: 'Сумки',
    backpack: 'рюкзак',
    noWeapon: 'нет оружия',
    noArmor: 'нет брони',
    noRing: 'нет кольца',
  },
  WndBlacksmith: {
    name: 'тролль-кузнец',
    prompt:
      'Ладно, сделка есть сделка, расклад такой: я перекую тебе два предмета в один, но лучший качеством.',
    select: 'Выбери предмет для перековки',
    firstItem: 'первый предмет',
    secondItem: 'второй предмет',
    reforge: 'Перековать их',
  },
  WndChallenges: {
    title: 'Испытания',
  },
  WndClass: {
    mastery: 'Мастерство',
  },
  WndError: {
    title: 'ОШИБКА',
  },
  WndGame: {
    menuLabel: 'Меню',
    settings: 'Настройки',
    challenges: 'Испытания',
    start: 'Новая игра',
    rankings: 'Рекорды',
    mainMenu: 'Меню',
    return: 'Продолжить',
  },
  WndJournal: {
    title: 'Журнал',
  },
  WndStory: {
    label: 'История',
  },
  WndRanking: {
    label: 'Рейтинг',
    stats: 'Хар-ки',
    items: 'Предм.',
    badges: 'Медали',
    levelTitle: '{className} {level}-го уровня',
    challenges: 'Испытания',
    strength: 'Сила',
    health: 'Здоровье',
    gameDuration: 'Длительность игры',
    maximumDepth: 'Макс. глубина',
    mobsKilled: 'Убито существ',
    goldCollected: 'Собрано золота',
    foodEaten: 'Съедено еды',
    potionsCooked: 'Зелий Сварено',
    ankhsUsed: 'Анхов Использовано',
    error: 'Не удалось загрузить дополнительную информацию',
  },
  WndSettings: {
    label: 'Настройки',
    zoomOut: 'Уменьшить',
    defaultZoom: 'Обычный Масштаб',
    zoomIn: 'Увеличить',
    scaleUp: 'Увеличить интерфейс',
    immersive: 'Режим «погружение»',
    brightness: 'Яркость',
    quickslot: 'Второй слот',
    music: 'Музыка',
    sound: 'Звуковые эффекты',
    agent: 'Разрешить ИИ в браузере видеть игру и играть',
  },
  WndLicenses: {
    originalGame: 'Оригинальная игра',
    translations: 'Переводы',
    languageIcon: 'Значок кнопки языка',
    fonts: 'Шрифты',
    libraries: 'Библиотеки',
    fullRecord: 'Полный список лицензий',
    loading: 'Загрузка…',
    loadFailed: 'Не удалось загрузить текст лицензии.',
    openFile: 'Открыть файл',
  },
} satisfies Translation<typeof en, 'ru'>;
