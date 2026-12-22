// 对应 [Armor.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/armor/Armor.java#glyphs,chances)。

// 护甲刻印的编号和权重，次序照原版。
export const glyphChances = [
  { id: 'items.armor.glyphs.Bounce', chance: 1 },
  { id: 'items.armor.glyphs.Affection', chance: 1 },
  { id: 'items.armor.glyphs.AntiEntropy', chance: 1 },
  { id: 'items.armor.glyphs.Multiplicity', chance: 1 },
  { id: 'items.armor.glyphs.Potential', chance: 1 },
  { id: 'items.armor.glyphs.Metabolism', chance: 1 },
  { id: 'items.armor.glyphs.Stench', chance: 1 },
  { id: 'items.armor.glyphs.Viscosity', chance: 1 },
  { id: 'items.armor.glyphs.Displacement', chance: 1 },
  { id: 'items.armor.glyphs.Entanglement', chance: 1 },
  { id: 'items.armor.glyphs.AutoRepair', chance: 1 },
] as const;

export type GlyphId = (typeof glyphChances)[number]['id'];
