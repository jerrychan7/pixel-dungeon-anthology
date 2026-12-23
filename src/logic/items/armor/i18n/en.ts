// 对应 [Armor.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/armor/Armor.java#TXT_EQUIP_CURSED,TXT_IDENTIFY,TXT_BROKEN,TXT_INCOMPATIBLE,info)。
// 对应 [ClassArmor.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/armor/ClassArmor.java#TXT_LOW_HEALTH,TXT_NOT_EQUIPPED,desc)。
// 对应 [ClothArmor.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/armor/ClothArmor.java#ClothArmor,desc)。
// 对应 [HuntressArmor.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/armor/HuntressArmor.java#TXT_NO_ENEMIES,TXT_NOT_HUNTRESS,HuntressArmor,desc)。
// 对应 [LeatherArmor.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/armor/LeatherArmor.java#LeatherArmor,desc)。
// 对应 [MageArmor.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/armor/MageArmor.java#TXT_NOT_MAGE,MageArmor,desc)。
// 对应 [MailArmor.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/armor/MailArmor.java#MailArmor,desc)。
// 对应 [PlateArmor.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/armor/PlateArmor.java#PlateArmor,desc)。
// 对应 [RogueArmor.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/armor/RogueArmor.java#TXT_FOV,TXT_NOT_ROGUE,RogueArmor,teleporter,desc)。
// 对应 [ScaleArmor.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/armor/ScaleArmor.java#ScaleArmor,desc)。
// 对应 [WarriorArmor.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/armor/WarriorArmor.java#TXT_NOT_WARRIOR,WarriorArmor,leaper,desc)。

export const en = {
  Armor: {
    equipCursed: 'your {item} constricts around you painfully',
    identify: 'you are now familiar enough with your {item} to identify it. It is {result}.',
    broken: 'broken {item} :{str}',
    incompatible: 'Interaction of different types of magic has erased the glyph on this armor!',
    enchanted: 'It is enchanted.',
    absorb: '\n\nThis {name} provides damage absorption up to {absorb} points per attack. ',
    encumberedWorn:
      '\n\nBecause of your inadequate strength your movement speed and defense skill is decreased. ',
    encumberedUnworn:
      '\n\nBecause of your inadequate strength wearing this armor will decrease your movement speed and defense skill. ',
    typical:
      '\n\nTypical {name} provides damage absorption up to {absorb} points per attack  and requires {str} points of strength. ',
    tooHeavy: 'Probably this armor is too heavy for you. ',
    wearing: '\n\nYou are wearing the {name}.',
    wearingCursed:
      '\n\nYou are wearing the {name}, and because it is cursed, you are powerless to remove it.',
    lurking: '\n\nYou can feel a malevolent magic lurking within the {name}.',
  },
  ClassArmor: {
    lowHealth: 'Your health is too low!',
    notEquipped: 'You need to be wearing this armor to use its special power!',
    info: 'The thing looks awesome!',
  },
  ClothArmor: {
    name: 'cloth armor',
    info: 'This lightweight armor offers basic protection.',
  },
  HuntressArmor: {
    noEnemies: 'No enemies in sight',
    notHuntress: 'Only huntresses can use this armor!',
    name: 'huntress cloak',
    info: "A huntress in such cloak can create a fan of spectral blades. Each of these blades will target a single enemy in the huntress's field of view, inflicting damage depending on her currently equipped melee weapon.",
  },
  LeatherArmor: {
    name: 'leather armor',
    info: 'Armor made from tanned monster hide. Not as light as cloth armor but provides better protection.',
  },
  MageArmor: {
    notMage: 'Only mages can use this armor!',
    name: 'mage robe',
    info: 'Wearing this gorgeous robe, a mage can cast a spell of molten earth: all the enemies in his field of view will be set on fire and unable to move at the same time.',
  },
  MailArmor: {
    name: 'mail armor',
    info: 'Interlocking metal links make for a tough but flexible suit of armor.',
  },
  PlateArmor: {
    name: 'plate armor',
    info: 'Enormous plates of metal are joined together into a suit that provides unmatched protection to any adventurer strong enough to bear its staggering weight.',
  },
  RogueArmor: {
    fov: 'You can only jump to an empty location in your field of view',
    notRogue: 'Only rogues can use this armor!',
    name: 'rogue garb',
    prompt: 'Choose a location to jump to',
    info: 'Wearing this dark garb, a rogue can perform a trick, that is called "smoke bomb" (though no real explosives are used): he blinds enemies who could see him and jumps aside.',
  },
  ScaleArmor: {
    name: 'scale armor',
    info: 'The metal scales sewn onto a leather vest create a flexible, yet protective armor.',
  },
  WarriorArmor: {
    notWarrior: 'Only warriors can use this armor!',
    name: 'warrior suit of armor',
    prompt: 'Choose direction to leap',
    info: 'While this armor looks heavy, it allows a warrior to perform heroic leap towards a targeted location, slamming down to stun all neighbouring enemies.',
  },
} as const;
