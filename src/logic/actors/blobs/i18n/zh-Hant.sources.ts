// 每条 zh-Hant 译文出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

// own 是没照抄的原因。
export default {
  'ConfusionGas.tileDesc': ['shattered', 'actors.blobs.confusiongas.desc'],
  'Fire.tileDesc': ['shattered', 'actors.blobs.fire.desc'],
  'Foliage.tileDesc': ['shattered', 'actors.blobs.foliage.desc'],
  'ParalyticGas.tileDesc': {
    from: ['shattered', 'actors.blobs.paralyticgas.desc'],
    edits: [['麻痹', '麻痺']],
    reason: '对着英文复读后改正，统一用字、标点和术语',
  },
  'ToxicGas.tileDesc': ['shattered', 'actors.blobs.toxicgas.desc'],
  'WaterOfHealth.procced': {
    from: ['shattered', 'actors.blobs.waterofhealth.procced'],
    edits: [
      ['你身上的痛苦', '傷口'],
      ['消除', '癒合'],
    ],
    reason: '对着英文复读后改正，统一用字、标点和术语',
  },
  'WaterOfTransmutation.procced': { own: '没有现成译文，自译' },
  'WaterOfTransmutation.tileDesc': {
    from: ['remixed', 'WaterOfTransmutation_Info'],
    edits: [['水裏', '水裡']],
    reason: '对着英文复读后改正，统一用字、标点和术语',
  },
  'Web.tileDesc': {
    from: ['remixed', 'Web_Info'],
    edits: [['了粘', '了黏']],
    reason: '对着英文复读后改正，统一用字、标点和术语',
  },
  'SacrificialFire.worthy': { own: '自译，未经母语者审校' },
  'SacrificialFire.unworthy': { own: '自译，未经母语者审校' },
  'SacrificialFire.reward': { own: '自译，未经母语者审校' },
  'SacrificialFire.tileDesc': { own: '自译，未经母语者审校' },
  'Marked.name': { own: '自译，未经母语者审校' },
  'ToxicGas.died': ['shattered', 'actors.blobs.toxicgas.ondeath'],
  'WaterOfAwareness.procced': {
    from: ['remixed', 'WaterOfAwareness_Procced'],
    edits: [
      ['在您', '在你'],
      ['，您', '，你'],
      ['了您', '了你'],
      ['在您', '在你'],
      ['，您', '，你'],
    ],
    reason: '对着英文复读后改正，统一用字、标点和术语',
  },
  'WaterOfAwareness.tileDesc': {
    from: ['remixed', 'WaterOfAwareness_Info'],
    edits: [['水裏', '水裡']],
    reason: '对着英文复读后改正，统一用字、标点和术语',
  },
  'WaterOfHealth.tileDesc': {
    from: ['remixed', 'WaterOfHealth_Info'],
    edits: [
      ['填滿您的肚子', '消除您的飢餓'],
      ['水裏', '水裡'],
      ['療您', '療你'],
      ['除您', '除你'],
    ],
    reason: '按术语表统一称呼和写法；对着英文复读后改正，统一用字、标点和术语',
  },
} satisfies TranslationSources<typeof en>;
