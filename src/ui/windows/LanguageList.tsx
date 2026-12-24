// 选语言的列表，设置窗口和标题页的语言按钮都用它，只列英文和有译文的语言。列表滚动，下面离开用的按钮
// 不跟着滚。点了一种语言以后那个按钮上转着原版表示忙的小图标，这期间窗口关不掉、别的语言点不了，
// 底部的按钮是取消；换不成时在上面再开一个窗口。原版没有这一项。新写的。

import {
  createSignal,
  createUniqueId,
  flush,
  For,
  onCleanup,
  onSettled,
  Show,
  useContext,
} from 'solid-js';
import { Icons } from '@content/Icons';
import { GameInput } from '@logic/GameInput';
import { LANGUAGES, type LanguageCode } from '@shared/languages';
import { t as uiText } from '../i18n';
import {
  choices,
  reloadPage,
  switchLanguage,
  SwitchSaveError,
  wantedLanguage,
} from '../language-session';
import { LanguageStaleError } from '../load-language';
import { Button } from '../widgets/Button';
import { fitContent } from '../widgets/fit-content';
import { Icon } from '../widgets/Icon';
import { ScrollList } from '../widgets/ScrollList';
import { t } from './i18n';
import { isUnreviewed } from './language-label';
import { LanguageName, spokenName } from './LanguageName';
import { settingsGame } from './settings-game';
import { WndDialog } from './WndDialog';
import { HostStack } from './WindowHost';

/** 在地牢里时先存档再停住地牢，存下的档才和画面上的一样。返回放开的办法。 */
function hold(inGame: boolean): () => void {
  const game = inGame ? settingsGame() : null;
  if (game !== null) {
    GameInput.save();
    game.setFrozen(true);
  }
  return () => {
    game?.setFrozen(false);
  };
}

/** 正在换成哪种语言。switching 是下载完了，取消不了。 */
interface Loading {
  readonly code: LanguageCode;
  readonly switching: boolean;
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
  const [loading, setLoading] = createSignal<Loading | null>(null);
  const noteId = createUniqueId();
  const reasonId = createUniqueId();
  const stack = useContext(HostStack);
  let abort: AbortController | null = null;
  let list: HTMLDivElement | undefined;
  onSettled(() => (list === undefined ? undefined : fitContent(list)));
  // 焦点放在正在用的语言上。等窗口打开以后再放：打开时浏览器会把焦点放到第一个能聚焦的地方。
  onSettled(() => {
    queueMicrotask(() => {
      list?.querySelector<HTMLElement>('.pd-highlighted')?.focus();
    });
  });
  // 列表被别的代码收掉时不再下载。
  onCleanup(() => abort?.abort());

  // 读屏软件念的话。
  const loadingText = () => {
    const now = loading();
    return now === null ? '' : `${LANGUAGES[now.code].name} ${t('WndLicenses.loading')}`;
  };
  const focusChoice = (code: LanguageCode) => {
    flush();
    list?.querySelector<HTMLElement>(`[lang="${code}"]`)?.closest('button')?.focus();
  };
  // 在列表上面开一个窗口说明为什么没换成。按返回键、点外面和「不换语言」一样。
  const showFailure = (code: LanguageCode, error: unknown) => {
    if (stack === null) {
      return;
    }
    const { name } = LANGUAGES[code];
    const stale = error instanceof LanguageStaleError;
    const reason = () => {
      if (stale) {
        return uiText('Language.refresh');
      }
      return error instanceof SwitchSaveError
        ? t('Language.saveFailed')
        : uiText('Language.connectionFailed', { name });
    };
    const key: number = stack.open({
      label: name,
      describedBy: reasonId,
      content: () => (
        <WndDialog
          title={name}
          text={reason()}
          textId={reasonId}
          options={[
            { label: stale ? t('Language.reload') : uiText('Language.retry'), enabled: true },
            { label: t('Language.keep'), enabled: true },
          ]}
          onOption={(index) => {
            stack.close(key);
            if (index !== 0) {
              return;
            }
            if (stale) {
              // 刷新以前再存一次，下载期间走的路才不会退回去；地牢一直停到页面刷新。
              hold(props.inGame);
              void reloadPage();
            } else {
              choose(code);
            }
          }}
        />
      ),
    });
  };
  const choose = (code: LanguageCode) => {
    if (loading() !== null) {
      return;
    }
    if (code === wantedLanguage()) {
      props.onBack();
      return;
    }
    const controller = new AbortController();
    abort = controller;
    const letClose = stack?.keepOpen();
    setLoading({ code, switching: false });
    const { inGame } = props;
    const finish = () => {
      letClose?.();
      setLoading(null);
      focusChoice(code);
    };
    switchLanguage(code, {
      hold: () => hold(inGame),
      signal: controller.signal,
      downloaded: () => {
        setLoading({ code, switching: true });
      },
    }).then(finish, (error: unknown) => {
      console.error(error);
      finish();
      showFailure(code, error);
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
                  disabled={loading() !== null && loading()?.code !== code}
                  busy={loading()?.code === code}
                  label={spokenName(code, percent)}
                  describedBy={isUnreviewed(code) ? noteId : undefined}
                  onClick={() => {
                    choose(code);
                  }}
                  adornment={
                    <Show when={loading()?.code === code}>
                      <span class="pd-languages-busy" aria-hidden="true">
                        <Icon rect={Icons.BUSY} />
                      </span>
                    </Show>
                  }
                >
                  <LanguageName code={code} percent={percent} />
                  <Show when={isUnreviewed(code)}>
                    {/* 星号放在 <bdi> 外面，跟着界面的方向排在名字后面。U+2060 让它不单独换到下一行。
                        读屏软件不念星号，念按钮的说明，也就是列表最后那一句。 */}
                    <span class="pd-language-name" aria-hidden="true">
                      {'\u2060*'}
                    </span>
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
          {/* 这一行一直在，里面的字变了读屏软件才会念。 */}
          <p class="pd-visually-hidden" role="status">
            {loadingText()}
          </p>
        </div>
      </ScrollList>
      <Button
        disabled={loading()?.switching === true}
        onClick={() => {
          if (loading() === null) {
            props.onBack();
          } else {
            abort?.abort();
          }
        }}
      >
        {loading() === null ? props.backText : t('Language.cancel')}
      </Button>
    </>
  );
}
