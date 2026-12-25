## 偷袭和门 {#surprise}

<!-- rules: logic/actors/mobs/Mob.ts logic/actors/Char.ts logic/levels/Terrain.ts logic/levels/features/Door.ts logic/actors/mobs/AiState.ts | digest: 866d05b339da -->

{rules}

- 还没发现你的怪物不会闪避，打它一定命中（[偷袭](page:mechanics/combat#surprise)）。睡着的怪物也一样。
- 关着的门挡住视线。

{advice}

- 怪物追过来时，紧挨着关上的门等它：它开门进来的那一下还没看见你，你这一击[一定命中](page:mechanics/combat#surprise)；跑得快的（{actors.mobs.Crab}、{actors.mobs.Bat}）可能先看见你。
- 看到睡着的怪物，先从远处投掷：[没发现你的怪物不会闪避](page:mechanics/combat#surprise)。不戴{items.rings.RingOfShadows}、也没在飘浮或隐形时，走到身边它一定会醒；醒来花它一回合，第一下仍是你先打，只是它能闪避。

## 搜索 {#searching}

<!-- rules: logic/actors/hero/HeroSearch.ts | digest: 0ab999cbf7e3 -->

{rules}

- 隐藏门和隐藏陷阱要发现了才看得见。主动搜索一定发现身边的，走路时只是碰运气（[发现隐藏的东西](page:mechanics/levelling#noticing)）。

{advice}

- 路走不通时在死路和长墙边主动搜索：[身边的隐藏门一定能搜出来](page:mechanics/levelling#noticing)。

## 休息 {#resting}

<!-- rules: logic/actors/buffs/Regeneration.ts logic/actors/hero/Hero.ts logic/levels/Level.ts | digest: 4bab0e56b717 -->

{rules}

- 每过 {regen} 回合恢复一点生命，[挨饿时不恢复](page:mechanics/hunger#regeneration)。
- 休息到生命回满为止；看到新的敌人、受到伤害或开始挨饿时停下。
- 杀掉的怪物以后[会陆续补充](page:floors)。

{advice}

- 打完一仗，不挨饿就先休息回血再开下一扇门：[生命随时间恢复](page:mechanics/hunger#regeneration)。
- 不要没事长时间休息：时间照样走，[饥饿值会涨](page:mechanics/hunger#growth)，而食物有限。
- 一份{items.food.Food}约够 {food.turns} 回合，只够[自然回复](page:mechanics/hunger#regeneration) {food.heal} 点生命：缺得多时用治疗手段。

## 食物 {#food}

<!-- rules: logic/actors/buffs/Hunger.ts logic/items/food/Food.ts logic/levels/Level.ts logic/actors/hero/HeroActions.ts logic/levels/LastShopLevel.ts | digest: 20048eaab1e0 -->

{rules}

- {items.food.Food}减 {food.energy} 点饥饿值，饥饿值到 {hungry} 进入“饥饿”，到 {starving} 开始挨饿掉血（[各阶段](page:mechanics/hunger#stages)）。
- 首领层、最后一家商店那层和最底层没有食物，其余每层各有一份（[食物从哪里来](page:mechanics/hunger#food-sources)）。

{advice}

- 出现“饥饿”以后再吃：[饥饿值最低到零](page:mechanics/hunger#food)，吃早了多出的部分白费。
- 挨饿前一定要吃：挨饿时[不会自然恢复，还会掉血](page:mechanics/hunger#stages)。
- 少在两层之间来回跑：[每次走楼梯都增加饥饿值](page:mechanics/hunger#other-changes)。

## 试不认识的药剂 {#testing-potions}

<!-- rules: logic/items/potions/Potion.ts logic/actors/blobs/ToxicGas.ts logic/actors/buffs/Burning.ts logic/actors/mobs/npcs/Shopkeeper.ts logic/actors/blobs/Blob.ts logic/levels/Terrain.ts logic/items/potions/PotionOfStrength.ts | digest: b55a9d887b1c -->

{rules}

- {items.potions.PotionOfToxicGas}、{items.potions.PotionOfLiquidFlame}、{items.potions.PotionOfParalyticGas}喝下去会伤到或定住自己。认出以后再喝，游戏会先问一遍。
- 有几种扔出去就能认出来（[药剂怎样认出](page:mechanics/identification#potions)）。
- 毒气每回合的伤害[随层数增加](page:floors)。

{advice}

- 有卷轴要读的先读，再试药：喝到{items.potions.PotionOfLiquidFlame}，[背包里的卷轴可能被烧掉](entry:actors.buffs.Burning)。
- 喝之前周围不要有怪物，站在水里或紧挨着水喝：[着火进水就灭](entry:actors.buffs.Burning)。
- 旁边又有门更好：出毒气就出门走开，关着的门[挡住气体](page:floors)。两样不能兼得时选水。
- 麻痹时动不了，[闪避也会降低](page:mechanics/combat#accuracy-evasion)。
- 别在{actors.mobs.npcs.Shopkeeper}面前试药和卷轴：[他会带着货离开](entry:actors.mobs.npcs.Shopkeeper)。
- 认出{items.potions.PotionOfStrength}就喝掉：[力量永久提高](entry:items.potions.PotionOfStrength)。
- 想试就趁层数浅的时候试：[毒气越深越痛](page:floors)。
- 扔出去更安全，但只有[一部分能认出来](page:mechanics/identification#potions)，扔掉的{items.potions.PotionOfStrength}也就没了。

## 读不认识的卷轴 {#testing-scrolls}

<!-- rules: logic/items/scrolls/Scroll.ts logic/items/scrolls/ScrollOfChallenge.ts logic/items/scrolls/ScrollOfTeleportation.ts logic/items/scrolls/ScrollOfRemoveCurse.ts | digest: 89b9affad713 -->

{rules}

- 读了就能认出来。要选物品的卷轴会让你从身上穿戴的和背包里的物品中挑（[卷轴怎样认出](page:mechanics/identification#scrolls)）。
- {items.scrolls.ScrollOfChallenge}把整层的怪物都引过来；{items.scrolls.ScrollOfTeleportation}把你送到本层别的地方。
- [失明](entry:actors.buffs.Blindness)时读不了卷轴。

{advice}

- 读之前背包里带着没鉴定的或想升级的装备：[读出要选物品的卷轴时](page:mechanics/identification#scrolls)才用得上。
- 附近的怪物先清掉再读：读出{items.scrolls.ScrollOfChallenge}时[整层怪物都会过来](entry:items.scrolls.ScrollOfChallenge)。

## 诅咒装备 {#curses}

<!-- rules: logic/items/EquipableItem.ts logic/items/scrolls/ScrollOfRemoveCurse.ts logic/items/Item.ts | digest: c253a9e53ba2 -->

{rules}

- 受诅咒的武器、护甲和戒指[脱不下来](page:mechanics/identification#cursed)。随机生成的装备有一部分带诅咒（[找到的物品是几级](page:mechanics/identification#found-levels)）。

{advice}

- 不急用时，没鉴定的装备先别穿：[穿上才发现诅咒就脱不下来了](page:mechanics/identification#cursed)。
- 被诅咒装备卡住时先用{items.scrolls.ScrollOfRemoveCurse}。{items.scrolls.ScrollOfUpgrade}[也能解开](page:mechanics/identification#cursed)，但数量有限，只在这件本来就要长期用时才值得。

## 钥匙和特殊房间 {#rooms}

<!-- rules: logic/levels/painters/PoolPainter.ts logic/levels/painters/TrapsPainter.ts logic/levels/painters/StoragePainter.ts logic/levels/painters/VaultPainter.ts logic/actors/mobs/Piranha.ts | digest: 5df389d1fe4a -->

{rules}

- 锁着的房间所用的{items.keys.IronKey}生成在同一层。
- 有{rooms.STORAGE}、{rooms.TRAPS}、{rooms.POOL}的层，会生成对应的药剂：{items.potions.PotionOfLiquidFlame}、{items.potions.PotionOfLevitation}、{items.potions.PotionOfInvisibility}。

{advice}

- 看到锁着的门，先在本层找钥匙：[钥匙就在这一层](entry:items.keys.IronKey)。
- 这层有上面三种房间时，先别扔掉或乱喝本层捡到的不认识的药剂：[过房间要用的那一瓶也在这一层](entry:items.potions.PotionOfLiquidFlame)。
- 别站在门洞里打{actors.mobs.Piranha}：门里第一格就是水，它咬得到你。在门洞放一件东西让门关不上，退到门外一格再投掷：[它离不开水](entry:actors.mobs.Piranha)。

## 升级卷轴用在哪 {#upgrading}

<!-- rules: logic/Dungeon.ts logic/items/Item.ts logic/items/weapon/Weapon.ts logic/items/weapon/melee/MeleeWeapon.ts logic/items/armor/Armor.ts logic/items/scrolls/ScrollOfUpgrade.ts | digest: b25f54d176d2 -->

{rules}

- 开头这一区能生成几张{items.scrolls.ScrollOfUpgrade}不固定（[生成数量](entry:items.scrolls.ScrollOfUpgrade)）。
- 升级降低武器和护甲的力量需求；阶越高的武器，每升一级最大伤害加得越多（[物品升级](page:mechanics/levelling#upgrading)）。
- 升级过的装备[会磨损](page:mechanics/levelling#durability)，再升级会修好。
- 附魔武器或带刻印的护甲从 +{enchant.lose} 起，再升级[可能丢掉附魔](page:mechanics/levelling#enchantment-loss)。

{advice}

- 卷轴集中给打算长期用的高阶装备：[高阶装备每升一级加得多](page:mechanics/levelling#upgrading)。代价是[等级越高坏得越快](page:mechanics/levelling#durability)。
- 力量不够拿的装备，升级也能解决一部分：[每升一级力量需求降低](page:mechanics/levelling#upgrading)。
- 留一张时要在装备坏掉之前用：[升级能补耐久](page:mechanics/levelling#durability)，已经坏了的只修好、[不加等级](entry:items.scrolls.ScrollOfUpgrade)。
- 别的办法：升级过的{items.weapon.melee.ShortSword}重铸、合并[法杖](page:wands)、{actors.mobs.npcs.Blacksmith}[重铸](entry:actors.mobs.npcs.Blacksmith)（留两件同种装备）。

## 坟墓、遗骸、宝箱和雕像 {#dangers}

<!-- rules: logic/items/Heap.ts logic/actors/mobs/Wraith.ts logic/actors/mobs/Mimic.ts logic/actors/mobs/Statue.ts logic/actors/blobs/SacrificialFire.ts logic/levels/RegularLevel.ts | digest: f7cda25061dd -->

{rules}

- 打开坟墓会在你上下左右的空格招出{actors.mobs.Wraith}；有些宝箱是{actors.mobs.Mimic}。

{advice}

- 坟墓先留着，法杖的充能够一只{actors.mobs.Wraith}一发时再开，站在身边空格少的位置：[法杖不掷命中](page:mechanics/combat#attack-order)，近战很难打中它们。
- 翻遗骸前看好最近的门：里面有诅咒物品时[会冒出](page:mechanics/identification#cursed)一只{actors.mobs.Wraith}，退到门外紧挨着门等它，它进门时[必中](page:mechanics/combat#surprise)。
- 血少时别开宝箱：[可能是宝箱怪](entry:actors.mobs.Mimic)。
- 没准备好别打{actors.mobs.Statue}：[不受伤它就不动](entry:actors.mobs.Statue)，但看得见它时读{items.scrolls.ScrollOfTerror}或{items.scrolls.ScrollOfLullaby}也会让它动起来。
- 血少时别碰{rooms.ALTAR}的火：[它会引来怪物](entry:rooms.ALTAR)。

## 露珠瓶和上楼 {#dew-vial}

<!-- rules: logic/items/DewVial.ts logic/items/Dewdrop.ts logic/actors/hero/Hero.ts | digest: 969cc1d6d776 -->

{rules}

- 只有装满的{items.DewVial}会在你倒下时自动喝掉。瓶里越多，喝下去每一份回得越多。
- 生命已满时，走过{items.Dewdrop}会收进瓶里。
- 离开过的楼层原样保存，地上的东西还在。

{advice}

- 满血时顺路收露珠，快满了就留着：[满瓶才能救命](entry:items.DewVial)。
- 带不走或暂时不用的东西放原地，需要时再上楼拿：楼层会原样保存，只是走楼梯[要花饥饿值](page:mechanics/hunger#other-changes)。
