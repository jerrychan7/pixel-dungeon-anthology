// 还没进游戏的几页：等语言、读存档、载入图片和启动失败。游戏里出错以后显示的也是失败这一页。新写的。

import { Match, Switch } from 'solid-js';
import { t } from './i18n';
import type { StartupState } from './startup';
import './startup.css';

export function Waiting() {
  return (
    <main class="pd-startup">
      <progress aria-hidden="true" />
    </main>
  );
}

export function StartupPhase(props: { state: StartupState; onRetry: () => void }) {
  const failure = () => (props.state.phase === 'failed' ? props.state : null);
  const progress = () => (props.state.phase === 'loading' ? props.state : null);
  return (
    <Switch>
      <Match when={props.state.phase === 'opening'}>
        <main class="pd-startup">
          <p role="status">{t('App.readingSaves')}</p>
        </main>
      </Match>
      <Match when={progress()}>
        {(current) => (
          <main class="pd-startup">
            <p role="status">{t('App.loadingImages')}</p>
            <progress
              value={current().done}
              max={current().total}
              aria-label={t('App.imageProgress')}
            />
          </main>
        )}
      </Match>
      <Match when={failure()}>
        {(current) => (
          <main class="pd-startup">
            <p role="alert">{current().message()}</p>
            <button type="button" hidden={!current().retry} onClick={props.onRetry}>
              {t('App.retry')}
            </button>
            {/* 错误说明、文件名这些放在最下面。 */}
            <p class="pd-startup-detail">{current().detail?.()}</p>
          </main>
        )}
      </Match>
    </Switch>
  );
}
