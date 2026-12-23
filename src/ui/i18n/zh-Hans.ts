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
    stillFailed: '{name}还是没有载入成功，请检查网络。',
    refresh: '游戏更新过了，请刷新页面。',
    close: '关闭',
  },
} satisfies Translation<typeof en, 'zh-Hans'>;
