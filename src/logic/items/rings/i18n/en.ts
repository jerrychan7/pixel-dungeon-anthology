// 对应 [Ring.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/rings/Ring.java#TXT_IDENTIFY,TXT_UNEQUIP_TITLE,TXT_UNEQUIP_MESSAGE,TXT_KNOWN,doEquip,toString,name,desc,info,gems)。
// 对应 [RingOfAccuracy.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/rings/RingOfAccuracy.java#RingOfAccuracy,desc)。
// 对应 [RingOfDetection.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/rings/RingOfDetection.java#RingOfDetection,desc)。
// 对应 [RingOfElements.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/rings/RingOfElements.java#RingOfElements,desc)。
// 对应 [RingOfEvasion.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/rings/RingOfEvasion.java#RingOfEvasion,desc)。
// 对应 [RingOfHaggler.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/rings/RingOfHaggler.java#RingOfHaggler,desc)。
// 对应 [RingOfHaste.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/rings/RingOfHaste.java#RingOfHaste,desc)。
// 对应 [RingOfHerbalism.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/rings/RingOfHerbalism.java#RingOfHerbalism,desc)。
// 对应 [RingOfMending.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/rings/RingOfMending.java#RingOfMending,desc)。
// 对应 [RingOfPower.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/rings/RingOfPower.java#RingOfPower,desc)。
// 对应 [RingOfSatiety.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/rings/RingOfSatiety.java#RingOfSatiety,desc)。
// 对应 [RingOfShadows.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/rings/RingOfShadows.java#RingOfShadows,desc)。
// 对应 [RingOfThorns.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/rings/RingOfThorns.java#RingOfThorns,desc)。

export const en = {
  Ring: {
    identify: 'you are now familiar enough with your {item} to identify it. It is {result}.',
    unequipTitle: 'Unequip one ring',
    unequipMessage: 'You can only wear two rings at a time. Unequip one of your equipped rings.',
    known: 'This is a {item}',
    tightens: 'your {item} tightens around your finger painfully',
    broken: 'broken {item}',
    unknownName: '{gem} ring',
    unknownInfo:
      'This metal band is adorned with a large {gem} gem that glitters in the darkness. Who knows what effect it has when worn?',
    onFinger: '{desc}\n\nThe {name} is on your finger.',
    onFingerCursed:
      '{desc}\n\nThe {name} is on your finger, and because it is cursed, you are powerless to remove it.',
    lurking: '{desc}\n\nYou can feel a malevolent magic lurking within the {name}.',
    gems: {
      diamond: 'diamond',
      opal: 'opal',
      garnet: 'garnet',
      ruby: 'ruby',
      amethyst: 'amethyst',
      topaz: 'topaz',
      onyx: 'onyx',
      tourmaline: 'tourmaline',
      emerald: 'emerald',
      sapphire: 'sapphire',
      quartz: 'quartz',
      agate: 'agate',
    },
  },
  RingOfAccuracy: {
    name: 'Ring of Accuracy',
    info: 'This ring increases your chance to hit the enemy.',
  },
  RingOfDetection: {
    name: 'Ring of Detection',
    info: 'Wearing this ring will allow the wearer to notice hidden secrets - traps and secret doors - without taking time to search. Degraded rings of detection will dull your senses, making it harder to notice secrets even when actively searching for them.',
  },
  RingOfElements: {
    name: 'Ring of Elements',
    info: 'This ring provides resistance to different elements, such as fire, electricity, gases etc. Also it decreases duration of negative effects.',
  },
  RingOfEvasion: {
    name: 'Ring of Evasion',
    info: 'This ring increases your chance to dodge enemy attack.',
  },
  RingOfHaggler: {
    name: 'Ring of Haggler',
    info: "In fact this ring doesn't provide any magic effect, but it demonstrates to shopkeepers and vendors, that the owner of the ring is a member of The Thieves' Guild. Usually they are glad to give a discount in exchange for temporary immunity guarantee. Upgrading this ring won't give any additional bonuses.",
  },
  RingOfHaste: {
    name: 'Ring of Haste',
    info: "This ring accelerates the wearer's flow of time, allowing one to perform all actions a little faster.",
  },
  RingOfHerbalism: {
    name: 'Ring of Herbalism',
    info: 'This ring increases your chance to gather dew and seeds from trampled grass.',
  },
  RingOfMending: {
    name: 'Ring of Mending',
    info: "This ring increases the body's regenerative properties, allowing one to recover lost health at an accelerated rate. Degraded rings will decrease or even halt one's natural regeneration.",
  },
  RingOfPower: {
    name: 'Ring of Power',
    info: 'Your wands will become more powerful in the energy field that radiates from this ring. Degraded rings of power will instead weaken your wands.',
  },
  RingOfSatiety: {
    name: 'Ring of Satiety',
    info: 'Wearing this ring you can go without food longer. Degraded rings of satiety will cause the opposite effect.',
  },
  RingOfShadows: {
    name: 'Ring of Shadows',
    info: 'Enemies will be less likely to notice you if you wear this ring. Degraded rings of shadows will alert enemies who might otherwise not have noticed your presence.',
  },
  RingOfThorns: {
    name: 'Ring of Thorns',
    info: "Though this ring doesn't provide real thorns, an enemy that attacks you will itself be wounded by a fraction of the damage that it inflicts. Upgrading this ring won't give any additional bonuses.",
  },
} as const;
