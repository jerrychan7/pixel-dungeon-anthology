// 对应 [Boomerang.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/weapon/missiles/Boomerang.java#Boomerang,desc)。
// 对应 [CurareDart.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/weapon/missiles/CurareDart.java#CurareDart,desc)。
// 对应 [Dart.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/weapon/missiles/Dart.java#Dart,desc)。
// 对应 [IncendiaryDart.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/weapon/missiles/IncendiaryDart.java#IncendiaryDart,desc)。
// 对应 [Javelin.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/weapon/missiles/Javelin.java#Javelin,desc)。
// 对应 [MissileWeapon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/weapon/missiles/MissileWeapon.java#TXT_MISSILES,TXT_YES,TXT_NO,TXT_R_U_SURE,info)。
// 对应 [Shuriken.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/weapon/missiles/Shuriken.java#Shuriken,desc)。
// 对应 [Tamahawk.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/weapon/missiles/Tamahawk.java#Tamahawk,desc)。

export const en = {
  Boomerang: {
    name: 'boomerang',
    info: 'Thrown to the enemy this flat curved wooden missile will return to the hands of its thrower.',
  },
  CurareDart: {
    name: 'curare dart',
    info: "These little evil darts don't do much damage but they can paralyze the target leaving it helpless and motionless for some time.",
  },
  Dart: {
    name: 'dart',
    info: 'These simple metal spikes are weighted to fly true and sting their prey with a flick of the wrist.',
  },
  IncendiaryDart: {
    name: 'incendiary dart',
    info: 'The spike on each of these darts is designed to pin it to its target while the unstable compounds strapped to its length burst into brilliant flames.',
  },
  Javelin: {
    name: 'javelin',
    info: 'This length of metal is weighted to keep the spike at its tip foremost as it sails through the air.',
  },
  MissileWeapon: {
    title: 'Missile weapon',
    yes: "Yes, I know what I'm doing",
    no: 'No, I changed my mind',
    sure: 'Do you really want to equip it as a melee weapon?',
    average: '\n\nAverage damage of this weapon equals to {damage} points per hit. ',
    encumbered:
      'Because of your inadequate strength the accuracy and speed of your attack with this {name} is decreased.',
    strong:
      'Because of your excess strength the damage of your attack with this {name} is increased.',
    held: '\n\nYou hold the {name} at the ready.',
  },
  Shuriken: {
    name: 'shuriken',
    info: 'Star-shaped pieces of metal with razor-sharp blades do significant damage when they hit a target. They can be thrown at very high rate.',
  },
  Tamahawk: {
    name: 'tomahawk',
    info: 'This throwing axe is not that heavy, but it still requires significant strength to be used effectively.',
  },
} as const;
