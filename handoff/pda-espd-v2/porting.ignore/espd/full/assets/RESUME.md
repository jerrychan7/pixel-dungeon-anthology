# assets 待续（非验收）

2026-12-27 北京 06:36:20–06:36:55，tree-d786b6d5fe7665da / drafts / task-79 → task-104 原写者 espd-v2/assets。基线 c2e4500d，ESPD a370e2d785e630e8eeab4d96a7c5199d70431b6b。task-249 原审仅提交部分结论（round-01/review.md），未完成初审。work-fixes.md 从 round-01/assets.md 复制，仅修 L26、63 的缺图与加载方式、L52 涟漪与金币判断，SHA256 C8D16CCCF3E9E92C929B5752D1A5996A1EF6FA86211ADC784BC3C228DD7A089A。未自检、未送审、未登记。以下步骤须等授权，不是自动续做。

## 原审如何补完特殊参数核查

只看原快照，先读 round-01/review.md，沿用已完成检查，不再扫全部 Java。现有 uses.txt、more.txt 为写者从 CodeGraph 按 Assets 引用提取的行，可作导航，不能代替独立查源码。原审若仍能取回原查询就沿用；仅在获准后补失效查询。在 pda-espd-v2/pd.ignore/espd 的 PowerShell 中逐项运行：

```powershell
Get-Date -Format o
$cg='../../node_modules/.bin/codegraph.cmd'
$p='app/src/main/java/com/github/epd/sprout'
function part($f,$n,$k) { & $cg node -f "$p/$f.java" --offset $n --limit $k }
& $cg node -f app/src/main/java/com/watabou/noosa/audio/Sample.java --offset 97 --limit 16
& $cg callers play -f Sample.java --limit 1000 -j
```

把原审未留存的 208 条/163 文件按定义、调用行和参数复核，确认 truncated 为 false；不把同名动画 play、注释算进去。默认参数每组抽样，特殊参数按下面位置逐个核，必要时前后扩行。注意组合条件、异步回调和多行三元式。

```powershell
part actors/Char 124 83
part actors/hero/Hero 1771 19
part items/Gold 51 12
part items/Item 514 14
part sprites/ItemSprite 101 74
part sprites/BlacksmithSprite 54 10
part scenes/StartScene 362 11
part scenes/TitleScene 251 9
part windows/WndBag 418 15
part windows/WndRanking 316 60
part windows/WndTabbed 161 12
part items/wands/RandomWand 286 19
part actors/mobs/Mimic 140 13
part actors/mobs/BrokenRobot 182 14
part actors/mobs/Mob 722 52
part actors/mobs/Tower 127 17
part sprites/ZotSprite 88 12
part items/bombs/Bomb 203 13
part items/bombs/ClusterBomb 98 12
part items/bombs/DizzyBomb 100 13
part items/bombs/DumplingBomb 106 14
part items/bombs/FishingBomb 93 13
part items/bombs/HolyHandGrenade 109 13
part items/bombs/SmartBomb 97 13
```

## 字体、缺图和下一轮

```powershell
part ui/StatusPane 91 14
part scenes/PixelScene 42 171
& $cg callers pixelFont --limit 500
& $cg node -f app/src/main/java/com/watabou/noosa/BitmapText.java --offset 36 --limit 8
& $cg node -f app/src/main/java/com/watabou/noosa/BitmapText.java --offset 150 --limit 16
part Assets 109 4
part sprites/SkeletonHand1Sprite 10 10
part sprites/SkeletonHand2Sprite 9 10
```

对照直接用 font1x 和 chooseFont 最低档，字段反查不足时按 PixelScene 类引用查赋值上下文，不把空值描述成可用第六档。用 glob 在 `pda-espd-v2/pd.ignore/espd/app/src/main/assets` 查 `skeletonhand*.png`，核缺图；show.txt 为 187 常量和 1 类，非 188 个文件名。原审补齐全文后由原写者合并余下必改，再按 START.md 从工作稿另存新快照，隔离检查、相邻快照 diff、换人定点复审。若初审仍不全，不得直接复审或登记。
