// 对应 [WndHero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndHero.java#WndHero,TXT_STATS,TXT_BUFFS,StatsTab,TXT_CATALOGUS,TXT_JOURNAL,BuffsTab,buffSlot)。
// 打开时 frame 给 'tab-set'。内容是打开那一刻的样子。
// 对应 [WndHero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndHero.java#stats,buffs,icons,film)。

import { t } from '@ui/windows/i18n';
import type { BuffView } from '@logic/queries/hud';
import type { HeroSheetView } from '@logic/queries/windows';
import { createSignal, For } from 'solid-js';
import { Button } from '../widgets/Button';
import { Icon } from '../widgets/Icon';
import { IconTitle } from '../widgets/IconTitle';
import { TabPage, TabPages } from '../widgets/TabPages';
import { Tabs } from '../widgets/Tabs';
import { heroStats, largeBuffRect } from './info-layout';
import { WindowSize } from './WindowSize';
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
      label={t('WndHero.hero')}
      tabs={[{ label: t('WndHero.stats') }, { label: t('WndHero.buffs') }]}
      tabWidth={40}
      selected={tab()}
      onSelect={setTab}
    >
      <WindowSize of="WndHero" />
      <TabPages>
        <TabPage shown={tab() === 0}>
          <IconTitle title={props.sheet.title} />
          <div class="pd-actions">
            <Button
              onClick={() => {
                props.onCatalogue();
              }}
            >
              {t('WndHero.catalogus')}
            </Button>
            <Button
              onClick={() => {
                props.onJournal();
              }}
            >
              {t('WndHero.journal')}
            </Button>
          </div>
          <For each={heroStats(props.sheet)}>
            {(group) => (
              <dl class="pd-hero-stats">
                <For each={group}>
                  {([label, value]) => (
                    <>
                      <dt>{label}</dt>
                      <dd>
                        <bdi dir="ltr">{value}</bdi>
                      </dd>
                    </>
                  )}
                </For>
              </dl>
            )}
          </For>
        </TabPage>
        <TabPage shown={tab() === 1}>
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
        </TabPage>
      </TabPages>
    </Tabs>
  );
}
