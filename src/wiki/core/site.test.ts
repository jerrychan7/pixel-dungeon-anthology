import { describe, expect, it } from 'vitest';
import { headingTexts } from './body';
import { MECHANICS_LANGUAGES } from './pages';
import { generateSite, type SiteOptions, styleProblems } from './site';
import { storedCollect, TEST_ATLAS } from './testing';

const siteUrl = 'https://example.test/sub/';

describe('generateSite', () => {
  // 不现取数：取数快慢和这里查的东西无关。
  const generate = (options: Omit<SiteOptions, 'siteUrl' | 'collect' | 'atlas'>) =>
    generateSite({
      // 指定收录哪些语言，日语译完以后下面查的还是不收录的情形。
      translated: ['en', 'zh-Hans'],
      ...options,
      siteUrl,
      atlas: TEST_ATLAS,
      collect: storedCollect,
    });
  const site = generate({ languages: [{ code: 'en' }, { code: 'ja' }] });
  const page = (path: string) => site.pages.find((one) => one.path === path);

  it('生成全部分类页和目录页，机制说明只有自己有的语言，没有示例页', () => {
    const paths = site.pages.map((one) => one.path);
    expect(paths).toContain('wiki/index.html');
    expect(paths).toContain('wiki/ja/index.html');
    expect(paths).toContain('wiki/original/ja/monsters/index.html');
    expect(paths).toContain('wiki/original/mechanics/hunger/index.html');
    // 机制说明和打法只在有这种语言的正文时生成。
    expect(paths.includes('wiki/original/ja/mechanics/hunger/index.html')).toBe(
      MECHANICS_LANGUAGES.includes('ja'),
    );
    expect(paths.filter((path) => path.includes('example'))).toEqual([]);
    expect(site.problems).toEqual([]);
  });

  it('正式网址用在 canonical 和 hreflang 上，标题单独列出，产物名以 wiki- 开头', () => {
    const html = page('wiki/original/potions/index.html')?.html ?? '';
    expect(html).toContain(`<link rel="canonical" href="${siteUrl}wiki/original/potions/"`);
    expect(html).toContain(`hreflang="x-default" href="${siteUrl}wiki/original/potions/"`);
    expect([...site.files.keys()].filter((file) => !file.startsWith('assets/wiki-'))).toEqual([]);
  });

  it('文字没译全的语言不收录：写 noindex，不写语言列表和面包屑，收录的页面也不列它', () => {
    const japanese = page('wiki/original/ja/potions/index.html');
    expect(japanese?.indexed).toBe(false);
    expect(japanese?.html).toContain('<meta name="robots" content="noindex"');
    expect(japanese?.html).not.toContain('rel="alternate"');
    expect(japanese?.html).not.toContain('application/ld+json');
    expect(page('wiki/original/potions/index.html')?.html).not.toContain(
      'rel="alternate" hreflang="ja"',
    );
    // 只有一个 wiki 时目录页不收录。
    expect(page('wiki/index.html')?.indexed).toBe(false);
  });

  it('示例分类能单独生成，跨分类链接和图片都在', () => {
    const one = generate({ languages: [{ code: 'en' }], categories: ['example'] });
    expect(one.problems).toEqual([]);
    const html = one.pages.find((p) => p.path.includes('example'))?.html ?? '';
    expect(html).toContain('href="../weapons/#dagger"');
    expect(html).toContain('src="../../../assets/wiki-client.js"');
    expect(one.pages.find((p) => p.path.includes('example'))?.headings).toContain(
      'Wand of Lightning',
    );
    const sprites = [...html.matchAll(/class="sprite (\w+)-/g)].map((match) => match[1]);
    // 页面列表和正文里是物品和怪物的图，战士站在页首画面里。
    expect(new Set(sprites)).toEqual(new Set(['item', 'mob', 'hero']));
  });

  it('不认识的分类名抛错', () => {
    expect(() => generate({ languages: [], categories: ['nope'] })).toThrow('nope');
  });
});

describe('headingTexts', () => {
  it('直接写的标题也取到，实体和不断行空格换回字', () => {
    const html =
      '<h1>a</h1><section><h2 id="x">1&nbsp;层 &amp; <bdi>2</bdi></h2><h3>★龘</h3></section>';
    expect(headingTexts(html)).toEqual(['a', '1 层 & 2', '★龘']);
  });
});

describe('styleProblems', () => {
  it('图块用的大图放行', () => {
    expect(styleProblems('a{background-image:url(../a/atlas.webp)}', 'a/atlas.webp')).toEqual([]);
  });

  it('标题字体放行，编号写错和没登记的图片要报', () => {
    const css = (url: string) => `a { src: url('${url}'); }`;
    for (const id of ['en', 'zh-Hans', 'pt-BR', 'he', 'ar']) {
      expect(styleProblems(css(`../fonts/wiki-title-${id}.woff2`), 'a/atlas.webp')).toEqual([]);
    }
    for (const url of ['../fonts/wiki-title-zh.woff2', '../fonts/zh-Hans-12.woff2', 'wiki-x.png']) {
      expect(styleProblems(css(url), 'a/atlas.webp')).toHaveLength(1);
    }
  });
});
