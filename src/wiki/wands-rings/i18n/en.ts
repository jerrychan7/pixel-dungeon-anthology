// 法杖和戒指页面上新写的文字。

export const en = {
  allRings: 'All rings',
  looks: 'Looks before you identify them (shuffled every game)',
  charges: 'Charges',
  recharge: 'Turns per charge',
  mageRecharge: 'Turns per charge (mage)',
  uses: 'Uses before it breaks',
  wornTurns: 'Turns worn before it breaks',
  never: 'Never',
  melee: 'Melee damage',
  notSold: 'Shops do not sell wands or rings.',
  share: 'Share of random wands',
  onTarget: 'Damage',
  jump: 'Damage after a jump',
  water: 'Damage in water',
  range: 'Range (tiles)',
  oneTarget: 'One target',
  twoTargets: 'Two targets',
  threeTargets: 'Three targets',
  burning: 'Burning (turns)',
  radius: 'Radius (tiles)',
  centerDamage: 'Damage at centre',
  edgeDamage: 'Damage at edge',
  paralysisChance: 'Paralysis at centre',
  poisonTotal: 'Total damage',
  effectTurns: 'Turns',
  actionTime: 'Turns per one-turn action at first',
  sheep: 'Sheep',
  sheepTurns: 'Sheep last (turns)',
  blinkDistance: 'Distance (tiles)',
  reachDistance: 'Reach (tiles)',
  accuracy: 'Accuracy',
  evasion: 'Evasion',
  actionCost: 'Time each action takes',
  regenTurns: 'Turns per health point',
  hungerRate: 'Hunger speed',
  wake: 'A sleeping enemy wakes (per turn)',
  spot: 'A wandering enemy spots you (per turn)',
  noRingOf: '{label}, without the ring: {value}',
  noRing: 'Without the ring: {value}',
  powerBonus: 'Wand level change',
  resist: 'Chance to resist',
  debuffTime: 'Debuff duration',
  seed: 'Seed',
  dew: 'Dewdrop',
  recharging:
    'Wands in the backpack recharge too. A mage recharges faster the higher the wand’s level.',
  generatedWand: 'A randomly generated wand is +{a} ({zero}), +{b} ({one}) or +{c} ({two}).',
  meleeRule: 'Only the mage can equip a wand as a melee weapon.',
  mergeExample: 'For example +{a} and +{b} make +{result}.',
  slowness:
    'The more turns are left, the slower the target is. It speeds up again as the effect wears off, so the “half speed” in the game’s description is not accurate. Zapping again adds to the time left.',
  amok: 'Zapping again adds to the time left.',
  flock:
    'Sheep cannot be killed, block sight, and set off traps under them. There may be fewer in tight spaces.',
  ringBreak: 'Rings of +{from} or higher wear out while worn. A broken ring works as +{broken}.',
  stackAdd: 'Two of this ring add their levels together. Two +{one} give {value}.',
  stackSatiety: 'Two of this ring add their levels together. Two +{one} give {value}.',
  stackMending: 'Two of this ring add their levels together. Two +{one} give {value}.',
  haste: 'It does not make wands recharge or hunger grow any faster per turn.',
  shadows:
    'The table is for an enemy {distance} tiles away that can see you and does not fly. Closer enemies notice more easily.',
  elementsSources: 'Resisted sources:',
  fromAvalanche: 'at the centre; lower further out',
  missileCharges: 'Charges ({wand})',
  missileAt: '+{base} {wand} damage',
  battlemage: '{name} bonus',
  disenchant:
    'Disenchant (only when upgraded): the {wand} is destroyed and another wand gains one level. It takes {turns}.',
  lightning:
    'Lightning jumps to a random character next to the one it hit, and keeps jumping while there is someone new and damage left, dealing less each time. That can include you. Characters standing in water take double damage, unless they fly. A {ring} can resist it.',
  disintegration:
    'The ray passes through everyone in its path within range, and each extra character makes it stronger for all of them. It destroys doors and signs and flattens tall grass. A {ring} does not change its range.',
  firebolt:
    'It also sets the tile it lands on and flammable tiles on the way on fire. {burning} lasts up to {turns}; it may go out early, and water puts it out.',
  power:
    'It changes damage, duration and range of wands (not charges or recharge, not melee damage, and not the range of {wand}). A wand’s effect never drops below +{base}.',
  detection:
    'Putting it on searches once. With two rings only the higher positive level counts, and negative levels add up.',
  haggler:
    'Shop prices are multiplied by {factor}; what you get for selling is unchanged. It cannot be upgraded and never breaks.',
  elements:
    'Resisting is not immunity: when it happens, a hit of {amount} does {damage} instead. The duration column only affects sources that take this ring into account, among them {list}. Fixed durations, such as the paralysis from {avalanche}, stay the same.',
  allWands: 'All wands',
  selfCondition: 'when the effect lands on yourself',
  searchRadius: 'Search radius in tiles (searching and walking)',
  noticeChance: 'Chance per hidden tile while walking, compared with no ring',
  herbalism:
    'Chances each time tall grass is trampled. A ring with a negative level stops both drops, cursed or not; a cursed ring with a positive level still raises them. Some challenges stop the drops altogether.',
  grassWall: 'Tall grass tiles: hitting a long wall',
  grassTarget: 'Tall grass tiles: hitting a character in the open',
  selfZap:
    'Aiming at a wall or anything else you cannot walk into right next to you (not a closed door) makes the bolt stop on yourself. Each wand says what that does.',
  selfHit: 'Aiming at an adjacent wall: it hits you.',
  selfLightning: 'Aiming at an adjacent wall: the lightning hits you and can jump on from you.',
  selfAvalanche: 'Aiming at an adjacent wall: the rocks fall around you and hit you.',
  selfRegrowth:
    'Aiming at an adjacent wall: if you stand on floor or grass, tall grass grows under you and roots you.',
  selfTeleport: 'Aiming at an adjacent wall: you are teleported to a random place.',
  selfAmok: 'Aiming at an adjacent wall: you get {vertigo} (not Amok) for {turns}.',
  selfFlock: 'Aiming at an adjacent wall: the sheep appear around you.',
  selfBlink: 'Aiming at an adjacent wall: you stay where you are.',
  selfNothing: 'Aiming at an adjacent wall: nothing happens, but a charge is spent.',
  teleport: 'Upgrades do not change what the teleport does.',
  wandBreak:
    'Only upgraded wands wear out. A broken wand keeps its charge limit, but its effects, melee damage and mage recharge speed fall back to +{base}; the range of {wand} stays.',
  zapTime:
    'Zapping takes {turns}, also when there is no charge left (nothing happens then). A bolt flies on past an empty tile until it hits a wall or something that blocks sight, such as a closed door or tall grass. Characters in the way stop it, except for {through}.',
  merge:
    'Merge: with two wands of the same kind, the one on which you choose Merge is used up, and the one you pick next gets the higher of the two levels plus one. Charges left in the used-up wand are lost. It takes {turns}.',
  battlemageRule:
    'A {name} hitting with a wand first gains a charge (if the hit does damage and the wand is not full), then adds damage equal to the current charges, so nothing is added if the armor blocks the hit and there are no charges. With a full wand the extra damage still applies and the wand wears a little. The most extra damage equals the charge limit, so it is higher for {wand}.',
  regrowth:
    'Plain floor along the way turns to grass. Tall grass spreads from where the bolt ends if that tile is floor or grass, and whoever stands in it gets the {roots} effect. How much grows depends on the walls around.',
  avalanche:
    'The rocks fall where the bolt ends and hurt characters in the area, you included. Those who survive may be paralysed for {turns}; further damage can break it early. Damage and paralysis chance drop with distance from the centre. Every trap in the area is set off and tall grass is trampled.',
  blink:
    'You go as far as the bolt does, up to the distance below. If a character is in the way you stop next to it. Landing can set off a trap or drop you into a chasm.',
  reach:
    'Tiles on the way have their traps set off and tall grass trampled, and open doors close. The first character met swaps places with you. The first pile of items stops it: loose items come to you; chests, tombs and remains are opened from afar; goods for sale, locked chests and crystal chests are left alone.',
  satiety:
    'At +{stop} hunger stops growing; with levels adding up beyond that, it goes back down. Once you are starving the ring does nothing.',
  gasElectric: 'toxic gas, lightning traps',
  ringShare:
    '{haggler} and {thorns} never appear at random. Each of the other {count} rings makes up {share} of random rings.',
  ringLevels:
    'A randomly found ring is {goodLevels} ({good}), or cursed at {badLevels} ({bad}). {haggler} and {thorns} are always +{fixed}. The quest reward from {imp} is higher but cursed. A cursed ring cannot be taken off until the curse is lifted, for example with {scroll}. Putting a ring on takes {turns}.',
  wandmakerWand: 'Wands given by {wandmaker} are one level higher than random ones.',
  cursedPrice:
    'Prices for negative levels are for a cursed ring; with the curse lifted they sell for {list}.',
  accuracyNote: 'The figure multiplies your accuracy value, not the chance to hit: see {page}.',
  evasionNote: 'The figure multiplies your evasion value, not the chance to dodge: see {page}.',
  thorns:
    'Only ordinary attacks are reflected: a random part of the damage left after your armor, {damage} for a hit of {amount}. The ranged lightning of a {shaman}, the bolt of a {warlock}, the gaze of an {eye} and the ranged attack of {fist} are not. It cannot be upgraded and never breaks.',
  shopkeeper:
    'The {shopkeeper} leaves as soon as damage or a status reaches them, so watch out for wands that hit several characters.',
  effectNote: 'A {ring} changes the strength of the wand effects, except teleportation.',
  poison: 'Poison deals damage every turn, less as it nears its end.',
  higher: 'At +{level}:',
  tableTop: 'Tables list up to +{shown}; higher levels keep following the same rule.',
  onlyFirst:
    'Two of the same ring do not add up for {power}, {elements} and {herbalism}: only one works, normally the one put on first. If that one is upgraded or breaks, the other takes over.',
  teleportFails: 'Nothing is teleported on {floors} or the last floor.',
  startsWith: 'The {hero} starts with one.',
  startsOnly: 'The {hero} starts with one; it never appears at random.',
  foundRange: 'about {min}–{max}%, about {vault}% of them in a {room}',
  foundSame: 'about {max}%, about {vault}% of them in a {room}',
  meatOnly: 'only from {meat}',
} as const;
