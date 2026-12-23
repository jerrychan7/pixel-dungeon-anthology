// 每条瑞典语出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

export default {
  'Char.name': { own: '自译，未经母语者审校' },
  'Char.youMissed': { own: '自译，未经母语者审校' },
  'Char.smbMissed': { own: '自译，未经母语者审校' },
  'Char.outOfParalysis': { own: '自译，未经母语者审校' },
  'Char.hit': { own: '自译，未经母语者审校' },
  'Char.kill': {
    from: ['shattered', 'actors.char.kill'],
    edits: [['%s dödade dig…', 'Dödad av: {name}…']],
    reason: '订正误译、语法、主角性别指代或措辞',
  },
  'Char.defeat': { own: '自译，未经母语者审校' },
  'Char.dodged': ['shattered', 'actors.char.def_verb'],
  'Char.poisoned': ['shattered', 'actors.buffs.poison.name'],
  'Char.amok': ['shattered', 'actors.buffs.amok.name'],
  'Char.slowed': ['shattered', 'actors.buffs.slow.name'],
  'Char.mind': { own: '自译，未经母语者审校' },
  'Char.vision': { own: '自译，未经母语者审校' },
  'Char.paralysed': ['shattered', 'actors.buffs.paralysis.name'],
  'Char.frightened': { own: '自译，未经母语者审校' },
  'Char.rooted': ['shattered', 'actors.buffs.roots.name'],
  'Char.crippled': {
    from: ['shattered', 'actors.buffs.cripple.name'],
    edits: [['förlamad', 'lemlästad']],
    reason: '英文“瘸了”，原译作“瘫痪”',
  },
  'Char.bleeding': ['shattered', 'actors.buffs.bleeding.name'],
  'Char.dizzy': { own: '自译，未经母语者审校' },
  'Char.invisible': ['shattered', 'actors.buffs.invisibility.name'],
} satisfies TranslationSources<typeof en>;
