// 对应 [Bee.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/Bee.java#Bee,description)。
// 对应 [Blacksmith.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/Blacksmith.java#Blacksmith,TXT_GOLD_1,TXT_BLOOD_1,TXT2,TXT3,TXT4,TXT_COMPLETED,TXT_GET_LOST,TXT_LOOKS_BETTER,verify,description)。
// 对应 [Ghost.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/Ghost.java#Ghost,defenseVerb,description,TXT_ROSE1,TXT_ROSE2,TXT_ROSE3,TXT_RAT1,TXT_RAT2,TXT_RAT3,TXT_CURSE1,TXT_CURSE2,TXT_YES,TXT_NO)。
// 对应 [Imp.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/Imp.java#Imp,defenseVerb,description,TXT_GOLEMS1,TXT_MONKS1,TXT_GOLEMS2,TXT_MONKS2,TXT_CYA,TXT_HEY)。
// 对应 [ImpShopkeeper.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/ImpShopkeeper.java#TXT_GREETINGS,ImpShopkeeper,description)。
// 对应 [MirrorImage.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/MirrorImage.java#MirrorImage,description)。
// 对应 [RatKing.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/RatKing.java#RatKing,interact,description)。
// 对应 [Shopkeeper.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/Shopkeeper.java#Shopkeeper,description)。
// 对应 [Wandmaker.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/Wandmaker.java#Wandmaker,defenseVerb,description,QuestHandler)。
// 对应 [WndImp.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndImp.java#TXT_MESSAGE,TXT_REWARD)。
// 对应 [WndSadGhost.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndSadGhost.java#TXT_WEAPON,TXT_ARMOR,onSelect)。
// 对应 [WndWandmaker.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndWandmaker.java#TXT_MESSAGE,TXT_BATTLE,TXT_NON_BATTLE,TXT_FARAWELL)。

