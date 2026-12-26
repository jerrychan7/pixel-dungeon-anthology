# Java 搬到 TypeScript 时容易写错的地方

这里写每个单元都可能遇到、由两种语言的差别引起的问题。写调研文档和审代码时逐条对照；某个类自己特有的问题写在它的调研文档里，不写在这里。数值和出错处理的总规则见[技术选型](../architecture/tech-stack.md)。

## 类型

- **数组和列表分不开。** Java 的数组和 `ArrayList` 在 TypeScript 里都是数组。原版有两个重载，一个收数组、一个收集合，而且为空时行为不同的，要拆成两个名字，移植调用处时按原版传的类型选。
- **数字类型分不开。** Java 靠 `int` 和 `float` 区分的重载，在 TypeScript 里参数都是 `number`，也要拆成两个名字。
- **`null` 分不出类型。** Java 按变量的静态类型选重载，变量的值是 `null` 时也选得出来；TypeScript 在运行时只看得到 `null`。几个重载对 `null` 的处理不同时，要拆成两个名字，或者用类型把 `null` 挡在外面。
- **一个对象可能同时符合几个重载。** 例如背包类物品既是物品，又能遍历。Java 按静态类型选，TypeScript 要在运行时判断，判断的先后要和原版选出来的一致；不同的调用处选出的重载不一样时，拆成两个名字。
- **枚举没有自带的方法。** `values()`、`name()`、`ordinal()`、`valueOf()` 都要自己提供。原版的 `valueOf` 遇到不认识的名字会抛错；JavaScript 的对象自带一个同名但意思不同的 `valueOf`，不会抛错。
- **枚举不能直接比较大小。** 枚举值写成字符串，`<`、`>` 和不带比较函数的 `sort()` 按字母排，不按声明的先后，也不报错。要比较它们在 `values` 里的位置。

## 数值

- **整数除法要截断。** Java 两个 `int` 相除自动截断；TypeScript 得到小数，要写 `Math.trunc`。调用别的方法时，参数里的除法也算。
- **转成整数是向零截断。** `(int)` 对应 `Math.trunc`，不是 `Math.floor`，负数的结果不同。
- **除以 0 不报错。** Java 的整数除以 0 或对 0 取余会抛异常，TypeScript 得到无穷大或 `NaN`，`Math.trunc` 也拦不住。
- **改写条件时留意 `NaN`。** `<`、`<=`、`>`、`>=` 遇到 `NaN` 都为假，两种语言一样。把原版的 `a < b` 反过来写成 `a >= b` 时，遇到 `NaN` 的结果就不同了，要写成 `!(a < b)`。TypeScript 比 Java 更容易出现 `NaN`，例如 `undefined` 参与计算以后。

## 数组和映射

- **读数组越界不报错。** Java 抛异常，TypeScript 得到 `undefined`。原版会越界抛错的地方，要自己检查。
- **写数组越界也不报错。** Java 抛异常，TypeScript 会把数组加长。
- **新建的数组没有默认值。** Java 的 `new int[n]` 全是 0，`new boolean[n]` 全是 `false`；TypeScript 要自己填。
- **`Map` 取不到时是 `undefined`。** Java 的 `get` 返回 `null`。参与计算时 `undefined` 会变成 `NaN`。

## 集合

- **遍历顺序不同。** `Map`、`Set` 按放入的先后遍历。Java 的 `HashMap`、`HashSet` 不保证顺序，`SparseArray` 按键升序。
- **一边遍历一边改。** Java 的集合多半会抛错，TypeScript 不会。原版先复制一份再遍历的，移植时也要复制。
- **按内容比较。** Java 的集合用 `equals` 比较；TypeScript 的 `Map`、`Set`、`includes` 比较的是不是同一个对象。
- **删除找不到的对象。** Java 的 `remove(对象)` 找不到时什么也不做。`list.splice(list.indexOf(x), 1)` 找不到时下标是 −1，会删掉最后一个；要先判断下标不是 −1。

## 类和随机数

- **类名会变。** 打包以后类名会被改短，`cl.name` 和 `String(cl)` 不能存进存档，也不能当键，要用登记过的编号，见[存档容器调研](../research/original/bundle.md)。
- **静态字段不能经子类名来写。** Java 里 `子类.字段 = 值` 改的就是父类那一个。TypeScript 会在子类上新建一个同名字段，父类的不变，类型检查也不报错。一律写声明它的那个类的名字。
- **父类和子类不能有同名的私有静态成员。** Java 允许各有一个，TypeScript 的类型检查会报错。私有常量写成模块顶层的 `const`。
- **构造函数少传参数不报错。** Java 找不到无参构造时抛异常，有的代码靠这个异常返回 `null`。JavaScript 运行时照样造得出对象。
- **不经过 `Random` 的随机。** 原版有的地方直接用 `Math.random()` 或 `Collections.shuffle`，都要改用传入的随机数实例，见[随机数调研](../research/original/random-and-math.md)。
