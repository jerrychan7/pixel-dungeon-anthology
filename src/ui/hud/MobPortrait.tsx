// 攻击按钮上的怪物小图，没有图时写种类名。新写的。

import type { HeroClass } from '@logic/actors/hero/HeroClass';
import type { CharLook } from '@logic/GameEvent';
import { Show } from 'solid-js';
import { HudSprite } from './hud-sprite';
import { mobFrame, type SheetSize } from './mob-frame';

export function MobPortrait(props: {
  look: CharLook;
  /** 镜像分身画这个职业的图 */
  heroClass: HeroClass;
  sheetSize: (name: string) => SheetSize | undefined;
}) {
  return (
    <Show
      when={mobFrame(props.look, props.heroClass, props.sheetSize)}
      fallback={props.look.kind.replace(/Sprite$/, '')}
    >
      {(frame) => <HudSprite {...frame()} />}
    </Show>
  );
}
