// 语言文件没载到时的提示还要不要显示。新写的。

import { createSignal } from 'solid-js';
import { LANGUAGES } from '@shared/languages';
import { cancelRetry, loadWanted, wantedLanguage } from './language-session';

export function createLanguageFailure() {
  // 没载到的那种语言自己的名字。
  const [name, setName] = createSignal<string | null>(null);
  return {
    name,
    /** 载入选定的语言，没载到就记下来。 */
    async load(): Promise<void> {
      const loaded = await loadWanted();
      const wanted = wantedLanguage();
      setName(loaded || wanted === 'test' ? null : LANGUAGES[wanted].name);
    },
    /** 收起提示，还没回来的重试也不再刷新页面。 */
    dismiss(this: void): void {
      cancelRetry();
      setName(null);
    },
  };
}
