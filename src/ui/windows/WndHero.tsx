// 对应 [WndHero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndHero.java#WndHero,TXT_STATS,TXT_BUFFS,StatsTab,TXT_CATALOGUS,TXT_JOURNAL,BuffsTab,buffSlot)。
// 打开时 frame 给 'tab-set'。内容是打开那一刻的样子。

import type { BuffView } from '@logic/queries/hud';
import type { HeroSheetView } from '@logic/queries/windows';
import { createSignal, For, Show } from 'solid-js';
import { Button } from '../widgets/Button';
import { Icon } from '../widgets/Icon';
import { IconTitle } from '../widgets/IconTitle';
import { Tabs } from '../widgets/Tabs';
import { heroStats, largeBuffRect } from './info-layout';
import './windows.css';

export function WndHero(props: {
  sheet: HeroSheetView;
  buffs: readonly BuffView[];
  onCatalogue: () => void;
  onJournal: () => void;
}) {
  const [tab, setTab] = createSignal(0);
  return (
    <Tabs
      label="Hero"
      tabs={[{ label: 'Stats' }, { label: 'Buffs' }]}
      selected={tab()}
      onSelect={setTab}
    >
      <Show
        when={tab() === 0}
        fallback={
          <ul class="pd-rows">
            <For each={props.buffs}>
              {(buff) => (
                <li>
                  <Icon rect={largeBuffRect(buff.icon)} />
                  {buff.name}
                </li>
              )}
            </For>
          </ul>
        }
      >
        <IconTitle title={props.sheet.title} />
        <div class="pd-actions">
          <Button
            onClick={() => {
              props.onCatalogue();
            }}
          >
            Catalogus
          </Button>
          <Button
            onClick={() => {
              props.onJournal();
            }}
          >
            Journal
          </Button>
        </div>
        <For each={heroStats(props.sheet)}>
          {(group) => (
            <dl class="pd-hero-stats">
              <For each={group}>
                {([label, value]) => (
                  <>
                    <dt>{label}</dt>
                    <dd>{value}</dd>
                  </>
                )}
              </For>
            </dl>
          )}
        </For>
      </Show>
    </Tabs>
  );
}
