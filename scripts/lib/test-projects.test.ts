import { describe, expect, it, vi } from 'vitest';
import { testProjects } from './test-projects';

const names = (projects: Awaited<ReturnType<typeof testProjects>>) =>
  projects.map((project) => project.test?.name);
const available = () => Promise.resolve(null);

describe('测试分成哪几个项目', () => {
  it('打包和开发服务器读配置时不去看引擎和浏览器', async () => {
    const unavailable = vi.fn(available);
    expect(names(await testProjects({}, unavailable, unavailable))).toEqual(['node']);
    expect(unavailable).not.toHaveBeenCalled();
  });

  it('pnpm run untested 只跑 Node 里的测试，项目里带着量覆盖的 setupFiles', async () => {
    const projects = await testProjects({ PD_COVERAGE_DIR: '/x' }, available);
    expect(names(projects)).toEqual(['node']);
    expect(projects[0]?.test?.setupFiles).toEqual([
      expect.stringMatching(/test-coverage[/\\]setup\.ts$/),
    ]);
  });

  it('没有浏览器时只少掉浏览器里的那几个项目，并说明原因', async () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
    vi.stubEnv('UI_TESTS_SKIP_SHOWN', '');
    const env = { VITEST: 'true' };
    const simulated = names(
      await testProjects(env, available, () => Promise.resolve('没有浏览器')),
    );
    expect(simulated).toContain('ui');
    expect(simulated).not.toContain('browser');
    expect(warn).toHaveBeenCalledExactlyOnceWith('没有浏览器');

    const all = names(await testProjects(env, available, available));
    expect(all).toEqual([...simulated, 'app', 'browser', 'browser sweep']);
    warn.mockRestore();
    vi.unstubAllEnvs();
  });
});
