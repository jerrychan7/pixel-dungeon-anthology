const fs=require('node:fs'); const base=__dirname+'/'; let s=fs.readFileSync(base+'round-02/scores.md','utf8');
function replace(a,b){if(s.split(a).length!==2) throw Error(a); s=s.replace(a,b.replace(/\(~([\w/]+)#([^)]+)\)/g,(_,n,r)=>`(/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/${n}.java#${r})`))}
replace('[Zot 的非相邻攻击]', '两种爆炸还要看能否进入精灵攻击：[矮人巫妖](~actors/mobs/DwarfLich#canAttack)要求非相邻且弹道抵达目标；[Zot](~actors/mobs/Zot#doAttack)先减跳跃倒计时，到期且相邻就跳走。进入[怪物攻击](~actors/mobs/Mob#doAttack)后看攻击者所在格是否可见，不可见就直接普通攻击，不触发精灵爆炸；可见才调用精灵，之后照常花费攻击时间并返回假等待完成。\n- 在精灵方法内部，[Zot 的非相邻攻击]');
replace('两者相邻时都走父类攻击。','这两个精灵方法若收到相邻目标，都转父类精灵攻击。[飞弹回调](~sprites/ZotSprite#attack)和[巫妖攻击动画结束](~sprites/MobSprite#L22-L25)时的[默认处理](~sprites/CharSprite#onComplete:423-435)都会进入[怪物完成方法](~actors/mobs/Mob#onAttackComplete)，先对敌人普通攻击，再由[父类](~actors/Char#onAttackComplete)调用 `next()`。所以爆炸不致死但接下来的普通攻击杀死英雄，且满足[可见战斗的判败条件](~actors/Char#L124-L129,L149-L151,L186-L189)时，记录怪物死因而非爆炸物品。');
replace('两种爆炸都必须在攻击调用内结算，不能等动画完成或让渲染再提交一次。','按[攻击者可见性](~actors/mobs/Mob#doAttack)分流，只有进入非相邻精灵攻击才在当次调用内结算爆炸；不可见直接普通攻击，不等动画。');
replace('只通知原动作完成。','和[默认攻击动画回调](~sprites/CharSprite#onComplete:423-435)通知逻辑恢复时，须执行[后续普通攻击再放行调度](~actors/mobs/Mob#onAttackComplete)，不能重放爆炸，也不能只放行。');
replace('非相邻[巫妖攻击]', '攻击者可见且非相邻的[巫妖攻击]');
replace('在播放动画前就应能看到判败结果。','若爆炸致死，在播放动画前就应能看到判败结果。改成爆炸后仍活着、动画完成后才被普攻击杀，应按[怪物死因](~actors/Char#L186-L189)记录；再将[攻击者格改为不可见](~actors/mobs/Mob#doAttack)，验证不爆炸且直接普通攻击。');
fs.writeFileSync(base+'work.md',s);
