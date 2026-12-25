// 第二页：操作。点地图会怎样、三种输入各怎样做、瞄准、停下和接着走、拖动缩放、游戏里没有的。新写的。

import { t as hud } from '@ui/hud/i18n';
import type { JSX } from '@solidjs/web';
import { PageLink } from '../components/links';
import { List } from '../components/List';
import { Section } from '../components/sections';
import { Table } from '../components/Table';
import { usePage } from '../core/page-context';
import type { InterfaceData } from './collect';
import { OPERATIONS } from './operations';

const TAP = ['pot', 'char', 'heap', 'door', 'stairs', 'else'] as const;
const NOT_AVAILABLE = ['bossBar', 'turns', 'minimap', 'keys', 'tooltips', 'scrollback'] as const;

// 一种输入方式的操作表。
function Operations(props: { data: InterfaceData; name: keyof typeof OPERATIONS }) {
  const ctx = usePage();
  const { name } = props;
  return (
    <Section anchor={name} title={ctx.text(`head.${name}`)}>
      <div class="operations">
        <Table
          head={[ctx.text('col.want'), ctx.text('col.how')]}
          rows={OPERATIONS[name].map(([, want, how]) => [
            ctx.text(want),
            ctx.text(how, { n: props.data.longPressSeconds }),
          ])}
        />
      </div>
    </Section>
  );
}

// 一节标题下面几段话。
function Paragraphs(props: { name: string; anchor: string; items: readonly JSX.Element[] }) {
  const ctx = usePage();
  return (
    <Section anchor={props.anchor} title={ctx.text(props.name)}>
      {props.items.map((one) => (
        <p>{one}</p>
      ))}
    </Section>
  );
}

export function ControlsPage(props: { data: InterfaceData }) {
  const ctx = usePage();
  const { data } = props;
  return (
    <>
      <p>{ctx.text('controls.intro')}</p>
      <Section anchor="tap" title={ctx.text('head.tap')}>
        <p>{ctx.text('tap.intro')}</p>
        <ol>
          {TAP.map((one) => (
            <li>{ctx.text(`tap.${one}`)}</li>
          ))}
        </ol>
        <p>{ctx.text('tap.busy')}</p>
      </Section>
      <Operations data={data} name="gestures" />
      <Operations data={data} name="mouse" />
      <Operations data={data} name="keyboard" />
      <p>{ctx.text('closableWhere')}</p>
      <p>{ctx.text('longPressWhere')}</p>
      <p>{ctx.text('android')}</p>
      <Paragraphs
        name="head.aiming"
        anchor="aiming"
        items={[
          ctx.text('aiming.first'),
          ctx.text('aiming.second'),
          ctx.text('aiming.which'),
          ctx.text('aiming.cancel'),
        ]}
      />
      <Paragraphs
        name="head.stopping"
        anchor="stopping"
        items={[
          ctx.text('stopping.text', { button: hud('ResumeButton.resume') }),
          ctx.text('stopping.rest', { button: hud('Toolbar.wait') }),
          ctx.text('stopping.windows'),
        ]}
      />
      <Paragraphs name="head.camera" anchor="camera" items={[ctx.text('camera.text')]} />
      <Section anchor="not-available" title={ctx.text('head.notAvailable')}>
        <List items={NOT_AVAILABLE.map((one) => ctx.text(`no.${one}`))} />
      </Section>
      <p>{ctx.text('next.controls', { page: <PageLink page="interface/windows" /> })}</p>
    </>
  );
}
