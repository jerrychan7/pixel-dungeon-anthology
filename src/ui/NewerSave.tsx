// 存档是比现在的代码新的版本写的时显示的窗口，只能刷新页面。新写的。
// 显示它时页面上别的东西全部拆掉（见 App.tsx），没有能操作的游戏页面、快捷键和窗口。
// 为什么这样做见 [格式版本号](/docs/research/original/dungeon-and-badges.md#格式版本号)。

import { reloadForNewVersion } from '@platform/refresh';
import { createSignal, onSettled, Show } from 'solid-js';
import { appSettings } from './app-settings';
import { music } from './audio';
import { BusyIndicator } from './hud/BusyIndicator';
import { t } from './i18n';
import { fitPageScale } from './page-scale';
import { Button } from './widgets/Button';
import './newer-save.css';
import './widgets/widgets.css';

export function NewerSave(props: {
  /** 载入外框图和字体。载好以前、载不到时用系统字体和纯色边框。 */
  loadLook: () => Promise<void>;
}) {
  let dialog!: HTMLDialogElement;
  const [busy, setBusy] = createSignal(false);
  // 图片载好没有。忙碌图标要从图片里切，载好以前用进度条。
  const [looks, setLooks] = createSignal(false);
  const focus = (): void => {
    dialog.querySelector('button')?.focus();
  };

  onSettled(() => {
    const fit = (): void => {
      fitPageScale(appSettings.scaleUp());
    };
    // 返回手势发来的 Esc 也在这里拦下。Tab 不让焦点离开按钮。
    const keys = (event: KeyboardEvent): void => {
      if (event.key === 'Escape' || event.key === 'Tab') {
        event.preventDefault();
        event.stopImmediatePropagation();
        focus();
      }
    };
    // 标题页或地牢的曲子停掉。短声音都不循环播放，不用管。
    music.mute();
    window.addEventListener('keydown', keys, true);
    dialog.showModal();
    focus();
    props
      .loadLook()
      .then(() => {
        setLooks(true);
        fit();
        window.addEventListener('resize', fit);
      })
      .catch((error: unknown) => {
        console.error(error);
      });
    return () => {
      window.removeEventListener('keydown', keys, true);
      window.removeEventListener('resize', fit);
    };
  });

  const refresh = (): void => {
    if (busy()) {
      return;
    }
    setBusy(true);
    void reloadForNewVersion(navigator.serviceWorker, () => {
      window.location.reload();
    });
  };

  return (
    <dialog
      class="pd-newer"
      role="alertdialog"
      aria-labelledby="pd-newer-text"
      closedby="none"
      ref={(element) => {
        dialog = element;
      }}
      onCancel={(event) => {
        event.preventDefault();
      }}
      // 浏览器不认 closedby 时，连按两次 Esc 会不经 cancel 直接关掉。
      onClose={() => {
        dialog.showModal();
        focus();
      }}
      // 点在按钮以外的地方时焦点留在按钮上。
      onMouseDown={(event) => {
        event.preventDefault();
        focus();
      }}
    >
      <div class="pd-newer-frame frame--window">
        <p class="pd-newer-text" id="pd-newer-text">
          {t('App.newerSave')}
        </p>
        <Button onClick={refresh} busy={busy()}>
          {t('App.refresh')}
        </Button>
        {/* 查新版本、等它启用可能要几十秒。 */}
        <Show when={busy()}>
          <Show when={looks()} fallback={<progress aria-hidden="true" />}>
            <BusyIndicator />
          </Show>
        </Show>
      </div>
    </dialog>
  );
}
