// 护身符页：结束这一局，或者留下（重新读档）。Esc 等于留下。
// 对应 [AmuletScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/AmuletScene.java#WIDTH,BTN_HEIGHT,SMALL_GAP,LARGE_GAP,amulet,create,onBackPressed,timer,update)。
// 对应 [AmuletScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/AmuletScene.java#AmuletScene,noText)。

import { t } from '@ui/pages/i18n';
import { Assets } from '@content/Assets';
import { gridRect } from '@content/sheets';
import { createSignal, For, onSettled, Show } from 'solid-js';
import { assetUrl } from '../widgets/assets';
import { Button } from '../widgets/Button';
import { Icon } from '../widgets/Icon';
import { fitScale, listenEscape } from './page-frame';
import '../widgets/widgets.css';
import './pages.css';
import '../widgets/badge-star.css';
import './scenes.css';

export function AmuletScene(props: { noText: boolean; onExit: () => void; onStay: () => void }) {
  const [spark, setSpark] = createSignal(0);

  onSettled(() => {
    const stopScale = fitScale();
    const stopKeys = listenEscape(() => {
      props.onStay();
    });
    // 焦点放在「留下」上，免得一进来按回车就结束这一局。
    document.querySelector<HTMLElement>('.pd-amulet-buttons button:last-child')?.focus();
    let timer = 0;
    // 进来马上闪一下，以后每隔 0.5 到 5 秒一次。
    const twinkle = () => {
      setSpark((n) => n + 1);
      timer = window.setTimeout(twinkle, (0.5 + Math.random() * 4.5) * 1000);
    };
    timer = window.setTimeout(twinkle, 0);
    return () => {
      window.clearTimeout(timer);
      stopScale();
      stopKeys();
    };
  });

  return (
    <div class="pd-page pd-black pd-amulet-page">
      <span class="pd-amulet">
        <span class="pd-flare pd-flare-amulet" aria-hidden="true" />
        <img src={assetUrl(Assets.AMULET)} alt={t('AmuletScene.amulet')} />
        <For each={spark() === 0 ? [] : [spark()]}>
          {() => (
            <span
              class="pd-star pd-amulet-star"
              aria-hidden="true"
              style={{ '--angle': `${Math.random() * 360}deg` }}
            >
              <Icon rect={gridRect(Assets.SPECKS, 7, 2)} />
            </span>
          )}
        </For>
      </span>
      <Show when={!props.noText}>
        <p class="pd-amulet-text">{t('AmuletScene.text')}</p>
      </Show>
      <div class="pd-amulet-buttons">
        <Button
          onClick={() => {
            props.onExit();
          }}
        >
          {t('AmuletScene.exit')}
        </Button>
        <Button
          onClick={() => {
            props.onStay();
          }}
        >
          {t('AmuletScene.stay')}
        </Button>
      </div>
    </div>
  );
}
