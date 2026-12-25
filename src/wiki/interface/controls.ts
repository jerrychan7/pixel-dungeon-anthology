// 第二页：操作。点地图会怎样、三种输入各怎样做、瞄准、停下和接着走、拖动缩放、游戏里没有的。新写的。

import { t as hud } from '@ui/hud/i18n';
import type { RenderContext } from '../core/category';
import { html, type Html, table } from '../core/html';
import type { InterfaceData } from './collect';
import { OPERATIONS } from './operations';

const TAP = ['pot', 'char', 'heap', 'door', 'stairs', 'else'] as const;
const NOT_AVAILABLE = ['bossBar', 'turns', 'minimap', 'keys', 'tooltips', 'scrollback'] as const;

export function renderControls(data: InterfaceData, ctx: RenderContext): Html {
  const operations = (name: keyof typeof OPERATIONS): Html =>
    html`<section>
      ${ctx.heading(ctx.text(`head.${name}`), name)}
      <div class="operations">
        ${table(
          [ctx.text('col.want'), ctx.text('col.how')],
          OPERATIONS[name].map(([, want, how]) => [
            ctx.text(want),
            ctx.text(how, { n: data.longPressSeconds }),
          ]),
        )}
      </div>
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
    <p>${ctx.text('closableWhere')}</p>
    <p>${ctx.text('longPressWhere')}</p>
    <p>${ctx.text('android')}</p>
    ${paragraphs('head.aiming', 'aiming', [
      ctx.text('aiming.first'),
      ctx.text('aiming.second'),
      ctx.text('aiming.which'),
      ctx.text('aiming.cancel'),
    ])}
    ${paragraphs('head.stopping', 'stopping', [
      ctx.text('stopping.text', { button: hud('ResumeButton.resume') }),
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
