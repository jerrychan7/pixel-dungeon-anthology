// 中文。取自 pd.ignore 下几个仓库的简体中文（均为 GPLv3），取用次序：shattered-pixel-dungeon（提交 0fbf411d7）、
// espd（提交 a370e2d7）、remixed-dungeon（提交 b2a2e03d4）。每一条取自哪里见同目录的 zh-Hans.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  ActionLabel: {
    drink: '饮用',
    drop: '放下',
    throw: '扔出',
    endTheGame: '结束游戏',
    apply: '改造',
    equip: '装备',
    unequip: '取下',
    shatter: '击碎',
    set: '设置',
    return: '返回',
    read: '阅读',
    light: '点燃',
    spectralBlades: '灵魂飞刃',
    moltenEarth: '熔岩之怒',
    smokeBomb: '烟幕爆炸',
    heroicLeap: '英勇之跃',
    open: '打开',
    eat: '食用',
    mine: '采掘',
    zap: '释放',
    merge: '合并',
    disenchant: '分解',
    reforge: '重铸',
    plant: '种植',
  },
  About: {
    sourceCode: '本版源代码',
    licenses: '开源许可',
  },
  Language: {
    loadFailed: '{name}没有载入成功，先显示英文。',
    retry: '重试',
    retrying: '正在重试……',
    connectionFailed: '{name}没有载入成功，请检查网络。',
    refresh: '游戏更新过了，请刷新页面。',
    close: '关闭',
  },
  App: {
    newVersion: '新版本已经准备好了。',
    update: '更新',
    pageTitle: 'Pixel Dungeon Anthology: Web Edition（像素地牢合集·网页版）',
    readingSaves: '正在读存档……',
    loadingImages: '正在载入图片',
    imageProgress: '载入图片的进度',
    retry: '重试',
    slow: '用了很久还没有结果。可以接着等，或者刷新页面。',
    saveFailed: '存档没有写成功，现在关掉页面会丢进度。',
    saveFull:
      '存档没有写进去：浏览器的存储空间不够了。请腾出一些空间。不要清除本网站的数据，否则存档会丢失。',
    close: '关闭',
    pageFailed: '页面没有载入成功。请检查网络后重试。',
    newerSave:
      '这份存档是更新版本的游戏写的。请刷新页面，换到最新版本。存档没有被改动。如果刷新以后还看到这句话，请过一会儿再试。',
    refresh: '刷新页面',
  },
  Failure: {
    openSavesDetail: '打不开存档的数据库。',
    saveSlowDetail: '存档很久没有写完。',
    seeConsole: '详细原因写在浏览器控制台里。',
    startFailed: '游戏启动失败，请刷新页面。',
    unsupported: '这个浏览器玩不了。',
    unsupportedDetail:
      '浏览器不支持存档要用的功能（navigator.locks 和 IndexedDB）。浏览器太旧，或者网址是局域网里的 http 地址时会这样：要用 https 或者 localhost 打开。',
    tooOldDetail: '浏览器太旧了，请更新，或者换一个浏览器。',
    readSaves: '读存档失败。',
    openElsewhere: '游戏已经在另一个标签页里打开。关掉那一个，再点重试。',
    images: '图片没有载入成功。重试不行的话，请刷新页面。',
    imagesDetail: '有 {count} 张图片没载入成功：{names}。',
    crashed: '游戏出错了，请刷新页面。',
    screen: '画面出错，请刷新页面。',
    screenStart: '画面启动失败。',
    webgl2:
      '这个浏览器打不开 WebGL2，画不出地牢。请换用新版的浏览器，或者在浏览器设置里打开硬件加速。',
    endRun: '结束这一局时出错，请刷新页面。',
    listSeparator: '、',
  },
} satisfies Translation<typeof en, 'zh-Hans'>;
