// 首领和角色两页新写的文字。数字都从取数结果填进占位符。

import type { Draft } from '../core/draft-format';

export const draft = {
  // 首领页的剧透提示。
  spoiler: {
    en: 'This page shows how each boss fights, its numbers and what it drops.',
    'zh-Hans': '这一页写明了每个首领的打法特点、数值和掉落。',
  },
  generalRules: {
    en: 'General rules',
    'zh-Hans': '通用规则',
  },
  resistNote: {
    en: 'Resisted: damage from that source is a random amount between nothing and the full value. Immune: no effect at all.',
    'zh-Hans': '抵抗：这类来源造成的伤害在零和原值之间随机取。免疫：完全无效。',
    rules: { files: ['logic/actors/Char.ts'], digest: '168acf9659e9' },
  },
  bossHitNote: {
    en: 'Hit chances on this page are for a warrior whose level equals the floor number, with nothing equipped.',
    'zh-Hans': '本页的命中率按等级等于层数、什么装备都没带的战士计算。',
  },
  wipeNote: {
    en: 'The Scroll of Wipe Out does not kill the five bosses or the two fists.',
    'zh-Hans': '灭绝卷轴杀不掉五个首领和两只拳头。',
    rules: { files: ['logic/items/scrolls/ScrollOfWipeOut.ts'], digest: 'b20af305f5a8' },
  },
  resists: {
    en: 'Resists',
    'zh-Hans': '抵抗',
  },
  immune: {
    en: 'Immune to',
    'zh-Hans': '免疫',
  },
  toxicGas: {
    en: 'toxic gas',
    'zh-Hans': '毒气',
  },
  sleep: {
    en: 'magical sleep',
    'zh-Hans': '催眠',
  },
  special: {
    en: 'Behaviour',
    'zh-Hans': '特点',
  },
  quest: {
    en: 'Quest',
    'zh-Hans': '任务',
  },
  reward: {
    en: 'Reward',
    'zh-Hans': '奖励',
  },
  oneOf: {
    en: 'One of',
    'zh-Hans': '下面之一',
  },
  army: {
    en: 'Skeletons',
    'zh-Hans': '随从数量',
  },
  fistsAlive: {
    en: 'Fists alive',
    'zh-Hans': '活着的拳头',
  },
  damageTaken: {
    en: 'Damage it takes',
    'zh-Hans': '它实际受到的伤害',
  },
  lifeDamage: {
    en: 'Depth where the pot broke',
    'zh-Hans': '打碎蜂蜜罐的层数',
  },
  onHit: {
    en: 'when its attack hits',
    'zh-Hans': '攻击命中时',
  },
  rockCondition: {
    en: 'each time it moves, if you stand next to it',
    'zh-Hans': '它每移动一步，而你在它身边时',
    rules: { files: ['logic/actors/mobs/DM300.ts'], digest: 'ec6b8410edfb' },
  },
  tomeCondition: {
    en: 'Not dropped if this class already has the mastery badge and you have not chosen a subclass yet: you then start the game with the book.',
    'zh-Hans': '这个职业已经拿到精通徽章、这一局还没选专精时不掉：这种情况开局就带着这本书。',
    rules: {
      files: ['logic/actors/mobs/Tengu.ts', 'logic/actors/hero/init-hero.ts'],
      digest: 'e0d86fe6d7aa',
    },
  },
  thornsCondition: {
    en: 'always +{level}',
    'zh-Hans': '固定是 +{level}',
    rules: { files: ['logic/items/rings/RingOfThorns.ts'], digest: '2afba8b5e4eb' },
  },
  ghostWeaponCondition: {
    en: 'if you choose the weapon',
    'zh-Hans': '选武器时',
  },
  ghostArmorCondition: {
    en: 'if you choose the armor',
    'zh-Hans': '选护甲时',
  },
  wandCondition: {
    en: 'one of the two wands offered; you take one',
    'zh-Hans': '给出的两根法杖之一，只能拿一根',
  },
  pickaxeCondition: {
    en: 'lent for the quest and taken back',
    'zh-Hans': '接任务时借给你，交任务时收回',
    rules: { files: ['logic/actors/mobs/npcs/Blacksmith.ts'], digest: '55f1a548e05a' },
  },
  gooArena: {
    en: 'Once it moves, the stairs up are flooded until it dies.',
    'zh-Hans': '它一移动，上楼的楼梯就被水淹没，它死后才恢复。',
    rules: {
      files: ['logic/actors/mobs/Goo.ts', 'logic/levels/SewerBossLevel.ts'],
      digest: '161544e4be90',
    },
  },
  gooWater: {
    en: 'Standing in water, it recovers {healing} health each turn.',
    'zh-Hans': '站在水里时每回合回复 {healing} 点生命。',
    rules: { files: ['logic/actors/mobs/Goo.ts'], digest: 'bb2b6a95d2d2' },
  },
  gooOoze: {
    en: 'Its hits have a {chance} chance to cover you in {effect}.',
    'zh-Hans': '打中时有 {chance} 的概率让你沾上{effect}。',
    rules: { files: ['logic/actors/mobs/Goo.ts'], digest: 'bb2b6a95d2d2' },
  },
  gooPump: {
    en: 'When it could attack, there is a {chance} chance it charges up for {turns} turns instead.',
    'zh-Hans': '能攻击时有 {chance} 的概率改为蓄力，花 {turns} 回合。',
    rules: { files: ['logic/actors/mobs/Goo.ts'], digest: 'bb2b6a95d2d2' },
  },
  gooBlow: {
    en: 'The charged attack deals {damage}. Next to you it hits with {adjacent} chance; from one tile further it leaps over, with {leap} chance.',
    'zh-Hans':
      '蓄力后的一击伤害 {damage}。挨着你时命中率 {adjacent}；隔一格时跳过来打，命中率 {leap}。',
    rules: { files: ['logic/actors/mobs/Goo.ts'], digest: 'bb2b6a95d2d2' },
  },
  gooCancel: {
    en: 'If you move out of its reach, the charge is lost.',
    'zh-Hans': '你走出它够得到的范围，蓄力就作废。',
    rules: { files: ['logic/actors/mobs/Goo.ts'], digest: 'bb2b6a95d2d2' },
  },
  tenguArena: {
    en: 'It appears when you enter its chamber; the door stays locked until it dies.',
    'zh-Hans': '走进它的房间后它才出现，房门锁住，它死后才打开。',
    rules: { files: ['logic/levels/PrisonBossLevel.ts'], digest: '22ce594d6c70' },
  },
  tenguRange: {
    en: 'It throws from any distance in a clear line.',
    'zh-Hans': '只要直线上没有阻挡，多远都能打到你。',
    rules: { files: ['logic/actors/mobs/Tengu.ts'], digest: '6ec75ea29a56' },
  },
  tenguJump: {
    en: 'When it can see its target but cannot attack it, it teleports instead of walking. From its attack number {n} on, if you are next to it, it teleports away instead of attacking, and starts counting again.',
    'zh-Hans':
      '看得见目标却打不到时，它不走过去，直接瞬移。从第 {n} 次出手起，只要你挨着它，它就改为瞬移走，然后重新计数。',
    rules: { files: ['logic/actors/mobs/Tengu.ts'], digest: '6ec75ea29a56' },
  },
  tenguTraps: {
    en: 'Each teleport can turn a few dormant traps into visible poison dart traps. The ring along the walls never changes.',
    'zh-Hans': '每次瞬移可能把几个失效的陷阱变成看得见的毒镖陷阱。靠墙一圈不会变。',
    rules: {
      files: ['logic/actors/mobs/Tengu.ts', 'logic/levels/PrisonBossLevel.ts'],
      digest: '7aa75930ee88',
    },
  },
  dmArena: {
    en: 'It appears when you leave the starting room, and the way back is closed until it dies.',
    'zh-Hans': '离开起始房间后它出现，回去的门被堵住，它死后才打开。',
    rules: { files: ['logic/levels/CavesBossLevel.ts'], digest: '6367b6c9e2ec' },
  },
  dmGas: {
    en: 'It releases toxic gas where it stands, and is immune to it.',
    'zh-Hans': '它在脚下不断放出毒气，自己不受影响。',
    rules: { files: ['logic/actors/mobs/DM300.ts'], digest: 'ec6b8410edfb' },
  },
  dmRocks: {
    en: 'Each step it shakes rocks down on one of the tiles around it. A given tile is hit with {chance} chance; whoever is there is paralyzed for {turns} turns.',
    'zh-Hans':
      '它每走一步，身边某一格会落石。指定的一格被砸中的概率是 {chance}，那里的角色麻痹 {turns} 回合。',
    rules: { files: ['logic/actors/mobs/DM300.ts'], digest: 'ec6b8410edfb' },
  },
  dmStay: {
    en: 'While it is next to you it does not walk.',
    'zh-Hans': '挨着你时它不走动。',
    rules: { files: ['logic/actors/mobs/AiState.ts'], digest: 'b858799a301e' },
  },
  dmRepair: {
    en: 'Stepping on a dormant trap, it repairs a random amount, less than the health it is missing.',
    'zh-Hans': '踩到失效的陷阱时它修复自己，回复量随机，不超过它缺少的生命。',
    rules: { files: ['logic/actors/mobs/DM300.ts'], digest: 'ec6b8410edfb' },
  },
  kingArena: {
    en: 'He appears when you leave the starting chamber; the door stays locked until he dies.',
    'zh-Hans': '离开起始的小房间后他出现，门锁住，他死后才打开。',
    rules: { files: ['logic/levels/CityBossLevel.ts'], digest: '2a5032a184c9' },
  },
  kingSummon: {
    en: 'While he has fewer skeletons than allowed, he walks to a pedestal and summons instead of attacking. He switches between the two pedestals.',
    'zh-Hans': '随从不够数时，他走到基座上召唤随从，不攻击你。两个基座轮流用。',
    rules: { files: ['logic/actors/mobs/King.ts'], digest: '63b3d7828ced' },
  },
  kingBlock: {
    en: 'He cannot summon while someone else stands on the pedestal he wants. But if he attacks an opponent standing on it, he switches to the other pedestal, and can summon there if it is free.',
    'zh-Hans':
      '他要去的基座上站着别人时，他不能召唤。不过他一旦攻击站在上面的对手，就改去另一个基座，那个基座空着时照样能召唤。',
    rules: { files: ['logic/actors/mobs/King.ts'], digest: '63b3d7828ced' },
  },
  kingArmy: {
    en: 'The lower his health, the more skeletons he keeps:',
    'zh-Hans': '他的生命越少，维持的随从越多：',
    rules: { files: ['logic/actors/mobs/King.ts'], digest: '63b3d7828ced' },
  },
  kingAfter: {
    en: 'His minions remain after he dies.',
    'zh-Hans': '他死后随从还在。',
    rules: { files: ['logic/actors/mobs/King.ts'], digest: '63b3d7828ced' },
  },
  undeadStun: {
    en: 'Its hits have a {chance} chance to paralyze you for {turns} turn.',
    'zh-Hans': '打中时有 {chance} 的概率让你麻痹 {turns} 回合。',
    rules: { files: ['logic/actors/mobs/King.ts'], digest: '63b3d7828ced' },
  },
  yogArena: {
    en: 'It appears with its two fists once you step off the stairs; the stairs up vanish until it dies.',
    'zh-Hans': '离开楼梯后它和两只拳头一起出现，上楼的楼梯消失，它死后才恢复。',
    rules: {
      files: ['logic/levels/HallsBossLevel.ts', 'logic/actors/mobs/Yog.ts'],
      digest: 'd4760c35fc05',
    },
  },
  yogStill: {
    en: 'It does not move or attack. When it is damaged, the fists come to it. Killing it kills the fists.',
    'zh-Hans': '它不移动也不攻击。它受伤时拳头会赶过来。它死了，拳头一起死。',
    rules: { files: ['logic/actors/mobs/Yog.ts'], digest: '0ea9a3f1bbbf' },
  },
  yogShare: {
    en: 'The fists protect it:',
    'zh-Hans': '拳头活着时它受到的伤害变少：',
    rules: { files: ['logic/actors/mobs/Yog.ts'], digest: '0ea9a3f1bbbf' },
  },
  yogReload: {
    en: 'A bug kept from the original: the fist count is not cleared when a game is loaded. Leave for the title mid-fight and load again without restarting the game, and Yog takes {reloaded} damage; after both fists die it still takes {after}, until the game is restarted.',
    'zh-Hans':
      '照原版保留的问题：读档时拳头数目没有清零。战斗中途回到标题再读档（不关掉游戏），尤格只受 {reloaded} 的伤害；两只拳头死后仍只受 {after}，直到重新打开游戏。',
    rules: { files: ['logic/actors/mobs/Yog.ts'], digest: '0ea9a3f1bbbf' },
  },
  yogAssassin: {
    en: 'The {assassin}’s extra damage on a sneak attack works on it (see {page}).',
    'zh-Hans': '{assassin}偷袭的追加伤害对它有效（见{page}）。',
    rules: {
      files: ['logic/actors/mobs/Yog.ts', 'logic/actors/mobs/Mob.ts'],
      digest: 'd8dd172f5248',
    },
  },
  yogLarva: {
    en: 'Every melee or thrown hit on it spawns a {larva} next to it, if there is room.',
    'zh-Hans': '每次被近战或投掷打中，只要身边有空位，就生出一只{larva}。',
    rules: { files: ['logic/actors/mobs/Yog.ts'], digest: '0ea9a3f1bbbf' },
  },
  fistWater: {
    en: 'Standing in water, it recovers {healing} health each turn, even beyond its maximum.',
    'zh-Hans': '站在水里时每回合回复 {healing} 点生命，可以超过生命上限。',
    rules: { files: ['logic/actors/mobs/Yog.ts'], digest: '0ea9a3f1bbbf' },
  },
  fistFire: {
    en: 'It keeps the tiles around it on fire.',
    'zh-Hans': '它让身边一圈一直着火。',
    rules: { files: ['logic/actors/mobs/Yog.ts'], digest: '0ea9a3f1bbbf' },
  },
  fistRanged: {
    en: 'It also attacks from a distance in a clear line, with {chance} chance to hit. That takes twice as long.',
    'zh-Hans': '直线上没有阻挡时它能远程攻击，命中率 {chance}，花的时间是贴身攻击的两倍。',
    rules: { files: ['logic/actors/mobs/Yog.ts'], digest: '0ea9a3f1bbbf' },
  },
  larvaBorn: {
    en: 'Born from {yog} when a melee or thrown attack hits it.',
    'zh-Hans': '{yog}被近战或投掷打中时生出来的。',
    rules: { files: ['logic/actors/mobs/Yog.ts'], digest: '0ea9a3f1bbbf' },
  },
  noArmorReduce: {
    en: 'Armor does not reduce the ranged hit.',
    'zh-Hans': '远程攻击不被护甲减伤。',
    rules: { files: ['logic/actors/mobs/Yog.ts'], digest: '0ea9a3f1bbbf' },
  },
  floorsOnce: {
    en: 'At most once per game, on one of these floors ({chance} each): ',
    'zh-Hans': '每局最多出现一次，在下面某一层（各 {chance}）：',
  },
  ghostKinds: {
    en: 'One of three requests, {chance} each. Only kills on the ghost’s floor count.',
    'zh-Hans': '三种请求随机出现一种，各 {chance}。只算在幽灵那一层杀的怪。',
    rules: { files: ['logic/actors/mobs/npcs/Ghost.ts'], digest: '43b0eabd9192' },
  },
  ghostRose: {
    en: '{item}: kill rats, gnolls or crabs until one drops it. The first kill has a {chance} chance, and at most {max} kills are needed.',
    'zh-Hans':
      '{item}：杀老鼠、豺狼人或螃蟹直到掉出来。第一只掉的概率是 {chance}，最多杀 {max} 只。',
    rules: { files: ['logic/actors/mobs/npcs/Ghost.ts'], digest: '43b0eabd9192' },
  },
  ghostRat: {
    en: '{item}: after you accept, your next such kill brings out a {rat} that carries it.',
    'zh-Hans': '{item}：接下以后，再杀一只那类怪就会出现{rat}，东西在它身上。',
    rules: {
      files: ['logic/actors/mobs/npcs/Ghost.ts', 'logic/actors/mobs/FetidRat.ts'],
      digest: '845f46863d86',
    },
  },
  ghostCurse: {
    en: 'Or the ghost asks to be freed: agree and it turns into a {curse}. Defeat it, then talk to the ghost.',
    'zh-Hans': '或者请你解开诅咒：答应以后幽灵变成{curse}。打败它，再和幽灵说话。',
    rules: {
      files: ['logic/actors/mobs/npcs/Ghost.ts', 'logic/actors/mobs/CursePersonification.ts'],
      digest: 'a76511b2e776',
    },
  },
  ghostReward: {
    en: 'Choose a weapon or a piece of armor. Both are fixed when the ghost appears, and come identified.',
    'zh-Hans': '从一件武器和一件护甲里选一样。两样在幽灵出现时就定好了，拿到时已鉴定。',
    rules: { files: ['logic/actors/mobs/npcs/Ghost.ts'], digest: '43b0eabd9192' },
  },
  ghostEnchant: {
    en: 'The weapon is enchanted with about {weapon} chance, the armor inscribed with {armor}.',
    'zh-Hans': '武器带附魔的概率约 {weapon}，护甲带刻印的概率 {armor}。',
    rules: {
      files: [
        'logic/actors/mobs/npcs/Ghost.ts',
        'logic/items/weapon/melee/MeleeWeapon.ts',
        'logic/items/weapon/Weapon.ts',
        'logic/items/armor/Armor.ts',
      ],
      digest: 'aee69ec80c19',
    },
  },
  ghostNoArmor: {
    en: 'With the “{challenge}” challenge, the armor offered is a degraded cloth armor.',
    'zh-Hans': '开了「{challenge}」挑战时，护甲只会是降级的布甲。',
    rules: { files: ['logic/actors/mobs/npcs/Ghost.ts'], digest: '43b0eabd9192' },
  },
  ghostLevels: {
    en: 'Upgrade level, the same odds for the weapon and the armor:',
    'zh-Hans': '强化等级，武器和护甲一样：',
    rules: {
      files: [
        'logic/actors/mobs/npcs/Ghost.ts',
        'logic/items/armor/Armor.ts',
        'logic/items/weapon/Weapon.ts',
      ],
      digest: '7aed7e8d426c',
    },
  },
  ghostOdds: {
    en: 'Which piece it is depends on how many {potion} the game has generated by then: the more there are, the more likely gear that needs more strength. Shares from {runs} generated games:',
    'zh-Hans':
      '具体是哪一件，看这一局到那时已经生成过几瓶{potion}：越多，越容易出需要力量高的装备。按 {runs} 局整局生成统计：',
    rules: {
      files: ['logic/actors/mobs/npcs/Ghost.ts', 'logic/items/Generator.ts'],
      digest: 'b32a6c44727f',
    },
  },
  wmKinds: {
    en: 'One of three requests. Each is first drawn with {chance}:',
    'zh-Hans': '三种请求之一。先按各 {chance} 抽取：',
    rules: { files: ['logic/actors/mobs/npcs/Wandmaker.ts'], digest: '3ad13178369a' },
  },
  wmBerry: {
    en: '{item}: the plant grows somewhere on that floor.',
    'zh-Hans': '{item}：长着这种植物的地方在本层某处。',
    rules: { files: ['logic/actors/mobs/npcs/Wandmaker.ts'], digest: '3ad13178369a' },
  },
  wmDust: {
    en: '{item}: in a pile of bones on that floor.',
    'zh-Hans': '{item}：在本层的一堆遗骸里。',
    rules: { files: ['logic/actors/mobs/npcs/Wandmaker.ts'], digest: '3ad13178369a' },
  },
  wmFish: {
    en: '{item}: hidden in the water. If the floor has more than {limit} water tiles, this request is replaced by one of the other two.',
    'zh-Hans': '{item}：藏在水里。这一层的水超过 {limit} 格时，抽到它会换成另外两种里的一种。',
    rules: { files: ['logic/actors/mobs/npcs/Wandmaker.ts'], digest: '3ad13178369a' },
  },
  wmShares: {
    en: 'Across whole runs the requests came out as:',
    'zh-Hans': '整局生成出来，各任务的比例是：',
    rules: { files: ['logic/actors/mobs/npcs/Wandmaker.ts'], digest: '3ad13178369a' },
  },
  wmReward: {
    en: 'Bring it back and choose one of two wands: an offensive one or a utility one. You do not see which until you choose. The wand is identified.',
    'zh-Hans': '交回任务物品后二选一：战斗法杖或辅助法杖。选之前看不到是哪一根。拿到时已鉴定。',
    rules: { files: ['logic/actors/mobs/npcs/Wandmaker.ts'], digest: '3ad13178369a' },
  },
  wandLevels: {
    en: 'Upgrade level of the wand:',
    'zh-Hans': '法杖的强化等级：',
    rules: {
      files: ['logic/actors/mobs/npcs/Wandmaker.ts', 'logic/items/wands/Wand.ts'],
      digest: '8d0b8d320f4f',
    },
  },
  wmBattle: {
    en: 'Offensive wand, one of',
    'zh-Hans': '战斗法杖，下面之一',
  },
  wmOther: {
    en: 'Utility wand, one of',
    'zh-Hans': '辅助法杖，下面之一',
  },
  bsKinds: {
    en: 'One of two jobs, {chance} each. He lends you a {pickaxe} and takes it back afterwards.',
    'zh-Hans': '两种任务之一，各 {chance}。他借给你{pickaxe}，交任务时收回。',
    rules: { files: ['logic/actors/mobs/npcs/Blacksmith.ts'], digest: '55f1a548e05a' },
  },
  bsGold: {
    en: 'Bring {n} {item}, mined with the pickaxe from the veins on the cave floors. He takes all you carry.',
    'zh-Hans': '带回 {n} 块{item}，用镐在矿洞各层的矿脉上挖。身上的会全部收走。',
    rules: {
      files: ['logic/actors/mobs/npcs/Blacksmith.ts', 'logic/items/quest/Pickaxe.ts'],
      digest: 'dbfe5c89ef09',
    },
  },
  bsMine: {
    en: 'Mining one vein takes {turns} turns (picking up included) and adds {hunger} to hunger unless you are already starving (see {page}).',
    'zh-Hans':
      '挖一处矿脉花 {turns} 回合（含捡起），饥饿值加 {hunger}，已经在挨饿时不加（见{page}）。',
    rules: { files: ['logic/items/quest/Pickaxe.ts'], digest: 'c9ca9544b71f' },
  },
  bsBlood: {
    en: 'Or stain the pickaxe: equip it and deal the killing blow to a {bat}.',
    'zh-Hans': '或者让镐沾血：装备着镐，给{bat}最后一击。',
    rules: {
      files: ['logic/actors/mobs/npcs/Blacksmith.ts', 'logic/items/quest/Pickaxe.ts'],
      digest: 'dbfe5c89ef09',
    },
  },
  bsReward: {
    en: 'After the job, once: reforge two items of the same kind, taking {turns} turns. The one with the higher upgrade level (the first, if equal) gains one level and the other is destroyed. Both must be identified, not cursed, not degraded and upgradable.',
    'zh-Hans':
      '交完任务以后可以重铸一次，花 {turns} 回合：放两件同种物品，强化等级高的那件（相同时是第一件）升一级，另一件消失。两件都要已鉴定、没被诅咒、没有降级、能强化。',
    rules: { files: ['logic/actors/mobs/npcs/Blacksmith.ts'], digest: '55f1a548e05a' },
  },
  impKinds: {
    en: 'One of two jobs, {chance} each. Tokens only drop after you accept.',
    'zh-Hans': '两种任务之一，各 {chance}。接下任务以后才会掉徽记。',
    rules: { files: ['logic/actors/mobs/npcs/Imp.ts'], digest: '52b50997af5c' },
  },
  impGolems: {
    en: 'Against golems: bring {n} {item}. Each golem drops one.',
    'zh-Hans': '杀魔像：带回 {n} 个{item}。每个魔像掉一个。',
    rules: { files: ['logic/actors/mobs/npcs/Imp.ts'], digest: '52b50997af5c' },
  },
  impMonks: {
    en: 'Against monks: bring {n} {item}. Each monk drops one.',
    'zh-Hans': '杀武僧：带回 {n} 个{item}。每个武僧掉一个。',
    rules: { files: ['logic/actors/mobs/npcs/Imp.ts'], digest: '52b50997af5c' },
  },
  impTake: {
    en: 'He takes only {n} token. The rest stay in your bag and sell for {price} each.',
    'zh-Hans': '他只收走 {n} 个徽记，其余留在背包里，每个能卖 {price} 金币。',
    rules: { files: ['logic/actors/mobs/npcs/Imp.ts'], digest: '52b50997af5c' },
  },
  impReward: {
    en: 'A cursed ring, identified. One of these, {chance} each:',
    'zh-Hans': '一枚被诅咒的戒指，已鉴定。下面各种之一，各 {chance}：',
    rules: { files: ['logic/actors/mobs/npcs/Imp.ts'], digest: '52b50997af5c' },
  },
  ringLevels: {
    en: 'Upgrade level of the ring:',
    'zh-Hans': '戒指的强化等级：',
    rules: {
      files: ['logic/actors/mobs/npcs/Imp.ts', 'logic/items/rings/Ring.ts'],
      digest: '71585a3dee73',
    },
  },
  impShop: {
    en: 'Its goods are listed on the {shop}.',
    'zh-Hans': '那家店卖什么见{shop}。',
    rules: {
      files: [
        'logic/actors/mobs/npcs/Imp.ts',
        'logic/levels/LastShopLevel.ts',
        'logic/levels/painters/ShopPainter.ts',
      ],
      digest: 'dac04976efaf',
    },
  },
  shopLink: {
    en: 'floor page',
    'zh-Hans': '那一层的楼层页',
  },
  shopFloors: {
    en: 'What is on sale and what it costs is listed on each floor’s page. Shops are on floors: ',
    'zh-Hans': '各层卖什么、卖多少钱，见那一层的楼层页。有商店的层：',
    rules: {
      files: [
        'logic/actors/mobs/npcs/Shopkeeper.ts',
        'logic/levels/painters/ShopPainter.ts',
        'logic/items/trade.ts',
        'logic/Dungeon.ts',
        'logic/levels/LastShopLevel.ts',
      ],
      digest: '12b304d6d94b',
    },
  },
  shopBuy: {
    en: 'Some prices depend on whether you already know that potion or scroll. Wearing the {ring} halves shop prices.',
    'zh-Hans': '有些价钱取决于你是否已经认得那种药剂或卷轴。戴着{ring}时买价减半。',
    rules: {
      files: [
        'logic/actors/mobs/npcs/Shopkeeper.ts',
        'logic/levels/painters/ShopPainter.ts',
        'logic/items/trade.ts',
      ],
      digest: '348ed746f261',
    },
  },
  shopChallenge: {
    en: 'With some challenges on, these goods are turned into a pile of gold on the shelf. Its price is {price}, so you can simply take it:',
    'zh-Hans': '开着某些挑战时，下面这些货在架上变成一堆金币。它的价格是 {price}，可以直接拿走：',
    rules: {
      files: [
        'logic/levels/Level.ts',
        'logic/levels/painters/ShopPainter.ts',
        'logic/actors/hero/HeroActions.ts',
      ],
      digest: '5a72d884cec9',
    },
  },
  shopSell: {
    en: 'You can sell to any shopkeeper. The price paid does not change with depth. Things with no value cannot be sold.',
    'zh-Hans': '卖东西找哪个店主都行，卖价不随层数变。没有价钱的东西卖不掉。',
    rules: {
      files: [
        'logic/actors/mobs/npcs/Shopkeeper.ts',
        'logic/levels/painters/ShopPainter.ts',
        'logic/items/trade.ts',
      ],
      digest: '348ed746f261',
    },
  },
  shopFlee: {
    en: 'Attacking him or putting any effect on him makes him leave, and everything for sale vanishes.',
    'zh-Hans': '攻击店主或对他施加任何效果，他会离开，货物全部消失。',
    rules: {
      files: ['logic/actors/mobs/npcs/Shopkeeper.ts', 'logic/actors/mobs/npcs/ImpShopkeeper.ts'],
      digest: '4702f54a94b4',
    },
  },
  shopWipe: {
    en: 'A {scroll} removes him and leaves the goods free to take.',
    'zh-Hans': '{scroll}让他消失，货物可以直接捡走。',
    rules: { files: ['logic/items/scrolls/ScrollOfWipeOut.ts'], digest: 'b20af305f5a8' },
  },
  ratWhere: {
    en: 'Sleeps in a hidden room on floor {floor}, next to the room with the exit. It is there in {chance} of {runs} generated runs.',
    'zh-Hans':
      '睡在第 {floor} 层出口房间旁边的暗室里。不是每局都有：连着生成的 {runs} 局里有 {chance} 出现。',
    rules: {
      files: ['logic/levels/SewerBossLevel.ts', 'logic/levels/painters/RatKingPainter.ts'],
      digest: '5ba35d42e931',
    },
  },
  ratTalk: {
    en: 'Talking wakes him. He cannot be hurt.',
    'zh-Hans': '和他说话会把他吵醒。他不会受伤。',
    rules: { files: ['logic/actors/mobs/npcs/RatKing.ts'], digest: 'e7a1ec5f12cb' },
  },
  ratChests: {
    en: 'The room holds chests: each has gold ({min} to {max}) with {gold}, a weapon with {weapon}, armor with {armor}. One of the chests is a {mimic}.',
    'zh-Hans':
      '房里有一圈箱子：每个箱子装 {min} 到 {max} 金币的概率 {gold}，武器 {weapon}，护甲 {armor}。其中一个箱子是{mimic}。',
    rules: { files: ['logic/levels/painters/RatKingPainter.ts'], digest: '8612bc8af054' },
  },
  beeFrom: {
    en: 'Comes out of a broken {pot}.',
    'zh-Hans': '打碎{pot}放出来的。',
    rules: { files: ['logic/items/Honeypot.ts'], digest: '423972422ffa' },
  },
  beeAct: {
    en: 'It attacks monsters that it can see itself (it sees {view} tiles, whatever you see), and those it hits turn on it. It loses {n} health every time it acts.',
    'zh-Hans':
      '它攻击自己看得见的怪物（视野只有 {view} 格，和你看得见什么无关），被它打中的怪物会转而打它。它每行动一次失去 {n} 点生命。',
    rules: { files: ['logic/actors/mobs/npcs/Bee.ts'], digest: '51569eb1c9e5' },
  },
  swap: {
    en: 'Walking into it swaps your places.',
    'zh-Hans': '向它走过去会和它换位置。',
    rules: {
      files: ['logic/actors/mobs/npcs/Bee.ts', 'logic/actors/mobs/npcs/MirrorImage.ts'],
      digest: 'a47925e5b93f',
    },
  },
  beeStats: {
    en: 'Its strength is set by the floor where the pot was broken: each floor deeper adds {step} health, and damage grows with health.',
    'zh-Hans': '强弱由打碎蜂蜜罐时的层数决定：每深一层生命多 {step}，伤害随生命上限增加。',
    rules: {
      files: ['logic/actors/mobs/npcs/Bee.ts', 'logic/items/Honeypot.ts'],
      digest: 'f197a6d8ee01',
    },
  },
  mirrorFrom: {
    en: 'Made by the {scroll} (up to {n}, if there is room) or the {glyph}.',
    'zh-Hans': '由{scroll}（有空位时最多 {n} 个）或{glyph}造出。',
    rules: {
      files: [
        'logic/actors/mobs/npcs/MirrorImage.ts',
        'logic/items/scrolls/ScrollOfMirrorImage.ts',
        'logic/items/armor/glyphs/Multiplicity.ts',
      ],
      digest: 'c713da921c49',
    },
  },
  mirrorCopy: {
    en: 'Its accuracy and damage are copied from you when it appears; every attack does that same damage.',
    'zh-Hans': '命中和伤害在出现时照你当时的数值定下，每次攻击伤害都一样。',
    rules: { files: ['logic/actors/mobs/npcs/MirrorImage.ts'], digest: '4b631dcfb00d' },
  },
  mirrorFrail: {
    en: 'It has {health} health, every attack on it hits, and it disappears after landing one hit.',
    'zh-Hans': '只有 {health} 点生命，打它一定命中；它打中一次就消失。',
    rules: { files: ['logic/actors/mobs/npcs/MirrorImage.ts'], digest: '4b631dcfb00d' },
  },
  bsRoom: {
    en: 'He needs a large enough ordinary room; on a floor without one he can still turn up on a later floor of this list.',
    'zh-Hans':
      '铁匠铺要占一间够大的普通房间。那一层没有时，后面的层还可能出现；到最后一层仍没有，这一局就没有铁匠。',
    rules: { files: ['logic/actors/mobs/npcs/Blacksmith.ts'], digest: '55f1a548e05a' },
  },
  beeImmune: {
    en: 'Immune to {poison}.',
    'zh-Hans': '对{poison}免疫。',
    rules: { files: ['logic/actors/mobs/npcs/Bee.ts'], digest: '51569eb1c9e5' },
  },
  mirrorImmune: {
    en: 'Immune to toxic gas and {burning}.',
    'zh-Hans': '对毒气和{burning}免疫。',
    rules: { files: ['logic/actors/mobs/npcs/MirrorImage.ts'], digest: '4b631dcfb00d' },
  },
  charactersWipe: {
    en: 'A {scroll} removes every one of these characters that is on your floor.',
    'zh-Hans': '{scroll}会让本层的这些角色全部消失。',
    rules: { files: ['logic/items/scrolls/ScrollOfWipeOut.ts'], digest: 'b20af305f5a8' },
  },
} satisfies Draft;
