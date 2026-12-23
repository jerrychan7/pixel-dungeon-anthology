// 每个英文词条出自原版哪里，测试按它逐条核对。新写的。

import type { JavaSources } from '@shared/i18n';
import type { en } from './en';

export const sources = {
  'ChargrilledMeat.name': ['items/food/ChargrilledMeat', 'name'],
  'ChargrilledMeat.info': ['items/food/ChargrilledMeat', 'info()'],
  'Food.eaten': ['items/food/Food', 'message'],
  'Food.name': ['items/food/Food', 'name'],
  'Food.info': ['items/food/Food', 'info()'],
  'FrozenCarpaccio.name': ['items/food/FrozenCarpaccio', 'name'],
  'FrozenCarpaccio.invisible': ['items/food/FrozenCarpaccio', 'execute()'],
  'FrozenCarpaccio.harden': ['items/food/FrozenCarpaccio', 'execute()', 1],
  'FrozenCarpaccio.refresh': ['items/food/FrozenCarpaccio', 'execute()', 2],
  'FrozenCarpaccio.better': ['items/food/FrozenCarpaccio', 'execute()', 3],
  'FrozenCarpaccio.info': ['items/food/FrozenCarpaccio', 'info()'],
  'MysteryMeat.name': ['items/food/MysteryMeat', 'name'],
  'MysteryMeat.eaten': ['items/food/MysteryMeat', 'message'],
  'MysteryMeat.hot': ['items/food/MysteryMeat', 'execute()'],
  'MysteryMeat.legs': ['items/food/MysteryMeat', 'execute()', 1],
  'MysteryMeat.notWell': ['items/food/MysteryMeat', 'execute()', 2],
  'MysteryMeat.stuffed': ['items/food/MysteryMeat', 'execute()', 3],
  'MysteryMeat.info': ['items/food/MysteryMeat', 'info()'],
  'OverpricedRation.name': ['items/food/OverpricedRation', 'name'],
  'OverpricedRation.eaten': ['items/food/OverpricedRation', 'message'],
  'OverpricedRation.info': ['items/food/OverpricedRation', 'info()'],
  'Pasty.name': ['items/food/Pasty', 'name'],
  'Pasty.info': ['items/food/Pasty', 'info()'],
} satisfies JavaSources<typeof en>;
