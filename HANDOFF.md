# 交接：像素地牢重写项目（pixel-dungeon-anthology）

这份文件给接手的新会话用。它记录的是当前进度和接下来的做法，不是项目文档（项目文档只写现在成立的事实和规则），交接完可以删掉。

## 起点

- 仓库 `jerrychan7/pixel-dungeon-anthology`，分支 `main`，最新代码提交是 `1cd80f0`（本文件紧随其后提交并推送），工作区干净。所有路径都按仓库根目录写，不依赖某一台设备上的位置。
- 远端 `origin` 是 `git@github.com:jerrychan7/pixel-dungeon-anthology.git`。不要自行推送，用户明确同意后才推。
- 先读仓库根目录的 `AGENTS.md`（会自动加载）和这些文档：
  - `docs/roadmap.md`
  - `docs/operations/porting-a-unit.md`（移植一个单元的完整步骤）
  - `docs/porting/README.md`（移植清单与覆盖率命令、声明怎么写）
  - `docs/conventions/references.md`（调研文档怎样才算指到一个成员、引用怎么写）
  - `docs/conventions/workflow.md`、`docs/conventions/testing.md`
  - `docs/architecture/tech-stack.md`、`docs/architecture/boundaries.md`
  - `docs/research/shared-tools.md`（已移植的共享小工具的调研）

## 当前进度

- 目标：用 TypeScript 从零重写像素地牢，第一款做原版 1.9.1，先做网页版。
- 路线图第 1–7 步都已完成，现在处于第 8 步「批量移植」的最开头。
- 已移植并验证的是 `src/shared/` 下的 7 个共享小工具：`Point`、`PointF`、`Rect`、`Graph`、`Signal`、`Callback`、`BArray`。它们的调研文档是 `docs/research/shared-tools.md`。
- 移植清单共 7,378 条，已验证 98 条（1.33%），已验证类 9 个。覆盖率：
  - `original/PD-classes`：文件 6/66，成员 90/962
  - `original/pixel-dungeon`：文件 1/505，成员 8/6416
  - 六个变体仓库都是 0
- 最近一次全套检查都通过：`pnpm run typecheck`、`pnpm test`（50 个测试文件、899 条测试）、`pnpm run lint`（oxlint 0 警告 0 错误，`refs` 核对 281 条引用 0 错误）、`pnpm run fmt:check`；`pnpm run porting status` 0 错误。
- 上几轮做完的三项改动（按可审核单元提交）：
  - `c4bb0bb`：`check-refs` 补上 `docs/` 文档一级标题检查与 `docs/README.md` 索引表检查
  - `117a48f`：`porting generate` 发现问题时不写清单（保留上一次的），退出码 1
  - `1cd80f0`：成员模型去掉 Lombok 合成方法，属性行段从注解行算起；`references.md`、`porting/README.md` 同步更新

## 已知欠账

- **初始化块还不算成员**：原版有 195 个实例初始化块，怪物、物品的数据都在里面。已经和用户说定：不单独开一轮，到第一个带实例初始化块的单元时，用一次小改动补上（改 `scripts/lib/refs/java-members.ts`、`java-source.ts` 一带）。
- `docs/roadmap.md` 第 2 步还留着「AGENTS.md 精简成几条必须一直在上下文里的规则，其余指向文档」，没做，优先级低。
- 旧会话里还有两件没有用户答复的事，需要时先问用户：是否克隆 gnojus 的 1.9.2a 重建版当参考；原版 1.9.2a 要不要做（路线图已定先做 1.9.1，补丁以后再说）。

## 接下来推荐做：第二批共享小工具

9 个类，约 796 行：

| 仓库 | 路径 | 行数 |
|---|---|---:|
| `PD-classes` | `com/watabou/utils/Random.java` | 150 |
| `PD-classes` | `com/watabou/utils/Bundle.java` | 347 |
| `PD-classes` | `com/watabou/utils/ColorMath.java` | 61 |
| `PD-classes` | `com/watabou/utils/SparseArray.java` | 42 |
| `PD-classes` | `com/watabou/utils/GameMath.java` | 42 |
| `PD-classes` | `com/watabou/utils/SystemTime.java` | 28 |
| `PD-classes` | `com/watabou/utils/Bundlable.java` | 25 |
| `pixel-dungeon` | `src/com/watabou/pixeldungeon/utils/GLog.java` | 60 |
| `pixel-dungeon` | `src/com/watabou/pixeldungeon/utils/Utils.java` | 41 |

为什么先做它们：这些是几乎所有类都会用到的底层工具（之前查过引用次数：`Random` 被 177 个文件用到，`Bundle` 68，`GLog` 93，`Utils` 60 等），先做完后面的单元就少一层依赖；规模也适合当作批量移植的第一批。

已经看到的依赖和平台差异，写调研文档时要定好网页版的对应做法：

- `GameMath` 用到 `com.watabou.noosa.Game`
- `GLog` 用到 `com.watabou.utils.Signal` 和 `android.util.Log`
- `Bundle` 用到 `org.json`（`JSONObject`、`JSONArray`、`JSONTokener` 等）
- 其余主要只用 `java.util`

### 做法

按 `docs/operations/porting-a-unit.md` 走：

