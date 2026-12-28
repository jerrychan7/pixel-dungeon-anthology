const fs=require('node:fs');const old=fs.readFileSync('round-01/mechanics.md','utf8');let t=old;
function change(a,b){if(t.split(a).length!==2)throw Error(a);t=t.replace(a,b.replaceAll('(~','(/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/'))}
change('把起点写在零号、计数置一，先走一步并写入、递增，再看地形','把计数置一、起点写在零号。每走一步，先取旧计数作下标并递增计数，再写格号，最后看地形');
change('按等级依次取四邻、八邻或第二圈那组偏移之一，逐方向传','按等级选取[四邻、八邻或五乘五去中心的所有偏移](/pd.ignore/espd/app/src/main/java/com/watabou/utils/PathFinder.java#setMapSize:44-59)。十级起用最后一组，内圈八格也在这 24 格里，方向重复也不去重。逐个偏移传');
change('收集角色、烧掉门和路障、压低高草','收集角色，遍历中若读到门或路障就改成余烬，读到高草就改成草地');
change('数组。\n\n## 实例的参数','数组。\n\n[普通门和高草](~levels/Terrain.java#L83-L99)可走但遮视，射程够时能被计入；路障既不可走又不属 `avoid`，按正常标志，[静态射线会减回计数、检查地形的实例则报告上一格](~mechanics/Ballistica.java#cast:182-190,build:82-95)。所以戒指和[第二种解离法杖](~items/wands/WandOfDisintegration2.java#onZap:39-63)虽都写了处理路障的分支，照这样的标志射过去却不会遍历到路障本身。\n\n## 实例的参数');
change('全失败返回 −1。','全失败返回 −1。[偏移包含中心](/pd.ignore/espd/app/src/main/java/com/watabou/utils/PathFinder.java#setMapSize:60-65)，所以可能重试直射。[快捷栏已在瞄准时](~ui/QuickSlotButton.java#L71-L78)，失败仍把上个目标的原格交给场景，不是取消。');
change('L43-L43,uncommonEffect:170-173)某分支也查前格','L43-L43,onZap:47-60,uncommonEffect:170-173)虽有查前格的 `uncommonEffect`，但 `switch (2)` 固定走默认分支 `commonEffect`，不会执行前者');
change('改门、路障与高草，收集角色后伤害','若遍历到门、路障与高草则按上述戒指规则改地形，收集角色后伤害');
change('，否则目的地受阻时伤人。','。目的地受阻时调用 `damage(maxDistance - 1 - bolt.dist, this)`，不保证掉血。恰到射程传 −1，对没有相应抗性或免疫、盾为零的普通活怪，[扣盾反而加一](~actors/Char.java#damage:256-291)；少一格传零也会[惊动怪物](~actors/mobs/Mob.java#damage:520-529)。');
change('白化种判敌人所在格有水而非检查隐身，守卫被动时也可能转追猎。','守卫被动时也可能转追猎。[白化种](~actors/mobs/AlbinoPiranha.java#act:64-85)只在提前判断追猎时用水代替隐身检查，未提前返回时还把敌人的 `invisible` 写成非水或飞行时为一、其余为零，再进[父类行动](~actors/mobs/Mob.java#act:156-185)重新刷新视野，未麻痹才选敌、查隐身。');
change('暂存区。','暂存区。\n5. [英雄行动](~actors/hero/Hero.java#act:475-506)也先经父类更新 `Level.fieldOfView`，麻痹会提前返回。否则[检查敌人](~actors/hero/Hero.java#checkVisibleMobs:1304-1337)时把这份视野内的敌对怪列为可见，但挑快捷栏候选还要排除心灵视野额外发现的怪和[自动瞄准失败](~ui/QuickSlotButton.java#autoAim)的怪。取最近者，同距保留先遇到的；只有旧目标不存在、已死或按此时尚未重算的 `Dungeon.visible` 不可见才用候选替换。发现新敌人会打断并取消休息，随后[不在休息或有心灵视野、察觉时才重新观察](~actors/hero/Hero.java#act:504-506)。');
change('保留写入前后计数变化，不让脚本数组默默增长','容量为 N 时，尝试写下标 N 应在[计数已变成 N+1 后](~mechanics/Ballistica.java#cast:182-194)抛错，不让脚本数组默默增长。测试间用 `onReset` 恢复未初始化状态，游戏换层不重置');
change('逻辑调用方发通知、传完成回调，保留','要等待时用 `waitFor(callback)` 把回调留在逻辑层，通知只带等待编号，画面完成后经 `GameInput.finish(编号)` 交回。闪电和[戒指](~items/artifacts/RingOfDisintegration.java#fx)则在逻辑内直接调回调，保留');
if(fs.readFileSync('work.md','utf8')!==old) throw Error('stale');fs.writeFileSync('work.md',t);
