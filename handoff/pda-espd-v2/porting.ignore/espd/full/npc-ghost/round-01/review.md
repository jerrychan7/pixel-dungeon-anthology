tree-d786b6d5fe7665da / task-79 → task-126 → task-220，已 complete（审核完成，不是稿件通过）。以下为可保存的完整初审原文。

2026-12-27 05:13:49+08:00 开始，期间中断，06:46:42 核钟续审，06:47:07+08:00 审结。ESPD a370e2d785e630e8eeab4d96a7c5199d70431b6b，round-01/npc-ghost.md SHA256 accdd637b72a9ef5bfed9f9c7ecb6da6818152a498f519ed85c4c04efe900c5c 已核。通读 117 行稿和三主文件，CodeGraph 核调用、继承与真实实参；没改文件。结论：退修，以下必改项完成后换人按差异复审。证据路径相对 app/src/main/java/com/github/epd/sprout/，引擎另注明。

1.【必改，稿 L67、71、84、90】漏了直接引用弓手的 items/weapon/missiles/ForestDart.java:16,45-65，且“命中→必传攻击者给 damage”不成立。MissileWeapon.java:47-58 → actors/hero/Hero.java:298-305,1195-1200 → actors/Char.java:129-160。森林镖 proc 先另以镖自身为来源调用 damage；诡术师和弓手继承 Gnoll、腐臭鼠继承 Rat，取 Random.Int(2d,5d)，巨蟹走 Int(d,2d)，上界不含（com/watabou/utils/Random.java:29-31）。后者即使 enemySeen 也不挡镖本身，仅挡后续以角色为来源的伤害（actors/mobs/npcs/Ghost.java:550-564）。若 proc 已杀敌，仍先执行防御处理，如腐臭鼠仍会播气体，Char.java:146-151 才提前返回，不再打第二次。另稿 L84 提到 null 时要分清活蟹 damage(...,null) 转父类后在 Char.java:256-269 的 src.getClass() 抛错（actors/mobs/Mob.java:520-529），并非 die(null)；真实坠坑是 levels/Level.java:1235-1241 → levels/features/Chasm.java:163-166，直接 die(null) 仍过任务结算。

2.【必改，稿 L67、77、90、110】可见远攻不是通用攻击帧结束时结算。sprites/GnollTricksterSprite.java:30,38-57 和 sprites/GnollArcherSprite.java:29,37-56 分别创建 CurareDart / Dart 作显示，播的是 attack.clone() 得到的 cast；只有飞镖抵达 sprites/MissileSprite.java:22-27,64-74 的回调才调 ch.onAttackComplete()，不触发镖物品 proc，也不因 cast 放完再结算一次。近邻分支才 super.attack；sprites/CharSprite.java:423-441。移植须等飞行对应的一个编号，完成时读取当时的 enemy 再 attack、next；不可见仍同步。actors/mobs/Mob.java:429-448，actors/Char.java:539-541。

3.【必改，稿 L88】“初建重抽格，补怪只试一次”把调用次数当成找格次数。levels/FieldLevel.java:16,170-209 继承 levels/Level.java:793-800，randomRespawnCellMob 自己无限抽到可通行、不可见且 Actor.findChar 为空为止，不返回 -1；无合适格时两条路都可能卡住。补怪仅 mobs.size()<10 才造，先选种、置游荡、找格，之后才看英雄存活；不能先查英雄或写成单次掷格。另 L90 “正态”宜写 NormalIntRange，实为两次 Math.random 相加缩放截断，不能用高斯采样（com/watabou/utils/Random.java:37-39）。

4.【必改，稿 L11、57-60、97-102】漏复活重置后任务怪丢失。未祝福十字章接受复活且关卡未锁：actors/hero/Hero.java:1675-1706、windows/WndResurrect.java:48-57、scenes/InterlevelScene.java:191-193,437-449 → Dungeon.java:692-698 → levels/Level.java:379-388。三 NPC 留下，三任务怪和弓手继承 actors/mobs/Mob.java:798-800 返回假，直接剔除，不跑 die、process 或弓手计数；只重建 createMobs，不重跑 SewerLevel.createItems（levels/RegularLevel.java:182-235、levels/SewerLevel.java:85-111；actors/mobs/Bestiary.java:63-83）。已接未杀时 given 仍真，幽灵只催促，不重造目标；不能把重置当击杀或自动补任务怪。

