// uk 的译文。取自 pd.ignore 下几个仓库的译文（均为 GPLv3）：shattered-pixel-dungeon（提交 0fbf411d7）、
// espd（提交 a370e2d7）、remixed-dungeon（提交 b2a2e03d4）。每一条取自哪里见同目录的 uk.sources.ts。2026-12-24 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Language: {
    label: 'Мова',
    saveFailed: 'Не вдалося зберегти гру, тож мову не змінено.',
    unreviewed: 'Частково не перевірено носієм мови',
    cancel: 'Скасувати',
    keep: 'Не змінювати мову',
    reload: 'Оновити сторінку',
  },
  WndItem: {
    durability: 'Міцність',
  },
  WndHero: {
    catalogus: 'Каталог',
    hero: 'Герой',
    stats: 'Характеристики',
    buffs: 'Ефекти',
    journal: 'Журнал',
    strength: 'Сила',
    health: "Здоров'я",
    experience: 'Досвід',
    goldCollected: 'Золота зібрано',
    maximumDepth: 'Макс. поверх',
  },
  WndCatalogus: {
    title: 'Каталог',
    potions: 'Зілля',
    scrolls: 'Сувої',
  },
  BadgesList: {
    title: 'Відзнаки',
  },
  WndBag: {
    bags: 'Торби',
    backpack: 'Рюкзак',
    noWeapon: 'без зброї',
    noArmor: 'без обладунку',
    noRing: 'без персня',
  },
  WndBlacksmith: {
    name: 'троль-коваль',
    prompt:
      'Гаразд, угода є угода, розклад такій: я перекую тобі 2 речі в одну, але кращу за якістю.',
    select: 'Обери предмет для кування',
    firstItem: 'перший предмет',
    secondItem: 'другий предмет',
    reforge: 'Перекувати',
  },
  WndChallenges: {
    title: 'Випробування',
  },
  WndClass: {
    mastery: 'Майстерність',
  },
  WndError: {
    title: 'ПОМИЛКА',
  },
  WndGame: {
    menuLabel: 'Меню',
    settings: 'Параметри',
    challenges: 'Випробування',
    start: 'Нова гра',
    rankings: 'Рейтинг',
    mainMenu: 'Головне меню',
    return: 'Повернутися до гри',
  },
  WndJournal: {
    title: 'Журнал',
  },
  WndStory: {
    label: 'Оповідь',
  },
  WndRanking: {
    label: 'Рейтинг',
    stats: 'Дані',
    items: 'Предмети',
    badges: 'Відзнаки',
    levelTitle: '{className}, рівень {level}',
    challenges: 'Випробування',
    strength: 'Сила',
    health: "Здоров'я",
    gameDuration: 'Тривалість гри',
    maximumDepth: 'Макс. поверх',
    mobsKilled: 'Ворогів вбито',
    goldCollected: 'Золота зібрано',
    foodEaten: "Їжі з'їдено",
    potionsCooked: 'Приготовлено зілля',
    ankhsUsed: 'Анхів використано',
    error: 'Не вдалося завантажити додаткову інформацію',
  },
  WndSettings: {
    label: 'Параметри',
    zoomOut: 'Зменшити',
    defaultZoom: 'Типовий масштаб',
    zoomIn: 'Збільшити',
    scaleUp: 'Збільшити інтерфейс',
    immersive: 'Режим занурення',
    brightness: 'Яскравість',
    quickslot: 'Друга швидка комірка',
    music: 'Музика',
    sound: 'Звуки',
    agent: 'Дозволити ШІ в браузері бачити гру й грати',
  },
  WndLicenses: {
    originalGame: 'Оригінальна гра',
    translations: 'Переклади',
    languageIcon: 'Значок кнопки мови',
    fonts: 'Шрифти',
    libraries: 'Бібліотеки',
    fullRecord: 'Повний перелік ліцензій',
    loading: 'Завантаження…',
    loadFailed: 'Не вдалося завантажити текст ліцензії.',
    openFile: 'Відкрити файл',
  },
} satisfies Translation<typeof en, 'uk'>;
