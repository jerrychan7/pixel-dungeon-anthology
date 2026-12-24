// 每个英文词条出自原版哪里，测试按它逐条核对。新写的。

import type { JavaSources } from '@shared/i18n';
import type { en } from './en';

export const sources = {
  'Death.name': ['items/weapon/enchantments/Death', 'TXT_GRIM'],
  'Fire.name': ['items/weapon/enchantments/Fire', 'TXT_BLAZING'],
  'Horror.name': ['items/weapon/enchantments/Horror', 'TXT_ELDRITCH'],
  'Instability.name': ['items/weapon/enchantments/Instability', 'TXT_UNSTABLE'],
  'Leech.name': ['items/weapon/enchantments/Leech', 'TXT_VAMPIRIC'],
  'Luck.name': ['items/weapon/enchantments/Luck', 'TXT_LUCKY'],
  'Paralysis.name': ['items/weapon/enchantments/Paralysis', 'TXT_STUNNING'],
  'Poison.name': ['items/weapon/enchantments/Poison', 'TXT_VENOMOUS'],
  'Shock.name': ['items/weapon/enchantments/Shock', 'TXT_SHOCKING'],
  'Slowness.name': ['gdx:items/weapon/enchantments/Slowness', 'TXT_CHILLING'],
  'Tempering.name': ['items/weapon/enchantments/Tempering', 'TXT_TEMPERED'],
} satisfies JavaSources<typeof en>;
