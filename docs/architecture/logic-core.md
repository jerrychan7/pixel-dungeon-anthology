# 游戏逻辑的代码怎么写

`src/logic/` 下的文件都照这里写。哪个目录可以 import 哪个目录见[架构骨架](boundaries.md)，枚举见[枚举怎么写](../research/original/terrain-statistics-subclass.md#枚举怎么写)，事件和对外方法的完整签名见[逻辑怎样调用画面、界面和平台](../research/original/logic-to-view-calls.md#建议的接口)。调研文档里的写法和本文不同时，以本文为准。

## 循环 import

原版的类互相引用。`class A extends B` 在加载 `A` 的文件时就要用到 `B`；如果 `B` 的文件在运行时直接或间接 import 了 `A`，先加载 `B` 就会报错，先加载别的文件又可能正常。

规则只有一条：**父类的文件，不能在运行时直接或间接 import 继承它的类。** `import type` 编译后就没有了，不受限制；`import { type A }` 会留下一句运行时的 import，所以只当类型用的一律写 `import type`。

写一个文件之前，照下面两步做：

1. **看它算不算底层文件。** 文件里的类有子类（写在别的文件里），或者它被这样的文件在运行时 import（隔几层也算），就是底层文件。凡是有子类的都算，完整名单见[底层文件的名单](#底层文件的名单)。不是底层文件的，照常 import，不用往下看。
2. **底层文件里，用到没有子类的具体类，一律写 `classOf('…')`**，从[登记表](#登记表)里取。用到有子类的父类（例如 `Food`、`Buff`），或者名单里的别的文件，可以直接 import，然后跑 `pnpm run logic-imports`，由它判断有没有绕回子类；报错就改成 `classOf`。

底层文件不能 import 的，不只是自己的子类，还有「谁 import 了我，它的子类」。例如 `Level` import 了 `Chasm`，`Chasm` 就不能 import `RegularLevel`，因为 `RegularLevel` 继承 `Level`。原版 `Chasm.heroFall` 判断当前关卡是不是 `RegularLevel` 再查房间，这里把 `room(pos)` 提到 `Level` 上，默认返回 `null`，由 `RegularLevel` 覆盖，`Chasm` 直接调用 `Dungeon.level.room(pos)`。

不是底层文件的，可以互相 import。例如种子引用药水、药水引用气体、炼金锅又引用种子，绕成一圈也不会出错，前提是只在函数里或者造对象时用到对方。

底层文件里，原版用到别的类的地方这样写：

| 原版 | 网页版 |
|---|---|
| 调用手里那个对象的方法 | 不变，类型用 `import type` |
| 判断是不是某个类，下面列出的几种 | 用对应的方法 |
| 判断是不是某个类，其余的 | `x instanceof classOf('…')` |
| 查有没有某种状态 | `this.buff(classOf('Slow'))` |
| 造一件东西 | `new (classOf('Gold'))()` |
| 调用静态方法，用任务对象 | `classOf('Rankings').submit(false)`、`classOf('ImpQuest').process(this)` |
| 一整组子类的表 | 父类提供 `register`，见[类表和编号](#类表和编号) |

判断类型的方法只有这几个，不自己新增：

- 行动者和角色：`isChar`、`isHero`、`isMob`、`isBoss`。
- 物品：`isBag`、`category`、`throwDelay`、`degradationKind`、`isMissile`、`isHarmful`、`isBeneficial`。

父类返回默认值，子类覆盖：

```ts
// Char.ts
isHero(): this is Hero {
  return false;
}
// Hero.ts
override isHero(): this is Hero {
  return true;
}
```

`Ring`、`Armor`、`Plant` 判断佩戴者或踩到的角色是不是英雄，也用 `isHero()`。`Bestiary.isBoss(ch)` 写成 `ch.isBoss()`，由各个首领和 Yog 的两只拳头覆盖。别的判断不加方法，例如 `Monk` 有子类，它判断武器是不是指节套，写 `weapon instanceof classOf('Knuckles')`。不是底层文件的，直接写 `x instanceof Knuckles`。

不用「一个文件按父类在前的次序导出全部类」的办法：先加载其中一个类时照样报错；模块顶层的常量如果排在它用到的类前面，打包以后得到的是 `undefined`，不报错。它还要求几个人同时改一个文件，其中一个类写到一半，全部逻辑测试都跑不了。

### 登记表

登记表在 `src/logic/classes.ts`，对具体的类只有 `import type`：

```ts
export interface Classes {
  readonly Burning: typeof Burning;
  readonly Slow: typeof Slow;
  readonly Hero: typeof Hero;
}
export function fillClasses(classes: Partial<Classes>): void;
export function classOf<K extends keyof Classes>(name: K): Classes[K];
```

- 没有登记就取，抛 `NotRegisteredError`，见[漏登记](#漏登记)。
- 可以分几次登记。同一个键再登记一个不同的类时抛错。
- 键就是类名。有重名的，状态和气体用原名，附魔加 `Enchantment`，刻印加 `Glyph`，例如 `Fire` 是地上的火，`FireEnchantment` 是附魔。
- 不能导出一个装着类的普通对象。那样没登记时读到 `undefined`，`buffs(undefined)` 会变成不带参数的调用、返回全部状态，集合里也会混进 `undefined`，都不报错。
- `Char.buffs()` 只返回全部状态，按类查的重载叫 `buffsOf(c)`，同样是为了挡住上面那种情况。
- `Hero` 也在表里，给底层文件调用它的静态方法用。判断是不是英雄仍然用 `isHero()`。
- `classOf` 只在函数里调用，不在模块顶层和静态字段里调用。
- 登记表只给底层文件用。别的文件直接 import 具体的类，这样漏写的依赖在类型检查时就能看出来。

`classes.ts` 里的键只由写公共文件的人加。移植时需要新的键，在报告里列出来。填表的代码写在哪里见[在哪里登记](#在哪里登记)。

### 漏登记

登记表、编号表和各父类收下的表，没有登记就使用，都抛 `NotRegisteredError`，它在 `src/shared/NotRegisteredError.ts`。单独用一个错误类，是因为原版有几处捕获全部异常：恢复一个对象失败时当作没有，造对象失败时返回 `null`。漏登记要是也被这样吞掉，存档里的东西会悄悄消失。

- `Bundle` 恢复对象时，遇到 `NotRegisteredError` 继续往外抛，别的错误照原版得到 `null`。
- 照搬原版的 `catch`，都要先放它过去。`Buff`、`Bestiary`、`Generator`、`Plant`、`Heap` 里原版都有捕获；能不捕获的就不写 `catch`。

  ```ts
  try {
    …
  } catch (error) {
    if (error instanceof NotRegisteredError) {
      throw error;
    }
    return null;
  }
  ```

- 读档之前先检查有没有登记，编号表还是空的就抛 `NotRegisteredError`，不开始读。
- 从编号查类时分清两种情况：编号表还没有填，抛 `NotRegisteredError`；表填了，但是没有这个编号，返回 `null`，编号可能来自旧存档。

### 底层文件的名单

下面按移植完以后的样子列出，由原版的继承和引用关系算出来。现有代码里的名单用 `pnpm run logic-imports --base-files` 打印。路径从 `src/logic/` 算起，省略 `.ts`。

有子类的：

- `actors/`：`Actor`、`Char`、`blobs/Blob`、`blobs/WellWater`、`buffs/Buff`、`buffs/FlavourBuff`、`buffs/Invisibility`
- `actors/mobs/`：`AiState`、`Mob`、`Brute`、`Monk`、`Rat`、`Scorpio`、`Thief`、`npcs/NPC`、`npcs/Shopkeeper`
- `items/`：`Item`、`EquipableItem`、`KindOfWeapon`、`armor/Armor`、`armor/ClassArmor`、`bags/Bag`、`food/Food`、`keys/Key`、`potions/Potion`、`potions/PotionOfStrength`、`rings/Ring`、`scrolls/Scroll`、`scrolls/InventoryScroll`、`wands/Wand`、`weapon/Weapon`、`weapon/melee/MeleeWeapon`、`weapon/missiles/MissileWeapon`
- `levels/Level`、`levels/RegularLevel`、`plants/Plant`

被它们 import 的：

- 根目录：`Dungeon`、`Badges`、`Bones`、`Journal`、`Statistics`、`QuickSlot`、`GameScene`、`GLog`、`PathFinder`，和 `classes`、`class-ids`、`outside`、`waits`、`questions`、`reset`
- `actors/`：`CharSprite`、`hero/HeroClass`、`hero/HeroSubClass`、`mobs/Bestiary`
- `items/`：`Generator`、`HeapType`、`ItemStatusHandler`、`trade`
- `levels/`：`LevelGrid`、`Terrain`、`Room`、`features/Chasm`、`features/Door`、`features/HighGrass`、`painters/Painter`、`painters/roomPainters`
- `mechanics/Ballistica`、`mechanics/ShadowCaster`

### 几个大类怎么拆

| 文件 | 放什么 |
|---|---|
| `src/logic/levels/LevelGrid.ts` | 地图的宽、高、格子数，相邻格子，`distance`、`adjacent`，`passable` 等标志数组和 `fieldOfView`。不 import 任何文件 |
| `src/logic/levels/Level.ts` | 关卡本身 |
| `src/logic/Dungeon.ts` | 静态字段，`isChallenged` 到 `soeNeeded` 这些判断，`dropToChasm`、`observe`、`findPath`、`flee`、`fail`、`win` |
| `src/logic/DungeonSetup.ts` | `init`、`newLevel`、`resetLevel`、`switchLevel` |
| `src/logic/DungeonSaves.ts` | 存档、读档、删档、摘要 |
| `src/logic/Badges.ts` | 徽章的判定。判断袋子、稀有怪物、四类物品是否全部鉴定、排行榜，都用 `classOf`，因为 `Item`、`Mob` 这些父类直接 import `Badges`，它再引到任何一种物品或怪物，都会绕回它们的子类 |
| `src/logic/LevelChange.ts` | `closeLevel`、`changeLevel`、`enterLevel`，和开新局、读档、从护身符页结束 |
| `src/logic/items/HeapType.ts` | 物品堆种类的枚举。`Level`、`RegularLevel` 直接 import 它，不用为了几个名字去取 `Heap` |
| `src/logic/actors/hero/HeroClass.ts` | 只有枚举和它的数据 |
| `src/logic/actors/hero/init-hero.ts` | 给新英雄发初始物品 |

- 逻辑里读标志数组和尺寸一律写 `LevelGrid.passable`、`LevelGrid.WIDTH`，`Level` 不再提供同名的静态成员：同一件东西有两个名字时，底层文件很容易写成要 import `Level` 的那个。
- 原版的 `Level.set(cell, terrain)` 总是改当前关卡，写成 `Dungeon.level.set(cell, terrain)`，这样调用处不用 import `Level`。
- `Heap` 引用怪物、食物、卷轴，不是底层文件。`Level.ts` 用 `classOf('Heap')` 造它。

### 用脚本检查

    pnpm run logic-imports

`pnpm run lint` 也会跑它。oxlint 的 import 规则只看一个文件，查不出绕了几层的循环，所以另写了脚本。脚本读 `src/logic/` 下除测试以外的全部文件，列出每个文件在运行时的 import，再查两件事：

1. 每个 `extends`：从父类的文件出发，沿着 import 走，不能走到子类的文件。走得到时，打印经过的每一个文件。
2. 模块顶层和静态字段里用到的名字：符合下一节的规则。

满足这两条，先加载哪个文件都不会因为循环 import 报错，前提是加载时当场调用的函数里面，也没有用到还没加载完的文件；这一点脚本查不全，要靠人看。原因是：加载 `A` 时，父类 `B` 只有在自己还没执行完、又正好在等 `A` 的时候才取不到，而那说明 `B` 能走到 `A`。

## 模块顶层和静态字段

模块顶层的常量、静态字段的初始值、`extends` 后面的表达式，在加载文件时就会执行。这些地方可以用的只有：

- 自己文件里的东西和父类；
- `src/content/`、`src/shared/` 里的东西；
- 除了 `reset.ts` 以外，不在运行时 import 别的逻辑文件的逻辑文件，例如 `LevelGrid`、`Terrain`、`classes.ts`，还有 `reset.ts` 自己。`reset.ts` 不能在运行时 import 任何逻辑文件。

其余的放进函数，用到时再取。另外还有三条：

- **不造逻辑里的类的对象**，自己文件里的类也不行，因为构造函数里可能用到还没有加载完的文件。改成第一次用到时再造，例如召唤陷阱的 `DUMMY`，它是一个继承 `Mob` 的对象。
- **不调用 `outside.ts`、`waits.ts` 里的函数**，包括取随机数。这时应用入口还没有把实现交进来。
- **枚举的常量带的数据是类的，不放进枚举的表**，包在函数里也不行，按[类表和编号](#类表和编号)登记。

实例字段的初始值在造对象时才执行，不受限制。

### 免疫和抗性

用 `classes.ts` 里的 `classSet`，放在模块顶层，不写成静态字段：

```ts
const IMMUNITIES = classSet(() => [Burning, Fire, WandOfFirebolt, ScrollOfPsionicBlast]);

export class Elemental extends Mob {
  override immunities(): ReadonlySet<unknown> {
    return IMMUNITIES();
  }
}
```

```ts
export type AnyClass = abstract new (...args: never[]) => object;
export function classSet(list: () => readonly AnyClass[]): () => ReadonlySet<unknown>;
```

- `classSet` 在第一次调用时建集合，以后返回同一个，测试重置时清掉；里面有 `undefined` 就抛错。原版的静态集合也是第一次用到这个类时才建的。
- 有子类的怪物是底层文件，写成 `classSet(() => [classOf('Terror')])`。
- 判断写 `this.immunities().has(src.constructor)`。集合的元素类型是 `unknown`，因为 TypeScript 里 `constructor` 的类型是 `Function`，不能直接当成某个类。
- 每次调用结果都可能不同的，例如元素之戒的抗性要取随机数，照原版每次重新算，只有里面固定的集合用 `classSet`。
- 元素之戒的那一组类引用了好几种怪物，`RingOfElements.ts` 直接 import 它们，底层文件要用 `Resistance` 时用 `classOf('Resistance')`。

### 私有常量

原版的 `private static final` 常量写成模块顶层的 `const`。写成 `private static` 时，父类和子类各有一个同名的（`IMMUNITIES`、`TXT_…`、存档的键名），类型检查会报错。原版是 `public` 或 `protected` 的，仍然写成类的静态成员。没有父类和子类的类两种写法都可以。给玩家看的文字常量迁到 `i18n/` 以后删掉，用处直接取词。

## 通知画面

逻辑只发出事件，事件里只有普通数据。逻辑不持有画面的对象，也不从画面读状态。事件可以带粒子个数、颜色、音量这类表现用的参数，不用另外给它们起规则上的名字。文字日志不走事件，仍然调用 `GLog`。

```ts
// src/logic/outside.ts
export function notify(event: GameEvent): void;
// src/logic/questions.ts：then 在玩家回答以后执行，没有选就关掉时收到 null
export function ask(question: QuestionContent, then: (answer: Answer) => void): QuestionId;
export function withdraw(question: QuestionId): void;
export function clearQuestions(): void;
// src/logic/waits.ts
export function waitFor(then: () => void): WaitId;
export function waitForMove(char: CharRef): WaitId;
export function isMoving(char: CharRef): boolean;
export function interruptMove(char: CharRef): void;
export function finishWait(wait: WaitId): void;
export function clearWaits(): void;
```

`QuestionContent` 是还没有编号的 `Question`。

### 要等画面放完的地方

把「放完以后做什么」交给 `waitFor`，把得到的编号写进事件，让 `act()` 返回 `false`。画面放完以后调用 `GameInput.finish(编号)`，逻辑这时才执行后面的规则。

```ts
// WandOfReach.ts，对应原版的 fx( int cell, Callback callback )
protected override fx(cell: number, callback: () => void): void {
  const from = Item.curUser.pos;
  notify({ kind: 'magic', name: 'force', from, to: cell, wait: waitFor(callback) });
  notify({ kind: 'sound', name: Assets.SND_ZAP });
}
```

- 后面的规则在执行的那一刻读 `curAction`、`enemy`，不提前存下来。原版在等待之前就算好的，例如投掷要花的时间，照样提前算。
- 编号在一次页面运行里只增不减。两张表都不进存档。
- 离开和进入一层分成 `closeLevel()`、`changeLevel()`、`enterLevel()` 三步，由界面依次调用，每一步做什么见[离开和进入一层](../research/original/logic-to-view-calls.md#离开和进入一层)。代码在 `src/logic/LevelChange.ts`，`GameInput.ts` 只转调。
  - `closeLevel()` 调用 `clearWaits()` 和 `clearQuestions()` 清空两张表，里面的函数不执行。从这时到 `enterLevel()`，`notify` 什么也不发，由 `notify` 自己统一拦下，规则代码不用判断。
  - `changeLevel()`、`startGame()`、`loadGame()` 开头两步相同：`Generator.reset()`、`Actor.fixTime()`。最后一步也相同：给还没有 `CharSprite` 的角色补上。清空文字日志由界面做。
  - `enterLevel()` 做落地结算。它是规则，写在逻辑里，例如坠落受伤的 `Chasm.heroLand`。到这以后第一次 `process()` 返回之前，玩家的操作不起作用。
- 不用 `async` 和 `await`。改成异步以后，后面的规则和 `process()` 谁先执行，从代码里看不出来。

画面交还编号时要守住：

- **`notify`、`ask`、`withdraw` 执行期间，不能调用 `GameInput` 的任何方法**，违反时逻辑抛错。原版的怪物先放攻击动作，再花时间，最后结算；当场交还，结算就跑到花时间前面。
- 在 `process()` 里发出的编号，等这一次 `process()` 返回以后可以交还；在别处发出的，例如在 `finish`、`answer` 里，等下一次 `process()` 返回以后可以交还。
- 每个编号最后都要交还一次，包括角色看不见、动画被顶掉、角色已经移除、角色因为麻痹或冰冻而暂停的时候。

### 角色的 sprite

规则代码照原版写 `enemy.sprite.flash()`。`sprite` 的类型是 `src/logic/actors/CharSprite.ts` 里的类，它属于逻辑，每个方法只做一件事：发一条事件。它不保存坐标、动画和是否可见，也没有读这些的方法。只有一个例外：`vanish()` 会记下精灵已经从层里拿掉（字段 `erased`），`hasParent` 读它，`Pushing` 要按它决定放不放动画。

```ts
// 每行后面是对应的原版写法 → 发出的事件。写着「等」的带等待编号。
export class CharSprite {
  readonly ref: CharRef;     // 画面用的角色编号
  get isMoving(): boolean;   // sprite.isMoving；查等待表，角色身上不记
  get hasParent(): boolean;  // sprite.parent != null；只在 vanish() 以后是假，die、fall 以后仍是真

  // 动作
  move(from: number, to: number): void;       // 只由 Char.startMove 调用 → move，等
  interruptMotion(): void;                    // sprite.interruptMotion()；不发事件，isMoving 变成假
  jump(from: number, to: number, then: () => void): void;   // sprite.jump(from, to, callback) → jump，等
  // Pushing、Swap → slide，等；fadesIn 是真时滑动的同时渐显（镜像卷轴）
  slide(from: number, to: number, seconds: number, then: () => void, fadesIn?: boolean): void;
  // sprite.attack(cell) → act attack，等，放完调用 ch.onAttackComplete()；写了 then 时只执行 then，只有镐子用
  attack(cell: number, then?: () => void): void;
  operate(cell: number): void;                // sprite.operate(cell) → act operate，等，放完调用 ch.onOperateComplete()
  operateWithoutWaiting(cell: number): void;  // 主动搜索的 sprite.operate(pos) → act operate
  read(): void;                               // ((HeroSprite)sprite).read() → act read，等，放完调用 ch.onOperateComplete()
  // 投掷和用法杖时的 sprite.zap(cell) → act zap，不等；萨满、术士写 then，等
  zap(cell: number, then?: () => void): void;
  pumpUp(): void;                             // ((GooSprite)sprite).pumpUp() → act pumpUp
  idle(): void;                               // sprite.idle() → idle
  turnTo(from: number, to: number): void;     // sprite.turnTo(from, to) → turn
  mirror(other: CharSprite): void;            // sprite.am = 0 和照抄 other 的 flipHorizontal → mirror
  place(cell: number, fadeIn?: number): void; // sprite.place(cell)，后面的 alpha(0) 加淡入写成秒数 → place

  // 消失
  die(): void;                                // sprite.die() → charRemoved die
  vanish(): void;                             // sprite.killAndErase() → charRemoved vanish
  fall(): void;                               // ((MobSprite)sprite).fall() → charRemoved fall

  // 外观
  add(state: CharState): void;                // sprite.add(State.X) → state，on 为真
  remove(state: CharState): void;             // sprite.remove(State.X) → state，on 为假
  show(on: boolean): void;                    // 英雄的 sprite.visible = true 或 false → shown
  showAlert(): void;                          // sprite.showAlert() → alert，on 为真
  hideAlert(): void;                          // sprite.hideAlert() → alert，on 为假
  updateArmor(tier: number): void;            // ((HeroSprite)sprite).updateArmor() → armor
  sprint(on: boolean): boolean;               // ((HeroSprite)sprite).sprint(on)；参数原样返回 → sprint
  flash(): void;                              // sprite.flash() → flash
  // sprite.showStatus(颜色, 文字, 参数…)；有参数时先填好格式 → text
  showStatus(tone: Tone, text: string, ...args: FormatArgument[]): void;

  // 特效
  // sprite.emitter() 或 centerEmitter() 的 burst(工厂, 个数) → particles，interval 是 0
  burst(name: ParticleName, count: Amount, part: 'area' | 'center' | 'above' = 'area'): void;
  // sprite.emitter() 或 centerEmitter() 的 start(工厂, 间隔, 个数) → particles
  start(name: ParticleName, interval: number, count: Amount, part: 'area' | 'center' | 'above' = 'area'): void;
  // sprite.burst(颜色, 个数) → splash。颜色是 sprite.blood() 时写 { bloodOf: ref }；流血状态的 narrow 是真
  splash(color: number | { bloodOf: CharRef }, count: number, narrow?: boolean): void;
  // sprite.bloodBurstA(from.center(), damage) → bleed。from 是攻击者的 sprite，血量上限由它自己读角色的 HT
  bloodBurstA(from: CharSprite, damage: number): void;
  rays(count: number, color: number, additive: boolean): void;   // new Flare(…).show(sprite, …) → rays
  spellIcon(icon: 'food' | 'map' | 'charge' | 'mastery'): void;  // SpellSprite.show(ch, …) → spellIcon
  enchanting(look: ItemLook): void;           // Enchanting.show(ch, item) → enchanting
  deathRay(to: number): void;                 // new DeathRay(sprite.center(), …) → deathRay
}

export abstract class Char extends Actor {
  spriteOrNull: CharSprite | null;
  get sprite(): CharSprite;       // 没有时抛错
  startMove(from: number, to: number): void {
    this.sprite.move(from, to);
    this.onMotionComplete();
  }
}
```

原版的 `sprite.emitter()` 写 `'area'`，`centerEmitter()` 写 `'center'`，例如 `enemy.sprite.start('heart', 0.2, 5, 'center')`。头顶写 `'above'`。上面没有的写法直接 `notify`：头顶的鉴定和损坏特效（`identified`、`broken`）写 `at: { char: ch.sprite.ref, part: 'above' }`，伤口（`wound`）写角色所在的格子，瞄准目标（`target`、`aim`）写 `ch.sprite.ref`。`charAdded` 只由 `GameScene.addMob` 发。原版写 `sprite.visible = Dungeon.visible[pos]` 的地方不移植，由画面现查。

- `CharSprite` 由逻辑自己造，和有没有接画面无关，所以测试里不接画面结果也一样。有两处会造：`GameScene.addMob` 加怪物时；`changeLevel()`、`startGame()`、`loadGame()` 的最后一步，画面还没有读关卡时，给英雄和关卡里已有的怪物补上。造过以后一直留着，换层也不去掉。
- 原版写 `sprite != null` 的地方，写 `spriteOrNull !== null`，它的意思是「登过场没有」。原版不检查就用 `sprite` 的地方照样直接用：角色还没有登场时，例如读档途中去掉状态，原版抛空指针，这里由 `sprite` 抛错。
- **角色编号由 `CharSprite` 自己的计数器发**，不进存档。不能用 `Actor.id()`：调用它会分配编号并写进存档，还会影响恐惧能不能找到来源。
- 原版直接调用 `sprite.move` 的五处（`Hero.getCloser`、`Mob.moveSprite`、`Bee`、`MirrorImage`、`Tengu`）都改成调用 `startMove`，和前后几行的先后不变。原版的 `onMotionComplete` 在移动刚开始时就执行，里面更新视野、让回合继续；放在逻辑里，画面就不会漏掉或者推迟它。画面只负责最后交还移动的编号。
- 中断移动写 `sprite.interruptMotion()`，它同时让 `isMoving` 变成假。
- `Mob.sprite()` 原版用来造精灵，和 `sprite` 同名，改成 `look(): CharLook`，返回画面查图要用的数据；镜像覆盖它，带上护甲等级。
- `Mob.moveSprite` 里的 `sprite.isVisible()` 写成 `at(Dungeon.visible, this.pos)`，也就是怪物现在的格子，和后面「起点或终点可见」的条件都要成立。只看起点和终点，会多放动画、多等：

  ```ts
  if (at(Dungeon.visible, this.pos) && (at(Dungeon.visible, from) || at(Dungeon.visible, to))) {
    this.startMove(from, to);
  } else {
    this.sprite.place(to);
  }
  return true;
  ```

- `spriteId` 用原版精灵的类名，写成字符串，例如 `'MonkSprite'`。画面用它查图。

### 角色加上状态时显示什么

`Char.add`、`Char.remove` 按状态的类决定飘什么字、开关哪种持续效果。这两个方法留在 `Char.ts`，判断写成 `buff instanceof classOf('Burning')`，先后照原版。这样整张对照仍然在一个文件里，能和原版逐行核对。

持续效果只通知一次：

- `GameScene.addMob` 加怪物时，已有的持续效果写在 `charAdded` 事件的 `states` 里，不再逐个补发 `state` 事件。
- 进入一层时不发 `charAdded`。画面按现状建全部角色时，直接读每个角色的 `spriteStates()`。
- 出现以后的变化，由 `Char.add`、`Char.remove` 发 `state` 事件。

`states` 的内容来自 `Char.spriteStates(): CharState[]`，它对应原版的 `updateSpriteState`，改成返回列表，自己不发事件。它按角色身上状态的次序逐个判断，判断的先后和原版相同，列表也按这个次序排。原版在这里处理照明，`Char.add` 不处理，由 `Hero.add` 处理，照样保留。

### 粒子、声音和别的特效

- 跟着角色走的，用 `ch.sprite` 的方法，事件里写角色编号。
- 放在格子上的，直接 `notify`，`at` 写格子。逻辑不算像素坐标。例如警报陷阱每隔 0.3 秒放一个，一共三个：

  ```ts
  notify({ kind: 'particles', at: { cell: pos, part: 'center' }, name: 'scream', count: 3, interval: 0.3 });
  ```

- 声音、震屏直接 `notify`。
- 事件里的数组要复制有效的那一段，例如 `cells: points.slice(0, nPoints)`。原版反复使用同一个数组，直接传出去，后面的规则一改，事件里的内容也变了。
- 声音速度、粒子个数这类只影响表现的随机数，事件里写范围，由画面用自己的随机数取值，这样表现改了，固定种子的规则结果不变。

### GameScene 的规则部分

原版的 `GameScene` 有一批静态方法给规则代码调用，其中一部分含有规则。`src/logic/GameScene.ts` 收下它们，文件头写明对应 `GameScene.java` 的哪几个方法；画地牢的那一半在 `src/render/`。

```ts
export class GameScene {
  static isOpen: boolean;                          // 原版的 scene != null
  static addMob(mob: Mob, delay?: number, entrance?: { fadeIn?: number; replaces?: CharRef }): void;
                                                   // 放进关卡、加进行动者、占住格子，再发事件；entrance 是登场的样子
  static addBlob(gas: Blob): void;                 // 加进行动者，再发事件；已经在行动者里就什么也不做
  static addHeap(heap: Heap): void;
  static discardHeap(heap: Heap): void;
  static addPlant(plant: Plant): void;
  static updateMap(cell?: number): void;
  static discoverTile(cell: number, oldTile: number): void;
  static gameOver(): void;
  static bossSlain(): void;
}
```

- 加气体写 `GameScene.addBlob(Blob.seed(…))`，和原版对得上。`Blob` 上不另设同样的方法。
- 掉进深坑的物品堆，先把物品放进去，再调用 `GameScene.discardHeap`。事件要带物品的图，堆还空着时取不到。
- `isOpen` 只管原版会检查 `scene` 的那些方法：它是假时，这些方法只做规则、不发事件。生成关卡和读档时它是假，画面建好以后再从关卡读出全部内容。

### 物品堆

`Heap` 没有 `sprite`，有两个方法：

```ts
dropped(from: number = this.pos): void;   // 原版的 heap.sprite.drop() 和 drop(from)
changed(): void;                          // 原版的 heap.sprite.link() 和 view(…)
```

`Dungeon.level.drop(item, pos).sprite.drop()` 写成 `Dungeon.level.drop(item, pos).dropped()`。物品堆是空的，或者不在 `Dungeon.level.heaps` 里（掉进深坑的），或者 `GameScene.isOpen` 是假，这两个方法都不发事件。

### Pushing 和 Swap

放在 `src/logic/effects/`。它们是行动者，用负的延迟排到最前面，让世界停住；改位置、踩格子、更新视野都写在这里，画面只收到 `slide` 事件。

- `Swap` 在构造函数里就发出两条 `slide`，两个编号都交还以后才移走自己、调用 `next()`、交换位置、踩格子。`act()` 只返回 `false`。
- `Pushing` 在第一次 `act()` 时发 `slide`，交还以后移走自己并调用 `next()`。角色没有登过场时，或者精灵已经从层里拿掉（`hasParent` 是假）时，直接移走自己并返回 `true`。
- 画面层忽略已经移除的角色的 `slide` 和 `mirror`。所以镜像卷轴的镜像落在陷阱上当场死掉、或者掉进深坑时，画面和官方略有不同：官方的精灵这时还在层里，仍然从英雄的格子滑过来并渐显；这里直接在目标格上放死亡或坠落的动画。规则结果相同。

### 玩家的操作从哪里进来

画面和界面只调用 `src/logic/GameInput.ts` 的方法，不直接调用 `Hero.handle`、`Actor.process`。

- 点格子、攻击按钮、捡东西的按钮都走 `tapCell`。它调用 `Hero.handle`，返回真时再调用英雄的 `next()`。原版点格子是这样；两个按钮只调用 `handle`，不看返回值。`handle` 会当场执行英雄的 `act()`，不经过 `process()`，所以事件和等待编号也会在这里发出，交还的规则相同。
- 英雄没有准备好时，`tapCell` 等于 `cancel`，其余的操作除了 `cancel` 和 `showSecondQuickslot` 都不做事。这个判断写在 `GameInput` 里。
- 只查询、不改变任何东西的方法放在 `src/logic/GameQueries.ts`，什么时候都可以调用。
- 每个方法开头先检查是不是正在 `notify`、`ask` 或 `withdraw`。

### 向玩家提问

只有 `ask` 一个入口。玩家没有选就关掉窗口，也要用 `null` 回答：铁匠第一段对话在关掉窗口时才算接下任务。逻辑要收回问题时调用 `withdraw`，界面关掉窗口，不再回答。

```ts
ask({ kind: 'cell', prompt: 'Choose direction of throw' }, (answer) => {
  if (answer === null) {
    return;                       // 取消了
  }
  if (!('cell' in answer)) {
    throw new TypeError('选格子的问题，回答里没有格子。');
  }
  Item.curItem.cast(Item.curUser, answer.cell);
});
```

`Answer` 按里面有哪个字段区分：选格子用 `'cell' in answer`，选按钮用 `'option' in answer`（从 0 数），选物品用 `'item' in answer`，铁匠选两件用 `'items' in answer`。先判断 `null`，因为 `in` 不能用在 `null` 上。

原来写在窗口按钮里的规则，写成规则类的函数，由 `ask` 的后续函数调用：

| 规则 | 放在哪里 |
|---|---|
| 幽灵、小恶魔、法杖匠的领奖，铁匠的重铸 | 各自任务的对象，例如 `ImpQuest.takeReward` |
| 买卖，连同提问：`askToSell`、`askToBuy`、`sell`、`sellOne`、`buy`、`buyPrice` | `src/logic/items/trade.ts` |
| 复活窗口的两个回答 | `HeroDeath.ts` |
| 转职、配重 | `TomeOfMastery.ts`、`Weightstone.ts` |
| 背包窗口里哪些物品能选 | `src/logic/items/bag-mode.ts` |

### 物品编号

画面和界面用数字指一件物品。`src/logic/item-refs.ts` 提供两个函数：

```ts
export function itemRef(item: Item): ItemRef;
export function itemOf(ref: ItemRef): Item | null;
```

- `itemRef` 用 `WeakMap` 记住发过的编号，不放进 `Item`，也不进存档。
- `itemOf` 只在英雄的装备和背包里找，包括背包里的各种袋子。找不到返回 `null`，表示编号已经失效。

## 随机数、时钟和存档

逻辑需要的外部能力都从 `src/logic/outside.ts` 取。接口由逻辑声明，应用入口调用一次 `connect` 交进来。没有交就使用会抛错。

```ts
export interface Outside {
  readonly random: RandomSource;
  readonly clock: Clock;           // 现在的时刻、现在是几点
  readonly files: SaveFiles;
  readonly output: GameOutput;
}
export function connect(outside: Outside): void;

export const Random: RandomSource;   // 转给交进来的那一个
export const clock: Clock;
export const files: SaveFiles;
```

- 规则代码写 `import { Random } from '@logic/outside'`，然后 `Random.Int(8)`，和原版一样。不能用 `Math.random`。
- 画面另有自己的随机数实例，不和逻辑共用。
- `SaveFiles` 的读、写、删都是同步的：平台服务在启动时把存档全部读进内存，怎样写进浏览器见[写进浏览器存储](../research/original/dungeon-and-badges.md#写进浏览器存储)。新建空容器用 `files.newBundle()`。
- 开局选的职业、挑战和版本号是 `DungeonSetup.init` 等方法的参数，不从 `outside` 取。

## 全局状态

照原版写成类的静态字段，一个页面同一时间只有一局。原因是调用处和原版一致，读档时造对象也不用知道自己属于哪一局。

- **`Dungeon.hero`、`Dungeon.level` 读到 `null` 时抛错**，和原版抛空指针一样。要判断有没有时，用 `heroOrNull`、`levelOrNull`。把它们设成 `null` 时也写这两个名字。`Item.curUser`、`Item.curItem`、`Buff.target` 用同样的写法。
- **静态字段只能通过声明它的类来写。** 写 `Item.curUser = hero`，不写 `Scroll.curUser = hero`；写 `Level.weakFloorCreated = true`，不写 `RegularLevel.weakFloorCreated = true`。后一种能通过类型检查，却可能在子类上新建一个字段，别处读不到。
- `Ballistica.trace`、`Ballistica.distance`、`PathFinder.distance` 都是静态字段，每次计算会改写，别的类也会改。读的时候写 `Ballistica.distance`，不能先存下来过后再用。
- `LevelGrid` 的数组对外是 `readonly boolean[]`。能改的版本由同一个文件另外导出，叫 `writableGrid`，只给 `Level.ts` 和 `ShadowCaster.ts` 用。数组本身不更换。`Dungeon.visible` 和 `LevelGrid.fieldOfView` 是两个数组，不能合并。

## 测试

```ts
import { FakeView } from '@logic/testing/FakeView';
import { resetLogic } from '@logic/testing/reset-logic';

let view: FakeView;
beforeEach(() => {
  view = new FakeView();
  resetLogic({ seed: 1, output: view });
  fillClasses({ Burning, Slow });   // 只登记这个测试用到的
});
```

- `resetLogic` 做两件事：把有静态状态的文件逐个重置，再换上固定种子的随机数、固定的时钟、内存里的存档和传进来的画面。登记表也会清空，所以 `fillClasses` 和各父类的 `register` 写在它后面。
- **每个有静态状态的文件，自己登记怎么重置。** `src/logic/reset.ts` 不 import 任何逻辑文件，只提供登记和逐个执行。写在自己文件里，私有的字段也能重置，不用为测试公开它：

  ```ts
  // Yog.ts，模块顶层
  onReset(() => {
    fistsCount = 0;
  });
  ```

  - 静态字段和模块顶层会变的变量都算，设回刚加载时的值。正式运行时不执行。
  - 要登记的文件，以[开新局不会重置的静态状态](../research/original/dungeon-and-badges.md#开新局不会重置的静态状态)为准，再加上开新局会重置的 `Dungeon`、`Actor`、`Statistics`、`Journal`、`Badges`、`Item`、`QuickSlot`、`LevelGrid`。至少还有 `Generator`、`Bones`、`Rankings`、`GamesInProgress`、`Room`、`Chasm` 的 `jumpConfirmed`、`IronKey` 的 `curDepthQuantity`、`Yog` 和 `King` 的计数。
  - 四个任务类重置全部静态字段，包括原版的 `reset()` 不清的，例如 `ImpQuest.completed`。
  - `classes.ts`（登记表和每个 `classSet` 建好的集合）、`class-ids.ts`、各父类收下的表、`item-refs.ts`、`waits.ts`、`questions.ts`、`CharSprite` 的计数，也都这样清空。
- 不同测试文件互不影响，靠的是 Vitest 给每个测试文件一份单独的模块。`vite.config.ts` 里明写 `isolate: true`。
- 只测一个机制时，直接给 `Dungeon.level`、`Dungeon.hero` 赋值，用 `fillClasses` 登记需要的类。没有登记的会抛错并说出名字，补上即可。只有测试可以只登记一部分。要跑一整局时调用 `registerAll()`。不在 `setupFiles` 里统一登记。
- 测试存取时，类还要登记到 `Bundle`。它不允许重复登记，所以用 `src/logic/testing/` 里的函数，它在每个测试文件里只执行一次。
- 只有 `src/logic/testing/` 和逻辑的测试文件可以 import `@platform`，因为它们和应用入口一样，要把实现交给逻辑。

### 假画面怎样交还编号

`FakeView` 收到事件只记下来，把等待编号放进队列。`frame()` 相当于一帧：先交还上一次 `process()` 返回以前发出的编号，再调用 `process()`。这一帧交还途中、`process()` 途中新发出的，和调用 `frame()` 之前由玩家操作发出的，都要等这次 `process()` 返回，到下一次 `frame()` 才交还。

```ts
frame(): void {
  const ready = this.ready;
  this.ready = [];
  for (const wait of ready) {
    GameInput.finish(wait);
  }
  GameInput.process();
  this.ready = this.fresh;
  this.fresh = [];
}
```

`runUntilHeroReady()` 反复调用 `frame()`，直到英雄准备好或者死亡；超过次数上限就抛错。这样动画不花时间，规则执行的先后又和正式画面一样。

## 名字和类型

### 字段和方法同名

TypeScript 的类不允许同名。

- 一般情况：方法保留原名，字段在后面加 `Value`，例如 `nameValue`、`quantityValue`、`STRValue`、`defenseSkillValue`。所有类只用这一种后缀，看到原版的名字就能写出来，不用查别的文档。名字要取词的类另有 `nameText` 字段，见[名字字段怎样过渡](i18n.md#名字字段怎样过渡)。
- 例外：外面只用字段、不调用方法的，字段保留原名，方法改名。例如 `Hero.ready` 是字段，方法叫 `becomeReady()`。如果反过来，照原版写的 `!hero.ready` 判断的是方法存不存在，恒为假，而类型检查不报错。
- 同名的方法带参数、用来写字段，而且结果和直接赋值不同的，按它做的事另起名字。例如树皮护甲和地缚根护甲的 `level(value)` 只在新值更大时才改，叫 `raiseLevel(value)`；直接给字段赋值的地方仍然写 `levelValue`。
- 子类的私有字段和父类的方法同名，也按第一条改，例如镜像的 `attackValue`、`damageValue`。
- 存档里的键名不跟着改。

### 重载

拆不拆看下面几条，符合一条就拆成两个名字。参数最少的那个保留原名，其余的加上说明区别的词。

| 原版 | 网页版 | 为什么拆 |
|---|---|---|
| `upgrade()`、`upgrade(int)` | `upgrade()`、`upgradeBy(n)` | 子类只覆盖其中一个 |
| `buffs()`、`buffs(Class)` | `buffs()`、`buffsOf(c)` | 参数意外是 `undefined` 时会变成另一个，不报错 |
| `Char.remove(Buff)`、`remove(Class)` | `remove(buff)`、`removeOf(c)` | 只差参数类型，运行时要靠猜 |
| `Actor.add(actor)`、私有的 `add(actor, time)` | `add(actor)`、`addAt(actor, time)` | 少传时间时会变成另一个，不报错 |
| `Random.element(T[])`、`element(Collection)` | `element`、`elementOfCollection` | 运行时分不清，做的事又不同，见[搬代码的注意事项](../conventions/java-to-typescript.md#类型) |
| `Painter.fill(level, x, y, w, h, value)`、`fill(level, rect, value)` | `fill`、`fillRect` | 参数的意思不同 |

都不符合的不拆，例如 `Dungeon.bossLevel()` 和 `bossLevel(depth)`，写成 `bossLevel(depth = Dungeon.depth)`：没有子类覆盖它，少传参数时做的事也一样。

参数超过 5 个会被 lint 拦住。`Painter.fill`、`fillRect` 照原版的参数写，就地关掉规则并写原因，不把参数包成对象，因为几十个调用处要和原版逐行对照：

```ts
// oxlint-disable-next-line max-params -- 照原版的参数，调用处要和原版逐行对照。
```

子类覆盖带默认值的方法时，把同样的默认值再写一遍。漏写时类型检查不一定报错。

### 可见性

- `Actor` 的 `act`、`spend`、`postpone`、`cooldown`、`diactivate`、`onAdd`、`onRemove` 都是 `public`，子类覆盖时也是。
- 原版的 `protected` 成员，只要同一个包里的别的类或者内部类用到，就写成 `public`。Java 的 `protected` 对同一个包开放，TypeScript 不是。
- 原版的内部类改成并列的类，构造时传入外面的对象，需要的私有成员也改成 `public`。
- 只当父类用、不会直接造对象的，写成 `abstract class`，不写 `protected constructor`。

### 参数可能是 null 的地方

类型照原版的实际调用写，不照大多数情况写。例如 `Char.attackSkill(target: Char | null)`，因为宝箱怪和怨灵会传 `null`。所有子类用同样的参数类型。

### 类当键和参数

- 参数是一个类时，要造对象的写 `new () => T`，只用来判断的写 `abstract new (...args: never[]) => T`。
- `Map` 的键可以直接用类，因为它不进存档。键的类型写 `unknown`，从对象取类写 `object.constructor`。取值时由容器提供方法，用 `instanceof` 收窄：

  ```ts
  blobOf<T extends Blob>(c: new () => T): T | null {
    const blob = this.blobs.get(c);
    return blob instanceof c ? blob : null;
  }
  ```

- 原版比较 `getClass()` 的，比较 `constructor`；用 `instanceof` 的，仍然用 `instanceof`。两者对子类的结果不同。比较 `constructor` 以后还要当成那个类用的，写 `item instanceof kind && item.constructor === kind`，前一半让类型检查认得出来。
- 原版强制转换类型的地方，先判断再用，不是就抛错，和 Java 的强制转换一样。不用 `as`：

  ```ts
  const item = bundle.get(ITEM);
  if (item !== null && !(item instanceof Item)) {
    throw new TypeError('存档里的 item 不是物品。');
  }
  ```

- 类名不能存进存档，也不能当键。

### 同名的类

类名照原版，靠目录区分，例如 `@logic/actors/blobs/Fire` 和 `@logic/items/weapon/enchantments/Fire`。一个文件里两个都要用时，在 import 时改名，附魔加 `Enchantment`，刻印加 `Glyph`，写成 `import { Fire as FireEnchantment }`，和登记表的键一样。

### 写在别的类里面的类

单独导出，留在外面那个类的文件里。名字照下面用，不自己另起：

| 原版 | 导出的名字 |
|---|---|
| `Yog` 的 `RottingFist`、`BurningFist`、`Larva`，`King` 的 `Undead`，`WandOfFlock` 的 `Sheep` | 原名 |
| `Mob` 的 `AiState`、`Sleeping`、`Wandering`、`Hunting`、`Fleeing`、`Passive` | 原名，放在 `AiState.ts` |
| `Thief`、`Spinner` 的 `Fleeing`，`Bee` 的 `Wandering` | `ThiefFleeing`、`SpinnerFleeing`、`BeeWandering` |
| `Ghost`、`Imp`、`Wandmaker`、`Blacksmith` 的 `Quest` | `GhostQuest`、`ImpQuest`、`WandmakerQuest`、`BlacksmithQuest` |
| `Ghost.Quest`、`Wandmaker.Quest` 的 `Type` | `GhostQuestType`、`WandmakerQuestType` |
| `Hero.Doom`，`Weapon.Enchantment`，`Armor.Glyph`，`Wand.Charger`，`Ring.RingBuff` | 原名 |
| 戒指的 `Accuracy`、`Detection`、`Resistance`、`Evasion`、`Haggling`、`Haste`、`Herbalism`、`Rejuvenation`、`Power`、`Satiety`、`Thorns` | 原名 |
| `RingOfShadows.Shadows` | `RingShadows`，因为有同名的状态 |
| `HeroAction` 的 `Move`、`PickUp`、`OpenChest`、`Buy`、`Interact`、`Unlock`、`Descend`、`Ascend`、`Cook`、`Attack` | 前面加 `HeroAction`，例如 `HeroActionMove` |
| `Viscosity.DeferedDamage`，`SacrificialFire.Marked`，`LightningTrap.Electricity` | 原名 |
| `Sungrass.Health`，`Earthroot.Armor` | `SungrassHealth`、`EarthrootArmor` |
| `Plant.Seed` 和各种植物自己的 `Seed` | `PlantSeed`，和 `FirebloomSeed` 这样加上植物名的 |
| `Room.Type`、`Room.Door`、`Room.Door.Type` | `RoomType`、`RoomDoor`、`RoomDoorType` |
| `Level.Feeling`，`Heap.Type`，`Generator.Category`，`Weapon.Imbue` | `LevelFeeling`、`HeapType`、`ItemCategory`、`WeaponImbue` |
| `Badges.Badge`，`Journal.Feature` | `Badge`、`JournalFeature` |
| `Journal.Record`，`Rankings.Record`，`GamesInProgress.Info` | `JournalRecord`、`RankingsRecord`、`GamesInProgressInfo` |

`Belongings` 和 `Bag` 的 `ItemIterator` 写成生成器方法，`ShadowCaster.Obstacles` 不导出。关卡类里的粒子和装饰归画面，`Weightstone.WndBalance` 归界面。

原版是非静态内部类的，例如戒指的效果和 `Charger`，构造时传入外面的对象。没有这个对象造不出来，所以登记成不能从存档恢复。

### 没有值

### 没有值

- 逻辑里「没有」一律用 `null`。`Map` 取不到是 `undefined`，取出来就写 `?? null`；`SparseArray` 取不到本来就是 `null`。
- 原版紧接着会抛空指针的，用 `present(value, '说明')`，没有时抛错。
- 读数组用 `at(array, index)`，越界时抛错。原版自己检查过范围的也用它。
- 写数组用 `setAt(array, index, value)`，越界时抛错；直接写 `array[index] = value`，越界时数组会悄悄变长。下标是算出来的都要用它，例如格子加上相邻的偏移量、寻路和弹道得到的格子，写的是 `level.map`、`visited`、`mapped`、气体的 `cur` 和 `off`、`writableGrid` 的数组。从 0 数到数组长度的循环里可以直接写。
- 这三个函数在 `src/shared/at.ts`。

`Bundle.getCollection` 的结果里可能有 `null`，表示那一项恢复失败。原版检查了 `null` 的地方跳过它，例如角色的状态、关卡的怪物。其余地方当场抛错，包括原版只是放进列表、以后用到才出错的。

### 枚举的比较

枚举值是字符串，比较先后要用 `values.indexOf`。不带参数的 `sort()` 由 lint 规则 `typescript/require-array-sort-compare` 拦住，要把它的 `ignoreStringArrays` 设成 `false`。用 `<`、`>` 直接比较两个枚举值，lint 查不出来，审代码时要看。

### 遍历的时候会删除

先复制到一个变量，再遍历，并写明原因。直接写 `for (const mob of [...mobs])` 会被 lint 当成多余的复制。

```ts
// 遍历途中会从 mobs 里删，先复制。
const mobs = [...Dungeon.level.mobs];
for (const mob of mobs) {
  mob.die(cause);
}
```

## 类表和编号

每个会存进存档的类都有一个编号，就是原版的类名加上它在 `com.watabou.pixeldungeon` 下面的包名，例如 `actors.buffs.Burning`、`items.weapon.enchantments.Fire`、`actors.mobs.Yog.Larva`。包名用来区分同名的类。编号定下以后不改。

- 编号最后一段就是原版的类名。写一个测试逐项核对它和 `cl.name` 相同，挡住写错类的情况；导出时改了名的，按[写在别的类里面的类](#写在别的类里面的类)的对照核对。
- 逻辑里要在类和编号之间互查的（物品外观、快捷栏），用 `src/logic/class-ids.ts`。`idOfClass(c)` 从类查编号，`classOfId(id)` 从编号查类，查不到时怎么办见[漏登记](#漏登记)。
- **概率和权重是内容数据**，放 `src/content/`，每一项把编号和权重写在一起：`Bestiary` 的出怪表、`Generator` 的概率表、附魔和刻印的权重。权重是 0 的也留着。
- **编号对应的类，由用到它们的类收下**，在启动时登记：

  ```ts
  // src/content/enchantments.ts
  export const enchantmentChances = [
    { id: 'items.weapon.enchantments.Fire', chance: 10 },
  ] as const;

  // Weapon.ts：漏登记一个，类型检查就报错
  type EnchantmentId = (typeof enchantmentChances)[number]['id'];
  static register(classes: Readonly<Record<EnchantmentId, new () => Enchantment>>): void;
  ```

  `Wand`、`Ring`、`Scroll`、`Potion` 没有权重，`register` 收一个数组，次序照原版。`ClassArmor` 收以职业为键的 `Record`。

### 在哪里登记

每个包一个文件，放在 `src/logic/register/`，文件名是包名，点换成短横线，例如 `actors-buffs.ts`、`items-weapon-enchantments.ts`。移植哪个包的类，就由谁在那个文件里加行：

```ts
// src/logic/register/actors-buffs.ts
export const actorsBuffs = {
  // 登记表里属于这个包的类
  classes: () => ({ Burning, Slow }),
  // 会存进存档的类，每个一行。restorable 是假的只写、不恢复
  stored: () => [
    { id: 'actors.buffs.Burning', restorable: true, cl: Burning },
    { id: 'actors.buffs.Slow', restorable: true, cl: Slow },
  ],
  // 调用这个包里各父类的 register，没有就写空函数
  register: () => {},
} satisfies PackageClasses;
```

三项都写成函数，因为模块顶层不能用具体的类。

`src/logic/register-all.ts` 只列出各个包，不写具体的类。它把各包的 `classes()` 合在一起，写成 `{ ...actorsBuffs.classes(), … } satisfies Classes`，登记表里漏了一个，类型检查就报错。`registerAll()` 填好登记表和编号表，再调用各包的 `register`。应用入口在开局和读档之前调用一次，再按编号表逐个调用平台服务的 `Bundle.addClass` 或 `Bundle.addClassWithoutRestore`，因为只有入口能同时 import 逻辑和平台服务。别的逻辑文件不能 import `register-all.ts` 和 `register/`。

| 叫什么 | 给谁用 | 写在哪里 | 漏了会怎样 |
|---|---|---|---|
| 登记表 | 底层文件里的 `classOf` | 类所在包的 `classes` | 类型检查报错；测试里没登记，用到时抛 `NotRegisteredError` |
| 编号表 | 存档，物品外观，快捷栏 | 类所在包的 `stored` | 存档时抛 `NotRegisteredError` |
| 各父类的 `register` | 随机造物品、怪物、附魔，按职业造护甲 | 那组子类所在包的 `register` | 收 `Record` 的，类型检查报错；收数组的，个数不对时抛错；整个没调用，用到时抛 `NotRegisteredError` |
| `registerPainters` | `paintRoom` | `levels-painters.ts` 的 `register` | 少一种房间，类型检查报错；整个没调用，用到时抛 `NotRegisteredError` |

- 一组类还没有移植全时，先不调用那张表的 `register`，在测试里留一条 `test.todo`，写明缺哪些。补齐最后一个的人加上调用。
- 移植者在报告里列出：登记表要加的键，每个类的编号，能不能从存档恢复。

### 画师

`RoomType` 只有名字，不带画师。画师和房间类型的对应在启动时登记，因为商店画师要用到一种继承 `RegularLevel` 的关卡。

```ts
// src/logic/levels/painters/roomPainters.ts：不 import 任何画师
export type PaintRoom = (level: Level, room: Room) => void;
export function registerPainters(
  painters: Readonly<Record<Exclude<RoomType, 'NULL'>, PaintRoom>>,
): void;
export function paintRoom(level: Level, room: Room): void;   // 原版的 Room.Type.paint

// src/logic/levels/painters/ShopPainter.ts：每个画师一个文件，导出一个函数，不写成类
export function paint(level: Level, room: Room): void { … }

// src/logic/register/levels-painters.ts
import { paint as paintShop } from '@logic/levels/painters/ShopPainter';
register: () => {
  registerPainters({ SHOP: paintShop, … });
},
```

画师里的私有静态方法写成同一个文件里不导出的函数。公共的 `set`、`fill`、`drawInside` 仍然是 `Painter` 类的静态方法，写 `Painter.fill(…)`。

### 物品的大类

大类的名字和次序在 `src/content/ItemCategory.ts`，按枚举的写法写，`Item` 和 `Generator` 都从这里取。一件物品属于哪一类，由它的 `category()` 方法回答，不登记各个大类的父类。

### 名字和说明

物品、怪物、状态、地形的名字和说明跟着规则类走：文字在类所在目录的 `i18n/` 里，类里在原版写文字的位置取词，做法见[多语言怎么做](i18n.md)。生命、攻击、防御这些数值照原版写在构造函数里。原因是它们按子类一层层覆盖，还会拼上当前的数值和状态，放得远了对照原版要来回看，也容易漏。

原版已经集中成一张表的文字，例如死因、徽章、挑战，仍然放 `src/content/`。

## 完整的例子

原版的实例初始化块写成构造函数，**一律先 `super()`，再逐个赋值，不重新声明父类的字段**。重新声明而不给值，例如只写一行 `HP: number;`，会把父类给的值变成 `undefined`。

`RingOfThorns` 没有子类，也不被父类的文件 import，照常 import。文件头的「对应」注释照[引用规则](../conventions/references.md)写，这里省略。

```ts
import type { Hero } from '@logic/actors/hero/Hero';
import { Badges } from '@logic/Badges';
import { Ring, RingBuff } from '@logic/items/rings/Ring';

export class RingOfThorns extends Ring {
  constructor() {
    super();
    this.nameValue = 'Ring of Thorns';
  }

  protected override createBuff(): RingBuff {
    return new Thorns(this);
  }

  override random(): this {
    this.setLevel(+1);
    return this;
  }

  override doPickUp(hero: Hero): boolean {
    this.identify();
    Badges.validateRingOfThorns();
    Badges.validateItemLevelAquired(this);
    return super.doPickUp(hero);
  }

  override isUpgradable(): boolean {
    return false;
  }

  override use(): void {
    // 不会损坏，什么也不做。
  }

  override desc(): string {
    return this.isKnown()
      ? "Though this ring doesn't provide real thorns, an enemy that attacks you " +
          'will itself be wounded by a fraction of the damage that it inflicts. ' +
          "Upgrading this ring won't give any additional bonuses."
      : super.desc();
  }
}

export class Thorns extends RingBuff {}
```

`Monk` 有子类 `Senior`，是底层文件。没有子类的具体类用 `classOf`；`Food` 有子类，可以直接 import：

```ts
import type { Char } from '@logic/actors/Char';
import { Mob } from '@logic/actors/mobs/Mob';
import { classOf, classSet } from '@logic/classes';
import { Dungeon } from '@logic/Dungeon';
import { GLog } from '@logic/GLog';
import { Food } from '@logic/items/food/Food';
import { Random } from '@logic/outside';

const IMMUNITIES = classSet(() => [classOf('Amok'), classOf('Terror')]);

export class Monk extends Mob {
  static readonly TXT_DISARM = '%s has knocked the %s from your hands!';

  constructor() {
    super();
    this.name = 'dwarf monk';
    this.spriteId = 'MonkSprite';

    this.HP = this.HT = 70;
    this.defenseSkillValue = 30;

    this.EXP = 11;
    this.maxLvl = 21;

    this.loot = new Food();
    this.lootChance = 0.083;
  }

  override damageRoll(): number {
    return Random.NormalIntRange(12, 16);
  }

  override attackSkill(_target: Char | null): number {
    return 30;
  }

  override attackDelay(): number {
    return 0.5;
  }

  override dr(): number {
    return 2;
  }

  override defenseVerb(): string {
    return 'parried';
  }

  override die(cause: object | null): void {
    classOf('ImpQuest').process(this);

    super.die(cause);
  }

  override attackProc(enemy: Char, damage: number): number {
    if (Random.Int(6) === 0 && enemy === Dungeon.hero) {
      const hero = Dungeon.hero;
      const weapon = hero.belongings.weapon;

      if (weapon !== null && !(weapon instanceof classOf('Knuckles')) && !weapon.cursed) {
        hero.belongings.weapon = null;
        Dungeon.level.drop(weapon, hero.pos).dropped();
        GLog.w(Monk.TXT_DISARM, this.name, weapon.name());
      }
    }

    return damage;
  }

  override description(): string {
    return (
      "These monks are fanatics, who devoted themselves to protecting their city's secrets from all aliens. " +
      "They don't use any armor or weapons, relying solely on the art of hand-to-hand combat."
    );
  }

  override immunities(): ReadonlySet<unknown> {
    return IMMUNITIES();
  }
}
```
