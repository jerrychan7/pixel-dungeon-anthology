// 第二页：操作。点地图会怎样、三种输入各怎样做、瞄准、停下和接着走、拖动缩放、游戏里没有的。新写的。

import { t as hud } from '@ui/hud/i18n';
import type { RenderContext } from '../core/category';
import { html, type Html, table } from '../core/html';
import type { InterfaceData } from './collect';

/** 每一行的编号和「怎样做」的句子；浏览器里的检查按编号一行一行做一次。 */
export const OPERATIONS = {
  gestures: [
    ['touch-walk', 'want.walk', 'how.tapCell'],
    ['touch-pan', 'want.pan', 'how.dragFinger'],
    ['touch-zoom', 'want.zoom', 'how.pinch'],
    ['touch-hold', 'want.hold', 'how.holdFinger'],
    ['touch-stop', 'want.stop', 'how.tapAnywhere'],
    ['touch-close', 'want.close', 'how.tapOutside'],
    ['touch-menu', 'want.menu', 'how.menuButton'],
    ['touch-bag', 'want.bag', 'how.bagButton'],
  ],
  mouse: [
    ['mouse-walk', 'want.walk', 'how.clickCell'],
    ['mouse-pan', 'want.pan', 'how.dragMouse'],
    ['mouse-zoom', 'want.zoom', 'how.zoomButtons'],
    ['mouse-hold', 'want.hold', 'how.holdMouse'],
    ['mouse-stop', 'want.stop', 'how.clickAnywhere'],
    ['mouse-close', 'want.close', 'how.clickOutside'],
    ['mouse-menu', 'want.menu', 'how.clickMenuButton'],
    ['mouse-bag', 'want.bag', 'how.clickBagButton'],
  ],
  keyboard: [
    ['key-walk', 'want.walk', 'how.noKeys'],
    ['key-zoom', 'want.zoom', 'how.zoomButtons'],
    ['key-hold', 'want.hold', 'how.shiftEnter'],
    ['key-stop', 'want.stop', 'how.esc'],
    ['key-close', 'want.close', 'how.esc'],
    ['key-menu', 'want.menu', 'how.escMenu'],
    ['key-bag', 'want.bag', 'how.menuKey'],
    ['key-focus', 'want.focus', 'how.tab'],
  ],
} as const;

const TAP = ['pot', 'char', 'heap', 'door', 'stairs', 'else'] as const;
const NOT_AVAILABLE = ['bossBar', 'turns', 'minimap', 'keys', 'tooltips', 'scrollback'] as const;

export function renderControls(data: InterfaceData, ctx: RenderContext): Html {
  const operations = (name: keyof typeof OPERATIONS): Html =>
    html`<section>
      ${ctx.heading(ctx.text(`head.${name}`), name)}
      ${table(
        [ctx.text('col.want'), ctx.text('col.how')],
        OPERATIONS[name].map(([, want, how]) => [
          ctx.text(want),
          ctx.text(how, { n: data.longPressSeconds }),
        ]),
      )}
    </section>`;
  const paragraphs = (name: string, anchor: string, keys: readonly Html[]): Html =>
    html`<section>
      ${ctx.heading(ctx.text(name), anchor)} ${keys.map((one) => html`<p>${one}</p>`)}
    </section>`;
  return html`<p>${ctx.text('controls.intro')}</p>
    <section>
      ${ctx.heading(ctx.text('head.tap'), 'tap')}
      <p>${ctx.text('tap.intro')}</p>
      <ol>
        ${TAP.map((one) => html`<li>${ctx.text(`tap.${one}`)}</li>`)}
      </ol>
      <p>${ctx.text('tap.busy')}</p>
    </section>
    ${operations('gestures')} ${operations('mouse')} ${operations('keyboard')}
    <p>${ctx.text('longPressWhere')}</p>
    <p>${ctx.text('android')}</p>
    ${paragraphs('head.aiming', 'aiming', [
      ctx.text('aiming.first'),
      ctx.text('aiming.second'),
      ctx.text('aiming.which'),
      ctx.text('aiming.cancel'),
    ])}
    ${paragraphs('head.stopping', 'stopping', [
      ctx.text('stopping.text'),
      ctx.text('stopping.rest', { button: hud('Toolbar.wait') }),
      ctx.text('stopping.windows'),
    ])}
    ${paragraphs('head.camera', 'camera', [ctx.text('camera.text')])}
    <section>
      ${ctx.heading(ctx.text('head.notAvailable'), 'not-available')}
      <ul>
        ${NOT_AVAILABLE.map((one) => html`<li>${ctx.text(`no.${one}`)}</li>`)}
      </ul>
    </section>
    <p>${ctx.text('next.controls', { page: ctx.pageLink('interface/windows') })}</p>`;
}
