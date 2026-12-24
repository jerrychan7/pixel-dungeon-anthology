// 每条 uk 译文出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

// own 是没照抄的原因。
export default {
  'ConfusionGas.tileDesc': {
    from: ['shattered', 'actors.blobs.confusiongas.desc'],
    edits: [['розгубленості.', "сум'яття."]],
    reason: '对照英文复查后修改（术语、语体、人称、语法或错误）',
  },
  'Fire.tileDesc': ['shattered', 'actors.blobs.fire.desc'],
  'Foliage.tileDesc': ['shattered', 'actors.blobs.foliage.desc'],
  'ParalyticGas.tileDesc': {
    own: '自译，未经母语者审校',
  },
  'SacrificialFire.worthy': {
    own: '自译，未经母语者审校',
  },
  'SacrificialFire.unworthy': {
    own: '自译，未经母语者审校',
  },
  'SacrificialFire.reward': {
    own: '自译，未经母语者审校',
  },
  'SacrificialFire.tileDesc': {
    own: '自译，未经母语者审校',
  },
  'Marked.name': {
    own: '自译，未经母语者审校',
  },
  'ToxicGas.tileDesc': {
    from: ['shattered', 'actors.blobs.toxicgas.desc'],
    edits: [['купчиться ', 'клубочиться ']],
    reason: '对照英文复查后修改（术语、语体、人称、语法或错误）',
  },
  'ToxicGas.died': {
    own: '自译，未经母语者审校',
  },
  'WaterOfAwareness.procced': {
    own: '自译，未经母语者审校',
  },
  'WaterOfAwareness.tileDesc': {
    own: '自译，未经母语者审校',
  },
  'WaterOfHealth.procced': {
    own: '自译，未经母语者审校',
  },
  'WaterOfHealth.tileDesc': {
    own: '自译，未经母语者审校',
  },
  'WaterOfTransmutation.procced': { own: '自译，未经母语者审校' },
  'WaterOfTransmutation.tileDesc': {
    from: ['remixed', 'WaterOfTransmutation_Info'],
    edits: [
      ['змін. ', 'перетворення. '],
      ['в ', 'у '],
      ['аби змінити ', 'щоб перетворити '],
      ['дещо ', 'щось '],
    ],
    reason: '对照英文复查后修改（术语、语体、人称、语法或错误）',
  },
  'Web.tileDesc': {
    own: '自译，未经母语者审校',
  },
} satisfies TranslationSources<typeof en>;
