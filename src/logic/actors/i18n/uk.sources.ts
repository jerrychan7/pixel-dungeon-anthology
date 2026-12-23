// 每条 ru 译文出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

// own 是没照抄的原因。
export default {
  'Char.name': ['remixed', 'Char_Name'],
  'Char.youMissed': {
    own: '自译，未经母语者审校',
  },
  'Char.smbMissed': {
    own: '自译，未经母语者审校',
  },
  'Char.outOfParalysis': {
    own: '自译，未经母语者审校',
  },
  'Char.hit': {
    own: '自译，未经母语者审校',
  },
  'Char.kill': {
    own: '自译，未经母语者审校',
  },
  'Char.defeat': {
    own: '自译，未经母语者审校',
  },
  'Char.dodged': {
    own: '自译，未经母语者审校',
  },
  'Char.poisoned': {
    own: '自译，未经母语者审校',
  },
  'Char.amok': ['shattered', 'actors.buffs.amok.name'],
  'Char.slowed': {
    own: '自译，未经母语者审校',
  },
  'Char.mind': {
    own: '自译，未经母语者审校',
  },
  'Char.vision': {
    own: '自译，未经母语者审校',
  },
  'Char.paralysed': {
    own: '自译，未经母语者审校',
  },
  'Char.frightened': {
    own: '自译，未经母语者审校',
  },
  'Char.rooted': {
    own: '自译，未经母语者审校',
  },
  'Char.crippled': {
    own: '自译，未经母语者审校',
  },
  'Char.bleeding': ['shattered', 'actors.buffs.bleeding.name'],
  'Char.dizzy': {
    own: '自译，未经母语者审校',
  },
  'Char.invisible': {
    own: '自译，未经母语者审校',
  },
} satisfies TranslationSources<typeof en>;
