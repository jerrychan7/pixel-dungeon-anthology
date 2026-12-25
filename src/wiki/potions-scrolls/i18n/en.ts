export const en = {
  // 页面上的标签。
  potionLooks: 'Possible looks',
  scrollLooks: 'Possible runes',
  drinking: 'Drinking',
  throwing: 'Thrown',
  reading: 'Reading',
  where: 'Where to get it',
  potionShare: 'Share of random potions',
  scrollShare: 'Share of random scrolls',
  notRandom: 'never appears at random',
  notSold: 'not sold',
  startKnown: 'Identified from the start by: {classes}',
  region: 'Floors',
  count: 'Number',
  average: 'Average',
  quota: 'Set aside for each region, counted over a whole run:',
  lost: 'Floor {depth} never places what is set aside for it, so that share is gone.',
  inShop: 'Every shop sells at least {n}.',
  inRoom: 'Any floor with this room also has one of this potion: {room}',
  brew: '{pot}: {n} of these seeds give this potion with chance {chance}: {seed}',
  brewOne:
    '{pot}: one of this seed with {others} other seeds gives this potion with chance {chance}: {seed}',
  fromWell: 'You get it by throwing this into a {well}: {from}',
  fromAltar: 'Reward for sacrificing enough creatures in this room: {room}',
  noHealing: 'With the {challenge} challenge it is replaced by gold.',
  // 药水页开头。
  potionRandom:
    'Which colour is which potion is shuffled every run. Until you know a potion, it goes by its colour.',
  potionUnknownPrice: 'Every unidentified potion is worth the same:',
  potionThrowRule:
    'A thrown potion breaks where it lands. It does not break in a well or a chasm. Throwing one at your own feet is the same as drinking it.',
  potionAsk: 'Once known, the game asks before you drink {harmful}, or throw {helpful}.',
  potionWell:
    'A potion thrown into a {well} comes out as a different one. The exceptions: {strength} and {might} both come out as {might}.',
  // 每种药水。
  healDrink: 'Restores all health and removes: {effects}',
  expDrink: 'You gain {n} level.',
  strengthDrink: 'Strength +{n}, for good.',
  mightDrink: 'Strength +{str} and maximum health +{hp}, for good.',
  buffDrink: 'You get {effect} for {turns} turns.',
  invisibilityEnds:
    'With an enemy in sight, attacking in melee, using a wand, reading a scroll or the leap of warrior armor ends it. Thrown weapons do not.',
  noEffectThrown:
    'Thrown anywhere but your own feet, these just break, with no effect on anyone, and stay unidentified: {list}',
  breaksInSight: 'Seeing one of these break identifies it: {list}',
  asDrunk: 'Drinking one of these breaks it at your own feet: {list}',
  gasSpread:
    'Releases a cloud that spreads. In open ground it covers up to {tiles} tiles and is gone after about {turns} turns; walls change both.',
  toxicHurts:
    'Characters in the cloud, you included, take damage each turn unless immune. It grows with maximum health and depth:',
  maxHealth: 'Max health {n}',
  paralyses:
    'Characters in the cloud, you included, get {effect} unless immune, lasting {turns} turns after leaving it. Taking damage may end it early.',
  gasesCancel:
    'Where they meet, the gas of {toxic} clears thinner gas of {paralytic}, and does not get thinner itself.',
  flameBreaks:
    'Sets the tile on fire; with nothing to burn it lasts {turns} turns. Fire spreads to flammable things next to it, such as grass and doors.',
  burningDoes:
    'A character in the fire gets {effect} unless immune: {damage} damage a turn for up to {turns} turns. Water puts it out unless you are flying. While you burn, loose scrolls in your backpack can burn up.',
  frostBreaks:
    'Freezes the tiles up to {reach} steps away, not through walls, and puts out fire there.',
  frozenDoes:
    'Characters there, you included, get {effect} for {turns} turns unless immune, and cannot act. Any damage ends it. It also stops burning.',
  purityClears:
    'Removes the gas of {toxic} and {paralytic} up to {reach} steps away. It is identified only if there was gas to remove or you are within that range.',
  // 卷轴页开头。
  scrollRandom: 'Which rune is which scroll is shuffled every run. {wipe} always looks the same.',
  scrollUnknownPrice: 'Every unidentified scroll is worth the same:',
  scrollRule:
    'Reading takes a turn and identifies the scroll ({mirror} only if at least one {image} appears). You cannot read while blinded.',
  scrollBurns:
    'Scrolls lying loose on the ground burn in fire, except {wipe}. Scrolls inside a {holder} are safe when you burn.',
  scrollChallenge:
    'With the {challenge} challenge, scrolls are replaced by gold, except {upgrade} and {wipe}.',
  // 每种卷轴。
  identifyRead: 'Choose one item to identify it.',
  mappingRead: 'Reveals the whole floor, including hidden doors and traps.',
  rechargeRead: 'Fills the charges of every wand you carry.',
  uncurseRead:
    'Lifts the curse from what you wear and what lies directly in your backpack (not inside its bags), and ends {effect}.',
  teleportRead: 'Moves you to a random place on this floor.',
  teleportFails: 'On these floors you do not move, and the scroll is used up anyway: {floors}',
  challengeRead:
    'Monsters on the floor learn where you are and head there, and every {mimic} reveals itself. Monsters in view also get {effect} for as many turns as they are steps away from you.',
  terrorRead:
    'Monsters in view flee from you with {effect} for {turns} turns. Damage after the first turn ends it.',
  lullabyRead: 'Monsters in view fall asleep until something wakes them.',
  psionicRead:
    'Monsters in view take damage and get {effect} for {target} turns. You also get it, for {hero} turns.',
  psionicDamage: 'Damage depends on the monster’s maximum health:',
  mirrorRead:
    'Creates up to {images} of your {image} on free tiles next to you. They slide out from you one after another and fight monsters that they themselves can see.',
  mirrorImage:
    'Each has {health} health and vanishes after one hit of its own. It keeps your accuracy, and one damage roll taken when it appeared. The gas of {toxic} and {burning} do not hurt it.',
  upgradeRead:
    'Choose an item: it gains {n} level and loses any curse. A broken item is repaired instead of gaining a level.',
  enchantRead:
    'Choose a weapon or armour: it gets a random enchantment or glyph, loses any curse and is repaired.',
  wipeRead:
    'Kills the creatures on the floor, except bosses. Quest givers and shopkeepers die too. Experience and drops follow the usual rules.',
  wipeShop: 'Goods for sale become free, and every {mimic} chest becomes an ordinary pile.',
  wipeBurns:
    'Loose in your backpack while you burn: if the fire picks this scroll, it burns with chance {chance}.',
  wipeBag: 'It goes into the {holder} like other scrolls, where your own burning cannot reach it.',
  shopkeeper:
    'Reading one of these with a {shopkeeper} in view makes them leave, and the goods are gone: {list}',
  unaffected: 'Has no effect on: {list}',
  resisted: 'May do less damage to: {list}',
  // 状态来源的条件。
  whenDrunk: 'when drunk',
  inFrost: 'within the freezing area',
  rageCondition: 'monsters in view; turns equal the distance in steps',
  onEnemies: 'monsters in view',
  onYou: 'the reader',
  shopOnFloors: 'Shop price on floors {floors}',
  immunityBlocks: 'While immune, the gas of {gas} does not hurt you, and you do not get: {list}',
  images: 'Your {image} in view is affected too by: {list}',
  deaf: 'These do not come: {list}',
  wipeSkeleton: 'A {skeleton} still bursts when it dies and can hurt you.',
  noneChance: 'None at all',
  shopRandomPotions: 'Every shop also sells {n} random potions.',
  shopRandomScrolls: 'Every shop also sells random scrolls: {n}',
  laboratory: 'Potions lying in a {room}: {n}. Some may be ones set aside for that floor.',
  library: 'Scrolls lying in a {room}: {n}. Some may be ones set aside for that floor.',
  brewQuest:
    '{seed} is what one of the {wandmaker} quests asks for: brew it and you cannot finish that quest.',
  brewMore:
    'Putting a stack of more than {n} seeds into the {pot} at once uses all of them for a single potion. The chance of a random potion is one in the number of seeds, so more seeds make the matching potion likelier.',
  foundNone: 'There is none on floor {depth}.',
  frozenElemental: '{elemental} also takes {damage} damage at the moment of freezing.',
  pickRule:
    'These ask you to choose an item: {list}. If you give up choosing an unidentified one and confirm, the scroll is used up and the turn is spent. A known one goes back into your backpack and no turn passes.',
  mindVisionRule:
    'While you have {effect}, every monster on the floor, and any {shopkeeper}, counts as in view for these: {list}',
  rageMeans:
    '{effect} does not stop them seeing: its only effect is that they no longer avoid traps and other dangerous tiles when moving.',
  labFloors: 'Floors {floors} often have a {room}.',
  foundSplit:
    'about {lab} on ordinary floors that often have a laboratory, about {other} on other ordinary floors',
  foundEven: 'ordinary floors, about {chance}',
  quotaFloorTitle: 'Chance that a floor gets one of the set-aside copies:',
  upgradeMayStrip:
    'Upgrading an item that has an enchantment or glyph can strip it. Chances: {page}',
  potionRulesTitle: 'Rules for all potions',
  scrollRulesTitle: 'Rules for all scrolls',
  potionRiskTitle: 'Drinking an unidentified potion',
  scrollRiskTitle: 'Reading an unidentified scroll',
  riskWhat: 'What happens',
  riskShare: 'Share',
  potionRiskNote:
    'Shares are among randomly generated potions; set-aside ones such as {strength} are not counted. Kinds you already know cannot be the unknown one, so the shares shift.',
  scrollRiskNote:
    'Shares are among randomly generated scrolls; set-aside ones such as {upgrade} are not counted. Rows overlap. Kinds you already know cannot be the unknown one, so the shares shift.',
  riskToxic: 'Toxic gas at your feet: {potion}',
  riskParalytic: 'Paralytic gas at your feet: {potion}',
  riskFlame: 'You are set on fire: {potion}',
  riskFrost: 'You are frozen: {potion}',
  riskSafe: 'Nothing harmful',
  riskChallenge: 'Monsters on the floor come for you: {scroll}',
  riskBlind: 'You are blinded (monsters in view are hurt): {scroll}',
  riskTeleport: 'You are moved elsewhere on the floor: {scroll}',
  riskPick: 'You must choose an item; giving up and confirming wastes it: {scroll}',
  riskShop: 'A shopkeeper in view leaves and the goods are gone: {scroll}',
  inGas: 'within its gas',
  inFire: 'in the fire it starts',
  ordinaryFloors: 'An ordinary floor is one that is neither a boss floor nor a floor with a shop.',
  potionShopkeeper:
    'Breaking one of these on a {shopkeeper} makes them leave, and the goods are gone: {list}',
} as const;
