// 清单条目的形状：类型、方法、属性（字段、常量、枚举常量）。一个 Java 文件的成员就是这些条目，
// 移植清单（ledger.json）和调研覆盖（pnpm run refs -- coverage）用的是同一份，所以放在 refs 下，porting 从这里拿。
// 每个字段都带一句注释，scripts/lib/porting/types.test.ts 逐个核对。
// 从一个文件的索引节点里抽出条目的代码在 java-members.ts，分辨种类的在 kinds.ts。

/** 清单里类型的种类。 */
export type TypeKind = 'class' | 'interface' | 'enum';

/** 一个有名类型。直接声明在它里面的字段、常量、枚举常量各是一个属性条目，个数记在 fields、constants、enumMembers 上。 */
export interface TypeItem {
  /** 条目的 id：<仓库键>:<仓库内路径>#<名字>；同一个文件里有同名的类型时带 @<起始行>。 */
  readonly id: string;
  /** 是类、接口还是枚举。 */
  readonly kind: TypeKind;
  /** 名字，不带所属的类型：嵌套类型的 owner 是 Room，name 仍是 Door。 */
  readonly name: string;
  /** 所属的类型，从外到内用点连起来（如 Room.Door）；顶层类型为 null。 */
  readonly owner: string | null;
  /** 起始行，从 1 起。 */
  readonly startLine: number;
  /** 类的结束行，从 1 起：类的右花括号所在的那一行。 */
  readonly endLine: number;
  /**
   * 类声明结束的那一行：从 startLine 的注解或声明行起，到类体左花括号所在的那一行。
   * 类声明的范围是 startLine 到 declEndLine。读不到文件内容、或者找不到左花括号时是 null。
   */
  readonly declEndLine: number | null;
  /** 直接声明在这个类型里的字段条目数；匿名类里声明的字段不是条目，不算。 */
  readonly fields: number;
  /** 直接声明在这个类型里的常量条目数；匿名类里声明的常量不是条目，不算。 */
  readonly constants: number;
  /** 直接声明在这个类型里的枚举常量条目数。 */
  readonly enumMembers: number;
  /** 归到这一项的匿名类和匿名类里的方法一共多少个：声明在这个类型里、不属于任何方法的。 */
  readonly anonymous: number;
}

/** 一个有名方法或构造器。重载各占一项。 */
export interface MethodItem {
  /** 条目的 id：<仓库键>:<仓库内路径>#<名字>@<起始行>；方法一律带起始行，同名的重载靠它区分。 */
  readonly id: string;
  /** 方法的种类固定是 method。 */
  readonly kind: 'method';
  /** 方法或构造器的名字，不带所属的类型。 */
  readonly name: string;
  /** 所属的类型，从外到内用点连起来（如 Room.Door）。 */
  readonly owner: string;
  /** 起始行，从 1 起；有注解（例如 @Override）时从注解算起。 */
  readonly startLine: number;
  /** 结束行，从 1 起。 */
  readonly endLine: number;
  /** 构造器：名字与所属类型相同。 */
  readonly constructor: boolean;
  /** 有方法体（有代码可执行）。抽象方法、接口方法、native 方法没有方法体。 */
  readonly hasBody: boolean;
  /** 索引给的签名，空白压成一个空格。 */
  readonly signature: string;
  /** 归到这一项的匿名类和匿名类里的方法一共多少个：声明在方法体里的。 */
  readonly anonymous: number;
}

/** 属性条目的种类：字段、常量、枚举常量。索引里的 enum_member 记成 enumMember，其余与索引一致。 */
export type AttributeKind = 'field' | 'constant' | 'enumMember';

/** 一个有名的字段、常量或枚举常量。声明在有名类型里的才单列；匿名类里声明的只算进所在文件的计数。 */
export interface AttributeItem {
  /**
   * 条目的 id：<仓库键>:<仓库内路径>#<名字>@<起始行>；与方法用同一个分配法，
   * 和别的条目撞上时改带起止行。
   */
  readonly id: string;
  /** 字段、常量还是枚举常量。 */
  readonly kind: AttributeKind;
  /** 名字，不带所属的类型。 */
  readonly name: string;
  /** 所属的类型，从外到内用点连起来（如 Room.Door），与方法的 owner 同一种写法。 */
  readonly owner: string;
  /** 起始行，从 1 起：索引给的是声明行，有文件内容时从紧挨着声明前面的注解行算起；读不到内容时是声明行。 */
  readonly startLine: number;
  /** 声明的结束行，从 1 起；初始化表达式跨行、或者枚举常量带类体时不止一行。 */
  readonly endLine: number;
}

/** 清单里的一个条目：一个类型、一个方法，或者一个属性（字段、常量、枚举常量）。 */
export type LedgerItem = TypeItem | MethodItem | AttributeItem;
