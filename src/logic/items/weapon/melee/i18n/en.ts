// 对应 [BattleAxe.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/weapon/melee/BattleAxe.java#BattleAxe,desc)。
// 对应 [Dagger.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/weapon/melee/Dagger.java#Dagger,desc)。
// 对应 [Glaive.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/weapon/melee/Glaive.java#Glaive,desc)。
// 对应 [Knuckles.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/weapon/melee/Knuckles.java#Knuckles,desc)。
// 对应 [Longsword.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/weapon/melee/Longsword.java#Longsword,desc)。
// 对应 [Mace.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/weapon/melee/Mace.java#Mace,desc)。
// 对应 [MeleeWeapon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/weapon/melee/MeleeWeapon.java#info)。
// 对应 [Quarterstaff.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/weapon/melee/Quarterstaff.java#Quarterstaff,desc)。
// 对应 [ShortSword.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/weapon/melee/ShortSword.java#TXT_SELECT_WEAPON,TXT_REFORGED,TXT_NOT_BOOMERANG,ShortSword,desc)。
// 对应 [Spear.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/weapon/melee/Spear.java#Spear,desc)。
// 对应 [Sword.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/weapon/melee/Sword.java#Sword,desc)。
// 对应 [WarHammer.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/weapon/melee/WarHammer.java#WarHammer,desc)。

export const en = {
  MeleeWeapon: {
    intro: {
      plain: 'This {name} is a tier-{tier} melee weapon. ',
      upgraded: 'This {name} is an upgraded tier-{tier} melee weapon. ',
      degraded: 'This {name} is a degraded tier-{tier} melee weapon. ',
      broken: 'This {name} is a broken tier-{tier} melee weapon. ',
    },
    damage: 'Its average damage is {damage} points per hit. ',
    typicalDamage:
      'Its typical average damage is {damage} points per hit and usually it requires {str} points of strength. ',
    tooHeavy: 'Probably this weapon is too heavy for you. ',
    balance: {
      fast: 'This is a rather fast weapon. ',
      slow: 'This is a rather slow weapon. ',
      accurate: 'This is a rather accurate weapon. ',
      inaccurate: 'This is a rather inaccurate weapon. ',
      fastAccurate: 'This is a rather fast and accurate weapon. ',
      fastInaccurate: 'This is a rather fast but inaccurate weapon. ',
      slowAccurate: 'This is a rather slow but accurate weapon. ',
      slowInaccurate: 'This is a rather slow and inaccurate weapon. ',
    },
    balancedSpeed: 'It was balanced to make it faster. ',
    balancedAccuracy: 'It was balanced to make it more accurate. ',
    enchanted: 'It is enchanted.',
    encumbered:
      '\n\nBecause of your inadequate strength the accuracy and speed of your attack with this {name} is decreased.',
    strong:
      '\n\nBecause of your excess strength the damage of your attack with this {name} is increased.',
    held: '\n\nYou hold the {name} at the ready.',
    heldCursed:
      '\n\nYou hold the {name} at the ready, and because it is cursed, you are powerless to let go.',
    lurking: '\n\nYou can feel a malevolent magic lurking within {name}.',
  },
  BattleAxe: {
    name: 'battle axe',
    info: 'The enormous steel head of this battle axe puts considerable heft behind each stroke.',
  },
  Dagger: {
    name: 'dagger',
    info: 'A simple iron dagger with a well worn wooden handle.',
  },
  Glaive: {
    name: 'glaive',
    info: 'A polearm consisting of a sword blade on the end of a pole.',
  },
  Knuckles: {
    name: 'knuckleduster',
    info: 'A piece of iron shaped to fit around the knuckles.',
  },
  Longsword: {
    name: 'longsword',
    info: 'This towering blade inflicts heavy damage by investing its heft into every cut.',
  },
  Mace: {
    name: 'mace',
    info: 'The iron head of this weapon inflicts substantial damage.',
  },
  Quarterstaff: {
    name: 'quarterstaff',
    info: 'A staff of hardwood, its ends are shod with iron.',
  },
  ShortSword: {
    selectWeapon: 'Select a weapon to upgrade',
    reforged: 'you reforged the short sword to upgrade your {item}',
    notBoomerang: "you can't upgrade a boomerang this way",
    name: 'short sword',
    info: 'It is indeed quite short, just a few inches longer, than a dagger.',
  },
  Spear: {
    name: 'spear',
    info: 'A slender wooden rod tipped with sharpened iron.',
  },
  Sword: {
    name: 'sword',
    info: 'The razor-sharp length of steel blade shines reassuringly.',
  },
  WarHammer: {
    name: 'war hammer',
    info: 'Few creatures can withstand the crushing blow of this towering mass of lead and steel, but only the strongest of adventurers can use it effectively.',
  },
} as const;
