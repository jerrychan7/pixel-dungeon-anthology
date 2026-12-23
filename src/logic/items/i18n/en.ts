// 对应 [Shopkeeper.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/Shopkeeper.java#sell)。
// 对应 [Amulet.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Amulet.java#Amulet,info)。
// 对应 [Ankh.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Ankh.java#Ankh,info)。
// 对应 [ArmorKit.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/ArmorKit.java#TXT_SELECT_ARMOR,TXT_UPGRADED,ArmorKit,info)。
// 对应 [Bomb.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Bomb.java#Bomb,onThrow,info)。
// 对应 [DewVial.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/DewVial.java#TXT_AUTO_DRINK,TXT_COLLECTED,TXT_FULL,TXT_EMPTY,DewVial,info)。
// 对应 [Dewdrop.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Dewdrop.java#Dewdrop,info)。
// 对应 [EquipableItem.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/EquipableItem.java#TXT_UNEQUIP_CURSED)。
// 对应 [Gold.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Gold.java#Gold,TXT_COLLECT,TXT_INFO,TXT_INFO_1)。
// 对应 [Heap.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Heap.java#TXT_MIMIC)。
// 对应 [Honeypot.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Honeypot.java#Honeypot,info)。
// 对应 [Item.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Item.java#TXT_PACK_FULL,thrower,TXT_BROKEN,TXT_GONNA_BREAK)。
// 对应 [KindOfWeapon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/KindOfWeapon.java#TXT_EQUIP_CURSED)。
// 对应 [LloydsBeacon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/LloydsBeacon.java#TXT_PREVENTING,TXT_CREATURES,TXT_RETURN,TXT_INFO,TXT_SET,LloydsBeacon)。
// 对应 [TomeOfMastery.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/TomeOfMastery.java#TXT_BLINDED,TomeOfMastery,info,choose)。
// 对应 [Torch.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Torch.java#Torch,info)。
// 对应 [Weightstone.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Weightstone.java#TXT_SELECT_WEAPON,TXT_FAST,TXT_ACCURATE,TXT_CHOICE,TXT_SPEED,TXT_ACCURACY,TXT_CANCEL,Weightstone,info)。
// 对应 [WndChooseWay.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndChooseWay.java#WndChooseWay)。
// 对应 [WndTradeItem.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndTradeItem.java#TXT_SALE,TXT_BUY,TXT_SELL,TXT_SELL_1,TXT_SELL_ALL,TXT_CANCEL,TXT_SOLD,TXT_BOUGHT)。

export const en = {
  Item: {
    packFull: 'Your pack is too full for the {item}',
    throwPrompt: 'Choose direction of throw',
    broken: 'Because of frequent use, your {item} has broken.',
    goingToBreak: 'Because of frequent use, your {item} is going to break soon.',
  },
  Amulet: {
    name: 'Amulet of Yendor',
    info: 'The Amulet of Yendor is the most powerful known artifact of unknown origin. It is said that the amulet is able to fulfil any wish if its owner\'s will-power is strong enough to "persuade" it to do it.',
  },
  Ankh: {
    name: 'Ankh',
    info: 'The ancient symbol of immortality grants an ability to return to life after death. Upon resurrection all non-equipped items are lost.',
  },
  ArmorKit: {
    selectArmor: 'Select an armor to upgrade',
    upgraded: 'you applied the armor kit to upgrade your {item}',
    name: 'armor kit',
    info: 'Using this kit of small tools and materials anybody can transform any armor into an "epic armor", which will keep all properties of the original armor, but will also provide its wearer a special ability depending on his class. No skills in tailoring, leatherworking or blacksmithing are required.',
  },
  Bomb: {
    name: 'bomb',
    killed: 'You killed yourself with a bomb...',
    info: 'This is a relatively small bomb, filled with black powder. Conveniently, its fuse is lit automatically when the bomb is thrown.',
  },
  DewVial: {
    autoDrink: 'The dew vial was emptied to heal your wounds.',
    collected: 'You collected a dewdrop into your dew vial.',
    full: 'Your dew vial is full!',
    empty: 'Your dew vial is empty!',
    name: 'dew vial',
    info: 'You can store excess dew in this tiny vessel for drinking it later. If the vial is full, in a moment of deadly peril the dew will be consumed automatically.',
  },
  Dewdrop: {
    name: 'dewdrop',
    info: 'A crystal clear dewdrop.',
  },
  EquipableItem: {
    unequipCursed: "You can't remove cursed {item}!",
  },
  Gold: {
    name: 'gold',
    collect: 'Collect gold coins to spend them later in a shop.',
    pile: 'A pile of {amount} gold coins. {hint}',
    one: 'One gold coin. {hint}',
  },
  Heap: {
    mimic: 'This is a mimic!',
  },
  Honeypot: {
    name: 'honeypot',
    info: "There is not much honey in this small honeypot, but there is a golden bee there and it doesn't want to leave it.",
  },
  KindOfWeapon: {
    equipCursed: 'you wince as your grip involuntarily tightens around your {item}',
  },
  LloydsBeacon: {
    preventing: "Strong magic aura of this place prevents you from using the lloyd's beacon!",
    creatures:
      "Psychic aura of neighbouring creatures doesn't allow you to use the lloyd's beacon at this moment.",
    set: "The lloyd's beacon is successfully set at your current location, now you can return here anytime.",
    info: "Lloyd's beacon is an intricate magic device, that allows you to return to a place you have already been.",
    setAt: '\n\nThis beacon was set somewhere on the level {depth} of Pixel Dungeon.',
    name: "lloyd's beacon",
  },
  TomeOfMastery: {
    blinded: "You can't read while blinded",
    mastery: 'Which way will you follow?',
    decideLater: "I'll decide later",
    remastery: 'Do you want to respec into {way}?',
    ok: 'Yes, I want to respec',
    maybeLater: 'Maybe later',
    remasteryName: 'Tome of Remastery',
    name: 'Tome of Mastery',
    info: 'This worn leather book is not that thick, but you feel somehow, that you can gather a lot from it. Remember though that reading this tome may require some time.',
    chosen: 'You have chosen the way of the {way}!',
  },
  Torch: {
    name: 'torch',
    info: "It's an indispensable item in The Demon Halls, which are notorious for their poor ambient lighting.",
  },
  Weightstone: {
    selectWeapon: 'Select a weapon to balance',
    fast: 'you balanced your {item} to make it faster',
    accurate: 'you balanced your {item} to make it more accurate',
    choice: 'How would you like to balance your {item}?',
    forSpeed: 'For speed',
    forAccuracy: 'For accuracy',
    cancel: 'Never mind',
    name: 'weightstone',
    info: 'Using a weightstone, you can balance your melee weapon to increase its speed or accuracy.',
  },
  Trade: {
    sale: 'FOR SALE: {item} - {price}g',
    buy: 'Buy for {price}g',
    sell: 'Sell for {price}g',
    sellOne: 'Sell 1 for {price}g',
    sellAll: 'Sell all for {price}g',
    cancel: 'Never mind',
    sold: "You've sold your {item} for {price}g",
    bought: "You've bought {item} for {price}g",
    selectItem: 'Select an item to sell',
  },
} as const;
