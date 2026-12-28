# ESPD v0.2.0 全量调研续做入口

## 当前交接入口（先看这里，早期日志不要照抄重放）

**停工终报：北京时间 2026-12-27 07:12。** 最终逐单元交接在 `close-0713/units.tsv`，分类总数在 `close-0713/summary.json`（实际取样07:12:20）。无需原主管会话：第一列找单元，查看最后快照路径/摘要、主管处置、下一步、原写者 STATUS 和本轮审结文件。`handoff-0632/signed.tsv` 是获主管签核的30个新增单元的准确轮次、摘要和恢复队列；只有2个已正式提交。07:10 监工的实时全树观察仅接替主管和 level-mine 仍运行；后者随后交回07:09:07已检查的三稿、07:10:15留终报并明确停工。其他所有执行者和审核者均已不在运行。本轮不再唤醒，主管完成本交接后停。

|新增115单元（不含四个已登记试点）|数量|如何认定|
|---|---:|---|
|签核且正式提交|2|boss-yog、sprite-set-6，仅这两份进入新增正式目录|
|签核但未登记|28|最终 SHA、原审子号及机制队列见 signed.tsv；没有正式覆盖/提交，不报为已登记|
|实派初审，未收完整终报|29|部分已保存中期问题，不等于无进度；不代表仍在线|
|实派差异审，未收当前轮完整终报|27|按原写者实派回报/收件及最新档案，只收原结果，不重复全文审|
|最新差异审实派或收件待确认|5|npc-trade、pet-others、wand、input、engine-visual；有快照/拟派编号，停工前无可靠回执，不把旧轮结语配给新稿|
|完整退修，尚无修后通过|2|settings、level-town，二稿终报有剩余必改|
|明确部分初审后暂停|2|assets、regular，见各自限制与未核范围|
|实派初审中断，无有效核验|3|sprite-set-1、window-story、mob-other；未另派，需后续授权|
|已确认首审未派|9|eggs、dew、consumables、scrolls、missile、plants、ui-actions、window-settings、sprite-set-4|
|未形成完整快照|8|3个仅状态/取证、5个已有工作稿；均已原地保留，不能当已审|

合计115。换言之：**完整终报未回56，最新派审/收件待确认5**，两类不重叠；后者不是未实际派首审的9个。正式目录合计6稿（试点4+新增2），主管签核合计34稿（试点4+新增30），未提交合格稿28。最后一个收到的是 level-mine r03，快照与相邻差异已包含于07:09:33完成的冻结盘点，此后仅按已有证据落盘签核及队列，没有启动测试或正式提交。逐轮词元/费用未提供，不作估算。

- 仅本检出，主管 `espd-relief`、tree-d786b6d5fe7665da / drafts,baseline,handoff / task-79。正式工作至北京时间 06:55:44 即已完成；07:05:24 与 web-build 确认**本轮不再开正式检查或提交**。已提交顺序：地图 `4c8d78c7` → 三试点 `76ee6be1` → Yog 与相应首领精灵 `9a353f07`。不要重放历史队列，尤其 `approved-03` 已撤销未提交。无合并、推送、发布或移植。
- 最后正式覆盖 280/1004 文件、1083/12850 成员，全库严格引用14592条，零错警。正式工作区没有写者半稿。仅4试点+2新增单元已正式登记，其它范围都不会被“顺带引用”提升为通过或已提交。
- 实际每版、人员、待查及再次启动的位置：`full/assignments.tsv` 定范围；`handoff-0632/contacted.tsv` 逐批取回；每单元 `full/<单元>/STATUS.md` 及 `round-*/`（原审、相邻差异、新审意见和自检）。`report/decisions-*.tsv` 是按时间保存的115单元意见清单；`report/queue-*.md` 区分可证在途和收件不明。主管真正签核的稿件列在 `handoff-0632/signed.tsv`，对应 SHA 和单项/相关机制队列，登记情况由 `committed.log` + Git 决定。`handoff-0705/units.tsv` 和随后 `handoff-0709/units.tsv` 的自检不等于审结。
- 07:10 停派及新测；07:16 前审者只回传；07:18 前所有写者、审者停。07:23 前主管结束，07:30绝对停止；到期不自动恢复，后续须有新预算与时限。主管只收既有证据，不以长检查挤占 WebMCP 时隙。详见下文「不依赖原主管会话的恢复顺序」。
- **停派/停测**：主管最后一次轻量比对07:09:33结束并收回，`handoff-0709/units.tsv` 对107份最新完整快照的既有检查逐条匹配，`diffs.tsv` 对64个已有修订单元的相邻完整差异均匹配。自此仅接收原审结语、整理待签状态，不启动更多检查或钩子。`report/decisions-0708b.tsv`、`summary-0708b.md`、`queue-0708b.md` 为盘点人最后一次完整语义台账：07:08:02取样、07:09:17完成补录；当时新增单元29签核、仅2登记。其「待确认39」是取样时**原目录尚无可证明实派或收件的文字**，不是39个活跃审者；包括主管已从原人取得明确未实派反馈的9单元。实际停止应与实时监工/后续回执分开记。

