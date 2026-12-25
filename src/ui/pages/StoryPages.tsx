// 介绍页、结局页、护身符页接到页面切换上。新写的。

import { FAILURE, type Text } from '../failure-messages';
import { GameInput } from '@logic/GameInput';
import type { ImageStore } from '@render/textures/ImageStore';
import { Show } from 'solid-js';
import { endWithAmulet } from '../leave-dungeon';
import { AmuletScene } from './AmuletScene';
import { IntroScene } from './IntroScene';
import type { Page } from './navigation';
import { pageAfterAmulet } from './scene-data';
import { SurfaceScene } from './SurfaceScene';

type PageOf<K extends Page['kind']> = Extract<Page, { readonly kind: K }>;

function isPage<K extends Page['kind']>(page: Page, kind: K): page is PageOf<K> {
  return page.kind === kind;
}

export function StoryPages(props: {
  page: Page;
  images: ImageStore<ImageBitmap>;
  go: (page: Page) => void;
  /** 出错，游戏停下了 */
  onError: (message: Text, error: unknown) => void;
}) {
  const pageOf = <K extends Page['kind']>(kind: K): PageOf<K> | null => {
    const { page } = props;
    return isPage(page, kind) ? page : null;
  };

  const endGame = (noText: boolean) => {
    try {
      endWithAmulet(GameInput);
    } catch (error) {
      console.error(error);
      props.onError(FAILURE.endRun, error);
      return;
    }
    props.go({ kind: pageAfterAmulet(noText) });
  };

  return (
    <>
      <Show when={pageOf('intro')} keyed>
        {(current) => (
          <IntroScene
            onDone={() => {
              props.go({ kind: 'dungeon', launch: current.launch });
            }}
          />
        )}
      </Show>
      <Show when={pageOf('surface')} keyed>
        {(current) => (
          <SurfaceScene
            heroClass={current.heroClass}
            night={current.night}
            badge={current.badge}
            images={props.images}
            onGameOver={() => {
              props.go({ kind: 'title' });
            }}
            onError={(message, error) => {
              props.onError(message, error);
            }}
          />
        )}
      </Show>
      <Show when={pageOf('amulet')} keyed>
        {(current) => (
          <AmuletScene
            noText={current.noText}
            onExit={() => {
              endGame(current.noText);
            }}
            onStay={() => {
              props.go({
                kind: 'dungeon',
                launch: { kind: 'continue', heroClass: current.heroClass },
              });
            }}
          />
        )}
      </Show>
    </>
  );
}
