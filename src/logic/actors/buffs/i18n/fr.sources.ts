// 每条 fr 译文出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

// own 是没照抄的原因。
export default {
  'Amok.name': ['shattered', 'actors.buffs.amok.name'],
  'Barkskin.name': ['shattered', 'actors.buffs.barkskin.name'],
  'Bleeding.name': ['shattered', 'actors.buffs.bleeding.name'],
  'Bleeding.death': ['shattered', 'actors.buffs.bleeding.ondeath'],
  'Blindness.name': ['shattered', 'actors.buffs.blindness.name'],
  'Burning.burnsUp': {
    from: ['shattered', 'actors.buffs.burning.burnsup'],
    edits: [['%s brûle ', '{item} brûle ']],
    reason: '按评审意见订正拼写、标点、语法和误译',
  },
  'Burning.death': { own: '原译文不能直接用；自译，未经母语者审校' },
  'Burning.name': ['shattered', 'actors.buffs.burning.name'],
  'Charm.name': ['shattered', 'actors.buffs.charm.name'],
  'Combo.hit': {
    from: ['shattered', 'actors.buffs.combo.combo'],
    edits: [['%d coups ', '{count} coups ']],
    reason: '按评审意见订正拼写、标点、语法和误译',
  },
  'Combo.name': {
    own: '自译，未经母语者审校',
  },
  'Cripple.name': {
    from: ['shattered', 'actors.buffs.cripple.name'],
    edits: [['ralenti', 'estropié']],
    reason: '两样东西在这种语言里同名，改开',
  },
  'Disguise.warrior': { own: '自译，未经母语者审校' },
  'Disguise.mage': { own: '自译，未经母语者审校' },
  'Disguise.rogue': { own: '自译，未经母语者审校' },
  'Disguise.huntress': { own: '自译，未经母语者审校' },
  'Frost.name': ['shattered', 'actors.buffs.frost.name'],
  'Fury.name': {
    from: ['remixed', 'FuryBuff_Name'],
    reason: '更高次序仓库里同一个英文词是连击招式的名字，不是这个状态',
  },
  'GasesImmunity.name': {
    own: '自译，未经母语者审校',
  },
  'Hunger.hungry': ['shattered', 'actors.buffs.hunger.onhungry'],
  'Hunger.starving': {
    from: ['shattered', 'actors.buffs.hunger.onstarving'],
    edits: [['êtes affamé', 'mourez de faim']],
    reason: '按核对意见订正：不写死主角性别，订正误译、漏句和用词',
  },
  'Hunger.death': {
    from: ['shattered', 'actors.buffs.hunger.ondeath'],
    edits: [['êtes mort de', 'avez succombé à la']],
    reason: '按核对意见订正：不写死主角性别，订正误译、漏句和用词',
  },
  'Hunger.hungryName': ['shattered', 'actors.buffs.hunger.hungry'],
  'Hunger.starvingName': ['shattered', 'actors.buffs.hunger.starving'],
  'Invisibility.name': {
    own: '自译，未经母语者审校',
  },
  'Levitation.name': ['shattered', 'actors.buffs.levitation.name'],
  'Light.name': ['shattered', 'actors.buffs.light.name'],
  'MindVision.name': ['shattered', 'actors.buffs.mindvision.name'],
  'Ooze.killed': { own: '原译文不能直接用；自译，未经母语者审校' },
  'Ooze.name': ['shattered', 'actors.buffs.ooze.name'],
  'Paralysis.name': ['shattered', 'actors.buffs.paralysis.name'],
  'Poison.name': ['shattered', 'actors.buffs.poison.name'],
  'Poison.death': { own: '原译文不能直接用；自译，未经母语者审校' },
  'Rage.name': {
    own: '自译，未经母语者审校',
  },
  'Roots.name': ['shattered', 'actors.buffs.roots.name'],
  'Shadows.name': ['shattered', 'actors.buffs.shadows.name'],
  'Slow.name': ['shattered', 'actors.buffs.slow.name'],
  'SnipersMark.name': {
    own: '自译，未经母语者审校',
  },
  'Terror.name': {
    own: '自译，未经母语者审校',
  },
  'Vertigo.name': ['shattered', 'actors.buffs.vertigo.name'],
  'Weakness.name': ['shattered', 'actors.buffs.weakness.name'],
} satisfies TranslationSources<typeof en>;