export const en = {
  Bee: {
    name: 'golden bee',
    desc: "Despite their small size, golden bees tend to protect their master fiercely. They don't live long though.",
  },
  Blacksmith: {
    name: 'troll blacksmith',
    gold1:
      "Hey human! Wanna be useful, eh? Take dis pickaxe and mine me some _dark gold ore_, _15 pieces_ should be enough. What do you mean, how am I gonna pay? You greedy...\nOk, ok, I don't have money to pay, but I can do some smithin' for you. Consider yourself lucky, I'm the only blacksmith around.",
    blood1:
      "Hey human! Wanna be useful, eh? Take dis pickaxe and _kill a bat_ wit' it, I need its blood on the head. What do you mean, how am I gonna pay? You greedy...\nOk, ok, I don't have money to pay, but I can do some smithin' for you. Consider yourself lucky, I'm the only blacksmith around.",
    noPickaxe: "Are you kiddin' me? Where is my pickaxe?!",
    gold2: 'Dark gold ore. 15 pieces. Seriously, is it dat hard?',
    blood2: 'I said I need bat blood on the pickaxe. Chop chop!',
    completed: 'Oh, you have returned... Better late dan never.',
    getLost: "I'm busy. Get lost!",
    looksBetter: 'your {item} certainly looks better now',
    differentItems: 'Select 2 different items, not the same item twice!',
    sameType: 'Select 2 items of the same type!',
    identify: "I need to know what I'm working with, identify them first!",
    cursed: "I don't work with cursed items!",
    junk: "It's a junk, the quality is too poor!",
    cannotReforge: "I can't reforge these items!",
    desc: 'This troll blacksmith looks like all trolls look: he is tall and lean, and his skin resembles stone in both color and texture. The troll blacksmith is tinkering with unproportionally small tools.',
  },
  Ghost: {
    name: 'sad ghost',
    defenseVerb: 'evaded',
    desc: 'The ghost is barely visible. It looks like a shapeless spot of faint light with a sorrowful face.',
    rose1:
      "Hello adventurer... Once I was like you - strong and confident... And now I'm dead... But I can't leave this place... Not until I have my _dried rose_... It's very important to me... Some monster stole it from my body...",
    rose2: 'Please... Help me... _Find the rose_...',
    rose3:
      'Yes! Yes!!! This is it! Please give it to me! And you can take one of these items, maybe they will be useful to you in your journey...',
    rat1: "Hello adventurer... Once I was like you - strong and confident... And now I'm dead... But I can't leave this place... Not until I have my revenge... Slay the _fetid rat_, that has taken my life...",
    rat2: 'Please... Help me... _Slay the abomination_...',
    rat3: 'Yes! The ugly creature is slain and I can finally rest... Please take one of these items, maybe they will be useful to you in your journey...',
    curse1:
      "Hello adventurer... Once I was like you - strong and confident... And now I'm dead... But I can't leave this place, as I am bound by a horrid curse... Please... Help me... _Destroy the curse_...",
    curse2:
      'Thank you, {hero}! The curse is broken and I can finally rest... Please take one of these items, maybe they will be useful to you in your journey...',
    yes: 'Yes, I will do it for you',
    no: "No, I can't help you",
    weapon: "Ghost's weapon",
    armor: "Ghost's armor",
    farewell: 'Farewell, adventurer!',
  },
  Imp: {
    name: 'ambitious imp',
    defenseVerb: 'evaded',
    desc: 'Imps are lesser demons. They are notable for neither their strength nor their magic talent, but they are quite smart and sociable. Many imps prefer to live among non-demons.',
    golems1:
      "Are you an adventurer? I love adventurers! You can always rely on them if something needs to be killed. Am I right? For a bounty, of course ;)\nIn my case this is _golems_ who need to be killed. You see, I'm going to start a little business here, but these stupid golems are bad for business! It's very hard to negotiate with wandering lumps of granite, damn them! So please, kill... let's say _6 of them_ and a reward is yours.",
    monks1:
      "Are you an adventurer? I love adventurers! You can always rely on them if something needs to be killed. Am I right? For a bounty, of course ;)\nIn my case this is _monks_ who need to be killed. You see, I'm going to start a little business here, but these lunatics don't buy anything themselves and will scare away other customers. So please, kill... let's say _8 of them_ and a reward is yours.",
    golems2: 'How is your golem safari going?',
    monks2:
      "Oh, you are still alive! I knew that your kung-fu is stronger ;) Just don't forget to grab these monks' tokens.",
    cya: 'See you, {hero}!',
    hey: 'Psst, {hero}!',
    message:
      "Oh yes! You are my hero!\nRegarding your reward, I don't have cash with me right now, but I have something better for you. This is my family heirloom ring: my granddad took it off a dead paladin's finger.",
    reward: 'Take the ring',
  },
  ImpShopkeeper: {
    greetings: 'Hello, friend!',
    name: 'ambitious imp',
    desc: 'Imps are lesser demons. They are notable for neither their strength nor their magic talent. But they are quite smart and sociable, and many of imps prefer to live and do business among non-demons.',
  },
  MirrorImage: {
    name: 'mirror image',
    desc: "This illusion bears a close resemblance to you, but it's paler and twitches a little.",
  },
  RatKing: {
    name: 'rat king',
    notSleeping: "I'm not sleeping!",
    nonsense: "What is it? I have no time for this nonsense. My kingdom won't rule itself!",
    desc: "This rat is a little bigger than a regular marsupial rat and it's wearing a tiny crown on its head.",
  },
  Shopkeeper: {
    name: 'shopkeeper',
    desc: 'This stout guy looks more appropriate for a trade district in some large city than for a dungeon. His prices explain why he prefers to do business here.',
  },
  Wandmaker: {
    name: 'old wandmaker',
    defenseVerb: 'absorbed',
    desc: 'This old but hale gentleman wears a slightly confused expression. He is protected by a magic shield.',
    message:
      "Oh, I see you have succeeded! I do hope it hasn't troubled you too much. As I promised, you can choose one of my high quality wands.",
    battle: 'Battle wand',
    nonBattle: 'Non-battle wand',
    farewell: 'Good luck in your quest, {hero}!',
    berry1:
      "Oh, what a pleasant surprise to meet a decent person in such place! I came here for a rare ingredient - a _Rotberry seed_. Being a magic user, I'm quite able to defend myself against local monsters, but I'm getting lost in no time, it's very embarrassing. Probably you could help me? I would be happy to pay for your service with one of my best wands.",
    berry2: "Any luck with a _Rotberry seed_, {hero}? No? Don't worry, I'm not in a hurry.",
    dust1:
      "Oh, what a pleasant surprise to meet a decent person in such place! I came here for a rare ingredient - _corpse dust_. It can be gathered from skeletal remains and there is an ample number of them in the dungeon. Being a magic user, I'm quite able to defend myself against local monsters, but I'm getting lost in no time, it's very embarrassing. Probably you could help me? I would be happy to pay for your service with one of my best wands.",
    dust2: 'Any luck with _corpse dust_, {hero}? Bone piles are the most obvious places to look.',
    fish1:
      "Oh, what a pleasant surprise to meet a decent person in such place! I came here for a rare ingredient: a _phantom fish_. You can catch it with your bare hands, but it's very hard to notice in the water. Being a magic user, I'm quite able to defend myself against local monsters, but I'm getting lost in no time, it's very embarrassing. Probably you could help me? I would be happy to pay for your service with one of my best wands.",
    fish2:
      'Any luck with a _phantom fish_, {hero}? You may want to try searching for it in one of the local pools.',
  },
} as const;
