// 攻击按钮上的怪物小图，没有图时写种类名。新写的。

import { Show } from 'solid-js';
import { HudSprite } from './hud-sprite';
import { mobFrame, type SheetSize } from './mob-frame';

export function MobPortrait(props: {
  kind: string;
  sheetSize: (name: string) => SheetSize | undefined;
}) {
  return (
    <Show when={mobFrame(props.kind, props.sheetSize)} fallback={props.kind.replace(/Sprite$/, '')}>
      {(frame) => <HudSprite {...frame()} />}
    </Show>
  );
}
