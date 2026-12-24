#!/bin/bash
# 反汇编版本库里的 1.9.2a 安装包，再和 1.9.1 的源码做机械比较。
# 用法: scripts/apk/disassemble.sh [输出目录]
# 输出目录默认是仓库里的 plans.ignore/apk-disasm/，它不进版本库。比较结果是其中的 _compare.txt。
# 比较要用 pd.ignore/original/ 下的 pixel-dungeon 和 PD-classes 两个仓库。
# 安装包当作不可信的数据：只从里面取出 classes.dex，放进新建的临时目录，只读它的字节，不运行。
set -euo pipefail

root=$(cd "$(dirname "$0")/../.." && pwd)
out=${1:-$root/plans.ignore/apk-disasm}
sources=("$root/pd.ignore/original/pixel-dungeon/src" "$root/pd.ignore/original/PD-classes")

for source in "${sources[@]}"; do
  [ -d "$source" ] || { echo "缺少 $source，按 README「目录」一节准备。" >&2; exit 1; }
done

work=$(mktemp -d)
trap 'rm -rf "$work"' EXIT
unzip -p "$root/upstream/Pixel_Dungeon-1.9.2a.apk" classes.dex > "$work/classes.dex"

python3 -I "$root/scripts/apk/dexdis.py" "$work/classes.dex" "$out"
python3 -I "$root/scripts/apk/compare.py" "$out/_index.json" "${sources[@]}" > "$out/_compare.txt"
echo "反汇编和比较结果在 $out"
