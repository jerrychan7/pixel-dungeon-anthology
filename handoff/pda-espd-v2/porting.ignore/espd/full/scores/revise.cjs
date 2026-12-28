const fs=require('node:fs'); const base=__dirname+'/'; let s=fs.readFileSync(base+'round-01/scores.md','utf8');
function replace(a,b){if(s.split(a).length!==2) throw Error(a); s=s.replace(a,b.replace(/\(~([\w/]+)#([^)]+)\)/g,(_,n,r)=>`(/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/${n}.java#${r})`))}
replace('### 两个最深层不能合并','[存档预览](~GamesInProgress#check)先按职业查缓存；未命中才开游戏文件，异常时缓存空结果。[预览方法](~Dungeon#preview)不恢复整局，深度为 -1 时直接读根包里的 [maxDepth](~Statistics#DEEPEST,storeInBundle:74-74)，而不是 `maxDepthReal`。\n\n### 两个最深层不能合并');
replace('三路都只在 `orbObtained` 为假时给护符，最后统一置真并返回假。','三路都只在 `orbObtained` 为假时给护符，最后统一置真并返回假。\n- 特别注意[首次无信标的分支](~actors/mobs/npcs/OtilukeNPC#interact:110-125)：[自动拾取](~items/Item#autocollect)开启且[护符拾取成功](~items/quest/Amulet#doPickUp)时，会在对话返回前[先保存再切场](~items/quest/Amulet#showAmuletScene)。这时[游戏存档](~Dungeon#saveAll:1027-1035,saveGame:986-998)已含本局救援徽章，但 `orbObtained` 仍是假；拾取传真使 `noText` 为假，[主动结束](~items/quest/Amulet#execute)传假则相反。保存若向外抛输入输出异常会跳过切场。成功切场后[游戏场景销毁](~scenes/GameScene#destroy)只另存全局徽章，不补存整局；若没有其他保存，选择[留下](~scenes/AmuletScene#onBackPressed)再经[继续模式恢复](~scenes/InterlevelScene#L188-L190,restore)，复谈就会走已救但未给护符的分支，仍会掉护符。\n- ');
replace('按怪物报败。','按怪物报败；若[防御等处理已致死](~actors/Char#L138-L151)，则提前返回，不到这一步。[苔藓骷髅死亡](~actors/mobs/MossySkeleton#L84-L105)另在遍历邻格时记下英雄是否被杀，遍历后才报怪物死因。');
replace('和[Zot 精灵]', '、[塔爆炸](~actors/mobs/Tower#L167-L171)和[Zot 精灵]');
replace('不能仅凭攻击者的类型推断模板。','不能仅凭攻击者的类型推断模板。[Zot 的非相邻攻击](~sprites/ZotSprite#attack,explode:109-126)登记飞弹回调后就在这次攻击里爆炸并检查死亡，回调只调用 `ch.onAttackComplete()`；[矮人巫妖的非相邻攻击](~sprites/DwarfLichSprite#attack,boneExplode:68-90)先爆炸造成伤害、可能麻痹并判败，再播放攻击动画。两者相邻时都走父类攻击。');
replace('[两种]', '[普通毒]'); replace('[毒](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/actors/buffs/LokisPoison.java#onDeath)', '、[洛基之毒](~actors/buffs/LokisPoison#onDeath)');
replace('则在死亡回调里报败；','则在死亡回调里报败。[毒雾](~actors/blobs/VenomGas#L19-L22)给非免疫者施加的 [Venom](~actors/buffs/Venom#L9-L9,L44-L47) 用自身致伤，继承的是[状态 Poison 的死亡回调](~actors/buffs/Poison#onDeath)，所以报中毒而不是气体；');
replace('集合可能含空行，补胜数或展示时访问会失败。','集合可能含空行，补胜数或展示时访问会失败。相反，[数组元素本身不是对象](^utils/Bundle#getCollection)时，取对象的异常在循环外捕获，只返回出错前的部分。'.replace('^utils','/pd.ignore/espd/app/src/main/java/com/watabou/utils').replace('Bundle#getCollection','Bundle.java#getCollection'));
replace('若需等表现完成则由逻辑发通知并在对应完成回调继续，不能渲染和逻辑各提交一次。','两种爆炸都必须在攻击调用内结算，不能等动画完成或让渲染再提交一次。[飞弹回调](~sprites/ZotSprite#attack)只通知原动作完成。');
replace('`RankingRecord.ts` 放行字段','`RankingsRecord.ts` 放行字段');
replace('只需类型的引用用 `import type`',"底层文件通过 `classOf('Rankings')` 取单例，读档前检查登记；容器恢复及外层捕获都须让 `NotRegisteredError` 继续抛出，不能把漏登记当成旧档坏行。只需类型的引用用 `import type`");
replace('若底层异步，','尤其要在[救援中拾取护符](~items/quest/Amulet#showAmuletScene)时立即取快照，不能推迟到对话返回、标志已置真之后。若底层异步，');
replace('- 给[苔藓骷髅]', '- 用首次无信标、开启自动收集且背包可收护符的英雄救援，选择留下后不另存再读档，检查[救援对话](~actors/mobs/npcs/OtilukeNPC#interact)仍能掉护符。再让 [Venom](~actors/buffs/Venom#L44-L47) 致死，核实死因与中毒一致；非相邻[巫妖攻击](~sprites/DwarfLichSprite#attack)在播放动画前就应能看到判败结果。\n- 给[苔藓骷髅]');
fs.writeFileSync(base+'work.md',s);
