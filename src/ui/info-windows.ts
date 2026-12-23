// 界面自己打开、只显示内容的窗口：英雄、图鉴、日志簿和查看一格。开之前要做的事在 game-session.ts。
// 对应 [WndHero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndHero.java#StatsTab)、
// 对应 [WndCatalogus.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndCatalogus.java#onClick:190-197)、
// 对应 [Toolbar.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/ui/Toolbar.java#informer)。

import { t as windowText } from '@ui/windows/i18n';
import type { GameQueries } from '@logic/GameQueries';
import type { CatalogueEntry } from '@logic/queries/windows';
import type { WindowData } from './game-session';
import type { WindowSpec, WindowStack } from './windows/window-stack';

export interface InfoDeps<C> {
  readonly queries: Pick<
    typeof GameQueries,
    'describeCell' | 'heroSheet' | 'heroBuffs' | 'catalogue' | 'journal'
  >;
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

  const catalogueItem = (entry: CatalogueEntry): void => {
    const { details } = entry;
    if (details !== null) {
      open(details.title, {
        kind: 'itemInfo',
        look: { image: entry.image, glowing: null },
        title: details.title,
        titleTone: 'normal',
        text: details.info,
      });
    }
  };

  const catalogue = (): void => {
    open(
      windowText('WndCatalogus.title'),
      {
        kind: 'catalogue',
        potions: queries.catalogue('potions'),
        scrolls: queries.catalogue('scrolls'),
        onSelect: catalogueItem,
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
      const { look, title, titleTone, text } = view;
      open(title, { kind: 'itemInfo', look, title, titleTone, text });
    }
  };

  return { hero, catalogue, examine };
}
