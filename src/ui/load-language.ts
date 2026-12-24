// 进游戏前载入当前语言的 JSON；失败或超时先用英文。新写的。

import { parseMessages, type Language, type Messages } from '@shared/i18n';
import { useLanguage, type LanguageRoot } from './apply-language';

export const LANGUAGE_TIMEOUT_MS = 8000;

export type Fetch = (
  url: string,
  init: { signal: AbortSignal; cache?: 'no-cache' },
) => Promise<{ readonly ok: boolean; readonly status: number; json(): Promise<unknown> }>;

/** 文件不在了（404）：页面是旧版本的，再下载也没用。 */
export class LanguageStaleError extends Error {}

/** signal 中止时下载一起中止。 */
export async function fetchMessages(
  url: string,
  request: Fetch,
  signal?: AbortSignal,
): Promise<Messages> {
  const timeout = AbortSignal.timeout(LANGUAGE_TIMEOUT_MS);
  const response = await request(url, {
    signal: signal === undefined ? timeout : AbortSignal.any([signal, timeout]),
  });
  if (response.status === 404) {
    throw new LanguageStaleError(`语言文件 ${url} 不在了。`);
  }
  if (!response.ok) {
    throw new Error(`语言文件 ${url} 返回 ${response.status}。`);
  }
  const messages = parseMessages(await response.json());
  if (messages === null) {
    throw new Error(`语言文件 ${url} 的内容不对。`);
  }
  return messages;
}

/**
 * url 是 null 表示这种语言没有要下载的文件（英文、测试语言）。
 * 返回 false 表示没载到，现在显示的是英文。
 */
export async function loadLanguage(
  language: Language,
  url: string | null,
  request: Fetch,
  root: LanguageRoot,
): Promise<boolean> {
  if (url === null) {
    useLanguage(language, {}, root);
    return true;
  }
  try {
    useLanguage(language, await fetchMessages(url, request), root);
    return true;
  } catch (error) {
    console.error(`语言 ${language} 载入失败，用英文。`, error);
    useLanguage('en', {}, root);
    return false;
  }
}

/** 下载到的译文；stale：文件不在了，页面是旧版本的；failed：连不上或内容不对。 */
export type Probe = Messages | 'stale' | 'failed';

/** 清单里这种语言的文件路径；清单里没有时是 null。 */
function fileIn(list: unknown, language: Language): string | null {
  for (const entry of Array.isArray(list) ? (list as unknown[]) : []) {
    const item = typeof entry === 'object' && entry !== null ? entry : {};
    const file: unknown = Reflect.get(item, 'file');
    if (Reflect.get(item, 'code') === language && typeof file === 'string') {
      return file;
    }
  }
  return null;
}

/**
 * 重试时用：先重新取清单（部署了新版本时文件名会变），再下载清单里这种语言的文件。
 * base 是清单和文件路径前面的部分，manifest 是清单的路径。built 是打包这个页面时记下的文件路径，
 * 清单里换了名字说明部署了新版本：新译文不一定配得上这个页面的代码，按页面是旧版本处理。
 */
export async function probeLanguage(
  language: Language,
  base: string,
  manifest: string,
  built: string | undefined,
  request: Fetch,
): Promise<Probe> {
  const get = (path: string): ReturnType<Fetch> =>
    request(`${base}${path}`, {
      signal: AbortSignal.timeout(LANGUAGE_TIMEOUT_MS),
      cache: 'no-cache',
    });
  try {
    const listed = await get(manifest);
    if (!listed.ok) {
      return listed.status === 404 ? 'stale' : 'failed';
    }
    const file = fileIn(await listed.json(), language);
    if (file === null || file !== built) {
      return 'stale';
    }
    const response = await get(file);
    if (!response.ok) {
      return response.status === 404 ? 'stale' : 'failed';
    }
    return parseMessages(await response.json()) ?? 'failed';
  } catch (error) {
    console.error(error);
    return 'failed';
  }
}
