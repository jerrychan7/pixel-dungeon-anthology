// 选语言的列表，设置窗口和标题页的语言按钮都用它，只列英文和有译文的语言。列表滚动，下面离开用的按钮
// 不跟着滚。原版没有这一项。新写的。

import { createSignal, createUniqueId, For, onSettled, Show } from 'solid-js';
import { GameInput } from '@logic/GameInput';
import type { LanguageCode } from '@shared/languages';
import { blockPage } from '../block-page';
import { choices, switchLanguage, wantedLanguage } from '../language-session';
import { Button } from '../widgets/Button';
import { fitContent } from '../widgets/fit-content';
import { ScrollList } from '../widgets/ScrollList';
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
  /** 底部按钮上的字：单独一个窗口时是关闭，设置窗口里是返回。 */
  backText: string;
  /** 列表在它那一组的名字。单独一个窗口时窗口已经叫这个名字，不给。 */
  groupLabel?: string;
  onBack: () => void;
}) {
  const [busy, setBusy] = createSignal(false);
  const [failed, setFailed] = createSignal(false);
  const noteId = createUniqueId();
  let list: HTMLDivElement | undefined;
  onSettled(() => (list === undefined ? undefined : fitContent(list)));
  // 焦点放在正在用的语言上。等窗口打开以后再放：打开时浏览器会把焦点放到第一个能聚焦的地方。
  onSettled(() => {
    queueMicrotask(() => {
      list?.querySelector<HTMLElement>('.pd-highlighted')?.focus();
    });
  });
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
    <>
      <ScrollList label={props.groupLabel}>
        <div
          class="pd-languages"
          ref={(element) => {
            list = element;
          }}
        >
          <For each={choices}>
            {(choice) => {
              const { code, percent } = choice;
              return (
                <Button
                  tone={code === wantedLanguage() ? 'highlighted' : undefined}
                  disabled={busy()}
                  describedBy={isUnreviewed(code) ? noteId : undefined}
                  onClick={() => {
                    choose(code);
                  }}
                >
                  <bdi lang={code}>{languageLabel(code, percent)}</bdi>
                  <Show when={isUnreviewed(code)}>
                    {/* 星号放在 <bdi> 外面，跟着界面的方向排在名字后面。U+2060 让它不单独换到下一行。
                        读屏软件不念星号，念按钮的说明，也就是列表最后那一句。 */}
                    <span aria-hidden="true">{'\u2060*'}</span>
                  </Show>
                </Button>
              );
            }}
          </For>
          <Show when={choices.some((choice) => isUnreviewed(choice.code))}>
            <p class="pd-languages-note" id={noteId}>
              <span aria-hidden="true">* </span>
              {t('Language.unreviewed')}
            </p>
          </Show>
          <Show when={failed()}>
            <p role="alert">{t('Language.saveFailed')}</p>
          </Show>
        </div>
      </ScrollList>
      <Button
        disabled={busy()}
        onClick={() => {
          props.onBack();
        }}
      >
        {props.backText}
      </Button>
    </>
  );
}