## 06:32 接管（北京时间，以本节和后续交接为准）

- tree-d786b6d5fe7665da / drafts,baseline,handoff / task-79 revision 4 已由 lead 转交 espd-relief；原主管连续报错，不再唤醒。只有接替主管可改正式目录、索引和 Git。07:10 停派和新测试，07:18 前执行者全停，07:23 前主管交接停工，07:30 绝对停止。未另获授权不得到期恢复。
- 已核分支、上游与旧基线；HEAD `4c8d78c7` 仅地图正式提交。提交日志和三条待登摘要核对无误。工作区仅饥饿稿（同队列摘要）及对应索引一行，无暂存。不要重放 approved-01；WebMCP 在 06:32 独占重型核验，待 web-build 明确通知才跑 approved-02；优先其最终全量。无新正式检查或提交时不得报三稿已登记。
- 接管前只读盘点永久保留在 `handoff-0632/units.tsv`（115行单元及人员、阶段、缺项）和 `handoff-0632/units.json`（各轮版本、检查、证据所在行、人员），工作区见 `handoff-0632/git-status.txt`。107 单元有快照和匹配的自检；5 份只有工作稿；3 份只有状态/取证。审者姓名线索涉及97单元，不能据此认定开审或审结。唯一最新轮有审结文件的是 scene-change，task-209 明确退修六项；其余114没有可验收原文。分母为新增115，不含四试点。
- 回合三稿独立审结 `pilot/turns/run2-r3/review-final.txt`；饥饿、宠物二稿审结在 `pilot/{hunger,pet-experience}/round-02/review.md`。三份源稿均与 `approved-02.txt` 完全匹配，地图已提交。06:33 首批仅联系 scene-change 原写者定点恢复、assets/scores/wells 原写者找回原审；禁止重复新派和重审。恢复先看最新单元 STATUS、快照及审结，不覆盖、绕过或猜测；独占正式目录的主管以本文件而非会话为准。
- 06:35 非重型证据复核 `handoff-0635/units.tsv`、`summary.json`。在包含四试点的119单元中，清单共1004个不同 Java、12850个成员；107新增单元的日志逐个核实上游提交、两文件摘要、目标顺序、show=coverage=已指到及排除/两类缺漏为零，引用无错警，均吻合。这里的计数不是正式覆盖。`node porting.ignore/espd/handoff-0632/record.mjs <未用过的四位时间>` 可从本树根再生成含所有新增单元的可读清单；原始指派、恢复位置和证据在表中逐一列出。`review`/`interim` 的文件名只是证据位置，不自动推断审结。
- 06:37 已按小批联系的原写者共11位：scene-change、scores、sprite-char、pet-dragons、boss-yog 已有完整初审退修，本人定点修后准派全新 high 仅审相邻差异（task-92/100/87/122/114 的本地 r02）。wells、sprite-set-6 在收原审，仅有中间意见时不能通过。assets 原审 task-249 只完成部分核查，缺参数检查，不得把后续仅差异复审当作已审全文。第三批 mechanics、terrain-view、gl-textures 仅恢复原人和原审。所有人的上下游硬时限已重申，没有重派全文审。
- 06:36 对 approved-02 原审核版本再核：饥饿、宠物、回合相邻变化各 +24/-10、+52/-7、+6/-2，和独立审证一致。饥饿报告的 79e177fd→7b7b425a 是 Git blob 标识，不是文件字节 SHA256；已逐份核实二者。`register-group.ps1` 已加 07:10 禁止发起新步骤、正式覆盖与最新提交不许倒退、拒绝队列外改动的守卫；06:37 仅解析脚本并以既有地图报告验证字段，未启动重型测试。
- 06:38 原审有序回收中：wells、sprite-set-6 也取得完整退修和二稿，准本地 task-107-r02、203-r02；mechanics、terrain-view、gl-textures 如原审核完也准在二稿齐备时按同规约复审。第四小批只联系 glyphs、blob-gas、npc-sheep、engine-text 的原写者。不要因为状态为 `in_progress` 就自动另派：不少人已完成核查但尚未交原文。
- 06:39 web-build 明确同意 06:40 起单线正式检查；已启动带起钟门控的 `approved-02 -Resume` 作业 `pwsh-e11a647ac4a34fee`。只有实际新提交、覆盖和钩子日志齐才算成功；完成第一时间通知 web-build，后续批次须再约。第五小批只联系 mob-rats、boss-goo、boss-king、mob-robots 原写者找回既有审结；累计19位。除已明确书面完整退修者，未授权重新派全文初审。scores 二审提出新必改，准本地 task-100-r03 在二审完结后仅审相邻差异。

