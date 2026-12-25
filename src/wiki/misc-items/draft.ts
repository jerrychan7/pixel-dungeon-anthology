// 本分类新写的句子。占位符的值在 ItemEntry.tsx 和 render.tsx 里从取数结果填。键是「条目名.序号」时写在那个条目里。

import type { Draft } from '../core/draft-format';

export const draft = {
  hunger: {
    en: 'Hunger is checked at the start of a run and then every {interval} turns ({rogue}: {rogueInterval}), each check adding {step}. You are hungry at {hungry} and starving at {starving}. While starving, each check has a {chance} chance to take {damage} health.',
    'zh-Hans':
      '饥饿开局结算一次，之后每 {interval} 回合结算一次（{rogue}每 {rogueInterval} 回合），每次增加 {step}。到 {hungry} 感到饿，到 {starving} 挨饿。挨饿后每次结算有 {chance} 的概率掉 {damage} 点生命。',
    rules: { files: ['logic/actors/buffs/Hunger.ts'], digest: '14137d7507d1' },
  },
  eating: {
    en: 'Eating any food takes {eat} turns.',
    'zh-Hans': '吃任何一种食物都花 {eat} 回合。',
    rules: { files: ['logic/items/food/Food.ts'], digest: 'c38a48e928b8' },
  },
  seeds: {
    en: 'Seeds and their plants',
    'zh-Hans': '种子和植物',
  },
  'seeds.use': {
    en: 'Throw a seed, or plant it at your feet, which takes {turns} turn, to grow its plant. The new plant does not go off right away, even under a creature or under you: something has to step or land on that tile afterwards. It works once, when a creature walking on the ground or an item touches it, and then withers. Levitating and flying creatures pass over it.',
    'zh-Hans':
      '把种子扔出去，或花 {turns} 回合种在脚下，就长出植物。刚长出的植物不会立刻起作用，即使脚下正站着生物：要在这之后有生物踩上或物品落上才行，种在自己脚下的要走开再踩回来。植物在地面行走的生物或物品碰到它时起作用一次，然后枯萎。飘浮和飞行的生物从上面经过不会触发。',
    rules: {
      files: [
        'logic/plants/Plant.ts',
        'logic/levels/Level.ts',
        'logic/actors/hero/Hero.ts',
        'logic/actors/mobs/Mob.ts',
      ],
      digest: 'aab1f4614cfa',
    },
  },
  'seeds.alchemy': {
    en: 'Put at least three seeds into an {pot} to get a potion. The chance of a random potion is one in the number of seeds ({random} with three); otherwise the kind is picked in proportion to how many seeds of each you put in.',
    'zh-Hans':
      '往{pot}里放进至少三颗种子可以炼出药剂。得到随机药剂的概率是种子总数分之一（三颗时 {random}）；否则按各种种子的数量比例决定是哪一种。',
    rules: { files: ['logic/items/Heap.ts'], digest: '70845c6e347b' },
  },
  'seeds.grass': {
    en: 'Trampling {grass} drops a random seed {chance} of the time without a {ring}. An upgraded ring raises this; with a degraded ring neither seeds nor dew drop. Nothing drops in the “{noHerbalism}” challenge.',
    'zh-Hans':
      '没戴{ring}时，踩倒{grass}有 {chance} 的概率掉出一颗随机种子。强化过的戒指提高这个概率，降级了的戒指让种子和露珠都不掉。在“{noHerbalism}”挑战里什么都不掉。',
    rules: { files: ['logic/levels/features/HighGrass.ts'], digest: '7cdf0a9c7534' },
  },
  'seeds.warden': {
    en: 'For a {warden}, stepping on a plant gives {barkskin} worth a third of max health (rounded down), and a withering plant may leave a seed ({seed}) or a dewdrop ({dew}). Trampling {grass} also gives {barkskin} of the same strength.',
    'zh-Hans':
      '{warden}踩到植物会得到{barkskin}，强度是生命上限的三分之一（向下取整）；植物枯萎时还可能留下种子（{seed}）或露珠（{dew}）。踩倒{grass}也得到同样强度的{barkskin}。',
    rules: {
      files: ['logic/plants/Plant.ts', 'logic/levels/features/HighGrass.ts'],
      digest: '9b3247fc8517',
    },
  },
  restores: {
    en: 'Hunger removed',
    'zh-Hans': '减少饥饿',
    rules: {
      files: ['logic/items/food/Food.ts', 'logic/actors/buffs/Hunger.ts'],
      digest: 'cd2980b0e829',
    },
  },
  points: {
    en: '{points}',
    'zh-Hans': '{points} 点',
  },
  warriorMage: {
    en: 'Eating any food listed here also heals a {warrior} {heal} health and gives a {mage}’s wands one charge.',
    'zh-Hans':
      '吃下面任何一种食物时，{warrior}还会回复 {heal} 点生命，{mage}的法杖各回复一次充能。',
    rules: {
      files: ['logic/items/food/Food.ts', 'logic/actors/hero/Belongings.ts'],
      digest: 'ec427c7f9f55',
    },
  },
  perFloor: {
    en: 'Each ordinary floor places one food, and the chance that this one food is of this kind is {chance}. The chance of finding it above is counted from many generated runs, so it can differ slightly. In the “{noFood}” challenge the food is turned into gold.',
    'zh-Hans':
      '每个普通楼层会放一份食物，这一份是这种食物的概率为 {chance}。上面的捡到概率是生成很多局数出来的，和它略有出入。在“{noFood}”挑战里食物会变成金币。',
    rules: { files: ['logic/levels/Level.ts', 'content/item-chances.ts'], digest: '2d99b9c1c847' },
  },
  alchemy: {
    en: 'Three of this seed in an {pot} give {potion} with a chance of {chance}.',
    'zh-Hans': '三颗这种种子放进{pot}，得到{potion}的概率是 {chance}。',
    rules: { files: ['logic/items/Heap.ts'], digest: '70845c6e347b' },
  },
  alchemyRotberry: {
    en: 'One of this seed with two other seeds in an {pot} gives {potion} with a chance of {chance}. It is a quest item: brewing it means the quest cannot be finished.',
    'zh-Hans':
      '一颗腐莓种子配两颗别的种子放进{pot}，得到{potion}的概率是 {chance}。它是任务物品，炼掉就交不了任务。',
    rules: {
      files: ['logic/items/Heap.ts', 'logic/actors/mobs/npcs/Wandmaker.ts'],
      digest: 'f82d9596d4cd',
    },
  },
  startsWith: {
    en: 'Every hero starts with one.',
    'zh-Hans': '每个英雄开局都带一个。',
    rules: { files: ['logic/actors/hero/init-hero.ts'], digest: '60337f7d7109' },
  },
  unsellable: {
    en: 'Cannot be sold: {list}.',
    'zh-Hans': '不能卖：{list}。',
  },
  kept: {
    en: 'Kept when an {ankh} brings you back: {list}.',
    'zh-Hans': '用{ankh}复活时保留：{list}。',
    rules: { files: ['logic/actors/hero/Belongings.ts'], digest: '603a795a3493' },
  },
  poisonByDepth: {
    en: 'Damage from the poison, by depth:',
    'zh-Hans': '中毒造成的伤害随层数变：',
  },
  poisonByHealth: {
    en: 'Damage from the poison, by your max health:',
    'zh-Hans': '中毒造成的伤害随生命上限变：',
  },
  'head.effect': {
    en: 'What happens',
    'zh-Hans': '发生什么',
  },
  'head.maxHealth': {
    en: 'Max health',
    'zh-Hans': '生命上限',
  },
  'head.pile': {
    en: 'Gold in a pile',
    'zh-Hans': '一堆金币的数量',
  },
  'head.healed': {
    en: 'Healed',
    'zh-Hans': '回复生命',
  },
  'head.drops': {
    en: 'Drops in the vial',
    'zh-Hans': '瓶里的露珠数',
  },
  'head.healedShare': {
    en: 'Healed (share of max health)',
    'zh-Hans': '回复（占生命上限）',
  },
  'head.class': {
    en: 'Class',
    'zh-Hans': '职业',
  },
  'head.ways': {
    en: 'Choose one of',
    'zh-Hans': '二选一',
  },
  'effect.nothing': {
    en: 'Nothing else',
    'zh-Hans': '没有别的效果',
  },
  'effect.upTo': {
    en: '{buff} for up to {turns}',
    'zh-Hans': '{buff}，最多 {turns}',
  },
  'effect.heal': {
    en: 'Heals {percent} of max health',
    'zh-Hans': '回复生命上限的 {percent}',
  },
  'effect.cure': {
    en: 'Removes {list}',
    'zh-Hans': '解除{list}',
  },
  'effect.barkskin': {
    en: '{buff} (strength {percent} of max health, fading each turn)',
    'zh-Hans': '{buff}（强度是生命上限的 {percent}，每回合减弱）',
  },
  rules: {
    en: 'General rules',
    'zh-Hans': '通用规则',
  },
  'found.normal': {
    en: 'ordinary floors',
    'zh-Hans': '普通楼层',
  },
  'found.depth': {
    en: 'floor {list}',
    'zh-Hans': '第 {list} 层',
  },
  'found.depths': {
    en: 'floors {list}',
    'zh-Hans': '第 {list} 层',
  },
  'found.others': {
    en: 'other floors',
    'zh-Hans': '其余各层',
  },
  'found.about': {
    en: '{where}, about {chance}',
    'zh-Hans': '{where}约 {chance}',
  },
  'found.sure': {
    en: '{where}, always',
    'zh-Hans': '{where}一定有',
  },
  'seeds.common': {
    en: 'A seed sells for {price}. A random seed is each kind {chance} of the time (never a {rotberry}), and on an ordinary floor you find a given kind about {found} of the time.',
    'zh-Hans':
      '种子每颗卖 {price}。随机出现的种子是某一种的概率为 {chance}（不会是{rotberry}）；普通楼层每层捡到指定一种的概率约 {found}。',
  },
  bagSlot: {
    en: 'A bag itself takes one slot of your backpack.',
    'zh-Hans': '袋子本身占背包一格。',
    rules: { files: ['logic/items/bags/Bag.ts', 'logic/items/Item.ts'], digest: '1604ab7cdfc9' },
  },
  slots: {
    en: 'Slots',
    'zh-Hans': '格数',
    rules: { files: ['logic/items/bags/Bag.ts', 'logic/items/Item.ts'], digest: '1604ab7cdfc9' },
  },
  holds: {
    en: 'Holds: {list}.',
    'zh-Hans': '能放：{list}。',
    rules: { files: ['logic/items/bags/Bag.ts', 'logic/items/Item.ts'], digest: '1604ab7cdfc9' },
  },
  byHealthPoison: {
    en: 'longer with more max health',
    'zh-Hans': '生命上限越高越久',
  },
  byHealthBarkskin: {
    en: 'strength depends on max health',
    'zh-Hans': '强度随生命上限',
  },
  byDepth: {
    en: 'longer on deeper floors',
    'zh-Hans': '层数越深越久',
  },
  bombSurvivor: {
    en: 'if it survives the blast',
    'zh-Hans': '没被炸死时',
  },
  tomeFury: {
    en: 'choosing berserker while badly hurt',
    'zh-Hans': '生命很低时选了狂战士',
  },
  untilMoved: {
    en: 'while standing still',
    'zh-Hans': '站着不动期间',
  },
  wardenAnyPlant: {
    en: 'a warden stepping on any plant',
    'zh-Hans': '守望者踩到任意植物',
  },
  'ChargrilledMeat.1': {
    en: 'Made from {meat} that is burned: lying in fire it always cooks. While you are {burning}, each turn one thing in your backpack (not inside a bag) is picked at random, and the meat cooks only if it is picked.',
    'zh-Hans':
      '由{meat}烤成：掉在火里的肉一定烤熟。你{burning}时，每回合从背包最外层（不含袋子里面）随机挑一件，挑中肉才烤熟。',
    rules: {
      files: [
        'logic/items/Heap.ts',
        'logic/actors/buffs/Burning.ts',
        'logic/actors/hero/Belongings.ts',
      ],
      digest: '563621fc516b',
    },
  },
  'OverpricedRation.1': {
    en: 'In the “{noFood}” challenge the shop offers gold in its place.',
    'zh-Hans': '在“{noFood}”挑战里，商店把它换成金币。',
    rules: {
      files: ['logic/levels/Level.ts', 'logic/levels/painters/ShopPainter.ts'],
      digest: '0cad27066b3a',
    },
  },
  'FrozenCarpaccio.1': {
    en: 'Made from {meat} that is frozen: lying in freezing cold it always freezes. When you become {frost}, one thing in your backpack (not inside a bag) is picked at random, and the meat freezes only if it is picked.',
    'zh-Hans':
      '由{meat}冻成：地上的肉遇到寒气一定冻住。你被{frost}时，从背包最外层（不含袋子里面）随机挑一件，挑中肉才冻住。',
    rules: {
      files: [
        'logic/items/Heap.ts',
        'logic/actors/buffs/Frost.ts',
        'logic/actors/hero/Belongings.ts',
      ],
      digest: '586a5bee70bc',
    },
  },
  'MysteryMeat.1': {
    en: 'Eating it raw may harm you. Burning it gives {grilled} and freezing it gives {carpaccio}; neither of those is harmful.',
    'zh-Hans': '生吃可能有害。烤过变成{grilled}，冻过变成{carpaccio}，这两种都没有害处。',
    rules: {
      files: [
        'logic/items/food/MysteryMeat.ts',
        'logic/items/food/ChargrilledMeat.ts',
        'logic/items/food/FrozenCarpaccio.ts',
      ],
      digest: 'e5359f3c3c95',
    },
  },
  'Firebloom.Seed.1': {
    en: 'Sets its tile on fire, which leaves a creature there {burning} for up to {burnTurns} turns. The fire spreads to things that can burn.',
    'zh-Hans':
      '在所在格子点火，踩到的生物会{burning}，最多 {burnTurns} 回合。火会蔓延到能烧的东西上。',
    rules: {
      files: ['logic/plants/Firebloom.ts', 'logic/actors/blobs/Fire.ts'],
      digest: '0e196ff4d0c1',
    },
  },
  'Icecap.Seed.1': {
    en: 'Freezes its tile and the open tiles around it ({cells} at most): creatures there are {frost} for {frostTurns} turns, or until damaged. It also puts out fire and turns {meat} on the ground into {carpaccio}.',
    'zh-Hans':
      '冰冻自己和周围不挡视线的格子（最多 {cells} 格）：那里的生物{frost} {frostTurns} 回合，受到伤害会提前解除。还会灭火，把地上的{meat}冻成{carpaccio}。',
    rules: {
      files: [
        'logic/plants/Icecap.ts',
        'logic/actors/blobs/Freezing.ts',
        'logic/actors/Char.ts',
        'logic/items/Heap.ts',
      ],
      digest: '79b639b95095',
    },
  },
  'Sorrowmoss.Seed.1': {
    en: 'The creature that steps on it gets {poisoned}. An item only withers it.',
    'zh-Hans': '让踩到它的生物{poisoned}。物品碰到它只会让它枯萎。',
    rules: { files: ['logic/plants/Sorrowmoss.ts'], digest: 'b2f653b592cb' },
  },
  'Dreamweed.Seed.1': {
    en: 'When a creature steps on it, releases a spreading cloud; anyone inside gets {vertigo} for {vertigoTurns} turns. An item does not set off the cloud.',
    'zh-Hans':
      '生物踩到时放出会扩散的气体，里面的人{vertigo} {vertigoTurns} 回合。物品碰到它不会放气。',
    rules: {
      files: ['logic/plants/Dreamweed.ts', 'logic/actors/blobs/ConfusionGas.ts'],
      digest: '2f3f7f018544',
    },
  },
  'Sungrass.Seed.1': {
    en: 'The creature that steps on it gets {herbal}: {healPercent} of max health every {every} turns, until it moves or is at full health.',
    'zh-Hans':
      '踩到的生物得到{herbal}：每 {every} 回合回复生命上限的 {healPercent}，移动或回满后结束。',
    rules: { files: ['logic/plants/Sungrass.ts'], digest: '590619c0b313' },
  },
  'Earthroot.Seed.1': {
    en: 'The creature that steps on it gets {herbalArmor} that lasts while it does not move. For the hero it soaks attack damage, up to {blockPercent} of max health; it does not stop poison or fire, and does nothing for monsters.',
    'zh-Hans':
      '踩到的生物得到{herbalArmor}，不移动就一直有。对英雄来说它能挡下攻击伤害，总量是生命上限的 {blockPercent}；挡不住中毒和火焰，对怪物不起作用。',
    rules: {
      files: ['logic/plants/Earthroot.ts', 'logic/actors/hero/Hero.ts', 'logic/actors/Char.ts'],
      digest: '0092fbd87d45',
    },
  },
  'Fadeleaf.Seed.1': {
    en: 'Teleports the creature that steps on it to a random place on the same floor. It works on monsters too.',
    'zh-Hans': '把踩到它的生物传送到本层的随机位置，对怪物同样有效。',
    rules: { files: ['logic/plants/Fadeleaf.ts'], digest: 'c3bae7c5e6b0' },
  },
  'Fadeleaf.Seed.2': {
    en: 'Nothing is teleported on {floor5}, {floor10}, {floor15}, {floor20}, {floor21}, {floor25} or the last floor.',
    'zh-Hans':
      '在{floor5}、{floor10}、{floor15}、{floor20}、{floor21}、{floor25}和最后一层传送不了。',
    rules: {
      files: [
        'logic/plants/Fadeleaf.ts',
        'logic/levels/SewerBossLevel.ts',
        'logic/levels/PrisonBossLevel.ts',
        'logic/levels/CavesBossLevel.ts',
        'logic/levels/CityBossLevel.ts',
        'logic/levels/LastShopLevel.ts',
        'logic/levels/HallsBossLevel.ts',
        'logic/levels/LastLevel.ts',
      ],
      digest: 'fb8f99ae7fdc',
    },
  },
  'Rotberry.Seed.1': {
    en: 'A quest item for the {wandmaker}: take the seed back in exchange for a wand. Picking it up makes every monster on the floor come toward you.',
    'zh-Hans': '是{wandmaker}的任务物品，带回去换一根法杖。捡起它时本层所有怪物都会朝你过来。',
    rules: {
      files: ['logic/plants/Rotberry.ts', 'logic/actors/mobs/npcs/Wandmaker.ts'],
      digest: '6e26ef6258be',
    },
  },
  'Rotberry.Seed.2': {
    en: 'The grown plant releases toxic gas, drops its seed again, and a creature that touched it is {roots} for {rootsTurns} turns.',
    'zh-Hans': '长出的植物被碰到时放出毒气、重新掉出种子，踩到它的生物{roots} {rootsTurns} 回合。',
    rules: { files: ['logic/plants/Rotberry.ts'], digest: 'fdf180a5bd78' },
  },
  'IronKey.1': {
    en: 'Opens a locked door on the floor it was found on. It lies on the same floor as the door of a {vault}, {library}, {laboratory}, {crypt}, {treasury}, {statue} or {armory}; the one in a {pit} is in the remains and lets you out.',
    'zh-Hans':
      '打开拾到它那一层的上锁的门。有{vault}、{library}、{laboratory}、{crypt}、{treasury}、{statue}、{armory}的楼层会放一把；{pit}里的那把在遗骸中，用来出去。',
    rules: {
      files: [
        'logic/levels/painters/VaultPainter.ts',
        'logic/levels/painters/LibraryPainter.ts',
        'logic/levels/painters/LaboratoryPainter.ts',
        'logic/levels/painters/CryptPainter.ts',
        'logic/levels/painters/TreasuryPainter.ts',
        'logic/levels/painters/StatuePainter.ts',
        'logic/levels/painters/ArmoryPainter.ts',
        'logic/levels/painters/PitPainter.ts',
        'logic/actors/hero/HeroActions.ts',
      ],
      digest: 'e770078524a6',
    },
  },
  'IronKey.2': {
    en: 'The door of the boss arena on {floor10} is locked too; its key is in a chest in the room before the arena.',
    'zh-Hans': '{floor10}首领竞技场的门也锁着，钥匙在竞技场前面房间的箱子里。',
    rules: { files: ['logic/levels/PrisonBossLevel.ts'], digest: '22ce594d6c70' },
  },
  'GoldenKey.1': {
    en: 'Opens a locked chest or a crystal chest on the same floor. It is there only when a {vault} holds a locked chest or crystal chests; some vaults just leave the prize on a pedestal. With two crystal chests there is still only one key, so you get one of the two.',
    'zh-Hans':
      '打开同一层的上锁箱子或水晶箱。{vault}里放的是上锁箱子或水晶箱时才有这把钥匙，有的{vault}直接把东西摆在台座上。有两个水晶箱时钥匙也只有一把，只能开其中一个。',
    rules: {
      files: ['logic/levels/painters/VaultPainter.ts', 'logic/actors/hero/HeroActions.ts'],
      digest: 'd111a5c6b495',
    },
  },
  'SkeletonKey.1': {
    en: 'Dropped by a boss; opens the locked way down on the boss floor.',
    'zh-Hans': '由首领掉落，打开首领层通往下一层的锁。',
    rules: {
      files: [
        'logic/actors/hero/HeroActions.ts',
        'logic/actors/mobs/Goo.ts',
        'logic/actors/mobs/Tengu.ts',
        'logic/actors/mobs/DM300.ts',
        'logic/actors/mobs/King.ts',
        'logic/actors/mobs/Yog.ts',
      ],
      digest: '64b0de793aae',
    },
  },
  'Keyring.1': {
    en: 'Keys go into it by themselves.',
    'zh-Hans': '拾到的钥匙会自动放进去。',
    rules: {
      files: ['logic/items/bags/Keyring.ts', 'logic/items/Item.ts'],
      digest: '0752114cfb42',
    },
  },
  'Keyring.2': {
    en: 'When an {ankh} brings you back, the key ring and every key in it are lost.',
    'zh-Hans': '用{ankh}复活时，钥匙环和里面的钥匙一起丢失。',
    rules: {
      files: ['logic/actors/hero/Belongings.ts', 'logic/items/bags/Keyring.ts'],
      digest: '98d9c405dc10',
    },
  },
  'ScrollHolder.1': {
    en: 'Scrolls inside it cannot be burned when you catch fire.',
    'zh-Hans': '你着火时，里面的卷轴不会被烧掉。',
    rules: {
      files: [
        'logic/items/bags/ScrollHolder.ts',
        'logic/actors/buffs/Burning.ts',
        'logic/actors/hero/Belongings.ts',
      ],
      digest: '64ab960d7577',
    },
  },
  'ScrollHolder.2': {
    en: 'In the “{noScrolls}” challenge the shop offers gold in its place.',
    'zh-Hans': '在“{noScrolls}”挑战里，商店把它换成金币。',
    rules: {
      files: ['logic/levels/Level.ts', 'logic/levels/painters/ShopPainter.ts'],
      digest: '0cad27066b3a',
    },
  },
  'SeedPouch.1': {
    en: 'Buying it moves the seeds you already carry into it, and new ones go there by themselves.',
    'zh-Hans': '买下时背包里的种子会移进去，以后拾到的也自动放进去。',
    rules: {
      files: ['logic/items/bags/Bag.ts', 'logic/items/bags/SeedPouch.ts'],
      digest: '5556d5741c10',
    },
  },
  'SeedPouch.2': {
    en: 'In the “{noHerbalism}” challenge the shop offers gold in its place.',
    'zh-Hans': '在“{noHerbalism}”挑战里，商店把它换成金币。',
    rules: {
      files: ['logic/levels/Level.ts', 'logic/levels/painters/ShopPainter.ts'],
      digest: '0cad27066b3a',
    },
  },
  'WandHolster.1': {
    en: 'Wands inside it keep recharging.',
    'zh-Hans': '里面的法杖照常充能。',
    rules: { files: ['logic/items/bags/WandHolster.ts'], digest: '906a499322ef' },
  },
  'CorpseDust.1': {
    en: 'Wanted by the {wandmaker}, who gives one of two wands for it. It lies in skeletal remains on the floor.',
    'zh-Hans': '{wandmaker}要的东西，带回去可以从两根法杖里选一根。它在本层的遗骸里。',
    rules: { files: ['logic/actors/mobs/npcs/Wandmaker.ts'], digest: '3ad13178369a' },
  },
  'CorpseDust.2': {
    en: 'It is cursed: opening the remains that hold it releases a {wraith}. If there is no room for one, you lose {curseDamage} of your current health.',
    'zh-Hans':
      '它带诅咒：打开装着它的遗骸会放出一只{wraith}；没有地方出现时，扣掉当前生命的 {curseDamage}。',
    rules: {
      files: ['logic/items/Heap.ts', 'logic/items/quest/CorpseDust.ts'],
      digest: 'dca56ddd9ed2',
    },
  },
  'PhantomFish.1': {
    en: 'Wanted by the {wandmaker}, who gives one of two wands for it. It is hidden in water on the floor.',
    'zh-Hans': '{wandmaker}要的东西，带回去可以从两根法杖里选一根。它藏在本层的水里。',
    rules: { files: ['logic/actors/mobs/npcs/Wandmaker.ts'], digest: '3ad13178369a' },
  },
  'PhantomFish.2': {
    en: 'You can eat it instead for {invisibility} lasting {invisibilityTurns} turns, but then it is gone.',
    'zh-Hans': '也可以吃掉它，得到 {invisibilityTurns} 回合的{invisibility}，但任务物品就没有了。',
    rules: { files: ['logic/items/quest/PhantomFish.ts'], digest: 'ba1467c428b6' },
  },
  'DriedRose.1': {
    en: 'Wanted by the {ghost}, who gives a weapon or an armor for it. Once you have taken the quest, it drops from one of the {rat}, {gnoll} or {crab} kills on that floor, after {maxKills} kills at most.',
    'zh-Hans':
      '{ghost}要的东西，带回去可以换一把武器或一件护甲。接下任务后，在那一层杀{rat}、{gnoll}、{crab}时会有一只掉出它，最多杀 {maxKills} 只。',
    rules: { files: ['logic/actors/mobs/npcs/Ghost.ts'], digest: '43b0eabd9192' },
  },
  'RatSkull.1': {
    en: 'Wanted by the {ghost}, who gives a weapon or an armor for it. Once you have taken the quest, killing a {rat}, {gnoll} or {crab} on that floor brings out the {fetidRat}, which drops it.',
    'zh-Hans':
      '{ghost}要的东西，带回去可以换一把武器或一件护甲。接下任务后，在那一层杀{rat}、{gnoll}或{crab}会引来{fetidRat}，它会掉出这个头骨。',
    rules: {
      files: [
        'logic/actors/mobs/npcs/Ghost.ts',
        'logic/actors/mobs/FetidRat.ts',
        'logic/actors/mobs/Rat.ts',
        'logic/actors/mobs/Gnoll.ts',
        'logic/actors/mobs/Crab.ts',
      ],
      digest: 'aa3b24c2f8f0',
    },
  },
  'Pickaxe.1': {
    en: 'The {blacksmith} lends it for their quest and takes it back. It mines dark gold from the veins in cave walls; mining takes {mineTurns} turns (picking up the gold included) and costs {mineHunger} of hunger.',
    'zh-Hans':
      '{blacksmith}交代任务时借给你，完成时收回。用它挖洞穴墙上的暗金矿脉，每次花 {mineTurns} 回合（含捡起），增加 {mineHunger} 点饥饿。',
    rules: {
      files: ['logic/actors/mobs/npcs/Blacksmith.ts', 'logic/items/quest/Pickaxe.ts'],
      digest: 'dbfe5c89ef09',
    },
  },
  'Pickaxe.2': {
    en: 'Wielded as a weapon it does {damage} damage and needs {strength} strength. The other version of the quest asks you to stain it with blood by killing a {bat} with it.',
    'zh-Hans':
      '它也能当武器装备，伤害 {damage}，需要 {strength} 点力量。另一种任务要你用它杀死一只{bat}，让它沾上血。',
    rules: {
      files: ['logic/actors/mobs/npcs/Blacksmith.ts', 'logic/items/quest/Pickaxe.ts'],
      digest: 'dbfe5c89ef09',
    },
  },
  'DarkGold.1': {
    en: 'When the {blacksmith} asks for dark gold, bring {wanted} of them and the {pickaxe}. All of them are taken, even extra ones. In return the {blacksmith} reforges once: you pick two items of the same kind, the one with the higher level is upgraded and the other one is gone. Both must be identified, not cursed and not degraded.',
    'zh-Hans':
      '{blacksmith}要暗金矿时，带 {wanted} 块和{pickaxe}交给对方，多出来的也全部收走。回报是重铸一次：选两件同一种物品，等级高的那件强化一次，另一件消失。两件都要已鉴定、没有诅咒、等级不能是负的。',
    rules: { files: ['logic/actors/mobs/npcs/Blacksmith.ts'], digest: '55f1a548e05a' },
  },
  'DwarfToken.1': {
    en: 'After you take the quest of the {imp}, the {golem} or {monk} they name drop these. Bring {golems} for the {golem} quest or {monks} for the {monk} quest.',
    'zh-Hans':
      '接下{imp}的任务后，指定的{golem}或{monk}会掉出它。杀{golem}的任务要 {golems} 个，杀{monk}的任务要 {monks} 个。',
    rules: { files: ['logic/actors/mobs/npcs/Imp.ts'], digest: '52b50997af5c' },
  },
  'DwarfToken.2': {
    en: 'The reward is a +{rewardLow} or +{rewardHigh} ring that is cursed. Only one token is taken; the rest stay with you.',
    'zh-Hans':
      '奖励是一枚 +{rewardLow} 或 +{rewardHigh} 但带诅咒的戒指。只会收走一个徽记，剩下的留在背包里。',
    rules: { files: ['logic/actors/mobs/npcs/Imp.ts'], digest: '52b50997af5c' },
  },
  'Amulet.1': {
    en: 'It lies on {lastFloor}. After picking it up you can end the game from the item, or climb back and leave by the stairs on the first floor.',
    'zh-Hans': '它在{lastFloor}。拾起后可以直接用它结束游戏，也可以一路爬回第一层从楼梯离开。',
    rules: {
      files: [
        'logic/levels/LastLevel.ts',
        'logic/items/Amulet.ts',
        'logic/actors/hero/HeroActions.ts',
      ],
      digest: '025daf60063e',
    },
  },
  'Ankh.1': {
    en: 'When you are about to die, a full {vial} is drunk first; otherwise you are asked whether to use the {ankh}. You return with full health and your hunger back at zero, keeping what you have equipped and quest and other special items (but not the {rotberry}). Everything else is lost: all gold, your progress to the next level, and your bags with everything in them, so keys in the {keyring} go too. Curses on equipped items are lifted.',
    'zh-Hans':
      '快死时，装满的{vial}会先自动喝掉；否则会问你要不要用{ankh}。复活时生命全满，饥饿值从零开始，保留已装备的物品，以及任务物品等特殊物品（{rotberry}除外）。其余全部丢失：所有金币、当前这一级的经验，还有背包里的袋子和袋里的东西，所以{keyring}里的钥匙也一起丢掉。装备上的诅咒解除。',
    rules: {
      files: [
        'logic/actors/hero/Hero.ts',
        'logic/actors/hero/Belongings.ts',
        'logic/items/bags/Keyring.ts',
        'logic/items/DewVial.ts',
      ],
      digest: '0dfe53e4a327',
    },
  },
  'Ankh.2': {
    en: 'On an ordinary floor you come back at its entrance and its monsters are reset. Keys lost with the {keyring} do not appear again, so the doors and chests of this floor that needed them stay shut. On a boss floor the whole floor is made anew and you start at its entrance.',
    'zh-Hans':
      '在普通楼层，你回到本层入口，怪物重置。随{keyring}丢掉的钥匙不会再出现，本层靠它们开的锁门和箱子就再也打不开了。在首领层整层重新生成，你也从入口开始。',
    rules: {
      files: ['logic/LevelChange.ts', 'logic/levels/Level.ts', 'logic/actors/hero/Belongings.ts'],
      digest: '7bfc9dc92cb1',
    },
  },
  'ArmorKit.1': {
    en: 'Dropped by the {king}. Applying it takes {useTurns} turns. The new class armor keeps the old armor’s strength requirement, protection and glyph, and can use your class ability.',
    'zh-Hans':
      '{king}掉落。使用花 {useTurns} 回合，做成的职业护甲保留原护甲的力量需求、防御和刻印，并能使用职业技能。',
    rules: {
      files: [
        'logic/items/ArmorKit.ts',
        'logic/items/armor/ClassArmor.ts',
        'logic/actors/mobs/King.ts',
      ],
      digest: '5ed9819444b9',
    },
  },
  'ArmorKit.2': {
    en: 'The protection is copied as it is at that moment: used on broken armor, the class armor keeps the reduced protection for good. Repair the armor first.',
    'zh-Hans':
      '防御按使用那一刻的数值固定下来：用在损坏的护甲上，做成的职业护甲会一直保持降低后的防御。损坏的护甲最好先修好再用。',
    rules: {
      files: [
        'logic/items/ArmorKit.ts',
        'logic/items/armor/ClassArmor.ts',
        'logic/items/armor/Armor.ts',
        'logic/items/Item.ts',
      ],
      digest: '6aac4a8eb8ba',
    },
  },
  'Bomb.1': {
    en: 'Explodes where it lands, hurting what is on that tile and the tiles around it, you included, and destroying things that burn. Those hurt and not killed are {paralysis} for {paralysisTurns} turns. Armor lowers the damage, and blocking all of it also avoids the {paralysis}. A {shopkeeper} caught in it leaves and the goods vanish.',
    'zh-Hans':
      '在落点爆炸，伤到落点和周围格子里的生物（包括你自己），并毁掉能烧的东西。受了伤而没死的生物{paralysis} {paralysisTurns} 回合。护甲能减轻伤害，伤害全被挡掉时不会{paralysis}。炸到{shopkeeper}，对方会离开，货物消失。',
    rules: {
      files: ['logic/items/Bomb.ts', 'logic/actors/mobs/npcs/Shopkeeper.ts'],
      digest: 'be3f6904a2cd',
    },
  },
  'Bomb.2': {
    en: 'Found in groups of {quantity}.',
    'zh-Hans': '一次能找到 {quantity} 个。',
    rules: { files: ['logic/items/Bomb.ts'], digest: '985b10cce11d' },
  },
  'Bomb.3': {
    en: 'You find it in an {armory}, and it also turns up among random items on ordinary floors (on the ground or in chests). The damage below is against a creature with no armor.',
    'zh-Hans':
      '在{armory}里能找到，普通楼层随机出现的物品里也有它（地上或箱子里）。下表是对没有护甲的生物的伤害。',
    rules: {
      files: [
        'logic/levels/painters/ArmoryPainter.ts',
        'logic/items/Bomb.ts',
        'content/item-chances.ts',
      ],
      digest: '82eb0d29f5c9',
    },
  },
  'Dewdrop.1': {
    en: 'Picked up by walking over it and used at once: it heals you. If you are at full health and carry a {vial} with room, it goes into the vial instead.',
    'zh-Hans':
      '走上去就拾起并立即生效：回复生命。如果生命是满的、又带着没装满的{vial}，就收进瓶里。',
    rules: {
      files: ['logic/items/Dewdrop.ts', 'logic/levels/features/HighGrass.ts'],
      digest: '4619984a177e',
    },
  },
  'DewVial.1': {
    en: 'Exactly one appears per run, lying on the ground on one of the floors from {firstFloor} to {vialFloor}. It holds {size} drops; drinking takes {useTurns} turn and empties it, and more drops heal disproportionately more. When full it is drunk for you as you are about to die.',
    'zh-Hans':
      '每局正好出现一个，放在{firstFloor}到{vialFloor}中某一层的地上。最多装 {size} 颗露珠；花 {useTurns} 回合喝一次，倒空，攒得越多，每颗回得越多。装满时，在你将要死亡时自动喝掉。',
    rules: {
      files: ['logic/items/DewVial.ts', 'logic/levels/SewerLevel.ts', 'logic/actors/hero/Hero.ts'],
      digest: 'a1f82de7003c',
    },
  },
  'DewVial.2': {
    en: 'The amount healed is rounded up.',
    'zh-Hans': '回复的生命向上取整。',
    rules: { files: ['logic/items/DewVial.ts'], digest: '4d9f65086af9' },
  },
  'Gold.1': {
    en: 'Added to your purse when picked up. Spent in shops.',
    'zh-Hans': '拾起后直接记入钱数，在商店花。',
    rules: { files: ['logic/items/Gold.ts'], digest: '91e10447fb0a' },
  },
  'Honeypot.1': {
    en: 'Throw or shatter it to release a {bee} that fights monsters for you. It loses one health every time it acts, so it does not last.',
    'zh-Hans': '扔出或打碎，放出一只帮你打怪的{bee}。它每行动一次掉一点生命，活不长。',
    rules: {
      files: ['logic/items/Honeypot.ts', 'logic/actors/mobs/npcs/Bee.ts'],
      digest: 'f197a6d8ee01',
    },
  },
  'Honeypot.2': {
    en: 'A {garden} has one {inGarden} of the time. It also turns up among random items on ordinary floors (on the ground or in chests).',
    'zh-Hans':
      '{garden}里有 {inGarden} 的概率放着一个。普通楼层随机出现的物品里也有它（地上或箱子里）。',
    rules: {
      files: ['logic/levels/painters/GardenPainter.ts', 'content/item-chances.ts'],
      digest: '814dba6b2820',
    },
  },
  'LloydsBeacon.1': {
    en: 'First set it to mark where you stand, which takes {useTurns} turn; later return to that spot, even from another floor. Returning clears the mark, and the beacon can be set again.',
    'zh-Hans':
      '花 {useTurns} 回合设置，记下脚下的位置；之后可以回到那里，隔层也行。返回后记号清掉，信标还能再设。',
    rules: { files: ['logic/items/LloydsBeacon.ts'], digest: '70f678d52e63' },
  },
  'LloydsBeacon.2': {
    en: 'It does not work on boss floors, or with a creature next to you.',
    'zh-Hans': '在首领层、或者身边紧挨着生物时用不了。',
    rules: { files: ['logic/items/LloydsBeacon.ts'], digest: '70f678d52e63' },
  },
  'TomeOfMastery.1': {
    en: 'Reading it gives your hero a subclass and takes {turns} turns; you cannot read while blinded. A second tome lets you switch to the other one.',
    'zh-Hans': '阅读后获得一个专精，要花 {turns} 回合；失明时读不了。再得到一本可以改选另一个。',
    rules: { files: ['logic/items/TomeOfMastery.ts'], digest: '8376f020b59d' },
  },
  'TomeOfMastery.2': {
    en: 'Heroes who have already earned the class’s mastery badge start with one. {tengu} drops one too, unless you have the badge and have not chosen a subclass yet.',
    'zh-Hans':
      '已经拿到该职业精通徽章的，开局就带一本。{tengu}也会掉落一本；但有徽章而还没选专精时不掉。',
    rules: {
      files: ['logic/actors/mobs/Tengu.ts', 'logic/actors/hero/init-hero.ts'],
      digest: 'e0d86fe6d7aa',
    },
  },
  'TomeOfMastery.3': {
    en: 'Choosing {berserker} while at or below {furyBelow} health makes you furious at once.',
    'zh-Hans': '生命不高于 {furyBelow} 时选{berserker}，会立刻狂暴。',
    rules: {
      files: ['logic/items/TomeOfMastery.ts', 'logic/actors/buffs/Fury.ts'],
      digest: 'c3229c350a8f',
    },
  },
  'Torch.1': {
    en: 'Lighting it takes {useTurns} turn and gives {light} for {lightTurns} turns: you see at least {viewDistance} tiles. It matters in the demon halls, where you see less the deeper you go. One lies on each floor there except the shop floor and the boss floor.',
    'zh-Hans':
      '花 {useTurns} 回合点燃，得到{light}，持续 {lightTurns} 回合：至少能看 {viewDistance} 格。恶魔大厅越往下看得越近，在那里很有用。恶魔大厅除商店层和首领层外，每层放一支。',
    rules: {
      files: [
        'logic/items/Torch.ts',
        'logic/actors/buffs/Light.ts',
        'logic/levels/HallsLevel.ts',
        'logic/levels/LastShopLevel.ts',
      ],
      digest: '4471ab9c53fe',
    },
  },
  'Weightstone.1': {
    en: 'Apply it to a melee weapon or a boomerang, which takes {useTurns} turns, and choose: {accuracy} more accuracy, or attacks that take {delay} less time. It also restores the weapon’s durability, and a new choice replaces the old one.',
    'zh-Hans':
      '花 {useTurns} 回合用在近战武器或回旋镖上，二选一：精准提高 {accuracy}，或每次攻击用时减少 {delay}。同时修复武器的耐久；再用一次会替换原来的选择。',
    rules: {
      files: ['logic/items/Weightstone.ts', 'logic/items/weapon/Weapon.ts'],
      digest: '424e48626acf',
    },
  },
  grassDew: {
    en: 'Without a {ring}, trampling {grass} drops a dewdrop {chance} of the time. An upgraded ring raises this; with a degraded one nothing drops. Nothing drops in the “{noHerbalism}” challenge either.',
    'zh-Hans':
      '没戴{ring}时，踩倒{grass}有 {chance} 的概率掉出露珠。强化过的戒指提高这个概率，降级了的戒指让露珠不掉。在“{noHerbalism}”挑战里也什么都不掉。',
    rules: { files: ['logic/levels/features/HighGrass.ts'], digest: '7cdf0a9c7534' },
  },
  'seeds.shop': {
    en: 'A {shopkeeper} touched by a plant’s fire, cold or gas leaves, and the goods vanish.',
    'zh-Hans': '{shopkeeper}被植物的火、寒气或气体波及就会离开，货物消失。',
    rules: { files: ['logic/actors/mobs/npcs/Shopkeeper.ts'], digest: 'b61e96b4d44a' },
  },
} satisfies Draft;
