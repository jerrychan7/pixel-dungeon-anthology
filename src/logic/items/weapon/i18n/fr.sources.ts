// 每条译文出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

// 第三项是取用时去掉的后缀。own 是没照抄的原因。
export default {
  'Weapon.identify': {
    from: ['remixed', 'Weapon_Identify'],
    edits: [
      [
        "vous êtes assez familiarisé avec votre %1$s pour l'identifier. C'est %2$s",
        "connaissez maintenant assez bien cette arme ({item}) pour l'identifier : {result}",
      ],
    ],
    reason:
      '按术语对照表、统一称呼、填入名字用原形，订正原译文；按评审意见订正拼写、标点、语法和误译',
  },
  'Weapon.incompatible': {
    from: ['shattered', 'items.weapon.weapon.incompatible'],
    edits: [
      ["s a effacé l'enchantement de cette arme ", " a effacé l'enchantement de cette arme "],
    ],
    reason: '按评审意见订正拼写、标点、语法和误译',
  },
  'Weapon.broken': {
    own: '自译，未经母语者审校',
  },
} satisfies TranslationSources<typeof en>;