### 不依赖原主管会话的恢复顺序

**06:41:33 最新正式基线：四试点全部登记，禁止重放 approved-01 或 approved-02。** `76ee6be12a925eb2a89df50ad87a9ddd4c82fbab` 是饥饿、宠物经验、回合及三行索引的正常钩子本地提交，队列退出0，`git status -sb` 干净，`git diff HEAD~1 HEAD --check` 无错。`gate-20261227-064001-approved-02/` 内三份单稿结果为16/16、39/39、41/41，引用200、304、396零错警；strict为14257条零错警，正式覆盖247/1004文件、863/12850成员，比地图基线多134个文件、402个成员。不能把顺带被引用的文件当作各自单元已过审。已把重型时隙交回 web-build。

06:41 第六小批联系 terrain、rooms、engine-store、pet-others 原写者，累计23位。原盘点助手 reporter/task-208 仅在 report/ 汇总审结文字与证据，不参与源码审核或正式登记。其余原单元不因此转派。每份单元状态仍以最终版与审结相符为准。

06:42–06:44：已有119个单元的1004条 targets 与上游钉住提交 `git ls-tree -r --name-only` 的1004个 Java 路径集合逐项完全一致。第七小批 mob、buff-combat、artifact-time、artifact-core，第八小批 hero、hero-types、scene-game、wand，合计31位原写者。`handoff-0632/check-diffs.mjs <单元号...>` 可对相邻快照重算 `git diff --no-index`，逐个核对已存完整 hunk，不动原稿；06:43 对10份二稿均吻合。pet-others 初审有明确未核跨模块行为，由原审只补余项；不能用仅差异复审顶替。WebMCP 06:43起占重型时隙，约06:56再协商；未得新回复不启动第二组。

06:45–06:47：第一份逐单元审结语义清单 `report/decisions-0645.tsv`、`report/summary-0645.md`，完整初审退修17、退修但核查受限1、中期/部分7、暂缺90，无新增正式通过。截至第十一小批共43位原写者，后三批分别 settings/level-town/scene-ends/window-info，npc-ghost/window-hero/fx-labels/fx-particles，ui-controls/level-boss/ui-status/engine-geometry。具体规约 `handoff-0632/RECOVER-WRITER.md`。assets 原审仅获准按自己的恢复清单有限补未核特殊参数，余项未完不能通过。`handoff-0646/` 保留15份相邻完整差异核对、115单元证据盘点。两份二稿原核工作稿而非正式同名单稿（glyphs、mob-robots）；写者已于06:46各补对应快照的 `round-02/snapshot-check.log`，双零。

06:47–06:49：第十二批 equipment/world/sprite-items，第十三批 character/boss-zot/progress/boss-tengu，第十四批 messages/input/help/weapon，共54位。当地共享任务号没有独立审核板位不代表未派：由原写者确认实际启动才续，未启动或失联不凭推测再派。pet-others 原审已将实质缺项补核并另存 `round-01/supplement.md`，此时才按完整退修处理并准二稿差异审。三名最早的二审均只收现有状态，绝不重复派审；06:49 正式分支与上游均干净，新增单元暂未登记。

