// 附魔和刻印页新写的文字。

export const en = {
  intro:
    'Enchantments are on weapons and can take effect when you hit. Glyphs are on armor and can take effect when you are hit. An item holds one at a time.',
  sources:
    'Sources: reading {scroll} puts one on a melee weapon, {boomerang} or armor, replacing the current one with a different one; it also removes a curse and repairs the item fully. A melee weapon or armor you find may already have one (weapon: {weapon}, armor: {armor}). The weapon held by the {statue} is always enchanted.',
  price:
    'An enchanted melee weapon, or inscribed armor other than class armor, is worth {percent} more.',
  broken:
    'A level below zero counts as zero for the chances and effects, and so does a broken item.',
  blockTitle: 'Inscribed armor blocks more',
  block:
    'Whatever the glyph, inscribed armor can block more damage. Class armor keeps the protection it had when it was made: a glyph added later does not raise it.',
  classGold: 'Class armor costs {gold} gold per hit.',
  extraBlock: 'Extra damage blocked (maximum)',
  weaponList: 'Weapon enchantments',
  glyphList: 'Armor glyphs',
  glow: 'Glow',
  share: 'Share when picked at random',
  harmsYou: 'Has a cost or risk for the wearer',
  yes: 'Yes',
  fast: ' (blinks faster)',
  statuses: 'Status effects:',
  immune: 'No effect on:',
  partly: 'Only partly works on:',
  extraDamage: 'Extra damage',
  setOnFire: 'Chance to set on fire',
  poisonTotal: 'Total poison damage',
  healUpTo: 'Heals up to (of damage dealt)',
  hitDamage: 'Damage of the hit',
  picked: 'Acts as',
  averageExtra: 'Average extra damage',
  rooted: '{roots} (turns)',
  shield: 'Damage absorbed',
  attackerCharmed: 'Attacker: {charm}, duration',
  youCharmed: 'You: {charm}, duration',
  attackerFrozen: 'Attacker: {freeze}, duration',
  youBurn: 'You: {burn}, duration',
  upTo: 'up to {turns}',
  armorColumn: 'Armor',
  goldPerHit: 'Gold spent per hit taken',
  onAttacker: 'On the attacker',
  onWearer: 'On the wearer',
  whenHeroHit: 'When the {statue} uses it against you',
  fire: 'Deals extra fire damage and may apply {burn} to the target.',
  poison:
    'Applies {poison} to the target. It takes damage every turn. Applying it again restarts the timer; it does not add up.',
  death:
    'Tries to kill the target at once. Enemies that resist take a random amount of damage, from nothing up to their current health, instead; immune ones take none. When the {statue} uses it against you, it can kill you outright too.',
  paralysis: 'Applies {paralysis} to the target. Taking damage can end it early.',
  slowness: 'Applies {slow} to the target. The longer it has left, the slower the target.',
  leech:
    'Each hit restores a random amount of your health, from nothing up to the share below. It cannot go above your maximum.',
  shock:
    'Lightning hits the target for extra damage, less than half of the hit (at least one). It then jumps to characters next to it, friend or foe. Each jolt is at least half of the one before but smaller than it, so the chain runs out. It never jumps back to the attacker. Damage in water is doubled.',
  instability:
    'Each hit acts as one of the other enchantments, picked at random. The chance below is that the pick takes effect.',
  horror:
    'Applies {fear} so the target flees; each time adds {terror} turns. Damaging it while less than {terror} turns are left always ends it; with {terror} or more left it stays. When the {statue} uses it against you, it applies {dizzy} instead, {vertigo} turns each time.',
  luck: 'Rolls your damage again, once more than the upgrade level. Each reroll is lowered by its number (the first by one, the second by two, and so on) and the best result counts. Rerolls are not reduced by the target’s armor, so armored targets gain more, and a better weapon gains more.',
  tempering:
    'Every hit restores durability ({restored} point), so a weapon that still works does not wear down to breaking. It does not mend a broken one.',
  affection:
    'An adjacent attacker may get {charm}, and you get it from them too. While it lasts you cannot attack that enemy in melee; thrown weapons and wands work as usual. Applying it again adds to the time left. The chance stops rising at {level}.',
  antiEntropy:
    'May apply {freeze} to an adjacent attacker and {burn} to you. Damaging the frozen attacker thaws it.',
  autoRepair:
    'Every hit you take spends gold and restores one point of durability; the same hit then wears the armor as usual, so in effect the armor stops wearing down. A broken one is not mended. You pay even when the armor is undamaged, and on armor that was never upgraded or is degraded, which does not wear at all. Without enough gold nothing happens.',
  bounce:
    'May push an adjacent attacker one tile away, if the tile behind it is free. Traps and chasms count as free, so the attacker can set off a trap or fall (flying ones do not fall).',
  displacement:
    'May teleport you to a random free tile in sight. The more free floor you can see, the more likely it works. Does nothing on boss floors.',
  entanglement:
    'May apply {roots} to you and give you {shield}, which absorbs damage from ordinary attacks until you move. It does not stop gas, fire or magic, nor the hit that set it off. Higher levels root you for less time. While flying you are not rooted.',
  metabolism:
    'May turn food into health: heals less than {share} of your maximum health and costs as much hunger as {turns} turns. Does nothing while starving or at full health.',
  multiplicity:
    'If there is room, may create a {image} next to you, at the cost of up to {share} of your maximum health. This can kill you.',
  potential:
    'When an adjacent enemy hits you, lightning may strike you both. It takes up to the damage of the hit, and you take up to what it took.',
  stench:
    'May release toxic gas under an adjacent attacker. The gas spreads and can hurt you as well.',
  viscosity:
    'May hold back the damage of a hit and deal it to you later, {n} point per turn. It adds up.',
  orange: 'orange',
  indigo: 'dark violet',
  black: 'black',
  gold: 'yellow',
  darkRed: 'dark red',
  blue: 'blue',
  darkGrey: 'dark grey',
  brightGreen: 'bright green',
  dustyPink: 'dusty pink',
  white: 'white',
  pink: 'pink',
  deepBlue: 'deep blue',
  beige: 'beige',
  skyBlue: 'sky blue',
  red: 'red',
  green: 'green',
  purple: 'purple',
  lightBlue: 'light blue',
  darkGreen: 'dark green',
  rulesTitle: 'General rules',
  higher: 'At {level}:',
  glyphTrigger:
    'Glyphs react only to an enemy’s ordinary attack that lands. Traps, gas, fire and magic such as bolts and beams do not set them off.',
  weaponSelf:
    'The enchantment on your own weapon does not hurt you directly. A target set on fire on something flammable can still start a fire that burns you.',
  instabilityScene:
    'Calculated for the {sword} with just enough strength, a target without armor, and you below full health. The damage of the {sword} decides how often some of the picked enchantments work; at full health the vampiric one never does.',
  luckStrength: 'The tables assume just enough strength for the weapon.',
  luckBare: '{sword} against a target without armor:',
  luckArmored: '{sword} against a target armored like a {foe} (blocks up to {n}):',
  frozenElemental: 'Freezing a {elemental} also deals {damage} damage to it.',
  openCells: '{cells} free tiles',
  transmutation:
    'The Well of Transmutation turns an enchanted melee weapon (not the {sword}) into another one with a new random enchantment.',
  classLevel:
    'Class armor does not keep the level of the armor it was made from and cannot be upgraded, so its glyph always works as in the {level} column.',
  glyphShare: 'Picked at random, every glyph has the same share: {share}.',
  immuneAttacker: 'No effect on these attackers (it can still affect you):',
  durationTurns: 'Duration (turns)',
  loss: 'Upgrading can remove an enchantment or glyph; the odds are on the {page} page.',
  ignoresCharm: 'These enemies keep attacking you even while charmed:',
  always: 'The chance is {chance} at every level.',
  sameExtra: 'Average extra damage: {n} at every level.',
  pumped: 'A {goo} that is pumping up its attack also ignores the charm.',
} as const;
