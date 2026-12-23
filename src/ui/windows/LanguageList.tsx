// 设置窗口里选语言的列表，只列英文和有译文的语言。原版没有这一项。新写的。

import { createSignal, For, Show } from 'solid-js';
import { GameInput } from '@logic/GameInput';
import type { LanguageCode } from '@shared/languages';
import { blockPage } from '../block-page';
import { choices, switchLanguage, wantedLanguage } from '../language-session';
import { Button } from '../widgets/Button';
import { t } from './i18n';
import { isUnreviewed, languageLabel } from './language-label';
import { settingsGame } from './settings-game';

/** 等存档写完的时候什么也动不了；在地牢里时先存档再停住地牢。返回放开的办法。 */
function hold(inGame: boolean): () => void {
  const game = inGame ? settingsGame() : null;
  if (game !== null) {
    GameInput.save();
    game.setFrozen(true);
  }
  const unblock = blockPage(document);
  return () => {
    unblock();
    game?.setFrozen(false);
  };
}

export function LanguageList(props: {
  /** 在地牢里时，换语言前要先存档。 */
  inGame: boolean;
  onBack: () => void;
}) {
  const [busy, setBusy] = createSignal(false);
  const [failed, setFailed] = createSignal(false);
  const choose = (code: LanguageCode) => {
    if (code === wantedLanguage()) {
      props.onBack();
      return;
    }
    setBusy(true);
    setFailed(false);
    const { inGame } = props;
    switchLanguage(code, () => hold(inGame)).catch((error: unknown) => {
      console.error(error);
      setBusy(false);
      setFailed(true);
    });
  };
  return (
    <div class="pd-languages">
      <For each={choices}>
        {(choice) => {
          const { code, percent } = choice;
          return (
            <Button
              tone={code === wantedLanguage() ? 'highlighted' : undefined}
              disabled={busy()}
              onClick={() => {
                choose(code);
              }}
            >
              <span lang={code}>{languageLabel(code, percent)}</span>
              <Show when={isUnreviewed(code)}>
                <small>{t('Language.unreviewed')}</small>
              </Show>
            </Button>
          );
        }}
      </For>
      <Show when={failed()}>
        <p role="alert">{t('Language.saveFailed')}</p>
      </Show>
    </div>
  );
}
