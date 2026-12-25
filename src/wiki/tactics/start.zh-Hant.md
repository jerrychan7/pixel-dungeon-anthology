<!-- en: f7bc77697729 -->
## 偷襲和門 {#surprise}

{rules}

- 沒發現你的怪物不會閃避：你的攻擊一定命中（[偷襲](page:mechanics/combat#surprise)）。睡著的怪物也一樣。
- 關著的門會擋住視線。

{advice}

- 怪物追你時，緊貼著關著的門等它：它穿過門時還沒看到你，所以你這一擊[一定命中](page:mechanics/combat#surprise)。速度快的（{actors.mobs.Crab}、{actors.mobs.Bat}）可能先看到你。
- 向睡著的怪物從遠處扔東西：[沒察覺的怪物不會閃避](page:mechanics/combat#surprise)。除非戴著{items.rings.RingOfShadows}、正在飄浮或隱形，否則走過去一定會吵醒它；醒來要花它一回合，所以仍是你先出手，但它能閃避了。

## 搜尋 {#searching}

{rules}

- 隱藏門和隱藏陷阱在被發現前看不見。主動搜尋一定能找出身邊的；路過能否發現則看運氣（[發現隱藏的東西](page:mechanics/levelling#noticing)）。

{advice}

- 在死路或長牆邊要搜尋：[身旁的隱藏門一定找得到](page:mechanics/levelling#noticing)。

## 休息 {#resting}

{rules}

- 每 {regen} 回合恢復一點生命，[但極度飢餓時不恢復](page:mechanics/hunger#regeneration)。
- 休息會持續到生命值全滿；出現新敵人、受到傷害或陷入極度飢餓時中止。
- 被殺死的怪物會[逐漸補充](page:floors)。

{advice}

- 戰鬥後如果沒有極度飢餓，先休息再開下一扇門：[生命值會隨時間恢復](page:mechanics/hunger#regeneration)。
- 不要休息得超過需要：時間照樣流逝，[飢餓值會增加](page:mechanics/hunger#growth)，而食物有限。
- 一份{items.food.Food}大約能撐 {food.turns} 回合，這段時間只夠[自然恢復](page:mechanics/hunger#regeneration) {food.heal} 點生命：失血很多時要用治療手段。

## 食物 {#food}

{rules}

- {items.food.Food}減少 {food.energy} 點飢餓值。飢餓值到 {hungry} 時你會飢餓；到 {starving} 時陷入極度飢餓並失去生命值（[各階段](page:mechanics/hunger#stages)）。
- 首領層、最後一家商店所在的樓層和最底層沒有食物；其他每層都有一份（[食物從哪裡來](page:mechanics/hunger#food-sources)）。

{advice}

- 餓了才吃，不要提前：[飢餓值不會低於零](page:mechanics/hunger#food)，吃早了會浪費一部分。
- 在極度飢餓之前就吃：極度飢餓的英雄[不會自然恢復，還會失去生命值](page:mechanics/hunger#stages)。
- 不要在樓層間來回跑：[每走一次樓梯都會增加飢餓值](page:mechanics/hunger#other-changes)。

## 試喝未知藥劑 {#testing-potions}

{rules}

- {items.potions.PotionOfToxicGas}、{items.potions.PotionOfLiquidFlame}和{items.potions.PotionOfParalyticGas}會傷害或定住喝下的人。一旦認得，喝之前遊戲會先詢問。
- 有些扔出去就能鑑定（[藥劑如何鑑定](page:mechanics/identification#potions)）。
- 毒氣[在越深的樓層傷害越高](page:floors)。

{advice}

- 打算讀的卷軸先讀完再試藥劑：{items.potions.PotionOfLiquidFlame}[可能燒掉背包裡的卷軸](entry:actors.buffs.Burning)。
- 在周圍沒有怪物時喝，站在水裡或緊挨著水：[水能滅火](entry:actors.buffs.Burning)。
- 附近有門也有幫助：如果是毒氣就走出去；關著的門[能擋住氣體](page:floors)。兩者不能兼得時選水。
- 麻痺時你無法移動，而且[閃避變差](page:mechanics/combat#accuracy-evasion)。
- 不要在{actors.mobs.npcs.Shopkeeper}面前試藥劑或卷軸：[他會帶著貨物離開](entry:actors.mobs.npcs.Shopkeeper)。
- 一認出{items.potions.PotionOfStrength}就喝掉：[力量是永久的](entry:items.potions.PotionOfStrength)。
- 早點試藥劑：[越往深處毒氣越痛](page:floors)。
- 扔出去比較安全，但[只有部分種類能這樣鑑定](page:mechanics/identification#potions)，而扔掉的{items.potions.PotionOfStrength}就沒了。

## 閱讀未知卷軸 {#testing-scrolls}

{rules}

- 閱讀卷軸就會鑑定它。作用於物品的卷軸讓你從身上裝備或攜帶的物品中選一件（[卷軸如何鑑定](page:mechanics/identification#scrolls)）。
- {items.scrolls.ScrollOfChallenge}把本層所有怪物引向你；{items.scrolls.ScrollOfTeleportation}把你送到本層別處。
- 處於[失明](entry:actors.buffs.Blindness)狀態時無法閱讀。

{advice}

- 閱讀時身上帶著未鑑定或想升級的裝備：[要選物品的卷軸](page:mechanics/identification#scrolls)有東西可選才有用。
- 先清掉附近的怪物：{items.scrolls.ScrollOfChallenge}[會召來整層的怪物](entry:items.scrolls.ScrollOfChallenge)。

## 受詛咒的裝備 {#curses}

{rules}

- 受詛咒的武器、護甲和戒指[無法脫下](page:mechanics/identification#cursed)。有些隨機生成的裝備受詛咒（[拾得物品的等級](page:mechanics/identification#found-levels)）。

{advice}

- 不急的話，不要穿戴未鑑定的裝備：[穿上才發現詛咒就脫不掉了](page:mechanics/identification#cursed)。
- 被受詛咒的物品卡住時，先用{items.scrolls.ScrollOfRemoveCurse}。{items.scrolls.ScrollOfUpgrade}[也能解開](page:mechanics/identification#cursed)，但數量很少：只值得用在打算長期保留的裝備上。

## 鑰匙和特殊房間 {#rooms}

{rules}

- 上鎖房間的{items.keys.IronKey}生成在同一層。
- 有{rooms.STORAGE}、{rooms.TRAPS}或{rooms.POOL}的樓層，也會生成對應的藥劑：{items.potions.PotionOfLiquidFlame}、{items.potions.PotionOfLevitation}或{items.potions.PotionOfInvisibility}。

{advice}

- 遇到鎖著的門，在本層找鑰匙：[它就在這一層](entry:items.keys.IronKey)。
- 在有這三種房間之一的樓層，不要丟掉或亂喝在該層找到的未知藥劑：[那個房間需要的藥劑就在其中](entry:items.potions.PotionOfLiquidFlame)。
- 不要在門口打{actors.mobs.Piranha}：門內第一格就是水，它能在那裡咬到你。在門口丟一件東西讓門保持開著，後退一格再投擲：[它離不開水](entry:actors.mobs.Piranha)。

## 升級卷軸用在哪裡 {#upgrading}

{rules}

- 第一個區域會給多少張{items.scrolls.ScrollOfUpgrade}並不固定（[出現數量](entry:items.scrolls.ScrollOfUpgrade)）。
- 升級會降低武器或護甲的力量需求；武器的階越高，每級增加的最高傷害越多（[物品升級](page:mechanics/levelling#upgrading)）。
- 升級過的裝備[會磨損](page:mechanics/levelling#durability)；再次升級可以修復它。
- 從 +{enchant.lose} 起，升級帶附魔的武器或帶刻印的護甲[可能讓魔法效果消失](page:mechanics/levelling#enchantment-loss)。

{advice}

- 把卷軸用在打算保留的高階裝備上：[它每升一級獲得的更多](page:mechanics/levelling#upgrading)。代價是[等級越高磨損越快](page:mechanics/levelling#durability)。
- 力量不足以使用的裝備，升級能幫上忙：[每升一級需求就降低](page:mechanics/levelling#upgrading)。
- 如果留著一張備用，要在裝備損壞前用掉：[升級能恢復耐久](page:mechanics/levelling#durability)，但對損壞的裝備只會修復，[不加等級](entry:items.scrolls.ScrollOfUpgrade)。
- 其他方法：用升級過的{items.weapon.melee.ShortSword}重鑄、合併[法杖](page:wands)，以及{actors.mobs.npcs.Blacksmith}的[重鑄](entry:actors.mobs.npcs.Blacksmith)（要留兩件同一種的物品）。

## 墳墓、遺骸、寶箱和雕像 {#dangers}

{rules}

- 打開墳墓會在你上下左右的每個空格各召喚出一隻{actors.mobs.Wraith}；有些寶箱是{actors.mobs.Mimic}。

{advice}

- 墳墓先別開，等法杖的充能夠每隻{actors.mobs.Wraith}一發再開，並選在周圍空格少的位置開：[法杖不用判定命中](page:mechanics/combat#attack-order)，近戰很少打得中它們。
- 搜查遺骸前，先看好最近的門：裡面的受詛咒物品會[召喚出](page:mechanics/identification#cursed){actors.mobs.Wraith}。走出去，緊貼著門等著，它進來時你這一擊[一定命中](page:mechanics/combat#surprise)。
- 受傷時別開寶箱：[其中可能有寶箱怪](entry:actors.mobs.Mimic)。
- 沒準備好之前別碰{actors.mobs.Statue}：[受到傷害前它不會動](entry:actors.mobs.Statue)，但它在視野內時閱讀{items.scrolls.ScrollOfTerror}或{items.scrolls.ScrollOfLullaby}也會讓它動起來。
- 受傷時別碰{rooms.ALTAR}的火：[它會引來怪物](entry:rooms.ALTAR)。

## 露珠瓶和回到上層 {#dew-vial}

{rules}

- 只有裝滿的{items.DewVial}會在你生命值耗盡時自動喝下。瓶裡越滿，每一份恢復的生命越多。
- 生命值全滿時，走過{items.Dewdrop}會把它收進瓶裡。
- 你離開的樓層按原樣保存，地上的東西都在。

{advice}

- 生命值全滿時收集露珠，瓶子快滿時就留著別喝：[只有滿瓶能救你一命](entry:items.DewVial)。
- 帶不走或暫時用不上的東西就留著，以後回來拿：樓層會保持你離開時的樣子，不過走樓梯[會增加飢餓值](page:mechanics/hunger#other-changes)。
