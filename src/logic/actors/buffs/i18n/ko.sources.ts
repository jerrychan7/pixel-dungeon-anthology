// 每条 ko 译文出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

// own 是没照抄的原因。
export default {
  'Amok.name': ['shattered', 'actors.buffs.amok.name'],
  'Barkskin.name': ['shattered', 'actors.buffs.barkskin.name'],
  'Bleeding.name': ['shattered', 'actors.buffs.bleeding.name'],
  'Bleeding.death': {
    from: ['shattered', 'actors.buffs.bleeding.ondeath'],
    edits: [['죽었다...', '죽었습니다...']],
    reason: '对照英文复查后修改（术语、语体、人称或错误）',
  },
  'Blindness.name': ['shattered', 'actors.buffs.blindness.name'],
  'Burning.burnsUp': {
    from: ['shattered', 'actors.buffs.burning.burnsup'],
    edits: [
      ['붙었다!', '붙었습니다!'],
      ['에 불이 붙었습니다', '이(가) 불타 없어졌습니다'],
    ],
    reason: '对照英文复查后修改（术语、语体、人称或错误）',
  },
  'Burning.death': {
    from: ['shattered', 'actors.buffs.burning.ondeath'],
    edits: [['사망했다...', '사망했습니다...']],
    reason: '对照英文复查后修改（术语、语体、人称或错误）',
  },
  'Burning.name': ['shattered', 'actors.buffs.burning.name'],
  'Charm.name': ['shattered', 'actors.buffs.charm.name'],
  'Combo.hit': ['shattered', 'actors.buffs.combo.combo'],
  'Combo.name': ['shattered', 'actors.buffs.combo.name'],
  'Cripple.name': ['shattered', 'actors.buffs.cripple.name'],
  'Disguise.warrior': { own: '自译，未经母语者审校' },
  'Disguise.mage': { own: '自译，未经母语者审校' },
  'Disguise.rogue': { own: '自译，未经母语者审校' },
  'Disguise.huntress': { own: '自译，未经母语者审校' },
  'Frost.name': ['shattered', 'actors.buffs.frost.name'],
  'Fury.name': ['shattered', 'actors.buffs.fury.name'],
  'GasesImmunity.name': { own: '自译，未经母语者审校' },
  'Hunger.hungry': {
    from: ['shattered', 'actors.buffs.hunger.onhungry'],
    edits: [['고프다.', '고픕니다.']],
    reason: '对照英文复查后修改（术语、语体、人称或错误）',
  },
  'Hunger.starving': {
    from: ['shattered', 'actors.buffs.hunger.onstarving'],
    edits: [['굶주렸다!', '굶주렸습니다!']],
    reason: '对照英文复查后修改（术语、语体、人称或错误）',
  },
  'Hunger.death': {
    from: ['shattered', 'actors.buffs.hunger.ondeath'],
    edits: [['죽었다...', '죽었습니다...']],
    reason: '对照英文复查后修改（术语、语体、人称或错误）',
  },
  'Hunger.hungryName': ['shattered', 'actors.buffs.hunger.hungry'],
  'Hunger.starvingName': ['shattered', 'actors.buffs.hunger.starving'],
  'Invisibility.name': ['shattered', 'actors.buffs.invisibility.name'],
  'Levitation.name': ['shattered', 'actors.buffs.levitation.name'],
  'Light.name': ['shattered', 'actors.buffs.light.name'],
  'MindVision.name': ['shattered', 'actors.buffs.mindvision.name'],
  'Ooze.killed': ['shattered', 'actors.char.kill'],
  'Ooze.name': ['shattered', 'actors.buffs.ooze.name'],
  'Paralysis.name': ['shattered', 'actors.buffs.paralysis.name'],
  'Poison.name': ['shattered', 'actors.buffs.poison.name'],
  'Poison.death': {
    from: ['shattered', 'actors.buffs.poison.ondeath'],
    edits: [['중독사하였다...', '중독사했습니다...']],
    reason: '对照英文复查后修改（术语、语体、人称或错误）',
  },
  'Rage.name': { own: '自译，未经母语者审校' },
  'Roots.name': ['shattered', 'actors.buffs.roots.name'],
  'Shadows.name': ['shattered', 'actors.buffs.shadows.name'],
  'Slow.name': ['shattered', 'actors.buffs.slow.name'],
  'SnipersMark.name': ['shattered', 'actors.buffs.snipersmark.name'],
  'Terror.name': ['shattered', 'actors.buffs.terror.name'],
  'Vertigo.name': ['shattered', 'actors.buffs.vertigo.name'],
  'Weakness.name': ['shattered', 'actors.buffs.weakness.name'],
} satisfies TranslationSources<typeof en>;
