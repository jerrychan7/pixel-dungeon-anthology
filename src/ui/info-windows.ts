// 界面自己打开、只显示内容的窗口：英雄、图鉴、日志簿和查看一格。开之前要做的事在 game-session.ts。
// 对应 [WndHero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndHero.java#StatsTab)、
// 对应 [WndCatalogus.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndCatalogus.java#onClick:190-197)、
// 对应 [Toolbar.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/ui/Toolbar.java#informer)。
// 1.9.2a 的改动见 [WndCatalogus.java](/pd.ignore/pixel-dungeon-gdx/core/src/com/watabou/pixeldungeon/windows/WndCatalogus.java#onClick)、[WndItem.java](/pd.ignore/pixel-dungeon-gdx/core/src/com/watabou/pixeldungeon/windows/WndItem.java#WndItem)：
// 图鉴里点身上有的种类，开的是带动作按钮的物品窗口。

import { t as windowText } from '@ui/windows/i18n';
import type { GameInput } from '@logic/GameInput';
import type { GameQueries } from '@logic/GameQueries';
import type { ItemRef } from '@logic/GameEvent';
import type { CatalogueEntry } from '@logic/queries/windows';
import type { WindowData } from './game-session';
import type { WindowSpec, WindowStack } from './windows/window-stack';

export interface InfoDeps<C> {
  readonly queries: Pick<
    typeof GameQueries,
    'describeCell' | 'heroSheet' | 'heroBuffs' | 'catalogue' | 'journal' | 'itemDetails' | 'hud'
  >;
  readonly input: Pick<GameInput, 'useItem'>;
  readonly content: (data: WindowData) => C;
}

export function createInfoWindows<C>(stack: WindowStack<C>, deps: InfoDeps<C>) {
  const { queries } = deps;
  const open = (label: string, data: WindowData, frame?: WindowSpec<C>['frame']): number =>
    stack.open({
      label,
      content: deps.content(data),
      ...(frame === undefined ? {} : { frame }),
    });

  // 身上有这种物品时开它的物品窗口；点了动作，物品窗口和图鉴一起收起，再用物品。
  const heldItem = (ref: ItemRef, catalogueKey: number): boolean => {
    const details = queries.itemDetails(ref);
    if (details === null) {
      return false;
    }
    const itemKey: number = open(details.title, {
      kind: 'item',
      details,
      onAction: (action) => {
        // 走远路、长时间休息时英雄没准备好，useItem 什么也不做。这时两个窗口都留着，不让点击没了下文。
        if (queries.hud().ready && stack.close(itemKey) && stack.close(catalogueKey)) {
          deps.input.useItem(ref, action);
        }
      },
    });
    return true;
  };

  const catalogueItem = (entry: CatalogueEntry, catalogueKey: number): void => {
    if (entry.held !== null && heldItem(entry.held.ref, catalogueKey)) {
      return;
    }
    const { details } = entry;
    if (details !== null) {
      open(details.title, {
        kind: 'itemInfo',
        look: { image: entry.image, glowing: null },
        title: details.title,
        titleTone: 'normal',
        text: details.info,
        subject: details.subject,
      });
    }
  };

  const catalogue = (): void => {
    const key: number = open(
      windowText('WndCatalogus.title'),
      {
        kind: 'catalogue',
        potions: queries.catalogue('potions'),
        scrolls: queries.catalogue('scrolls'),
        onSelect: (entry) => {
          catalogueItem(entry, key);
        },
      },
      'tab-set',
    );
  };

  const hero = (): void => {
    let key = 0;
    // 点图鉴或日志簿，先关自己，再打开那个窗口。
    const then = (run: () => void) => () => {
      if (stack.close(key)) {
        run();
      }
    };
    key = open(
      windowText('WndHero.hero'),
      {
        kind: 'hero',
        sheet: queries.heroSheet(),
        buffs: queries.heroBuffs(),
        onCatalogue: then(catalogue),
        onJournal: then(() => {
          open(windowText('WndJournal.title'), { kind: 'journal', entries: queries.journal() });
        }),
      },
      'tab-set',
    );
  };

  const examine = (cell: number): void => {
    const view = queries.describeCell(cell);
    if (view.kind === 'hero') {
      hero();
    } else if (view.kind === 'unknown') {
      open(view.text, { kind: 'message', text: view.text });
    } else if (view.kind === 'terrain') {
      open(view.title, { kind: 'cellInfo', view });
    } else if (view.kind === 'mob') {
      open(view.title, { kind: 'mobInfo', view });
    } else if (view.kind === 'plant') {
      open(view.title, { kind: 'plantInfo', view });
    } else {
      const { look, title, titleTone, text, subject } = view;
      open(title, { kind: 'itemInfo', look, title, titleTone, text, subject });
    }
  };

  return { hero, catalogue, examine };
}
