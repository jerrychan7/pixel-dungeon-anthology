import fs from 'node:fs';
import {createHash} from 'node:crypto';
const paths = new Map();
for (const file of fs.readdirSync('.').filter(f=>f.endsWith('.log'))){
 const m=/^\*\*(app\/src\/main\/java\/.*?\/(\w+)\.java)\*\*/.exec(fs.readFileSync(file,'utf8')); if(m) paths.set(m[2],m[1]);
}
let text=fs.readFileSync('round-01/equipment.md','utf8');
if(createHash('sha256').update(text).digest('hex')!=='5ef5eb94f63c3d7efb45b31c8e7cdf3f7eba2d434d2a6c58d9da7d4dcd9ab942') throw Error('snapshot');
function fix(a,b){ if (text.split(a).length!==2) throw Error(a);text=text.replace(a,()=>b.replace(/\[(\w+)#([^\]]+)\]/g,(_,k,r)=>{if(!paths.has(k))throw Error(k);return `[${k}.java](/pd.ignore/espd/${paths.get(k)}#${r})`;})); }
fix('否则先试接纳它的子袋，再试堆叠','否则遇到首个接纳它的子袋就直接返回子袋的结果，不回退；例如 [WandHolster#grab] 接收法杖，袋满而主包有空也可能卸下落地。没有接纳的子袋才试堆叠');
fix('投射物受速度和狙击标记影响','投射物先乘速度系数，碰撞格有角色且英雄有狙击标记时，目标编号匹配才再减半，但不匹配也移除标记；空格不移除');
fix('确认才直接进父类装备；近战使用可叠投射物触发效果时','确认才直接进父类装备。此时外层 [EquipableItem#execute:31-36] 已恢复原快捷栏，确认后的 [KindOfWeapon#doEquip:36-36] 又经 [Item#detachAll] 清栏，不会再由外层补回。走 `MissileWeapon.proc` 的可叠投射物近战触发时');
fix('多件路径不访问容器。','多件路径不访问容器。[ForestDart#L23-L23,proc] 继承 [MissileWeapon#L29-L29] 的可叠属性，却自行造成额外伤害，不调父类钩子，因此这一步不扣量。');
fix('不执行整套装备动作。','不执行整套装备动作。读档还激活护甲；复活时武器及四件杂物各自先解除诅咒再激活，护甲只解除诅咒。');
fix('也传怪物作攻击者，不能把钩子缩为英雄专用。','也传怪物作攻击者，不能把钩子缩为英雄专用。\n\n[Spear#reachFactor] 和 [Glaive#reachFactor] 固定可达两格。[MeleeWeapon#L43-L60] 强化和降级反向调整力量要求及伤害上下界。[Statue#L35-L43,L72-L84] 反复按武器类别生成，直到抽中非负等级的近战武器再鉴定附魔，每次都减半大类权重；战斗直接用 `MIN/MAX` 抽伤害，按深度和 `ACU` 算命中，取 `DLY` 作延迟，不经英雄的三个计算方法。');
fix('不能把返回假一律理解为未改变状态。','[WndPetHaste#L45-L61] 只有答应才按点击时戒指等级写加速，不复查装备。满槽卸旧后 [KindofMisc#onSelect] 再执行动作可能再次触发宠物提问，不能把返回假一律理解为未改变状态，也不能合并或撤销前一次问题。');
fix('也有直接指定两种卷轴池的抽法。','也按等级选第一或第二卷轴池；抽空必重试，部分卷轴另按概率拒绝。最高档抽两份供选择，第二份还拒绝与第一份同类，每次重试都重新减半类别权重。');
fix('不是每抽一次重读。','不是每抽一次重读。外类首次主动使用（包括 `reset`）触发该初始化，单独调用嵌套类的 [Generator#order] 不等于初始化外类。[InterlevelScene#L175-L189,L335-L339,L423-L427] 先重置再进入新局或读档；[Dungeon#L131-L131,L184-L184,L1060-L1060,L1169-L1169] 初值为假，新局这时才取偏好，读档也先重置再恢复设置。冷启动即使打开增掉落选项，两张表末项仍可按 8 而非 12 建立，跨局重置不会重建。');
fix('多次按武器类别抽，不能合并为一次助手调用。','按武器类别抽三次留等级较低者，[CryptRoom#L55-L67] 护甲抽四次留较高者，不能合并为一次助手调用。\n\n[Wandmaker#L202-L213] 两份奖励各自按法杖池抽完又调用 `random().upgrade()`，第二份与第一份同类就重抽后才做这一步；任务调整开启时还分别额外升级。[ThiefCatchLevel#L76-L97] 除固定掉落，还有十次机会，每次通过五分之一判断后用 `Int(3)` 选起点，分支没有中断：从零开始依次取神器、杖、戒指、稀有种子，从一或二开始也一直执行到第三号分支，不能改成四选一。');
fix('未知名仍留在列表。','未知名仍留在列表。缺键只初始化；有键而类型错误，[Bundle#getStringArray] 给空引用，追加数组时抛错，并非空名单。[InterlevelScene#L257-L261,L307-L315] 换层线程记录异常，非文件读写异常在场景更新时包装重抛。');
fix('不会把返回的任意物品都放下。','不会把返回的任意物品都放下。[Gnoll#L34-L34] 传金币类走类版，不减大类权重；[CrabKing#L87-L87] 直接落地，不看自动设置。[GoldThief#L159-L168] 偷钱时实际扣抽额加一百与余额中的较小者，日志却只报抽额。');
fix('放铁砧后另改硬墓并重新关联画面。','放铁砧后另改硬墓并重新关联画面。[Wandmaker#L217-L242] 尸尘任务若已有骨架，随机选一个直接 `Heap.drop`，不压格；没有才随机找无堆格，位置不是负一才走关卡掉落，再改骨架并关联画面。');
fix('默认按精确类，','默认按精确类，[Key#isSimilar] 还要求同深度，[Belongings#getKey] 按相同两条件查钥匙，');
fix('失败则取顶送到邻格。','失败则取顶送到邻格。[WandOfTransfusion#L94-L111] 对普通堆只看顶物，非空且概率判定通过才原地解咒并独立检查等级，低于基准就补到戒指一级、其他零级，不取走。');
fix('交易时再查类型和大小；','交易时再查类型和大小并传 `true`；[Toolbar#L326-L331] 查看同类卖品传 `false`，[WndTradeItem#L117-L182] 此时不提供购买和偷窃按钮。');
fix('遗骨先播声再 `open`，','没有判空，也不再验证是否仍是原容器；堆消失会在已耗钥匙后抛错，走不到 `next`。正常时遗骨先播声再 `open`，');
fix('另有挖掘回调直接改散物','另有挖掘回调使用 [Pickaxe#L60-L64] 捕获的原堆，直接改散物');
fix('也可直接唤醒并销毁成功的堆。','也可直接唤醒并销毁成功的堆。它和 [Shopkeeper#L48-L53] 遍历的是 [SparseArray#values] 依键升序取出的副本，移除时不改变本轮遍历序列。');
fix('否则选种子；通过投掷进入','否则选种子；[Plant#L134-L160] 种子抛到炼金格走父类落地而非种植。通过投掷进入');
fix('图号和枚举顺序从 `src/content/` 取。','图号和物品大类顺序从 `src/content/` 取。');
fix('`doUnequip(hero, collect, single = true): boolean` 和 `activateChar(ch)`','`activateChar(ch)`，两参 `doUnequip(hero, collect): boolean` 固定转调 `this.doUnequipWithTiming(hero, collect, true)`，只允许子类覆盖返回布尔值的三参版。这样换武器收旧件仍经子类处理，并保留两次花时与交出行动的调用');
fix('生成表用稳定类编号找已登记工厂，保留权重数组的可写身份与克隆时机，勿在物品基类反向引用各子类。在首次需要生成表时才取本局设置建立静态表，独立执行换层重置及新局神器初始化；','不可变的稳定类编号与权重成对放入 `src/content/`，零权重也保留。启动时向生成器登记编号对应的构造器；可变权重由逻辑维护，首次主动使用外类时按当时已有的 `moreLoots` 建内部表，不等新局设置或读档完成，换层只重置大类，新局另行初始化神器；');
fix('`Heap.ts` 保留类型、位置','类型枚举独立放 `src/logic/items/HeapType.ts`，供关卡直接引入；底层 `Level.ts` 经 `classOf(\'Heap\')` 构造堆。`Heap.ts` 保留类型、位置');
fix('辅助文件只导入堆类型；具体物品、怪物通过登记表构造和判型，按旧类层次区分匹配子类和精确比较。','辅助文件对堆只导入类型；堆、效果、配方不是底层文件，直接引入所需具体物品和怪物类，按旧类层次区分匹配子类和精确比较。生成器、配方、存档等捕获异常处先重抛 `NotRegisteredError`，不能把漏登记吞成空结果。');
fix('深坑丢弃另行显示。','深坑先填堆再发 `GameScene.discardHeap`，否则事件里取不到图像。');
fs.mkdirSync('round-02');fs.writeFileSync('round-02/equipment.md',text,{flag:'wx'});
