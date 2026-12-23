// 移植清单（ledger.json）与覆盖率（coverage.json）的数据形状。generate 写清单，status 读清单写覆盖率。
// 这两个文件的数据结构只在这里和 scripts/lib/refs/members.ts 里说明：每个类型、每个属性都带一句注释，types.test.ts 逐个核对。
// 条目的形状（类型、方法、属性）在 members.ts 里，调研覆盖也按同一份成员表统计；这里原样再导出，porting 的代码照旧从 types.ts 拿。
// 写文件的代码（build.ts、ledger.ts、status.ts、cli.ts）都按这里的类型构造，改了字段而没改这里，
// pnpm run typecheck 会在构造的地方报出来。

import type { LedgerItem } from '../refs/members.ts';

/** 清单条目：类型、方法、属性（字段、常量、枚举常量）。形状见 scripts/lib/refs/members.ts，这里再导出是为了 porting 的代码照旧从 types.ts 拿。 */
export type {
  TypeKind,
  TypeItem,
  MethodItem,
  AttributeKind,
  AttributeItem,
  LedgerItem,
} from '../refs/members.ts';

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

/**
 * 类型的状态，从它直接声明的方法、字段、常量、枚举常量推出来；一个方法和属性都没有时看它自己的状态。
 * 「已验证」只要求可测试的方法都有「覆盖」声明，一个可测试的方法都没有时移植完就是「已验证」。
 */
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
  /** 可测试：有方法体的方法和构造器，只有它们进「有测试的方法」的比例。只有方法条目有。 */
  readonly testable?: boolean;
  /** 类型直接声明的可测试方法有多少个，不含排除的；只有类型有。 */
  readonly classTestable?: number;
  /** 上面那些里有「覆盖」声明的有多少个；只有类型有。 */
  readonly classTested?: number;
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
  /** 有「覆盖」声明的条目数，字段、常量、类型声明也算在内；不用来算比例。 */
  readonly verified: number;
  /** 可测试的方法数：有方法体的方法和构造器，不含排除的。 */
  readonly testable: number;
  /** 可测试的方法里有「覆盖」声明的个数。 */
  readonly tested: number;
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
  /** tested ÷ testable，0 到 1。 */
  readonly testedRate: number;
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
  /** 条目的起始行和结束行，写成「起-止」。只在这个文件里有几个同名的条目时写，用来指明是哪一个。 */
  readonly lines?: string;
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
