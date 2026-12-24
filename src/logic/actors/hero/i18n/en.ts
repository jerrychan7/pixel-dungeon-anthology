// 对应 [Belongings.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Belongings.java#Belongings)。
// 对应 [Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#Hero,TXT_LEVEL_UP,add,TXT_LEAVE,TXT_SOMETHING_ELSE,TXT_LOCKED_CHEST,TXT_LOCKED_DOOR,TXT_NOTICED_SMTH,TXT_SEARCH,TXT_NEW_LEVEL,TXT_YOU_NOW_HAVE)。
// 对应 [HeroClass.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/HeroClass.java#WARRIOR,WAR_PERKS,MAGE,MAG_PERKS,ROGUE,ROG_PERKS,HUNTRESS,HUN_PERKS)。
// 对应 [HeroSubClass.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/HeroSubClass.java#GLADIATOR,BERSERKER,WARLOCK,BATTLEMAGE,ASSASSIN,FREERUNNER,SNIPER,WARDEN)。
// 对应 [WndResurrect.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndResurrect.java#TXT_MESSAGE,TXT_YES,TXT_NO)。
// 1.9.2a 的改动见 [HeroSubClass.java](/pd.ignore/pixel-dungeon-gdx/core/src/com/watabou/pixeldungeon/actors/hero/HeroSubClass.java#BERSERKER)。

export const en = {
  Hero: {
    name: 'you',
    levelUp: 'level up!',
    catchFire: 'You catch fire!',
    paralysed: 'You are paralysed!',
    poisoned: 'You are poisoned!',
    ooze: 'Caustic ooze eats your flesh. Wash away it!',
    cantMove: "You can't move!",
    weakened: 'You feel weakened!',
    blinded: 'You are blinded!',
    furious: 'You become furious!',
    furiousStatus: 'furious',
    charmed: 'You are charmed!',
    crippled: 'You are crippled!',
    bleeding: 'You are bleeding!',
    spinning: 'Everything is spinning around you!',
    leave: 'One does not simply leave Pixel Dungeon.',
    somethingElse: 'There is something else here',
    lockedChest: "This chest is locked and you don't have matching key",
    lockedDoor: "You don't have a matching key",
    noticed: 'You noticed something',
    search: 'search',
    newLevel:
      "Welcome to level {level}! Now you are healthier and more focused. It's easier for you to hit enemies and dodge their attacks.",
    youNowHave: 'You now have {item}',
  },
  WndResurrect: {
    message: 'You died, but you were given another chance to win this dungeon. Will you take it?',
    yes: 'Yes, I will fight!',
    no: 'No, I give up',
  },
  HeroClass: {
    warrior: 'warrior',
    warriorPerk1: 'Warriors start with 11 points of Strength.',
    warriorPerk2:
      'Warriors start with a unique short sword. This sword can be later "reforged" to upgrade another melee weapon.',
    warriorPerk3: 'Warriors are less proficient with missile weapons.',
    warriorPerk4: 'Any piece of food restores some health when eaten.',
    warriorPerk5: 'Potions of Strength are identified from the beginning.',
    mage: 'mage',
    magePerk1:
      'Mages start with a unique Wand of Magic Missile. This wand can be later "disenchanted" to upgrade another wand.',
    magePerk2: 'Mages recharge their wands faster.',
    magePerk3: 'When eaten, any piece of food restores 1 charge for all wands in the inventory.',
    magePerk4: 'Mages can use wands as a melee weapon.',
    magePerk5: 'Scrolls of Identify are identified from the beginning.',
    rogue: 'rogue',
    roguePerk1: 'Rogues start with a Ring of Shadows+1.',
    roguePerk2: 'Rogues identify a type of a ring on equipping it.',
    roguePerk3: 'Rogues are proficient with light armor, dodging better while wearing one.',
    roguePerk4: 'Rogues are proficient in detecting hidden doors and traps.',
    roguePerk5: 'Rogues can go without food longer.',
    roguePerk6: 'Scrolls of Magic Mapping are identified from the beginning.',
    huntress: 'huntress',
    huntressPerk1: 'Huntresses start with 15 points of Health.',
    huntressPerk2: 'Huntresses start with a unique upgradeable boomerang.',
    huntressPerk3:
      'Huntresses are proficient with missile weapons and get a damage bonus for excessive strength when using them.',
    huntressPerk4: 'Huntresses gain more health from dewdrops.',
    huntressPerk5:
      'Huntresses sense neighbouring monsters even if they are hidden behind obstacles.',
  },
  HeroSubClass: {
    gladiator: 'gladiator',
    gladiatorDesc:
      'A successful attack with a melee weapon allows the _Gladiator_ to start a combo, in which every next successful hit inflicts more damage.',
    berserker: 'berserker',
    berserkerDesc:
      'The more enemies surround the _Berserker_, the faster he performs his attacks. When severely wounded, the _Berserker_ enters a state of wild fury significantly increasing his damage output.',
    warlock: 'warlock',
    warlockDesc:
      'After killing an enemy the _Warlock_ consumes its soul. It heals his wounds and satisfies his hunger.',
    battlemage: 'battlemage',
    battlemageDesc:
      'When fighting with a wand in his hands, the _Battlemage_ inflicts additional damage depending on the current number of charges. Every successful hit restores 1 charge to this wand.',
    assassin: 'assassin',
    assassinDesc:
      'When performing a surprise attack, the _Assassin_ inflicts additional damage to his target.',
    freerunner: 'freerunner',
    freerunnerDesc:
      'The _Freerunner_ can move almost twice faster, than most of the monsters. When he is running, the Freerunner is much harder to hit. For that he must be unencumbered and not starving.',
    sniper: 'sniper',
    sniperDesc:
      "_Snipers_ are able to detect weak points in an enemy's armor, effectively ignoring it when using a missile weapon.",
    warden: 'warden',
    wardenDesc:
      'Having a strong connection with forces of nature gives _Wardens_ an ability to gather dewdrops and seeds from plants. Also trampling a high grass grants them a temporary armor buff.',
  },
  Backpack: {
    name: 'backpack',
  },
} as const;
