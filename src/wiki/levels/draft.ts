// 楼层页和房间页的新文字。句子里不写数字，数字用占位符从取数结果填。

import type { Draft } from '../core/draft-format';

export const draft = {
  statsNote: {
    en: 'Percentages over a whole game come from {runs} generated games. A chance on a floor means at least one is there.',
    'zh-Hans': '带百分号的整局数据由生成 {runs} 局统计得到。某层的概率指这一层至少有一个。',
  },
  'region.5': {
    en: 'Sewers',
    'zh-Hans': '下水道',
  },
  'region.10': {
    en: 'Prison',
    'zh-Hans': '监狱',
  },
  'region.15': {
    en: 'Caves',
    'zh-Hans': '洞穴',
  },
  'region.20': {
    en: 'Dwarven city',
    'zh-Hans': '矮人都市',
  },
  'region.26': {
    en: 'Demon halls',
    'zh-Hans': '恶魔大厅',
  },
  regionTotal: {
    en: '{item} generated here in one game: {count} (average {average}).',
    'zh-Hans': '本区域一局生成的{item}：{count} 个（平均 {average}）。',
  },
  bossFloor: {
    en: 'Boss floor:',
    'zh-Hans': '首领层：',
  },
  shopFloor: {
    en: 'There is a shop on this floor.',
    'zh-Hans': '本层有商店。',
  },
  questShop: {
    en: 'The shop on floor {depth} exists only after the task of {imp} has been done.',
    'zh-Hans': '第 {depth} 层的商店要完成{imp}的任务以后才有。',
    rules: { files: ['logic/levels/LastShopLevel.ts'], digest: '2bdd5b0189a9' },
  },
  lastFloor: {
    en: 'The last floor. No monsters.',
    'zh-Hans': '最后一层，没有怪物。',
    rules: { files: ['logic/levels/LastLevel.ts'], digest: '736b53e1e92d' },
  },
  monsters: {
    en: 'Monsters',
    'zh-Hans': '怪物',
  },
  startCount: {
    en: 'Monsters when you arrive (not counting special rooms): {count}. Killed ones are slowly replaced.',
    'zh-Hans': '进入时的怪物数（不含特殊房间里的）：{count}。杀掉以后会陆续补充。',
    rules: {
      files: ['logic/levels/Level.ts', 'logic/levels/RegularLevel.ts'],
      digest: '0f7cf4b42a24',
    },
  },
  variant: {
    en: 'Rare variants: {names}. A replacement monster turns into its rare variant with chance {chance}.',
    'zh-Hans': '稀有变种：{names}。补充出来的怪物换成稀有变种的概率是 {chance}。',
    rules: {
      files: ['logic/actors/mobs/Bestiary.ts', 'content/Bestiary.ts'],
      digest: 'f6ad24bed649',
    },
  },
  always: {
    en: 'Always on this floor:',
    'zh-Hans': '本层一定有：',
  },
  maybe: {
    en: 'May be on this floor (at least one):',
    'zh-Hans': '本层可能有（至少一个）：',
  },
  food: {
    en: 'A ration or a pasty is generated here (gold instead in the no-food challenge).',
    'zh-Hans': '本层会生成一份口粮或馅饼（禁食挑战里换成金币）。',
    rules: {
      files: ['logic/levels/Level.ts', 'logic/levels/RegularLevel.ts'],
      digest: '0f7cf4b42a24',
    },
  },
  people: {
    en: 'Characters:',
    'zh-Hans': '角色：',
  },
  'feeling.CHASM': {
    en: 'Chasm floor',
    'zh-Hans': '深渊层',
  },
  'feeling.WATER': {
    en: 'Flooded floor',
    'zh-Hans': '积水层',
  },
  'feeling.GRASS': {
    en: 'Overgrown floor',
    'zh-Hans': '长草层',
  },
  feelings: {
    en: 'Special layout:',
    'zh-Hans': '特殊地形：',
  },
  view: {
    en: 'You can see only {cells} tiles far here.',
    'zh-Hans': '本层视野只有 {cells} 格。',
    rules: {
      files: [
        'logic/levels/CavesLevel.ts',
        'logic/levels/HallsLevel.ts',
        'logic/levels/CavesBossLevel.ts',
      ],
      digest: 'e5bb1eaf0953',
    },
  },
  trapCount: {
    en: 'Traps on this floor, on average: {count}.',
    'zh-Hans': '本层陷阱平均 {count} 个。',
  },
  sale: {
    en: 'On sale',
    'zh-Hans': '出售的货物',
  },
  item: {
    en: 'Item',
    'zh-Hans': '物品',
  },
  saleRandom: {
    en: 'Also a few random potions ({potion} gold each) and a random scroll ({scroll} gold).',
    'zh-Hans': '另有几瓶随机药水（每瓶 {potion} 金币）和随机卷轴（{scroll} 金币）。',
    rules: {
      files: ['logic/levels/painters/ShopPainter.ts', 'logic/items/trade.ts'],
      digest: '667c7f350050',
    },
  },
  traps: {
    en: 'Traps and terrain',
    'zh-Hans': '陷阱与地形',
  },
  trapsIntro: {
    en: 'Most traps start hidden. A trap works once. Flying characters do not set traps off, and monsters do not set off hidden ones. An item thrown onto a trap sets it off.',
    'zh-Hans':
      '多数陷阱起初是隐藏的，触发一次就失效。飘浮的角色不会触发陷阱，怪物不会触发没被发现的陷阱。把东西扔到陷阱上也会触发。',
    rules: {
      files: ['logic/levels/Level.ts', 'logic/levels/RegularLevel.ts', 'logic/actors/hero/Hero.ts'],
      digest: 'e1c8d5c97a9e',
    },
  },
  'trap.ToxicTrap': {
    en: 'Releases toxic gas that spreads and hurts everyone in it who is not immune, each turn. Damage grows with maximum health and depth.',
    'zh-Hans':
      '放出毒气，扩散开来，每回合伤害气体里不免疫的所有角色。生命上限越高、层数越深，伤害越高。',
    rules: {
      files: ['logic/levels/traps/ToxicTrap.ts', 'logic/actors/blobs/ToxicGas.ts'],
      digest: '75960f557569',
    },
  },
  'trap.FireTrap': {
    en: 'Starts a fire. Anyone in it burns for {turns} turns.',
    'zh-Hans': '点起火。站在火里的角色燃烧 {turns} 回合。',
    rules: {
      files: [
        'logic/levels/traps/FireTrap.ts',
        'logic/actors/blobs/Fire.ts',
        'logic/actors/buffs/Burning.ts',
      ],
      digest: '7a505650dcc5',
    },
  },
  'trap.ParalyticTrap': {
    en: 'Releases paralytic gas. Anyone in it who is not immune is paralysed; each turn in the gas renews {turns} turns.',
    'zh-Hans': '放出麻痹气体。气体里不免疫的角色会麻痹，每在气体里一回合都重新续到 {turns} 回合。',
    rules: {
      files: ['logic/levels/traps/ParalyticTrap.ts', 'logic/actors/blobs/ParalyticGas.ts'],
      digest: '015daa0138ec',
    },
  },
  'trap.PoisonTrap': {
    en: 'Poisons whoever steps on it.',
    'zh-Hans': '让踩到的角色中毒。',
    rules: { files: ['logic/levels/traps/PoisonTrap.ts'], digest: '2000bb53b726' },
  },
  'trap.AlarmTrap': {
    en: 'Wakes the monsters of the floor and draws them to the trap. Animated statues stay.',
    'zh-Hans': '惊动本层的怪物，让它们朝陷阱赶来。活化石像不会动。',
    rules: {
      files: [
        'logic/levels/traps/AlarmTrap.ts',
        'logic/actors/mobs/Statue.ts',
        'logic/actors/mobs/Mob.ts',
      ],
      digest: '931c14924257',
    },
  },
  'trap.LightningTrap': {
    en: 'Takes {share} of your current health. Each of your wands that is not full gains a charge.',
    'zh-Hans': '扣掉当前生命的 {share}。身上没充满的法杖各回复一点充能。',
    rules: {
      files: ['logic/levels/traps/LightningTrap.ts', 'logic/actors/hero/Belongings.ts'],
      digest: '4e9e82d2c5f4',
    },
  },
  'trap.GrippingTrap': {
    en: 'Causes bleeding and cripples for {turns} turns. Armor lowers the bleeding.',
    'zh-Hans': '造成流血，并残废 {turns} 回合。护甲可以减轻流血。',
    rules: { files: ['logic/levels/traps/GrippingTrap.ts'], digest: '277686538820' },
  },
  'trap.SummoningTrap': {
    en: 'Summons monsters around the trap. Does nothing on boss floors.',
    'zh-Hans': '在陷阱周围召来怪物。首领层不起作用。',
    rules: { files: ['logic/levels/traps/SummoningTrap.ts'], digest: '09c901157ec8' },
  },
  turnsColumn: {
    en: 'Poison turns',
    'zh-Hans': '中毒回合',
  },
  bleedColumn: {
    en: 'Bleeding (no armor)',
    'zh-Hans': '流血强度（不穿甲）',
  },
  gasColumn: {
    en: 'Damage per turn',
    'zh-Hans': '每回合伤害',
  },
  gasHealth: {
    en: 'Warrior’s max health',
    'zh-Hans': '战士生命上限',
  },
  gasNote: {
    en: 'For a warrior whose level equals the depth.',
    'zh-Hans': '按等级等于层数的战士计算。',
  },
  summonCount: {
    en: 'Monsters summoned',
    'zh-Hans': '召来的只数',
  },
  chasm: {
    en: 'A hero who falls lands on the next floor, loses {share} of maximum health and is crippled. Falling monsters are simply gone.',
    'zh-Hans': '英雄掉下去会到下一层，扣掉生命上限的 {share}，并残废。怪物掉下去就消失了。',
    rules: { files: ['logic/levels/features/Chasm.ts'], digest: 'bfa71f0e2e1c' },
  },
  highGrass: {
    en: 'Turns into grass when someone walks on it or an item lands on it. Chance of a seed: {seed}; of a dewdrop: {dew}. {ring} raises both; a negative one stops them, and so does the barren land challenge. The warden also gets barkskin here.',
    'zh-Hans':
      '有角色走过或有东西落上去就变成草地。出种子的概率 {seed}，出露珠的概率 {dew}。{ring}会提高这两个概率；等级为负或开了禁药草挑战时什么也不出。守望者踩上去还会得到树皮护甲。',
    rules: { files: ['logic/levels/features/HighGrass.ts'], digest: '7cdf0a9c7534' },
  },
  roomsNote: {
    en: 'These are the special rooms. A floor can have several; each kind appears at most once on a floor.',
    'zh-Hans': '这里列的是特殊房间。一层可以有几个，同一种在一层里最多一个。',
    rules: {
      files: ['logic/levels/RegularLevel.ts', 'logic/levels/Room.ts'],
      digest: '49914c46e524',
    },
  },
  'room.SHOP': {
    en: 'The shopkeeper sells goods laid out on the floor and buys your items.',
    'zh-Hans': '店主把货物摆在地上出售，也收购你的物品。',
    rules: { files: ['logic/levels/painters/ShopPainter.ts'], digest: '0546eb970612' },
  },
  'room.BLACKSMITH': {
    en: 'The blacksmith’s forge, ringed with fire traps, with weapons or armor lying around.',
    'zh-Hans': '铁匠的工房，外圈是火焰陷阱，地上放着武器或护甲。',
    rules: { files: ['logic/levels/painters/BlacksmithPainter.ts'], digest: '8187b7f80bf6' },
  },
  'room.TREASURY': {
    en: 'Gold around a statue, loose or in chests. One of the chests can be a mimic.',
    'zh-Hans': '雕像周围堆着金币，散放或装在箱子里。装箱时其中一个是宝箱怪。',
    rules: { files: ['logic/levels/painters/TreasuryPainter.ts'], digest: 'fc52e88855d8' },
  },
  'room.ARMORY': {
    en: 'Weapons, armor or bombs.',
    'zh-Hans': '放着武器、护甲或炸弹。',
    rules: { files: ['logic/levels/painters/ArmoryPainter.ts'], digest: '1c30fcced4d5' },
  },
  'room.LIBRARY': {
    en: 'Shelves, statues and scrolls.',
    'zh-Hans': '书架、雕像和卷轴。',
    rules: { files: ['logic/levels/painters/LibraryPainter.ts'], digest: '7628ee28fdc6' },
  },
  'room.LABORATORY': {
    en: 'An alchemy pot and potions.',
    'zh-Hans': '一口炼金锅和几瓶药水。',
    rules: { files: ['logic/levels/painters/LaboratoryPainter.ts'], digest: '5ba472a9658c' },
  },
  'room.VAULT': {
    en: 'A wand or a ring: on a pedestal, in a locked chest, or a choice of one of two crystal chests.',
    'zh-Hans': '一根法杖或一枚戒指：放在台座上、锁在箱子里，或者两个水晶箱二选一。',
    rules: {
      files: ['logic/levels/painters/VaultPainter.ts', 'logic/items/Heap.ts'],
      digest: 'd012fcd1ac99',
    },
  },
  'room.TRAPS': {
    en: 'A floor of traps or a chasm between you and the prize.',
    'zh-Hans': '门和奖品之间是一片陷阱或深渊。',
    rules: { files: ['logic/levels/painters/TrapsPainter.ts'], digest: '6654e45e736e' },
  },
  'room.STORAGE': {
    en: 'Assorted supplies.',
    'zh-Hans': '堆放着各种补给。',
    rules: { files: ['logic/levels/painters/StoragePainter.ts'], digest: '43ee154cee00' },
  },
  'room.MAGIC_WELL': {
    en: 'A well with one of three magic waters. It works once.',
    'zh-Hans': '一口井，装着三种魔法水里的一种，只能起效一次。',
    rules: {
      files: ['logic/levels/painters/MagicWellPainter.ts', 'logic/actors/blobs/WellWater.ts'],
      digest: 'cae2ceac9392',
    },
  },
  'room.GARDEN': {
    en: 'Tall grass with {honeypot} or plants of {sungrass}.',
    'zh-Hans': '长满高草，里面有{honeypot}或者{sungrass}长成的植物。',
    rules: { files: ['logic/levels/painters/GardenPainter.ts'], digest: '534635905fce' },
  },
  'room.CRYPT': {
    en: 'A tomb holding armor. Opening it releases a {wraith} or several.',
    'zh-Hans': '一座藏着护甲的坟墓。打开时会放出{wraith}。',
    rules: {
      files: [
        'logic/levels/painters/CryptPainter.ts',
        'logic/items/Heap.ts',
        'logic/actors/mobs/Wraith.ts',
      ],
      digest: '3f14a5e730b1',
    },
  },
  'room.STATUE': {
    en: 'A row of statues and an animated statue guarding its weapon. Kill it to get the weapon.',
    'zh-Hans': '一排石像和一座守着武器的活化石像，打倒它拿到武器。',
    rules: {
      files: ['logic/levels/painters/StatuePainter.ts', 'logic/actors/mobs/Statue.ts'],
      digest: '40f57a67c2a6',
    },
  },
  'room.POOL': {
    en: 'A flooded room with piranhas and a prize on a pedestal at the far side.',
    'zh-Hans': '灌满水的房间，水里有食人鱼，远端台座上有奖品。',
    rules: { files: ['logic/levels/painters/PoolPainter.ts'], digest: '4f88f7e5993e' },
  },
  'room.RAT_KING': {
    en: 'The Rat King’s hoard of chests. One of them is a mimic.',
    'zh-Hans': '鼠王藏宝的房间，摆满箱子，其中一个是宝箱怪。',
    rules: {
      files: ['logic/levels/painters/RatKingPainter.ts', 'logic/levels/SewerBossLevel.ts'],
      digest: '5ba35d42e931',
    },
  },
  'room.WEAK_FLOOR': {
    en: 'Mostly chasm. Jumping or falling here usually drops you into a pit room on the next floor.',
    'zh-Hans': '大部分是深渊。从这里掉下去，通常会落进下一层的坑底房。',
    rules: {
      files: [
        'logic/levels/painters/WeakFloorPainter.ts',
        'logic/levels/features/Chasm.ts',
        'logic/levels/RegularLevel.ts',
      ],
      digest: 'b0696472d08c',
    },
  },
  'room.PIT': {
    en: 'Where you land after falling through a weak floor. The remains here hold the key out and some loot.',
    'zh-Hans': '从脆弱地板掉下来的落点。这里的遗骸里有出去的钥匙和一些物品。',
    rules: { files: ['logic/levels/painters/PitPainter.ts'], digest: 'fb2e3cc7eae2' },
  },
  'room.ALTAR': {
    en: 'A sacrificial fire. Feed it with kills made on or next to it until it gives its reward.',
    'zh-Hans': '一团献祭之火。让带着标记的角色死掉就算献祭，献够了给出奖励。',
    rules: {
      files: ['logic/levels/painters/AltarPainter.ts', 'logic/actors/blobs/SacrificialFire.ts'],
      digest: '5097b650f2bb',
    },
  },
  'door.LOCKED': {
    en: 'Locked door. This floor has its key: {key}.',
    'zh-Hans': '门上了锁，本层能找到钥匙：{key}。',
    rules: { files: ['logic/levels/RegularLevel.ts'], digest: '30ab0457bc80' },
  },
  'door.BARRICADE': {
    en: 'The doorway is barricaded or blocked by a bookshelf. Burn it; this floor has a {item}.',
    'zh-Hans': '门口被路障或书架堵住，要用火烧开。本层会有{item}。',
    rules: {
      files: ['logic/levels/painters/StoragePainter.ts', 'logic/levels/RegularLevel.ts'],
      digest: '0c818168207a',
    },
  },
  'door.HIDDEN': {
    en: 'The door is hidden. Search for it.',
    'zh-Hans': '门是暗门，要搜索才能发现。',
    rules: { files: ['logic/levels/painters/RatKingPainter.ts'], digest: '8612bc8af054' },
  },
  'door.PLAIN': {
    en: 'An ordinary door, sometimes hidden: {chance} depending on depth.',
    'zh-Hans': '普通的门，有时是暗门：概率 {chance}，越深越高。',
    rules: { files: ['logic/levels/RegularLevel.ts'], digest: '30ab0457bc80' },
  },
  provided: {
    en: 'This floor also has a {item}.',
    'zh-Hans': '本层另有{item}。',
    rules: {
      files: ['logic/levels/painters/PoolPainter.ts', 'logic/levels/painters/TrapsPainter.ts'],
      digest: '468f0c637346',
    },
  },
  vaultKey: {
    en: 'For the chests you also need the {key}, found on this floor.',
    'zh-Hans': '开箱子还需要{key}，在本层能找到。',
    rules: { files: ['logic/levels/painters/VaultPainter.ts'], digest: 'abbcc9572660' },
  },
  perRun: {
    en: 'Appears at least once in a game: {chance}.',
    'zh-Hans': '一局里至少出现一次：{chance}。',
  },
  floorsSeen: {
    en: 'Floors: {floors}. Chance on each of them: {chance}.',
    'zh-Hans': '出现在第 {floors} 层，每层 {chance}。',
  },
  contents: {
    en: 'Contents',
    'zh-Hans': '里面有什么',
  },
  kindColumn: {
    en: 'Kind',
    'zh-Hans': '种类',
  },
  inRoom: {
    en: 'In the room',
    'zh-Hans': '房间里有的概率',
  },
  'kind.weapons': {
    en: 'Weapons',
    'zh-Hans': '武器',
  },
  'kind.armor': {
    en: 'Armor',
    'zh-Hans': '护甲',
  },
  'kind.potions': {
    en: 'Potions',
    'zh-Hans': '药水',
  },
  'kind.scrolls': {
    en: 'Scrolls',
    'zh-Hans': '卷轴',
  },
  'kind.wands': {
    en: 'Wands',
    'zh-Hans': '法杖',
  },
  'kind.rings': {
    en: 'Rings',
    'zh-Hans': '戒指',
  },
  'kind.food': {
    en: 'Food and seeds',
    'zh-Hans': '食物和种子',
  },
  piles: {
    en: 'Piles of items: {count}.',
    'zh-Hans': '地上的物品堆数：{count}。',
  },
  creatures: {
    en: 'Inside:',
    'zh-Hans': '房间里的角色：',
  },
  count: {
    en: 'Number: {count}.',
    'zh-Hans': '数量：{count}。',
  },
  containers: {
    en: 'Containers:',
    'zh-Hans': '容器：',
  },
  'heap.CHEST': {
    en: 'Chest',
    'zh-Hans': '箱子',
  },
  'heap.MIMIC': {
    en: 'Mimic',
    'zh-Hans': '宝箱怪',
  },
  'heap.TOMB': {
    en: 'Tomb',
    'zh-Hans': '坟墓',
  },
  'heap.SKELETON': {
    en: 'Remains',
    'zh-Hans': '遗骸',
  },
  'heap.LOCKED_CHEST': {
    en: 'Locked chest',
    'zh-Hans': '上锁的箱子',
  },
  'heap.CRYSTAL_CHEST': {
    en: 'Crystal chests',
    'zh-Hans': '水晶箱',
  },
  'water.health': {
    en: 'Drinking: full health, poison, cripple, weakness and bleeding end, curses on worn items are lifted and hunger is gone. {vial} dropped in is filled.',
    'zh-Hans':
      '喝下：生命回满，中毒、残废、虚弱和流血解除，身上装备的诅咒解除，不再饥饿。扔进{vial}会装满。',
    rules: {
      files: ['logic/actors/blobs/WaterOfHealth.ts', 'logic/items/potions/PotionOfHealing.ts'],
      digest: '4f994ce9772d',
    },
  },
  'water.awareness': {
    en: 'Drinking: your items are identified, secrets on the floor are revealed and you sense items for {turns} turns. An item dropped in is identified.',
    'zh-Hans':
      '喝下：鉴定身上的物品，揭开本层的暗门和陷阱，并在 {turns} 回合内感知物品。扔进一件物品会把它鉴定。',
    rules: { files: ['logic/actors/blobs/WaterOfAwareness.ts'], digest: 'c4e58c60d35b' },
  },
  'water.transmutation': {
    en: 'Drinking: your hero is disguised for {turns} turns. An item dropped in changes into another of its kind: weapon, scroll, potion, ring, wand or seed. Upgrades are kept (a wand keeps no penalty).',
    'zh-Hans':
      '喝下：英雄换一身装扮，持续 {turns} 回合。扔进一件物品会换成同类的另一件：武器、卷轴、药水、戒指、法杖或种子。强化等级保留（法杖的负等级归零）。',
    rules: { files: ['logic/actors/blobs/WaterOfTransmutation.ts'], digest: 'ddf957a131c2' },
  },
  swapColumn: {
    en: 'Put in',
    'zh-Hans': '扔进',
  },
  resultColumn: {
    en: 'Get back',
    'zh-Hans': '得到',
  },
  swapNote: {
    en: '{sword} and thrown weapons do not change. {upgrade} and {enchant} turn into each other; {strength} turns into {might}.',
    'zh-Hans': '{sword}和投掷武器不会变化。{upgrade}和{enchant}互换，{strength}换成{might}。',
    rules: { files: ['logic/actors/blobs/WaterOfTransmutation.ts'], digest: 'ddf957a131c2' },
  },
  altarNeed: {
    en: 'Experience to offer',
    'zh-Hans': '需要献上的经验',
  },
  altarWorth: {
    en: 'Each monster sacrificed counts as {times} times its experience. Anything that steps into the fire is marked for {turns} turns, and while something stands in it the other monsters come over. Dying while marked counts, the hero too.',
    'zh-Hans':
      '每献上一只怪物，按它经验值的 {times} 倍计入。踩进火里的角色被标记 {turns} 回合；火里有角色时，别的怪物会赶过来。带着标记死掉就算献祭，英雄自己也算。',
    rules: { files: ['logic/actors/blobs/SacrificialFire.ts'], digest: 'e37c99392aae' },
  },
  altarReward: {
    en: 'Reward: {item}.',
    'zh-Hans': '奖励：{item}。',
    rules: { files: ['logic/actors/blobs/SacrificialFire.ts'], digest: 'e37c99392aae' },
  },
  torch: {
    en: 'A torch raises your view to {cells} tiles.',
    'zh-Hans': '点火把能让视野达到 {cells} 格。',
    rules: { files: ['logic/actors/buffs/Light.ts'], digest: '0f5fa02ff9f7' },
  },
  'door.OPEN': {
    en: 'An ordinary door, never hidden.',
    'zh-Hans': '普通的门，不会是暗门。',
    rules: { files: ['logic/levels/RegularLevel.ts'], digest: '30ab0457bc80' },
  },
  'door.NONE': {
    en: 'No door.',
    'zh-Hans': '没有门。',
    rules: { files: ['logic/levels/painters/AltarPainter.ts'], digest: '132a3d9745d1' },
  },
  questSure: {
    en: '{npc} appears on one of floors {floors}, once in a game.',
    'zh-Hans': '{npc}一局出现一次，在第 {floors} 层中的某一层。',
    rules: { files: ['logic/levels/Level.ts'], digest: '5089efb23f3c' },
  },
  questMostly: {
    en: '{npc} appears on at most one of floors {floors}; {chance} of games have one.',
    'zh-Hans': '{npc}最多在第 {floors} 层中的一层出现，{chance} 的局里有。',
    rules: { files: ['logic/levels/Level.ts'], digest: '5089efb23f3c' },
  },
  noSpawn: {
    en: 'This floor does not place the food and other items an ordinary floor is given. Any of them due here are lost.',
    'zh-Hans': '这一层不放普通楼层会分到的食物等物品，本该在这层出现的就没有了。',
    rules: { files: ['logic/levels/LastShopLevel.ts'], digest: '2bdd5b0189a9' },
  },
  floorsMostly: {
    en: 'Much more often on floors {floors}: {chance}.',
    'zh-Hans': '第 {floors} 层出现得多得多：{chance}。',
    rules: { files: ['logic/levels/RegularLevel.ts'], digest: '30ab0457bc80' },
  },
  goods: {
    en: 'Goods and prices are listed under each shop floor: {floors}.',
    'zh-Hans': '货物和价格见各商店层：{floors}。',
    rules: { files: ['logic/levels/painters/ShopPainter.ts'], digest: '0546eb970612' },
  },
  'from.fire': {
    en: 'Fire',
    'zh-Hans': '火',
  },
  'from.paralyticGas': {
    en: 'Paralytic gas',
    'zh-Hans': '麻痹气体',
  },
  'from.confusionGas': {
    en: 'Confusion gas',
    'zh-Hans': '迷乱气体',
  },
  'from.freezing': {
    en: 'Freezing',
    'zh-Hans': '冰冻',
  },
  'from.web': {
    en: 'Spider web',
    'zh-Hans': '蛛网',
  },
  'from.regrowth': {
    en: 'Regrowing vegetation',
    'zh-Hans': '再生的植被',
  },
  'from.foliage': {
    en: 'Sunlit garden',
    'zh-Hans': '阳光花园',
  },
  'from.sacrificialFire': {
    en: 'Sacrificial fire',
    'zh-Hans': '献祭之火',
  },
  'from.poisonTrap': {
    en: 'Poison dart trap',
    'zh-Hans': '毒镖陷阱',
  },
  'from.grippingTrap': {
    en: 'Gripping trap',
    'zh-Hans': '捕猎陷阱',
  },
  'from.chasm': {
    en: 'Falling into a chasm',
    'zh-Hans': '掉进深渊',
  },
  'from.highGrass': {
    en: 'Trampling tall grass',
    'zh-Hans': '踩过高草',
  },
  'from.wardenOnly': {
    en: 'Wardens only',
    'zh-Hans': '仅守望者',
  },
  'from.transmutationWell': {
    en: 'Well of Transmutation',
    'zh-Hans': '蜕变之泉',
  },
} satisfies Draft;
