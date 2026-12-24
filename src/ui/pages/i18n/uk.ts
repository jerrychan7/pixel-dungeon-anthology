// uk 的译文。取自 pd.ignore 下几个仓库的译文（均为 GPLv3）：shattered-pixel-dungeon（提交 0fbf411d7）、
// espd（提交 a370e2d7）、remixed-dungeon（提交 b2a2e03d4）。每一条取自哪里见同目录的 uk.sources.ts。2026-12-24 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  AboutScene: {
    title: 'Про гру',
    text: 'Код і графіка: Watabou\nМузика: Cube_Code\n\nЦю гру натхнено грою Brogue Браяна Вокера. Спробуй її на Windows, Mac OS чи Linux — вона чудова! ;)\n\nДокладніше — на офіційному сайті:',
    portedFrom: 'Портовано з {game}',
    edition:
      'Це видання — переписана з нуля на TypeScript версія Pixel Dungeon, випущена за ліцензією GPLv3. Графіку взято з Pixel Dungeon від Watabou (GPLv3), зібрано в одне зображення та перетворено на WebP.',
    translations:
      'Переклади взято з Shattered Pixel Dungeon, Easier Sprouted PD та Remixed Dungeon, зі змінами й доповненнями.',
  },
  AmuletScene: {
    amulet: 'Амулет Єндера',
    text: 'Нарешті він у твоїх руках — Амулет Єндера. Його силою можна захопити світ, чи принести людям мир і процвітання, чи ще щось. Так чи інакше, твоє життя зміниться назавжди, а ця гра на цьому скінчиться. Або можна ще трохи побути серед смертних.',
    exit: 'На сьогодні досить',
    stay: 'Ще не час',
  },
  BadgesScene: {
    title: 'Твої відзнаки',
    locked: 'Заблокована відзнака',
  },
  ExitButton: {
    back: 'Назад',
  },
  InterlevelScene: {
    descending: 'Спускаємося',
    ascending: 'Піднімаємося',
    loading: 'Завантаження',
    resurrecting: 'Відродження',
    returning: 'Повернення',
    falling: 'Падаємо!',
    fileNotFound: 'Файл не знайдено. Чомусь.',
    error: 'Щось пішло не так...',
  },
  RankingsScene: {
    title: 'Рейтинг',
    noGames: 'Ще не зіграно жодної гри.',
    total: 'Ігор зіграно: ',
    noInfo: 'Більше нічого не відомо.',
    unreadable: 'Не вдалося прочитати рейтинг.',
  },
  StartScene: {
    selectHero: 'Обери героя',
    challenges: 'Випробування',
    unlock: 'Щоб відкрити цей клас, переможи 3-го боса будь-яким іншим класом',
    load: 'Завантажити гру',
    newGame: 'Нова гра',
    erase: 'Стерти поточну гру',
    depthLevel: 'Поверх: {depth}, рівень: {level}',
    really: 'Ти справді бажаєш розпочати нову гру?',
    warning: 'Твій поточний ігровий прогрес буде втрачено.',
    yes: 'Так, розпочати нову гру',
    no: 'Ні, повернутися до головного меню',
    winTheGame: 'Щоб відкрити «Випробування», пройди гру будь-яким класом персонажа.',
    damagedSave:
      'Збереження цього класу не читається. Коли почнеш нову гру, його копію буде збережено.',
  },
  SurfaceScene: {
    pet: 'Улюбленець',
    gameOver: 'Кінець гри',
  },
  TitleScene: {
    name: 'Pixel Dungeon',
    play: 'Грати',
    rankings: 'Рейтинг',
    badges: 'Відзнаки',
    about: 'Про гру',
    settings: 'Параметри',
    exit: 'Вийти з гри',
    stay: 'Залишитися',
    leaveAnyway: 'Усе одно вийти',
  },
} satisfies Translation<typeof en, 'uk'>;