5.【必改，稿 L58、61、102、108、111】可空奖品的失败路径没有落到结果。actors/mobs/npcs/Ghost.java:250-288,349-354，app/src/main/java/com/watabou/utils/Bundle.java:81-108,243-253：领取清空后即使 spawned 仍真，null 对象键也不写；缺键、实例化或恢复异常可得 null，错误非空类型在 Ghost 的外部强转处报错。只武器为空则不弹窗；武器有而甲恢复为空且已处理，仍给两个按钮，点甲在 windows/WndSadGhost.java:76-106 先 hide 再解引用失败，根本不到掉地、告别、死亡、清任务。不能把 null 当拾取返回 false、自动补奖或去掉按钮。正常读档不重抽品种，但 items/Item.java:487-501 会按正负等级重放升级/降级。

6.【必改，稿 L108-111】与 docs/architecture/logic-core.md:405-439,613-620 和 docs/architecture/boundaries.md:54-61,112-114 对齐。两 Quest 和 Ghost 内四怪按约定各在外类文件中并列导出，不另把嵌套类拆成六个文件；名字描述走就近 i18n，不笼统全放 content。明确锻造/领奖规则属于逻辑任务对象，界面不能直接调用 upgrade 或持有物品实例；按物品编号走只读查询验槽和 GameInput 回答，确认处理按槽序作用于原对象，不二次验，选奖只回选项、回调再取静态对象。真实入口 windows/WndBlacksmith.java:49-102、WndBlacksmith2.java:55-110、WndSadGhost.java:65-106；背包还拒绝无名字物，点下时若已不在所开包且未装备则只隐藏不回传（windows/WndBag.java:387-403,435-444）。

7.【必改，稿 L19-21、110-111】首次接铁匠不只物理返回键，点窗口外也走 onBackPressed（ui/Window.java:46-55,128-145 → actors/mobs/npcs/Blacksmith.java:57-78）。采掘两种命中都先 spend(2)、busy，再等自定义攻击回调；装饰墙改地形与发放后，存在 Hunger 且尚未饥饿至极还要 satisfy(-STARVING/50) 并刷新，硬墓分支没有该饥饿调用，均最后 onOperateComplete；没有目标只警告。items/quest/Pickaxe.java:31,53-132，actors/buffs/Hunger.java:20-21,92-107。不能只等硬墓或省去耗时/饥饿。

8.【必改，稿 L71、78】把尝试附着和实际生效分开。actors/buffs/Buff.java:23-33,58-65,75-81：优先复用已有实例，否则 append 即使 attachTo 返回假仍可返回未附着对象；异常返回 null。诡术师仍直接 reignite/set，免疫不等于已点燃或中毒，null 则在此失败。实际可选中更近的友军宠物，宠物免疫 Poison（actors/mobs/Mob.java:235-252、actors/mobs/pets/PET.java:33-40,283-298）；英雄的 MagicImmunity 也免疫 Burning/Poison（actors/hero/Hero.java:1955-1962，actors/buffs/MagicImmunity.java:36-44）。可燃格先播 4 单位火，与附着成功无关；旧毒时长是覆盖，不是累加（actors/mobs/npcs/Ghost.java:460-479、actors/buffs/Poison.java:33-35）。

【建议，非阻断】L7-9 补 scenes/GameScene.java:791-797、actors/hero/Hero.java:1436-1439,1503,473-486,509-532：handle 只排动作，-1 返回假；next 后才由调度执行，交谈不固定扣拍但仍计 moves/currentmoves。L94-95 补 actors/mobs/Mob.java:724-759 的瓶是构造时缓存；actors/mobs/Tengu.java:108-112 和 TenguEscape.java:73-82 共用 tengukey，提前发会阻止弓手再抽，Dungeon.java:208-209,949,965-968,1083-1096,1141 说明标志存读。L115 可用已鉴定未诅咒的 +9 极速戒做第一件，+2 材料通过第一位验证，调用两次 upgrade 仍停在 +10，不等于等级必加二（items/rings/RingOfHaste.java:74-86）。

已核无须推翻：两位铁匠的门槛和消耗顺序、重铸概率跨对话、幽灵击杀写神器下标 10 而初始化写 12、弓手第 51 次仍先试概率、巨蟹计步不存档。没有执行 Git 写操作、安装、联网、建索引或 generate/status；本轮到此停。
