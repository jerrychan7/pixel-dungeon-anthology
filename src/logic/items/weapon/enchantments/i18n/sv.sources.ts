// 每条瑞典语出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

export default {
  'Death.name': { own: '自译，未经母语者审校' },
  'Fire.name': ['shattered', 'items.weapon.enchantments.blazing.name'],
  'Horror.name': {
    from: ['shattered', 'items.weapon.enchantments.eldritch.name'],
    edits: [['övernaturlig %s', 'skrämmande {item}']],
    reason: '订正误译、语法、主角性别指代或措辞',
  },
  'Instability.name': {
    from: ['shattered', 'items.weapon.enchantments.unstable.name'],
    edits: [['ostabil %s', '{item} av instabilitet']],
    reason: '订正误译、语法、主角性别指代或措辞',
  },
  'Leech.name': { own: '自译，未经母语者审校' },
  'Luck.name': { own: '自译，未经母语者审校' },
  'Paralysis.name': { own: '自译，未经母语者审校' },
  'Poison.name': {
    from: ['shattered', 'items.weapon.enchantments.venomous.name'],
    edits: [['giftig %s', 'förgiftande {item}']],
    reason: '订正误译、语法、主角性别指代或措辞',
  },
  'Shock.name': ['shattered', 'items.weapon.enchantments.shocking.name'],
  'Slowness.name': ['shattered', 'items.weapon.enchantments.chilling.name'],
  'Tempering.name': { own: '自译，未经母语者审校' },
} satisfies TranslationSources<typeof en>;
