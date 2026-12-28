# 换电脑交接：v0.2.0 的 WebMCP 与简单发芽调研

这份文档给换电脑后的接手者看，不需要之前的对话记录。根目录的 [HANDOFF.md](HANDOFF.md) 是 2026-12-25 的旧交接，进度部分已经过时，其中「使用者定过的事」和「几个坑」仍然适用。

分支 `handoff/v0.2.0-20261228` 只用来把 Git 忽略目录里的草稿、审核记录和验证日志传到远端。它基于 `main` 的 `154dd615`，只多本文件、`.gitattributes` 的一行和 `handoff/` 目录。内容复制回各工作树以后，这个分支就可以删。

两线在 2026-12-27 07:13 按时限停工，之后没有新改动。没有合并，没有打标签或发布。

## 三个工作分支停在哪里

| 分支 | 最后提交 | 内容 |
|---|---|---|
| `main` | `154dd615` | 调研方案、项目技能和 WebMCP 调研文档 |
| `webmcp-game` | `dcf3ba4a` | WebMCP 实现，8 个提交 |
| `espd-pilot-v2` | `9a353f07` | 简单发芽（ESPD）调研文档，3 个提交 |

这三个分支在远端的分支名都没有更新：远端 `main` 还停在 `5988698f`，另外两个远端没有。推送要用户同意，所以这次没有推。`main` 的 19 个提交在本分支的历史里；两个工作分支的提交打在 `handoff/work-branches.bundle` 里，新电脑按下面的命令取回。

## handoff/ 里是什么

原工作树里这些目录被 `.gitignore` 的 `*.ignore` 规则挡在版本库外。这里是用 `git add -f` 加进来的副本，`.gitattributes` 让它们按原字节保存和检出，所以台账里的 SHA-256 可以直接用来核对。

| 本分支里的路径 | 放回哪个工作树 | 内容 |
|---|---|---|
| `handoff/pda-espd-v2/porting.ignore/` | ESPD 调研工作树的 `porting.ignore/` | 119 个单元的草稿、快照、审核记录、检查日志和登记脚本 |
| `handoff/pda-webmcp/` 下的 `webmcp.ignore/` 和各 `webmcp-*.ignore/` | WebMCP 工作树根下的同名目录 | 测试、构建和原生浏览器验证的日志、截图和清单，各执行者自己的记录 |
| `handoff/pda-espd/porting.ignore/` | 第一次试点的旧工作树，只作历史保留 | 地图和回合的旧草稿 |
| `handoff/pixel-dungeon-anthology/porting.ignore/v0.2.0/` | 主工作树的 `porting.ignore/v0.2.0/` | 停工时的统一交接记录 |
| `handoff/pixel-dungeon-anthology/winrest.ignore/` | 主工作树的 `winrest.ignore/` | 修 Windows 脚本测试时的记录 |
| `handoff/work-branches.bundle` | 不用放回 | `webmcp-game` 和 `espd-pilot-v2` 在 `5988698f` 之后的提交 |

先读这三份，它们各自顶部的结论优先于后面的过程记录：

- [ESPD 交接入口](handoff/pda-espd-v2/porting.ignore/espd/RESUME.md)
- [WebMCP 交接入口](handoff/pda-webmcp/webmcp.ignore/RESUME.md)
- [停工时的总览](handoff/pixel-dungeon-anthology/porting.ignore/v0.2.0/RESUME.md)

## 没有随分支传输的东西

