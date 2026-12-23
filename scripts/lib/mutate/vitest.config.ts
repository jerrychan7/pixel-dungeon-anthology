// 只给 pnpm run mutate 用的 Vitest 配置：在项目配置上加一个插件，加载指定的源文件时用上一条改法。
// 改哪个文件、怎么改由环境变量 MUTATE_FILE 和 MUTATE_MUTATION 给出；没有时不改任何文件。
// host.ts 让同一个 Vitest 连着跑很多条改法，每条之前改一次环境变量，所以每次转换时现读。
// 改法用上以后写一个空文件 MUTATE_MARK；改完有语法错误时写 MUTATE_MARK 加 .syntax。外面靠它们知道改法有没有生效。
import { spawnSync } from 'node:child_process';
import { writeFileSync } from 'node:fs';
import { transformWithOxc, type Plugin } from 'vite';
import projectConfig from '../../../vite.config.ts';
import { testProjects } from '../test-projects.ts';
import { applyMutation, mutationProblem, parseMutations } from './mutations.ts';

/**
 * 改完的代码有没有语法错误。先转换成 JavaScript，再让 Node 只检查不执行：
 * 重复声明、不在循环里的 break、写坏的正则，光解析 TypeScript 查不出来。
 */
async function hasSyntaxError(code: string, path: string, checkFile: string): Promise<boolean> {
  try {
    // tsconfig.json 里写的是保留 JSX，Node 看不懂；这里只为了检查语法，转换成普通的函数调用就行。
    const { code: script } = await transformWithOxc(code, path, {
      tsconfig: false,
      jsx: { runtime: 'classic' },
    });
    writeFileSync(checkFile, script);
  } catch {
    return true;
  }
  return spawnSync(process.execPath, ['--check', checkFile], { stdio: 'ignore' }).status !== 0;
}

const plugin: Plugin = {
  name: 'mutate',
  enforce: 'pre',
  async transform(code, id) {
    const file = process.env['MUTATE_FILE'];
    const mark = process.env['MUTATE_MARK'];
    const text = process.env['MUTATE_MUTATION'];
    if (file === undefined || mark === undefined || text === undefined) return null;
    if (id.split('?')[0] !== file) return null;
    const mutation = parseMutations(text)[0];
    if (mutation === undefined) return null;
    // 拿到的要是没有转换过的源码；对不上说明排在了别的插件后面，这时不能当成改过了。
    const problem = mutationProblem(code, mutation);
    if (problem !== null) throw new Error(`改法用不上：${problem}。`);
    const mutated = applyMutation(code, mutation);
    if (await hasSyntaxError(mutated, file, `${mark}.mjs`)) {
      writeFileSync(`${mark}.syntax`, '');
      throw new Error('改完有语法错误。');
    }
    writeFileSync(mark, '');
    return mutated;
  },
};

export default {
  ...projectConfig,
  // 排在最前面。项目的插件里也有 enforce 是 pre 的，同一级按数组里的先后执行。
  plugins: [plugin, ...(projectConfig.plugins ?? [])],
  // Vitest 默认把转换过的源码缓存在磁盘上，缓存只看文件内容和配置，不知道环境变量变了；不关掉就会用到没改过的旧结果。
  // 有的项目自己打开了缓存，逐个项目关掉。
  test: {
    ...projectConfig.test,
    fsModuleCache: false,
    // host.ts 用 createVitest 启动，它不设 VITEST，这里自己传。
    projects: (await testProjects({ ...process.env, VITEST: 'true' })).map((project) => ({
      ...project,
      test: { ...project.test, fsModuleCache: false },
    })),
  },
};
