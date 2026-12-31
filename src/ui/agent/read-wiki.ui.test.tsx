import { describe, expect, test } from 'vitest';
import { createWikiSource, extractPage, type WikiSourceOptions, wikiText } from './read-wiki';

const HTML = `<!doctype html><header>页首</header><main><nav class=contents>目录</nav><nav><p>一览</p></nav><h1>药剂</h1>
<section id=potion-of-healing><h2><span class=sprite aria-hidden=true></span>治疗药剂</h2>
<p>回满生命。<table class=facts><tr><th>价格<td>30</table></section>
<h2 id=list>列表</h2><ul><li id=one>外层<ul><li>内层</ul>尾巴<li><span role=img aria-label=鼠></span> 咬人</ul>
<div>散字<p>段落</div></main><footer>页脚</footer>`;

describe('抽文字', () => {
  test('省了结束标签和引号的页面，列表套列表、混排都不丢字', () => {
    const { lines, anchors } = extractPage(HTML);
    expect(lines.map((line) => line.text)).toEqual([
      '一览',
      '## 药剂',
      '## 治疗药剂',
      '回满生命。',
      '价格: 30',
      '## 列表',
      '- 外层',
      '- 内层',
      '- 尾巴',
      '- [鼠] 咬人',
      '散字',
      '段落',
    ]);
    expect(anchors).toEqual([
      { id: 'potion-of-healing', start: 2, end: 5 },
      { id: 'list', start: 5 },
      { id: 'one', start: 6, end: 9 },
    ]);
  });
});

const SEARCH = JSON.stringify([
  ['药剂', 'Potions', 'potions/'],
  ['治疗药剂', 'Potion of Healing', 'potions/#potion-of-healing'],
]);

function source(
  files: Record<string, string>,
  extra: Partial<WikiSourceOptions> = {},
): { wiki: ReturnType<typeof createWikiSource>; asked: string[] } {
  const asked: string[] = [];
  const wiki = createWikiSource({
    root: 'https://example.test/sub/',
    dev: false,
    language: () => 'zh-Hans',
    online: () => true,
    patience: 5000,
    fetch: (url) => {
      const path = url.replace('https://example.test/sub/', '');
      asked.push(path);
      const body = files[path];
      return Promise.resolve(new Response(body ?? '', { status: body === undefined ? 404 : 200 }));
    },
    ...extra,
  });
  return { wiki, asked };
}

const BUILT = {
  'assets/wiki-manifest.json': JSON.stringify({
    search: { 'zh-Hans': 'assets/wiki-search-zh-Hans.abc.json' },
  }),
  'assets/wiki-search-zh-Hans.abc.json': SEARCH,
  'wiki/original/zh-Hans/potions/': HTML,
};

describe('取数', () => {
  test('打包产物：经清单找搜索数据，页面地址带子路径，取过的不再取', async () => {
    const { wiki, asked } = source(BUILT);
    const result = await wiki({ q: '治疗药剂' });
    expect(wikiText(result)).toBe('## 治疗药剂\n回满生命。\n价格: 30');
    expect(result.address).toBe('potions#potion-of-healing');
    await wiki({ q: 'potions#potion-of-healing' });
    expect(asked).toEqual(Object.keys(BUILT));
  });

  test('开发服务器直接取不带哈希的搜索数据，英文不带语言目录', async () => {
    const { wiki, asked } = source(
      { 'assets/wiki-search-en.json': SEARCH, 'wiki/original/potions/': HTML },
      { dev: true, language: () => 'test' },
    );
    expect((await wiki({ q: 'potion of healing' })).status).toBe('text');
    expect(asked).toEqual(['assets/wiki-search-en.json', 'wiki/original/potions/']);
  });

  test('参数没有校验过，类型不对的项当作没写', async () => {
    const { wiki } = source(BUILT);
    expect(await wiki({ q: 3, part: 'x' })).toMatchObject({ status: 'list', part: 1 });
    expect((await wiki(null)).status).toBe('list');
  });

  test('清单过期时重取一次清单', async () => {
    let stale = true;
    const { wiki } = source(BUILT, {
      fetch: (url) => {
        const path = url.replace('https://example.test/sub/', '');
        let body = new Map(Object.entries(BUILT)).get(path);
        if (stale && path === 'assets/wiki-manifest.json') {
          stale = false;
          body = '{"search":{"zh-Hans":"assets/old.json"}}';
        }
        return Promise.resolve(
          new Response(body ?? '', { status: body === undefined ? 404 : 200 }),
        );
      },
    });
    expect((await wiki()).status).toBe('list');
  });

  test('离线时已经取到的还能用', async () => {
    let down = false;
    const { wiki } = source(BUILT, {
      fetch: (url) =>
        down
          ? Promise.reject(new TypeError('Failed to fetch'))
          : Promise.resolve(
              new Response(
                new Map(Object.entries(BUILT)).get(url.replace('https://example.test/sub/', '')) ??
                  '',
              ),
            ),
    });
    await wiki({ q: '治疗药剂' });
    down = true;
    expect((await wiki({ q: 'rooms#x' })).status).toBe('notFound');
    expect((await wiki({ q: '治疗药剂' })).status).toBe('text');
  });

  test('离线', async () => {
    const down = () => Promise.reject(new TypeError('Failed to fetch'));
    const { wiki } = source({}, { fetch: down });
    expect((await wiki()).status).toBe('offline');
  });

  test('取不到文件时说明状态码，下一次重取', async () => {
    const files: Record<string, string> = {};
    const { wiki } = source(files);
    expect(await wiki()).toMatchObject({ status: 'unavailable' });
    Object.assign(files, BUILT);
    expect(await wiki()).toMatchObject({ status: 'list' });
  });

  test('还在生成时先回话，请求完成后下一次直接用', async () => {
    let release = (): void => undefined;
    const held = new Promise<Response>((resolve) => {
      release = () => {
        resolve(new Response(SEARCH));
      };
    });
    let calls = 0;
    const { wiki } = source(
      {},
      {
        dev: true,
        patience: 20,
        fetch: () => {
          calls += 1;
          return held;
        },
      },
    );
    expect((await wiki()).status).toBe('loading');
    release();
    expect((await wiki()).status).toBe('list');
    expect(calls).toBe(1);
  });
});
