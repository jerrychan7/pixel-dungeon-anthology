// 设置里的语言按钮：用按钮自己的字体写界面现在这种语言的名字，换语言以后跟着换。新写的。
// 元素找不到时让测试抛错就行。
/* oxlint-disable typescript/no-non-null-assertion */

import { language, setLanguage } from '@shared/i18n';
import { LANGUAGES } from '@shared/languages';
import { afterEach, beforeEach, expect, test, vi } from 'vitest';
import { appSettings } from '../app-settings';
import { startLanguage } from '../language-session';
import { cleanUp, press, settle } from '../testing/env';
import { SCREENS } from '../testing/screens';

const PHONE = { width: 360, height: 640, density: 2 };

// 下载的答复是假的，真的浏览器不认里面的字体。
class Face {
  load(): Promise<Face> {
    return Promise.resolve(this);
  }
}

beforeEach(() => {
  appSettings.setLanguage('en');
  startLanguage('', []);
});

afterEach(() => {
  cleanUp();
  setLanguage('en');
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

async function openSettings(code: 'en' | 'zh-Hans' | 'he' | 'ar'): Promise<void> {
  const screen = SCREENS.find((s) => s.name === '标题页的设置')!;
  await screen.show(PHONE, code);
}

const button = () => document.querySelector<HTMLButtonElement>('.pd-settings > button:last-child')!;

/** 按钮上只有一段字，和按钮是同一个字体，读屏软件念的也是它。 */
function expectPlain(text: string): void {
  expect(button().textContent).toBe(text);
  expect(button().querySelector('bdi, [lang]')).toBeNull();
  expect(button().hasAttribute('aria-label')).toBe(false);
  expect(getComputedStyle(button()).fontFamily).not.toContain('pd-names-');
}

test.each(['en', 'zh-Hans', 'he', 'ar'] as const)('%s 界面写这种语言自己的名字', async (code) => {
  await openSettings(code);
  const label = button().textContent.split(':')[0]!;
  expectPlain(`${label}: ${LANGUAGES[code].name}`);
});

test('选了简体中文而语言文件没载到，界面是英文，按钮写英文', async () => {
  appSettings.setLanguage('zh-Hans');
  startLanguage('', []);
  await openSettings('en');
  expectPlain('Language: English');
});

test('换语言进行中按钮不在页面上，换完重新打开设置写新语言的名字', async () => {
  await openSettings('en');
  // 词条和字体各请求一次，全部先不答复。
  const answers: ((response: Response) => void)[] = [];
  vi.stubGlobal('fetch', () => new Promise<Response>((resolve) => answers.push(resolve)));
  vi.stubGlobal('FontFace', Face);
  vi.spyOn(document.fonts, 'add').mockReturnValue(document.fonts);
  press(button());
  await settle();
  press(document.querySelector('.pd-languages bdi[lang="zh-Hans"]')!.closest('button')!);
  await settle();
  expect(document.querySelector('.pd-settings')).toBeNull();
  for (const answer of answers) {
    answer(Response.json({}));
  }
  await vi.waitFor(() => {
    expect(language()).toBe('zh-Hans');
  });
  await settle();
  // 标题页换语言时收掉打开着的窗口，重新打开设置。
  expect(document.querySelector('dialog')).toBeNull();
  press(document.querySelector('.pd-prefs')!);
  await settle();
  // 这里给的是空的词条表，「Language」退回英文。
  expectPlain('Language: 简体中文');
});
