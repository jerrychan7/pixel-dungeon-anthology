// 标题页右上角的退出按钮，回网站首页。原版点了它结束应用。
// 对应 [ExitButton.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/ui/ExitButton.java#onClick) 里在标题页结束应用的部分。
//
// 先等存档写完。等的时候盖一个模态对话框，页面上别的东西点不到，按键盘和返回键也没有作用；
// 过一小会儿还没写完，它才变暗并显示转动的图标。写不成时开窗口问玩家留下还是仍然离开。

import { Icons } from '@content/Icons';
import { t as hudText } from '@ui/hud/i18n';
import { t as uiText } from '@ui/i18n';
import { t } from '@ui/pages/i18n';
import { t as windowText } from '@ui/windows/i18n';
import type { JSX } from '@solidjs/web';
import { createSignal, onSettled, Show } from 'solid-js';
import { useSaid } from '../language-said';
import { goToHub } from '../leave-site';
import { SAVE_TIMEOUT_MS, savesWritten } from '../save-wait';
import { Icon } from '../widgets/Icon';
import type { WindowStack } from '../windows/window-stack';
import { WndDialog } from '../windows/WndDialog';
import { ExitButton } from './ExitButton';

/** 等了这么久还没写完，才显示正在忙。 */
export const BUSY_DELAY_MS = 300;

function Waiting() {
  const [shown, setShown] = createSignal(false);
  let dialog: HTMLDialogElement | undefined;

  onSettled(() => {
    const element = dialog;
    element?.showModal();
    const timer = setTimeout(() => setShown(true), BUSY_DELAY_MS);
    return () => {
      clearTimeout(timer);
      element?.close();
    };
  });

  return (
    <dialog
      class={['pd-leaving', { 'pd-leaving-shown': shown() }]}
      aria-label={hudText('BusyIndicator.busy')}
      closedby="none"
      ref={(element) => {
        dialog = element;
      }}
      onCancel={(event) => {
        event.preventDefault();
      }}
    >
      <Show when={shown()}>
        <Icon rect={Icons.BUSY} class="pd-leaving-busy" />
      </Show>
    </dialog>
  );
}

export function TitleExit(props: { stack: WindowStack<() => JSX.Element> }) {
  const [waiting, setWaiting] = createSignal(false);
  const said = useSaid();
  // 信号要到下一次更新才读得到新值，两次点击挨得很近时靠它认。
  let busy = false;
  let gone = false;
  let stuck: ReturnType<typeof setTimeout> | undefined;

  onSettled(() => () => {
    gone = true;
    clearTimeout(stuck);
  });

  const leave = async (): Promise<void> => {
    const written = await savesWritten();
    if (gone) {
      return;
    }
    if (written) {
      goToHub(false);
      // 跳转被浏览器的停止按钮打断时页面还在，过一阵放开，按钮可以再按。
      stuck = setTimeout(() => {
        busy = false;
        setWaiting(false);
      }, SAVE_TIMEOUT_MS);
      return;
    }
    busy = false;
    setWaiting(false);
    const key = props.stack.open({
      label: windowText('WndError.title'),
      describedBy: 'pd-unsaved-text',
      content: () => (
        <WndDialog
          from="WndError"
          icon={<Icon rect={Icons.WARNING} />}
          title={windowText('WndError.title')}
          text={uiText('App.saveFailed')}
          textId="pd-unsaved-text"
          largeText={true}
          options={[
            { label: t('TitleScene.stay'), enabled: true },
            { label: t('TitleScene.leaveAnyway'), enabled: true },
          ]}
          onOption={(index) => {
            if (index === 0) {
              props.stack.back();
            } else {
              props.stack.close(key);
              goToHub(true);
            }
          }}
        />
      ),
    });
  };

  return (
    <>
      <ExitButton
        label={said(() => t('TitleScene.exit'))}
        onClick={() => {
          if (!busy) {
            busy = true;
            setWaiting(true);
            void leave();
          }
        }}
      />
      <Show when={waiting()}>
        <Waiting />
      </Show>
    </>
  );
}
