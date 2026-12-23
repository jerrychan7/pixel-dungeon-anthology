import { describe, expect, it, vi } from 'vitest';
import mutateConfig from './mutate/vitest.config.ts';
import { testProjects } from './test-projects';

const names = (projects: Awaited<ReturnType<typeof testProjects>>) =>
  projects.map((project) => project.test?.name);
const available = () => Promise.resolve(null);

describe('测试分成哪几个项目', () => {
  it('打包和开发服务器读配置时不去看两个引擎', async () => {
    const unavailable = vi.fn(available);
    expect(names(await testProjects({}, unavailable))).toEqual(['node']);
    expect(unavailable).not.toHaveBeenCalled();
  });

  it('pnpm run untested 只跑 Node 里的测试，项目里带着量覆盖的 setupFiles', async () => {
    const projects = await testProjects({ PD_COVERAGE_DIR: '/x' }, available);
    expect(names(projects)).toEqual(['node']);
    expect(projects[0]?.test?.setupFiles).toEqual([
      expect.stringMatching(/test-coverage[/\\]setup\.ts$/),
    ]);
  });

  it('pnpm run mutate 能跑界面测试，并且不用磁盘上缓存的转换结果', async () => {
    const projects = mutateConfig.test.projects;
    expect(names(projects)).toEqual(names(await testProjects()));
    expect(projects.filter((project) => project.test.fsModuleCache !== false)).toEqual([]);
  });
});
