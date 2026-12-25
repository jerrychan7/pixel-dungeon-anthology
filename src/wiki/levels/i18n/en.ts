// 楼层页和房间页的新文字。句子里不写数字，数字用占位符从取数结果填。

export const en = {
  statsNote:
    'Room and whole-game figures come from {runs} generated games; a chance on a floor means at least one. They count items in rooms, on the ground and in shops, not monster drops, finds in tall grass or the weapon an animated statue holds.',
  region: {
    '5': 'Sewers',
    '10': 'Prison',
    '15': 'Caves',
    '20': 'Dwarven city',
    '26': 'Demon halls',
  },
  bossFloor: 'Boss floor: {boss}',
  shopFloor: 'There is a shop on this floor.',
  lastFloor: 'The last floor. No monsters.',
  monsters: 'Monsters',
  startCount: 'Monster count',
  variant: 'A replacement monster turns into its rare variant with chance {chance}.',
  always: 'Always on this floor:',
  maybe: 'Allotted by the generation rules. Random drops and shops are not counted.',
  food: 'Every ordinary floor is given a ration or a pasty (gold instead in the “On diet” challenge); boss floors are not.',
  people: 'Characters:',
  feeling: {
    CHASM: 'Chasm floor',
    WATER: 'Flooded floor',
    GRASS: 'Overgrown floor',
  },
  feelings:
    'Except on the first floor and boss floors, a floor has a {chance} chance of each special layout (never the chasm one right before a boss; on floor {depth} only the chasm one does anything):',
  view: 'View distance',
  viewCells: { one: '{n} tile', other: '{n} tiles' },
  sale: 'On sale',
  item: 'Item',
  saleRandom:
    'Also random potions ×{potions} and random scrolls ×{scrolls}. Unidentified: potion {potion}, scroll {scroll}. Once identified the price depends on the kind: potions {potionKnown}, scrolls {scrollKnown}.',
  traps: 'Traps and terrain',
  trapsIntro:
    'Most traps start hidden. A trap works once. Flying characters do not set traps off, and monsters do not set off hidden ones. An item thrown onto a trap sets it off.',
  trap: {
    ToxicTrap:
      'Releases toxic gas that spreads and hurts everyone in it who is not immune, each turn. Damage grows with maximum health and depth. A closed door holds the gas back.',
    FireTrap: 'Starts a fire. Anyone in it burns for up to {turns} turns.',
    ParalyticTrap:
      'Releases paralytic gas. Anyone in it who is not immune is paralysed; each turn in the gas renews {turns} turns.',
    PoisonTrap: 'Poisons whoever steps on it.',
    AlarmTrap: 'Wakes the monsters of the floor and draws them to the trap. Animated statues stay.',
    LightningTrap:
      'Takes {share} of your current health. Each of your wands that is not full gains a charge.',
    GrippingTrap: 'Causes bleeding and cripples for {turns} turns. Armor lowers the bleeding.',
    SummoningTrap: 'Summons monsters around the trap: {counts}. Does nothing on boss floors.',
  },
  gasNote:
    'By floor: toxic gas damage per turn (for a warrior whose level equals the depth), poison turns, and bleeding without armor.',
  chasm:
    'A hero who falls lands on the next floor, loses {share} of maximum health and is crippled. Falling monsters are simply gone.',
  highGrass:
    'Turns into grass when someone walks on it or an item lands on it. Chance of a seed: {seed}; of a dewdrop: {dew}. {ring} raises both; a negative one stops them, and so does the “Barren land” challenge. The warden also gets barkskin here.',
  roomsNote:
    'These are the special rooms. A floor can have several; each kind appears at most once on a floor.',
  room: {
    SHOP: 'The shopkeeper sells goods laid out on the floor and buys your items.',
    BLACKSMITH:
      'The blacksmith’s forge, ringed with fire traps, with weapons or armor lying around.',
    TREASURY:
      'Gold around a statue. In {chest} of treasuries it is in chests, and then one of them is always a mimic.',
    ARMORY: 'Weapons, armor or bombs.',
    LIBRARY: 'Shelves, statues and scrolls.',
    LABORATORY: 'An alchemy pot and potions.',
    VAULT:
      'A wand or a ring. On a pedestal, in a locked chest, or a choice of one of two crystal chests: {each} each.',
    TRAPS:
      'Between you and the prize: toxic gas traps ({toxic}), paralytic gas traps ({paralytic}) or a chasm ({chasm}); on the floor before a boss the chasm is replaced by summoning traps. The prize is in a chest with chance {chest}.',
    STORAGE: 'Assorted supplies.',
    MAGIC_WELL: 'A well with one of three magic waters. It works once.',
    GARDEN: 'Tall grass. {jar} of gardens hold {honeypot}, the rest are planted with {sungrass}.',
    CRYPT: 'A tomb holding armor. Opening it releases a {wraith} or several.',
    STATUE:
      'A row of statues and an animated statue guarding its weapon. Kill it to get the weapon.',
    POOL: 'A flooded room with piranhas and a prize on a pedestal at the far side, in a chest with chance {chest}.',
    RAT_KING: 'The Rat King’s hoard of chests. One of them is a mimic.',
    WEAK_FLOOR:
      'About half chasm. Jumping or falling here usually drops you into a pit room on the next floor.',
    PIT: 'Where you land after falling through a weak floor. The remains hold the key and some loot; if anything among it is cursed, a wraith comes out.',
    ALTAR:
      'A sacrificial fire on a platform surrounded by chasm (tall grass on the floor before a boss). A creature that steps into the fire is marked; dying while marked is a sacrifice. Enough of them earn a reward.',
  },
  door: {
    LOCKED: 'Locked door.',
    BARRICADE: 'The doorway is blocked by a barricade or a bookshelf.',
    HIDDEN: 'Hidden door; search to find it.',
    PLAIN: 'Ordinary door, possibly hidden.',
    OPEN: 'Ordinary door, never hidden.',
    ALTAR: 'A door only when an ordinary room is next to it ({chance}); it may be hidden.',
    PIT: 'Locked from outside. The {key} is in the remains inside, for whoever fell in to get out.',
  },
  provided: 'This floor also has a {item}.',
  vaultKey: 'For the chests you also need the {key}, found on this floor.',
  floorsSeen: 'Floors {floors}, {chance} each; at least once in a game {game}.',
  contents: 'Contents',
  kindColumn: 'Kind',
  inRoom: 'In the room',
  kind: {
    weapons: 'Weapons',
    armor: 'Armor',
    potions: 'Potions',
    scrolls: 'Scrolls',
    wands: 'Wands',
    rings: 'Rings',
    food: 'Food',
  },
  piles: 'Piles of items: {count}.',
  creatures: 'Inside:',
  count: 'Number: {count}.',
  containers: 'Containers:',
  heap: {
    CHEST: 'Chest',
    MIMIC: 'Mimic',
    TOMB: 'Tomb',
    SKELETON: 'Remains',
    LOCKED_CHEST: 'Locked chest',
    CRYSTAL_CHEST: 'Crystal chests',
  },
  water: {
    health:
      'Drinking: full health, poison, cripple, weakness and bleeding end, curses on worn items are lifted and hunger is gone. {vial} dropped in is filled.',
    awareness:
      'Drinking: the weapon, armor and rings you wear are identified, you learn which carried items are cursed, secrets on the floor are revealed and you sense items for {turns} turns. An item dropped in is identified.',
    transmutation:
      'Drinking: your hero is disguised for {turns} turns. An item dropped in changes into another of its kind: weapon, scroll, potion, ring, wand or seed. Upgrades are kept (a wand keeps no penalty).',
  },
  swapColumn: 'Put in',
  resultColumn: 'Get back',
  swapNote:
    '{sword} and thrown weapons do not change. {upgrade} and {enchant} turn into each other; {strength} turns into {might}.',
  altarNeed: 'Experience to offer',
  altarWorth:
    'Each monster sacrificed counts as {times} times its experience. Once your level is too high for it to give you experience, it counts nothing. The mark lasts {turns} turns and is renewed while you stay in the fire, and while something stands in the fire the other monsters come over. Your own hero dying with the mark counts too.',
  altarReward: 'Reward: {item}.',
  altarMark:
    'You get the mark by standing in the fire, and a marked hero passes it to whatever they hit with a melee attack (bare hands too) or a thrown weapon, but not by zapping a wand. See {mark}.',
  altarAfter:
    'After the reward the fire goes out and marks nothing new. Marks still running keep working: every marked monster that dies and still gives you experience earns one more {item}. If you load a save or leave the floor after the reward, a later scroll no longer lands here, and usually cannot be reached.',
  respawnTitle: 'New monsters and night',
  respawn:
    'Every {day} turns the dungeon checks the floor: if it has fewer monsters than its limit, one more appears in an ordinary room, out of your sight, and wanders. The limit is picked anew at each check from the same range as the floor’s monster count. Monsters in special rooms and characters count toward it.',
  respawnNone: 'No new monsters appear on floors {floors}.',
  night:
    'Whether it is night is decided each time you enter a floor, continuing a saved game included: it is night when your device’s clock is before {hour} in the morning, and stays so while you are on that floor. At night the check comes every {night} turns, you are warned on entering a floor without a boss, kills also count toward one of the badges, and the surface you return to is shown at night.',
  respawnAmulet:
    'Once you hold the {amulet}, the night interval applies at any hour, and new monsters head for where you are.',
  torch: 'A lit torch raises your view to at least {cells} tiles.',
  usualView:
    'Without the “{challenge}” challenge, the view distance is {cells} tiles on most floors; floors where it is shorter say so.',
  questSure: '{npc} appears on one of floors {floors}, once in a game.',
  questMostly: '{npc} appears on at most one of floors {floors}; {chance} of games have one.',
  noSpawn:
    'This floor does not place the food and other items an ordinary floor is given. Any of them due here are lost.',
  floorsMostly: 'Far more common on floors {floors}: {chance}.',
  goods: 'Goods and prices are listed under each shop floor: {floors}.',
  dewVial: '{item}: exactly one per game, on one of floors {floors}.',
  bossExit: 'The exit is locked; the boss drops the {key} that opens it.',
  priceHead: 'Price (unidentified / identified)',
  mustHave:
    'Storage rooms, pits, trap rooms and pools may hold things the floor has to place (keys, food, potions of strength, scrolls of upgrade and so on); libraries only its scrolls, laboratories only its potions.',
  shopPeople: 'Inside: {keeper}; on floor {depth}, {imp}.',
  gardenShadows: 'While no enemy is in sight, standing in the light gives {shadows}.',
  rulesTitle: 'Rules that apply to all of them',
  floorsColumn: 'Floors',
  regionColumn: 'Region',
  totalsNote:
    'Average number of enchantment scrolls generated in each region, from the sampled games.',
  startNote:
    'The monster count is how many are there when you arrive, not counting special rooms. Killed ones are slowly replaced.',
  variantNames: 'Rare variants: {names}',
  trapFloors: 'Floors: {floors}.',
  summonOne: '{count} ({chance})',
  rule: {
    locked: 'A locked door is opened with the {key} found on the same floor.',
    door: 'Hidden door chance: none on floor {first}, {early} rising to {last} on floors {rising}, {later} from floor {fixed} on. The shop on floor {depth} never has one.',
    barricade: 'Barricades and bookshelves burn down: {item} is placed on the same floor.',
  },
  usualFloors: 'Unless a room says otherwise, it can appear on floors {floors}.',
  floorsUsual: 'Chance per floor {chance}; at least once in a game {game}.',
  quantity: 'Count',
  from: {
    fireTrap: 'Fire trap',
    paralyticTrap: 'Paralytic gas trap',
    fire: 'Fire',
    paralyticGas: 'Paralytic gas',
    confusionGas: 'Confusion gas',
    freezing: 'Freezing',
    web: 'Spider web',
    regrowth: 'Regrowing vegetation',
    foliage: 'The light of a garden',
    sacrificialFire: 'Sacrificial fire',
    poisonTrap: 'Poison dart trap',
    grippingTrap: 'Gripping trap',
    chasm: 'Falling into a chasm',
    highGrass: 'Trampling tall grass',
    wardenOnly: 'Wardens only',
    transmutationWell: 'Well of Transmutation',
  },
} as const;
