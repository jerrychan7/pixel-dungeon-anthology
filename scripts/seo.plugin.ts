// vite 插件：打包写完全部文件以后读产物，查给搜索引擎看的东西和页面结构，有问题就让打包失败，把全部
// 问题一次列出来。新写的。规则见 docs/architecture/wiki-seo.md。

import { resolve } from 'node:path';
import type { Plugin } from 'vite';
import { seoProblems } from './seo/check.ts';
import type { Problem } from './seo/page.ts';
import { expectedPages, filesIn } from './seo/manifest.ts';
import { validateHtml } from './seo/validate.ts';
import { loadSite } from './wiki/load.ts';

/** 问题很多时每条规则只列这么多处，免得淹没别的规则。 */
const SHOWN = 20;

export function report(problems: readonly Problem[]): string {
  const groups = Map.groupBy(problems, (one) => one.rule);
  return [...groups]
    .map(([rule, all]) =>
      [
        `${rule}（${all.length} 处）`,
        ...all.slice(0, SHOWN).map((one) => `  ${one.page}：${one.detail}`),
      ].join('\n'),
    )
    .join('\n');
}

export function seo(): Plugin {
  let root = '';
  let out = '';
  let written = false;
  return {
    name: 'seo',
    apply: 'build',
    configResolved(config) {
      ({ root } = config);
      out = resolve(root, config.build.outDir);
    },
    writeBundle() {
      written = true;
    },
    // closeBundle 在全部插件的 writeBundle 之后，读到的就是要发布的文件。打包中途出错时也会调用它，
    // 那时没有写出产物，不查。
    async closeBundle() {
      if (!written) return;
      const expected = expectedPages(await loadSite(root));
      const problems = await seoProblems(filesIn(out), expected, { validate: validateHtml });
      if (problems.length > 0) {
        throw new Error(`打包产物有问题：\n${report(problems)}`);
      }
    },
  };
}
