// 游戏页里入口脚本取不到时显示的话：真的执行那一段脚本，页面上的东西用记录改动的假对象。

import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { runInNewContext } from 'node:vm';
import { beforeAll, expect, test } from 'vitest';
import { LANGUAGE_CODES, languageInfo, matchLanguage } from '../src/shared/languages.ts';
import { type EntryFailureTexts, entryFailureTexts, insertTexts } from './entry-failure.plugin.ts';
import { english } from './lib/i18n/bundle.ts';

const root = resolve(import.meta.dirname, '..');
const template = readFileSync(resolve(root, 'original/index.html'), 'utf8');

let texts: EntryFailureTexts;
let script: string;
beforeAll(async () => {
  texts = await entryFailureTexts(root);
  script = /<script>([\s\S]*?)<\/script>/.exec(insertTexts(template, texts))?.[1] ?? '';
});

interface FakeElement {
  tag: string;
  textContent: string;
  style: { cssText?: string; background?: string };
  children: FakeElement[];
  lang?: string;
  dir?: string;
  setAttribute(): void;
  addEventListener(): void;
  replaceChildren(...nodes: FakeElement[]): void;
}

function element(tag: string): FakeElement {
  return {
    tag,
    textContent: '',
    style: {},
    children: [],
    setAttribute() {},
    addEventListener() {},
    replaceChildren(...nodes) {
      this.children = nodes;
    },
  };
}

/** 浏览器语言是 languages 时让入口脚本取不到，返回 #app。已经自动重试过两次，直接显示提示。 */
function fail(languages: string[]): FakeElement {
  const app = element('div');
  class HTMLScriptElement {}
  let onError: ((event: { target: unknown }) => void) | undefined;
  runInNewContext(script, {
    Intl,
    HTMLScriptElement,
    navigator: { languages },
    location: { pathname: '/original/' },
    sessionStorage: { getItem: () => '2', setItem() {}, removeItem() {} },
    document: {
      readyState: 'complete',
      documentElement: element('html'),
      querySelector: () => app,
      createElement: element,
    },
    addEventListener(type: string, listener: (event: { target: unknown }) => void) {
      if (type === 'error') onError = listener;
    },
  });
  onError?.({ target: new HTMLScriptElement() });
  return app;
}

const shown = (app: FakeElement) => app.children.map((child) => child.textContent);

test('每种语言的话都从词条取出', async () => {
  expect(Object.keys(texts)).toEqual([...LANGUAGE_CODES]);
  const en = await english(root, 'src/ui/i18n');
  expect(en).toHaveProperty('App.pageFailed', texts['en']?.[0]);
  for (const code of LANGUAGE_CODES.filter((one) => one !== 'en')) {
    expect(texts[code]?.[0], code).not.toBe(texts['en']?.[0]);
  }
});

test.each(LANGUAGE_CODES)('浏览器语言是 %s 时显示这种语言，方向也对', (code) => {
  const app = fail([code]);
  const [message, retry] = texts[code] ?? [];
  expect(shown(app)).toEqual([message, retry]);
  expect(app.lang).toBe(code);
  expect(app.dir).toBe(languageInfo(code).direction);
});

test.each(['de-AT', 'pt-PT', 'zh-TW', 'zh-HK', 'zh', 'zh_CN', 'zh-Hant-CN', 'iw', 'in', 'en-GB'])(
  '%s 归到和界面相同的语言',
  (tag) => {
    expect(fail([tag]).lang).toBe(matchLanguage(tag));
  },
);

test('按次序取第一个有词条的语言，一个也没有时用英文', () => {
  expect(fail(['xx', '!', 'fr-CA', 'de']).lang).toBe('fr');
  expect(fail(['xx']).lang).toBe('en');
  expect(fail([]).lang).toBe('en');
});

test('记自动载入次数用的键带页面路径，几个页面互不影响', () => {
  const keyAt = (pathname: string): string[] => {
    const keys: string[] = [];
    runInNewContext(script, {
      location: { pathname },
      sessionStorage: {
        getItem: () => null,
        setItem() {},
        removeItem: (key: string) => keys.push(key),
      },
      addEventListener(type: string, listener: () => void) {
        // 页面载入成功时脚本清掉次数，这时能看到键。
        if (type === 'load') listener();
      },
    });
    return keys;
  };
  const game = keyAt('/site/original/');
  expect(game).toHaveLength(1);
  expect(game[0]).toContain('/site/original/');
  expect(keyAt('/site/other/')).not.toEqual(game);
});

test('样子全部是内联的，深色底', () => {
  const app = fail(['en']);
  expect(app.style.cssText).toContain('color:#fff');
  expect(app.children[1]?.style.cssText).toContain('background:#8c2f2a');
  expect(script).not.toContain('__ENTRY_FAILURE_TEXT__');
});

test('内容里的 < 不会提前结束脚本', () => {
  const html = insertTexts('<script>x = __ENTRY_FAILURE_TEXT__</script>', {
    en: ['</script>', '$&'],
  });
  expect(html.match(/<\/script>/g)).toHaveLength(1);
  expect(html).toContain('"$&"');
});
