已有终报，现直接补发。tree-d786b6d5fe7665da / task-79 → task-126 → 本地 task-126-r02。2026-12-27 06:54:16–06:57:36（北京时间）。ESPD a370e2d785e630e8eeab4d96a7c5199d70431b6b。相邻稿 SHA256 已核：accdd637b72a9ef5bfed9f9c7ecb6da6818152a498f519ed85c4c04efe900c5c → c04956433b4f6eca55ed5343517abbb17236758d845e2049a4cd7c779556b9b1。

复审通过。原八项必改均已解决，无新增必改项。仅审完整差异、初审意见和必要上下文，以 ESPD CodeGraph 核实，源码相对 app/src/main/java/com/github/epd/sprout/，引擎另注：
1. 二稿 L76–78、99：森林镖的额外伤害、先攻防处理再判死、巨蟹格挡来源及空来源与直接坠坑死亡的区别均已写清。见 items/weapon/missiles/ForestDart.java:45–65、actors/Char.java:129–160,256–269、actors/mobs/npcs/Ghost.java:550–573、levels/features/Chasm.java:163–166。
2. L72–74、138：可见远攻只等飞镖抵达，届时取当前敌人；不可见同步，施放动画不重复结算。见 sprites/GnollTricksterSprite.java:38–57、sprites/GnollArcherSprite.java:37–56、actors/mobs/Mob.java:429–448。
3. L103–107：森林补怪门槛、顺序、内层无限找格和两次均匀随机取值已纠正。见 levels/FieldLevel.java:170–209、levels/Level.java:793–800、com/watabou/utils/Random.java:37–39。
4. L127–129：复活分流、未锁层剔除怪物而不结算、重谈不补目标正确。见 scenes/InterlevelScene.java:437–449、levels/Level.java:379–388、actors/mobs/npcs/Ghost.java:134–196。
5. L123–125：空奖品不写、恢复异常、外部强转、武器缺失不开窗及空甲先关窗后失败均已区分。见 com/watabou/utils/Bundle.java:81–108,243–253、windows/WndSadGhost.java:65–106。
6. L31、135–140：嵌套类同文件并列导出、就近多语言、界面仅持编号、只读验槽、确认按槽序处理原对象且不复验，已对齐架构和两个窗口。见 docs/architecture/logic-core.md:405–439,613–620、boundaries.md:54–61,112–114、windows/WndBlacksmith.java:49–102、WndBlacksmith2.java:55–110、WndBag.java:387–403,435–444。
7. L21、24、138–139：窗外点击、返回接取、两种采掘的耗时与回调、仅墙分支加饥饿及无目标警告均已补齐。见 ui/Window.java:46–55,128–145、items/quest/Pickaxe.java:53–132。
8. L88–90：已有状态复用、附着失败与异常、免疫实例、先播火、毒时长覆盖均正确。见 actors/buffs/Buff.java:23–81、actors/mobs/npcs/Ghost.java:460–480。

建议，非阻断：L114「并生成逃跑的天狗」宜写「并尝试在原格生成逃跑的天狗」。actors/mobs/Tengu.java:108–112 先置击杀标志，再调 actors/mobs/TenguEscape.java:147–163；只有可通行且查不到角色才生成，否则返回空。二稿对弓手实际判断的击杀标志与共享钥匙记录已写对，不影响本单元接口和结算。另核点格计数、瓶的构造时缓存、极速戒两次升级仍为 +10 的例子均成立。

全程只读，未改文件、未操作任务板、未重跑检查。06:57:36 审结停工，07:06 仅补发终报，未新测。
