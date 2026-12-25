// 状态页新写的句子。about. 开头的是游戏里没有的一句说明，does. 是带数值的规则。

export const en = {
  about: {
    Amok: 'A monster attacks other monsters it can see; with none in sight it still comes for you.',
    Barkskin: 'Extra armor that wears off.',
    Bleeding: 'You lose health every turn, less and less.',
    Blindness: 'You only see the tiles next to you and cannot read scrolls.',
    Burning: 'You take fire damage.',
    Charm:
      'You cannot strike in melee the one who charmed you; thrown weapons and wands work as usual.',
    Combo: 'A gladiator’s hits in quick succession deal extra damage.',
    Cripple: 'Movement is slowed.',
    Disguise: 'You look like another class. Only the appearance changes.',
    Frost: 'Frozen solid: you cannot act.',
    Hunger: 'You need to eat.',
    Invisibility: 'Monsters cannot see you.',
    Levitation: 'You float over traps, chasms and water.',
    Light: 'You can see farther in dark places.',
    MindVision: 'You sense every monster on the floor.',
    Ooze: 'Caustic ooze eats at you until you wash it off.',
    Paralysis: 'You cannot act.',
    Poison: 'You lose health every turn; the more time is left, the more it hurts.',
    Rage: 'A monster rushes toward the noise and will cross tiles it normally avoids, such as traps.',
    Roots: 'You cannot move, but can still attack.',
    Shadows: 'Monsters cannot see you, and you see only the tiles next to you.',
    Terror: 'A monster flees from whoever frightened it.',
    Vertigo: 'Each step goes in a random direction; if that way is blocked you stay put.',
    Slow: 'Everything you do takes longer.',
    Health: 'Herbs slowly heal you while you stay still.',
    HerbalArmor: 'Roots around you absorb damage while you stay still.',
    Marked: 'Marked for the sacrificial fire.',
    DeferedDamage: 'Damage held back by a glyph, paid off a little at a time.',
  },
  does: {
    barkskin:
      'It loses one intensity each turn. At intensity {level}, for example, it adds up to {armor} to damage blocked and lasts {turns} turns.',
    barkskinFrom:
      'A Warden who steps into high grass or onto a plant gets an intensity of a third of maximum health (rounded down); eating {carpaccio} sometimes gives a quarter (rounded down). Getting it again only raises it to the new value if that is higher; it does not add up.',
    bleeding:
      'Each turn the intensity drops to a random value between half and just under the current one, and you lose that much health.',
    burning:
      'It can destroy a scroll in your backpack, or cook mystery meat, and sets flammable ground on fire. The more health you have lost, the more likely it goes out early; at full health it never does.',
    charm:
      'A charmed monster usually cannot attack the one who charmed it, but some still do. They are listed under {glyph}.',
    combo: 'The chain ends if the next hit comes too late. The table is on this page: {page}',
    cripple: 'Attacking is not affected.',
    disguise:
      'Drinking from the {well} again adds {again} turns and changes to another costume, never your own class.',
    fury: 'Only a berserker gets it, at or below {health} health.',
    gases:
      'Toxic gas does no damage, and you do not get any of these: {list}. Ones you already have stay.',
    hunger:
      'Hunger is checked at the start and then at the interval below. While starving, health stops regenerating and each check has a {chance} chance to deal {damage} damage. The interval is longer while you have {shadows}.',
    paralysis:
      'While paralysed or frozen, your evasion is {evasion} of normal; a paralysed monster cannot dodge at all. Damage may end paralysis: the larger it is compared with your health, the likelier.',
    shadows:
      'Comes from standing in the light of the {garden} with no enemy in sight, and fades {turns} turns after you leave. Hunger advances {slower} times as slowly while hidden.',
    slowness:
      'The more turns are left, the slower you are; it returns toward normal as it runs out.',
    sniper: 'The next thrown weapon at the marked enemy takes {time} of the usual time.',
    terror: 'Damage ends it, unless {turns} turns or more are still left.',
    weakness: 'All wands are emptied when it starts.',
    marked:
      'Dying while marked counts as a sacrifice to a sacrificial fire on the floor. A monster counts only if it would still give you experience. A marked hero passes the mark to whatever they hit with a melee attack or a thrown weapon, but not by zapping a wand.',
    herbalArmor:
      'From the plant it can absorb damage equal to {share} of your maximum health. It does nothing for monsters.',
    deferred:
      'It goes on until all the deferred damage has been paid. New deferred damage is added on.',
    amok: 'Like a monster under {rage}, it will walk over tiles it normally avoids, such as traps.',
    blindness: 'A blinded monster also sees only the tiles next to it.',
    frost: 'Mystery meat in your backpack may turn into frozen carpaccio.',
    levitation:
      'When it ends you land and set off what is under you: a trap triggers, and over a chasm you fall.',
  },
  value: {
    upTo: 'up to {turns}',
    ofNormal: '{speed} of normal',
    atLeast: 'at least {distance} tiles',
    ofMaximum: '{share} of maximum health',
  },
  ends: {
    reload: 'Lost when a saved game is loaded.',
    burningWater: 'Stepping into water, unless you are floating.',
    burningFrost: 'Being frozen.',
    anyDamage: 'Taking any damage.',
    fury: 'Health rising above the threshold.',
    invisibility:
      'With an enemy in sight: a melee attack, using a wand, reading a scroll or the warrior armor’s leap. Throwing does not end it.',
    ooze: 'Stepping into water.',
    roots: 'Levitating. Anything already floating cannot be rooted.',
    shadows: 'An enemy coming into sight.',
    sniper: 'Throwing a weapon at any enemy uses it up.',
    herbalHealing: 'Moving, or reaching full health.',
    herbalArmor: 'Moving, or using up what it can absorb.',
  },
  ring: 'It shortens some negative effects (sources marked ◆) and may reduce the damage of fire, poison, toxic gas, lightning and some monsters’ magic to a random lower amount.',
  ringCursed: 'A ring with a negative level shortens nothing.',
  stack: {
    adds: 'time adds up',
    replaces: 'replaces the old value',
    larger: 'the larger value is kept',
  },
  from: {
    always: 'The hero always has this',
    berserker: 'Berserker dropping to {percent}% health or less',
    gladiator: 'Gladiator’s melee hits',
    sniper: 'Hitting with a thrown weapon as a sniper or battlemage',
    markedHero: 'Being hit by a marked hero',
    warlock: 'Warlock gaining experience',
  },
  condition: {
    heroOnly: 'hero only',
    sniperTime: 'lasts {factor} times the weapon’s usual attack time',
  },
  strength: 'intensity',
  damageOf: '{damage} damage at {health} health',
  hero: {
    rogue: 'Rogue',
    others: 'Other classes',
  },
  head: {
    ringDuration: 'Effect lasts',
    ringResist: 'Chance to resist damage',
    ends: 'Ends early',
    immune: 'Immune',
    level: 'Starting intensity',
    total: 'Total damage',
    average: 'Average',
    healthLeft: 'Health left',
    goesOut: 'Goes out each turn',
    hero: 'Hero',
    hungry: 'Hungry after',
    starving: 'Starving after',
    damageTaken: 'Damage taken',
    breaks: 'Chance to end',
    left: 'Turns left',
    now: 'Damage this turn',
    actionTime: 'Time per action',
    every: 'Checked every',
    food: 'Food',
    restores: 'Hunger put off by',
  },
  rules: {
    title: 'When an effect repeats, and the {ring}',
    repeat: 'Unless a source says otherwise, getting an effect you already have works like this:',
  },
  food: {
    all: 'all of it',
  },
  hunger: {
    more: 'More on this page: {page}',
  },
  fact: {
    damagePerTurn: 'Damage per turn',
    damageDealt: 'Damage dealt',
    speed: 'Movement speed',
    view: 'View distance',
    strength: 'Strength',
    restores: 'Health restored each time',
    restoresEvery: 'Restores every',
  },
} as const;
