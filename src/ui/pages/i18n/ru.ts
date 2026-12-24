// ru 的译文。取自 pd.ignore 下几个仓库的译文（均为 GPLv3）：shattered-pixel-dungeon（提交 0fbf411d7）、
// espd（提交 a370e2d7）、remixed-dungeon（提交 b2a2e03d4）。每一条取自哪里见同目录的 ru.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  AboutScene: {
    title: 'Об игре',
    text: 'Код и графика: Watabou\nМузыка: Cube_Code\n\nЭта игра вдохновлена Brogue Брайана Уокера. Попробуйте её на Windows, Mac OS или Linux - это потрясающе! ;)\n\nПодробности - на официальном сайте:',
    portedFrom: 'Портировано с {game}',
    edition:
      'Это версия Pixel Dungeon, переписанная с нуля на TypeScript и выпущенная под GPLv3. Графика взята из Pixel Dungeon от Watabou (GPLv3), собрана в одно изображение и преобразована в WebP.',
    translations:
      'Переводы взяты из Shattered Pixel Dungeon, Easier Sprouted PD и Remixed Dungeon, с изменениями и дополнениями.',
  },
  AmuletScene: {
    amulet: 'Амулет Индора',
    text: 'Наконец-то, он в твоих руках, Амулет Индора. Ты обретёшь могущество, позволяющее покорить всех и вся или подаришь человечеству мир и процветание, или что-то типа того. В любом случае, твоя жизнь изменится навсегда, а игра на этом завершится. С другой стороны, ты можешь пожить обычной смертной жизнью ещё немного.',
    exit: 'На сегодня хватит',
    stay: 'Ещё не время',
  },
  BadgesScene: {
    title: 'Твои медали',
    locked: 'Закрытая медаль',
  },
  ExitButton: {
    back: 'Назад',
  },
  InterlevelScene: {
    descending: 'Ты спускаешься вниз',
    ascending: 'Ты поднимаешься наверх',
    loading: 'Идёт загрузка',
    resurrecting: 'Идёт воскрешение',
    returning: 'Идёт телепортация',
    falling: 'Ты падаешь в пропасть!',
    fileNotFound: 'Файл не найден. К чему бы это...',
    error: 'Что-то пошло не так...',
  },
  RankingsScene: {
    title: 'Лучшие Результаты',
    noGames: 'Не было сыграно ещё ни одной игры.',
    total: 'Игр сыграно: ',
    noInfo: 'Нет дополнительной информации',
    unreadable: 'Не удалось прочитать рейтинг.',
  },
  StartScene: {
    selectHero: 'Выбери героя',
    challenges: 'Испытания',
    unlock: 'Чтобы открыть этот класс, победи 3-го босса любым другим классом',
    load: 'Загрузить Игру',
    newGame: 'Новая игра',
    erase: 'Стереть текущую игру',
    depthLevel: 'Этаж: {depth}, уровень: {level}',
    really: 'Точно начать новую игру?',
    warning: 'Прогресс текущей игры будет потерян.',
    yes: 'Да, начать новую игру',
    no: 'Нет, вернуться в меню',
    winTheGame: 'Чтобы открыть «Испытания», пройди игру любым персонажем.',
    damagedSave:
      'Сохранение этого класса не читается. При начале новой игры будет сделана его копия.',
  },
  SurfaceScene: {
    pet: 'Питомец',
    gameOver: 'Игра окончена',
  },
  TitleScene: {
    name: 'Pixel Dungeon',
    play: 'Играть',
    rankings: 'Рекорды',
    badges: 'Медали',
    about: 'Об игре',
    settings: 'Настройки',
    exit: 'Выйти',
    stay: 'Остаться',
    leaveAnyway: 'Всё равно выйти',
  },
} satisfies Translation<typeof en, 'ru'>;
