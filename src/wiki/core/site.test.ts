import { describe, expect, it } from 'vitest';
import { generateSite } from './site';

const siteUrl = 'https://example.test/sub/';

describe('generateSite', () => {
  const site = generateSite({ languages: [{ code: 'en' }, { code: 'ja' }], siteUrl });
  const page = (path: string) => site.pages.find((one) => one.path === path);

  it('生成全部分类页和目录页，机制说明只有自己有的语言，没有示例页', () => {
    const paths = site.pages.map((one) => one.path);
    expect(paths).toContain('wiki/index.html');
    expect(paths).toContain('wiki/ja/index.html');
    expect(paths).toContain('wiki/original/ja/monsters/index.html');
    expect(paths).toContain('wiki/original/mechanics/hunger/index.html');
    expect(paths).not.toContain('wiki/original/ja/mechanics/hunger/index.html');
    expect(paths.filter((path) => path.includes('example'))).toEqual([]);
    expect(site.problems).toEqual([]);
  });

  it('正式网址用在 canonical 和 hreflang 上，标题单独列出，产物名以 wiki- 开头', () => {
    const html = page('wiki/original/ja/potions/index.html')?.html ?? '';
    expect(html).toContain(`<link rel="canonical" href="${siteUrl}wiki/original/ja/potions/"`);
    expect(html).toContain(`hreflang="x-default" href="${siteUrl}wiki/original/potions/"`);
    expect(page('wiki/original/potions/index.html')?.headings).toEqual(['Potions']);
    expect([...site.files.keys()].filter((file) => !file.startsWith('assets/wiki-'))).toEqual([]);
  });

  it('示例分类能单独生成，跨分类链接和图片都在', () => {
    const one = generateSite({ languages: [{ code: 'en' }], siteUrl, categories: ['example'] });
    expect(one.problems).toEqual([]);
    const html = one.pages.find((p) => p.path.includes('example'))?.html ?? '';
    expect(html).toContain('href="../weapons/#dagger"');
    expect([...one.sheets].toSorted((a, b) => a.localeCompare(b, 'en'))).toEqual([
      'items.png',
      'statue.png',
    ]);
  });

  it('不认识的分类名抛错', () => {
    expect(() => generateSite({ languages: [], siteUrl, categories: ['nope'] })).toThrow('nope');
  });
});
