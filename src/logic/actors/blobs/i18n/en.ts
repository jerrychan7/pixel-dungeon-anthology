// 对应 [ConfusionGas.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/blobs/ConfusionGas.java#tileDesc)。
// 对应 [Fire.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/blobs/Fire.java#tileDesc)。
// 对应 [Foliage.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/blobs/Foliage.java#tileDesc)。
// 对应 [ParalyticGas.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/blobs/ParalyticGas.java#tileDesc)。
// 对应 [SacrificialFire.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/blobs/SacrificialFire.java#TXT_WORTHY,TXT_UNWORTHY,TXT_REWARD,tileDesc,toString)。
// 对应 [ToxicGas.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/blobs/ToxicGas.java#tileDesc,onDeath)。
// 对应 [WaterOfAwareness.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/blobs/WaterOfAwareness.java#TXT_PROCCED,tileDesc)。
// 对应 [WaterOfHealth.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/blobs/WaterOfHealth.java#TXT_PROCCED,tileDesc)。
// 对应 [WaterOfTransmutation.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/blobs/WaterOfTransmutation.java#tileDesc)。
// 对应 [Web.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/blobs/Web.java#tileDesc)。
// 1.9.2a 的改动见 [WaterOfTransmutation.java](/pd.ignore/pixel-dungeon-gdx/core/src/com/watabou/pixeldungeon/actors/blobs/WaterOfTransmutation.java#TXT_PROCCED)。

export const en = {
  ConfusionGas: {
    tileDesc: 'A cloud of confusion gas is swirling here.',
  },
  Fire: {
    tileDesc: 'A fire is raging here.',
  },
  Foliage: {
    tileDesc: 'Shafts of light pierce the gloom of the underground garden.',
  },
  ParalyticGas: {
    tileDesc: 'A cloud of paralytic gas is swirling here.',
  },
  SacrificialFire: {
    worthy: '"Your sacrifice is worthy..." ',
    unworthy: '"Your sacrifice is unworthy..." ',
    reward: '"Your sacrifice is worthy and so you are!" ',
    tileDesc:
      'Sacrificial fire burns here. Every creature touched by this fire is marked as an offering for the spirits of the dungeon.',
  },
  Marked: {
    name: 'Marked for sacrifice',
  },
  ToxicGas: {
    tileDesc: 'A greenish cloud of toxic gas is swirling here.',
    died: 'You died from a toxic gas..',
  },
  WaterOfAwareness: {
    procced:
      'As you take a sip, you feel the knowledge pours into your mind. Now you know everything about your equipped items. Also you sense all items on the level and know all its secrets.',
    tileDesc:
      'Power of knowledge radiates from the water of this well. Take a sip from it to reveal all secrets of equipped items.',
  },
  WaterOfHealth: {
    procced: 'As you take a sip, you feel your wounds heal completely.',
    tileDesc:
      'Power of health radiates from the water of this well. Take a sip from it to heal your wounds and satisfy hunger.',
  },
  WaterOfTransmutation: {
    procced: 'As you take a sip, you feel something changes in you.',
    tileDesc:
      'Power of change radiates from the water of this well. Throw an item into the well to turn it into something else.',
  },
  Web: {
    tileDesc: 'Everything is covered with a thick web here.',
  },
} as const;
