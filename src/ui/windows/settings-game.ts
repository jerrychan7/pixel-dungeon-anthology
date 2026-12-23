// 正在地牢里时，设置窗口要对画面和逻辑做的事。地牢场景建好时登记，离开地牢时撤掉。
// 菜单有登记时才有「Settings」按钮。新写的。

export interface SettingsGame {
  /** 主镜头现在的倍数 */
  zoom(): number;
  minZoom(): number;
  maxZoom(): number;
  defaultZoom(): number;
  setZoom(value: number): void;
  setBrightness(on: boolean): void;
  secondQuickslot(): boolean;
  setSecondQuickslot(shown: boolean): void;
  /** true 时地牢停住：不推进，点格子和按键都不起作用。 */
  setFrozen(on: boolean): void;
}

let current: SettingsGame | null = null;

export function setSettingsGame(game: SettingsGame | null): void {
  current = game;
}

export function settingsGame(): SettingsGame | null {
  return current;
}
