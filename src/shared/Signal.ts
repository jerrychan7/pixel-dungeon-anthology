// 对应 [Signal.java](/pd.ignore/original/PD-classes/com/watabou/utils/Signal.java#Signal,listeners,canceled,stackMode,add,remove,removeAll,replace,numListeners,dispatch,cancel,Listener,onSignal)。

export interface Listener<T> {
  onSignal(t: T): void;
}

export class Signal<T> {
  private readonly listeners: Listener<T>[] = [];
  private readonly stackMode: boolean;
  private canceled = false;

  constructor(stackMode = false) {
    this.stackMode = stackMode;
  }

  add(listener: Listener<T>): void {
    if (this.listeners.includes(listener)) {
      return;
    }
    if (this.stackMode) {
      this.listeners.unshift(listener);
    } else {
      this.listeners.push(listener);
    }
  }

  remove(listener: Listener<T>): void {
    const index = this.listeners.indexOf(listener);
    if (index !== -1) {
      this.listeners.splice(index, 1);
    }
  }

  removeAll(): void {
    this.listeners.splice(0, this.listeners.length);
  }

  replace(listener: Listener<T>): void {
    this.removeAll();
    this.add(listener);
  }

  numListeners(): number {
    return this.listeners.length;
  }

  dispatch(t: T): void {
    const snapshot = [...this.listeners];
    this.canceled = false;
    for (const listener of snapshot) {
      if (!this.listeners.includes(listener)) {
        continue;
      }
      listener.onSignal(t);
      if (this.isCanceled()) {
        return;
      }
    }
  }

  cancel(): void {
    this.canceled = true;
  }

  private isCanceled(): boolean {
    return this.canceled;
  }
}
