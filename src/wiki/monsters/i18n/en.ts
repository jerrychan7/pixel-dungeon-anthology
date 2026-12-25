export const en = {
  respawnPointer: 'Monsters you kill are slowly replaced, faster at night. See {page}.',
  introHit:
    'Hit chances are against a warrior with no equipment whose level equals the floor named. A monster that has not noticed you cannot dodge.',
  introResist:
    'A resisted source does a random amount, from nothing up to its full damage. An immune monster takes no damage from that source and does not fall into its status either.',
  introLevel:
    'The level after experience is the highest hero level that still gets it. Once the hero is more than {n} levels above that, the usual loot stops dropping too.',
  monster: 'Monster',
  variantTag: 'Rare variant',
  rangedTag: 'Ranged',
  byWeapon: 'By weapon',
  notSpawned: 'Not among the ordinary spawns of a floor. Each entry says how to meet them.',
  hitAgainst:
    'Hit chances are against a warrior with no equipment, levelled to the floor where the monster starts to be common. Each entry names the floor.',
  meleeDamage: 'Melee damage',
  attackTime: 'Turns per attack',
  speed: 'Move speed',
  speedValue: '{n}× a hero’s',
  flying: 'Flies',
  yes: 'Yes',
  resists: 'Resists',
  immune: 'Immune to',
  experienceValue: '{n}, to hero level {level}',
  none: 'None',
  byDepth: 'By floor',
  weapon: 'Weapon',
  accuracy: 'Accuracy',
  anyScroll: 'A random scroll',
  anyPotion: 'A random potion',
  anyWeapon: 'A random weapon',
  gold: '{n} gold',
  variant:
    'A rare variant of the {base}. It only turns up among monsters that arrive after a floor has been entered: each {base} that would arrive has a {chance} chance to be this instead.',
  hasVariant: 'Rare variant: {variant}.',
  bleed: 'Each hit has a {chance} chance to inflict {effect}, as strong as the damage of that hit.',
  steal:
    'While it carries nothing, a hit steals something you are not wearing and it runs away. It takes the whole stack, or a whole bag with everything in it. It drops the loot when killed.',
  fleeGold: 'While running away it drops {n} gold on every weapon hit it takes.',
  blind: 'A successful theft also inflicts {effect} on you for {turns} turns.',
  batHeal: 'It heals by as much as the damage it does, up to its full health.',
  enraged:
    'Once it drops below {health} health it becomes enraged and does {damage} damage. Becoming enraged costs it a turn.',
  poison:
    'Each hit has a {chance} chance to inflict {effect} for {turns} turns. It then retreats, spinning webs behind it, until the effect ends or it is cornered.',
  burn: 'Each hit has a {chance} chance to inflict {effect} for up to {burn} turns. It may go out sooner, more likely the less health you have, and water puts it out.',
  frost: 'Freezing it does {damage} damage.',
  disarm:
    'Each hit has a {chance} chance to knock your weapon onto the floor at your feet. {knuckles} and cursed weapons stay in your hands.',
  paralyse: 'Each hit has a {chance} chance to inflict {effect} for {turns} turns.',
  charm:
    'Each hit has a {chance} chance to inflict {effect} for {turns} turns. Until it ends you cannot strike this monster in melee; thrown weapons and wands work as usual.',
  blink:
    'While it can see where it is heading and that is more than {n} tiles away, it teleports there instead of walking. This takes no time, so it can attack at once. It must then walk {steps} steps before teleporting again.',
  keepAway:
    'It cannot attack a neighbouring tile: it shoots from a distance and backs away from you.',
  cripple: 'Each hit has a {chance} chance to inflict {effect} for {turns} turns.',
  splash:
    'Hitting it with a weapon splashes acid back at you, anything from nothing up to the full damage of your hit.',
  gas: 'Every weapon hit makes it give off paralytic gas.',
  explosion:
    'When it dies it bursts, doing {damage} damage to everyone next to it, you included. Armor takes some of that off.',
  split:
    'A weapon hit that neither kills it nor leaves it nearly dead splits it in two, sharing the remaining health, if a tile beside it is free. {burning} and {poison} carry over.',
  shamanZap:
    'From a distance it casts lightning for {damage} ({wet} if you stand in water), ignoring armor, {time} turns per cast, hitting {hit} of the time. Next to you it casts none and only strikes in melee.',
  warlockZap:
    'From a distance it fires a shadow bolt for {damage}, ignoring armor, {time} turn per cast, hitting {hit} of the time. Next to you it only strikes in melee.',
  weaken: 'A bolt that hits has a {chance} chance to inflict {effect} for {turns} turns.',
  gaze: 'Its deathgaze is its only attack: {damage} damage, ignoring armor, {time} turns per use, hitting {hit} of the time. The beam can hit everyone along the line, other monsters and characters too.',
  curse:
    'It recovers {n} health each time it acts: every turn while attacking or standing still, but only every {turns} turns while walking. Its hits push you back a tile if that tile is free. When it dies the {ghost} returns in its place.',
  mimicGold: 'Each hit has a {chance} chance to knock {share} of your gold onto the floor.',
  statueHit:
    'It stays still until it takes damage, is affected by {terror} or {amok}, or is put to sleep by the {lullaby}. Its damage, speed and accuracy come from the weapon it holds, which is enchanted.',
  whereStatue: 'Stands in the {room}.',
  wherePiranha: 'Lives in the water of the {room}, and dies out of water.',
  whereWraith:
    'When you open a tombstone, one rises on each free tile above, below and beside you. Remains holding a cursed item release one where they lie.',
  whereMimic:
    'Some chests are mimics: ordinary chests from floor {from} down, some in the {treasury} (even on floor {first}), and one in the {ratKing} on floor {king}. It drops what the chest held.',
  whereFetid:
    'After you accept the task of the {ghost} to fetch the {skull}, it appears the next time you kill a {rat}, {gnoll} or {crab} on that floor.',
  whereCurse: 'Takes the place of the {ghost} when you agree to help with its curse.',
  ifLevel: 'up to hero level {level}',
  ifSkeletonWeapon: 'up to hero level {level}',
  ifStatueWeapon: 'the weapon it was holding',
  ifRose:
    'only during the task of the {ghost} to fetch the {rose}; the chance on the first kill, rising until certain',
  ifImp: 'only while doing the task of the {imp} for this kind of monster',
  onHit: 'on a hit',
  source: {
    Electricity:
      'lightning (from the {wand}, the {shock} weapon, the {potential} armor and the {trap})',
    ToxicGas: 'toxic gas',
    Sleep: 'magical sleep',
  },
  aboutFigures: 'About these figures',
  introDuration: 'Durations are given without {ring}, which shortens some of them.',
  statueDrop: 'It drops the weapon it was holding (chances in the table above).',
  ifSkull: 'only during the task of the {ghost} to fetch the {skull}, the only time it appears',
  statueTable:
    'The table shows weapons without upgrades; a statue holds an upgraded one {chance} of the time and then does more damage. Figures assume {count} of {potion} have appeared so far.',
  betweenRows: 'Only some floors are listed; the others are close to the neighbouring rows. ',
  healthStep: 'Health rises by {n} each floor.',
  pieces: '{n} of them',
  enchantEffect: 'the {name} enchantment',
  hitRow: 'Hit chances',
  hitValue: 'floor {depth}: it hits you {hitsYou}; you hit it {youHit}',
  floors: 'Floors',
  sameAsBase: 'Anything not listed here is the same as for the {base}.',
  sameDrops: 'Drops the same as the {base}.',
  skeletonWeapon:
    'It keeps the least upgraded of several rolls, more often near your strength. Figures assume {count} of {potion} have appeared so far.',
  splitChance: 'Chance of {potion} from a swarm split {times} times: {list}.',
} as const;
