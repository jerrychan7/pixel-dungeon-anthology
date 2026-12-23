// 每个英文词条出自原版哪里，测试按它逐条核对。新写的。

import type { JavaSources } from '@shared/i18n';
import type { en } from './en';

export const sources = {
  'CorpseDust.name': ['items/quest/CorpseDust', 'name'],
  'CorpseDust.info': ['items/quest/CorpseDust', 'info()'],
  'DarkGold.name': ['items/quest/DarkGold', 'name'],
  'DarkGold.info': ['items/quest/DarkGold', 'info()'],
  'DriedRose.name': ['items/quest/DriedRose', 'name'],
  'DriedRose.info': ['items/quest/DriedRose', 'info()'],
  'DwarfToken.name': ['items/quest/DwarfToken', 'name'],
  'DwarfToken.info': ['items/quest/DwarfToken', 'info()'],
  'PhantomFish.name': ['items/quest/PhantomFish', 'name'],
  'PhantomFish.invisible': ['items/quest/PhantomFish', 'execute()'],
  'PhantomFish.info': ['items/quest/PhantomFish', 'info()'],
  'Pickaxe.noVein': ['items/quest/Pickaxe', 'TXT_NO_VEIN'],
  'Pickaxe.name': ['items/quest/Pickaxe', 'name'],
  'Pickaxe.info': ['items/quest/Pickaxe', 'info()'],
  'RatSkull.name': ['items/quest/RatSkull', 'name'],
  'RatSkull.info': ['items/quest/RatSkull', 'info()'],
} satisfies JavaSources<typeof en>;
