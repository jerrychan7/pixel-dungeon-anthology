# 存档容器调研

本文覆盖引擎 `com.watabou.utils` 下的 `Bundle` 和 `Bundlable`。`Bundle` 是一个按名字存取数据的容器，内部是一个 JSON 对象；`Bundlable` 是能存进容器、再从容器恢复的对象要实现的接口。

`Bundle` 的很多行为来自安卓自带的 `org.json`。下面说到它时，依据是安卓 5.1.1 的 [JSONObject](https://android.googlesource.com/platform/libcore/+/refs/tags/android-5.1.1_r1/json/src/main/java/org/json/JSONObject.java)、[JSONTokener](https://android.googlesource.com/platform/libcore/+/refs/tags/android-5.1.1_r1/json/src/main/java/org/json/JSONTokener.java)、[JSONArray](https://android.googlesource.com/platform/libcore/+/refs/tags/android-5.1.1_r1/json/src/main/java/org/json/JSONArray.java) 和 [JSON](https://android.googlesource.com/platform/libcore/+/refs/tags/android-5.1.1_r1/json/src/main/java/org/json/JSON.java)。

## Bundlable：能存进存档的对象

- 接口有两个方法：`storeInBundle` 把自己的数据写进容器，`restoreFromBundle` 从容器读回来。[Bundlable.java](/pd.ignore/original/PD-classes/com/watabou/utils/Bundlable.java#Bundlable,storeInBundle,restoreFromBundle)
- 接口里看不出来的一条要求：恢复时先用无参构造造出对象，再调用 `restoreFromBundle`，所以能恢复的类必须有能访问的无参构造。[Bundle.java](/pd.ignore/original/PD-classes/com/watabou/utils/Bundle.java#get:104-108)
- 有些对象写得进去、读不回来：戒指效果和法杖充能是非静态内部类，没有无参构造，恢复时得到 `null`。[Ring.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/rings/Ring.java#RingBuff) [Wand.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/Wand.java#Charger) 它们跟着角色的全部状态一起写进存档，读档时角色跳过 `null`，再由装备和背包重新挂上。[Char.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/Char.java#storeInBundle,restoreFromBundle) [Belongings.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Belongings.java#restoreFromBundle)

## 容器本身

- `Bundle` 只有一个实例字段 `data`，是装数据的 JSON 对象。公开的无参构造建一个空对象，私有构造包住已有的对象。[Bundle.java](/pd.ignore/original/PD-classes/com/watabou/utils/Bundle.java#Bundle,data) `toString` 返回 JSON 文本。[Bundle.java](/pd.ignore/original/PD-classes/com/watabou/utils/Bundle.java#toString)
- `data` 可以是 `null`。`getBundle` 遇到键不存在、或者值不是 JSON 对象时，返回一个 `data` 为 `null` 的容器，而不是返回 `null`。[Bundle.java](/pd.ignore/original/PD-classes/com/watabou/utils/Bundle.java#getBundle) `isNull` 用来判断这种情况。[Bundle.java](/pd.ignore/original/PD-classes/com/watabou/utils/Bundle.java#isNull) 对这种容器读写会抛空指针；例外是写 `null` 对象和 `null` 枚举，它们先判断参数，不碰 `data`。[Bundle.java](/pd.ignore/original/PD-classes/com/watabou/utils/Bundle.java#put:228-238,put:240-247) 恢复任务和徽章的代码先查 `isNull`。[Dungeon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Dungeon.java#loadGame:488-509) 读存档摘要的代码没有查，缺英雄数据时抛出的空指针由调用方捕获，当作没有这个存档。[Dungeon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Dungeon.java#preview) [GamesInProgress.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/GamesInProgress.java#check)
- `contains` 在键存在、并且值不是 JSON 的 `null` 时返回真。[Bundle.java](/pd.ignore/original/PD-classes/com/watabou/utils/Bundle.java#contains) `fields` 返回全部键的列表，原版游戏代码没有调用它。[Bundle.java](/pd.ignore/original/PD-classes/com/watabou/utils/Bundle.java#fields)

## 读基本类型

读单个值的方法不抛错，键不存在或者值转换不了时返回默认值：

| 方法 | 默认值 | 位置 |
|---|---|---|
| `getBoolean` | `false` | [Bundle.java](/pd.ignore/original/PD-classes/com/watabou/utils/Bundle.java#getBoolean) |
| `getInt` | 0 | [Bundle.java](/pd.ignore/original/PD-classes/com/watabou/utils/Bundle.java#getInt) |
| `getFloat` | `NaN`，不是 0 | [Bundle.java](/pd.ignore/original/PD-classes/com/watabou/utils/Bundle.java#getFloat) |
| `getString` | 空字符串 | [Bundle.java](/pd.ignore/original/PD-classes/com/watabou/utils/Bundle.java#getString) |

- `org.json` 会转换类型：读布尔时接受字符串 `true`、`false`，不分大小写；读整数时把小数向零截断，也接受写成字符串的数字；读字符串时把数字和布尔转成文本，JSON 的 `null` 读成 `null` 这四个字母，对象和数组读成 JSON 文本。
- `getEnum` 按名字找枚举常量，键不存在时返回第一个枚举常量。[Bundle.java](/pd.ignore/original/PD-classes/com/watabou/utils/Bundle.java#getEnum) 键存在、但名字对不上任何常量时，`Enum.valueOf` 抛的不是 JSON 异常，不会被捕获，会一直抛给调用方。[Bundle.java](/pd.ignore/original/PD-classes/com/watabou/utils/Bundle.java#getEnum:123-127) 幽灵任务靠“键不存在得到第一个常量”识别旧存档。[Ghost.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/Ghost.java#L224-L227)

## 读数组和集合

- `getIntArray`、`getBooleanArray`、`getStringArray` 在键不存在、值不是数组、或者任何一项转换不了时，都返回 `null`，不返回读到一半的数组。[Bundle.java](/pd.ignore/original/PD-classes/com/watabou/utils/Bundle.java#getIntArray,getBooleanArray,getStringArray)
- `getCollection` 不同：它从不返回 `null`，键不存在时返回空列表。[Bundle.java](/pd.ignore/original/PD-classes/com/watabou/utils/Bundle.java#getCollection:172-186) 数组里某一项不是 JSON 对象时停止读取，返回这一项之前已经读到的对象。[Bundle.java](/pd.ignore/original/PD-classes/com/watabou/utils/Bundle.java#getCollection:176-183)
- 某个对象恢复失败时，列表里对应的位置是 `null`，不会跳过。[Bundle.java](/pd.ignore/original/PD-classes/com/watabou/utils/Bundle.java#getCollection:179-179) 关卡恢复怪物时检查了 `null`，恢复地上的物品、植物和气体这类区域效果时没有检查，遇到 `null` 会抛空指针。[Level.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/Level.java#restoreFromBundle:240-273)

## 恢复对象

- 公开的 `get(key)` 先取子容器，再用私有的无参 `get` 恢复对象。[Bundle.java](/pd.ignore/original/PD-classes/com/watabou/utils/Bundle.java#get:118-120)
- 私有的 `get` 从 `CLASS_NAME` 常量指定的键里读类名，查别名表换成现在的类名，按类名找到类，造出对象，再调用 `restoreFromBundle`。[Bundle.java](/pd.ignore/original/PD-classes/com/watabou/utils/Bundle.java#get:97-108) [Bundle.java](/pd.ignore/original/PD-classes/com/watabou/utils/Bundle.java#CLASS_NAME)
- 这个过程里的任何异常都被吞掉，返回 `null`，包括找不到类、没有无参构造，也包括对象自己的 `restoreFromBundle` 抛出的异常。[Bundle.java](/pd.ignore/original/PD-classes/com/watabou/utils/Bundle.java#get:112-115) 键不存在时子容器的 `data` 是 `null`，同样走到这里，返回 `null`。[Bundle.java](/pd.ignore/original/PD-classes/com/watabou/utils/Bundle.java#getBundle:93-95,get:112-115)
- `aliases` 是全局的别名表，键是旧类名，值是现在的类名；`addAlias` 往里加一条。[Bundle.java](/pd.ignore/original/PD-classes/com/watabou/utils/Bundle.java#aliases,addAlias) 游戏启动时登记改过名或者搬过包的类，让旧存档还能读。[PixelDungeon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/PixelDungeon.java#PixelDungeon:41-46)

## 写

- `put` 有十一个重载。写布尔、整数、浮点数、字符串时直接写进 JSON 对象，同名的键会被覆盖。[Bundle.java](/pd.ignore/original/PD-classes/com/watabou/utils/Bundle.java#put:188-194) [Bundle.java](/pd.ignore/original/PD-classes/com/watabou/utils/Bundle.java#put:196-202) [Bundle.java](/pd.ignore/original/PD-classes/com/watabou/utils/Bundle.java#put:204-210) [Bundle.java](/pd.ignore/original/PD-classes/com/watabou/utils/Bundle.java#put:212-218)
- 浮点数是 `NaN` 或者无穷大时，`org.json` 抛 JSON 异常，`put` 把异常吞掉，结果是这个键不写，原来有值的保持原值。[Bundle.java](/pd.ignore/original/PD-classes/com/watabou/utils/Bundle.java#put:204-210)
- 字符串是 `null` 时，`org.json` 会删掉这个键。[Bundle.java](/pd.ignore/original/PD-classes/com/watabou/utils/Bundle.java#put:212-218)
- 写子容器时放进去的是同一个 JSON 对象，不是副本，之后再改子容器，外层也会变。子容器的 `data` 是 `null` 时，同样删掉这个键。[Bundle.java](/pd.ignore/original/PD-classes/com/watabou/utils/Bundle.java#put:220-226)
- 写 `Bundlable` 对象时，新建一个子容器，先写类名，再让对象写自己的数据。对象是 `null` 时什么也不做，原来有值的保持原值。[Bundle.java](/pd.ignore/original/PD-classes/com/watabou/utils/Bundle.java#put:228-238) 写枚举时写它的名字，`null` 同样什么也不做。[Bundle.java](/pd.ignore/original/PD-classes/com/watabou/utils/Bundle.java#put:240-247)
- 写整数、布尔、字符串数组时逐项复制成 JSON 数组。[Bundle.java](/pd.ignore/original/PD-classes/com/watabou/utils/Bundle.java#put:249-259) [Bundle.java](/pd.ignore/original/PD-classes/com/watabou/utils/Bundle.java#put:261-271) [Bundle.java](/pd.ignore/original/PD-classes/com/watabou/utils/Bundle.java#put:273-283) 写集合时，每个对象都像单个对象那样写类名和数据；集合里有 `null` 会抛空指针。[Bundle.java](/pd.ignore/original/PD-classes/com/watabou/utils/Bundle.java#put:285-298)

## 从流读、写到流

- `read(InputStream)` 逐行读完文本，拼接时丢掉换行，再解析成 JSON 对象。任何异常都返回 `null`，包括解析失败、最外层不是对象。[Bundle.java](/pd.ignore/original/PD-classes/com/watabou/utils/Bundle.java#read:300-319) 加载游戏的代码没有检查 `null`，存档损坏时会在读第一个字段时抛空指针。[Dungeon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Dungeon.java#gameBundle) [Dungeon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Dungeon.java#loadGame:456-460)
- `read(byte[])` 只捕获 JSON 异常：解析失败时返回 `null`；最外层不是对象时，类型转换的异常会抛给调用方。原版游戏代码没有调用它。[Bundle.java](/pd.ignore/original/PD-classes/com/watabou/utils/Bundle.java#read:321-330)
- `write` 把 JSON 文本写进流并关闭流，成功返回真，读写异常返回假。[Bundle.java](/pd.ignore/original/PD-classes/com/watabou/utils/Bundle.java#write) 保存游戏的代码没有检查返回值，所以写失败时不会有提示。[Dungeon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Dungeon.java#saveGame:412-414)
- 安卓的解析器比标准 JSON 宽松：接受注释、单引号和不带引号的文字，也不检查第一个值后面的多余内容。

## 网页版放在哪里、怎么拆

`Bundle` 和 `Bundlable` 各对应一个 TypeScript 文件。放置依据是[架构骨架](../../architecture/boundaries.md#五个部分各管什么)。

- `Bundle` 放 `src/platform/`，`Bundlable` 放 `src/logic/`。逻辑不能 import 平台服务，所以逻辑在 `Bundlable` 的文件里另外声明一个存档容器接口，`Bundlable` 的两个方法用这个接口当参数类型；平台服务的 `Bundle` 不 import 它，只要方法对得上，TypeScript 就认为它实现了接口。平台服务也因此自己声明了一份和 `Bundlable` 方法相同的接口 `StoredObject`。
- 逻辑还要能新建空容器，例如保存任务进度时。[Dungeon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Dungeon.java#saveGame:389-394) 第一个要新建容器的逻辑单元声明一个创建空容器的函数，启动时由外面传入。
- 对象的类型不存类名，存稳定的编号，规则见[内容数据](../../architecture/boundaries.md#内容数据)。`Bundle.addClass` 登记一个类和它的编号，写的时候从对象的类查编号，读的时候从编号查类。平台服务自己不认识任何游戏类，登记由外面在启动时做。
- 写得进去、读不回来的那些类用 `Bundle.addClassWithoutRestore` 登记，读回来总是 `null`，和原版一样。它们不能用 `addClass` 登记，即使构造函数不带参数也能调用，否则恢复会成功，装备再挂一次，效果就重复了。
- 写没有登记过的类时抛错，这样能发现漏登记的类。原版任何类都有类名，不会在写的时候出错。原版保存游戏的代码会吞掉所有异常，移植它时要把错误记下来，否则漏登记只表现为存不了档。[Dungeon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Dungeon.java#saveGame:416-419)
- 编号表放在逻辑能直接用的地方，启动时再用它登记。原版另有两处自己把类名写进存档：药水、卷轴、法杖和戒指的外观用类的文本拼键名，快捷栏存类名。[ItemStatusHandler.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/ItemStatusHandler.java#save,restore) [QuickSlot.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/ui/QuickSlot.java#save,restore) 移植时这两处也用同一套编号，不能用 `cl.name` 或 `String(cl)`，它们会随打包结果变化。
- `addAlias` 保留，改成把旧编号对应到现在的编号。原版登记的那些旧类名不用移植，因为网页版没有用那些类名写过的存档。
- 原版恢复枚举不都用 `getEnum`，有的先 `getString` 再用 `valueOf`，键不存在时的结果不同，移植时要逐处照原版写。例如职业的键不存在时得到盗贼，不是第一个职业。[HeroClass.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/HeroClass.java#restoreInBundle)
- 枚举值在 TypeScript 里用字符串表示。`getEnum` 由调用方传入全部可选值，按原版枚举常量的顺序排列；写枚举的 `put` 改叫 `putEnum`，因为它和写字符串的 `put` 对 `null` 的处理不同，而 TypeScript 只看参数分不出是哪一个。
- 写字符串的 `put` 不接受 `null`，由类型检查拦下。原版遇到 `null` 字符串会删掉这个键；移植调用处时，值可能是 `null` 的，由调用处自己决定不写。
- `read` 和 `write` 不再接受流。`read` 接受文本，`write` 返回文本，`Bundle` 自己不读写浏览器存储，那部分代码属于平台服务的另一个文件，移植存取存档文件的代码时再写。`read` 的两个重载合成一个，按原版游戏用到的那个处理：解析失败、最外层不是对象，都返回 `null`。解析只接受标准 JSON，比原版严格；网页版只读自己写出的存档，不受影响。

## 容易写错的地方

- `getFloat` 的默认值是 `NaN`，其他数值方法不是。[Bundle.java](/pd.ignore/original/PD-classes/com/watabou/utils/Bundle.java#getFloat:85-87)
- 写 `NaN` 和无穷大时要跳过。`JSON.stringify` 会把它们写成 `null`，不会报错。数组里出现这种值，或者数组没有填满时，抛错：原版的整数数组里不会有这种值，新建时也会自动填 0。[Bundle.java](/pd.ignore/original/PD-classes/com/watabou/utils/Bundle.java#put:249-259)[Bundle.java](/pd.ignore/original/PD-classes/com/watabou/utils/Bundle.java#put:204-210)
- 原版写 `null` 有三种不同的结果：字符串是删掉键，`Bundlable` 对象和枚举是什么也不做，数组和集合是抛错。网页版只有对象和枚举接受 `null`。[Bundle.java](/pd.ignore/original/PD-classes/com/watabou/utils/Bundle.java#put:212-218) [Bundle.java](/pd.ignore/original/PD-classes/com/watabou/utils/Bundle.java#put:228-238,put:240-247) [Bundle.java](/pd.ignore/original/PD-classes/com/watabou/utils/Bundle.java#put:249-259,put:261-271,put:273-283,put:285-298)
- `put` 要先判断是不是单个对象，再判断能不能遍历。背包类物品两样都是，小偷偷走一个袋子时，袋子是当成单个对象写的。[Bag.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/bags/Bag.java#Bag) [Thief.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Thief.java#storeInBundle)
- `getBundle` 找不到时返回 `isNull` 为真的容器，不返回 `null`；对它读写要抛错。[Bundle.java](/pd.ignore/original/PD-classes/com/watabou/utils/Bundle.java#getBundle,isNull)
- 对象的 `restoreFromBundle` 抛错时，`get` 返回 `null`，不让错误继续往外抛。例外是漏登记类的错误 [NotRegisteredError.ts](/src/shared/NotRegisteredError.ts)，它继续往外抛：这是程序写错，不是存档坏了，返回 `null` 会让这个对象不声不响地从存档里消失。原版没有登记这一步，不会遇到。[Bundle.java](/pd.ignore/original/PD-classes/com/watabou/utils/Bundle.java#get:112-115)
- `getCollection` 要保留 `null` 的位置；只在某一项不是 JSON 对象时停下。[Bundle.java](/pd.ignore/original/PD-classes/com/watabou/utils/Bundle.java#getCollection:176-183)
- `getEnum` 遇到不认识的名字要抛错，只有键不存在时才返回第一个。[Bundle.java](/pd.ignore/original/PD-classes/com/watabou/utils/Bundle.java#getEnum:123-127)
