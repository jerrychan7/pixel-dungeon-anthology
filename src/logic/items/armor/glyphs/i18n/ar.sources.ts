// 每条العربية出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

export default {
  'Affection.name': {
    from: ['shattered', 'items.armor.glyphs.affection.name'],
    edits: [['%s المودة', '{item} بنقش المودة']],
    reason: '对照英文通读后改正语法和用词',
  },
  'AntiEntropy.name': {
    from: ['shattered', 'items.armor.curses.antientropy.name'],
    edits: [['%s مضاد للإنتروبيا', '{item} بنقش مضاد الإنتروبيا']],
    reason: '对照英文通读后改正语法和用词',
  },
  'AutoRepair.name': { own: '自译，未经母语者审校' },
  'Bounce.name': { own: '自译，未经母语者审校' },
  'Displacement.name': {
    from: ['shattered', 'items.armor.curses.displacement.name'],
    edits: [['%s الإزاحة', '{item} بنقش الإزاحة']],
    reason: '对照英文通读后改正语法和用词',
  },
  'Entanglement.name': {
    from: ['shattered', 'items.armor.glyphs.entanglement.name'],
    edits: [['%s التشابك', '{item} بنقش التشابك']],
    reason: '对照英文通读后改正语法和用词',
  },
  'Metabolism.name': {
    from: ['shattered', 'items.armor.curses.metabolism.name'],
    edits: [['%s الأيض', '{item} بنقش الأيض']],
    reason: '对照英文通读后改正语法和用词',
  },
  'Multiplicity.name': {
    from: ['shattered', 'items.armor.curses.multiplicity.name'],
    edits: [['%s التعدد', '{item} بنقش التعدد']],
    reason: '对照英文通读后改正语法和用词',
  },
  'Potential.name': {
    from: ['shattered', 'items.armor.glyphs.potential.name'],
    edits: [['%s الإمكانات', '{item} بنقش الإمكانات']],
    reason: '对照英文通读后改正语法和用词',
  },
  'Stench.name': {
    from: ['shattered', 'items.armor.curses.stench.name'],
    edits: [['%s النتنة', '{item} بنقش النتانة']],
    reason: '对照英文通读后改正语法和用词',
  },
  'Viscosity.name': {
    from: ['shattered', 'items.armor.glyphs.viscosity.name'],
    edits: [['%s اللزوجة', '{item} بنقش اللزوجة']],
    reason: '对照英文通读后改正语法和用词',
  },
  'Viscosity.status': {
    from: ['shattered', 'items.armor.glyphs.viscosity.deferred'],
    edits: [['مؤجل %d', 'ضرر مؤجل: {damage}']],
    reason: '对照英文通读后改正语法和用词',
  },
  'Viscosity.deferred': { own: '自译，未经母语者审校' },
  'Viscosity.killed': { own: '自译，未经母语者审校' },
} satisfies TranslationSources<typeof en>;
