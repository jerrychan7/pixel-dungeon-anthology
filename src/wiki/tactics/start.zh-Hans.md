## 偷袭和门 {#surprise}

<!-- rules: logic/actors/mobs/Mob.ts logic/actors/Char.ts logic/levels/Terrain.ts logic/levels/features/Door.ts | digest: b7f53ffc75df -->

**【规则】**

- 还没发现你的怪物不会闪避，打它一定命中（[偷袭](page:mechanics/combat#surprise)）。睡着的怪物也一样。
- 关着的门挡住视线。

**【建议】**

- 怪物追过来时，隔着关上的门等它：它开门进来的那一下还没看见你，你这一击[一定命中](page:mechanics/combat#surprise)。
- 看到睡着的怪物，走到身边直接打第一下：[没发现你的怪物不会闪避](page:mechanics/combat#surprise)。

## 搜索 {#searching}

<!-- rules: logic/actors/hero/HeroSearch.ts | digest: 1c3a2469df42 -->

**【规则】**

- 暗门和隐藏陷阱要发现了才看得见。主动搜索一定发现身边的，走路时只是碰运气（[发现隐藏的东西](page:mechanics/levelling#noticing)）。

**【建议】**

- 路走不通时在死路和长墙边主动搜索：[身边的暗门一定能搜出来](page:mechanics/levelling#noticing)。
- 不要每走一步都搜：搜索要花时间，[饥饿值照样增长](page:mechanics/hunger#growth)。

## 休息 {#resting}

<!-- rules: logic/actors/buffs/Regeneration.ts logic/actors/hero/Hero.ts logic/levels/Level.ts | digest: 4bab0e56b717 -->

**【规则】**

- 每过 {regen} 回合恢复一点生命，[挨饿时不恢复](page:mechanics/hunger#regeneration)。
- 休息到生命回满为止；看到新的敌人、受到伤害或开始挨饿时停下。
- 杀掉的怪物以后[会陆续补充](page:floors)。

**【建议】**

- 打完一仗，不挨饿就先休息回血再开下一扇门：[生命随时间恢复](page:mechanics/hunger#regeneration)。
- 不要没事长时间休息：时间照样走，[饥饿值会涨](page:mechanics/hunger#growth)，而食物有限。

## 食物 {#food}

<!-- rules: logic/actors/buffs/Hunger.ts logic/items/food/Food.ts logic/levels/Level.ts logic/actors/hero/HeroActions.ts | digest: fd96f2c9c63d -->

**【规则】**

- {items.food.Food}减 {food.energy} 点饥饿值，饥饿值到 {hungry} 进入“饥饿”，到 {starving} 开始挨饿掉血（[各阶段](page:mechanics/hunger#stages)）。
- 除首领层外，每层生成一份食物（[食物从哪里来](page:mechanics/hunger#food-sources)）。

**【建议】**

- 出现“饥饿”以后再吃：[饥饿值最低到零](page:mechanics/hunger#food)，吃早了多出的部分白费。
- 挨饿前一定要吃：挨饿时[不会自然恢复，还会掉血](page:mechanics/hunger#stages)。
- 少在两层之间来回跑：[每次走楼梯都增加饥饿值](page:mechanics/hunger#other-changes)。

## 试不认识的药剂 {#testing-potions}

<!-- rules: logic/items/potions/Potion.ts logic/actors/blobs/ToxicGas.ts logic/actors/buffs/Burning.ts | digest: a3a9f0845b44 -->

**【规则】**

- {items.potions.PotionOfToxicGas}、{items.potions.PotionOfLiquidFlame}、{items.potions.PotionOfParalyticGas}喝下去会伤到或定住自己。认识以后再喝，游戏会先问一遍。
- 有几种扔出去就能认出来（[药剂怎样认出](page:mechanics/identification#potions)）。
- 毒气每回合的伤害[随层数增加](page:floors)。

**【建议】**

- 喝之前周围不要有怪物，并站在水边或水里：着火时[进水就灭](entry:actors.buffs.Burning)，麻痹时动不了，[闪避也会降低](page:mechanics/combat#accuracy-evasion)。
- 喝出毒气马上走开：[每回合都掉血](page:floors)。
- 想试就趁层数浅的时候试：[毒气越深越痛](page:floors)。
- 扔出去更安全，但只有[一部分能认出来](page:mechanics/identification#potions)，扔掉的{items.potions.PotionOfStrength}也就没了。

## 读不认识的卷轴 {#testing-scrolls}

<!-- rules: logic/items/scrolls/Scroll.ts logic/items/scrolls/ScrollOfChallenge.ts logic/items/scrolls/ScrollOfTeleportation.ts logic/items/scrolls/ScrollOfRemoveCurse.ts | digest: 89b9affad713 -->

**【规则】**

- 读了就能认出来。要选物品的卷轴会让你从背包里挑（[卷轴怎样认出](page:mechanics/identification#scrolls)）。
- {items.scrolls.ScrollOfChallenge}把整层的怪物都引过来；{items.scrolls.ScrollOfTeleportation}把你送到本层别的地方。
- {actors.buffs.Blindness}时读不了卷轴。

**【建议】**

- 读之前背包里带着没鉴定的或想升级的装备：[读出要选物品的卷轴时](page:mechanics/identification#scrolls)才用得上。
- 受诅咒或没鉴定的装备读之前放在身上或背包里，不要装在小包里：{items.scrolls.ScrollOfRemoveCurse}[只处理身上和背包](page:mechanics/identification#cursed)。
- 附近的怪物先清掉再读：读出{items.scrolls.ScrollOfChallenge}时[整层怪物都会过来](entry:items.scrolls.ScrollOfChallenge)。

## 诅咒装备 {#curses}

<!-- rules: logic/items/EquipableItem.ts logic/items/scrolls/ScrollOfRemoveCurse.ts logic/items/Item.ts | digest: c253a9e53ba2 -->

**【规则】**

- 受诅咒的武器、护甲和戒指[脱不下来](page:mechanics/identification#cursed)。随机生成的装备有一部分带诅咒（[找到的物品是几级](page:mechanics/identification#found-levels)）。

**【建议】**

- 不急用时，没鉴定的装备先别穿：[穿上才发现诅咒就脱不下来了](page:mechanics/identification#cursed)。
- 被诅咒装备卡住时，用{items.scrolls.ScrollOfRemoveCurse}或{items.scrolls.ScrollOfUpgrade}：[两种都能解开](page:mechanics/identification#cursed)。

## 钥匙和特殊房间 {#rooms}

<!-- rules: logic/levels/painters/PoolPainter.ts logic/levels/painters/TrapsPainter.ts logic/levels/painters/StoragePainter.ts logic/levels/painters/VaultPainter.ts logic/actors/mobs/Piranha.ts | digest: 5df389d1fe4a -->

**【规则】**

- 锁着的房间所用的{items.keys.IronKey}生成在同一层。
- 有{rooms.STORAGE}、{rooms.TRAPS}、{rooms.POOL}的层，会生成对应的药剂：{items.potions.PotionOfLiquidFlame}、{items.potions.PotionOfLevitation}、{items.potions.PotionOfInvisibility}。

**【建议】**

- 看到锁着的门，先在本层找钥匙：[钥匙就在这一层](entry:items.keys.IronKey)。
- 这层有上面三种房间时，先别扔掉或乱喝本层捡到的不认识的药剂：[过房间要用的那一瓶也在这一层](entry:items.potions.PotionOfLiquidFlame)。
- 有远程手段就从门口打{actors.mobs.Piranha}：[它离不开水](entry:actors.mobs.Piranha)，追不上岸。

## 升级卷轴用在哪 {#upgrading}

<!-- rules: logic/Dungeon.ts logic/items/Item.ts logic/items/weapon/Weapon.ts logic/items/weapon/melee/MeleeWeapon.ts logic/items/armor/Armor.ts | digest: 118511e35c57 -->

**【规则】**

- 开头这一区能生成几张{items.scrolls.ScrollOfUpgrade}不固定（[生成数量](entry:items.scrolls.ScrollOfUpgrade)）。
- 升级降低武器和护甲的力量要求；阶越高的武器，每升一级最大伤害加得越多（[强化物品](page:mechanics/levelling#upgrading)）。
- 升级过的装备[会磨损](page:mechanics/levelling#durability)，再升级会修好。
- 附魔武器或带刻印的护甲在 +{enchant.safe} 以上时，再升级[可能丢掉附魔](page:mechanics/levelling#enchantment-loss)。

**【建议】**

- 卷轴集中给打算长期用的高阶装备：[高阶装备每升一级加得多](page:mechanics/levelling#upgrading)。
- 力量不够拿的装备，升级也能解决一部分：[每升一级力量要求降低](page:mechanics/levelling#upgrading)。
- 手上留得住的话留一张：装备快坏时[升级能修好](page:mechanics/levelling#durability)。

## 露水瓶和上楼 {#dew-vial}

<!-- rules: logic/items/DewVial.ts logic/items/Dewdrop.ts logic/actors/hero/Hero.ts | digest: 969cc1d6d776 -->

**【规则】**

- 只有装满的{items.DewVial}会在你倒下时自动喝掉。瓶里越多，喝下去每一份回得越多。
- 生命已满时，走过{items.Dewdrop}会收进瓶里。
- 离开过的楼层原样保存，地上的东西还在。

**【建议】**

- 满血时顺路收露水，快满了就留着：[满瓶才能救命](entry:items.DewVial)。
- 带不走或暂时不用的东西放原地，需要时再上楼拿：[楼层会保存](page:floors)，只是走楼梯[要花饥饿值](page:mechanics/hunger#other-changes)。
