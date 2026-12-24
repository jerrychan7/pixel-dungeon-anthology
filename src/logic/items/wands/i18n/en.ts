// 对应 [Wand.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/Wand.java#TXT_WOOD,TXT_DAMAGE,TXT_WEAPON,TXT_FIZZLES,TXT_SELF_TARGET,TXT_IDENTIFY,zapper,name,woods)。
// 对应 [WandOfAmok.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/WandOfAmok.java#WandOfAmok,onZap,desc)。
// 对应 [WandOfAvalanche.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/WandOfAvalanche.java#WandOfAvalanche,onZap,desc)。
// 对应 [WandOfBlink.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/WandOfBlink.java#WandOfBlink,desc)。
// 对应 [WandOfDisintegration.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/WandOfDisintegration.java#WandOfDisintegration,desc)。
// 对应 [WandOfFirebolt.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/WandOfFirebolt.java#WandOfFirebolt,onZap,desc)。
// 对应 [WandOfFlock.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/WandOfFlock.java#QUOTES,WandOfFlock,desc,description)。
// 对应 [WandOfLightning.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/WandOfLightning.java#WandOfLightning,onZap,desc)。
// 对应 [WandOfMagicMissile.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/WandOfMagicMissile.java#TXT_SELECT_WAND,TXT_DISENCHANTED,WandOfMagicMissile,onZap,desc)。
// 对应 [WandOfPoison.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/WandOfPoison.java#WandOfPoison,onZap,desc)。
// 对应 [WandOfReach.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/WandOfReach.java#TXT_YOU_NOW_HAVE,WandOfReach,desc)。
// 对应 [WandOfRegrowth.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/WandOfRegrowth.java#WandOfRegrowth,onZap,desc)。
// 对应 [WandOfSlowness.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/WandOfSlowness.java#WandOfSlowness,onZap,desc)。
// 对应 [WandOfTeleportation.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/WandOfTeleportation.java#WandOfTeleportation,onZap,desc)。
// 1.9.2a 新增的句子见 [Wand.java](/pd.ignore/pixel-dungeon-gdx/core/src/com/watabou/pixeldungeon/items/wands/Wand.java#TXT_MERGED,TXT_SELECT_WAND)。

export const en = {
  Wand: {
    wood: 'This thin {wood} wand is warm to the touch. Who knows what it will do when used?',
    damage:
      'When this wand is used as a melee weapon, its average damage is {damage} points per hit.',
    weapon: 'You can use this wand as a melee weapon.',
    fizzles: 'your wand fizzles; it must be out of charges for now',
    selfTarget: "You can't target yourself",
    identify: 'You are now familiar enough with your {item}.',
    merged: 'you merged two your wands to create one {item}',
    selectToMerge: 'Select a wand to merge',
    prompt: 'Choose direction to zap',
    broken: 'broken {item}',
    unknownName: '{wood} wand',
    woods: {
      holly: 'holly',
      yew: 'yew',
      ebony: 'ebony',
      cherry: 'cherry',
      teak: 'teak',
      rowan: 'rowan',
      willow: 'willow',
      mahogany: 'mahogany',
      bamboo: 'bamboo',
      purpleheart: 'purpleheart',
      oak: 'oak',
      birch: 'birch',
    },
  },
  WandOfAmok: {
    name: 'Wand of Amok',
    nothing: 'nothing happened',
    info: 'The purple light from this wand will make the target run amok attacking random creatures in its vicinity.',
  },
  WandOfAvalanche: {
    name: 'Wand of Avalanche',
    killed: 'You killed yourself with your own Wand of Avalanche...',
    info: 'When a discharge of this wand hits a wall (or any other solid obstacle) it causes an avalanche of stones, damaging and stunning all creatures in the affected area.',
  },
  WandOfBlink: {
    name: 'Wand of Blink',
    info: 'This wand will allow you to teleport in the chosen direction. Creatures and inanimate obstructions will block the teleportation.',
  },
  WandOfDisintegration: {
    name: 'Wand of Disintegration',
    info: 'This wand emits a beam of destructive energy, which pierces all creatures in its way. The more targets it hits, the more damage it inflicts to each of them.',
  },
  WandOfFirebolt: {
    name: 'Wand of Firebolt',
    killed: 'You killed yourself with your own Wand of Firebolt...',
    info: 'This wand unleashes bursts of magical fire. It will ignite flammable terrain, and will damage and burn a creature it hits.',
  },
  WandOfFlock: {
    baa1: 'Baa!',
    baa2: 'Baa?',
    baa3: 'Baa.',
    baa4: 'Baa...',
    name: 'Wand of Flock',
    info: 'A flick of this wand summons a flock of magic sheep, creating temporary impenetrable obstacle.',
    sheep: 'sheep',
    sheepInfo:
      "This is a magic sheep. What's so magical about it? You can't kill it. It will stand there until it magically fades away, all the while chewing cud with a blank stare.",
  },
  WandOfLightning: {
    name: 'Wand of Lightning',
    killed: 'You killed yourself with your own Wand of Lightning...',
    info: 'This wand conjures forth deadly arcs of electricity, which deal damage to several creatures standing close to each other.',
  },
  WandOfMagicMissile: {
    selectWand: 'Select a wand to upgrade',
    disenchanted:
      'you disenchanted the Wand of Magic Missile and used its essence to upgrade your {item}',
    name: 'Wand of Magic Missile',
    killed: 'You killed yourself with your own Wand of Magic Missile...',
    info: 'This wand launches missiles of pure magical energy, dealing moderate damage to a target creature.',
  },
  WandOfPoison: {
    name: 'Wand of Poison',
    nothing: 'nothing happened',
    info: 'The vile blast of this twisted bit of wood will imbue its target with a deadly venom. A creature that is poisoned will suffer periodic damage until the effect ends. The duration of the effect increases with the level of the staff.',
  },
  WandOfReach: {
    transported: 'You have magically transported {item} into your backpack',
    name: 'Wand of Reach',
    info: 'This utility wand can be used to grab objects from a distance and to switch places with enemies. Waves of magic force radiated from it will affect all cells on their way triggering traps, trampling high vegetation, opening closed doors and closing open ones.',
  },
  WandOfRegrowth: {
    name: 'Wand of Regrowth',
    nothing: 'nothing happened',
    info: '"When life ceases new life always begins to grow... The eternal cycle always remains!"',
  },
  WandOfSlowness: {
    name: 'Wand of Slowness',
    nothing: 'nothing happened',
    info: 'This wand will cause a creature to move and attack at half its ordinary speed until the effect ends',
  },
  WandOfTeleportation: {
    name: 'Wand of Teleportation',
    teleported: '{name} teleported {target} to somewhere',
    nothing: 'nothing happened',
    info: 'A blast from this wand will teleport a creature against its will to a random place on the current level.',
  },
} as const;
