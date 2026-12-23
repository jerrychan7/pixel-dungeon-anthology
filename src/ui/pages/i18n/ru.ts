// ru 的译文。取自 pd.ignore 下几个仓库的译文（均为 GPLv3）：shattered-pixel-dungeon（提交 0fbf411d7）、
// espd（提交 a370e2d7）、remixed-dungeon（提交 b2a2e03d4）。每一条取自哪里见同目录的 ru.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  AboutScene: {
    title: 'Об игре',
  },
  AmuletScene: {
    amulet: 'Амулет Индора',
    text: 'Наконец-то, он в твоих руках, Амулет Эндора. Ты обретёшь могущество, позволяющее покорить всех и вся или подаришь человечеству мир и процветание, или что-то типа того. В любом случае, твоя жизнь изменится навсегда, а игра на этом завершится. С другой стороны, ты можешь побыть жалким смертным ещё немного.',
    exit: 'На сегодня хватит',
    stay: 'Я ещё не закончил',
  },
  BadgesScene: {
    title: 'Ваши медали',
  },
  ExitButton: {
    back: 'Назад',
  },
  InterlevelScene: {
    descending: 'Вы спускаетесь вниз',
    ascending: 'Вы поднимаетесь вверх',
    loading: 'Идёт загрузка',
    resurrecting: 'Идет воскрешение',
    returning: 'Идет телепортация',
    falling: 'Вы упали в пропасть!',
    fileNotFound: 'Файл не найден. К чему бы это...',
    error: 'Что-то пошло не так...',
  },
  RankingsScene: {
    title: 'Лучшие Результаты',
    noGames: 'Не было сыграно ещё ни одной игры.',
    total: 'Игр сыграно:',
    noInfo: 'Нет дополнительной информации',
  },
  StartScene: {
    challenges: 'Испытания',
    load: 'Загрузить Игру',
    newGame: 'Новая игра',
    really: 'Вы точно хотите начать новую игру?',
    warning: 'Прогресс текущей игры будет потерян.',
    yes: 'Да, начать новую игру',
    no: 'Нет, вернуться в меню',
    winTheGame: 'Чтобы открыть "Испытания", пройдите игру любым персонажем.',
  },
  SurfaceScene: {
    gameOver: 'Игра окончена',
  },
  TitleScene: {
    play: 'Играть',
    rankings: 'Рекорды',
    badges: 'Медали',
    about: 'Об игре',
    settings: 'Настройки',
  },
} satisfies Translation<typeof en, 'ru'>;
