// 在打包产物里看首页的脚本有没有起作用。链接和英文直接写在 index.html 里，脚本坏了页面照样能点，
// 所以要另查翻译、语言按钮、原版外框和字体。check-subpath.ts 和 check-offline.ts 用。新写的。

import type { Page } from 'playwright';
import ja from '../../src/ui/site/i18n/ja.ts';
import zhHans from '../../src/ui/site/i18n/zh-Hans.ts';
import { check } from './subpath-server.ts';

const TEXTS = { 'zh-Hans': zhHans, ja } as const;

/** 记下页面抛的错、控制台报的错和取不到的文件。 */
export function watchPage(page: Page): string[] {
  const problems: string[] = [];
  page.on('pageerror', (error) => problems.push(`页面抛错：${error.message}`));
  page.on('console', (message) => {
    if (message.type() === 'error') problems.push(`控制台报错：${message.text()}`);
  });
  page.on('response', (response) => {
    if (response.status() >= 400) problems.push(`${response.status()} ${response.url()}`);
  });
  return problems;
}

export function checkNoProblems(problems: readonly string[]): void {
  check(problems.length === 0, `首页有问题：\n${problems.join('\n')}`);
}

/** 等首页换成这种语言，再查译文、语言按钮、外框和字体。 */
export async function checkHubShown(page: Page, language: keyof typeof TEXTS): Promise<void> {
  const texts = TEXTS[language];
  await page
    .waitForFunction((code) => document.documentElement.lang === code, language)
    .catch(() => {
      throw new Error(`首页没有换成 ${language}。`);
    });
  const shown = await page.evaluate(async () => {
    const play = document.querySelector('[data-t="play"]');
    if (play === null) return null;
    // 按钮文字排在第一位的字体。它没有载进页面时，看到的是后备字体。
    const [family = ''] = getComputedStyle(play).fontFamily.split(',');
    await document.fonts.load(`16px ${family}`, play.textContent).catch(() => []);
    await document.fonts.ready;
    const faces = [...document.fonts];
    return {
      title: document.title,
      heading: document.querySelector('h1')?.textContent,
      play: play.textContent,
      wiki: document.querySelector('.hub-wiki')?.textContent,
      wikiAddress: document.querySelector('.hub-wiki')?.getAttribute('href'),
      button: document.querySelector('.hub-lang:not([hidden])')?.getAttribute('aria-label') ?? null,
      chrome: getComputedStyle(play).borderImageSource,
      fontLoaded: faces.some((face) => face.family === family && face.status === 'loaded'),
      failed: faces.filter((face) => face.status === 'error').map((face) => face.family),
    };
  });
  check(shown !== null, '首页没有开始游戏的链接。');
  check(shown.title === texts.Hub.pageTitle, `首页的标题是 ${shown.title}`);
  check(shown.heading === texts.Hub.title, `首页的大标题是 ${shown.heading}`);
  check(shown.play === texts.PixelDungeon.play, `首页的开始按钮是 ${shown.play}`);
  check(shown.wiki === texts.PixelDungeon.wiki, `首页的 wiki 按钮是 ${shown.wiki}`);
  check(
    shown.wikiAddress === `wiki/original/${language}/`,
    `首页的 wiki 按钮指到了 ${shown.wikiAddress}`,
  );
  check(shown.button === `${texts.Hub.language} (Language)`, `首页的语言按钮是 ${shown.button}`);
  check(shown.chrome.startsWith('url('), '首页没有装上原版的按钮外框。');
  check(shown.fontLoaded, '首页的字体没有载入。');
  check(shown.failed.length === 0, `首页字体载入失败：${shown.failed.join('、')}`);
}
