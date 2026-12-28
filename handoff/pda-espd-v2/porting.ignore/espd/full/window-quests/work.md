# 任务窗口：什么时候算交付，谁拿走物品

**打开对话不等于接受任务，领不到背包里也不等于交付失败。** 第一位铁匠在玩家返回时才给镐；小恶魔则在点击领奖后收走整叠代币，戒指装不下也照常离场。[铁匠首次对话](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/actors/mobs/npcs/Blacksmith.java#interact:57-78) [小恶魔领奖](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/windows/WndImp.java#takeReward)

## 交谈和返回

英雄与非玩家角色（Non-Player Character，NPC）相邻时先就绪、转身，再返回对方的 `interact()` 结果；不相邻只有目标可见且能走近才继续，否则就绪并返回假。[英雄交谈](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/actors/hero/Hero.java#actInteract) 任务窗口由交谈中直接打开，`show` 取消选格并把窗口加入场景，不等待按钮回答。[显示窗口](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/scenes/GameScene.java#show) [例如小恶魔返回假](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/actors/mobs/npcs/Imp.java#interact:91-112)

[WndQuest](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/windows/WndQuest.java#L7-L7) 只把人物的 `sprite()`、首字母大写处理后的名字和调用者传来的正文交给父类；父类组装图文标题，按方向选宽度，在标题下排多行正文，底边转整数作高度。[构造](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/windows/WndQuest.java#WndQuest:9-10) [父类两个构造器](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/windows/WndTitledMessage.java#WndTitledMessage:17-20,WndTitledMessage:23-37) 点窗外和返回键都能调用 `onBackPressed`，默认隐藏并销毁窗口、移除相机和按键监听；直接 `hide` 不会反过来执行返回回调。[窗口输入与销毁](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/ui/Window.java#L45-L56,L112-L145)

- 第一位铁匠按任务分支选择开场白，显示后立即记日志。匿名子类返回时先执行父类关闭，再置已接、未完成；另一条需要铁砧的路线还会先找无物堆的重生格放硬墓，找不到（−1）也不会撤销已接，最后两条路线都调用自动收取给镐。[首谈](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/actors/mobs/npcs/Blacksmith.java#interact:57-78,placeItem) 自动收取开启才尝试拾取，失败掉在英雄脚下；关闭时直接掉在指定格。[自动收取](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/items/Item.java#autocollect)
- 其他普通提示不等待关闭。第四位工匠首次与以后用不同文本；第五位首次显示后给回城信标，以后随机二选一。[第四位](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/actors/mobs/npcs/Tinkerer4.java#interact,tell) [第五位](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/actors/mobs/npcs/Tinkerer5.java#interact,tell) Otiluke 根据获救徽章、首次标志和是否已有信标选择提示；尚无徽章且首次无信标才在英雄处掉信标，未得护符时这一支自动收取护符，其余两支直接掉落，末尾都标记已取得。[Otiluke](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/actors/mobs/npcs/OtilukeNPC.java#interact,tell) 干玫瑰召出的幽灵先标记已谈再自我介绍，再交谈改为换位，不走悲伤幽灵领奖。[召唤物](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/items/artifacts/DriedRose.java#interact:410-424)

## 两个铁匠：选中不等于可以确认

第一次交付要无诅咒铁砧或至少 30 暗金；不足只提示，够了显示完成提示，扣一个铁砧或 30 暗金（恰够则整叠移除），标记已完成、尚未重铸，本次不打开重铸窗。下次先检查三件 SanChikarah 部件，齐全就全部取走并给合成品；否则未重铸或开启 `questTweaks` 才打开第一窗，已用且未开启时只提示。[交付与再次交谈](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/actors/mobs/npcs/Blacksmith.java#interact:80-118,tell,checksan)

第二位先检查有没有护甲、武器、戒指或法杖用的精金，再查暗金。通常至少 50 才能进；开启 `questTweaks` 后没有或少于 1 提示缺金，恰为 1 又因不大于 1 落回材料提示，要 2 才能进。[第二位入口](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/actors/mobs/npcs/Blacksmith2.java#interact,checkAdamant,tell)

[第一窗的控件](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/windows/WndBlacksmith.java#L21-L32)和[第二窗的控件与文案](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/windows/WndBlacksmith2.java#L21-L38)各自保存左右物品按钮、最后按下的按钮和确认键。标题用铁匠图和名字，提示下方按窗口宽度、按钮大小与间隔并排两格，下方确认键初始禁用，高度取其底边截断；传入的英雄不用于结算。第一窗在构造和按下时取文案，第二窗预取静态字符串。[第一窗构造](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/windows/WndBlacksmith.java#WndBlacksmith:34-81) [第二窗构造](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/windows/WndBlacksmith2.java#WndBlacksmith2:40-90)

两份 `ItemButton` 都从空引用开始，创建可拉伸背景与内层物品格，按下提亮并响点击声，松开复色，点击转发外层默认空方法，由左右匿名按钮分别覆盖；布局让背景铺满，格子四边内缩，赋值方法先保存对象再交给格子展示。[第一份](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/windows/WndBlacksmith.java#L104-L109,createChildren,onClick:138-139,layout,item:152-153) [第二份](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/windows/WndBlacksmith2.java#L112-L117,createChildren,onClick:146-147,layout,item:160-161) 别在创建时主动给内部格调用 `item(null)`，这会停用它。[格子赋值](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/ui/ItemSlot.java#item:148-161)

1. 按下先记录 `btnPressed` 再选择物品。第一窗两格都只要求可升级；第二窗左格要未加固且可升级，右格限四种精金，无名物品禁用。[第一窗选择](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/windows/WndBlacksmith.java#WndBlacksmith:49-68) [第二窗选择](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/windows/WndBlacksmith2.java#WndBlacksmith2:55-77) [背包过滤](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/windows/WndBag.java#L387-L403) 这三种模式都走 `lastBag`，模式相同且背包仍含上次的包才重用，否则回主包。[选择入口](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/scenes/GameScene.java#selectItem) [选包](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/windows/WndBag.java#lastBag:132-142)
2. 返回先回传空值再关背包；点到已不在包中也未装备的物品只关闭；正常先关包再回传原对象。[背包回调](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/windows/WndBag.java#onBackPressed,L435-L444) 两窗都忽略空值，故取消重选连原有的可确认状态也保留。非空先替换对应格，凑齐两件才依左右顺序调用各自的 `verify`；返回非空字符串就弹出原因并禁用确认，不清空格子，只有 `null` 才启用。[第一窗监听](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/windows/WndBlacksmith.java#itemSelector,L86-L100) [第二窗监听](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/windows/WndBlacksmith2.java#itemSelector,L95-L108)
3. 确认不重验，都先调用自己的 `upgrade` 再隐藏，两个实参始终是左、右，不按选择时间排序。[重铸](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/windows/WndBlacksmith.java#WndBlacksmith:70-77) [加固](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/windows/WndBlacksmith2.java#WndBlacksmith2:79-86)

### 第一位怎样重铸

依次拒绝同一实例、任一未鉴定、任一诅咒、左等级负或右低于 1、等级和超过 15 且左未加固、任一不可升级或为神器；没有要求同种装备。[校验](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/actors/mobs/npcs/Blacksmith.java#verify)

先发声和播放效果，左件若装备则尝试卸下并收回，再按现有暗金数量增加静态成功率。按右件的 `level` 字段循环，头两次必升并发声，此后每次先抽 `Random.Float()`，严格小于当前概率才升级并将概率减 0.1、最低 0.5；初值 0.5，每枚暗金加 0.05，不封顶，下一次调用不重新初始化。[重铸前半](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/actors/mobs/npcs/Blacksmith.java#upgradeChance,upgrade:157-187) 其中 `ScrollOfUpgrade.upgrade(hero)` 只是粒子效果，不多升一级。[卷轴效果](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/items/scrolls/ScrollOfUpgrade.java#upgrade)

随后英雄 `spendAndNext(2)`，右件若装备则尝试卸下但不收回，再移除整件右物及所有已找到的暗金，置已重铸，按开关提示挑战，移除铁匠日志。[重铸后半](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/actors/mobs/npcs/Blacksmith.java#upgrade:189-204) 两次卸装均不检查返回值；基础实现还会为卸装耗时，左件放不下会落英雄处，后续升级的仍是同一对象。[卸装](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/items/EquipableItem.java#doUnequip:74-94,doUnequip:97-99)

### 第二位怎样加固

先排除同一实例，接着只检查左件：未鉴定、诅咒、已加固、负等级、不可升级或加速戒指均不行。护甲配护甲精金，近战武器和回旋镖配武器精金，法杖、戒指各配对应精金，其余报不匹配。[配对顺序](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/actors/mobs/npcs/Blacksmith2.java#verify)

先写左件 `reinforced = true`，普通模式扣一个右件，特殊模式只给挑战提示。再查暗金，仍超过相应界限才扣 50 或 1，重新查到数量不为正时清掉原叠；即便点击时暗金不足也不回滚加固，照样提示并 `spendAndNext(2)`。[加固](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/actors/mobs/npcs/Blacksmith2.java#upgrade) 普通模式恰有 50 时，带数量的 `detach` 对原数量大于 1 的叠只减数，不随余额归零立即移除，所以随后还能查到零叠。[按量拆分](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/items/Item.java#detach:240-272) [按类查找](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/actors/hero/Belongings.java#getItem)

## 奖励放不进背包怎么办

下述领奖窗用固定宽度、正文间隔和按钮高度，从标题往下排，按最后按钮底边截断高度。点击时先关窗，直接尝试 `doPickUp`，成功记获得物品，失败用人物位置调用关卡掉落并播放返回物堆的掉落效果；第二位工匠例外，传英雄位置。[小恶魔](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/windows/WndImp.java#WndImp:33-55,takeReward:60-69) [幽灵](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/windows/WndSadGhost.java#WndSadGhost:58-85,selectReward:91-97) [制杖师](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/windows/WndWandmaker.java#WndWandmaker:40-71,selectReward:100-105) [工匠](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/windows/WndTinkerer2.java#selectNew)

- 这不是 `autocollect`。即使自动收取关闭也要试装；基础收取依次看是否已有该实例、可接收的子包、可合并的叠、剩余容量，子包接手后的失败直接返回，容量不足会记提示。[收取](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/items/Item.java#collect:149-188) 成功才通知画面、响声、调用 `spendAndNext`，开启自动收取时传零，否则传拾取耗时；失败没有这次推进。[拾取](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/items/Item.java#doPickUp)
- 传入位置不是保证落点。炼金格可能改选邻格，锁箱、水晶箱和硬墓会随机找可通行或可避让的邻格递归掉落，新堆遇深渊或坑还会转交深渊处理；正常执行到末尾时往堆放物，有当前层则触发 `press(cell, null)` 后返回堆。[关卡掉落](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/levels/Level.java#drop:978-1027)
- `spendAndNext` 先忙碌、耗时，再由 `next` 仅在当前行动者是自己时清掉它。[英雄推进](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/actors/hero/Hero.java#spendAndNext) [当前行动者](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/actors/Actor.java#next,processing) 行动返回假会让调度线程等待，场景更新在没有当前行动者且英雄存活时才启动或唤醒它；不是每关一个窗口就追加一次 `next`。[调度等待](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/actors/Actor.java#process:204-237) [场景更新](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/scenes/GameScene.java#update:429-441)
- 人物 `destroy` 会清生命、移出调度和本层怪物集合，基础 NPC 非敌对、经验为零；手动再调用精灵死亡与走 `die` 并不等价，后者还会经过怪物的清层判定和掉落抽样。[人物](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/actors/Char.java#destroy,die) [NPC 初值](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/actors/mobs/npcs/NPC.java#L14-L19) [怪物](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/actors/mobs/Mob.java#destroy,die:567-582,die:625-643)

### 小恶魔的代币

首次按路线显示要求并记任务，已接但不足则带英雄名提醒。僧侣路线需 8 枚，魔像路线 6 枚即够；任务进行中相应怪物触发代币自动收取。生成时反复抽到未诅咒戒指，升级并按开关追加升级，最后反而设为诅咒。[入口与文本](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/actors/mobs/npcs/Imp.java#interact,tell) [代币和戒指](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/actors/mobs/npcs/Imp.java#L202-L220)

[WndImp 的消息和布局](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/windows/WndImp.java#L20-L27)用代币图和名称作标题，唯一按钮点击时读当前任务奖励。[按钮](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/windows/WndImp.java#WndImp:29-55) 移除传入的整叠代币而非最低需求量，再鉴定戒指并尝试拾取；鉴定使类型、等级和诅咒状态可知，不等于解除诅咒。[领奖](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/windows/WndImp.java#takeReward:58-69) [戒指鉴定](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/items/rings/Ring.java#identify) [基础鉴定](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/items/Item.java#identify) 特殊模式用幽灵的挑战文本，接着 `flee` 喊话、销毁人物并让精灵死亡，最后清奖励、置完成、删日志。[顺序](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/windows/WndImp.java#takeReward:71-77) [离场与完成](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/actors/mobs/npcs/Imp.java#flee,complete)

### 悲伤幽灵的两件装备

首次交谈按类型生成敌人，仅随机重生格有效时加入场景、显示任务、标记已接并记日志。已接但武器为空不显示；武器存在且未处理时只提醒并最多尝试十次换位，成功才更新位置和可见性。已处理才给选择。[交谈](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/actors/mobs/npcs/Ghost.java#interact:134-199) 处理要求已生成、已接、尚未处理且在任务深度，置 `processed` 并开放干玫瑰；`completed()` 看的是已生成且已处理，不等领奖。[处理与完成判断](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/actors/mobs/npcs/Ghost.java#process:338-346,completed:356-357)

[WndSadGhost 的文字和尺寸](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/windows/WndSadGhost.java#L19-L30)按 2 豺狼、3 巨蟹、1 或其他老鼠选图、标题和追加交付提示的正文。上、下按钮分别在点击时读取任务武器、护甲，不重新抽取或鉴定，生成时就已鉴定并按开关追加升级。[构造与两个按钮](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/windows/WndSadGhost.java#WndSadGhost:32-85) [生成](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/actors/mobs/npcs/Ghost.java#L308-L334) 无论拾取还是掉落，按开关显示挑战后告别，调用 `ghost.die(null)`，最后清掉两件候选并移除日志。[领取](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/windows/WndSadGhost.java#selectReward) [清理](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/actors/mobs/npcs/Ghost.java#complete:349-354)

### 制杖师的额外精金

未接先放任务物：骨灰优先随机选已有骨堆，否则找无堆格建骨堆；种子路线分两次尝试种植。成功才置已接并显示说明，即使没放成也会添加日志。已接按路线找骨灰或腐莓种子，找不到只提醒。[交谈](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/actors/mobs/npcs/Wandmaker.java#interact,tell,placeItem) 两根杖在生成时已随机并升级，第二根重抽到与第一根不同类，各自按开关再升级。[生成](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/actors/mobs/npcs/Wandmaker.java#L197-L213)

[WndWandmaker 预取的文本与尺寸](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/windows/WndWandmaker.java#L22-L34)中战斗、非战斗、精金和惊叹文本不决定选项；标题取提交物图和名字，按钮显示构造时两杖各自的名字，点击再读所选静态字段。构造已解引用物品，不能因回调判空就允许传空开窗。[构造](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/windows/WndWandmaker.java#WndWandmaker:36-71)

1. 关窗后按对象身份与当前找到的第一份骨灰比较，匹配且无诅咒就喊话并在制杖师处掉一份法杖精金；不是该骨灰才比较种子，匹配且数量大于一就喊字面量 `good` 并同样掉精金。这里不先尝试拾取，也不依赖挑战开关。[额外奖励](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/windows/WndWandmaker.java#selectReward:74-88) [查找](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/actors/hero/Belongings.java#getItem)
2. 按开关提示挑战，再对同一非空对象先 `detach` 一份、再 `detachAll`。单件第一次已移除；多件会先减量并尝试复制单件，即使复制异常返回空也不撤销减量，之后仍清掉余叠。整叠操作会清快捷栏并递归找原对象，找不到不会误删另一件。[扣料](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/windows/WndWandmaker.java#selectReward:90-98) [拆分和移除](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/items/Item.java#detach:204-238,detachAll)
3. 鉴定所选杖后按拾取结果处理；鉴定还公开当前充能，收进有主人的容器会附加充能器。用英雄名格式化告别，销毁人物、让精灵死亡，清两根杖和日志。[领奖和离场](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/windows/WndWandmaker.java#selectReward:100-110) [法杖](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/items/wands/Wand.java#identify,collect,charge:126-129) [完成](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/actors/mobs/npcs/Wandmaker.java#complete)

## 三位工匠并不都升级物品

第一、三位都要求同时有蘑菇和露珠瓶，有瓶无菇与无瓶分别提示；传给窗口的是蘑菇。[第一位](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/actors/mobs/npcs/Tinkerer1.java#interact,tell) [第三位](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/actors/mobs/npcs/Tinkerer3.java#interact,tell) [WndTinkerer](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/windows/WndTinkerer.java#L14-L18)和[WndTinkerer3](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/windows/WndTinkerer3.java#L13-L17)都显示物品图名，用空正文和空按钮文字，按固定宽度、间隔和按钮高度往下排。第一窗前两个按钮虽传 1 和 2，回调不读类型；第三窗唯一按钮也是关窗、销毁人物、精灵死亡，不扣蘑菇也不改瓶。第一窗第三个按钮叠加说明窗，原窗保留；说明窗用新露珠瓶作图，按钮只关闭说明。[第一窗](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/windows/WndTinkerer.java#WndTinkerer:20-65,selectUpgrade) [第三窗](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/windows/WndTinkerer3.java#WndTinkerer3:19-46,selectUpgrade) [说明](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/windows/WndDewDrawInfo.java#WndDewDrawInfo:32-76)

第二位无蘑菇只提示；有蘑菇时优先传未激活装置，其次普通激活装置，都没有传 `null`。[交谈](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/actors/mobs/npcs/Tinkerer2.java#interact,tell) 两种激活装置是各自直接继承物品的可堆叠类，只有二代不算持有普通激活装置。[普通](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/items/bombs/ActiveMrDestructo.java#L17-L23) [二代](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/items/bombs/ActiveMrDestructo2.java#L17-L23)

[WndTinkerer2 的三段消息、按钮、告别和布局](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/windows/WndTinkerer2.java#L21-L37)以蘑菇为标题，按传入装置的实际类型选正文和操作。各回调先关闭，再从当前英雄重新找蘑菇并扣一份，非使用打开时缓存的蘑菇；需未激活装置时也重新查并扣一份，缺失没有判空保护。[构造](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/windows/WndTinkerer2.java#WndTinkerer2:40-111) [查物顺序](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/windows/WndTinkerer2.java#selectUpgrade:119-127,selectRecharge:166-174)

- 未激活：升级给一件激活二代；充能则先后新建两件普通激活装置，各自完整执行拾取、成功日志或英雄处掉落。可堆叠不代表只有一次拾取。[升级和充能](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/windows/WndTinkerer2.java#selectUpgrade,selectRecharge)
- 普通激活：只有升级，给一件激活二代，不拿走原装置。[升级](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/windows/WndTinkerer2.java#selectUpgradePlus)
- 其余（包括空值）：只有新建，给一件普通激活装置。四条路径都在发完后才向英雄告别、销毁人物并让精灵死亡，没有调用制杖师任务完成方法。[新建及其他三条尾部](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/windows/WndTinkerer2.java#selectNew,selectUpgrade:134-139,selectUpgradePlus:156-161,selectRecharge:188-193)

## 网页版怎样拆

以下是移植建议。九个窗口各保留同名界面文件，放 `src/ui/windows/`，只管排版、文案展示、按键与弹窗层次。规则放 `src/logic/actors/mobs/npcs/`，由逻辑通过 `src/logic/outside.ts` 的输出接口请求交互；界面实现接口，逻辑不导入界面或画面。所有选择回调返回 `void`，一次操作的副作用按上述顺序同步完成，不等动画结束。

- `WndQuest` 接收头像标识、名字、正文、可选返回回调，只有首次铁匠任务需要在返回后继续；其他 `tell` 不能因显示提示而中止当前交谈。[首次铁匠](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/actors/mobs/npcs/Blacksmith.java#interact:59-78) [第五位工匠](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/actors/mobs/npcs/Tinkerer5.java#interact)
- 两铁匠窗口把各自的 `ItemButton` 合并为同目录 `ForgeItemButton.ts`，持有对象引用和点击回调。选择请求传模式、标题和 `(item: Item | null) => void`，背包是否可选由逻辑给出。各自的 `Blacksmith.ts`、`Blacksmith2.ts` 提供 `verify(left, right): string | null` 和 `upgrade(left, right): void`；界面只根据结果启用按钮，不把校验合并到提交。[两种校验](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/actors/mobs/npcs/Blacksmith.java#verify) [加固校验](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/actors/mobs/npcs/Blacksmith2.java#verify)
- `WndImp`、`WndSadGhost`、`WndWandmaker` 分别把领取规则移入 `Imp.ts`、`Ghost.ts`、`Wandmaker.ts`，请求中带展示数据，回答分别是确认、武器或护甲、第一或第二根杖。逻辑回调保留人物和交付物引用，按回答读取当时任务奖励；仅先关窗的顺序由界面保证，失败掉落位置、日志与人物离场由逻辑决定。[代币](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/windows/WndImp.java#takeReward) [装备](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/windows/WndSadGhost.java#selectReward) [杖](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/windows/WndWandmaker.java#selectReward)
- 三工匠窗口分别由 `Tinkerer1.ts`、`Tinkerer2.ts`、`Tinkerer3.ts` 提供可点动作和回调，第一、三位的退出动作可共用函数，说明按钮只在界面叠窗。第二位把两种升级分成不同动作，不靠相同按钮名判断是否扣装置。[第一位](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/windows/WndTinkerer.java#selectUpgrade) [第二位](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/windows/WndTinkerer2.java#selectUpgrade,selectUpgradePlus) [第三位](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/windows/WndTinkerer3.java#selectUpgrade)

逻辑保留物品虚方法与关卡掉落，发通知让界面记日志、由 `src/render/` 表现精灵和粒子、平台播放声音。通过注入的逻辑随机源执行生成、重铸、掉落和死亡判定，不为窗口另读时钟；模拟时间只随规则推进。[重铸](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/actors/mobs/npcs/Blacksmith.java#upgrade) [掉落](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/levels/Level.java#drop:980-1027) [死亡抽样](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/actors/mobs/Mob.java#die:625-637)

不把按钮和回调写进存档。四组任务由地牢集中写入和恢复，缺任务组时重置；沿用逻辑的存档接口，不在重开窗时重新生成候选。[地牢](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/Dungeon.java#L977-L983,L1105-L1117) 已生成时保存幽灵类型、深度、进度与两件装备，制杖师路线、进度与两杖，小恶魔路线、进度与戒指，第一位铁匠路线、接取、完成和重铸标记而非静态概率。[幽灵](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/actors/mobs/npcs/Ghost.java#L250-L288) [制杖师](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/actors/mobs/npcs/Wandmaker.java#L149-L182) [小恶魔](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/actors/mobs/npcs/Imp.java#L156-L184) [铁匠](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/actors/mobs/npcs/Blacksmith.java#L270-L298)

## 用哪些输入查差异

- 同一件已鉴定装备选两次应先报重复；两件同类同级不同对象不能报重复。用对象身份而非名称比较。再用左 0 右 1 通过等级检查，交换后失败；成功组合重选时取消应仍可确认。[校验](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/actors/mobs/npcs/Blacksmith.java#verify) [取消](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/windows/WndBlacksmith.java#itemSelector)
- 右件 3 级、初始概率且无余金，第三次恰抽到 0.5 不升级。用 Java 单精度逐步对照加金、减概率的临界值，不能改用双精度累加后再统一舍入，也不能在再次打开窗口时重置静态值。[抽样](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/actors/mobs/npcs/Blacksmith.java#upgradeChance,upgrade:173-186)
- 带两颗同叠腐莓种子应先掉精金、再整叠消失；单颗不掉精金。拆分与整叠删除要分开，找不到对象时不能用下标 −1 删除包末物品。[扣料顺序](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/windows/WndWandmaker.java#selectReward:78-98) [整叠删除](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/items/Item.java#detachAll)
- 同时带两种一代装置时要看到两个按钮；选充能且都收取成功，应触发两次拾取推进，原有激活叠增加两件。仅带激活装置时反而只扣蘑菇并新增二代；不能拿打包后可能变化的类名区分分支。[入口](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/actors/mobs/npcs/Tinkerer2.java#interact) [回调](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/windows/WndTinkerer2.java#selectRecharge,selectUpgradePlus) [堆叠](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/items/Item.java#collect:163-170)
