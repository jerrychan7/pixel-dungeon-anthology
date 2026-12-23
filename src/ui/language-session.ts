// 这个页面用哪种语言：启动时选定，进游戏前载入，换语言时先存档再刷新页面。新写的。

import list, { manifest } from 'virtual:languages';
import { language as shownLanguage, type Language } from '@shared/i18n';
import type { LanguageCode } from '@shared/languages';
import { appSettings } from './app-settings';
import { chooseLanguage } from './apply-language';
import { loadLanguage, probeLanguage, type Fetch, type Probe } from './load-language';

const request: Fetch = (url, init) => fetch(url, init);

/** 能选的语言：英文和有译文的。percent 是译了的键占全部键的百分比，向下取整。 */
export const choices: readonly { readonly code: LanguageCode; readonly percent: number }[] = [
  { code: 'en', percent: 100 },
  ...list.map(({ code, translated, total }) => ({
    code,
    percent: Math.floor((translated * 100) / total),
  })),
];

let wanted: Language = 'en';
let flush: () => Promise<void> = () => Promise.resolve();
let loading: Promise<boolean> | null = null;

/** 玩家选的（或按浏览器挑的）语言。载入失败时界面是英文，这里仍是它。 */
export function wantedLanguage(): Language {
  return wanted;
}

/** 返回去掉 lang 以后的查询串；不用改地址时是 null。 */
export function startLanguage(search: string, preferred: readonly string[]): string | null {
  const choice = chooseLanguage(
    search,
    appSettings,
    preferred,
    list.map(({ code }) => code),
  );
  wanted = choice.language;
  loading = null;
  return choice.search;
}

function urlOf(language: Language): string | null {
  const found = list.find(({ code }) => code === language);
  return found === undefined ? null : `${import.meta.env.BASE_URL}${found.file}`;
}

/** 载入选定的语言，只做一次。返回 false 表示没载到，现在显示英文。 */
export function loadWanted(): Promise<boolean> {
  loading ??= loadLanguage(wanted, urlOf(wanted), request, document.documentElement);
  return loading;
}

/**
 * 语言定下来时兑现，值是界面实际显示的语言（没载到时是 'en'），和 wantedLanguage() 可能不同。
 * 要按语言选字体的代码等它兑现再选；书写方向用 textDirection()。在 startLanguage 之后才能调用。
 */
export async function languageReady(): Promise<Language> {
  await loadWanted();
  return shownLanguage();
}

/** 存档打开以后登记怎样等它写完。 */
export function setSaveFlush(wait: () => Promise<void>): void {
  flush = wait;
}

/**
 * 存档写完才记下选择并刷新；写不进去时抛错，设置和页面都不动。
 * 在地牢里时调用处要先让规则代码存一次档。
 */
export async function switchLanguage(code: Language): Promise<void> {
  await flush();
  appSettings.setLanguage(code);
  window.location.reload();
}

/** 启动时没载到语言文件，再试一次。下载得到才刷新页面；不改设置。 */
export async function retryLanguage(): Promise<Probe> {
  const result = await probeLanguage(wanted, import.meta.env.BASE_URL, manifest, request);
  if (result === 'loaded') {
    await flush();
    window.location.reload();
  }
  return result;
}
