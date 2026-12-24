// 每条 ko 译文出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

// own 是没照抄的原因。
export default {
  'ConfusionGas.tileDesc': {
    from: ['shattered', 'actors.blobs.confusiongas.desc'],
    edits: [['있다.', '있습니다.']],
    reason: '对照英文复查后修改（术语、语体、人称或错误）',
  },
  'Fire.tileDesc': {
    from: ['shattered', 'actors.blobs.fire.desc'],
    edits: [['있다.', '있습니다.']],
    reason: '对照英文复查后修改（术语、语体、人称或错误）',
  },
  'Foliage.tileDesc': {
    from: ['shattered', 'actors.blobs.foliage.desc'],
    edits: [['내리쬔다.', '내리쬡니다.']],
    reason: '对照英文复查后修改（术语、语体、人称或错误）',
  },
  'ParalyticGas.tileDesc': {
    from: ['shattered', 'actors.blobs.paralyticgas.desc'],
    edits: [['있다.', '있습니다.']],
    reason: '对照英文复查后修改（术语、语体、人称或错误）',
  },
  'SacrificialFire.worthy': { own: '自译，未经母语者审校' },
  'SacrificialFire.unworthy': { own: '自译，未经母语者审校' },
  'SacrificialFire.reward': { own: '自译，未经母语者审校' },
  'SacrificialFire.tileDesc': { own: '自译，未经母语者审校' },
  'Marked.name': { own: '自译，未经母语者审校' },
  'ToxicGas.tileDesc': {
    from: ['shattered', 'actors.blobs.toxicgas.desc'],
    edits: [['있다.', '있습니다.']],
    reason: '对照英文复查后修改（术语、语体、人称或错误）',
  },
  'ToxicGas.died': {
    from: ['shattered', 'actors.blobs.toxicgas.ondeath'],
    edits: [['죽었다...', '죽었습니다...']],
    reason: '对照英文复查后修改（术语、语体、人称或错误）',
  },
  'WaterOfAwareness.procced': {
    from: ['remixed', 'WaterOfAwareness_Procced'],
    edits: [
      ['한모금 ', '한 모금 '],
      ['머리속이', '머릿속이'],
      ['장착아이템에 ', '장착한 아이템에 '],
      ['모든정보를 알게됩니다. ', '모든 정보를 알게 됩니다. '],
      ['알수있게 ', '알 수 있게 '],
    ],
    reason: '对照英文复查后修改（术语、语体、人称或错误）',
  },
  'WaterOfAwareness.tileDesc': {
    from: ['remixed', 'WaterOfAwareness_Info'],
    edits: [['한모금 ', '한 모금 ']],
    reason: '对照英文复查后修改（术语、语体、人称或错误）',
  },
  'WaterOfHealth.procced': {
    from: ['shattered', 'actors.blobs.waterofhealth.procced'],
    edits: [['나았다.', '나았습니다.']],
    reason: '对照英文复查后修改（术语、语体、人称或错误）',
  },
  'WaterOfHealth.tileDesc': { own: '自译，未经母语者审校' },
  'WaterOfTransmutation.procced': { own: '自译，未经母语者审校' },
  'WaterOfTransmutation.tileDesc': {
    from: ['remixed', 'WaterOfTransmutation_Info'],
    edits: [['안으로 던져넣어 ', '안에 던져 넣어 ']],
    reason: '对照英文复查后修改（术语、语体、人称或错误）',
  },
  'Web.tileDesc': {
    from: ['remixed', 'Web_Info'],
    edits: [['모든것이 ', '모든 것이 ']],
    reason: '对照英文复查后修改（术语、语体、人称或错误）',
  },
} satisfies TranslationSources<typeof en>;