- `pd.ignore/` 下的上游仓库和 CodeGraph 索引。按 [upstream.lock.json](upstream.lock.json) 重新检出，再按[开发指南的「目录」一节](DEV.md#目录)重建索引。
- `porting generate` 生成的成员清单和覆盖报告：`porting.ignore/` 根下和各变体目录里的 `ledger.json`、`coverage.json`、`ledger.md`、`coverage.md`。恢复后用下面的开工命令重新生成。
- `pda-espd-v2/porting.ignore/espd/pilot/single/` 各哈希目录里的 `pd.ignore`。它们原本是指向工作树上游检出的目录链接，由 `pilot/check-single.mjs` 创建，要用时重跑该脚本。
- WebMCP 的 `node-compile-cache/` 和各工作树的 `node_modules/`。
- 本地分支 `variant-research-tools`。旧的 `espd-pilot` 分支没有独有提交。

## 新电脑上怎样恢复

需要一个能运行 Git、Node、pnpm 和 PowerShell 的环境，以及能派出多个独立子代理、能指定模型和推理强度的编码助手。Node 版本按 [.nvmrc](.nvmrc)。

1. 取回分支，重建三个工作分支和工作树：

   ```sh
   git clone https://github.com/jerrychan7/pixel-dungeon-anthology.git
   cd pixel-dungeon-anthology
   git checkout -B main 154dd615
   git worktree add ../pda-handoff handoff/v0.2.0-20261228
   git fetch ../pda-handoff/handoff/work-branches.bundle 'refs/heads/*:refs/heads/*'
   git worktree add ../pda-webmcp webmcp-game
   git worktree add ../pda-espd-v2 espd-pilot-v2
   ```

2. 把副本复制回各工作树。在 `pixel-dungeon-anthology` 里执行：

   ```powershell
   robocopy ..\pda-handoff\handoff\pda-espd-v2\porting.ignore ..\pda-espd-v2\porting.ignore /E
   Get-ChildItem ..\pda-handoff\handoff\pda-webmcp -Directory | ForEach-Object { robocopy $_.FullName (Join-Path ..\pda-webmcp $_.Name) /E }
   robocopy ..\pda-handoff\handoff\pixel-dungeon-anthology\porting.ignore .\porting.ignore /E
   robocopy ..\pda-handoff\handoff\pixel-dungeon-anthology\winrest.ignore .\winrest.ignore /E
   ```

   用 `Get-FileHash` 抽查几个快照，与 `close-0713/units.tsv` 里的 SHA-256 对上，再执行 `git worktree remove ../pda-handoff`。

3. 在每个要继续的工作树里安装依赖。提交和推送的钩子靠这一步激活，不能跳过钩子：

   ```sh
   pnpm install --frozen-lockfile
   git config core.hooksPath
   ```

   最后一行应输出 `.husky/_`。

4. 按 [DEV.md](DEV.md#目录)重建 `pd.ignore/` 的上游检出和 CodeGraph 索引，然后在 ESPD 工作树的仓库根运行开工检查：

   ```sh
   pnpm run porting generate --variant espd
   pnpm run porting status --variant espd
   pnpm run refs -- --strict
   pnpm run refs -- coverage --variant espd
   ```

   此时正式覆盖应涉及 280 个文件、1083 个成员，严格引用检查 14592 条零错警。数字对不上先查上游提交和索引，不要沿用旧清单。

## 两线停在哪里

**WebMCP 已开发完成，没有合并到 `main`。** 权限分关闭、仅观察、允许操作三档；提供观察和 8 项操作；带本机临时局和客户端。终版 `dcf3ba4a` 的完整测试 9601 通过、0 失败，构建、离页检查和 Chrome 159 原生协议验证都通过。没有验证的：外部模型和第三方扩展、WebKit、真实走楼梯后的权限恢复；24 组语言屏幕探索只有 10 组跑完全链。Windows 上原有的入口提示占位问题还在，Intel 核显上有一处原有的同帧贴图差异。

**ESPD 调研做了一部分。** 全库 119 个单元，34 个审核通过：6 个已提交，28 个已签核但没有登记。85 个还没通过。每个单元的最后快照、审核状态和下一步在 `handoff/pda-espd-v2/porting.ignore/espd/close-0713/units.tsv`，已签核的版本在 `handoff/pda-espd-v2/porting.ignore/espd/handoff-0632/signed.tsv`。续做时先登记那 28 份，再按台账逐项处理，不要全量重派。

登记前先读 `porting.ignore/espd/register-group.ps1`。它里面写死了 2026-12-27 07:10 这个停派时间，过了这个时间会拒绝执行；要在用户给出新的时限以后改掉再跑。`register.ps1` 和 `handoff-0632/`、`full/` 下的一次性脚本里也写着当时的时刻条件，用之前先读一遍。已提交过的队列 `approved-01`、`approved-02`、`approved-yog` 不能重放，`approved-03` 已废止。登记过没有，以 `committed.log` 和 Git 为准。

## 继续做的时候

- 流程以 [ESPD 调研方案](docs/drafts/espd-research-workflow.md)为准：总负责人用 `medium`，写和改用 `low`，独立初审和每轮换人的差异复审用 `high`。
- 提交和推送前钩子跑的检查不能跳过。推送、打标签和发布都要用户另行授权。
- 无论做成没做成，都把进度和恢复位置写进各工作树的忽略目录。
