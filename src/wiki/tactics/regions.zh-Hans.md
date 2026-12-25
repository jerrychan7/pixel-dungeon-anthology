## {region.5} {#sewers}

<!-- rules: logic/actors/mobs/Swarm.ts logic/actors/mobs/Crab.ts logic/actors/mobs/Albino.ts logic/actors/mobs/Goo.ts logic/actors/mobs/npcs/Ghost.ts logic/actors/mobs/FetidRat.ts logic/actors/mobs/CursePersonification.ts | digest: 0e192956a0a1 -->

**【规则】**

- {actors.mobs.Swarm}挨打时会分裂到身边的空格。
- {actors.mobs.Crab}移动得比你快。
- {actors.mobs.Albino}咬人会造成{actors.buffs.Bleeding}。
- 首领是{actors.mobs.Goo}。

**【建议】**

- 在走廊或门口打{actors.mobs.Swarm}：[旁边空格少，分裂的地方就少](entry:actors.mobs.Swarm)。
- 别指望甩掉{actors.mobs.Crab}：[它跑得快](entry:actors.mobs.Crab)，生命不多时先别惊动它。
- 打首领前把生命回满，带上治疗手段：{actors.mobs.Goo}[动起来以后楼梯就被淹了](entry:actors.mobs.Goo)，退不回去。打法见[首领](page:tactics/bosses#goo)。

**任务：{actors.mobs.npcs.Ghost}**（{ghost.floors} 层之一）

- 要玫瑰时，[只有他所在那一层的怪物算数](entry:actors.mobs.npcs.Ghost)，最多打到第 {ghost.kills} 只一定出。
- 要鼠头时，目标是{actors.mobs.FetidRat}，它挨打时[放出麻痹气体](entry:actors.mobs.FetidRat)：能远程就远程打。
- 要除掉{actors.mobs.CursePersonification}时，它[会把你撞退一格](entry:actors.mobs.CursePersonification)：背后别是深渊或陷阱。

## {region.10} {#prison}

<!-- rules: logic/actors/mobs/Skeleton.ts logic/actors/mobs/Thief.ts logic/actors/mobs/Shaman.ts logic/levels/PrisonBossLevel.ts logic/actors/mobs/npcs/Wandmaker.ts | digest: 0d660f146e20 -->

**【规则】**

- {actors.mobs.Skeleton}死时爆炸，伤到周围一圈。
- {actors.mobs.Thief}偷走背包里的东西后逃跑，打死它才拿得回来。
- {actors.mobs.Shaman}隔着距离放电，站在水里的目标受伤更重。
- 首领是{actors.mobs.Tengu}。

**【建议】**

- {actors.mobs.Skeleton}血少时，能隔开距离用远程收尾就隔开：[爆炸只伤贴着的](entry:actors.mobs.Skeleton)；躲不开就先保证护甲在身。
- 被偷了马上追：{actors.mobs.Thief}[死时掉出偷走的东西](entry:actors.mobs.Thief)。
- 打{actors.mobs.Shaman}时离开水面并贴上去：[水里挨电更痛](entry:actors.mobs.Shaman)，贴身时它只能近战。
- 进竞技场前在门外的房间[找到钥匙箱](entry:items.keys.IronKey)。

**任务：{actors.mobs.npcs.Wandmaker}**（{wandmaker.floors} 层之一）

- 完成后两根法杖[任选一根](entry:actors.mobs.npcs.Wandmaker)，各职业都能施放，值得做。

## {region.15} {#caves}

<!-- rules: logic/levels/CavesLevel.ts logic/actors/mobs/Bat.ts logic/actors/mobs/Brute.ts logic/actors/mobs/Spinner.ts logic/actors/mobs/DM300.ts logic/actors/mobs/npcs/Blacksmith.ts | digest: 659cc206eac9 -->

**【规则】**

- 这一区视野比前面短，只看得 {caves.view} 格。
- {actors.mobs.Bat}移动快，打中你能回血。
- {actors.mobs.Brute}生命很低时发怒，伤害大增。
- {actors.mobs.Spinner}让你{actors.buffs.Poison}后逃开，沿路留下蛛网。
- 首领是{actors.mobs.DM300}。

**【建议】**

- {actors.mobs.Brute}快发怒时集中打死它：[发怒以后打人更痛](entry:actors.mobs.Brute)。
- 别急着追{actors.mobs.Spinner}：[它后退时一路结网](entry:actors.mobs.Spinner)。
- 打首领前备好治疗手段：它[一路放毒气](entry:actors.mobs.DM300)。打法见[首领](page:tactics/bosses#dm300)。

**任务：{actors.mobs.npcs.Blacksmith}**（{blacksmith.floors} 层之一）

- 交 {blacksmith.gold} 块{items.quest.DarkGold}的那种：[挖矿要花饥饿值](entry:actors.mobs.npcs.Blacksmith)，带够食物再挖。
- 取蝙蝠血的那种：手持{items.quest.Pickaxe}给{actors.mobs.Bat}[最后一击](entry:actors.mobs.npcs.Blacksmith)。
- 奖励是[重铸](entry:actors.mobs.npcs.Blacksmith)一次。

## {region.20} {#city}

<!-- rules: logic/actors/mobs/Elemental.ts logic/actors/mobs/Warlock.ts logic/actors/mobs/Monk.ts logic/actors/mobs/Golem.ts logic/actors/mobs/npcs/Imp.ts | digest: 8f022b2a1197 -->

**【规则】**

- {actors.mobs.Elemental}会点着人，不怕火，冰冻伤它。
- {actors.mobs.Warlock}隔着距离放暗影箭。
- {actors.mobs.Monk}能打掉你手上的武器。
- {actors.mobs.Golem}护甲厚，出手慢。
- 首领是{actors.mobs.King}。

**【建议】**

- 不要用火对付{actors.mobs.Elemental}：[它免疫](entry:actors.mobs.Elemental)。
- 尽快贴到{actors.mobs.Warlock}身边：[紧挨着时它只用近战](entry:actors.mobs.Warlock)，护甲能减伤。
- 武器被{actors.mobs.Monk}打掉后立刻捡回：[武器掉在脚下](entry:actors.mobs.Monk)。
- 别把{items.scrolls.ScrollOfTerror}或{items.scrolls.ScrollOfLullaby}指望在{actors.mobs.Golem}身上：[它免疫](entry:actors.mobs.Golem)。

**任务：{actors.mobs.npcs.Imp}**（{imp.floors} 层之一）

- 要 {imp.golem} 个或 {imp.monk} 个{items.quest.DwarfToken}。奖励是[高等级但带诅咒的戒指](entry:actors.mobs.npcs.Imp)：戴上前想好，戴上就脱不下来。

## {region.26} {#halls}

<!-- rules: logic/levels/HallsLevel.ts logic/items/Torch.ts logic/actors/buffs/Light.ts logic/actors/mobs/Succubus.ts logic/actors/mobs/Eye.ts logic/actors/mobs/Scorpio.ts logic/levels/HallsBossLevel.ts | digest: 233f2030bb32 -->

**【规则】**

- 视野随层数缩短；首领层以外每层生成一支{items.Torch}。
- {actors.mobs.Succubus}会{actors.buffs.Charm}你。
- {actors.mobs.Eye}的射线无视护甲。
- {actors.mobs.Scorpio}只在不相邻时攻击。
- 首领是{actors.mobs.Yog}。

**【建议】**

- 点上{items.Torch}再探路：[视野会扩大](entry:items.Torch)，能先发现敌人。
- 贴到{actors.mobs.Scorpio}身边打，最好堵在死路或门口：[相邻时它不能攻击](entry:actors.mobs.Scorpio)，只会想拉开。
- 生命少时躲开{actors.mobs.Eye}的直线，拐到墙后：[射线沿直线飞，穿甲也没用](entry:actors.mobs.Eye)。
- 进最后一层前带足治疗手段和远程手段：[楼梯会消失](entry:actors.mobs.Yog)。打法见[首领](page:tactics/bosses#yog)。
