// 对应 [Weapon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/weapon/Weapon.java#enchants,chances)。

// 武器附魔的编号和权重，次序照原版。编号写法见 [类表和编号](/docs/architecture/logic-core.md#类表和编号)。
export const enchantmentChances = [
  { id: 'items.weapon.enchantments.Fire', chance: 10 },
  { id: 'items.weapon.enchantments.Poison', chance: 10 },
  { id: 'items.weapon.enchantments.Death', chance: 1 },
  { id: 'items.weapon.enchantments.Paralysis', chance: 2 },
  { id: 'items.weapon.enchantments.Leech', chance: 1 },
  { id: 'items.weapon.enchantments.Slowness', chance: 2 },
  { id: 'items.weapon.enchantments.Shock', chance: 6 },
  { id: 'items.weapon.enchantments.Instability', chance: 3 },
  { id: 'items.weapon.enchantments.Horror', chance: 2 },
  { id: 'items.weapon.enchantments.Luck', chance: 2 },
  { id: 'items.weapon.enchantments.Tempering', chance: 3 },
] as const;

export type EnchantmentId = (typeof enchantmentChances)[number]['id'];
