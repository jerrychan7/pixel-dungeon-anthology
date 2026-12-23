// 对应 [Dreamweed.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/plants/Dreamweed.java#Dreamweed,TXT_DESC)。
// 对应 [Earthroot.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/plants/Earthroot.java#Earthroot,TXT_DESC,toString)。
// 对应 [Fadeleaf.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/plants/Fadeleaf.java#Fadeleaf,TXT_DESC)。
// 对应 [Firebloom.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/plants/Firebloom.java#Firebloom,TXT_DESC)。
// 对应 [Icecap.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/plants/Icecap.java#Icecap,TXT_DESC)。
// 对应 [Plant.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/plants/Plant.java#TXT_INFO)。
// 对应 [Rotberry.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/plants/Rotberry.java#Rotberry,TXT_DESC,collect)。
// 对应 [Sorrowmoss.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/plants/Sorrowmoss.java#Sorrowmoss,TXT_DESC)。
// 对应 [Sungrass.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/plants/Sungrass.java#Sungrass,TXT_DESC,toString)。

export const en = {
  Plant: {
    info: 'Throw this seed to the place where you want to grow {plant}.\n\n{desc}',
    seedOf: 'seed of {plant}',
  },
  Dreamweed: {
    name: 'Dreamweed',
    desc: 'Upon touching a Dreamweed it secretes a glittering cloud of confusing gas.',
  },
  Earthroot: {
    name: 'Earthroot',
    desc: 'When a creature touches an Earthroot, its roots create a kind of natural armor around it.',
  },
  EarthrootArmor: {
    name: 'Herbal armor',
  },
  Fadeleaf: {
    name: 'Fadeleaf',
    desc: 'Touching a Fadeleaf will teleport any creature to a random place on the current level.',
  },
  Firebloom: {
    name: 'Firebloom',
    desc: 'When something touches a Firebloom, it bursts into flames.',
  },
  Icecap: {
    name: 'Icecap',
    desc: 'Upon touching an Icecap excretes a pollen, which freezes everything in its vicinity.',
  },
  Rotberry: {
    name: 'Rotberry',
    desc: 'Berries of this shrub taste like sweet, sweet death.',
    roar: 'The seed emits a roar that echoes throughout the dungeon!',
  },
  Sorrowmoss: {
    name: 'Sorrowmoss',
    desc: 'A Sorrowmoss is a flower (not a moss) with razor-sharp petals, coated with a deadly venom.',
  },
  Sungrass: {
    name: 'Sungrass',
    desc: "Sungrass is renowned for its sap's healing properties.",
  },
  SungrassHealth: {
    name: 'Herbal healing',
  },
} as const;
