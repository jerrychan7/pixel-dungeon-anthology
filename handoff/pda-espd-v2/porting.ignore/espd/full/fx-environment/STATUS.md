tree-d786b6d5fe7665da / run2,inventory,drafts,baseline,handoff / task-79 / task-184。写者 espd-v2/fx-environment，2026-12-27 北京05:01:39开始。基线 c2e4500d，ESPD a370e2d785e630e8eeab4d96a7c5199d70431b6b。范围 targets.txt 11 文件。未送审。恢复：在仓库根执行 `cd pd.ignore/espd; ../../node_modules/.bin/codegraph.cmd node Speck`。07:10停派，07:18停工。

05:02–05:16 取证：本目录各类名.log 为 CodeGraph node 输出，调用方 JSON 按类和方法命名，calls.log 是 callers.ps1 汇总的实参线索，*.ctx 为部分上下文。长文件可能被工具截短；Hero 复活另查 1672–1689，恢复时用 `../../node_modules/.bin/codegraph.cmd node -f app/src/main/java/com/github/epd/sprout/actors/hero/Hero.java --offset 1672 --limit 18`。05:16 起草，07:04:21 按 espd-relief 通知停止，仅保存现有 work.md；未自检、未建快照、未派审、未通过。无正式稿，不得登记。

仅重新获授权后恢复：从 pda-espd-v2 根目录操作，先核基线与 START.md。work.md 已涵盖 11 类，但链接仍是缩写，先将 `](G/` 全部替换为 `](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/`，将 `](E/` 全部替换为 `](/pd.ignore/espd/app/src/main/java/com/watabou/`，核对混用行段和符号的链接以及实参来源。再运行：

```powershell
$d='porting.ignore/espd/full/fx-environment'
New-Item -ItemType Directory "$d/round-01" -ErrorAction Stop
Copy-Item "$d/work.md" "$d/round-01/fx-environment.md" -Confirm
Get-FileHash "$d/round-01/fx-environment.md" -Algorithm SHA256
node porting.ignore/espd/tools/check.mjs "$d/round-01/fx-environment.md" "$d/targets.txt"
```

保留每次自检、哈希与修订，确认目标唯一、成员与清单相符、未引用和未覆盖为零后再遵循最新授权独审。
