// 启动时语言文件没载到的提示：可以重试，可以关掉。新写的。

import { createSignal, Show } from 'solid-js';
import { t } from './i18n';
import { retryLanguage } from './language-session';
import { Button } from './widgets/Button';
import { Notice } from './widgets/Notice';

type Status = 'failed' | 'retrying' | 'stillFailed' | 'stale';

function message(status: Status, name: string): string {
  switch (status) {
    case 'retrying':
      return t('Language.retrying');
    case 'stillFailed':
      return t('Language.connectionFailed', { name });
    case 'stale':
      return t('Language.refresh');
    case 'failed':
      return t('Language.loadFailed', { name });
  }
}

/** name 是没载到的那种语言自己的名字；null 表示不用提示。waiting：有更要紧的提示，先不显示。 */
export function LanguageNotice(props: {
  name: string | null;
  waiting: boolean;
  onClose: () => void;
}) {
  const [status, setStatus] = createSignal<Status>('failed');
  const retry = () => {
    setStatus('retrying');
    retryLanguage().then(
      (result) => {
        // 换过去了的话这一条会跟着重建。
        if (result === 'stale' || result === 'failed') {
          setStatus(result === 'stale' ? 'stale' : 'stillFailed');
        } else if (result === 'superseded') {
          setStatus('failed');
        }
      },
      (error: unknown) => {
        console.error(error);
        setStatus('stillFailed');
      },
    );
  };
  return (
    <Notice
      role="alert"
      shown={props.name !== null && !props.waiting}
      text={props.name === null ? '' : message(status(), props.name)}
    >
      <Show when={status() !== 'stale'}>
        <Button disabled={status() === 'retrying'} onClick={retry}>
          {t('Language.retry')}
        </Button>
      </Show>
      <Button onClick={props.onClose}>{t('Language.close')}</Button>
    </Notice>
  );
}