06:50–06:54 最新实联名单见 `handoff-0632/contacted.tsv`（分批）；通用硬停止要求同步至 `full/START.md`。`handoff-0650/units.tsv` 的107个正式同名快照核验无缺口、24组完整相邻差异相符；`report/decisions-0650b.tsv`、`report/queue-0650b.md` 区分确证在途与拟派，不能据以宣称会话在线数。发现部分差异审06:38–06:42已有终报却未自动回传，原人仅索取既有文字，不重审。sprite-set-1 原审失去全部已核上下文，未替换、未通过。

**不要运行 `approved-03`：该混合队列已废止。** 06:53:51 刚启动即主动中止，核对 HEAD 未动、正式区干净。上级要求只合并相关机制；06:54 只启动 `approved-yog`（boss-yog 与对应首领精灵 sprite-set-6）正常门禁。其余已签核的 `approved-dragon-pets`、`approved-wells`、`approved-glyphs`、`approved-mechanics` 各自单独；`approved-textures-text` 是纹理与位图文字的两个直接相关机制。队列及版本在同名 `.txt`，各自见 `full/<单元>/round-02/review.md`、快照和检查。**未有对应提交前只算审核通过，不算正式登记。** 新的重型时隙截止06:56:20，06:56:50起 WebMCP 优先；晚些若无安全窗口，保存队列不强交。

**06:55:44 最新正式基线：`9a353f075fe3bcc7b91bf9f39096218c6fba6134`。** `approved-yog` 已提交，也不可重放。`gate-20261227-065409-approved-yog/` 双单稿分别197/136条引用、2文件92成员/3文件13成员，全覆盖；严格14592引用零错警，全量280/1004文件、1083/12850成员，正式范围增加33文件220成员。只改首领本体/相应精灵及两条索引，正常钩子成功、工作区干净、提交差异检查通过。至此4试点+2新增已提交；另7新增（含 `approved-scene-change`）已审未登记。以上三个主管运行的后台作业均已收回（两成功、一主动取消且未改正式区）；重型时隙已交回 WebMCP。

07:05:01：`handoff-0632/contacted.tsv` 115个原写者逐一处置；数十个小批、未集中唤醒。`handoff-0705/units.tsv`、`summary.json`：107份现存最新完整快照全部以正式文件名通过对应单稿检查；95单元有意见文件，58单元有二/三稿。主管已核版本及实质结论的清单在 `handoff-0632/signed.tsv`（当时新增21份，其中2已提交）；每行含 SHA、初审和差异审任务号、可恢复的独立机制队列名称，**最终是否提交请一律以 `committed.log` 和 Git 印证**。 `approved-03` 经脚本强制禁用，不得恢复。wand 的二稿差异审虽然通过，未改行与现行架构约定冲突，暂缓至 r03 终报，二稿不能登记。scene-game 失去的为全导入方额外汇总，原审已核成员调用与选格覆写、没有已知关键未核实参，但不声称逐一复核224导入文件。

八个无送审完整快照的单元仅回收已有状态，不新开研究：buff-life、mob-guards、fx-environment、artifact-rose、food、potions、quest、ui-display；详情见各自 STATUS。ui-display、quest 原工作稿预检通过，仍不算已送审；artifact-rose 有两处旧预检错误；其余从已有证据或工作稿续做。dew、consumables、scrolls、missile、plants、ui-actions、window-settings、sprite-set-4、eggs 有快照自检但确认未实际派首审。sprite-set-1、window-story、mob-other 为实派后原审中断且无可证的有效审结；保留，不补猜。其余逐单元审结及限制以最新 report/decisions-* 及单元 STATUS 为准。

