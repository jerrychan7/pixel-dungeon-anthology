// 本项目的版本号，显示在首页和标题页上，也记进存档。只有一个来源：发布用的标签，package.json 里不写。新写的。

import { execFileSync } from 'node:child_process';

const TAG = /^v(\d+\.\d+\.\d+)$/;

/**
 * ref 是打包这一版用的标签，发布时由环境变量 VITE_SOURCE_REF 给出，v0.1.0 的版本号是 0.1.0。没有标签时
 * （开发服务器、本地预览、平时的 CI）是 dev- 加提交号，不在 git 仓库里时只有 dev。
 */
export function projectVersion(root: string, ref = process.env['VITE_SOURCE_REF']): string {
  if (ref !== undefined && ref !== '') {
    const version = TAG.exec(ref)?.[1];
    if (version === undefined) {
      throw new Error(`标签 ${ref} 要写成 v数字.数字.数字，例如 v0.1.0。`);
    }
    return version;
  }
  try {
    const commit = execFileSync('git', ['rev-parse', '--short=8', 'HEAD'], {
      cwd: root,
      encoding: 'utf8',
      stdio: ['ignore', 'pipe', 'ignore'],
    });
    return `dev-${commit.trim()}`;
  } catch {
    return 'dev';
  }
}
