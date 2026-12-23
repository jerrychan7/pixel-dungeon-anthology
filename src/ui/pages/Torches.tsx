// 标题页的两个火把：平时是一块画着粒子火焰的小画布；系统开了「减少动态效果」，或者画布画不起来时，是静止的图。新写的。

import { Assets } from '@content/Assets';
import { gridRect } from '@content/sheets';
import { TORCH_AREA, TORCHES } from '@render/scenes/TitleTorches';
import type { ImageStore } from '@render/textures/ImageStore';
import { createSignal, For, onSettled, Show } from 'solid-js';
import { Icon } from '../widgets/Icon';
import { startTorches } from './torch-canvas';

// 每次都用同一块画布，和地牢页一样。
const canvas = document.createElement('canvas');
canvas.className = 'pd-torch-canvas';
canvas.setAttribute('aria-hidden', 'true');

const px = (n: number) => `calc(var(--px) * ${n})`;
const frame = (index: number) => gridRect(Assets.FIREBALL, 32, index);

function Flames(props: { images: ImageStore<ImageBitmap>; onFail: () => void }) {
  let host: HTMLSpanElement | undefined;

  onSettled(() => {
    host?.append(canvas);
    const fail = (error: unknown) => {
      console.error(error);
      props.onFail();
    };
    let stop: (() => void) | undefined;
    try {
      stop = startTorches({ canvas, images: props.images, onError: fail });
    } catch (error) {
      // 这里还在 onSettled 里面，马上改信号会拆掉自己。
      queueMicrotask(() => {
        fail(error);
      });
    }
    return () => {
      stop?.();
      canvas.remove();
    };
  });

  return (
    <span
      class="pd-torches"
      ref={(element) => {
        host = element;
      }}
      style={{
        left: px(TORCH_AREA.left),
        top: px(TORCH_AREA.top),
        width: px(TORCH_AREA.width),
        height: px(TORCH_AREA.height),
      }}
    />
  );
}

export function Torches(props: { images: ImageStore<ImageBitmap> }) {
  const query = window.matchMedia('(prefers-reduced-motion: reduce)');
  const [reduced, setReduced] = createSignal(query.matches);
  const [failed, setFailed] = createSignal(false);

  onSettled(() => {
    const onChange = () => {
      setReduced(query.matches);
    };
    query.addEventListener('change', onChange);
    return () => {
      query.removeEventListener('change', onChange);
    };
  });

  return (
    <Show
      when={!reduced() && !failed()}
      fallback={
        <For each={TORCHES}>
          {(torch) => (
            <span
              class="pd-torch"
              aria-hidden="true"
              style={{ left: px(torch.x - 16), top: px(torch.y - 16) }}
            >
              <Icon rect={frame(0)} />
              <Icon rect={frame(2)} />
              <Icon rect={frame(1)} />
            </span>
          )}
        </For>
      }
    >
      <Flames
        images={props.images}
        onFail={() => {
          setFailed(true);
        }}
      />
    </Show>
  );
}
