espd-v2/boss-king/king-r1 原文：

tree-d786b6d5fe7665da / task-79 / task-111 / task-222 已领取，05:13:59 +08 开始；待审稿 SHA256 与 ESPD HEAD 均一致，按九文件与上下游只读初审中。

tree-d786b6d5fe7665da / task-79 / task-111 / task-222 初审已确认阻塞：稿 L9/42/81–85 漏掉 DwarfLich.java:27 指定的 DwarfLichSprite.java:98–109，非相邻可见攻击在 play(attack) 之前同步 boneExplode；:51–95 九格界内逐格先随机召 RedWraith、再查英雄伤害/麻痹/失败，只有声光受可见且通行限制。之后仍经 MobSprite.java:23–25 → CharSprite.java:424–434 → Mob.java:445–448 普攻；不可见不触发骨爆。需逻辑同步处理，不能留给绘制或回调。另 L48 漏 28 层 BattleLevel.java:188–229 专用生成和补怪（不要求距离≥4），SummoningTrap.java:27–73 等。仍在核其余，稍后给完整原文。

写者注：05:23 已按上述行段核查；另核 RedWraith.spawnAt:136–155、Hero.damage:1257–1283、Level.randomRespawnCellMob:793–800。初审进程中断，06:39:58 核钟，06:40 原审续剩余，尚未收齐结论。
tree-d786b6d5fe7665da / task-79 / task-111 / task-222 06:40:08 已续。已核九主文件全篇、精灵、Mob/Actor/Char/Buff、首领关卡、工厂、死亡奖励、日记、手雷、召唤陷阱；明确退修：L42 与 L81–85 巫妖可见远攻同步骨爆后回调再普通命中，RedWraith.java:33,136–154 并非 Wraith，墓不清；L48 战场补怪不查距离，普通层同房第二只不设 originalgen，另有召唤陷阱；L11 漏 Char.java:141–143 可见音高耗随机及 :186–192 击杀，L60/70 日记显示动作有门槛；L77 手雷先抽路再恐惧；L42 吸血附魔不以自身为伤害来源。待核少量 PathFinder、场景、催眠等剩余上下游，争取 06:46 前完整返回，不重跑。
