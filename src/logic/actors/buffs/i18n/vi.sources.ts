// 每条越南语译文出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

export default {
  'Amok.name': {
    from: ['shattered', 'actors.buffs.amok.name'],
    edits: [['điên cuồng', 'Điên cuồng']],
    reason: '对照英文改正，未经母语者审校',
  },
  'Barkskin.name': {
    from: ['shattered', 'actors.buffs.barkskin.name'],
    edits: [['da vỏ cây', 'Da vỏ cây']],
    reason: '对照英文改正，未经母语者审校',
  },
  'Bleeding.name': {
    from: ['shattered', 'actors.buffs.bleeding.name'],
    edits: [['chảy máu', 'Chảy máu']],
    reason: '对照英文改正，未经母语者审校',
  },
  'Bleeding.death': ['shattered', 'actors.buffs.bleeding.ondeath'],
  'Blindness.name': {
    from: ['shattered', 'actors.buffs.blindness.name'],
    edits: [['mù', 'Mù']],
    reason: '对照英文改正，未经母语者审校',
  },
  'Burning.burnsUp': ['shattered', 'actors.buffs.burning.burnsup'],
  'Burning.death': ['shattered', 'actors.buffs.burning.ondeath'],
  'Burning.name': {
    from: ['shattered', 'actors.buffs.burning.name'],
    edits: [['cháy', 'Cháy']],
    reason: '对照英文改正，未经母语者审校',
  },
  'Charm.name': {
    from: ['shattered', 'actors.buffs.charm.name'],
    edits: [['mê hoặc', 'Mê hoặc']],
    reason: '对照英文改正，未经母语者审校',
  },
  'Combo.hit': ['shattered', 'actors.buffs.combo.combo'],
  'Combo.name': {
    from: ['shattered', 'actors.buffs.combo.name'],
    edits: [['chuỗi tấn công', 'Chuỗi tấn công']],
    reason: '对照英文改正，未经母语者审校',
  },
  'Cripple.name': {
    from: ['shattered', 'actors.buffs.cripple.name'],
    edits: [['què', 'Què']],
    reason: '对照英文改正，未经母语者审校',
  },
  'Disguise.warrior': { own: '自译，未经母语者审校' },
  'Disguise.mage': { own: '自译，未经母语者审校' },
  'Disguise.rogue': { own: '自译，未经母语者审校' },
  'Disguise.huntress': { own: '自译，未经母语者审校' },
  'Frost.name': {
    from: ['shattered', 'actors.buffs.frost.name'],
    edits: [['đóng băng', 'Đóng băng']],
    reason: '对照英文改正，未经母语者审校',
  },
  'Fury.name': {
    from: ['remixed', 'FuryBuff_Name'],
    edits: [['Cuồng Nộ', 'Cuồng nộ']],
    reason: '对照英文改正，未经母语者审校',
  },
  'GasesImmunity.name': { own: '自译，未经母语者审校' },
  'Hunger.hungry': ['shattered', 'actors.buffs.hunger.onhungry'],
  'Hunger.starving': ['shattered', 'actors.buffs.hunger.onstarving'],
  'Hunger.death': ['shattered', 'actors.buffs.hunger.ondeath'],
  'Hunger.hungryName': ['shattered', 'actors.buffs.hunger.hungry'],
  'Hunger.starvingName': ['shattered', 'actors.buffs.hunger.starving'],
  'Invisibility.name': {
    from: ['shattered', 'actors.buffs.invisibility.name'],
    edits: [['tàng hình', 'Tàng hình']],
    reason: '对照英文改正，未经母语者审校',
  },
  'Levitation.name': {
    from: ['shattered', 'actors.buffs.levitation.name'],
    edits: [['lơ lửng', 'Lơ lửng']],
    reason: '对照英文改正，未经母语者审校',
  },
  'Light.name': {
    from: ['shattered', 'actors.buffs.light.name'],
    edits: [['được chiếu sáng', 'Được chiếu sáng']],
    reason: '对照英文改正，未经母语者审校',
  },
  'MindVision.name': {
    from: ['shattered', 'actors.buffs.mindvision.name'],
    edits: [['tâm nhãn', 'Tâm nhãn']],
    reason: '对照英文改正，未经母语者审校',
  },
  'Ooze.killed': ['shattered', 'actors.char.kill'],
  'Ooze.name': {
    from: ['shattered', 'actors.buffs.ooze.name'],
    edits: [['chất nhầy ăn da', 'Chất nhầy ăn mòn']],
    reason: '对照英文改正，未经母语者审校',
  },
  'Paralysis.name': {
    from: ['shattered', 'actors.buffs.paralysis.name'],
    edits: [['tê liệt', 'Tê liệt']],
    reason: '对照英文改正，未经母语者审校',
  },
  'Poison.name': {
    from: ['shattered', 'actors.buffs.poison.name'],
    edits: [['trúng độc', 'Trúng độc']],
    reason: '对照英文改正，未经母语者审校',
  },
  'Poison.death': ['shattered', 'actors.buffs.poison.ondeath'],
  'Rage.name': { own: '自译，未经母语者审校' },
  'Roots.name': {
    from: ['shattered', 'actors.buffs.roots.name'],
    edits: [['bám rễ', 'Bám rễ']],
    reason: '对照英文改正，未经母语者审校',
  },
  'Shadows.name': {
    from: ['shattered', 'actors.buffs.shadows.name'],
    edits: [['hoà vào bóng tối', 'Hòa vào bóng tối']],
    reason: '对照英文改正，未经母语者审校',
  },
  'Slow.name': {
    from: ['shattered', 'actors.buffs.slow.name'],
    edits: [['bị làm chậm', 'Bị làm chậm']],
    reason: '对照英文改正，未经母语者审校',
  },
  'SnipersMark.name': { own: '自译，未经母语者审校' },
  'Terror.name': { own: '自译，未经母语者审校' },
  'Vertigo.name': {
    from: ['shattered', 'actors.buffs.vertigo.name'],
    edits: [['chóng mặt', 'Chóng mặt']],
    reason: '对照英文改正，未经母语者审校',
  },
  'Weakness.name': {
    from: ['shattered', 'actors.buffs.weakness.name'],
    edits: [['suy yếu', 'Suy yếu']],
    reason: '对照英文改正，未经母语者审校',
  },
} satisfies TranslationSources<typeof en>;
