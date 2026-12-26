# 文字日志与字符串工具调研

本文覆盖游戏 `com.watabou.pixeldungeon.utils` 下的 `GLog` 和 `Utils`。`GLog` 是规则代码向玩家显示一行文字的入口，`Utils` 是拼句子用的几个字符串函数。

## GLog：发一条文字日志

- `GLog` 只有静态成员。[GLog.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/utils/GLog.java#GLog) `i` 是真正干活的方法：有参数时先用 `Utils.format` 填进文本，再写一条系统日志，最后通过 `update` 发给监听者。[GLog.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/utils/GLog.java#i) 系统日志的标签是常量 `TAG`。[GLog.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/utils/GLog.java#TAG)
- 没有参数时不做格式化，文本原样发出，其中的百分号不需要转义。[GLog.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/utils/GLog.java#i:37-39)
- `p`、`n`、`w`、`h` 在文本前面加上各自的前缀再调用 `i`，依次表示好消息、坏消息、警告、强调。[GLog.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/utils/GLog.java#p,n,w,h) 四个前缀是常量 `POSITIVE`、`NEGATIVE`、`WARNING`、`HIGHLIGHT`。[GLog.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/utils/GLog.java#POSITIVE,NEGATIVE,WARNING,HIGHLIGHT)
- `update` 是一个公开的静态 `Signal<String>`，发出去的文本带着前缀。[GLog.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/utils/GLog.java#update) 界面的日志窗口创建时登记自己，销毁时移除；没有窗口时发出的文字没人接收，也不会补发。[GameLog.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/ui/GameLog.java#GameLog:42-47) [GameLog.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/ui/GameLog.java#destroy)
- 日志窗口按前缀决定颜色，再去掉前缀；没有前缀的用默认颜色。[GameLog.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/ui/GameLog.java#onSignal:62-80) 首字母大写和句末补标点也在日志窗口里做，不在 `GLog` 里。[GameLog.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/ui/GameLog.java#onSignal:82-83)

## Utils：拼句子

- `Utils` 只有静态成员。[Utils.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/utils/Utils.java#Utils) `capitalize` 把第一个字符变成大写，其余不变；空字符串会抛越界。[Utils.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/utils/Utils.java#capitalize)
- `format` 用英语区域设置调用 Java 的 `String.format`，数字的写法不受手机语言影响。[Utils.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/utils/Utils.java#format) 原版游戏代码的字符串里只有 `%s`、`%d`、`%+d` 三种占位符，`%+d` 表示正数和零前面也写加号。
- 占位符比参数多时，`String.format` 抛错；参数比占位符多时，多出来的忽略。`%d` 遇到浮点数抛错；`%s` 遇到 `null` 写成 `null` 这四个字母。[Utils.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/utils/Utils.java#format:28-30)
- `indefinite` 给英文名词加不定冠词：首字母是元音字母时加 `an`，否则加 `a`，不分大小写。它只看字母，不看读音。[Utils.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/utils/Utils.java#indefinite) 空字符串返回 `a`，后面没有空格。[Utils.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/utils/Utils.java#indefinite:35-36) 元音字母表是公开的静态字段 `VOWELS`，没有声明成常量，但原版没有修改它。[Utils.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/utils/Utils.java#VOWELS)

## 网页版放在哪里、怎么拆

放置依据是[架构骨架](../../architecture/boundaries.md#五个部分各管什么)。

- 多语言下冠词由 `src/shared/i18n.ts` 的 `indefinite` 处理：英文时调用 `Utils.indefinite`，别的语言原样返回名词，见[多语言怎么做](../../architecture/i18n.md)。
- `Utils` 放 `src/shared/`，和 Java 文件一对一。`format` 自己实现，只支持 `%s`、`%d`、`%+d`，遇到其他占位符抛错。原版有些地方不经过 `Utils.format`，直接调用 `String.format`，移植时也改用 `Utils.format`。
- `GLog` 放 `src/logic/`，保留 `i`、`p`、`n`、`w`、`h` 五个方法。第一个参数不是文本，而是返回文本的函数（例如 `GLog.i(() => t('Char.kill', { name }))`），换语言以后日志里的句子要能按新语言重拼，见[日志怎样换语言](../../architecture/i18n.md#日志怎样换语言)。它不再写系统日志，所以不移植 `TAG`。
- `update` 保留，仍然是公开的静态 `Signal`，这就是逻辑通知界面的对外接口：界面的日志窗口在这里登记监听者。逻辑只 import 公共目录里的 `Signal`，不 import 界面。
- 发出去的不再是带前缀的字符串，而是普通数据：文本，加上种类。种类有五种：普通、好消息、坏消息、警告、强调。前缀只是原版用来把种类塞进字符串的办法。四个前缀常量保留名字，值改成种类的名字。
- 颜色、首字母大写和补标点由界面做，和原版一样。

原版有一处因此会不同：普通消息的文本自己以某个前缀开头时，原版会当成那一种消息，网页版不会。原版的调用处都用对应的方法来加前缀。

## 容易写错的地方

- 没有参数时不能调用 `format`，否则文本里的百分号会被当成占位符。[GLog.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/utils/GLog.java#i:37-39)
- `capitalize` 遇到空字符串要抛错；JavaScript 取空字符串的第一个字符不会报错。[Utils.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/utils/Utils.java#capitalize:24-26)
- `capitalize` 只替换一个字符。Java 把单个字符转成大写时结果总是一个字符，JavaScript 的 `toUpperCase` 可能变成两个，例如德语的 `ß`；变成多个字符时要保留原字符。[Utils.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/utils/Utils.java#capitalize:24-26)
- `format` 的参数不够、`%d` 收到非整数时要抛错，不能写出 `undefined` 或者小数。[Utils.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/utils/Utils.java#format:28-30)
- `%+d` 对零也写加号。[Utils.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/utils/Utils.java#format:28-30)
