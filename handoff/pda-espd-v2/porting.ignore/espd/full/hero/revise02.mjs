import fs from 'node:fs';
const src=fs.readFileSync('round-01/hero.md','utf8');
if(src!==fs.readFileSync('work.md','utf8')) throw Error('稿件不一致');
const lines=src.split('\n');
function after(n,text){lines[n-1]+='\n'+text}
function change(n,old,text){if(!lines[n-1].includes(old)) throw Error(`${n}: ${old}`);lines[n-1]=lines[n-1].replace(old,text)}
const paths=new Map();
for(const n of fs.readdirSync('.').filter(x=>x.endsWith('.cg'))){const m=fs.readFileSync(n,'utf8').match(/^\*\*(app\/[^*]+\/([^/*]+)\.java)\*\*/);if(m) paths.set(m[2],'/pd.ignore/espd/'+m[1]);}
after(11,'- `Dungeon.loadGame` 先清当前层，取英雄对象前把全局英雄置空，整个恢复结束才赋回。此时虚弱先经父类附着、已加入状态集合，但目标不等于全局英雄，因而返回假，不置 `weakened`，也不放电；恢复循环忽略返回值。故有虚弱状态不一定减力量。职业空串回退盗贼，未知非空名则抛错；专精解析异常就地回退 `NONE`。容器构造对象或恢复出错会返回空，并非悄悄换个职业。{Dungeon#L1074-L1075,L1129-L1133} {Char#restoreFromBundle} {Hero#restoreFromBundle,STR:195-203} {Buff#attachTo} {Weakness#attachTo} {HeroClass#restoreInBundle} {HeroSubClass#restoreInBundle} {Bundle#L85-L108}');
after(20,'\n`ready()` 更新的近战按钮和快捷栏各记自己的上次目标。近战从全部可见敌人按武器触及范围（空手按相邻）筛选，不剔除心灵视野表里的怪物，也不试射线；旧目标仍在候选中就保留，否则无候选时清空，有候选才随机抽一个。近战动画完成在攻击前写回这个目标，按钮按下时才取它的位置。另有草木气体在英雄存活、脚下有浓度且可见敌人数为零时续上阴影。{Hero#ready:584-593,onAttackComplete,checkVisibleMobs} {AttackIndicator#checkEnemies,L153-L170} {QuickSlotButton#autoAim,target} {Foliage#L45-L48}');
after(22,'\n阳春草也能结束休息：储量较多的治疗分支补到满血才清标志，用完剩余储量的分支没有这一步。{Sungrass#L80-L103}');
change(46,'33 层还移除找到的护符','非 33 层先把跟随改为拥有且原先跟随；33 层则对找到的十字架调用 `detachAll` 移走整叠');
after(48,'- 眩晕调用 `interruptMotion` 并不立即放行：`stop(false)` 置负进度，到下一次更新才报告完成。若没能改走邻格，旧移动仍要等这次完成；若启动了新移动，旧回调不再匹配当前 `motion`，不能清掉新移动的等待。{Char#move} {CharSprite#L142-L146,L408-L418} {Tweener#update,stop,L46-L49}\n- 复活入场取入口，返回入场用当前位置，两者都由闪现的 `appear(Char, pos)` 中断移动、调 `ch.move` 再摆放精灵。动态分派到英雄，即使同格也会走未飞行踩格和地衣判断，不自动搜索或按速度花时。坠落入场则先加残废，再按生命上限整除三至整除二的范围随机施伤，场景稍后才调用英雄的 `next`。{GameScene#L290-L300,L363-L363} {WandOfBlink#L41-L49,appear} {Hero#move} {Chasm#heroLand}');
after(62,'- 推箱羊及转角羊推动成功才让英雄进入羊的原格并调 `move`，没有镜像的 `spend`、`busy`；没推动仍返回真。{SheepSokoban#L69-L84} {SheepSokobanCorner#L79-L94}');
after(75,'- 镐子挖矿或开硬墓先花时、置忙，再发带专用回调的攻击动画。挖矿把矿脉改成墙，11–15、56–65 层给暗金（收不下掉脚下），27 层自动收集随机蘑菇，有饥饿状态且未挨饿还会增加饥饿。开硬墓直接把堆改为普通堆并在英雄周围召红怨灵。两种回调最后都显式走 `onOperateComplete`，不会再调 `onAttackComplete` 打上次的敌人。{Pickaxe#L51-L129} {CharSprite#L153-L157,L424-L444} {Hero#onOperateComplete}');
after(93,'- 坠落、返回、返回存档点、传送以及日志传送的 0、5、8 分支在校时和保存前另调 `checkPetPort`。它用过场自己的 `checkpet` 找本层首宠，只要求找到且 `fallIntoPit` 为假，不要求相邻；同样复制六项、销毁并置跟随，否则只保留拥有且跟随。故让远处宠物原本不跟随，分别从普通位置和弱地板房坠落，前者能带走，后者不能。{InterlevelScene#fall,returnTo,returnToSave,portal:452-456,journalPortal:508-514,checkpet,checkPetPort} {Chasm#heroFall:127-137}');
after(101,'\n回旋镖和 `JupitersWraith` 在投前记是否装备，已装备先把快捷栏转占位；已装备且只有一件才尝试卸下。诅咒导致卸下失败直接返回，成功只花装备时间、不 `next`。有其他角色作目标时，命中在 `proc` 内检查临时武器就是自己并回飞，失手则在 `shoot` 返回后由 `miss` 回飞。原已装备就复装、花负的装备时间并恢复快捷栏，否则尝试收回，收不下掉脚下。最后才按投前延迟 `spendAndNext`。正负花时不能预先抵消，沙漏可能中途耗尽，命中和失手的回飞还分别在驱散之前和之后。{EquipableItem#cast,L74-L85} {KindOfWeapon#L63-L73} {Boomerang#L57-L92} {JupitersWraith#L166-L199} {MissileWeapon#onThrow:47-58} {Hero#shoot,spend} {Item#cast:539-549} {Invisibility#dispel}');
change(105,'人物页取有效力量','力量药和强力药都直接加基础力量，后者还加生命及上限。人物页取有效力量');after(105,'   {PotionOfStrength#apply} {PotionOfMight#apply}');
change(109,'没有接收其返回值','该方法无返回值；附魔却可能再次掷攻击伤害并独立伤敌，即使因此击杀，父类仍先做防守方处理再查死活');after(109,'   {KindOfWeapon#L95-L96} {Weapon#L64-L76} {Luck#L41-L54} {BuzzSaw#L45-L69} {Char#attack:138-150}');
change(110,'地缚根不够时卸掉并只减余量，够时','地缚根储量小于或等于应吸收量时卸掉并只减余量，严格大于时');
after(114,'\n例如萨满施法调用魔法命中判断，把攻击抽值翻倍再比防御，命中直接以闪电为来源调用 `damage`，不走通常的随机减伤和 `defenseProc`。输血法杖按英雄当前生命整除十自伤，生命不足十也会把零传给 `damage`，仍可能中断。{Shaman#L73-L104} {Char#hit} {WandOfTransfusion#L61-L81,damageHero} {Hero#damage:1256-1268}');
change(129,'人物窗口长按图鉴还可调用 `playtest`，首次激活时循环 199 次逐次给升级差额，不能合并成一次大额经验；窗口在调用返回后仍直接改生命和力量、发物品。','人物窗口有两个图鉴长按入口：属性页仅在水中且无甲时调用 `playtest`，不另改数值；关卡统计页无条件调用，返回后还重设生命与上限、追加基础力量并发物，即便已激活也照做。`playtest` 本身只在首次激活时改血量、加力量并循环 199 次逐次给升级差额，不能合并成一次大额经验。');change(129,'#L284-L304','#L108-L112,L189-L204,L283-L304');
change(136,'先清当前行动','十字架新造时默认祝福且可堆叠，读档用保存的祝福值。死亡时先清当前行动');after(136,'{Ankh#L29-L40,L105-L117}');
after(139,'- 普通十字架不保证留下选择机会。可见战斗中英雄被普通攻击扣血致死，复活窗已经创建，返回攻击方法却继续 `Dungeon.fail`。若已无十字架则先提交失败，即使尚有另一枚也会尝试 `saveAll`，死者的未决复活窗因此立即关闭，销毁时清实例，再按原死因真正死亡。{Hero#die:1694-1706} {Char#attack:186-190} {Dungeon#fail,saveAll:1037-1040} {Window#L110-L117} {WndResurrect#destroy}');
change(140,'物品栏移除对应深度的钥匙及非唯一且未装备的其他物品','只遍历背包顶层副本，移除对应深度的钥匙及非唯一且未装备的其他物品');after(140,'  钥匙袋继承袋子的唯一属性，收集时可把钥匙装入其中，故袋内同层钥匙留存。查钥匙和遍历随身物品挑十字架用的是会进入子袋的迭代器，不能用该遍历来清理复活物品。{Belongings#getKey,L176-L187,L256-L292} {Bag#L17-L25,L119-L155} {KeyRing#L12-L26} {Item#L157-L161}');
change(151,'保存游戏时可撤回问题并按原死因结算','保存死者时先清未决记录并撤回问题，再按原死因结算，避免 `Doom` 再报败时重复结算');
change(153,'调度只用 `Actor` 时间，不读墙钟；平台时钟只供外层推进画面。','在 `enterLevel` 按模式执行闪现或坠落落地；过场携宠和楼梯邻近判定分开。调度只用 `Actor` 时间，不读墙钟；但胜负登记及拒绝复活可提交排行，读取职业、护甲档次、等级，用当帧毫秒时间组成详情档名并调用 `saveGame`，输入输出异常时详情档名置空。排行应从 `outside.ts` 注入的 `clock` 取当帧时刻。');after(153,'  {GameScene#L290-L300} {InterlevelScene#checkPetPort} {Dungeon#fail,win} {WndResurrect#L64-L69} {Rankings#L28-L29,L36-L56} {Game#L197-L197} {SystemTime#L6-L10}');
change(157,'取消和测试入口。快捷栏弹道、上次目标和交易价格判断放在逻辑','取消和按页区分的图鉴长按入口。快捷栏弹道和最近目标、近战目标及其候选随机抽取、交易价格判断都放在逻辑，分别保存两种目标');after(157,'  {AttackIndicator#checkEnemies,target} {WndHero#L189-L204,L283-L304}');
change(159,'不能在通知中重入。','不能在通知中重入。每个编号只执行绑定的回调一次，镐子的专用回调取代普通攻击；麻痹、冰冻暂停播放时更新仍通知完成，不等解冻。移动完成只释放当前移动，旧编号不得释放替换后的移动。');after(159,'  {CharSprite#L254-L262,L315-L321,L408-L444} {Pickaxe#L66-L129}');
change(171,'普通复活窗打开时触发保存','从未祝福的存档数据恢复十字架，分别用可见普通攻击和无额外报败的直接伤害致死，前者自动关窗，后者在复活窗打开时手动触发保存');
after(171,'- 带虚弱读档，核对集合有状态而有效力量不扣二；分别输入未知职业和未知专精，前者英雄对象恢复失败，后者只回退专精。近战范围内放两只等距敌人且无旧目标，固定规则随机抽第二只；若两者都可瞄且不在心灵视野表，快捷栏仍保留先扫描到的第一只。{Weakness#attachTo} {HeroClass#restoreInBundle} {HeroSubClass#restoreInBundle} {Bundle#L85-L108} {Hero#checkVisibleMobs} {AttackIndicator#checkEnemies}');
const out=lines.join('\n').replace(/\{([A-Za-z0-9]+)#([^}]+)\}/g,(_,name,fragment)=>{if(!paths.has(name))throw Error(name);return `[${name}.java](${paths.get(name)}#${fragment})`});
fs.writeFileSync('work.md',out);
