// 楼层页和房间页的新文字。句子里不写数字，数字用占位符从取数结果填。

import { altarDraft } from './altar-draft';
import { respawnDraft } from './respawn-draft';
import { trapDraft } from './trap-draft';
import type { Draft } from '../core/draft-format';

export const draft = {
  statsNote: {
    en: 'Room and whole-game figures come from {runs} generated games; a chance on a floor means at least one. They count items in rooms, on the ground and in shops, not monster drops, finds in tall grass or the weapon an animated statue holds.',
    'zh-Hans':
      '房间和整局的数据由生成 {runs} 局统计得到，某层的概率指这一层至少有一个。统计包含房间里、地上和商店里的物品，不含怪物掉落、踩高草所得和活化石像手里的武器。',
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
  bossFloor: {
    en: 'Boss floor: {boss}',
    'zh-Hans': '首领层：{boss}',
  },
  shopFloor: {
    en: 'There is a shop on this floor.',
    'zh-Hans': '本层有商店。',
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
    en: 'Monster count',
    'zh-Hans': '怪物数',
    rules: {
      files: ['logic/levels/Level.ts', 'logic/levels/RegularLevel.ts'],
      digest: '0f7cf4b42a24',
    },
  },
  variant: {
    en: 'A replacement monster turns into its rare variant with chance {chance}.',
    'zh-Hans': '补充出来的怪物换成稀有变种的概率是 {chance}。',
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
    en: 'Allotted by the generation rules. Random drops and shops are not counted.',
    'zh-Hans': '按生成规则分配，不算随机掉落和商店。',
    rules: { files: ['logic/levels/Level.ts', 'logic/Dungeon.ts'], digest: 'cd45cf462d23' },
  },
  food: {
    en: 'A ration or a pasty is generated here (gold instead in the “On diet” challenge).',
    'zh-Hans': '本层会生成一份口粮或馅饼（挑战「缩餐节食」里换成金币）。',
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
    en: 'Except on the first floor and boss floors, a floor has a {chance} chance of each special layout (never the chasm one right before a boss; on floor {depth} only the chasm one does anything):',
    'zh-Hans':
      '除第一层和首领层外，下面每种特殊地形各有 {chance} 的概率（首领层的前一层不会是深渊层；第 {depth} 层只有深渊层起作用）：',
  },
  view: {
    en: 'View distance',
    'zh-Hans': '视野半径',
    rules: {
      files: [
        'logic/levels/CavesLevel.ts',
        'logic/levels/HallsLevel.ts',
        'logic/levels/CavesBossLevel.ts',
      ],
      digest: 'e5bb1eaf0953',
    },
  },
  viewCells: {
    en: { one: '{n} tile', other: '{n} tiles' },
    'zh-Hans': '{n} 格',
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
    en: 'Also random potions ×{potions} and random scrolls ×{scrolls}. Unidentified: potion {potion}, scroll {scroll}. Once identified the price depends on the kind: potions {potionKnown}, scrolls {scrollKnown}.',
    'zh-Hans':
      '另有随机药剂 {potions} 瓶、随机卷轴 {scrolls} 张。没认出时药剂 {potion}、卷轴 {scroll} 金币；认出后按种类定价：药剂 {potionKnown}，卷轴 {scrollKnown}。',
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
  ...trapDraft,
  'trap.FireTrap': {
    en: 'Starts a fire. Anyone in it burns for up to {turns} turns.',
    'zh-Hans': '点起火。站在火里的角色燃烧最多 {turns} 回合。',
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
    en: 'Summons monsters around the trap: {counts}. Does nothing on boss floors.',
    'zh-Hans': '在陷阱周围召来怪物：{counts}。首领层不起作用。',
    rules: { files: ['logic/levels/traps/SummoningTrap.ts'], digest: '09c901157ec8' },
  },
  gasNote: {
    en: 'By floor: toxic gas damage per turn (for a warrior whose level equals the depth), poison turns, and bleeding without armor.',
    'zh-Hans': '按层数：毒气每回合伤害（按等级等于层数的战士算）、中毒回合、不穿甲时的流血强度。',
    rules: {
      files: [
        'logic/actors/blobs/ToxicGas.ts',
        'logic/levels/traps/PoisonTrap.ts',
        'logic/levels/traps/GrippingTrap.ts',
      ],
      digest: '0021b50d6746',
    },
  },
  chasm: {
    en: 'A hero who falls lands on the next floor, loses {share} of maximum health and is crippled. Falling monsters are simply gone.',
    'zh-Hans': '英雄掉下去会到下一层，扣掉生命上限的 {share}，并残废。怪物掉下去就消失了。',
    rules: { files: ['logic/levels/features/Chasm.ts'], digest: 'bfa71f0e2e1c' },
  },
  highGrass: {
    en: 'Turns into grass when someone walks on it or an item lands on it. Chance of a seed: {seed}; of a dewdrop: {dew}. {ring} raises both; a negative one stops them, and so does the “Barren land” challenge. The warden also gets barkskin here.',
    'zh-Hans':
      '有角色走过或有东西落上去就变成草地。出种子的概率 {seed}，出露珠的概率 {dew}。{ring}会提高这两个概率；等级为负或开了挑战「荒芜之地」时什么也不出。守望者踩上去还会得到树皮护甲。',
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
    en: 'Gold around a statue. In {chest} of treasuries it is in chests, and then one of them is always a mimic.',
    'zh-Hans': '雕像周围堆着金币。{chest} 的宝库把金币装在箱子里，这时其中一个一定是宝箱怪。',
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
    'zh-Hans': '一口炼金釜和几瓶药剂。',
    rules: { files: ['logic/levels/painters/LaboratoryPainter.ts'], digest: '5ba472a9658c' },
  },
  'room.VAULT': {
    en: 'A wand or a ring. On a pedestal, in a locked chest, or a choice of one of two crystal chests: {each} each.',
    'zh-Hans': '一根法杖或一枚戒指。放在台座上、锁在箱子里、两个水晶箱二选一，概率各 {each}。',
    rules: {
      files: ['logic/levels/painters/VaultPainter.ts', 'logic/items/Heap.ts'],
      digest: 'd012fcd1ac99',
    },
  },
  'room.TRAPS': {
    en: 'Between you and the prize: toxic gas traps ({toxic}), paralytic gas traps ({paralytic}) or a chasm ({chasm}); on the floor before a boss the chasm is replaced by summoning traps. The prize is in a chest with chance {chest}.',
    'zh-Hans':
      '门和奖品之间是毒气陷阱（{toxic}）、麻痹陷阱（{paralytic}）或深渊（{chasm}）；首领层的前一层，深渊换成召唤陷阱。奖品有 {chest} 装在箱子里。',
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
    en: 'Tall grass. {jar} of gardens hold {honeypot}, the rest have plants of {sungrass}.',
    'zh-Hans': '长满高草。{jar} 的花圃里有{honeypot}，其余种有{sungrass}。',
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
    en: 'A flooded room with piranhas and a prize on a pedestal at the far side, in a chest with chance {chest}.',
    'zh-Hans': '灌满水的房间，水里有食人鱼，远端台座上有奖品，有 {chest} 装在箱子里。',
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
    en: 'About half chasm. Jumping or falling here usually drops you into a pit room on the next floor.',
    'zh-Hans': '大约一半是深渊。从这里掉下去，通常会落进下一层的坑底房。',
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
    en: 'Where you land after falling through a weak floor. The remains hold the key and some loot; if anything among it is cursed, a wraith comes out.',
    'zh-Hans': '从脆弱地板掉下来的落点。遗骸里有钥匙和一些物品；里面有诅咒物品时会冒出怨灵。',
    rules: {
      files: ['logic/levels/painters/PitPainter.ts', 'logic/items/Heap.ts'],
      digest: 'e9b4366d013e',
    },
  },
  'room.ALTAR': {
    en: 'A sacrificial fire on a platform surrounded by chasm (tall grass on the floor before a boss). A creature that steps into the fire is marked; dying while marked is a sacrifice. Enough of them earn a reward.',
    'zh-Hans':
      '献祭之火在一座平台上，四周是深渊（首领层的前一层是高草）。踩进火里的角色带上标记，带着标记死掉就算献祭，献够了给出奖励。',
    rules: {
      files: ['logic/levels/painters/AltarPainter.ts', 'logic/actors/blobs/SacrificialFire.ts'],
      digest: '5097b650f2bb',
    },
  },
  'door.LOCKED': {
    en: 'Locked door.',
    'zh-Hans': '门上了锁。',
    rules: { files: ['logic/levels/RegularLevel.ts'], digest: '30ab0457bc80' },
  },
  'door.BARRICADE': {
    en: 'Barricaded door.',
    'zh-Hans': '门口被路障或书架堵住。',
    rules: {
      files: ['logic/levels/painters/StoragePainter.ts', 'logic/levels/RegularLevel.ts'],
      digest: '0c818168207a',
    },
  },
  'door.HIDDEN': {
    en: 'Hidden door; search to find it.',
    'zh-Hans': '暗门，要搜索才能发现。',
    rules: { files: ['logic/levels/painters/RatKingPainter.ts'], digest: '8612bc8af054' },
  },
  'door.PLAIN': {
    en: 'Ordinary door, possibly hidden.',
    'zh-Hans': '普通的门，可能是暗门。',
    rules: {
      files: [
        'logic/levels/RegularLevel.ts',
        'logic/levels/Room.ts',
        'logic/levels/LastShopLevel.ts',
      ],
      digest: '47b06a9d8abe',
    },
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
  floorsSeen: {
    en: 'Floors {floors}, {chance} each; at least once in a game {game}.',
    'zh-Hans': '第 {floors} 层，每层 {chance}；一局里至少出现一次 {game}。',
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
    'zh-Hans': '药剂',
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
    en: 'Food',
    'zh-Hans': '食物',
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
    en: 'Drinking: the weapon, armor and rings you wear are identified, you learn which carried items are cursed, secrets on the floor are revealed and you sense items for {turns} turns. An item dropped in is identified.',
    'zh-Hans':
      '喝下：鉴定身上穿戴的武器、护甲和戒指，看出背包里的东西有没有诅咒，揭开本层的暗门和陷阱，并在 {turns} 回合内感知物品。扔进一件物品会把它鉴定。',
    rules: {
      files: ['logic/actors/blobs/WaterOfAwareness.ts', 'logic/actors/hero/Belongings.ts'],
      digest: 'bca9baf9f7aa',
    },
  },
  'water.transmutation': {
    en: 'Drinking: your hero is disguised for {turns} turns. An item dropped in changes into another of its kind: weapon, scroll, potion, ring, wand or seed. Upgrades are kept (a wand keeps no penalty).',
    'zh-Hans':
      '喝下：英雄换一身装扮，持续 {turns} 回合。扔进一件物品会换成同类的另一件：武器、卷轴、药剂、戒指、法杖或种子。强化等级保留（法杖的负等级归零）。',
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
    en: 'Each monster sacrificed counts as {times} times its experience. Once your level is too high for it to give you experience, it counts nothing. The mark lasts {turns} turns and is renewed while you stay in the fire, and while something stands in the fire the other monsters come over. The hero counts too.',
    'zh-Hans':
      '每献上一只怪物，按它经验值的 {times} 倍计入；你的等级高到它不再给经验时，献上也不计。标记持续 {turns} 回合，还站在火里就一直续着；火里有角色时，别的怪物会赶过来。英雄自己死在标记里也算。',
    rules: {
      files: ['logic/actors/blobs/SacrificialFire.ts', 'logic/actors/mobs/Mob.ts'],
      digest: 'e89abc634535',
    },
  },
  altarReward: {
    en: 'Reward: {item}.',
    'zh-Hans': '奖励：{item}。',
    rules: { files: ['logic/actors/blobs/SacrificialFire.ts'], digest: 'e37c99392aae' },
  },
  ...altarDraft,
  ...respawnDraft,
  torch: {
    en: 'A lit torch raises your view to at least {cells} tiles.',
    'zh-Hans': '点火把后视野至少有 {cells} 格。',
    rules: { files: ['logic/actors/buffs/Light.ts'], digest: '0f5fa02ff9f7' },
  },
  usualView: {
    en: 'Without the “{challenge}” challenge, the view distance is {cells} tiles on most floors; floors where it is shorter say so.',
    'zh-Hans':
      '不开挑战「{challenge}」时，多数楼层的视野半径是 {cells} 格；更短的楼层在条目里写明。',
    rules: { files: ['logic/levels/Level.ts'], digest: '5089efb23f3c' },
  },
  'door.OPEN': {
    en: 'Ordinary door, never hidden.',
    'zh-Hans': '普通的门，不会是暗门。',
    rules: { files: ['logic/levels/RegularLevel.ts'], digest: '30ab0457bc80' },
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
    en: 'Far more common on floors {floors}: {chance}.',
    'zh-Hans': '第 {floors} 层常见得多：{chance}。',
    rules: { files: ['logic/levels/RegularLevel.ts'], digest: '30ab0457bc80' },
  },
  goods: {
    en: 'Goods and prices are listed under each shop floor: {floors}.',
    'zh-Hans': '货物和价格见各商店层：{floors}。',
    rules: { files: ['logic/levels/painters/ShopPainter.ts'], digest: '0546eb970612' },
  },
  dewVial: {
    en: '{item}: exactly one per game, on one of floors {floors}.',
    'zh-Hans': '{item}：一局必有一个，在第 {floors} 层中的某一层。',
    rules: { files: ['logic/levels/SewerLevel.ts'], digest: '095058452f23' },
  },
  bossExit: {
    en: 'The exit is locked; the boss drops the {key} that opens it.',
    'zh-Hans': '出口锁着，首领掉落的{key}能打开它。',
    rules: {
      files: [
        'logic/actors/mobs/Goo.ts',
        'logic/actors/mobs/Tengu.ts',
        'logic/actors/mobs/DM300.ts',
        'logic/actors/mobs/King.ts',
        'logic/actors/mobs/Yog.ts',
      ],
      digest: '0de9f4d283ab',
    },
  },
  priceHead: {
    en: 'Price (unidentified / identified)',
    'zh-Hans': '商店价（没认出 / 认出后）',
    rules: { files: ['logic/items/trade.ts'], digest: '6adb75c3d0f2' },
  },
  'door.ALTAR': {
    en: 'A door only when an ordinary room is next to it ({chance}); it may be hidden.',
    'zh-Hans': '隔壁是普通房间时才有门（{chance}），可能是暗门。',
    rules: {
      files: [
        'logic/levels/painters/AltarPainter.ts',
        'logic/levels/Room.ts',
        'logic/levels/RegularLevel.ts',
      ],
      digest: 'eb0d7f001bf7',
    },
  },
  'door.PIT': {
    en: 'Locked from outside. The {key} is in the remains inside, for whoever fell in to get out.',
    'zh-Hans': '门从外面锁着。{key}在里面的遗骸里，是给掉下来的人出去用的。',
    rules: { files: ['logic/levels/painters/PitPainter.ts'], digest: 'fb2e3cc7eae2' },
  },
  mustHave: {
    en: 'Storage rooms, pits, trap rooms and pools may hold things the floor has to place (keys, food, potions of strength, scrolls of upgrade and so on); libraries only its scrolls, laboratories only its potions.',
    'zh-Hans':
      '储藏室、坑底房、陷阱房和水池房里可能是本层必放的东西（钥匙、食物、力量药剂、升级卷轴等）；图书馆只会抽到卷轴，实验室只会抽到药剂。',
    rules: {
      files: [
        'logic/levels/Level.ts',
        'logic/levels/painters/StoragePainter.ts',
        'logic/levels/painters/PitPainter.ts',
        'logic/levels/painters/TrapsPainter.ts',
        'logic/levels/painters/PoolPainter.ts',
        'logic/levels/painters/LibraryPainter.ts',
        'logic/levels/painters/LaboratoryPainter.ts',
      ],
      digest: '5788c2f6b4e4',
    },
  },
  shopPeople: {
    en: 'Inside: {keeper}; on floor {depth}, {imp}.',
    'zh-Hans': '房间里的角色：{keeper}；第 {depth} 层是{imp}。',
    rules: { files: ['logic/levels/painters/ShopPainter.ts'], digest: '0546eb970612' },
  },
  gardenShadows: {
    en: 'While no enemy is in sight, standing in the light gives {shadows}.',
    'zh-Hans': '看不见敌人时，站在光里会进入{shadows}状态。',
    rules: {
      files: ['logic/actors/blobs/Foliage.ts', 'logic/actors/buffs/Shadows.ts'],
      digest: '3a919d9ebb0e',
    },
  },
  rulesTitle: {
    en: 'Rules that apply to all of them',
    'zh-Hans': '通用规则',
  },
  floorsColumn: {
    en: 'Floors',
    'zh-Hans': '层数',
  },
  regionColumn: {
    en: 'Region',
    'zh-Hans': '区域',
  },
  totalsNote: {
    en: 'Average number of enchantment scrolls generated in each region, from the sampled games.',
    'zh-Hans': '每个区域平均生成几张注魔卷轴，取自统计。',
  },
  startNote: {
    en: 'The monster count is how many are there when you arrive, not counting special rooms. Killed ones are slowly replaced.',
    'zh-Hans': '怪物数指进入时有几只，不含特殊房间里的。杀掉以后会陆续补充。',
    rules: {
      files: ['logic/levels/Level.ts', 'logic/levels/RegularLevel.ts'],
      digest: '0f7cf4b42a24',
    },
  },
  variantNames: {
    en: 'Rare variants: {names}',
    'zh-Hans': '稀有变种：{names}',
  },
  trapFloors: {
    en: 'Floors: {floors}.',
    'zh-Hans': '出现在第 {floors} 层。',
    rules: { files: ['logic/levels/RegularLevel.ts'], digest: '30ab0457bc80' },
  },
  summonOne: {
    en: '{count} ({chance})',
    'zh-Hans': '{count} 只占 {chance}',
    rules: { files: ['logic/levels/traps/SummoningTrap.ts'], digest: '09c901157ec8' },
  },
  'rule.locked': {
    en: 'A locked door is opened with the {key} found on the same floor.',
    'zh-Hans': '上锁的门用本层能找到的{key}打开。',
    rules: {
      files: ['logic/levels/Level.ts', 'logic/levels/painters/ArmoryPainter.ts'],
      digest: 'b348bb167f5f',
    },
  },
  'rule.door': {
    en: 'Hidden door chance: none on floor {first}, {early} rising to {last} on floors {rising}, {later} from floor {fixed} on. The shop on floor {depth} never has one.',
    'zh-Hans':
      '暗门概率：第 {first} 层没有，第 {rising} 层从 {early} 升到 {last}，第 {fixed} 层起 {later}。第 {depth} 层的商店不会是暗门。',
    rules: {
      files: [
        'logic/levels/RegularLevel.ts',
        'logic/levels/Room.ts',
        'logic/levels/LastShopLevel.ts',
      ],
      digest: '47b06a9d8abe',
    },
  },
  'rule.barricade': {
    en: 'Barricades and bookshelves burn down: {item} is placed on the same floor.',
    'zh-Hans': '路障和书架要用火烧开，本层会有{item}。',
    rules: { files: ['logic/levels/painters/StoragePainter.ts'], digest: '43ee154cee00' },
  },
  usualFloors: {
    en: 'Unless a room says otherwise, it can appear on floors {floors}.',
    'zh-Hans': '房间里没另外写层数的，可能出现在第 {floors} 层。',
    rules: { files: ['logic/levels/RegularLevel.ts'], digest: '30ab0457bc80' },
  },
  floorsUsual: {
    en: 'Chance per floor {chance}; at least once in a game {game}.',
    'zh-Hans': '每层 {chance}；一局里至少出现一次 {game}。',
  },
  quantity: {
    en: 'Count',
    'zh-Hans': '件数',
  },
  'from.fireTrap': {
    en: 'Fire trap',
    'zh-Hans': '火焰陷阱',
  },
  'from.paralyticTrap': {
    en: 'Paralytic gas trap',
    'zh-Hans': '麻痹陷阱',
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
    en: 'The light of a garden',
    'zh-Hans': '静谧花圃的光',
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
