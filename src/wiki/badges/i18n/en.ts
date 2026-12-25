// 徽章页和挑战页新写的文字。名字用游戏里的，数字由取数结果填。

export const en = {
  // 两页的剧透提示。
  spoilerBadges: 'This page shows how every badge is earned.',
  spoilerChallenges: 'This page shows what each challenge changes and how the score is counted.',
  intro:
    'Every badge you earn is kept for all later games. The counters behind most badges start again at zero in each new game.',
  listTitle: 'How the badge list hides badges',
  listRule:
    'The list in the game shows only the best of each set: the highest level of a tiered badge; the latest of the boss badges; the badge for all four death causes instead of the single ones; the badge for all items instead of the four identification badges; any other badge under Winning instead of the first Amulet badge; the badge for all subclasses instead of the one for all classes. Hidden badges are still earned.',
  unlocks: 'What badges unlock',
  unlockNeeds: '{what}: needs {badge}',
  colon: ': ',
  unlockHuntress: 'the {name} class',
  unlockTome:
    'Once a class has picked up a {tome} from the floor (a full bag still counts), its later games start with one. If you then reach {boss} without having chosen a subclass, it drops no second one.',
  run: 'one game',
  across: 'across games',
  groupGrowth: 'Level, strength, items',
  groupKills: 'Fighting',
  groupBosses: 'Bosses',
  groupCollect: 'Collecting and identifying',
  groupDeaths: 'Deaths',
  groupVictory: 'Winning',
  groupGames: 'Number of games',
  level: 'The hero reaches the level below.',
  strength:
    'Base Strength reaches the value below after drinking {a} or {b}. Weakness does not lower it for these badges.',
  itemLevel:
    'Have an item whose level you know and that reaches the level below. Checked when you pick it up, identify it or upgrade it.',
  monsters:
    'This many hostile monsters die in one game. Deaths by traps or other causes count while you are alive.',
  piranhas: 'Kill count in one game: {n} × {piranha}.',
  night:
    '{n} night kills in a row. A floor counts as night if you entered it before {hour} o’clock local time; reopening a saved game judges this again by the time then. A kill on a floor that does not count as night resets the count.',
  noKill:
    'From first reaching a floor until first reaching the next deeper one, no hostile monster dies anywhere in the dungeon; you get it when you take stairs down. Arriving by a fall, or going from floor {shop} to the next, gives nothing on the spot, but until you reach a new deeper floor, climbing up and taking stairs down again still gives it. Boss floors do not count. Closing and reopening the game cancels both an earned chance and the stretch in progress.',
  combo:
    'Reach a combo of {n} hits with a melee weapon as a {gladiator}. Bare hands and thrown weapons do not count.',
  grim: 'Hit with a weapon carrying the {death} enchantment and kill the target with its instant death.',
  rare: 'Kill each of these rare monsters at least once, in any games. One that falls into a chasm counts towards the monster total but not here. They are:',
  boss: 'Kill {boss} on {floor}.',
  bossClasses: 'Kill {boss} once with each of the four classes.',
  bossSubclasses:
    'Kill {boss} once with each of the eight subclasses. A hero without a subclass does not count.',
  gold: 'Pick up this much gold in total in one game. Money from selling counts too, and spending does not lower the total.',
  food: 'Eat this many times in one game. Every kind of food counts.',
  cooked: 'Turn seeds into a potion in an alchemy pot this many times in one game.',
  identified:
    'Know {n} of the {total} kinds in one game; the last one is then known automatically. Kinds you know from the start count.',
  identifiedRings:
    'Know any {n} of the {total} kinds in one game, although the description says all. Kinds you know from the start count.',
  allItems:
    'Have earned all four identification badges above, in any games. It is given in the game in which you earn one of them while the other three are already earned.',
  bags: 'Get all of these bags in the same game:',
  soldOn: 'shop on floor {floors}',
  haggler:
    'Pick up a {ring}. It is not part of the random ring drops. The remains of an earlier hero may also hold one.',
  thorns:
    'Pick up a {ring}. It is not part of the random ring drops. The remains of an earlier hero may also hold one.',
  droppedBy: 'Dropped by',
  deathNote:
    'A death counts only when the game is really over: being revived by an {ankh} does not count, except for deaths by a glyph.',
  fire: 'Die of {what} damage.',
  poison: 'Die of {what} damage.',
  gas: 'Die in toxic gas. Other gases do not count.',
  hunger: 'Starve to death.',
  glyph: 'Die of damage caused by the glyph on your own armor: {list}.',
  fall: 'Die of the damage from falling into a chasm.',
  yasd: 'Have died of fire, poison, toxic gas and hunger, in any games.',
  victory: 'Pick up the {amulet}. You do not need to get out alive.',
  victoryClasses: 'Pick up the {amulet} with each of the four classes.',
  happyEnd: 'Carry the {amulet} up and leave the first floor.',
  champion:
    'Win with at least one challenge on, either by leaving the dungeon or by ending the game at the Amulet.',
  games:
    'Finish this many games in total: each death or win that enters the rankings. Games you abandon do not count.',
  hidden: 'Hidden records',
  hiddenText:
    'Some conditions are recorded without a badge of their own: which classes killed the first boss, which subclasses killed the third, which classes picked up the Tome of Mastery (the “mastery badge” other pages mention) or the Amulet, which rare monsters were killed, and which bags you got in this game.',
  threshold: 'Needed',
  comboTable: 'combo table',
  unobtainable: 'Badges that cannot be earned',
  unobtainableText:
    'This badge exists in the game data, but nothing awards it (the donation feature it belonged to is not part of this game):',
  challengesIntro:
    'Challenges unlock once you have {badge}. Choose them before starting a new game, in any combination. They cannot be changed during that game.',
  effectsOnRecords:
    'The score formula and ranking order ignore challenges, but gold that replaces banned items still counts towards the score and the gold badges. Badges are still earned as usual, apart from the ones listed under each challenge; winning also gives {badge}.',
  goldTitle: 'What “replaced by gold” means',
  goldRule:
    'Whenever a banned item would be put on the floor — level loot, shop goods, monster drops, alchemy results, or something you drop or a throw that lands — it turns into gold equal to its selling price (an unidentified item counts at its unidentified price). In a shop that gold is free to take. Items that go straight into your bag are not changed.',
  replaced: 'Replaced by gold',
  blocks: 'Makes these badges impossible',
  noFood: 'The food you start with stays.',
  noArmor:
    'You keep the starting {cloth}. The armor reward of {ghost} is always a {cloth} at level {level}; with a full bag it lands on the floor and turns into gold. Class armor can still be made, but its selling price is zero: once it is put on the floor (dropped, thrown, or taken off with a full bag) it is lost.',
  noHealing:
    '{well} can still turn another potion into a potion of healing. Other ways of healing are not affected. {badge} can still be earned: once the other kinds are known, the potion of healing is known automatically.',
  noHerbalism:
    'Trampling high grass gives no seeds and no dewdrops. Seeds from other sources remain. The {warden} still gets bark armor from grass.',
  swarm:
    'When a sleeping monster notices its target (usually you, possibly a mirror image), every other monster on the floor is called to where that target is at that moment. {statue}, {yog}, shopkeepers and other non-hostile characters ignore the call.',
  darkness:
    'Sight is shorter on the floors below; other floors are unchanged, and so is how far monsters see. With light from a {torch} you see {n} tiles even then.',
  floorsHead: 'Floors',
  normalHead: 'Normal',
  darkHead: 'Darkness',
  noScrolls:
    '{upgrade} can still be found, and {wipe} is not affected. {well} turns {upgrade} into {enchant}. Scrolls you already know at the start stay known.',
  rankings: 'Rankings and score',
  scoreRule:
    'Score = (gold picked up in the game + hero level × deepest floor reached × {k}), multiplied by {win} for a win. Money from selling counts as picked up, and spending does not lower it.',
  rankingKept:
    'The rankings keep {n} games, sorted by score. The most recent one is always kept, even with a low score.',
  identifiedWands:
    'Know {n} of the {total} kinds in one game; the last one is then known automatically. Kinds you know from the start count. {wand} is always known and is not one of the {total}.',
} as const;