1. 获得新预算/时限后先核本地钟、`git status -sb`、`git log -5 --oneline`、上游 `git -C pd.ignore/espd rev-parse HEAD` 及 `git -C pd.ignore/espd status -uno --porcelain`。核对 `committed.log` 末行与 HEAD，盘点时以 Git 和门禁日志为准；核对新时限后由主管显式更新时限守卫，不能在本轮自行延时。
2. `full/assignments.tsv` 为范围；从这里读最新 `handoff-*/units.tsv` 指向的每个 `full/<单元>/STATUS.md`。工作稿、上游证据、每轮完整稿、单稿检查、差异、初复审原文均由各自目录保存。补充的细节也可能在 `interim.*`、`initial-review.*`、`review-partial.*`、`review.txt` 等；**中期或未完成全文审核不算完整审结**。有初审/复审才从最后完成环节往后，不重查未改部分；没有快照则从只读证据或 `work.md` 接续。某原作者不能继续时，保留已有版本，先取得替换授权，不冒充原作者续改。
3. 只有最新完整稿、自检、审结版本一致且无必改才可入待登记队列。对改稿确认相邻旧稿、完整差异、原意见及全新 high 的仅差异审核。`node porting.ignore/espd/report/inventory.mjs --unit <单元> --json` 列各轮信息，`Get-FileHash` 查版本；脚本与文件名都不能代替审结原文。独占登记者查正式目录和索引，检查是否混入未登记稿；仅隔离保存，不清理未完成文件。无范围外改动后，按本文件队列运行一组，验证逐单稿及正式覆盖、不回退，再正常钩子本地提交。若中断，先对照最后 `gate-*/` 实际完成环节、工作区/暂存/commit，禁止重放已提交组。

2026-12-27 北京时间 04:51:23 恢复，用户新授权取代旧试点限制。07:10 停止新派，07:18 所有下属保存停工，07:23 总负责人结束回报，07:30 全部无条件停止；到期不自动续做。tree-d786b6d5fe7665da / run2,inventory,drafts,baseline,handoff / task-79 总负责人 espd-v2。仅 C:/Users/mao-sta/Documents/git/pda-espd-v2，分支 espd-pilot-v2，起点 c2e4500d98154b661439ace50e5f54b286b6ef27，上游 espd a370e2d785e630e8eeab4d96a7c5199d70431b6b，1004 Java/12850成员，无排除。

先读 AGENTS.md、docs/drafts/espd-research-workflow.md、docs/conventions/workflow.md。新授权允许逐单元登记和修复未通过项，原写者 low 每次修订后交全新 high 仅审相邻差异。仅总负责人写正式目录、索引和 Git；正常钩子中文多行本地提交，不移植、不合并推送发布。旧证据在 pilot/ledger.md，各单元二稿见 pilot/paused-unregistered/。地图、饥饿、宠物经验二稿通过，回合二稿退修。初始正式基线 pilot/strict-close.log、coverage-close.log；恢复核对 git status -sb、git -C pd.ignore/espd rev-parse HEAD、git -C pd.ignore/espd status -uno --porcelain、pnpm run refs -- --strict 和 pnpm run refs -- coverage --variant espd，未登记稿隔离后再查。禁止覆盖任一快照。

## 派单记录

