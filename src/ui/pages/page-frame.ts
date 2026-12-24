// 地牢以外各页共用的三件事：界面像素的大小、返回键和进页面时的焦点。新写的。
// 返回只接 Esc 和页面上的返回按钮；安卓的返回手势由 back-gesture.ts 换成 Esc。
// 浏览历史里的后退第一版不接。
// 对应 [ExitButton.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/ui/ExitButton.java#onClick) 里返回键回标题页的部分。

import { appSettings } from '../app-settings';
import { fitPageScale } from '../page-scale';

/** 页面的宽和高，单位是原版像素。要在 fitScale 以后调用。 */
export function pageSize(): { readonly width: number; readonly height: number } {
  const px = Number.parseFloat(document.documentElement.style.getPropertyValue('--px')) || 1;
  return { width: window.innerWidth / px, height: window.innerHeight / px };
}

// 界面的像素和这块窗口上画地牢时默认的一样大，设置里开了「放大」时更大。
export function fitScale(onFit?: () => void): () => void {
  const fit = () => {
    fitPageScale(appSettings.scaleUp());
    onFit?.();
  };
  fit();
  window.addEventListener('resize', fit);
  return () => {
    window.removeEventListener('resize', fit);
  };
}

/** Esc 交给 back。按住不放只算一次。 */
export function listenEscape(back: () => void): () => void {
  const onKey = (event: KeyboardEvent) => {
    if (event.key === 'Escape') {
      event.preventDefault();
      if (!event.repeat) {
        back();
      }
    }
  };
  window.addEventListener('keydown', onKey);
  return () => {
    window.removeEventListener('keydown', onKey);
  };
}

/**
 * 进页面时把焦点放到标题上，没有标题时放到第一个按钮上，读屏软件才会播报新页面。
 * 在页面自己开窗口以前调用，窗口关掉以后焦点回到这里。
 */
export function focusPage(): void {
  const page = document.querySelector('.pd-page');
  const target = page?.querySelector<HTMLElement>('h1') ?? page?.querySelector('button');
  if (!target) {
    return;
  }
  if (target.tagName === 'H1') {
    target.tabIndex = -1;
  }
  target.focus({ preventScroll: true });
}
