// 每条 pl 译文出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

// own 是没照抄的原因。
export default {
  'ConfusionGas.tileDesc': ['shattered', 'actors.blobs.confusiongas.desc'],
  'Fire.tileDesc': ['shattered', 'actors.blobs.fire.desc'],
  'Foliage.tileDesc': ['shattered', 'actors.blobs.foliage.desc'],
  'ParalyticGas.tileDesc': ['shattered', 'actors.blobs.paralyticgas.desc'],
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
  'ToxicGas.tileDesc': ['shattered', 'actors.blobs.toxicgas.desc'],
  'ToxicGas.died': ['shattered', 'actors.blobs.toxicgas.ondeath'],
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
      ['Potęga zmiany ', 'Z wody w tej studni '],
      ['z wody tej studni. ', 'moc przemiany. '],
      ['przedmiot ', ''],
      ['by ', 'przedmiot, aby '],
    ],
    reason: '对照英文复查后修改（术语、语体、人称、语法或错误）',
  },
  'Web.tileDesc': {
    own: '自译，未经母语者审校',
  },
} satisfies TranslationSources<typeof en>;
