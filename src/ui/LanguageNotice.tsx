// 启动时语言文件没载到的提示：可以重试，可以关掉。新写的。

import { createSignal, Show } from 'solid-js';
import { GameInput } from '@logic/GameInput';
import { t } from './i18n';
import { retryLanguage } from './language-session';
import { settingsGame } from './windows/settings-game';

// 刷新页面以前，在地牢里时先存档。
function saveGame(): void {
  if (settingsGame() !== null) {
    GameInput.save();
  }
}

type Status = 'failed' | 'retrying' | 'stillFailed' | 'stale';

function message(status: Status, name: string): string {
  switch (status) {
    case 'retrying':
      return t('Language.retrying');
    case 'stillFailed':
      return t('Language.stillFailed', { name });
    case 'stale':
      return t('Language.refresh');
    case 'failed':
      return t('Language.loadFailed', { name });
  }
}

/** name 是没载到的那种语言自己的名字；null 表示不用提示。 */
export function LanguageNotice(props: { name: string | null; onClose: () => void }) {
  const [status, setStatus] = createSignal<Status>('failed');
  const retry = () => {
    setStatus('retrying');
    retryLanguage(saveGame).then(
      (result) => {
        // 载到了的话页面正在刷新。
        if (result !== 'loaded') {
          setStatus(result === 'stale' ? 'stale' : 'stillFailed');
        }
      },
      (error: unknown) => {
        console.error(error);
        setStatus('stillFailed');
      },
    );
  };
  return (
    <Show when={props.name}>
      {(name) => (
        <p class="save-warning" role="alert">
          {message(status(), name())}{' '}
          <Show when={status() !== 'stale'}>
            <button type="button" disabled={status() === 'retrying'} onClick={retry}>
              {t('Language.retry')}
            </button>
          </Show>{' '}
          <button type="button" onClick={props.onClose}>
            {t('Language.close')}
          </button>
        </p>
      )}
    </Show>
  );
}
