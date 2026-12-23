// 每条Türkçe出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

export default {
  'Affection.name': {
    from: ['shattered', 'items.armor.glyphs.affection.name'],
    edits: [['Hayranlık veren %s', 'büyüleyen {item}']],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'AntiEntropy.name': {
    from: ['shattered', 'items.armor.curses.antientropy.name'],
    edits: [['Anti entropi %s', 'entropi karşıtı {item}']],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'AutoRepair.name': { own: '自译，未经母语者审校' },
  'Bounce.name': { own: '自译，未经母语者审校' },
  'Displacement.name': {
    from: ['shattered', 'items.armor.curses.displacement.name'],
    edits: [['Boşluk dolduran %s', 'yer değiştiren {item}']],
    reason: '原译文意思错、漏译或占位接错，对照英文改正；未经母语者审校',
  },
  'Entanglement.name': {
    from: ['shattered', 'items.armor.glyphs.entanglement.name'],
    edits: [['Dolaştıran %s', 'dolaştıran {item}']],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'Metabolism.name': {
    from: ['shattered', 'items.armor.curses.metabolism.name'],
    edits: [['Metabolistik %s', 'metabolik {item}']],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'Multiplicity.name': {
    from: ['shattered', 'items.armor.curses.multiplicity.name'],
    edits: [['Çoğaltan %s', 'çoğaltan {item}']],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'Potential.name': {
    from: ['shattered', 'items.armor.glyphs.potential.name'],
    edits: [['Potansiyel veren %s', 'potansiyelli {item}']],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'Stench.name': ['shattered', 'items.armor.curses.stench.name'],
  'Viscosity.name': {
    from: ['shattered', 'items.armor.glyphs.viscosity.name'],
    edits: [['Yumuşak %s', 'ağdalı {item}']],
    reason: '原译文意思错、漏译或占位接错，对照英文改正；未经母语者审校',
  },
  'Viscosity.status': ['shattered', 'items.armor.glyphs.viscosity.deferred'],
  'Viscosity.deferred': { own: '自译，未经母语者审校' },
  'Viscosity.killed': { own: '自译，未经母语者审校' },
} satisfies TranslationSources<typeof en>;
