// 打开排行榜里的一局。读这一局会盖掉现在的游戏数据，排行榜页在地牢之外，没有影响。
// 对应 [WndRanking.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndRanking.java#TXT_ERROR,thread,error,update,onClick:372-374)
// 对应 [RankingsScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/RankingsScene.java#TXT_NO_INFO,onClick)。

import { t } from '@ui/pages/i18n';
import { t as windowText } from '@ui/windows/i18n';
import { GameInput } from '@logic/GameInput';
import { GameQueries } from '@logic/GameQueries';
import type { ItemRef } from '@logic/GameEvent';
import type { ItemDetails } from '@logic/queries/item-view';
import type { JSX } from '@solidjs/web';
import { WndBadge } from '../windows/WndBadge';
import { WndChallenges } from '../windows/WndChallenges';
import { WndError } from '../windows/WndError';
import { WndItem } from '../windows/WndItem';
import { WndRanking } from '../windows/WndRanking';
import type { WindowStack } from '../windows/window-stack';

type Stack = WindowStack<() => JSX.Element>;

function openError(stack: Stack, message: string): void {
  stack.open({
    label: windowText('WndError.title'),
    content: () => <WndError message={message} />,
  });
}

function load(gameFile: string) {
  const ranking = GameInput.openRanking(gameFile);
  const items = new Map<ItemRef, ItemDetails>();
  for (const ref of [...ranking.equipment, ...ranking.quickslots]) {
    const details = GameQueries.itemDetails(ref);
    if (details !== null) {
      items.set(ref, details);
    }
  }
  return { ranking, items, badges: GameQueries.badges('local') };
}

export function openRanking(stack: Stack, gameFile: string): void {
  if (gameFile === '') {
    openError(stack, t('RankingsScene.noInfo'));
    return;
  }
  let loaded: ReturnType<typeof load>;
  try {
    loaded = load(gameFile);
  } catch (error) {
    console.error(error);
    openError(stack, windowText('WndRanking.error'));
    return;
  }
  const { ranking, items, badges } = loaded;
  stack.open({
    label: windowText('WndRanking.label'),
    frame: 'tab-set',
    content: () => (
      <WndRanking
        ranking={ranking}
        items={items}
        badges={badges}
        onChallenges={() => {
          stack.open({
            label: windowText('WndRanking.challenges'),
            content: () => <WndChallenges checked={ranking.challenges} />,
          });
        }}
        onItem={(details) => {
          stack.open({ label: details.title, content: () => <WndItem details={details} /> });
        }}
        onBadge={(badge) => {
          stack.open({
            label: badge.description,
            content: () => <WndBadge image={badge.image} description={badge.description} />,
          });
        }}
      />
    ),
  });
}
