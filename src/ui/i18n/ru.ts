// ru 的译文。取自 pd.ignore 下几个仓库（均为 GPLv3）：shattered-pixel-dungeon（提交 0fbf411d7）、
// remixed-dungeon（提交 b2a2e03d4）。每一条取自哪里见同目录的 ru.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  ActionLabel: {
    drink: 'ВЫПИТЬ',
    drop: 'ВЫЛОЖИТЬ',
    throw: 'БРОСИТЬ',
    endTheGame: 'ЗАКОНЧИТЬ ИГРУ',
    apply: 'ПРИМЕНИТЬ',
    equip: 'НАДЕТЬ',
    unequip: 'СНЯТЬ',
    shatter: 'РАЗБИТЬ',
    set: 'УСТАНОВИТЬ',
    return: 'ВЕРНУТЬСЯ',
    read: 'ЧИТАТЬ',
    light: 'ЗАЖЕЧЬ',
    spectralBlades: 'ПРИЗРАЧНЫЕ КЛИНКИ',
    moltenEarth: 'РАСПЛАВЛЕННАЯ ЗЕМЛЯ',
    smokeBomb: 'ДЫМОВАЯ ШАШКА',
    heroicLeap: 'БОГАТЫРСКИЙ РЫВОК',
    open: 'ОТКРЫТЬ',
    eat: 'СЪЕСТЬ',
    mine: 'ДОБЫВАТЬ',
    zap: 'ИСПОЛЬЗОВАТЬ',
    disenchant: 'РАЗВОПЛОТИТЬ',
    reforge: 'ПЕРЕКОВАТЬ',
    plant: 'ПОСАДИТЬ',
  },
  About: {
    sourceCode: 'Исходный код этой версии',
    licenses: 'Лицензии',
  },
  Language: {
    loadFailed: 'Не удалось загрузить язык: {name}. Показан английский.',
    retry: 'Повторить',
    retrying: 'Повторная попытка…',
    stillFailed: 'Всё ещё не удаётся загрузить язык: {name}. Проверьте подключение.',
    refresh: 'Игра обновилась. Обновите страницу.',
    close: 'Закрыть',
  },
  App: {
    pageTitle: 'Pixel Dungeon Anthology: веб-издание',
    readingSaves: 'Чтение сохранений...',
    loadingImages: 'Загрузка изображений',
    imageProgress: 'Ход загрузки изображений',
    retry: 'Повторить',
    slow: 'Это занимает много времени. Можно подождать ещё или обновить страницу.',
    saveFailed: 'Не удалось сохранить игру. Если закрыть страницу сейчас, прогресс будет потерян.',
  },
  Failure: {
    openSavesDetail: 'Браузер не смог открыть базу сохранений.',
    saveSlowDetail: 'Сохранение игры занимает слишком много времени.',
    seeConsole: 'Подробности - в консоли браузера.',
    startFailed: 'Не удалось запустить игру. Обновите страницу.',
    unsupported: 'Этот браузер не может запустить игру.',
    unsupportedDetail:
      'В браузере нет функций, нужных для сохранения (navigator.locks и IndexedDB). Так бывает, если браузер слишком старый или игра открыта по http-адресу в локальной сети: используйте https или localhost.',
    readSaves: 'Не удалось прочитать сохранения.',
    openElsewhere: 'Игра уже открыта в другой вкладке. Закройте её и нажмите «Повторить».',
    images: 'Не удалось загрузить изображения.',
    imagesDetail: 'Не загружено изображений: {count} ({names}).',
    crashed: 'В игре произошла ошибка. Обновите страницу.',
    screen: 'Ошибка на экране. Обновите страницу.',
    screenStart: 'Не удалось запустить экран.',
    webgl2:
      'Этот браузер не может открыть WebGL2, поэтому подземелье не нарисовать. Используйте более новый браузер или включите аппаратное ускорение в настройках.',
    endRun: 'Ошибка при завершении забега. Обновите страницу.',
    listSeparator: ', ',
  },
} satisfies Translation<typeof en, 'ru'>;
