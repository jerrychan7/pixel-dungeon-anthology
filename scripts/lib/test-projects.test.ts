import { describe, expect, it, vi } from 'vitest';
import { testProjects } from './test-projects';

const names = (projects: Awaited<ReturnType<typeof testProjects>>) =>
  projects.map((project) => project.test?.name);
const available = () => Promise.resolve(null);

describe('测试分成哪几个项目', () => {
  it('打包和开发服务器读配置时不去看浏览器', async () => {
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

  it('没有浏览器时只跑 Node 里的测试，说明原因，只说一次', async () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
    vi.stubEnv('UI_TESTS_SKIP_SHOWN', undefined);
    const env = { VITEST: 'true' };
    const missing = () => Promise.resolve('没有浏览器');
    expect(names(await testProjects(env, missing))).toEqual(['node']);
    await testProjects(env, missing);
    expect(warn).toHaveBeenCalledExactlyOnceWith('没有浏览器');
    warn.mockRestore();
    vi.unstubAllEnvs();
  });

  it('有浏览器时加上界面测试的几个项目', async () => {
    const all = names(await testProjects({ VITEST: 'true' }, available));
    expect(all).toEqual(['node', 'app', 'ui', 'sweep']);
  });
});