1. **先写调研文档**（例如 `docs/research/shared-tools-2.md`）。覆盖是硬门槛：每个类的每个成员都要被调研文档指到。用 `pnpm run refs -- coverage original/PD-classes` 和 `pnpm run refs -- coverage original/pixel-dungeon` 检查这些文件还有哪些成员没被指到。查上游 Java 用 codegraph（见下面「环境」）。
2. **按依赖拆成几个单元**，每个单元能单独审阅和提交。例如：`Random`/`ColorMath`/`SparseArray`/`SystemTime` 一批，`Bundle`/`Bundlable` 一批，`GameMath`/`GLog`/`Utils` 一批。实际以调研出来的依赖为准。
3. **派子代理写实现和测试**；我（lead）审 diff、核对测试；按可审核单元提交。源文件头写「对应 `pd.ignore/...` 的 ...，含 ...」声明，测试文件头写「覆盖：」声明（`docs/porting/README.md` 有格式），`porting status` 才把条目算成已移植/已验证。
4. **拆分只做不改变行为的改动**；发现原版行为有问题想改，另开提交，并在提交信息里写清改了什么、为什么改。
5. 每个单元跑：`pnpm run typecheck`、`pnpm test`、`pnpm run lint`、`pnpm run fmt:check`、`pnpm run porting status`、`pnpm run refs -- coverage <仓库>`。
6. 遇到带实例初始化块的类时，先补上「初始化块算不算成员」这个小改动，再继续。

## 环境与命令备忘

所有命令都在仓库根目录里跑。

- 上游源码在 `pd.ignore/` 下（不进版本库）：
  - `pd.ignore/original/pixel-dungeon`（原版游戏，钉住提交见 `upstream.lock.json`）
  - `pd.ignore/original/PD-classes`（原版引擎基础类）
  - `pd.ignore/remixed-dungeon`、`shattered-pixel-dungeon`、`SproutedPixelDungeon`、`YetAnotherPixelDungeon`、`espd`、`pixel-dungeon-gdx`
- **查上游 Java 用 codegraph**，不要用搜索加逐个读文件：
  - 原版两个仓库共用 `pd.ignore/original/.codegraph`，其余仓库各自目录下有 `.codegraph`。项目根目录没有 `.codegraph/` 不代表不能用（AGENTS.md 里有这条）。
  - 用 codegraph 工具时 `projectPath` 指到对应仓库目录；同名类多（`Hero`、`Level` 等），不同仓库行号不能混用。
- 提交前钩子跑 `pnpm run lint` 和 `pnpm run fmt:check`；推送前钩子跑 typecheck 和 test。提交信息用多行简体中文：首行 `type: 概述`（必要时 `type(scope): 概述`），空一行后写根因、改了什么、影响范围，不要只写一行标题。
- 提交只带本任务的文件，用 `git add -- <路径...>` 点名，不要顺手带其他改动。不推远端，除非用户明说。
- 子代理：用户最新要求是**用 deepseek 模型、不要 GLM-5.4**（上一轮用的是 `provider=company, model=deepseek-v4-flash, reasoning_effort=max`，要显式传）。不要再派 qwen4。失败或 429 时给同一个子代理发「继续」，不要立刻换路由或重开。子代理按阶段派活，不要一个子代理长跑到底。
- 用户偏好：一律简体中文；不要用提问式工具，直接文字回答；解答技术内容时缩写首次出现给完整英文与中文释义；不主动做宏观计划，等用户下指令。
- 项目文档规则：`docs/` 只写现在成立的事实和规则，改动历史和量出来的数字写进提交信息；不要造词；对话里提到文件路径时按当前工作目录相对写。
- 两个踩过的坑：
  - pnpm 12 有 `minimumReleaseAge`，装发布不满约一天的包时会自动写 `pnpm-workspace.yaml`（这个仓库有意不带它）；升依赖时不要升发布不满一天的版本，撞上了先停下问用户。
  - 给子代理建拷贝时不要把 `node_modules` 软链到主仓库，pnpm 会改写主仓库的软链。

## 在其他设备上继续

1. clone 仓库（地址见上面「起点」），切到 `main` 的最新提交。
2. 在仓库根目录跑 `pnpm install`（pnpm 12 的注意点见上面「环境与命令备忘」）。
3. 按仓库 `README.md` 的「目录」一节在 `pd.ignore/` 下准备七个上游仓库，钉住的提交在 `upstream.lock.json`；codegraph 索引不进版本库，按同一节重建（`pd.ignore/original` 共用一份索引，其余仓库各一份）。
4. `pd.ignore/`、`porting.ignore/` 不进版本库：按 README 和 `pnpm run porting generate`、`pnpm run porting status` 重建。
5. 跑一遍 `pnpm run typecheck`、`pnpm test`、`pnpm run lint`、`pnpm run fmt:check`、`pnpm run porting status`，确认和这里的进度一致后，从「建议的第一步」开始做。

## 建议的第一步

先跟用户确认从第二批共享小工具开始，然后：
1. 派子代理（或自己）为这 9 个类写调研文档，补到成员覆盖全绿；
2. 按依赖拆单元，先做最底层的 `Random`/`ColorMath`/`SparseArray`/`SystemTime`，逐单元实现、测试、审阅、提交。
