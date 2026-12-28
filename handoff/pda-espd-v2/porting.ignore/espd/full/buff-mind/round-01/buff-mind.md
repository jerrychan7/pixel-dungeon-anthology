# 简单发芽：选敌、视野与按行动生效的状态

这组状态不都是倒数到零就消失。恐惧把施加者的编号交给怪物选敌，照明在移除自己之前就刷新视野；满月力量则靠**另一个状态**尝试解除时消耗次数。[恐惧来源](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/actors/mobs/Mob.java#chooseEnemy:190-196) [照明](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/actors/buffs/Light.java#detach) [力量](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/actors/buffs/Strength.java#detach)

## 挂上、续时与到期

调用方先要分清三件事：有没有造出实例、实例有没有挂上、重复施加时怎样改时间。

- `append` 新建对象，`attachTo` 按具体类检查免疫；免疫时连 `target` 都不赋。否则先记目标再调用其 `add`，以集合中是否真的有自己为结果。英雄已有时间静止会直接拒绝 `add`，此时对象有目标却不在集合里。[Buff](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/actors/buffs/Buff.java#attachTo,append:58-66) [Hero](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/actors/hero/Hero.java#add:1583-1590)
- `append` 忽略这个布尔值，免疫时仍能在返回物上写编号；只有创建或挂载抛出被捕获的异常才返回 `null`，带时间的重载和链式赋值没有替它兜底。`affect` 先查可赋给该类型的第一个实例，有就复用，否则走新建；带时长的 `affect` 和 `append` 都是给原时间**加**时长，`prolong` 则只在原时间早于「现在＋时长」时推迟到该时刻。[Buff](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/actors/buffs/Buff.java#append:58-66,append:68-73,affect:75-82,affect:84-89,prolong) [查找](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/actors/Char.java#buff:351-358) [时间](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/actors/Actor.java#spend,postpone,cooldown)
- 正常 `Char.add` 先入集合再调度，新加入时在已有时间上加当前时刻。`FlavourBuff.act` 到点调用虚方法 `detach` 后返回真；普通 `Buff.act` 却把时间置为最大浮点数后返回真。虽然状态设置了 `actPriority`，调度同刻实际优先英雄、再其他角色，并不按此字段排序；即使状态返回真，英雄已死也停下。[Char](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/actors/Char.java#add:370-375) [Actor](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/actors/Actor.java#add:242-244,add:250-260,diactivate,process:163-179,process:202-211) [Buff](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/actors/buffs/Buff.java#L11-L15,act) [FlavourBuff](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/actors/buffs/FlavourBuff.java#act)
- 静态 `Buff.detach(角色, 类)` 查一个，缺失就不做事；实例默认调用角色的 `remove`。反过来直接 `remove(类)` 是取筛选副本逐个删除，不走子类 `detach`；角色自身离开调度时却对原集合的数组快照逐个 `detach`。不能用清空集合代替。[Buff](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/actors/buffs/Buff.java#detach:35-37,detach:98-102,detach:104-106) [Char](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/actors/Char.java#buffs:340-348,remove:445-449,remove:466-470,onRemove) [Actor](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/actors/Actor.java#remove:272-282)

存档把状态集合写在角色里，状态继承行动者的时间和编号；恢复先读对象再对非空项重新 `attachTo`，不按默认持续时间重施。[角色存取](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/actors/Char.java#storeInBundle:100-105,restoreFromBundle:107-122) [行动者存取](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/actors/Actor.java#storeInBundle,restoreFromBundle,id) 以下额外的整数都在父类存取后写入或读出；缺键按 `optInt` 得零，不沿用构造时算出的次数。[整数读取](/pd.ignore/espd/app/src/main/java/com/watabou/utils/Bundle.java#getInt)

## 怪物为什么换目标，又为什么不出手

### 狂乱和恐惧分别改了什么

狂乱卷轴先逐只招引怪物，只对行动视野内的怪物 `prolong` 五回合；法杖射线按碰撞格找角色，空格只提示，命中用 `affect(3 + level())`。法杖的 `proc` 另看防守者存活和等级随机判定，通过才从 `level()/2` 到 `2*level` 取整数累加；一级时下界可为零，不要自动补一回合。[卷轴](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/items/scrolls/ScrollOfRage.java#L29-L34) [法杖](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/items/wands/WandOfAmok.java#onZap,proc)

[Amok](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/actors/buffs/Amok.java#Amok,detach) 新挂到怪物时，角色有精灵就飘负面状态名，怪物还会另报愤怒并转追猎；到期先从角色和调度中删除，再仅对怪物调用 `aggro(null)`。普通怪物清掉敌人，除被动状态外转追猎；宠物重写只在传入者不是英雄时改敌人，正常传空会清空而不改状态。[角色](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/actors/Char.java#add:375-383) [怪物](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/actors/mobs/Mob.java#add:272-281,aggro) [宠物](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/actors/mobs/pets/PET.java#aggro)

普通怪物选敌按这个顺序走，不能每回合无条件随机：[选敌](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/actors/mobs/Mob.java#chooseEnemy) [交给当前行为](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/actors/mobs/Mob.java#act:172-185)

1. 有恐惧先按 `object` 找行动者，能转成非空角色就直接返回，尚未检查生死和可见性；查不到才继续。命中非角色不是查不到，Java 强转会失败。[编号查询](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/actors/Actor.java#findById) [选敌开头](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/actors/mobs/Mob.java#chooseEnemy:190-204)
2. 旧敌已死、正在游荡，或狂乱中仍盯着英雄，才清掉旧敌。缺敌时，狂乱先从视野内除自己外的敌对怪物中随机挑，再试友方，最后退回英雄；通常则在可见友方怪物和英雄中选最近者，同距优先英雄。宠物等重写选敌的类不能强套这个算法。[普通选敌](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/actors/mobs/Mob.java#chooseEnemy:202-255) [宠物](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/actors/mobs/pets/PET.java#chooseEnemy)
3. 选择结果还要活着、在视野里且未隐身才算看见。逃跑行为仅看见时更新目标格，能远离已有目标就花移动时间并移动精灵，否则花一拍并调用 `nowhereToRun`，基类什么也不做。[判断](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/actors/mobs/Mob.java#act:183-185,act:952-972,nowhereToRun)

[Terror](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/actors/buffs/Terror.java#Terror,DURATION,object,OBJECT,storeInBundle,restoreFromBundle) 默认来源编号零，用 `object` 键保存；新挂时进入逃跑，移除时先做父类删除，再用精灵显示愤怒并转追猎，这里没有添加时那样的精灵判空。`Mob.damage` 一开始调用 [recover](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/actors/buffs/Terror.java#recover)，只有 `cooldown() < DURATION` 才直接 `target.remove(terror)`，与本次伤害大小无关；刚施加整十回合、或重复累加后仍有十回合以上，都不解除。[怪物增删和伤害](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/actors/mobs/Mob.java#add:275-285,remove:289-296,damage:519-530) [攻击先后](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/actors/Char.java#attack:129-139,attack:160-160)

- 恐惧卷轴遍历怪物数组快照，对可见者累加标准时长并写使用者编号，随后**重新查身上的状态**才计数，分别报无、一只（带名字）或多只。神圣手雷对指定目标的两个伤害分支都先写使用者编号，正伤害才调 `damage`。[卷轴](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/items/scrolls/ScrollOfTerror.java#L33-L54) [手雷](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/items/bombs/HolyHandGrenade.java#L133-L148)
- `Horror` 的法杖和普通武器重载、`JupitersHorror` 的普通武器重载在 `Random.Int(max(0, level)+5) >= 4` 时，对英雄改加眩晕，其他防守者恐惧来源为攻击者；遗物近战重载和后者法杖重载直接失败。后者非英雄分支即使爆炸被注释，仍多抽一次随机数。[Horror](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/items/weapon/enchantments/Horror.java#proc:23-26,proc:28-42,proc:50-64) [JupitersHorror](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/items/weapon/enchantments/JupitersHorror.java#proc:29-32,proc:34-37,proc:39-56)
- 普通和蓝色幽灵攻击以十分之一、红色以四分之一概率先加眩晕，再把恐惧来源写成**受击者自己**。免疫按施加的类分别判断，例如红色幽灵自身免疫恐惧、狂乱、魅惑和眩晕，不能因攻击有这两个效果就跳过免疫检查。[普通](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/actors/mobs/Wraith.java#attackProc) [蓝色](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/actors/mobs/BlueWraith.java#attackProc) [红色](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/actors/mobs/RedWraith.java#attackProc,L159-L168)

逃跑不等于恐惧。盗贼、金贼、蓝猫无路时若仍恐惧就走父类空实现，否则报愤怒并追猎；蜘蛛和毒胶怪也用这个判断，但无恐惧时直接追猎。后两者在父类行动后还会检查逃跑中、无恐惧、看见敌人且敌人已无毒；骷髅王及两只手对应检查虚弱、燃烧、缠绕是否消失，满足才转追猎。[盗贼](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/actors/mobs/Thief.java#nowhereToRun) [金贼](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/actors/mobs/GoldThief.java#nowhereToRun) [蓝猫](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/actors/mobs/BlueCat.java#nowhereToRun) [蜘蛛](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/actors/mobs/Spinner.java#act:54-60,nowhereToRun) [毒胶怪](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/actors/mobs/PoisonGoo.java#act:65-72,nowhereToRun) [王](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/actors/mobs/SkeletonKing.java#act:62-68) [手一](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/actors/mobs/SkeletonHand1.java#L59-L63) [手二](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/actors/mobs/SkeletonHand2.java#L60-L64)

### 魅惑只拦针对特定角色的攻击

[Charm](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/actors/buffs/Charm.java#Charm,object,OBJECT,storeInBundle,restoreFromBundle,durationFactor) 也以零初始化并用 `object` 保存编号，但 `isCharmedBy(ch)` 取 `ch.id()`，遍历自身所有魅惑比对，不查当前行动者表。对同一受害者再次 `affect` 会累加时长后改写原实例的编号，而非同时保留两个来源。[比对](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/actors/Char.java#isCharmedBy) [复用](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/actors/buffs/Buff.java#affect:75-82,affect:84-89)

施加前按受害者第一个元素抵抗状态取系数；没有或等级负时为一，否则为 `(1+0.5×等级)/(1+等级)`。[系数](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/actors/buffs/Charm.java#durationFactor) [戒指](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/items/rings/RingOfElements.java#durationFactor) 魅魔攻击三分之一概率用三至七的随机整数乘系数，写自己编号；爱慕刻印要相邻且通过等级随机判定，用相同范围魅惑攻击者，写防守者编号，反向施加被注释。输血法杖先分流友方和亡灵，剩余怪物用 `5 + level/5` 的整数结果乘系数，写使用者编号。[魅魔](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/actors/mobs/Succubus.java#attackProc) [刻印](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/items/armor/glyphs/Affection.java#proc:28-43) [法杖](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/items/wands/WandOfTransfusion.java#onZap:59-90)

英雄在射程内面对活敌且未被其魅惑才花攻击时间、启动动画并返回假；否则视野内尝试接近，不成就就绪。怪物追猎也在攻击前检查，失败改尝试接近，再失败花一拍游荡并换目的地。它不是 `Char.attack` 中所有伤害的通用免疫。[英雄](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/actors/hero/Hero.java#actAttack,getCloser:1360-1365) [追猎](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/actors/mobs/Mob.java#act:913-939) [实际攻击](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/actors/Char.java#attack:124-139)

## 眩晕可能让角色留在原格

[Vertigo](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/actors/buffs/Vertigo.java#Vertigo,DURATION,duration) 的标准十回合按同一种戒指系数缩短，只有显式调用 `duration(ch)` 的入口才算。除上述附魔和幽灵外，风暴藤对非空角色这样累加；眩晕炸弹先伤害，再排除免疫混乱气体者和非玩家角色类 `NPC` 才施加。宠物免疫眩晕，灰鼠列在抗性里，不能把伤害的随机减免当成状态免疫。[藤](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/plants/Stormvine.java#L23-L25) [炸弹](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/items/bombs/DizzyBomb.java#L141-L145) [宠物](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/actors/mobs/pets/PET.java#L289-L293) [灰鼠](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/actors/mobs/GreyRat.java#L101-L105) [伤害](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/actors/Char.java#damage:268-273)

混乱气体对不免疫该气体的占格者 `prolong` 两拍；腐化气体查的也是混乱气体免疫，另以三分之一概率推迟一拍。金色果冻的不同分支直接 `affect` 一或三拍，精灵伞有五拍分支，都不套系数。冰冻肉片和梦箔草的清除分支按类调用 `Buff.detach`。[混乱](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/actors/blobs/ConfusionGas.java#L25-L28) [腐化](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/actors/blobs/CorruptGas.java#L36-L43) [果冻](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/items/food/GoldenJelly.java#L50-L53,L66-L69) [伞](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/items/food/PixieParasol.java#L77-L79) [肉片](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/items/food/FrozenCarpaccio.java#L55-L58) [草](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/plants/Dreamfoil.java#L43-L46)

英雄有精灵时新挂眩晕会警告并中断当前行动；真正走路时，只有请求相邻格才打断精灵移动并从八邻格随机取一次。新格既不可走也不可避让，或已有角色，就立即返回，不重抽；否则让精灵向新格移动，换掉 `step` 再处理旧门、更新位置和飞行开门等。[英雄添加](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/actors/hero/Hero.java#add:1591-1594,add:1622-1630,interrupt) [移动](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/actors/Char.java#move) [占格](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/actors/Actor.java#findChar)

这里的 `move` 没有失败返回值。英雄接近时已经让精灵朝原定目标移动；即使父类没改位置，非飞行者仍按实际位置发声、踩格，外层仍花移动时间并搜索；怪物非飞行时也仍调用 `mobPress`。[英雄](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/actors/hero/Hero.java#getCloser:1418-1426,move) [怪物](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/actors/mobs/Mob.java#move)

[LichenDrop](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/actors/buffs/LichenDrop.java#LichenDrop,DURATION) 只声明五回合，当前查到的是英雄移动末尾查有无该状态，未找到正常施加入口，不据此新增道具。检查在飞行分支外，按此刻位置遍历四邻格，先筛可通行且没人，再每格独立以四分之一概率生成追猎中的苔藓、延迟加入并提示；可一次生成多只。[移动尾部](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/actors/hero/Hero.java#move:1772-1789) [生成](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/actors/mobs/Lichen.java#spawnAroundChance,spawnAt)

## 视野如何改变，何时才会画出来

### 行动视野和英雄看到的地图不是同一份数组

角色行动先按自身位置更新 `Level.fieldOfView`；英雄检查敌人后，非休息或有心灵视野、察觉时还会 `observe`，但麻痹分支更早花一拍并返回。`observe` 没有当前关卡就返回，否则重新计算英雄的 `Dungeon.visible`，只把以英雄为中心、裁到地图内的方框逐行并入 `visited`。无参时半径是当前视距加一，显式传参改的是这个方框，不是投影距离。[角色](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/actors/Char.java#act) [英雄](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/actors/hero/Hero.java#act:473-487,act:504-507) [观察](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/Dungeon.java#observe:1263-1265,observe:1267-1287)

`Level.updateFieldOfView` 依次处理以下几步：

1. 活着且没有失明、阴影和时间静止才按视距投影，否则清空。感知半径从一开始，活英雄先取所有心灵视野 `distance` 的最大值，预见附身等级大于 35 时再**覆盖**成二或三（48 起为三）。不能投影或感知大于一时，把裁剪方框内的 `discoverable` 复制到视野，既非全真也非按位或。[普通视野和近处感知](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/levels/Level.java#updateFieldOfView:1348-1386)
2. 活英雄清空 `mindVisionEnemies`。有心灵视野就按遍历顺序处理每只怪物：当下其所在格不可见才记录它，然后点亮包括自身的九格。因此相邻怪物中，后处理者可能已被前一个照亮。没有状态才轮到女猎手的距离恰为二的分支。随后若有察觉，再点亮所有物品堆周围九格。角色是英雄时，已看见的物品堆会记为 `seen`，这一步不要求存活。[额外视野](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/levels/Level.java#updateFieldOfView:1388-1428,distance)
3. 英雄把行动视野里的敌对怪物放入可见集合，新出现的会中断行动、停止休息；列入 `mindVisionEnemies` 的不参加这里的自动瞄准候选。`observe` 时有心灵视野、察觉或高于 35 级的预见就全图刷新雾，否则只请求局部刷新（宽 `bx-ax+1`，高 `by-ay`）；最后 `afterObserve` 按 `visible` 改怪物精灵可见性，场景为空时这些画面调用跳过。[敌人检查](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/actors/hero/Hero.java#checkVisibleMobs) [雾](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/Dungeon.java#observe:1283-1294) [场景](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/scenes/GameScene.java#updateFog:681-684,updateFog:686-690,afterObserve)

前两步由两次视野计算各自执行，第三步的敌人检查在英雄发起这次 `observe` **之前**，不是场景回调。由此可见失明不等于整张地图变黑，远方被点亮也不必然写入已探索区域。[次序](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/actors/hero/Hero.java#act:473-486,act:504-507) [范围](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/Dungeon.java#observe:1273-1287)

### 心灵视野、察觉和失明的入口

[MindVision](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/actors/buffs/MindVision.java#MindVision,DURATION,distance,detach) 默认感知二，标准四十拍。药水先鉴定，关卡锁定、深度超过 50 且无魔法视觉时只警告；否则有魔法视觉给四倍时长，无则标准时长。黑莓吃下后十选一的相应分支只加标准时长。二者都用 `affect` 后观察，再按怪物集合是否为空提示。[药水](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/items/potions/PotionOfMindVision.java#apply) [黑莓](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/items/food/Blackberry.java#execute:30-43)

[Awareness](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/actors/buffs/Awareness.java#Awareness,DURATION,detach) 标准两拍。察觉泉水先观察随身物品并处理秘密地形，施加后观察并中断英雄；蓝莓深度超过 50 且无魔法视觉就返回，否则两种分支都给十拍并观察。预见护符的窥探要求已装备、充满，深度超过 50 还要等级至少 50；成功先清空充能，等级超过 24 时按等级加心灵视野，结尾再给标准察觉并观察。两种状态到期都先调父类删除，再 `observe()`，最后额外请求一次全图刷新雾，即使这时观察已改为局部刷新。[泉水](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/actors/blobs/WaterOfAwareness.java#affectHero) [蓝莓](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/items/food/Blueberry.java#execute:39-52,execute:88-91,execute:133-136) [护符](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/items/artifacts/TalismanOfForesight.java#execute:55-70,execute:101-103,execute:128-131)

[Blindness](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/actors/buffs/Blindness.java#Blindness,detach) 去掉时也是先删再观察，却没有额外全图刷新；并不检查目标是不是英雄。施加使用 `prolong`，后续动作由入口决定：

- 强盗偷窃成功同时施毒、致残并观察；棕蝠攻击十分之一概率致盲，再提示、观察和逃跑。灵能冲击卷轴先自伤、麻痹再失明、观察。毒蘑菇的不同分支自伤后用不同的随机区间，不要统一成固定时长。[强盗](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/actors/mobs/Bandit.java#steal) [棕蝠](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/actors/mobs/BrownBat.java#attackProc) [卷轴](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/items/scrolls/ScrollOfPsionicBlast.java#L45-L50) [蘑菇](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/items/food/DeathCap.java#L51-L53,L70-L72)
- 棱光法杖先抽伤害再判定失明，成功给 `2 + 0.5×等级` 拍；盗贼护甲对视野内怪物给两拍并把追猎改为游荡。致盲草给同一目标失明和致残共用一次随机时长，追猎怪物也改游荡。[法杖](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/items/wands/WandOfPrismaticLight.java#affectTarget:50-60) [护甲](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/items/armor/RogueArmor.java#L76-L81) [草](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/plants/Blindweed.java#L30-L36)
- 失明时读卷轴、专精之书和不稳定法术书分别走警告分支，不因心灵视野还能看见敌人而放行。[卷轴](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/items/scrolls/Scroll.java#execute:104-109) [专精](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/items/consumables/TomeOfMastery.java#execute:49-54) [法术书](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/items/artifacts/UnstableSpellbook.java#execute:89-94)

### 照明先恢复视距，再删除自己

[Light](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/actors/buffs/Light.java#Light,DURATION,DISTANCE,attachTo,detach) 先让父类挂载；失败返回假，成功但关卡为空也返回真，只是不改视距、不观察。有层时用层视距和四的较大值**覆盖**目标视距并观察，未与目标旧值比较。切层时重新根据英雄是否还有照明设置视距，随后观察。解除时直接读当前层的视距赋回目标，以五为半径观察，最后才删状态，没有挂载时的空层保护。[切层](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/Dungeon.java#switchLevel:743-750,switchLevel:767-780) [英雄精灵](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/actors/hero/Hero.java#add:1622-1630,remove:1633-1646) [重建精灵](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/actors/Char.java#updateSpriteState:489-496)

火把和满月莓都按标准时长 `affect`，重复使用可累加；棱光法杖要使用者视距小于四才 `prolong(10 + 5×等级)`，存活英雄燃烧时则在伤害前每拍 `prolong(1.01×TICK)`。复用实例不再触发挂载。另有怪物只借 `DISTANCE` 设初始视距，并未获得状态。[火把](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/items/consumables/Torch.java#L46-L50) [满月莓](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/items/food/FullMoonberry.java#execute:31-46) [法杖](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/items/wands/WandOfPrismaticLight.java#onZap:42-48) [燃烧](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/actors/buffs/Burning.java#act:47-55) [眼怪](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/actors/mobs/Eye.java#L40-L44) [魅魔](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/actors/mobs/Succubus.java#L36-L40)

## 按行动结算：倒计时、露珠和满月力量

### 盗贼王不必活到第六次行动

盗贼王攻击命中进入 `attackProc` 时若敌人没有倒计时，尝试 `affect` 后就转逃跑，不核实是否挂上；已有则既不重置也不在此转状态。另一个 `steal(hero)` 实现要求父类偷窃成功，深度不到 25 时致盲、施毒、致残并观察，否则查的是参数英雄、施加给的却是成员 `enemy`。不能把它并进通常攻击：盗贼王覆盖了调用 `steal` 的盗贼攻击方法，未调父方法。[王](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/actors/mobs/BanditKing.java#attackProc,steal) [盗贼](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/actors/mobs/Thief.java#attackProc,steal) [命中顺序](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/actors/Char.java#attack:129-139)

[CountDown](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/actors/buffs/CountDown.java#CountDown,ticks,TICKS,storeInBundle,restoreFromBundle) 是独立行动者，以 `ticks` 保存从零开始的次数，不保存施加者。按 [act](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/actors/buffs/CountDown.java#act) 的执行次序：

1. 目标活着才先自增，警告显示 `6-ticks`。超过五时先报到时、发诅咒粒子，再以状态自身为来源发起 `HT/4` 的伤害。这里和后面的 `HT/8` 都先做整数除法，外面的 `round` 不会补回小数。[开始结算](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/actors/buffs/CountDown.java#act:50-58)
2. 这是正常伤害调用，时间静止下英雄会拒绝伤害，坚韧等能改数值，护盾优先抵扣；生命耗尽时祝福十字架能当场恢复，其他情况进入死亡或等待复活流程。伤害返回后不管实扣多少，遍历**当前层**仍在集合里的每只盗贼王，各发治疗粒子并按此时目标生命上限的八分之一补血，封顶各自上限。没有王也照报供养并解除。[英雄](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/actors/hero/Hero.java#damage:1257-1283,die:1663-1707) [伤害与护盾](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/actors/Char.java#damage:268-299) [治疗](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/actors/buffs/CountDown.java#act:58-67)
3. 在存活分支之外再检查目标是已死英雄才 `fail(COUNTDOWN)` 并报死因；因此进入行动时就死了也会检查，祝福复活则不会。`fail` 先记结果，背包无十字架才提交失败排名，随后尝试保存并吞掉此处异常。最后即使已经解除，仍 `spend(TICK)` 并返回真；英雄死亡是否继续由调度器判断。[结尾](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/actors/buffs/CountDown.java#act:68-77) [失败](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/Dungeon.java#fail) [调度](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/actors/Actor.java#TICK,process:206-211)

### 露珠奖励在怪物死亡时检查

[Dewcharge](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/actors/buffs/Dewcharge.java#Dewcharge,DURATION) 的标准时长是五十。新建第二层先设上一层步数为 500，推迟到至少一百拍；创建层后，深度低于 25、不是 21 且非首领层，再 `prolong(50 + max(上一层步数,1))`。第二层两次取较晚时间而非相加。提示写在通用判断外，不代表本层必定获得奖励。[建层](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/Dungeon.java#newLevel:582-605,newLevel:682-689,bossLevel:714-717)

`Mob.die` 先走父类，英雄有此状态、代数为零且死者不是 `NPC` 才在死亡格调用 `explodeDewHigh`；代数默认零，仅虫群取自身代数。不是每次 `destroy` 都能触发。[死亡](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/actors/mobs/Mob.java#die:566-582,destroy:532-540)

爆炸先播声音，依次检查包括中心的九格，仅线性下标合法且可走才抽随机数。先 `Int(8)==1` 选紫色，不中才 `Int(2)==1` 选红色。自动收集开启且怪物字段缓存的瓶子非空时，紫色要求余量至少 45，红色只要求未满；分别按普通或超级露珠增量加量并封顶，否则掉对应物品并播落地动画。遍历后刷新快捷栏，不能先在所有格子抽完再按同一初始容量判断。[缓存](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/actors/mobs/Mob.java#vial) [爆炸](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/actors/mobs/Mob.java#explodeDewHigh)

### 满月莓为什么能多强化一次

吃满月莓的两个分支都依次取得 `Strength`、`FullMoonStrength`，最后累加照明，其中一个还在照明前设置树皮。前两项用无时长 `affect`，重复吃不重建剩余次数。普通月莓、星花也能单独给 `Strength`。[满月莓](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/items/food/FullMoonberry.java#execute:29-47) [月莓](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/items/food/Moonberry.java#L32-L40) [星花](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/plants/Starflower.java#L28-L30)

[FullMoonStrength](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/actors/buffs/FullMoonStrength.java#FullMoonStrength,LEVEL,hits,HITS,storeInBundle,restoreFromBundle,detach) 初建按 `max(2, trunc(deepestFloor/5)+3)` 算 `hits`，用同名键保存；`LEVEL` 是可写静态值，却不是这里攻击倍率的来源。这个状态继承普通 `Buff.act`，不自行倒数。英雄命中后计算伤害，若有 `Strength` 就把伤害乘四并尝试解除 `Strength`，然后才减防御；即使被防御抵消也可能耗次数。[基础行动](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/actors/buffs/Buff.java#act) [英雄伤害](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/actors/hero/Hero.java#damageRoll:389-394) [攻击](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/actors/Char.java#attack:129-139)

关键是 [Strength.detach](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/actors/buffs/Strength.java#detach)：查全局英雄有没有满月力量，有就只调用它的 `detach`，没有才真正移除 `Strength`。满月力量先减一次，仅减到恰好零才移除自身，不会顺便删掉 `Strength`。所以初值三的连续强化，前三次消耗计数，第四次仍乘四并移除 `Strength`，第五次才没有加成；若读档得到零则会减成负数而非立刻结束。[递减](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/actors/buffs/FullMoonStrength.java#detach,restoreFromBundle)

不要把一次消耗绑定为一次近战命中。火焰和魔弹法杖先放大伤害，毒法杖只放大中毒基数，雪崩在处理每个受击者时判断；两种解离法杖和解离戒指在遍历受击者**前**放大伤害上下界并尝试解除一次，后续每个目标都用放大后的范围。[火焰](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/items/wands/WandOfFirebolt.java#L50-L55) [魔弹](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/items/wands/WandOfMagicMissile.java#L62-L68) [毒](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/items/wands/WandOfPoison.java#L34-L42) [雪崩](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/items/wands/WandOfAvalanche.java#L56-L62) [解离](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/items/wands/WandOfDisintegration.java#L77-L85) [另一种解离](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/items/wands/WandOfDisintegration2.java#L74-L82) [戒指](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/items/artifacts/RingOfDisintegration.java#L183-L191)

## 玩家看到什么

状态条和英雄窗口都过滤 `icon()==NONE`；点图标打开详情，标题取 `toString()`，正文取 `desc()`。察觉、苔藓掉落和满月力量继承无图标，满月力量仍能返回名字和带 `hits` 的说明；显示月亮图标的是 `Strength`。[过滤](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/ui/BuffIndicator.java#L119-L124,L193-L196) [英雄窗口](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/windows/WndHero.java#L368-L375) [详情](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/windows/WndInfoBuff.java#L35-L43) [默认](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/actors/buffs/Buff.java#icon,desc) [满月力量](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/actors/buffs/FullMoonStrength.java#toString,desc) [力量](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/actors/buffs/Strength.java#icon,desc)

狂乱、恐惧、魅惑（心形）、眩晕、失明、照明和心灵视野各返回自己的图标和本地化名字，说明都传 `dispTurns()`：剩余调度时间加一，恰为一显示 `1`，否则按 `#.##` 格式化，不是向上取整。[计时](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/actors/buffs/FlavourBuff.java#dispTurns) [狂乱](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/actors/buffs/Amok.java#icon,toString,desc) [恐惧](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/actors/buffs/Terror.java#icon,toString,desc) [魅惑](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/actors/buffs/Charm.java#icon,toString,desc) [眩晕](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/actors/buffs/Vertigo.java#icon,toString,desc) [失明](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/actors/buffs/Blindness.java#icon,toString,desc) [照明](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/actors/buffs/Light.java#icon,toString,desc) [心灵视野](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/actors/buffs/MindVision.java#icon,toString,desc)

[倒计时](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/actors/buffs/CountDown.java#icon,toString,desc) 用专用图标和名字，说明不传次数，倒数见每次行动的警告。[露珠](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/actors/buffs/Dewcharge.java#icon,toString,desc) 也有独立图标和名字，却重新查全局英雄身上的实例，取 `dispTurnsInt()`，先加一再向零截断；若旧实例已脱离且英雄没有同类，直接查询说明会解引用空值。英雄的层统计只在深度小于 26 且还有状态时才列这个数。[整数显示](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/actors/buffs/FlavourBuff.java#dispTurnsInt) [统计](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/windows/WndHero.java#L324-L332)

状态条之外，角色有精灵时新增心灵视野飘正面名，新增狂乱、恐惧、眩晕飘负面名；英雄有精灵时失明、魅惑另给警告，眩晕还中断，照明开亮光。英雄移除照明会关闭亮光，重建角色精灵时则按身上状态恢复亮光。[角色](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/actors/Char.java#add:375-421,updateSpriteState:489-496) [英雄](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/actors/hero/Hero.java#add:1584-1592,add:1607-1631,remove:1633-1646)

## 网页版怎样拆

以下是移植方案，不改变上面的触发位置。`src/logic/actors/buffs/` 下每类一个同名 TypeScript 文件，保留无参构造并登记稳定类编号。类比较或跨模块创建用运行时登记表，类名压缩不影响存档；需要继承的 `Buff`、`FlavourBuff` 直接导入。具体依赖和调用如下：

- `Amok`、`Terror`、`Charm` 保存各自的解除逻辑、来源编号及静态辅助函数；`Char.isCharmedBy(ch): boolean`、`Mob.chooseEnemy(): Char | null` 和各行为的 `act` 留在角色侧。怪物按编号从 `Actor.findById` 取值并检查实际类型。`aggro` 接受 `null`，保留宠物覆盖；`Terror.recover(target): void` 只请求目标删除实际实例，不把逃跑逻辑复制进状态。
- `Vertigo` 和 `Charm` 各自向戒指状态取浮点系数，前者返回时长，后者只返回倍数；`Char.move(step): void` 读当前关卡邻格和占格表，不替英雄决定是否扣时间。`LichenDrop` 只提供类型和时长，`Hero.move` 在踩格后传实际位置给怪物生成逻辑。规则随机数从 `src/logic/outside.ts` 的 `Random` 取得，随机取敌、转向和生成都按原条件短路，画面粒子不可消耗规则随机数。
- `Blindness`、`MindVision`、`Awareness` 负责在解除后通知观察，`Light.attachTo(target): boolean` 和 `detach(): void` 负责视距及观察次序。`Dungeon.observe(dist?)` 调用关卡 `updateFieldOfView(ch, output)` 写调用方给定的数组，逻辑保存已探索、堆和敌人记录，再依次通知雾与精灵更新。`src/render/` 只消费这些通知，不从绘制结果反推谁能被攻击。
- `CountDown.act(): boolean` 使用调度器的回合时间，不读系统时钟；伤害、治疗、失败和移除必须同步完成，日志、诅咒与治疗粒子只发输出通知。`Dewcharge` 暴露标准时长与描述；授予留在建层逻辑，自动收集选项由外部传给规则，判定和修改容量归怪物死亡逻辑，不让界面改瓶子。`FullMoonStrength` 只保存和消耗计数，`Strength` 仍负责决定要解除哪一个，物品和英雄各在原位置放大数值。
- `Actor` 存时间和编号，`Char` 存状态集合，子类按原键读写同步存档容器；平台的文件服务由 `outside` 接入。规则类从同目录 `i18n/` 取名和说明，集中死因放 `src/content/`；`src/ui/` 按图标筛选、显示详情和统计，`src/render/` 接收角色状态、移动、声音和粒子事件。进入关卡时按现有状态重建精灵，不重复发新增提示。

状态的刷新不等动画。需要等待的是攻击等外层动作：英雄启动攻击返回假；普通怪物在可见时启动动画并返回假，不可见时直接攻击并返回真。可见攻击由完成回调执行伤害，最终 `next()` 只清除当前行动者；场景在无当前行动者且英雄活着时启动或唤醒处理线程，调度选中仍在移动的角色还要等移动结束。[英雄](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/actors/hero/Hero.java#actAttack:1164-1169,onAttackComplete) [怪物](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/actors/mobs/Mob.java#doAttack,onAttackComplete) [完成](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/actors/Char.java#onAttackComplete) [调度](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/actors/Actor.java#next,process:184-211,process:216-236) [场景](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/scenes/GameScene.java#update:429-441) 网页版由逻辑发带编号的等待请求，画面完成后交还匹配编号再续行；无画面测试也模拟这一步，不能在挂状态时提前 `next`。

## 容易写错的地方与验证方法

- 给两个可见怪物读恐惧卷轴，其中一个免疫。两个返回物都能写编号，提示却只能报一只；给另一只在剩十拍、九拍时分别调用零伤害，前者保留，后者解除。另用小数时刻记录 `time-now`，Java 单精度和网页双精度可能在十拍边界分歧，不把严格小于改成小于等于。[卷轴](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/items/scrolls/ScrollOfTerror.java#L33-L54) [恢复](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/actors/buffs/Terror.java#recover) [时间](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/actors/Actor.java#spend,cooldown)
- 让英雄同时失明、有察觉和心灵视野，在观察方框外放物品堆与两只相邻怪物。分别断言堆已见、远方未必已探索、第二只可因第一只的九格而不进额外敌人名单。Java 哈希集合没有固定顺序，网页用固定遍历顺序复现时按实际先后验证，不能先收集所有不可见怪物再照亮。[视野](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/levels/Level.java#updateFieldOfView:1388-1428) [已探索](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/Dungeon.java#observe:1273-1287)
- 让眩晕英雄尝试合法一步，却抽中有人的格子。检查位置未变、仍按旧格踩地并扣时，且没有第二次抽方向。若构造越界邻格，TypeScript 数组返回 `undefined` 而 Java 会抛错，应在实际访问处检查边界，不应过滤后重抽。[移动](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/actors/Char.java#move:506-515) [外层](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/actors/hero/Hero.java#move,getCloser:1418-1426)
- 保存 `ticks=5`、生命上限 23 的英雄，读回后下一拍先报零，基础伤害五、各王最多补二；再给足护盾，实扣生命为零也应补血。若用浮点除法再四舍五入会错成六和三。[倒计时](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/actors/buffs/CountDown.java#restoreFromBundle,act:51-66)
- 让满月力量剩一次，再吃满月莓、读档，然后连用两次强化。第一次只移除计数状态，第二次才移除力量；另用缺 `hits` 的记录核对零减到负一仍在。不能把 `detach()` 当作保证删除的接口。[满月莓](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/items/food/FullMoonberry.java#execute:33-46) [力量](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/actors/buffs/Strength.java#detach) [计数](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/actors/buffs/FullMoonStrength.java#restoreFromBundle,detach)
