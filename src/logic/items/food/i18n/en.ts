// 对应 [ChargrilledMeat.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/food/ChargrilledMeat.java#ChargrilledMeat,info)。
// 对应 [Food.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/food/Food.java#message,Food,info)。
// 对应 [FrozenCarpaccio.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/food/FrozenCarpaccio.java#FrozenCarpaccio,execute,info)。
// 对应 [MysteryMeat.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/food/MysteryMeat.java#MysteryMeat,execute,info)。
// 对应 [OverpricedRation.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/food/OverpricedRation.java#OverpricedRation,info)。
// 对应 [Pasty.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/food/Pasty.java#Pasty,info)。

export const en = {
  ChargrilledMeat: {
    name: 'chargrilled meat',
    info: 'It looks like a decent steak.',
  },
  Food: {
    eaten: 'That food tasted delicious!',
    name: 'ration of food',
    info: 'Nothing fancy here: dried meat, some biscuits - things like that.',
  },
  FrozenCarpaccio: {
    name: 'frozen carpaccio',
    invisible: 'You see your hands turn invisible!',
    harden: 'You feel your skin hardens!',
    refresh: 'Refreshing!',
    better: 'You feel better!',
    info: "It's a piece of frozen raw meat. The only way to eat it is by cutting thin slices of it. And this way it's suprisingly good.",
  },
  MysteryMeat: {
    name: 'mystery meat',
    eaten: 'That food tasted... strange.',
    hot: "Oh it's hot!",
    legs: "You can't feel your legs!",
    notWell: 'You are not feeling well.',
    stuffed: 'You are stuffed.',
    info: 'Eat at your own risk!',
  },
  OverpricedRation: {
    name: 'overpriced food ration',
    eaten: 'That food tasted ok.',
    info: 'It looks exactly like a standard ration of food but smaller.',
  },
  Pasty: {
    name: 'pasty',
    info: 'This is authentic Cornish pasty with traditional filling of beef and potato.',
  },
} as const;
