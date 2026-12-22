// 显存里东西的缓存：什么时候要重新上传，什么时候删掉。不碰 WebGL。

/** 已经在显存里的贴图记着的几个数。version 只有 pixels 贴图才有意义，别的是 0。 */
export interface UploadedState {
  readonly width: number;
  readonly height: number;
  readonly version: number;
}

/**
 * 这张贴图这次要做什么：create 是还没有或者尺寸变了，重新分配并上传；update 是内容变了，整张重传；
 * keep 是什么也不做。
 */
export function uploadAction(
  uploaded: UploadedState | undefined,
  wanted: UploadedState,
): 'create' | 'update' | 'keep' {
  if (
    uploaded === undefined ||
    uploaded.width !== wanted.width ||
    uploaded.height !== wanted.height
  ) {
    return 'create';
  }
  return uploaded.version === wanted.version ? 'keep' : 'update';
}

/**
 * 很久没用到的项删掉，下次用到时重新建。贴图和地图换一层就换一批对象，不删的话显存一直涨。
 */
export class ExpiringCache<K, V> {
  private readonly entries = new Map<K, { value: V; used: number }>();
  private frame = 0;
  private readonly lifetime: number;
  private readonly release: (value: V) => void;

  /** 超过 lifetime 帧没有用到的项，在之后的某一帧结束时用 release 删掉。 */
  constructor(lifetime: number, release: (value: V) => void) {
    this.lifetime = lifetime;
    this.release = release;
  }

  get(key: K): V | undefined {
    const entry = this.entries.get(key);
    if (entry === undefined) {
      return undefined;
    }
    entry.used = this.frame;
    return entry.value;
  }

  set(key: K, value: V): void {
    const old = this.entries.get(key);
    if (old !== undefined && old.value !== value) {
      this.release(old.value);
    }
    this.entries.set(key, { value, used: this.frame });
  }

  /** 一帧结束时调用。每过 lifetime 帧清一次。 */
  tick(): void {
    this.frame += 1;
    if (this.frame % this.lifetime !== 0) {
      return;
    }
    for (const [key, entry] of this.entries) {
      if (this.frame - entry.used > this.lifetime) {
        this.entries.delete(key);
        this.release(entry.value);
      }
    }
  }

  /** release 是 true 时逐个删掉再清空；上下文丢失以后那些东西已经没有了，传 false 直接忘掉。 */
  clear(release: boolean): void {
    if (release) {
      for (const { value } of this.entries.values()) {
        this.release(value);
      }
    }
    this.entries.clear();
  }
}
