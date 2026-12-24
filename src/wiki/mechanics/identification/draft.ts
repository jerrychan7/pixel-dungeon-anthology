// 鉴定页表格里的标签。整段的说明在 en.md 和 zh-Hans.md。

import type { Draft } from '../../core/draft-format';

export const draft = {
  class: { en: 'Class', 'zh-Hans': '职业' },
  knows: { en: 'Knows at the start', 'zh-Hans': '开局认识' },
  nothing: { en: 'nothing', 'zh-Hans': '什么都不认识' },
  potion: { en: 'Potion', 'zh-Hans': '药水' },
  thrown: { en: 'Thrown where you can see', 'zh-Hans': '扔在看得见的地方' },
  yes: { en: 'identified', 'zh-Hans': '认出' },
  no: { en: 'stays unknown', 'zh-Hans': '认不出' },
  onlyGas: {
    en: 'only if it clears gas or you are within its reach',
    'zh-Hans': '清掉了气体，或者你在它的范围里才认出',
  },
  upgradeLevel: { en: 'Level', 'zh-Hans': '等级' },
  weapon: { en: 'Weapon', 'zh-Hans': '武器' },
  armor: { en: 'Armor', 'zh-Hans': '护甲' },
  ring: { en: 'Ring', 'zh-Hans': '戒指' },
  wand: { en: 'Wand', 'zh-Hans': '法杖' },
} satisfies Draft;
