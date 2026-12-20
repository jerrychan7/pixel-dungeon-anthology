// 移植清单（ledger.json）与覆盖率（coverage.json）的数据形状。generate 写清单，status 读清单写覆盖率。
// 这两个文件的数据结构只在这里说明：每个类型、每个属性都带一句注释，types.test.ts 逐个核对。
// 写文件的代码（build.ts、ledger.ts、status.ts、cli.ts）都按这里的类型构造，改了字段而没改这里，
// pnpm run typecheck 会在构造的地方报出来。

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
  /** 声明的起始行，从 1 起，索引给的。 */
  readonly startLine: number;
  /** 声明的结束行，从 1 起；初始化表达式跨行、或者枚举常量带类体时不止一行。 */
  readonly endLine: number;
}

/** 清单里的一个条目：一个类型、一个方法，或者一个属性（字段、常量、枚举常量）。 */
export type LedgerItem = TypeItem | MethodItem | AttributeItem;

/** 一个 Java 文件在清单里的记录：几种计数，加上它里面的条目。 */
export interface LedgerJavaFile {
  /** 在上游仓库里的路径。 */
  readonly file: string;
  /** 文件的总行数。 */
  readonly lines: number;
  /** 至少解析出一个条目。 */
  readonly parsed: boolean;
  /** 类、接口、枚举的条目数。 */
  readonly types: number;
  /** 方法的条目数，构造器也算方法。 */
  readonly methods: number;
  /** 文件里的字段数，匿名类里声明的也算。 */
  readonly fields: number;
  /** 文件里的常量数，匿名类里声明的也算。 */
  readonly constants: number;
  /** 文件里的枚举常量数，匿名类里声明的也算。 */
  readonly enumMembers: number;
  /** 文件里的匿名类个数。 */
  readonly anonymousClasses: number;
  /** 匿名类里声明的方法个数。 */
  readonly anonymousMethods: number;
  /** 文件里的条目，类型、方法、属性都在里面，按起始行排序。 */
  readonly items: readonly LedgerItem[];
}

/** 一类资源文件：按小写扩展名分组，没有扩展名的记作「无扩展名」。 */
export interface ResourceGroup {
  /** 小写扩展名；没有扩展名时是「无扩展名」。 */
  readonly ext: string;
  /** 这类文件在上游仓库里的路径。 */
  readonly files: readonly string[];
}

/** 清单里一个仓库的部分。 */
export interface LedgerRepo {
  /** upstream.lock.json 里的键，如 original/pixel-dungeon。 */
  readonly repo: string;
  /** 清单依据的提交，40 位小写十六进制。 */
  readonly commit: string;
  /** 钉住提交里的文件总数，含 Java。 */
  readonly files: number;
  /** 按小写扩展名统计的文件数；没有扩展名的记在「无扩展名」下。 */
  readonly byExtension: Readonly<Record<string, number>>;
  /** Java 以外的文件，按扩展名分组。 */
  readonly resources: readonly ResourceGroup[];
  /** Java 文件，按路径排序。 */
  readonly java: readonly LedgerJavaFile[];
}

/** ledger.json 的内容。 */
export interface Ledger {
  /** 每个仓库一项，按仓库键排序。 */
  readonly repos: readonly LedgerRepo[];
}

/** 条目状态：排除优先，其次看有没有「覆盖」声明，再看有没有「对应」声明。 */
export type ItemStatus = '未开始' | '已移植' | '已验证' | '排除';

/** 类型的状态，从它直接声明的方法、字段、常量、枚举常量推出来；一个方法和属性都没有时用它自己的状态。 */
export type ClassStatus = '未开始' | '进行' | '完成' | '已验证' | '排除';

/** 声明用的标记：「对应」是移植过了，「覆盖」是有测试覆盖。 */
export type Marker = '对应' | '覆盖';

/** 一条声明：某个源文件或测试文件头的某一行声明了某个条目。 */
export interface ClaimSource {
  /** 相对仓库根的路径。 */
  readonly file: string;
  /** 行号，从 1 起。 */
  readonly line: number;
  /** 列号，从 1 起。 */
  readonly col: number;
  /** 这条声明用的标记。 */
  readonly marker: Marker;
}

/** 清单里一个条目在覆盖率里的状态。 */
export interface ItemCoverage {
  /** 条目的 id，和 ledger.json 里的写法一样。 */
  readonly id: string;
  /** 条目的种类，和 ledger.json 里一样：class、interface、enum、method、field、constant、enumMember。 */
  readonly kind: ItemKind;
  /** 条目的状态。 */
  readonly status: ItemStatus;
  /** 类型自己的进度，由它直接声明的方法和属性的状态推出来；只有类型有。 */
  readonly classStatus?: ClassStatus;
  /** 声明这个条目的位置；未开始的条目没有这一项。 */
  readonly sources?: readonly ClaimSource[];
}

/** 条目的种类：类型、方法或属性的种类合在一起，和 LedgerItem 的 kind 一样。 */
export type ItemKind = LedgerItem['kind'];

/** 一批条目的各种计数。 */
export interface Counts {
  /** 类、接口、枚举的条目数。 */
  readonly types: number;
  /** 方法的条目数，构造器也算方法。 */
  readonly methods: number;
  /** 属性的条目数：字段、常量、枚举常量。 */
  readonly attributes: number;
  /** 有「对应」声明、还没有「覆盖」声明的条目数。 */
  readonly started: number;
  /** 有「覆盖」声明的条目数。 */
  readonly verified: number;
  /** 状态是「排除」的条目数。 */
  readonly excluded: number;
  /** 状态是「未开始」的条目数。 */
  readonly untouched: number;
}

