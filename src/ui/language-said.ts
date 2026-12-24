// 不整个拆掉重建的部分怎样跟着换语言：取词的地方读一下换过几次语言，换了就重新取。新写的。

import { createSignal, onSettled } from 'solid-js';
import { onLanguageSwitched } from './language-session';

/** 返回 said：写在 JSX 里的 said(() => t(…)) 换语言时重新取。switched 在换过以后调用。 */
export function useSaid(switched?: () => void): (text: () => string) => string {
  const [switches, setSwitches] = createSignal(0);
  onSettled(() =>
    onLanguageSwitched(() => {
      switched?.();
      setSwitches((count) => count + 1);
    }),
  );
  return (text) => {
    switches();
    return text();
  };
}
