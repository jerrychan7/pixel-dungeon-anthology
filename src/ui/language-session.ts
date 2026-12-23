// 这个页面用哪种语言：启动时选定，进游戏前载入，换语言时先存档再刷新页面。新写的。

import { SaveSlowError } from '@platform/SaveStorage';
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
// 正在换语言：等存档写完到页面刷新之间。
let switching = false;
// 提示被收起的次数。重试的结果回来时次数变了，就不再刷新页面。
let dismissals = 0;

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
  switching = false;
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

/** 换语言时最多按住页面这么久。 */
export const SWITCH_TIMEOUT_MS = 10_000;

// 等存档写完；过了 SWITCH_TIMEOUT_MS 还没写完就抛错。写的那一步照常继续，只是不再等它。
async function flushInTime(): Promise<void> {
  let timer: ReturnType<typeof setTimeout> | undefined;
  const late = new Promise<never>((_resolve, reject) => {
    timer = setTimeout(() => {
      reject(new SaveSlowError('存档很久没有写完。'));
    }, SWITCH_TIMEOUT_MS);
  });
  try {
    await Promise.race([flush(), late]);
  } finally {
    clearTimeout(timer);
  }
}

/**
 * 存档写完才记下选择并刷新页面。hold 让玩家从现在起什么也动不了（在地牢里时还要先存档），
 * 返回放开的办法。刷新以前不放开；写不进去、或过了 SWITCH_TIMEOUT_MS 还没写完时放开并抛错，
 * 设置和页面都不动，以后写完了也不再换。
 * 已经在换时返回 false，什么也不做。
 */
export async function switchLanguage(code: Language, hold: () => () => void): Promise<boolean> {
  if (switching) {
    return false;
  }
  switching = true;
  let release: (() => void) | null = null;
  try {
    release = hold();
    await flushInTime();
    appSettings.setLanguage(code);
    window.location.reload();
    return true;
  } catch (error) {
    switching = false;
    release?.();
    throw error;
  }
}

/** 语言的提示收起了（玩家关掉，或进了地牢）：还没回来的重试不要再刷新页面。 */
export function cancelRetry(): void {
  dismissals += 1;
}

/**
 * 启动时没载到语言文件，再试一次。下载得到、提示又没有收起过，才存档、等写完、刷新页面；不改设置。
 */
export async function retryLanguage(save: () => void): Promise<Probe> {
  const before = dismissals;
  const result = await probeLanguage(wanted, import.meta.env.BASE_URL, manifest, request);
  if (result === 'loaded' && dismissals === before) {
    save();
    await flush();
    // 等写完的时候也可能收起了。
    if (dismissals === before) {
      window.location.reload();
    }
  }
  return result;
}
