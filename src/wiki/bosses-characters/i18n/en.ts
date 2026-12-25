// 首领和角色两页新写的文字。数字都从取数结果填进占位符。

export const en = {
  // 首领页的剧透提示。
  spoiler: 'This page shows how each boss fights, its numbers and what it drops.',
  generalRules: 'General rules',
  resistNote:
    'Resisted: damage from that source is a random amount between nothing and the full value. Immune: no effect at all.',
  bossHitNote:
    'Hit chances on this page are for a warrior whose level equals the floor number, with nothing equipped.',
  wipeNote: 'The Scroll of Wipe Out does not kill the five bosses or the two fists.',
  resists: 'Resists',
  immune: 'Immune to',
  toxicGas: 'toxic gas',
  sleep: 'magical sleep',
  special: 'Behaviour',
  quest: 'Quest',
  reward: 'Reward',
  oneOf: 'One of',
  army: 'Undead dwarves',
  fistsAlive: 'Fists alive',
  damageTaken: 'Damage it takes',
  lifeDamage: 'Depth where the pot broke',
  onHit: 'when its attack hits',
  rockCondition: 'each time it moves, if you stand next to it',
  tomeCondition:
    'Not dropped if this class already has the mastery badge and you have not chosen a subclass yet: you then start the game with the book.',
  thornsCondition: 'always +{level}',
  ghostWeaponCondition: 'if you choose the weapon',
  ghostArmorCondition: 'if you choose the armor',
  wandCondition: 'one of the two wands offered; you take one',
  pickaxeCondition: 'lent for the quest and taken back',
  gooArena: 'Once it moves, the stairs up are flooded until it dies.',
  gooWater: 'Standing in water, it recovers {healing} health each turn.',
  gooOoze: 'Its hits have a {chance} chance to cover you in {effect}.',
  gooPump:
    'When it could attack, there is a {chance} chance it charges up for {turns} turns instead.',
  gooBlow:
    'The charged attack deals {damage}. Next to you it hits with {adjacent} chance; from one tile further it leaps over, with {leap} chance.',
  gooCancel: 'If you move out of its reach, the charge is lost.',
  tenguArena: 'It appears when you enter its chamber; the door stays locked until it dies.',
  tenguRange: 'It throws from any distance in a clear line.',
  tenguJump:
    'When it can see its target but cannot attack it, it teleports instead of walking. From its attack number {n} on, if you are next to it, it teleports away instead of attacking, and starts counting again.',
  tenguTraps:
    'Each teleport can turn a few dormant traps into visible poison dart traps. The ring along the walls never changes.',
  dmArena: 'It appears when you leave the starting room, and the way back is closed until it dies.',
  dmGas: 'It releases toxic gas where it stands, and is immune to it.',
  dmRocks:
    'Each step it shakes rocks down on one of the tiles around it. A given tile is hit with {chance} chance; whoever is there is paralyzed for {turns} turns.',
  dmStay: 'While it is next to you it does not walk.',
  dmRepair:
    'Stepping on a dormant trap, it repairs a random amount, less than the health it is missing.',
  kingArena: 'He appears when you leave the starting chamber; the door stays locked until he dies.',
  kingSummon:
    'While he has fewer undead dwarves than allowed, he walks to a pedestal and summons instead of attacking. He switches between the two pedestals.',
  kingBlock:
    'He cannot summon while someone else stands on the pedestal he wants. But if he attacks an opponent standing on it, he switches to the other pedestal, and can summon there if it is free.',
  kingArmy: 'The lower his health, the more undead dwarves he keeps:',
  kingAfter: 'His minions remain after he dies.',
  undeadStun: 'Its hits have a {chance} chance to paralyze you for {turns} turn.',
  yogArena:
    'It appears with its two fists once you step off the stairs; the stairs up vanish until it dies.',
  yogStill:
    'It does not move or attack. When it is damaged, the fists come to it. Killing it kills the fists.',
  yogShare: 'The fists protect it:',
  yogReload:
    'A bug kept from the original: the fist count is not cleared when a game is loaded. Leave for the title mid-fight and load again without restarting the game, and Yog takes {reloaded} damage; after both fists die it still takes {after}, until the game is restarted.',
  yogAssassin: 'The {assassin}’s extra damage on a sneak attack works on it (see {page}).',
  yogLarva: 'Every melee or thrown hit on it spawns a {larva} next to it, if there is room.',
  fistWater: 'Standing in water, it recovers {healing} health each turn, even beyond its maximum.',
  fistFire: 'It keeps the tiles around it on fire.',
  fistRanged:
    'It also attacks from a distance in a clear line, with {chance} chance to hit. That takes twice as long.',
  larvaBorn: 'Born from {yog} when a melee or thrown attack hits it.',
  noArmorReduce: 'Armor does not reduce the ranged hit.',
  floorsOnce: 'At most once per game, on one of these floors ({chance} each): ',
  ghostKinds: 'One of three requests, {chance} each. Only kills on the ghost’s floor count.',
  ghostRose:
    '{item}: kill rats, gnolls or crabs until one drops it. The first kill has a {chance} chance, and at most {max} kills are needed.',
  ghostRat: '{item}: after you accept, your next such kill brings out a {rat} that carries it.',
  ghostCurse:
    'Or the ghost asks to be freed: agree and it turns into a {curse}. Defeat it, then talk to the ghost.',
  ghostReward:
    'Choose a weapon or a piece of armor. Both are fixed when the ghost appears, and come identified.',
  ghostEnchant:
    'The weapon is enchanted with about {weapon} chance, the armor inscribed with {armor}.',
  ghostNoArmor: 'With the “{challenge}” challenge, the armor offered is a degraded cloth armor.',
  ghostLevels: 'Upgrade level, the same odds for the weapon and the armor:',
  ghostOdds:
    'Which piece it is depends on how many {potion} the game has generated by then: the more there are, the more likely gear that needs more strength. Shares from {runs} generated games:',
  wmKinds: 'One of three requests. Each is first drawn with {chance}:',
  wmBerry: '{item}: the plant grows somewhere on that floor.',
  wmDust: '{item}: in a pile of bones on that floor.',
  wmFish:
    '{item}: hidden in the water. If the floor has more than {limit} water tiles, this request is replaced by one of the other two.',
  wmShares: 'Across whole runs the requests came out as:',
  wmReward:
    'Bring it back and choose one of two wands: an offensive one or a utility one. You do not see which until you choose. The wand is identified.',
  wandLevels: 'Upgrade level of the wand:',
  wmBattle: 'Offensive wand, one of',
  wmOther: 'Utility wand, one of',
  bsKinds: 'One of two jobs, {chance} each. He lends you a {pickaxe} and takes it back afterwards.',
  bsGold:
    'Bring {n} {item}, mined with the pickaxe from the veins on the cave floors. He takes all the ore you carry.',
  bsMine:
    'Mining one vein takes {turns} turns (picking up included) and adds {hunger} to hunger unless you are already starving (see {page}).',
  bsBlood: 'Or stain the pickaxe: equip it and deal the killing blow to a {bat}.',
  bsReward:
    'After the job, once: reforge two items of the same kind, taking {turns} turns. The one with the higher upgrade level (the first, if equal) gains one level and the other is destroyed. Both must be identified, not cursed, not degraded and upgradable.',
  impKinds: 'One of two jobs, {chance} each. Tokens only drop after you accept.',
  impGolems: 'Against golems: bring {n} {item}. Each golem drops one.',
  impMonks: 'Against monks: bring {n} {item}. Each monk drops one.',
  impTake: 'He takes only {n} token. The rest stay in your bag and sell for {price} each.',
  impReward: 'A cursed ring, identified. One of these, {chance} each:',
  ringLevels: 'Upgrade level of the ring:',
  impShop: 'Its goods are listed on the {shop}.',
  shopLink: 'floor page',
  shopFloors:
    'What is on sale and what it costs is listed on each floor’s page. Shops are on floors: ',
  shopBuy:
    'Some prices depend on whether you already know that potion or scroll. Wearing the {ring} halves shop prices.',
  shopChallenge:
    'With some challenges on, these goods are turned into a pile of gold on the shelf. Its price is {price}, so you can simply take it:',
  shopSell:
    'You can sell to any shopkeeper. The price paid does not change with depth. Things with no value cannot be sold.',
  shopFlee:
    'Attacking him or putting any effect on him makes him leave, and everything for sale vanishes.',
  shopWipe: 'A {scroll} removes him and leaves the goods free to take.',
  ratWhere:
    'Sleeps in a hidden room on floor {floor}, next to the room with the exit. It is there in {chance} of {runs} generated runs.',
  ratTalk: 'Talking wakes him. He cannot be hurt.',
  ratChests:
    'The room holds chests: each has gold ({min} to {max}) with {gold}, a weapon with {weapon}, armor with {armor}. One of the chests is a {mimic}.',
  beeFrom: 'Comes out of a broken {pot}.',
  beeAct:
    'It attacks monsters that it can see itself (it sees {view} tiles, whatever you see), and those it hits turn on it. It loses {n} health every time it acts.',
  swap: 'Walking into it swaps your places.',
  beeStats:
    'Its strength is set by the floor where the pot was broken: each floor deeper adds {step} health, and damage grows with health.',
  mirrorFrom: 'Made by the {scroll} (up to {n}, if there is room) or the {glyph}.',
  mirrorCopy:
    'Its accuracy and damage are copied from you when it appears; every attack does that same damage.',
  mirrorFrail:
    'It has {health} health, every attack on it hits, and it disappears after landing one hit.',
  bsRoom:
    'He needs a large enough ordinary room; on a floor without one he can still turn up on a later floor of this list.',
  beeImmune: 'Immune to {poison}.',
  mirrorImmune: 'Immune to toxic gas and {burning}.',
  charactersWipe: 'A {scroll} removes every one of these characters that is on your floor.',
} as const;
