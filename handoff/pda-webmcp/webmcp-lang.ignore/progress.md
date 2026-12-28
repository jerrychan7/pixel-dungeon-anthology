# WebMCP 控件译文

tree-c39cee5b06dbc9e2 / build,preserve，task-14，webmcp-game，基线 551a75b6。

- 已核对工作树和开发约定，参照 `src/ui/hud/i18n`。只新增 `src/ui/webmcp/i18n/` 和 `webmcp-lang.ignore/`，不提交。
- 已写入英文 `WebMcp` 的 11 个键、英文来源及 `translator('ui/webmcp', en)` 入口。下一步补 25 种译文、来源并验证。
- 原定英文 risk 中的 `damage` 要求简中出现“伤害”，和指定简中“受伤”冲突。经 web-build 确认，简中保留原样，英文改为 `Wait once? You could get hurt or die.`。
- 已写入 25 种非英语译文及对应来源，各语言均保留专名，沿用语言窗口的取消按钮，补入等待需在游戏页确认的说明。执行 `pnpm run fmt -- src/ui/webmcp/i18n`（53 个文件），`pnpm run i18n` 输出保留在本目录 `i18n.log`。
- `node webmcp-lang.ignore/check.mjs` 通过：26 语种各 11 键，286 条文字和 286 项来源完整。各语言仅 `WebMcp.title` 和英文相同。术语、参数、双向排版的符号、中文标点及繁体用字无问题，66 个非英语字体子集没有缺字。自译部分未经母语者审校。
- 调用处仍在开发时 `pnpm run i18n` 退出 1：共 11 项，均为 11 个 `WebMcp` 键未被引用，详见 `i18n.log` 第 2–12、19524 行；其他问题 0，未迁英文 0。待 web-build 接线后复查。最长的 `once` 是乌克兰语、白俄罗斯语（22 字符），最长的 `notice` 是马来语（308 字符），未做界面测试。
- 本阶段交付完成。53 个新增文件均未暂存，临时脚本、进度和日志位于 `webmcp-lang.ignore/`。未提交。
