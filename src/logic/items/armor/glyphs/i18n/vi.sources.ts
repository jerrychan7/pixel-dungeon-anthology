// 每条越南语译文出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

export default {
  'Affection.name': {
    from: ['shattered', 'items.armor.glyphs.affection.name'],
    edits: [['%s của sự quyến rũ', '{item} quyến rũ']],
    reason: '对照英文改正，未经母语者审校',
  },
  'AntiEntropy.name': {
    from: ['shattered', 'items.armor.curses.antientropy.name'],
    edits: [['%s của sự hấp thụ nhiệt', '{item} chống entropy']],
    reason: '对照英文改正，未经母语者审校',
  },
  'AutoRepair.name': { own: '自译，未经母语者审校' },
  'Bounce.name': { own: '自译，未经母语者审校' },
  'Displacement.name': ['shattered', 'items.armor.curses.displacement.name'],
  'Entanglement.name': {
    from: ['shattered', 'items.armor.glyphs.entanglement.name'],
    edits: [['%s của sự vướng víu', '{item} vướng víu']],
    reason: '对照英文改正，未经母语者审校',
  },
  'Metabolism.name': {
    from: ['shattered', 'items.armor.curses.metabolism.name'],
    edits: [['%s của sự trao đổi chất', '{item} trao đổi chất']],
    reason: '对照英文改正，未经母语者审校',
  },
  'Multiplicity.name': {
    from: ['shattered', 'items.armor.curses.multiplicity.name'],
    edits: [['%s của sự nhân bản', '{item} phân thân']],
    reason: '对照英文改正，未经母语者审校',
  },
  'Potential.name': {
    from: ['shattered', 'items.armor.glyphs.potential.name'],
    edits: [['%s của tiềm năng', '{item} tích điện']],
    reason: '对照英文改正，未经母语者审校',
  },
  'Stench.name': {
    from: ['shattered', 'items.armor.curses.stench.name'],
    edits: [['%s của sự hôi thối', '{item} hôi thối']],
    reason: '对照英文改正，未经母语者审校',
  },
  'Viscosity.name': {
    from: ['shattered', 'items.armor.glyphs.viscosity.name'],
    edits: [['%s của sự trì hoãn', '{item} trì hoãn']],
    reason: '对照英文改正，未经母语者审校',
  },
  'Viscosity.status': {
    from: ['shattered', 'items.armor.glyphs.viscosity.deferred'],
    edits: [['được hoãn lại %d', 'hoãn {damage}']],
    reason: '对照英文改正，未经母语者审校',
  },
  'Viscosity.deferred': { own: '自译，未经母语者审校' },
  'Viscosity.killed': { own: '自译，未经母语者审校' },
} satisfies TranslationSources<typeof en>;