/** 类型按进度分成的五类，各多少个。 */
export interface ClassCounts {
  /** 进度是「未开始」的类型数。 */
  readonly untouched: number;
  /** 进度是「进行」的类型数。 */
  readonly ongoing: number;
  /** 进度是「完成」的类型数。 */
  readonly complete: number;
  /** 进度是「已验证」的类型数。 */
  readonly verified: number;
  /** 进度是「排除」的类型数。 */
  readonly excluded: number;
}

/** 一批条目的合计：各种计数、类型按进度的分类、两个比例。 */
export interface Summary extends Counts {
  /** 类型按进度分成的五类。 */
  readonly classes: ClassCounts;
  /** 已移植或已验证的条目占（全部条目 − 排除）的比例，0 到 1。 */
  readonly portedRate: number;
  /** 已验证的条目占（全部条目 − 排除）的比例，0 到 1。 */
  readonly verifiedRate: number;
}

/** 一个仓库的小计。 */
export interface RepoSummary extends Summary {
  /** upstream.lock.json 里的键。 */
  readonly repo: string;
  /** 清单依据的提交。 */
  readonly commit: string;
  /** 按目录的小计，按目录名排序。 */
  readonly packages: readonly PackageSummary[];
}

/** 一个目录（Java 文件所在的包）的小计。 */
export interface PackageSummary extends Counts {
  /** Java 文件所在的目录，相对仓库根；文件直接在仓库根下时是「（根目录）」。 */
  readonly pkg: string;
  /** 这个目录下的 Java 文件数。 */
  readonly files: number;
}

/** docs/porting/exclude.json 里的一项：哪个仓库的哪个文件的哪个条目不移植，为什么。 */
export interface ExcludeEntry {
  /** upstream.lock.json 里的键。 */
  readonly repo: string;
  /** 在上游仓库里的路径。 */
  readonly file: string;
  /** 条目的名字；省略时表示这个文件的全部条目。 */
  readonly name?: string;
  /** 不移植的原因，不能是空的。 */
  readonly reason: string;
}

/** 一处有问题的位置：文件、行、列，加上一句话。 */
export interface Issue {
  /** 相对仓库根的文件路径。 */
  readonly file: string;
  /** 行号，从 1 起。 */
  readonly line: number;
  /** 列号，从 1 起。 */
  readonly col: number;
  /** 说明问题的那一句话。 */
  readonly message: string;
}

/** 一个被排除的条目，和不移植它的原因。 */
export interface ExcludedItem {
  /** 条目的 id。 */
  readonly id: string;
  /** exclude.json 里写的不移植的原因。 */
  readonly reason: string;
}

/** status 算出来的覆盖率，coverage.json 的主体。 */
export interface Coverage {
  /** 全部仓库的合计。 */
  readonly summary: Summary;
  /** 每个仓库一项，按仓库键排序。 */
  readonly byRepo: readonly RepoSummary[];
  /** 全部条目，按清单顺序。 */
  readonly items: readonly ItemCoverage[];
  /** exclude.json 排除掉的条目。 */
  readonly excluded: readonly ExcludedItem[];
  /** 接不上的引用：路径找不到文件，或者片段、名字、行号段挑不出条目。 */
  readonly unresolved: readonly Issue[];
  /** 被排除的条目又有「对应」或「覆盖」声明。 */
  readonly conflicts: readonly Issue[];
  /**
   * 只有测试文件的「覆盖：」声明、没有任何源文件的「对应」声明接到的条目，每个声明它的位置一条。
   * 反过来的不在这里：源文件声明了、测试没声明，是已移植、还没有验证的正常状态。
   */
  readonly testOnly: readonly Issue[];
  /** 文件头里有 Java 引用，但所在行不是以「对应」或「覆盖：」开头的声明行。 */
  readonly ignored: readonly Issue[];
  /** 其他错误：清单过期、exclude.json 不合法、源文件解析失败。 */
  readonly errors: readonly string[];
}

/** 清单依据的提交：哪个仓库的哪个提交。 */
export interface RepoCommit {
  /** upstream.lock.json 里的键。 */
  readonly repo: string;
  /** 清单依据的提交。 */
  readonly commit: string;
}

/** 覆盖率 JSON 文件的内容。 */
export interface CoverageFile extends Coverage {
  /** 清单依据的提交，每个仓库一项。 */
  readonly repos: readonly RepoCommit[];
}

/** `status --json` 打到 stdout 的部分。 */
export interface CoverageSummaryJson {
  /** 全部仓库的合计。 */
  readonly summary: Summary;
  /** 每个仓库一项，按仓库键排序。 */
  readonly byRepo: readonly RepoSummary[];
  /** 五类问题各有多少条。 */
  readonly counts: {
    /** 接不上的引用有多少条。 */
    readonly unresolved: number;
    /** 被排除的条目又有声明的冲突有多少条。 */
    readonly conflicts: number;
    /** 只有测试的「覆盖：」声明、没有源文件的「对应」声明的条目有多少条。 */
    readonly testOnly: number;
    /** 没有采信的行有多少条。 */
    readonly ignored: number;
    /** 其他错误有多少条。 */
    readonly errors: number;
  };
}
