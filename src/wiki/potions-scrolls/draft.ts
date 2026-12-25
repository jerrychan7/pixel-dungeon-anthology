import type { Draft } from '../core/draft-format';

const rules = (digest: string, ...files: string[]) => ({ files, digest });
const POTION = 'logic/items/potions';
const SCROLL = 'logic/items/scrolls';

export const draft = {
  // 页面上的标签。
  potionLooks: { en: 'Possible looks', 'zh-Hans': '可能的外观' },
  scrollLooks: { en: 'Possible runes', 'zh-Hans': '可能的符文' },
  drinking: { en: 'Drinking', 'zh-Hans': '喝下' },
  throwing: { en: 'Thrown', 'zh-Hans': '扔出' },
  reading: { en: 'Reading', 'zh-Hans': '阅读' },
  where: { en: 'Where to get it', 'zh-Hans': '从哪里来' },
  randomChance: {
    en: 'Share of randomly generated potions: {chance}',
    'zh-Hans': '随机生成的药剂里占 {chance}',
  },
  randomScrollChance: {
    en: 'Share of randomly generated scrolls: {chance}',
    'zh-Hans': '随机生成的卷轴里占 {chance}',
  },
  notRandom: { en: 'Never generated at random.', 'zh-Hans': '不会随机生成。' },
  startKnown: {
    en: 'Identified from the start by: {classes}',
    'zh-Hans': '开局就认识它的职业：{classes}',
  },
  region: { en: 'Floors', 'zh-Hans': '层数' },
  count: { en: 'Number', 'zh-Hans': '数量' },
  average: { en: 'Average', 'zh-Hans': '平均' },
  quota: {
    en: 'Set aside for each region, counted over a whole run:',
    'zh-Hans': '整局里每个区域专门安排的数量：',
    rules: rules('cd45cf462d23', 'logic/Dungeon.ts', 'logic/levels/Level.ts'),
  },
  lost: {
    en: 'Floor {depth} never places what is set aside for it, so that share is gone.',
    'zh-Hans': '第 {depth} 层不摆放专门安排的物品，分给它的那一份就没有了。',
    rules: rules('f3500161227c', 'logic/levels/Level.ts', 'logic/levels/LastShopLevel.ts'),
  },
  inShop: {
    en: 'Every shop sells at least {n}.',
    'zh-Hans': '每家商店至少卖 {n} 份。',
    rules: rules('0546eb970612', 'logic/levels/painters/ShopPainter.ts'),
  },
  inRoom: {
    en: 'A floor with this room also has one of these: {room}',
    'zh-Hans': '有这种房间的楼层会另外放一瓶：{room}',
    rules: rules(
      '6b61f4aa5a54',
      'logic/levels/painters/StoragePainter.ts',
      'logic/levels/painters/PoolPainter.ts',
      'logic/levels/painters/TrapsPainter.ts',
    ),
  },
  brew: {
    en: '{pot}: {n} of these seeds give this potion with chance {chance}: {seed}',
    'zh-Hans': '{pot}：投入 {n} 颗这种种子，有 {chance} 的概率炼出它：{seed}',
    rules: rules('70845c6e347b', 'logic/items/Heap.ts'),
  },
  brewOne: {
    en: '{pot}: one of this seed with {others} other seeds gives this potion with chance {chance}: {seed}',
    'zh-Hans':
      '{pot}：放一颗这种种子，再用别的种子凑 {others} 颗，有 {chance} 的概率炼出它：{seed}',
    rules: rules('70845c6e347b', 'logic/items/Heap.ts'),
  },
  fromWell: {
    en: 'You get it by throwing this into a {well}: {from}',
    'zh-Hans': '把另一件东西扔进{well}能得到它，要扔的是：{from}',
    rules: rules('ddf957a131c2', 'logic/actors/blobs/WaterOfTransmutation.ts'),
  },
  fromAltar: {
    en: 'Reward for sacrificing enough creatures in this room: {room}',
    'zh-Hans': '在这种房间里献祭足够多的生物后给的奖励：{room}',
    rules: rules('e37c99392aae', 'logic/actors/blobs/SacrificialFire.ts'),
  },
  noHealing: {
    en: 'With the {challenge} challenge it is replaced by gold.',
    'zh-Hans': '开启挑战「{challenge}」时它会换成金币。',
    rules: rules('5089efb23f3c', 'logic/levels/Level.ts'),
  },

  // 药水页开头。
  potionRandom: {
    en: 'Which colour is which potion is shuffled every run. Until you know a potion, it goes by its colour.',
    'zh-Hans': '哪种颜色对应哪种药剂，每局都重新打乱。认出以前，药剂只按颜色称呼。',
    rules: rules('e0d0f20f503d', `${POTION}/Potion.ts`, 'logic/items/ItemStatusHandler.ts'),
  },
  potionUnknownPrice: {
    en: 'Every unidentified potion is worth the same:',
    'zh-Hans': '没认出的药剂价钱都一样：',
    rules: rules('2418b778fcb0', `${POTION}/Potion.ts`),
  },
  potionThrowRule: {
    en: 'A thrown potion breaks where it lands. It does not break in a well or a chasm. Throwing one at your own feet is the same as drinking it.',
    'zh-Hans': '扔出的药剂在落点摔碎；落进井里或深渊时不摔碎。往自己脚下扔和喝下去一样。',
    rules: rules('2418b778fcb0', `${POTION}/Potion.ts`),
  },
  potionAsk: {
    en: 'Once known, the game asks before you drink {harmful}, or throw {helpful}.',
    'zh-Hans': '认识以后，喝{harmful}之前，扔{helpful}之前，游戏会先问一句。',
    rules: rules('2418b778fcb0', `${POTION}/Potion.ts`),
  },
  potionWell: {
    en: 'A potion thrown into a {well} comes out as a different one. The exceptions: {strength} and {might} both come out as {might}.',
    'zh-Hans': '把药剂扔进{well}，会换成另一种药剂。例外：{strength}和{might}扔进去都得到{might}。',
    rules: rules('ddf957a131c2', 'logic/actors/blobs/WaterOfTransmutation.ts'),
  },

  // 每种药水。
  healDrink: {
    en: 'Restores all health and removes: {effects}',
    'zh-Hans': '生命回满，并解除：{effects}',
    rules: rules('4b02692d7209', `${POTION}/PotionOfHealing.ts`),
  },
  expDrink: {
    en: 'You gain {n} level.',
    'zh-Hans': '升 {n} 级。',
    rules: rules('e7147d02afe6', `${POTION}/PotionOfExperience.ts`),
  },
  strengthDrink: {
    en: 'Strength +{n}, for good.',
    'zh-Hans': '力量永久 +{n}。',
    rules: rules('f5fd51769fe2', `${POTION}/PotionOfStrength.ts`),
  },
  mightDrink: {
    en: 'Strength +{str} and maximum health +{hp}, for good.',
    'zh-Hans': '力量永久 +{str}，生命上限 +{hp}。',
    rules: rules('46fa22a633cc', `${POTION}/PotionOfMight.ts`),
  },
  buffDrink: {
    en: 'You get {effect} for {turns} turns.',
    'zh-Hans': '获得{effect}，持续 {turns} 回合。',
    rules: rules(
      '2d8cbe5f160a',
      `${POTION}/PotionOfInvisibility.ts`,
      `${POTION}/PotionOfLevitation.ts`,
      `${POTION}/PotionOfMindVision.ts`,
      `${POTION}/PotionOfPurity.ts`,
    ),
  },
  invisibilityEnds: {
    en: 'With an enemy in sight, attacking in melee, using a wand, reading a scroll or the leap of warrior armor ends it. Thrown weapons do not.',
    'zh-Hans': '视野里有敌人时，近战、用法杖、读卷轴、用战士护甲的跳跃会现身，投掷武器不会。',
    rules: rules(
      '1a9dfe7e1d9d',
      'logic/actors/buffs/Invisibility.ts',
      'logic/actors/hero/Hero.ts',
      'logic/items/wands/Wand.ts',
      'logic/items/armor/WarriorArmor.ts',
      'logic/items/weapon/missiles/MissileWeapon.ts',
    ),
  },
  noEffectThrown: {
    en: 'Thrown anywhere but your own feet, these just break, with no effect on anyone, and stay unidentified: {list}',
    'zh-Hans': '这些药剂扔到自己脚下以外只是摔碎，对谁都没有效果，也认不出：{list}',
    rules: rules('2418b778fcb0', `${POTION}/Potion.ts`),
  },
  breaksInSight: {
    en: 'Seeing one of these break identifies it: {list}',
    'zh-Hans': '看见这些药剂摔碎就认出来了：{list}',
    rules: rules(
      '123777d553dd',
      `${POTION}/PotionOfToxicGas.ts`,
      `${POTION}/PotionOfParalyticGas.ts`,
      `${POTION}/PotionOfLiquidFlame.ts`,
    ),
  },
  asDrunk: {
    en: 'Drinking one of these breaks it at your own feet: {list}',
    'zh-Hans': '这些药剂喝下去等于在自己脚下摔碎：{list}',
    rules: rules('2418b778fcb0', `${POTION}/Potion.ts`),
  },
  gasSpread: {
    en: 'Releases a cloud that spreads. In open ground it covers up to {tiles} tiles and is gone after about {turns} turns; walls change both.',
    'zh-Hans':
      '放出会扩散的气体。在空旷处最多盖住 {tiles} 格，约 {turns} 回合后散尽；有墙时会不一样。',
    rules: rules('af5dfb467baa', 'logic/actors/blobs/Blob.ts'),
  },
  toxicHurts: {
    en: 'Characters in the cloud, you included, take damage each turn unless immune. It grows with maximum health and depth:',
    'zh-Hans': '气体里的角色（包括你，免疫的除外）每回合受伤。生命上限越高、层数越深，伤害越高：',
    rules: rules('48604649739c', 'logic/actors/blobs/ToxicGas.ts'),
  },
  maxHealth: { en: 'Max health {n}', 'zh-Hans': '生命上限 {n}' },
  paralyses: {
    en: 'Characters in the cloud, you included, get {effect} unless immune, lasting {turns} turns after leaving it. Taking damage may end it early.',
    'zh-Hans':
      '气体里的角色（包括你，免疫的除外）陷入{effect}，离开气体后还持续 {turns} 回合。受到伤害时可能提前解除。',
    rules: rules('22f9d1e9f633', 'logic/actors/blobs/ParalyticGas.ts', 'logic/actors/Char.ts'),
  },
  gasesCancel: {
    en: 'Where they meet, the gas of {toxic} clears thinner gas of {paralytic}, and does not get thinner itself.',
    'zh-Hans': '{toxic}的气体会清掉比它稀的{paralytic}气体，自己不变淡。',
    rules: rules('48604649739c', 'logic/actors/blobs/ToxicGas.ts'),
  },
  flameBreaks: {
    en: 'Sets the tile on fire; with nothing to burn it lasts {turns} turns. Fire spreads to flammable things next to it, such as grass and doors.',
    'zh-Hans':
      '让落点烧起来；没有可烧的东西时持续 {turns} 回合。火会蔓延到旁边能烧的东西上，例如草和门。',
    rules: rules('bf1cfbd9f3d5', `${POTION}/PotionOfLiquidFlame.ts`, 'logic/actors/blobs/Fire.ts'),
  },
  burningDoes: {
    en: 'A character in the fire gets {effect} unless immune: {damage} damage a turn for up to {turns} turns. Water puts it out unless you are flying. While you burn, loose scrolls in your backpack can burn up.',
    'zh-Hans':
      '站在火里的角色（免疫的除外）会{effect}：每回合受 {damage} 点伤害，最多 {turns} 回合。没在飞行时走进水里就灭。你着火时，直接放在背包里的卷轴可能被烧掉。',
    rules: rules('16a48a47b4f8', 'logic/actors/buffs/Burning.ts'),
  },
  frostBreaks: {
    en: 'Freezes the tiles up to {reach} steps away, not through walls, and puts out fire there.',
    'zh-Hans': '冻结周围 {reach} 格以内（隔墙的不算），并扑灭那里的火。',
    rules: rules('907e48e06de2', `${POTION}/PotionOfFrost.ts`, 'logic/actors/blobs/Freezing.ts'),
  },
  frozenDoes: {
    en: 'Characters there, you included, get {effect} for {turns} turns unless immune, and cannot act. Any damage ends it. It also stops burning.',
    'zh-Hans':
      '范围里的角色（包括你，免疫的除外）陷入{effect} {turns} 回合，不能行动；受到任何伤害就解除。它还能灭掉身上的火。',
    rules: rules('a6ac8f92f9b4', 'logic/actors/buffs/Frost.ts', 'logic/actors/Char.ts'),
  },
  purityClears: {
    en: 'Removes the gas of {toxic} and {paralytic} up to {reach} steps away. It is identified only if there was gas to remove or you are within that range.',
    'zh-Hans':
      '清掉周围 {reach} 格以内{toxic}和{paralytic}的气体。只有清掉了气体，或者你在范围里，才认出它。',
    rules: rules('7d21624cca3f', `${POTION}/PotionOfPurity.ts`),
  },

  // 卷轴页开头。
  scrollRandom: {
    en: 'Which rune is which scroll is shuffled every run. {wipe} always looks the same.',
    'zh-Hans': '哪个符文对应哪种卷轴，每局都重新打乱。{wipe}的样子固定不变。',
    rules: rules('65ff8545193c', `${SCROLL}/Scroll.ts`, `${SCROLL}/ScrollOfWipeOut.ts`),
  },
  scrollUnknownPrice: {
    en: 'Every unidentified scroll is worth the same:',
    'zh-Hans': '没认出的卷轴价钱都一样：',
    rules: rules('bc093eb76a77', `${SCROLL}/Scroll.ts`),
  },
  scrollRule: {
    en: 'Reading takes a turn and identifies the scroll ({mirror} only if at least one {image} appears). You cannot read while blinded.',
    'zh-Hans':
      '读卷轴花一回合，读过就认识了（{mirror}要至少召出一个{image}才认识）。失明时不能读。',
    rules: rules('bc093eb76a77', `${SCROLL}/Scroll.ts`),
  },
  scrollBurns: {
    en: 'Scrolls lying loose on the ground burn in fire, except {wipe}. Scrolls inside a {holder} are safe when you burn.',
    'zh-Hans':
      '直接放在地上的卷轴碰到火会烧掉，{wipe}除外。放在{holder}里的卷轴，你着火时不会被烧掉。',
    rules: rules('f199b71d640c', 'logic/items/Heap.ts', 'logic/actors/buffs/Burning.ts'),
  },
  scrollChallenge: {
    en: 'With the {challenge} challenge, scrolls are replaced by gold, except {upgrade} and {wipe}.',
    'zh-Hans': '开启挑战「{challenge}」时，卷轴换成金币，{upgrade}和{wipe}除外。',
    rules: rules('5089efb23f3c', 'logic/levels/Level.ts'),
  },

  // 每种卷轴。
  identifyRead: {
    en: 'Choose one item to identify it.',
    'zh-Hans': '选一件物品，鉴定它。',
    rules: rules('29a9ca720fcf', `${SCROLL}/ScrollOfIdentify.ts`),
  },
  mappingRead: {
    en: 'Reveals the whole floor, including hidden doors and traps.',
    'zh-Hans': '显示整层地图，隐藏的门和陷阱也一起发现。',
    rules: rules('1d5263d8529a', `${SCROLL}/ScrollOfMagicMapping.ts`),
  },
  rechargeRead: {
    en: 'Fills the charges of every wand you carry.',
    'zh-Hans': '身上带的法杖全部充满。',
    rules: rules(
      'f550e32f5b07',
      `${SCROLL}/ScrollOfRecharging.ts`,
      'logic/actors/hero/Belongings.ts',
    ),
  },
  uncurseRead: {
    en: 'Lifts the curse from what you wear and what lies directly in your backpack (not inside its bags), and ends {effect}.',
    'zh-Hans': '解除身上穿戴的和直接放在背包里的物品的诅咒（收纳袋里面的不算），并解除{effect}。',
    rules: rules('37ae7a2dc168', `${SCROLL}/ScrollOfRemoveCurse.ts`),
  },
  teleportRead: {
    en: 'Moves you to a random place on this floor.',
    'zh-Hans': '把你传送到本层的随机位置。',
    rules: rules('14578557b3b8', `${SCROLL}/ScrollOfTeleportation.ts`),
  },
  teleportFails: {
    en: 'On these floors you do not move, and the scroll is used up anyway: {floors}',
    'zh-Hans': '这些楼层读了不会移动，卷轴照样用掉：{floors}',
    rules: rules(
      '561e35263d4e',
      'logic/levels/SewerBossLevel.ts',
      'logic/levels/PrisonBossLevel.ts',
      'logic/levels/CavesBossLevel.ts',
      'logic/levels/CityBossLevel.ts',
      'logic/levels/LastShopLevel.ts',
      'logic/levels/HallsBossLevel.ts',
      'logic/levels/LastLevel.ts',
      'logic/items/scrolls/ScrollOfTeleportation.ts',
    ),
  },
  challengeRead: {
    en: 'Monsters on the floor learn where you are and head there, and every {mimic} reveals itself. Monsters in view also get {effect} for as many turns as they are steps away from you.',
    'zh-Hans':
      '本层的怪物得知你的位置并赶来，{mimic}现出原形。视野里的怪物还会{effect}，回合数等于它离你的格数。',
    rules: rules('d8214ffb3c82', `${SCROLL}/ScrollOfChallenge.ts`),
  },
  terrorRead: {
    en: 'Monsters in view flee from you with {effect} for {turns} turns. Damage after the first turn ends it.',
    'zh-Hans': '视野里的怪物陷入{effect}、逃离你，持续 {turns} 回合。过了第一回合再受伤就会清醒。',
    rules: rules('b057da4f53a2', `${SCROLL}/ScrollOfTerror.ts`, 'logic/actors/buffs/Terror.ts'),
  },
  lullabyRead: {
    en: 'Monsters in view fall asleep until something wakes them.',
    'zh-Hans': '视野里的怪物睡着，直到被惊醒。',
    rules: rules('820fe7feea8f', `${SCROLL}/ScrollOfLullaby.ts`, 'logic/actors/buffs/Sleep.ts'),
  },
  psionicRead: {
    en: 'Monsters in view take damage and get {effect} for {target} turns. You also get it, for {hero} turns.',
    'zh-Hans': '视野里的怪物受到伤害并{effect} {target} 回合；你自己也会{effect} {hero} 回合。',
    rules: rules('7dc13c607238', `${SCROLL}/ScrollOfPsionicBlast.ts`),
  },
  psionicDamage: {
    en: 'Damage depends on the monster’s maximum health:',
    'zh-Hans': '伤害取决于怪物的生命上限：',
    rules: rules('7dc13c607238', `${SCROLL}/ScrollOfPsionicBlast.ts`),
  },
  mirrorRead: {
    en: 'Creates up to {images} of your {image} on free tiles next to you. They slide out from you one after another and fight monsters that they themselves can see.',
    'zh-Hans':
      '在你身边的空格最多召出 {images} 个{image}。它们从你身上一个接一个滑出来，攻击它们自己看得见的怪物。',
    rules: rules(
      '6a4d76cb9469',
      `${SCROLL}/ScrollOfMirrorImage.ts`,
      'logic/actors/mobs/npcs/MirrorImage.ts',
    ),
  },
  mirrorImage: {
    en: 'Each has {health} health and vanishes after one hit of its own. It keeps your accuracy, and one damage roll taken when it appeared. The gas of {toxic} and {burning} do not hurt it.',
    'zh-Hans':
      '每个只有 {health} 点生命，打中一次就消失。它用你的命中值，伤害在召出时掷一次定下。{toxic}的气体和{burning}伤不到它。',
    rules: rules('4b631dcfb00d', 'logic/actors/mobs/npcs/MirrorImage.ts'),
  },
  upgradeRead: {
    en: 'Choose an item: it gains {n} level and loses any curse. A broken item is repaired instead of gaining a level.',
    'zh-Hans': '选一件物品：强化 {n} 级并解除诅咒。已经损坏的物品只修好，不加等级。',
    rules: rules('b6acaf93d6f9', `${SCROLL}/ScrollOfUpgrade.ts`),
  },
  enchantRead: {
    en: 'Choose a weapon or armour: it gets a random enchantment or glyph, loses any curse and is repaired.',
    'zh-Hans': '选一件武器或护甲：获得随机附魔或刻印，解除诅咒并修好。',
    rules: rules('62c0a353676a', `${SCROLL}/ScrollOfEnchantment.ts`),
  },
  wipeRead: {
    en: 'Kills the creatures on the floor, except bosses. Quest givers and shopkeepers die too. Experience and drops follow the usual rules.',
    'zh-Hans': '杀死本层首领以外的生物，任务角色和店主也一起死掉。经验和掉落照平常的规则给。',
    rules: rules('b20af305f5a8', `${SCROLL}/ScrollOfWipeOut.ts`),
  },
  wipeShop: {
    en: 'Goods for sale become free, and every {mimic} chest becomes an ordinary pile.',
    'zh-Hans': '出售中的商品变成可以直接捡的东西，{mimic}变成普通的物品堆。',
    rules: rules('b20af305f5a8', `${SCROLL}/ScrollOfWipeOut.ts`),
  },
  wipeBurns: {
    en: 'Loose in your backpack while you burn: if the fire picks this scroll, it burns with chance {chance}.',
    'zh-Hans': '直接放在背包里时，如果你着火并且火烧到它，有 {chance} 的概率烧掉。',
    rules: rules('16a48a47b4f8', 'logic/actors/buffs/Burning.ts'),
  },
  wipeBag: {
    en: 'It goes into the {holder} like other scrolls, where your own burning cannot reach it.',
    'zh-Hans': '它和别的卷轴一样能放进{holder}，放进去以后你着火也烧不到。',
    rules: rules('40d3f73aa211', 'logic/items/bags/ScrollHolder.ts'),
  },
  shopkeeper: {
    en: 'Reading one of these with a {shopkeeper} in view makes them leave, and the goods are gone: {list}',
    'zh-Hans': '视野里有{shopkeeper}时读这些卷轴，店主会离开，商品一起消失：{list}',
    rules: rules('b61e96b4d44a', 'logic/actors/mobs/npcs/Shopkeeper.ts'),
  },
  unaffected: {
    en: 'Has no effect on: {list}',
    'zh-Hans': '对它们无效：{list}',
  },
  resisted: {
    en: 'May do less damage to: {list}',
    'zh-Hans': '对它们的伤害可能打折：{list}',
  },

  // 状态来源的条件。
  whenDrunk: { en: 'when drunk', 'zh-Hans': '喝下时' },
  inFrost: {
    en: 'within the freezing area',
    'zh-Hans': '在冻结范围里',
  },
  rageCondition: {
    en: 'monsters in view; turns equal the distance in steps',
    'zh-Hans': '视野里的怪物，回合数等于距离的格数',
  },
  onEnemies: { en: 'monsters in view', 'zh-Hans': '视野里的怪物' },
  onYou: { en: 'the reader', 'zh-Hans': '读卷轴的人自己' },
  prices: {
    en: 'Sells for {sell}. Shop price on floors {floors}: {prices}',
    'zh-Hans': '卖价 {sell}；商店价（第 {floors} 层）：{prices}',
  },
  pricesUnsold: {
    en: 'Sells for {sell}. Shops do not sell it.',
    'zh-Hans': '卖价 {sell}。商店不出售。',
    rules: rules('ea6a12696559', 'logic/levels/painters/ShopPainter.ts', 'content/item-chances.ts'),
  },
  immunityBlocks: {
    en: 'While immune, {gas} does not hurt you, and you do not get: {list}',
    'zh-Hans': '免疫期间{gas}伤不到你，也不会陷入：{list}',
    rules: rules('466b94ae905c', 'logic/actors/buffs/GasesImmunity.ts'),
  },
  images: {
    en: 'Your {image} in view is affected too by: {list}',
    'zh-Hans': '视野里你自己的{image}也会受这些卷轴影响：{list}',
    rules: rules('4b631dcfb00d', 'logic/actors/mobs/npcs/MirrorImage.ts'),
  },
  deaf: {
    en: 'These do not come: {list}',
    'zh-Hans': '这些不会赶来：{list}',
    rules: rules('f0b944b327cb', 'logic/actors/mobs/Statue.ts', 'logic/actors/mobs/Yog.ts'),
  },
  wipeSkeleton: {
    en: 'A {skeleton} still bursts when it dies and can hurt you.',
    'zh-Hans': '{skeleton}死时照样爆开，可能伤到你。',
    rules: rules('18f914149b15', 'logic/actors/mobs/Skeleton.ts'),
  },
  noneChance: {
    en: 'None at all',
    'zh-Hans': '一个也没有',
  },
  shopRandomPotions: {
    en: 'Every shop also sells {n} random potions.',
    'zh-Hans': '每家商店另外还卖 {n} 瓶随机药剂。',
    rules: rules('0546eb970612', 'logic/levels/painters/ShopPainter.ts'),
  },
  shopRandomScrolls: {
    en: 'Every shop also sells random scrolls: {n}',
    'zh-Hans': '每家商店另外还卖随机卷轴 {n} 张。',
    rules: rules('0546eb970612', 'logic/levels/painters/ShopPainter.ts'),
  },
  laboratory: {
    en: 'Potions lying in a {room}: {n}. Some may be ones set aside for that floor.',
    'zh-Hans': '{room}里放 {n} 瓶药剂，其中可能包括本层专门安排的药剂。',
    rules: rules('5ba472a9658c', 'logic/levels/painters/LaboratoryPainter.ts'),
  },
  library: {
    en: 'Scrolls lying in a {room}: {n}. Some may be ones set aside for that floor.',
    'zh-Hans': '{room}里放 {n} 张卷轴，其中可能包括本层专门安排的卷轴。',
    rules: rules('7628ee28fdc6', 'logic/levels/painters/LibraryPainter.ts'),
  },
  brewQuest: {
    en: '{seed} is what one of the {wandmaker} quests asks for: brew it and you cannot finish that quest.',
    'zh-Hans': '{seed}是{wandmaker}的一个任务要找的东西，炼掉就交不了那个任务。',
    rules: rules('3ad13178369a', 'logic/actors/mobs/npcs/Wandmaker.ts'),
  },
  brewMore: {
    en: 'Putting a stack of more than {n} seeds into the {pot} at once uses all of them for a single potion. The chance of a random potion is one in the number of seeds, so more seeds make the matching potion likelier.',
    'zh-Hans':
      '一次把超过 {n} 颗种子整叠放进{pot}，会全部用掉、只得一瓶药剂。炼出随机药剂的概率是种子颗数分之一，所以颗数越多，越容易得到和种子对应的药剂。',
    rules: rules('f8b41de7b92d', 'logic/items/Heap.ts', 'logic/items/Item.ts'),
  },
  foundNone: {
    en: 'There is none on floor {depth}.',
    'zh-Hans': '第 {depth} 层捡不到。',
    rules: rules('2bdd5b0189a9', 'logic/levels/LastShopLevel.ts'),
  },
  frozenElemental: {
    en: '{elemental} also takes {damage} damage at the moment of freezing.',
    'zh-Hans': '{elemental}被冻住时还会先受到 {damage} 点伤害。',
    rules: rules('58dce37357e6', 'logic/actors/mobs/Elemental.ts'),
  },
  pickRule: {
    en: 'These ask you to choose an item: {list}. If you give up choosing an unidentified one and confirm, the scroll is used up and the turn is spent. A known one goes back into your backpack and no turn passes.',
    'zh-Hans':
      '这些卷轴读了要选一件物品：{list}。还没认出时放弃选择并确认，卷轴就白白用掉，还花一回合；已经认识的放弃后退回背包，不花回合。',
    rules: rules('e86a8e329f68', 'logic/items/scrolls/InventoryScroll.ts'),
  },
  mindVisionRule: {
    en: 'While you have {effect}, every monster on the floor, and any {shopkeeper}, counts as in view for these: {list}',
    'zh-Hans': '{effect}期间，本层所有怪物和{shopkeeper}都算在视野里，这些卷轴会作用到全层：{list}',
    rules: rules('5089efb23f3c', 'logic/levels/Level.ts'),
  },
  rageMeans: {
    en: '{effect} does not stop them seeing: its only effect is that they no longer avoid traps and other dangerous tiles when moving.',
    'zh-Hans': '{effect}并不是看不见：唯一的作用是走路时不再避开陷阱这类危险的格子。',
    rules: rules('ed3b985b829a', 'logic/Dungeon.ts', 'logic/actors/buffs/Rage.ts'),
  },
  labFloors: {
    en: 'Floors {floors} often have a {room}.',
    'zh-Hans': '常有{room}的是第 {floors} 层。',
    rules: rules('30ab0457bc80', 'logic/levels/RegularLevel.ts'),
  },
  foundSplit: {
    en: 'About {lab} on ordinary floors that often have a laboratory, about {other} on other ordinary floors.',
    'zh-Hans': '常有实验室的普通层约 {lab}，其他普通层约 {other}。',
  },
  foundEven: {
    en: 'About {chance} on each ordinary floor.',
    'zh-Hans': '每个普通层约 {chance}。',
  },
  quotaFloorTitle: {
    en: 'Chance that a floor gets one of the set-aside copies:',
    'zh-Hans': '专门安排的那一份放在某一层的概率：',
  },
  upgradeMayStrip: {
    en: 'Upgrading an item that has an enchantment or glyph can strip it. Chances: {page}',
    'zh-Hans': '强化带附魔或刻印的物品可能把它抹掉，概率见：{page}',
    rules: rules('6c53d538a322', 'logic/items/weapon/Weapon.ts', 'logic/items/armor/Armor.ts'),
  },
  potionRulesTitle: {
    en: 'Rules for all potions',
    'zh-Hans': '药剂的通用规则',
  },
  scrollRulesTitle: {
    en: 'Rules for all scrolls',
    'zh-Hans': '卷轴的通用规则',
  },
  potionRiskTitle: {
    en: 'Drinking an unidentified potion',
    'zh-Hans': '喝没认出的药剂会发生什么',
  },
  scrollRiskTitle: {
    en: 'Reading an unidentified scroll',
    'zh-Hans': '读没认出的卷轴会发生什么',
  },
  riskWhat: {
    en: 'What happens',
    'zh-Hans': '会发生什么',
  },
  riskShare: {
    en: 'Share',
    'zh-Hans': '占比',
  },
  potionRiskNote: {
    en: 'Shares are among randomly generated potions; set-aside ones such as {strength} are not counted. Kinds you already know cannot be the unknown one, so the shares shift.',
    'zh-Hans':
      '占比按随机生成的药剂算，专门安排的（例如{strength}）不在内。已经认出的种类不会再是没认出的，剩下的占比会跟着变。',
  },
  scrollRiskNote: {
    en: 'Shares are among randomly generated scrolls; set-aside ones such as {upgrade} are not counted. Rows overlap. Kinds you already know cannot be the unknown one, so the shares shift.',
    'zh-Hans':
      '占比按随机生成的卷轴算，专门安排的（例如{upgrade}）不在内；几行之间有重叠。已经认出的种类不会再是没认出的，剩下的占比会跟着变。',
  },
  riskToxic: {
    en: 'Toxic gas at your feet: {potion}',
    'zh-Hans': '脚下冒出毒气：{potion}',
    rules: rules('a774bc6465c1', 'logic/items/potions/PotionOfToxicGas.ts'),
  },
  riskParalytic: {
    en: 'Paralytic gas at your feet: {potion}',
    'zh-Hans': '脚下冒出麻痹气体：{potion}',
    rules: rules('4388c00c45c0', 'logic/items/potions/PotionOfParalyticGas.ts'),
  },
  riskFlame: {
    en: 'You are set on fire: {potion}',
    'zh-Hans': '脚下起火：{potion}',
    rules: rules('cb5000913d93', 'logic/items/potions/PotionOfLiquidFlame.ts'),
  },
  riskFrost: {
    en: 'You are frozen: {potion}',
    'zh-Hans': '自己被冻住：{potion}',
    rules: rules('ae31e4e5aa9d', 'logic/items/potions/PotionOfFrost.ts'),
  },
  riskSafe: {
    en: 'Nothing harmful',
    'zh-Hans': '没有害处',
  },
  riskChallenge: {
    en: 'Monsters on the floor come for you: {scroll}',
    'zh-Hans': '本层怪物赶来找你：{scroll}',
    rules: rules('d8214ffb3c82', 'logic/items/scrolls/ScrollOfChallenge.ts'),
  },
  riskBlind: {
    en: 'You are blinded (monsters in view are hurt): {scroll}',
    'zh-Hans': '你自己失明（视野里的怪物受伤）：{scroll}',
    rules: rules('7dc13c607238', 'logic/items/scrolls/ScrollOfPsionicBlast.ts'),
  },
  riskTeleport: {
    en: 'You are moved elsewhere on the floor: {scroll}',
    'zh-Hans': '被传送到本层别处：{scroll}',
    rules: rules('14578557b3b8', 'logic/items/scrolls/ScrollOfTeleportation.ts'),
  },
  riskPick: {
    en: 'You must choose an item; giving up and confirming wastes it: {scroll}',
    'zh-Hans': '要选一件物品，放弃并确认就白白用掉：{scroll}',
    rules: rules('e86a8e329f68', 'logic/items/scrolls/InventoryScroll.ts'),
  },
  riskShop: {
    en: 'A shopkeeper in view leaves and the goods are gone: {scroll}',
    'zh-Hans': '视野里的店主离开，商品消失：{scroll}',
    rules: rules('b61e96b4d44a', 'logic/actors/mobs/npcs/Shopkeeper.ts'),
  },
  inGas: {
    en: 'within its gas',
    'zh-Hans': '在它放出的气体里',
  },
  inFire: {
    en: 'in the fire it starts',
    'zh-Hans': '在它点起的火里',
  },
  ordinaryFloors: {
    en: 'An ordinary floor is one that is neither a boss floor nor a floor with a shop.',
    'zh-Hans': '普通层指首领层和有商店的层以外的楼层。',
  },
  potionShopkeeper: {
    en: 'Breaking one of these on a {shopkeeper} makes them leave, and the goods are gone: {list}',
    'zh-Hans': '把这些药剂摔在{shopkeeper}身上，店主会离开，商品一起消失：{list}',
    rules: rules('b61e96b4d44a', 'logic/actors/mobs/npcs/Shopkeeper.ts'),
  },
} satisfies Draft;
