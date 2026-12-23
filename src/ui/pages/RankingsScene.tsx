// 排行榜页。
// 对应 [RankingsScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/RankingsScene.java#RankingsScene,DEFAULT_COLOR,TXT_TITLE,TXT_TOTAL,TXT_NO_GAMES,ROW_HEIGHT_L,ROW_HEIGHT_P,MAX_ROW_WIDTH,GAP,create,onBackPressed,Record,TEXT_WIN,TEXT_LOSE,FLARE_WIN,FLARE_LOSE,rec,shield,flare,position,desc,classIcon,createChildren,layout)。

import { capitalizeShown } from '@shared/i18n';
import { t } from '@ui/pages/i18n';
import { heroIcon } from '@content/Icons';
import { ItemSpriteSheet } from '@content/ItemSpriteSheet';
import { HeroClass } from '@logic/actors/hero/HeroClass';
import { GameQueries } from '@logic/GameQueries';
import { NotRegisteredError } from '@shared/NotRegisteredError';
import type { JSX } from '@solidjs/web';
import { For, onSettled, Show } from 'solid-js';
import { playSceneMusic } from '../audio';
import { Icon } from '../widgets/Icon';
import { Isolated } from '../widgets/Isolated';
import { itemRect } from '../widgets/ItemIcon';
import { WindowStack } from '../windows/window-stack';
import { WindowHost } from '../windows/WindowHost';
import { ExitButton } from './ExitButton';
import { openRanking } from './open-ranking';
import { fitScale, focusPage, listenEscape } from './page-frame';
import '../widgets/widgets.css';
import './pages.css';

// 单条坏记录由逻辑跳过。查询仍然抛错时，渲染途中抛错会让整个界面不再响应，所以在这里接住，返回 null。
function readRankings() {
  try {
    return GameQueries.rankings();
  } catch (error) {
    // 漏登记是程序写错，照常往外抛。
    if (error instanceof NotRegisteredError) {
      throw error;
    }
    console.error('排行榜读不出来', error);
    return null;
  }
}

export function RankingsScene(props: { onBack: () => void }) {
  const stack = new WindowStack<() => JSX.Element>(() => {});
  const view = readRankings();

  onSettled(() => {
    focusPage();
    playSceneMusic('title');
    const stopScale = fitScale();
    const stopKeys = listenEscape(() => {
      if (stack.top === null) {
        props.onBack();
      } else {
        stack.back();
      }
    });
    return () => {
      stopScale();
      stopKeys();
      stack.clear();
    };
  });

  return (
    <div class="pd-page">
      <Show
        when={view}
        fallback={
          <>
            <h1 class="pd-page-title">{t('RankingsScene.title')}</h1>
            <p class="pd-no-games" role="alert">
              {t('RankingsScene.unreadable')}
            </p>
          </>
        }
      >
        {(shown) => (
          <Show
            when={shown().records.length > 0}
            fallback={
              <>
                <h1 class="pd-visually-hidden">{t('RankingsScene.title')}</h1>
                <p class="pd-no-games">{t('RankingsScene.noGames')}</p>
              </>
            }
          >
            <h1 class="pd-page-title">{t('RankingsScene.title')}</h1>
            <ol class="pd-records">
              <For each={shown().records}>
                {(record, index) => (
                  <li>
                    <button
                      type="button"
                      class={['pd-record', { 'pd-record-win': record.win }]}
                      onClick={() => {
                        openRanking(stack, record.gameFile);
                      }}
                    >
                      <span class="pd-record-shield">
                        <Show when={index() === shown().latest}>
                          <span class="pd-flare pd-flare-record" aria-hidden="true" />
                        </Show>
                        <Icon
                          rect={itemRect(
                            record.win ? ItemSpriteSheet.AMULET : ItemSpriteSheet.TOMB,
                          )}
                        />
                        <span class="pd-record-position">
                          <bdi dir="ltr">{index() + 1}</bdi>
                        </span>
                      </span>
                      <span class="pd-record-text">
                        <Isolated text={record.info} />
                      </span>
                      <Icon
                        rect={heroIcon(record.heroClass)}
                        label={capitalizeShown(HeroClass.title(record.heroClass))}
                      />
                    </button>
                  </li>
                )}
              </For>
            </ol>
            <Show when={shown().showTotal}>
              <p class="pd-total">
                {t('RankingsScene.total').trimEnd()}{' '}
                <bdi dir="ltr">
                  <em>{shown().won}</em>/{shown().total}
                </bdi>
              </p>
            </Show>
          </Show>
        )}
      </Show>
      <ExitButton
        onClick={() => {
          props.onBack();
        }}
      />
      <WindowHost stack={stack} />
    </div>
  );
}
