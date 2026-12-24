#!/bin/bash
# 从反汇编结果里打印某个类中匹配的方法，打印时去掉长包名。
# 用法: scripts/apk/print-method.sh 文件名(不带.txt) 方法名正则...
# 反汇编结果默认在仓库里的 plans.ignore/apk-disasm/，放在别处时用环境变量 PD_APK_DISASM 指定。
dir=${PD_APK_DISASM:-$(cd "$(dirname "$0")/../.." && pwd)/plans.ignore/apk-disasm}
f=$1; shift; for p in "$@"; do awk -v p="$p" '/^class /{c=$2} /^  method /{on=($0 ~ p); if(on)print "\n## " c} /^=====/{on=0} on' "$dir/$f.txt"; done | sed -E 's/com\.watabou\.(pixeldungeon\.)?//g; s/java\.(lang|util)\.//g; s/([a-z]+\.)+([A-Z])/\2/g; s/^      //'
