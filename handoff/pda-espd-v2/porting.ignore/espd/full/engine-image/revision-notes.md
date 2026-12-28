### 有些动作不等当前动画

不能从动画名推断要执行哪条规则。[用镐凿墙](G/items/quest/Pickaxe.java#L62-L103)和[开硬墓](G/items/quest/Pickaxe.java#L104-L128)都先扣时并置忙，再以目标格和额外回调请求攻击。前者回调改墙、按楼层处理奖励，存在饥饿状态且尚未挨饿时再增加饥饿；后者改堆、生成红幽灵并更新显示。两者最终都调用操作完成而非攻击完成。反过来，[开箱](G/actors/hero/Hero.java#L853-L860)和[开门](G/actors/hero/Hero.java#L889-L901)成功分支扣时后播操作并等待，[主动搜索](G/actors/hero/Hero.java#L1917-L1926)对自己所在格播操作却直接 `spendAndNext`，预知受诅咒时耗时三倍。

同一动作名也不意味着同一对象。[英雄精灵构造](G/sprites/HeroSprite.java#L29-L65)已建立动作并播放待机或死亡，[场景创建](G/scenes/GameScene.java#L213-L216)在定位后又调用 `updateArmor`；它创建新的一套动画却不重新播放，当前动画仍指向先前的对象。

[DM300 远攻](G/actors/mobs/DM300.java#L105-L146)在自己或对方格子处于视野时才发出闪电，随后扣时、判命中和伤害，返回是否双方都不可见；近身才交给普通怪物。[精灵](G/sprites/DM300Sprite.java#L12-L41)先加闪电、转向，再播[未赋值的 zap](G/sprites/CharSprite.java#L48-L53)，即 `play(null)`，并不产生动画完成通知。[闪电寿命扣到严格小于零](G/effects/Lightning.java#L64-L71)才移除并回调 [DM300.call](G/actors/mobs/DM300.java#L225-L228) 执行 `next()`，不能把伤害也推迟到这里。若此时[暂停更新](G/sprites/CharSprite.java#L317-L321)主动传入空动画，[该精灵仍转交父类](G/sprites/DM300Sprite.java#L43-L51)，[身份比较](G/sprites/CharSprite.java#L423-L444)不排空；没有额外回调、攻击动画非空且操作动画也为空时，会匹配操作分支。

[天狗跳转](G/actors/mobs/Tengu.java#L158-L174)先请精灵移动，再移动角色、扣时。精灵[构造时播非循环跑步动画的副本，移动时直接定位、播放原件、转身并标为移动中](G/sprites/TenguSprite.java#L33-L59)，[只有原件完成](G/sprites/TenguSprite.java#L92-L103)才清移动、待机并唤醒在[精灵上等待的行动线程](G/actors/Actor.java#L186-L198)。这不同于 `next()`，也不同于[普通移动](G/sprites/CharSprite.java#L125-L140)由[运动补间结束](G/sprites/CharSprite.java#L408-L420)清标志、移除补间、通知角色并唤醒线程。[天狗远攻](G/sprites/TenguSprite.java#L62-L89)则与蝎子次序不同：先发手里剑，独立判定减速和麻痹，然后播施法并转身，手里剑回调才通知攻击完成。

### 同步动画监听与交还行动编号

镐子的攻击等待登记专用操作回调，不再另登记普通攻击；开箱、开门使用等待操作，主动搜索用 `operateWithoutWaiting`，不额外交还编号。

画面内部的监听可同步换帧、重播、接收空动画，不能把每次监听通知都当作一次攻击结算。按[等待约定](../../architecture/logic-core.md#要等画面放完的地方)，建议如下：

- `src/logic/actors/CharSprite.ts` 只发普通数据。需等待的攻击或操作由逻辑用 `waitFor` 登记后续规则，事件只带角色编号、动作、目标格和等待编号，不传函数或图像实例。结算时再读 `enemy` 或 `curAction`；天狗减速、麻痹的随机判定留在逻辑，在请求发射后、请求施法前执行。移动使用独立等待记录，天狗按原跑步动画、普通角色按运动补间完成，不把移动误作攻击放行。
- 界面按编号跟踪真正的完成来源：蝎子的等待延续到飞镖落地，DM300 等闪电而不是空动画；没请求等待的动作不另造编号。画面可多次通知，但同一编号只入队和交还一次。对已发出的等待，即使精灵不可见、被移除、动画被替换或因麻痹、冰冻暂停，也必须安排交还，不能只依赖末帧。
- `notify`、`ask`、`withdraw` 内不能调用 `GameInput`。在 `process()` 内发出的编号等本次返回，其他地方（包括 `finish`、`answer`）发出的等下一次 `process()` 返回，再交给 `GameInput.finish(id)`；这样怪物不会先结算再扣时。离层 `closeLevel()` 清除未完成等待而不执行后续规则，界面丢弃旧编号，编号不进存档。
