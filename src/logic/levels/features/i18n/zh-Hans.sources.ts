// 每条简体中文出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

// 每条取自哪个仓库的哪一条；第三项是取用时去掉的后缀。own 是没照抄的原因。
export default {
  'Sign.deadEnd': ['remixed', 'Dungeon_DeadEnd'],
  'Sign.tip1': ['remixed', 'Dungeon_Tips_0'],
  'Sign.tip2': ['remixed', 'Dungeon_Tips_1'],
  'Sign.tip3': {
    from: ['remixed', 'Dungeon_Tips_2'],
    reason: '取自 remixed 的 Dungeon_Tips_2，去掉仓库译文首尾的空格',
  },
  'Sign.tip4': { own: '三家没有这句的译文，自译' },
  'Sign.tip5': {
    from: ['remixed', 'Dungeon_Tips_4'],
    edits: [['黏', '粘']],
    reason: '取自 remixed 的 Dungeon_Tips_4，专名按译名表替换',
  },
  'Sign.tip6': ['remixed', 'Dungeon_Tips_5'],
  'Sign.tip7': {
    from: ['remixed', 'Dungeon_Tips_6'],
    edits: [['药水', '药剂']],
    reason: '药水统一成物品名用的药剂',
  },
  'Sign.tip8': {
    from: ['remixed', 'Dungeon_Tips_7'],
    edits: [
      ['饥饿的时候', '肚子饿'],
      ['饥肠辘辘', '快饿死'],
    ],
    reason: 'remixed 的 Dungeon_Tips_7「饥肠辘辘时会」没有译出 starving 和 hungry 的区别',
  },
  'Sign.tip9': { own: 'remixed 的英文不同，译成了「突袭必中」，原版是更容易命中；自译' },
  'Sign.tip10': ['remixed', 'Dungeon_Tips_9'],
  'Sign.tip11': ['remixed', 'Dungeon_Tips_10'],
  'Sign.tip12': {
    from: ['remixed', 'Dungeon_Tips_11'],
    edits: [
      ['被', '同时被几只'],
      ['躲', '退'],
    ],
    reason: 'remixed 的 Dungeon_Tips_11 漏译「同时被几只怪物攻击」，「躲到门后」改成「退到门后」',
  },
  'Sign.tip13': { own: 'remixed 的英文不同，自译' },
  'Sign.tip14': {
    own: 'remixed 的 Dungeon_Tips_13 把丢失的东西译成「所有的道具」，原版只说丢失这些十字架',
  },
  'Sign.tip15': ['remixed', 'Dungeon_Tips_14'],
  'Sign.tip16': {
    from: ['remixed', 'Dungeon_Tips_15'],
    edits: [[' 地牢里的安全房', '让地牢生活更安全']],
    reason: 'remixed 的 Dungeon_Tips_15「地牢里的安全房」意思不对，原版是让地牢生活更安全',
  },
  'Sign.tip17': ['remixed', 'Dungeon_Tips_16'],
  'Sign.tip18': { own: '三家没有这句的译文，自译' },
  'Sign.tip19': { own: '三家没有这句的译文，自译；dungeon spirits 统一译地牢之灵' },
  'Sign.tip20': ['remixed', 'Dungeon_Tips_19'],
  'Sign.tip21': ['remixed', 'Dungeon_Tips_20'],
  'Sign.burn': { own: '三家没有这句的译文，自译' },
  'Chasm.title': ['shattered', 'levels.features.chasm.chasm'],
  'Chasm.yes': ['shattered', 'levels.features.chasm.yes'],
  'Chasm.no': {
    from: ['shattered', 'levels.features.chasm.no'],
    edits: [['改主', '改变主']],
    reason: '通用句全项目统一说法',
  },
  'Chasm.jump': ['remixed', 'Chasm_Jump'],
  'Chasm.onDeath': {
    from: ['shattered', 'levels.features.chasm.ondeath'],
    edits: [['...', '……']],
    reason: '标点统一成中文写法',
  },
  'AlchemyPot.selectSeed': ['espd', 'levels.features.alchemypot.select_seed'],
} satisfies TranslationSources<typeof en>;
