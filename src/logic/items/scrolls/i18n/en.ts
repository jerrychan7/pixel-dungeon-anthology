// 对应 [InventoryScroll.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/scrolls/InventoryScroll.java#TXT_WARNING,TXT_YES,TXT_NO,inventoryTitle)。
// 对应 [Scroll.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/scrolls/Scroll.java#TXT_BLINDED,name,info)。
// 对应 [ScrollOfChallenge.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/scrolls/ScrollOfChallenge.java#ScrollOfChallenge,doRead,desc)。
// 对应 [ScrollOfEnchantment.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/scrolls/ScrollOfEnchantment.java#TXT_GLOWS,ScrollOfEnchantment,desc)。
// 对应 [ScrollOfIdentify.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/scrolls/ScrollOfIdentify.java#ScrollOfIdentify,onItemSelected,desc)。
// 对应 [ScrollOfLullaby.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/scrolls/ScrollOfLullaby.java#ScrollOfLullaby,doRead,desc)。
// 对应 [ScrollOfMagicMapping.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/scrolls/ScrollOfMagicMapping.java#TXT_LAYOUT,ScrollOfMagicMapping,desc)。
// 对应 [ScrollOfMirrorImage.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/scrolls/ScrollOfMirrorImage.java#ScrollOfMirrorImage,desc)。
// 对应 [ScrollOfPsionicBlast.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/scrolls/ScrollOfPsionicBlast.java#ScrollOfPsionicBlast,desc)。
// 对应 [ScrollOfRecharging.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/scrolls/ScrollOfRecharging.java#ScrollOfRecharging,doRead,desc)。
// 对应 [ScrollOfRemoveCurse.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/scrolls/ScrollOfRemoveCurse.java#TXT_PROCCED,TXT_NOT_PROCCED,ScrollOfRemoveCurse,desc)。
// 对应 [ScrollOfTeleportation.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/scrolls/ScrollOfTeleportation.java#TXT_TELEPORTED,TXT_NO_TELEPORT,ScrollOfTeleportation,desc)。
// 对应 [ScrollOfTerror.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/scrolls/ScrollOfTerror.java#ScrollOfTerror,doRead,desc)。
// 对应 [ScrollOfUpgrade.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/scrolls/ScrollOfUpgrade.java#TXT_LOOKS_BETTER,ScrollOfUpgrade,desc)。
// 对应 [ScrollOfWipeOut.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/scrolls/ScrollOfWipeOut.java#TXT_BLINDED,ScrollOfWipeOut,desc)。

export const en = {
  Scroll: {
    blinded: "You can't read a scroll while blinded",
    unknownName: 'scroll "{rune}"',
    unknownInfo:
      'This parchment is covered with indecipherable writing, and bears a title of rune {rune}. Who knows what it will do when read aloud?',
  },
  InventoryScroll: {
    warning: 'Do you really want to cancel this scroll usage? It will be consumed anyway.',
    yes: "Yes, I'm positive",
    no: 'No, I changed my mind',
    title: 'Select an item',
  },
  ScrollOfChallenge: {
    name: 'Scroll of Challenge',
    roar: 'The scroll emits a challenging roar that echoes throughout the dungeon!',
    info: "When read aloud, this scroll will unleash a challenging roar that will awaken all monsters and alert them to the reader's location.",
  },
  ScrollOfEnchantment: {
    glows: 'your {item} glows in the dark',
    name: 'Scroll of Enchantment',
    title: 'Select an enchantable item',
    info: 'This scroll is able to imbue a weapon or an armor with a random enchantment, granting it a special power.',
  },
  ScrollOfIdentify: {
    name: 'Scroll of Identify',
    title: 'Select an item to identify',
    itIs: 'It is {item}',
    info: 'Permanently reveals all of the secrets of a single item.',
  },
  ScrollOfLullaby: {
    name: 'Scroll of Lullaby',
    melody: 'The scroll utters a soothing melody.',
    one: 'The scroll utters a soothing melody and the {name} falls asleep!',
    many: 'The scroll utters a soothing melody and the monsters fall asleep!',
    info: 'A soothing melody will put all creatures in your field of view into a deep sleep, giving you a chance to flee or make a surprise attack on them.',
  },
  ScrollOfMagicMapping: {
    layout: 'You are now aware of the level layout.',
    name: 'Scroll of Magic Mapping',
    info: 'When this scroll is read, an image of crystal clarity will be etched into your memory, alerting you to the precise layout of the level and revealing all hidden secrets. The locations of items and creatures will remain unknown.',
  },
  ScrollOfMirrorImage: {
    name: 'Scroll of Mirror Image',
    info: 'The incantation on this scroll will create illusionary twins of the reader, which will chase his enemies.',
  },
  ScrollOfPsionicBlast: {
    name: 'Scroll of Psionic Blast',
    info: 'This scroll contains destructive energy, that can be psionically channeled to inflict a massive damage to all creatures within a field of view. An accompanying flash of light will temporarily blind everybody in the area of effect including the reader of the scroll.',
  },
  ScrollOfRecharging: {
    name: 'Scroll of Recharging',
    nothing: 'a surge of energy courses through your pack, but nothing happens',
    info: "The raw magical power bound up in this parchment will, when released, recharge all of the reader's wands to full power.",
    charged: {
      one: 'a surge of energy courses through your pack, recharging your wand',
      other: 'a surge of energy courses through your pack, recharging your wands',
    },
  },
  ScrollOfRemoveCurse: {
    cleansed: 'Your pack glows with a cleansing light, and a malevolent energy disperses.',
    notCleansed: 'Your pack glows with a cleansing light, but nothing happens.',
    name: 'Scroll of Remove Curse',
    info: "The incantation on this scroll will instantly strip from the reader's weapon, armor, rings and carried items any evil enchantments that might prevent the wearer from removing them.",
  },
  ScrollOfTeleportation: {
    teleported: 'In a blink of an eye you were teleported to another location of the level.',
    noTeleport: 'Strong magic aura of this place prevents you from teleporting!',
    name: 'Scroll of Teleportation',
    info: 'The spell on this parchment instantly transports the reader to a random location on the dungeon level. It can be used to escape a dangerous situation, but the unlucky reader might find himself in an even more dangerous place.',
  },
  ScrollOfTerror: {
    name: 'Scroll of Terror',
    flash: 'The scroll emits a brilliant flash of red light',
    one: 'The scroll emits a brilliant flash of red light and the {name} flees!',
    many: 'The scroll emits a brilliant flash of red light and the monsters flee!',
    info: 'A flash of red light will overwhelm all creatures in your field of view with terror, and they will turn and flee. Attacking a fleeing enemy will dispel the effect.',
  },
  ScrollOfUpgrade: {
    looksBetter: 'your {item} certainly looks better now',
    name: 'Scroll of Upgrade',
    title: 'Select an item to upgrade',
    info: 'This scroll will upgrade a single item, improving its quality. A wand will increase in power and in number of charges; a weapon will inflict more damage or find its mark more frequently; a suit of armor will deflect additional blows; the effect of a ring on its wearer will intensify. Weapons and armor will also require less strength to use, and any curses on the item will be lifted.',
  },
  ScrollOfWipeOut: {
    blinded: "You can't read a scroll while blinded",
    name: 'Scroll of Wipe Out',
    info: 'Read this scroll to unleash the wrath of the dungeon spirits, killing everything on the current level. Well, almost everything. Some of the more powerful creatures may be not affected.',
  },
} as const;
