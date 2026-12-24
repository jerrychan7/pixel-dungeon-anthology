// 这个页面用哪种语言：启动时选定，进游戏前载入。换语言不刷新页面：存档写完、新语言的译文和字体都下载到手
// 以后一次换过去，再告诉登记过的代码按新语言重建。图片、声音、画布和设置都不重新载入。新写的。

import { SaveSlowError } from '@platform/SaveStorage';
import list, { manifest } from 'virtual:languages';
import { language as shownLanguage, type Language, type Messages } from '@shared/i18n';
import type { LanguageCode } from '@shared/languages';
import { appSettings } from './app-settings';
import { chooseLanguage, useLanguage } from './apply-language';
import { deployUrl } from './deploy-url';
import { SITE_ROOT } from './site-root';
import { setFontLanguage } from './font-language';
import { preparePixelFonts } from './load-fonts';
import {
  fetchMessages,
  LanguageStaleError,
  loadLanguage,
  probeLanguage,
  type Fetch,
} from './load-language';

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
// 正在换语言：从点了一种语言到换过去、取消或者失败。
let switching = false;
// 提示被收起的次数。重试的结果回来时次数变了，就不再换。
let dismissals = 0;
// 换过去的次数。重试的结果回来时次数变了，说明玩家另外选过了。
let changes = 0;
const listeners = new Set<() => void>();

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

/** 换过语言以后调用 listener，这时取词、书写方向和字体已经是新语言的。返回撤销的办法。 */
export function onLanguageSwitched(listener: () => void): () => void {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

function urlOf(language: Language): string | null {
  const found = list.find(({ code }) => code === language);
  return found === undefined ? null : `${SITE_ROOT}${found.file}`;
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

/** 存档和下载各自最多等这么久。 */
export const SWITCH_TIMEOUT_MS = 10_000;

/** 存档没写成（写不进去，或者太久没写完）。原因在 cause 里。 */
export class SwitchSaveError extends Error {}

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
  } catch (error) {
    throw new SwitchSaveError('存档没有写成。', { cause: error });
  } finally {
    clearTimeout(timer);
  }
}

/** 中止 stop 时、或者过了 SWITCH_TIMEOUT_MS，下载中止，返回的 Promise 拒绝。 */
async function download(
  code: Language,
  messages: Messages | null,
  stop: AbortController,
): Promise<{ messages: Messages; useFonts: () => void }> {
  const timer = setTimeout(() => {
    stop.abort(new Error('下载语言太久没有结果。'));
  }, SWITCH_TIMEOUT_MS);
  // 不认 signal 的那一步也不再等。
  const stopped = new Promise<never>((_resolve, reject) => {
    stop.signal.addEventListener('abort', () => {
      const reason: unknown = stop.signal.reason;
      reject(reason instanceof Error ? reason : new Error('下载中止了。', { cause: reason }));
    });
  });
  const url = urlOf(code);
  try {
    const [table, useFonts] = await Promise.race([
      Promise.all([
        messages ?? (url === null ? {} : fetchMessages(url, request, stop.signal)),
        preparePixelFonts({
          fonts: document.fonts,
          urlOf: deployUrl,
          Face: FontFace,
          code,
          request: (path, init) => fetch(path, init),
          signal: stop.signal,
        }),
      ]),
      stopped,
    ]);
    return { messages: table, useFonts };
  } finally {
    clearTimeout(timer);
  }
}

// 一次换过去。中间没有等待，页面画不出换到一半的样子。
function apply(code: Language, messages: Messages, useFonts: () => void): void {
  useFonts();
  setFontLanguage(code);
  useLanguage(code, messages, document.documentElement);
  wanted = code;
  loading = Promise.resolve(true);
  changes += 1;
  for (const listener of listeners) {
    listener();
  }
}

export interface SwitchSteps {
  /** 让玩家从现在起动不了地牢（在地牢里时还要先存档），返回放开的办法。 */
  readonly hold: () => () => void;
  /** 玩家点取消时中止。下载完以后中止不起作用。 */
  readonly signal: AbortSignal;
  /** 下载完了，从这里起取消不了。 */
  readonly downloaded: () => void;
}

/**
 * 存档写完、译文和字体都下载到手以后记下选择并换过去。换过去以前调用放开的办法。
 * 换过去了返回 true。已经在换、或者取消了返回 false，语言和设置都不动。
 * 存档没写成时抛 SwitchSaveError，下载的文件不在了抛 LanguageStaleError，别的下载失败抛别的错。
 */
export async function switchLanguage(
  code: Language,
  { hold, signal, downloaded }: SwitchSteps,
): Promise<boolean> {
  if (switching || signal.aborted) {
    return false;
  }
  switching = true;
  const stop = new AbortController();
  const progress: { downloaded: boolean; cancelled: boolean } = {
    downloaded: false,
    cancelled: false,
  };
  const cancel = () => {
    if (!progress.downloaded) {
      progress.cancelled = true;
      stop.abort(signal.reason);
    }
  };
  signal.addEventListener('abort', cancel);
  let release: (() => void) | null = null;
  try {
    release = hold();
    const [, ready] = await Promise.all([
      flushInTime(),
      download(code, null, stop).then((result) => {
        progress.downloaded = true;
        downloaded();
        return result;
      }),
    ]);
    appSettings.setLanguage(code);
    release();
    release = null;
    apply(code, ready.messages, ready.useFonts);
    return true;
  } catch (error) {
    // 有一样失败了，另一样还在下载的话不用下了。
    stop.abort(error);
    if (progress.cancelled) {
      return false;
    }
    throw error;
  } finally {
    signal.removeEventListener('abort', cancel);
    release?.();
    switching = false;
  }
}

/** 页面是旧版本的，只能刷新。刷新以前等存档写完，写不成也照样刷新。 */
export async function reloadPage(): Promise<void> {
  await flushInTime().catch((error: unknown) => {
    console.error(error);
  });
  window.location.reload();
}

/** 语言的提示收起了（玩家关掉、进了地牢，或者换了语言）：还没回来的重试不要再换。 */
export function cancelRetry(): void {
  dismissals += 1;
}

/** switched：换过去了；superseded：结果回来以前提示收起了，或者玩家另外选过语言。 */
export type Retried = 'switched' | 'superseded' | 'stale' | 'failed';

/** 启动时没载到语言文件，再试一次。下载得到就换过去，不改设置。 */
export async function retryLanguage(): Promise<Retried> {
  const before = [dismissals, changes];
  const outdated = () => switching || before[0] !== dismissals || before[1] !== changes;
  const code = wanted;
  // 先重新取清单：部署了新版本时文件名会变，这时只能刷新页面。
  const built = list.find((one) => one.code === code)?.file;
  const messages = await probeLanguage(code, SITE_ROOT, manifest, built, request);
  if (messages === 'stale' || messages === 'failed') {
    return messages;
  }
  if (outdated()) {
    return 'superseded';
  }
  try {
    const ready = await download(code, messages, new AbortController());
    if (outdated()) {
      return 'superseded';
    }
    apply(code, ready.messages, ready.useFonts);
    return 'switched';
  } catch (error) {
    console.error(error);
    return error instanceof LanguageStaleError ? 'stale' : 'failed';
  }
}
