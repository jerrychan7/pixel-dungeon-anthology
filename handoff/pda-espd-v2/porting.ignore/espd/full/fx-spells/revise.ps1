$ErrorActionPreference='Stop'
$d='porting.ignore/espd/full/fx-spells'
$p="$pwd/$d/work.md"
$t=[IO.File]::ReadAllText($p)
function fix($a,$b){if(!$script:t.Contains($a)){throw $a};$script:t=$script:t.Replace($a,$b)}
fix '在发射前就记住碰撞格角色。是自己则直接传送、播音并耗时交还；否则' '在发射前就记住碰撞格角色。[取消选格](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/items/artifacts/LloydsBeacon.java#L190-L210)不做事；否则先解除隐身，深度超过二十扣两点、其余扣一点并刷新快捷栏。选中自己不计算弹道，或另选一格但碰撞到自己，两者都直接传送、播音并耗时交还。其他情况即使空格或传送失败也已扣费，'
fix '### 复用时哪些参数重新抽' ('[闪现杖](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/items/wands/WandOfBlink.java#fx,onZap,appear)发白弹、播音后，非推箱层立即隐藏使用者精灵，这是显示开关而非隐身状态。到达才重新显示，碰撞格空则在那里出现，有人则距离大于一时退到路径前一格，否则留在原位，随后观察并刷新迷雾。推箱层不隐藏，抵达时警告、解除隐身并返回，不移动但[外层仍扣费并耗时](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/items/wands/Wand.java#L384-L391,wandUsed)。'+"`n`n"+'### 复用时哪些参数重新抽')
fix '远程两端皆不可见时' '远程两端都不在 `Level.fieldOfView` 时'
fix '先放攻击者到防御者的弧、递归命中再显示。' '触发后先放攻击者到防御者的弧、递归命中再显示；递归也是先加弧，传入伤害小于一时立即返回，弧仍在。[电击的遗物重载](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/items/weapon/enchantments/Shock.java#L24-L27)直接返回假。'
fix '再结算伤害或麻痹，不按读出的可见标记筛选。' '不按读出的可见标记筛选。水中非飞行者使伤害翻倍且沿用到后续目标；伤害足以致死时改扣当前生命减二并麻痹，否则照扣。'
fix '画向传入格，回调却把预先投射得到的命中格传给结算再刷新快捷栏' '按[等级选择四邻、八邻或第二圈](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/items/artifacts/RingOfDisintegration.java#blast)，逐方向用 [cast](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/mechanics/Ballistica.java#L166-L191) 重写静态轨迹。画向 `trace[min(distance, 射程) - 1]`，不是传入邻格，相邻墙可画回自身。回调虽传入命中格，结算实际截短静态距离，从下标一遍历到截短距离减一，沿途收集角色、改地形并处理伤害，再刷新快捷栏。必须在下一方向覆盖轨迹前同步完成'
fix '近身沿用父类，远程任一端在视野内才由' '近身沿用父类，远程任一端在 `Level.fieldOfView` 内才由'
fix '不能把所有 `sprite.zap` 都改成阻塞调用。' ('[怪物行动](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/actors/mobs/Mob.java#L157-L185)经[角色行动](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/actors/Char.java#L83-L86)按行动者重算共享的 `Level.fieldOfView`，不是[英雄观察](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/Dungeon.java#L1267-L1274)写的 `Dungeon.visible`。术士、萨满与[贝壳远程攻击](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/actors/mobs/Shell.java#doAttack)判断前者的两端。贝壳可见时先对敌人发闪电，随后无论可见与否都 `zapAll(10)`、花时间、判命中，返回可见性的反值；同一目标可能再被群攻选到。'+"`n`n"+'不能把所有 `sprite.zap` 都改成阻塞调用。')
fix '每次[精灵施法]' '[贝壳受伤](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/actors/mobs/Shell.java#damage,act)时有充能就先对周围放电，行动时随机条件成立且英雄存活可先群攻。[塔行动](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/actors/mobs/LitTower.java#act,checkOtiluke,doAttack)在英雄存活、距离小于五且有奥提鲁克时传英雄格群攻，接着尝试扔物并执行父类行动，普通攻击入口只返回假。这些受击或父类行动之前的放电读当时共享视野的两端，不提前重算。每次[精灵施法]'
fix '路径任一处可见就等攻击动作' '路径任一处在 `Dungeon.visible` 内就等攻击动作'
fix '之后才检查攻击动画和两个端点' '之后才检查攻击动画并重新读 `Dungeon.visible` 的两个端点'
fix '则在[攻击动画结束]' '沿用[怪物出手](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/actors/mobs/Mob.java#doAttack)，只看自身格的 `Dungeon.visible`。可见时先出手、花一次攻击延迟并返回假，即使相邻也会发弹；不可见时直接攻击再花攻击延迟并返回真，不发弹。可见时在[攻击动画结束]'
fix '对当前敌人攻击，再由' '对当前敌人调用[各拳的攻击](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/actors/mobs/Yog.java#L384-L412,L614-L646)，相邻走父类，非相邻在攻击内部另花一次攻击延迟才判命中，钉刺拳命中还可能缠绕；不可见时直接攻击也有这笔远程耗时。动作完成分支再由'
fix '杖和戒指同步结算不登记等待。' '光束杖、闪电杖和解离戒指同步结算不登记等待；飞弹杖登记等待，闪现的精灵隐藏和恢复分别随发射和到达通知，不从解除隐身推算。'
fix '登记不等于强制停循环。' '登记不等于强制停循环，远程主攻击仍按两端共享视野决定是否停。'
fix '用假画面分别检查杖' '用假画面构造英雄看不见但行动怪物能看见敌人的萨满远攻，应发闪电并等待；再比较可见拳头近战和远攻，都等弹到，只有后者多花一次攻击延迟。分别检查杖'
[IO.File]::WriteAllText($p,$t)
