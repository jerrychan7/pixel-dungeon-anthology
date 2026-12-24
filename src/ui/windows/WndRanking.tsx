// 排行榜里打开的一局：数据、物品、徽章三页。数据由打开它的地方读好交进来。打开时 frame 给 'tab-set'。
// 原版读文件时转圈；这里读写是同步的。
// 对应 [WndRanking.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndRanking.java#WndRanking,TXT_STATS,TXT_ITEMS,TXT_BADGES,WIDTH,HEIGHT,TAB_WIDTH,createControls,RankingTab,page,select,StatsTab,GAP,TXT_TITLE,TXT_CHALLENGES,TXT_HEALTH,TXT_STR,TXT_DURATION,TXT_DEPTH,TXT_ENEMIES,TXT_GOLD,TXT_FOOD,TXT_ALCHEMY,TXT_ANKHS,statSlot,ItemsTab,count,pos,addItem,getQuickslot,BadgesTab,ItemButton,SIZE,item,slot,bg,createChildren:340-349,layout:352-359,onClick:372-374,LabelledItemButton,name,createChildren:385-390,layout:393-410)。
// 对应 [WndRanking.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndRanking.java#onTouchDown,onTouchUp)。

import { capitalizeShown, upperShown } from '@shared/i18n';
import { t } from '@ui/windows/i18n';
import { Assets } from '@content/Assets';
import type { RankingView } from '@logic/GameInput';
import type { ItemRef } from '@logic/GameEvent';
import type { ItemDetails } from '@logic/queries/item-view';
import type { BadgeView } from '@logic/queries/records';
import { createSignal, For, Match, Show, Switch } from 'solid-js';
import { avatarFrame } from '../hud/hud-data';
import { HudSprite } from '../hud/hud-sprite';
import { rankingItemRows, statGroups } from '../pages/page-data';
import { Button } from '../widgets/Button';
import { IconTitle } from '../widgets/IconTitle';
import { Isolated } from '../widgets/Isolated';
import { ItemSlot } from '../widgets/ItemSlot';
import { Tabs } from '../widgets/Tabs';
import { BadgesList } from './BadgesList';
import { WindowSize } from './WindowSize';
import './windows.css';

const tabs = () => [
  { label: t('WndRanking.stats') },
  { label: t('WndRanking.items') },
  { label: t('WndRanking.badges') },
];

export function WndRanking(props: {
  ranking: RankingView;
  /** 这一局身上和快捷栏里的物品 */
  items: ReadonlyMap<ItemRef, ItemDetails>;
  badges: readonly BadgeView[];
  onChallenges: () => void;
  onItem: (details: ItemDetails) => void;
  onBadge: (badge: BadgeView) => void;
}) {
  const [selected, setSelected] = createSignal(0);
  const rows = () => rankingItemRows(props.ranking.equipment, props.ranking.quickslots);
  const slot = (ref: ItemRef) => (
    <Show when={props.items.get(ref)}>
      {(details) => (
        <ItemSlot
          click="tab"
          // 原版这一页的格子只按诅咒、未鉴定变底色。
          item={{ ...details().item, equipped: false, durability: null }}
          onClick={() => {
            props.onItem(details());
          }}
        />
      )}
    </Show>
  );
  return (
    <Tabs
      label={t('WndRanking.label')}
      tabs={tabs()}
      tabWidth={40}
      selected={selected()}
      onSelect={setSelected}
    >
      <WindowSize of="WndRanking" />
      <div class="pd-ranking">
        <Switch>
          <Match when={selected() === 0}>
            <IconTitle
              icon={
                <HudSprite
                  sheet={Assets[props.ranking.heroClass]}
                  size={[256, 128]}
                  {...avatarFrame(props.ranking.tier)}
                />
              }
              title={upperShown(
                t('WndRanking.levelTitle', {
                  level: props.ranking.level,
                  className: props.ranking.className,
                }),
              )}
            />
            <Show when={props.ranking.challenges > 0}>
              <div>
                <Button
                  onClick={() => {
                    props.onChallenges();
                  }}
                >
                  {t('WndRanking.challenges')}
                </Button>
              </div>
            </Show>
            <For each={statGroups(props.ranking)}>
              {(group) => (
                <dl class="pd-ranking-stats">
                  <For each={group}>
                    {(row) => (
                      <>
                        <dt>{row.label}</dt>
                        <dd>
                          <bdi dir="ltr">{row.value}</bdi>
                        </dd>
                      </>
                    )}
                  </For>
                </dl>
              )}
            </For>
          </Match>
          <Match when={selected() === 1}>
            <For each={rows().labelled}>
              {(ref) => (
                <div class="pd-ranking-item">
                  {slot(ref)}
                  <span>
                    <Isolated text={capitalizeShown(props.items.get(ref)?.item.plainName ?? '')} />
                  </span>
                </div>
              )}
            </For>
            <Show when={rows().compact.length > 0}>
              <div class="pd-ranking-item">
                <For each={rows().compact}>{(ref) => slot(ref)}</For>
              </div>
            </Show>
          </Match>
          <Match when={selected() === 2}>
            <BadgesList
              badges={props.badges}
              onSelect={(badge) => {
                props.onBadge(badge);
              }}
            />
          </Match>
        </Switch>
      </div>
    </Tabs>
  );
}