- 04:51 espd-v2/turns 原写者 task-39，输入 pilot/turns/run2-r2/turns.md（E78A1F8AD0CC4410FBD221DB990E5219B119EF19A208B9C323497542AB51E2DE）及 review-final.txt，独占 pilot/turns/ 新轮次，修 CrabKing 和 HeroSprite 两项，不写正式目录；结果见该目录新轮次的阶段记录。未通过则从最后完整快照继续。未派或未留有效审结的一律未通过。
- 04:52 espd-v2/checks（baseline），输入本树基线 c2e4500d、上游 a370e2d，独占 tools/ 实现单稿隔离检查，输出和续做见 tools/STATUS.md。
- checks 对应 task-80。全量各写者的预登记见 full/assignments.tsv（主管 task-79 的单元号、拟派代理、版本、范围、文件数和成员数），各自登记共享任务并保存全部过程于 full/<单元号>/，须有执行证据才算实派。
- 04:55 全量分包119单元（前4个试点，full/turns/targets.txt 给原写者）其余115新单元。派单规约 full/START.md，检查入口 tools/check.mjs。实派第一批：world hero character hero-types mob item equipment scene-game scene-change sprite-char engine-store engine-geometry scores assets settings progress terrain-view blob-gas wells buff-life buff-combat buff-status buff-mind mechanics。原回合三稿已存，待隔离自检。
- 第二批实派：boss-yog boss-zot boss-king boss-goo boss-tengu mob-robots mob-guards mob-water mob-rats mob-humans mob-other npc-ghost npc-trade npc-craft npc-sheep pet-dragons pet-others（累计41个新单元）。
- 04:57 用户明确更正截止为北京时间2026-12-27 07:30，前述旧时限及节点全部作废；07:10停新派，07:18下属全停保存，07:23主管结束。主管登记命令 pwsh -File porting.ignore/espd/register.ps1 -Queue <已签核队列不含扩展名>；不可重放已提交项，先查 committed.log 及 git log、git status。队列每行单元号|相对本目录的快照文件夹|哈希|标题|索引说明，逐稿核单独覆盖、严格和全量、正常钩子。
- 05:02 全量115个新单元均已按 full/assignments.tsv 实派同名 low 单元负责人，第三批关卡14、第四批物品20、第五批武器效果界面19、第六批窗口引擎精灵21。原回合 turns-r3/task-109 差异通过，396引用41/41，证据 pilot/turns/run2-r3/，待登记。独立工具 task-80 完成；每单元可按 full/START.md 运行 node porting.ignore/espd/tools/check.mjs <快照> <清单>。
- 05:03 预派 espd-v2/reporter task-208，输入 c2e4500d / a370e2d 及 full/assignments.tsv，独占 report/，编写可重新运行的证据盘点助手，结果见 report/STATUS.md。主管获准按同一机制组逐批登记，独立核单稿后整组跑正式严格与覆盖，不跳钩子。
- 05:06 PI_AI_ERROR 单次原人续派：scene-game hero blob-gas world sprite-char scores hero-types mechanics wells mob。均保留现场，结论以各目录记录为准。
- 05:08–05:10 PI_AI_ERROR 原人续派：boss-king buff-combat npc-ghost engine-geometry boss-yog reporter；待续派 buff-status mob-rats boss-goo mob-robots。正式检查单线串行，并与 WebMCP 协调错峰。正式分组登记 pwsh -File porting.ignore/espd/register-group.ps1 -Queue <队列名> -Title <组标题>（仅已核验单元）；检查被打断时先看 git status/diff、日志、原哈希和索引后按原参数加 -Resume，不能重复已提交稿。
- 05:08 地图逐稿正式提交 4c8d78c7，严格13354引用零错警、正式覆盖113/1004文件、461/12850成员，钩子通过。05:10 在饥饿严格检查时主动中断串行首队与 WebMCP 错峰，非失败。饥饿已登记待重查；approved-01 不得重放。排定试点剩余稿：pwsh -NoProfile -File porting.ignore/espd/register-group.ps1 -Queue approved-02 -Title '说明回合调度、饥饿和宠物经验的先后关系' -Resume。每组若通过，记入 committed.log。
- 05:11 buff-status mob-rats boss-goo mob-robots 原人已续派；待继续 terrain-view progress pet-dragons settings item npc-trade room-special mob-humans。
- 05:12 已续派 terrain-view progress pet-dragons settings item npc-trade room-special mob-humans mob-water pet-others assets npc-sheep buff-mind；全115个新增单元均有单元状态记录与任务号。盘点命令：node porting.ignore/espd/report/inventory.mjs --summary，或 --stage snapshot，--unit <单元号> --json。未见审核证据不得推断通过。
- 05:13 PI_AI_ERROR 原人续派 boss-zot character mob-other boss-tengu artifact-core。盘点助手 task-208 通过语法和筛选验证。
- 05:14 原人续派 gl-wrap builders equipment engine-draw bombs level-mine armor npc-craft room-standard help upgrade。主管核对审结与完整证据后可用 node porting.ignore/espd/approve.cjs <队列名> 单元号:轮次:摘要前缀:中文机制名[:索引说明] 生成队列，再运行 register-group.ps1。不得仅凭检查通过推断审核通过。
- 05:17:29 messages fx-spells 已原人续派。共享任务板已满时，允许复用本单元原共享任务号 + 本地唯一审核编号（如 task-202-r01），不要删除旧任务；审者只读禁改写者任务。派前登记代理、编号、范围、输入哈希，派后保存结论及证据，照常独立审修。
- 05:20 window-story sprite-set-1 missile 已续派；共享板满额后统一按 START.md 本地子号执行。
- 05:21 原人续派 window-settings ui-actions dew ui-display food sprite-set-4 fx-environment mob-guards quest。
- 05:24 原人续派 consumables plants；所有审者按原任务+独立本地轮次编号留档。
