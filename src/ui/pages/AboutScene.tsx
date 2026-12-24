// 关于页。署名照原版，另加移植自原版哪一版、说明本项目是重写、译文取自哪里的两段，本版源码的链接和打开开源许可窗口的按钮。
// 对应 [AboutScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/AboutScene.java#AboutScene,TXT,LNK,create,onBackPressed)。

import { t } from '@ui/pages/i18n';
import { GAME_INFO } from '@content/game-info';
import { Icons } from '@content/Icons';
import { sourceUrl } from '@shared/project-url';
import type { JSX } from '@solidjs/web';
import { onSettled } from 'solid-js';
import { t as uiText } from '../i18n';
import { playClick } from '../widgets/click';
import { Icon } from '../widgets/Icon';
import { Isolated } from '../widgets/Isolated';
import { WindowStack } from '../windows/window-stack';
import { WindowHost } from '../windows/WindowHost';
import { openLicenses } from '../windows/WndLicenses';
import { ExitButton } from './ExitButton';
import { fitScale, focusPage, listenEscape } from './page-frame';
import '../widgets/widgets.css';
import './pages.css';

const LINK = 'pixeldungeon.watabou.ru';
// 显示的文字照原版，点击去的地址不照原版：有人反馈原来的域名被别人占了，变成了赌场网站
// （https://github.com/watabou/pixel-dungeon/issues/106，2026-01-20），所以改成原版的代码仓库。
const LINK_TARGET = 'https://github.com/watabou/pixel-dungeon';

export function AboutScene(props: { onBack: () => void }) {
  const stack = new WindowStack<() => JSX.Element>(() => {});

  onSettled(() => {
    focusPage();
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
    <div class="pd-page pd-about">
      <h1 class="pd-visually-hidden">{t('AboutScene.title')}</h1>
      <span class="pd-about-logo">
        <span class="pd-flare pd-flare-about" aria-hidden="true" />
        <Icon rect={Icons.WATA} />
      </span>
      <div class="pd-about-text">
        <p>{t('AboutScene.text')}</p>
        <a href={LINK_TARGET} target="_blank" rel="noopener">
          <Isolated text={LINK} />
        </a>
        {/* 名字和版本号放进同一个参数：t 给每个参数单独加方向隔离符，分成两个时从右往左会排成版本号在前。 */}
        <p>
          {t('AboutScene.portedFrom', {
            game: `${GAME_INFO.name} ${GAME_INFO.originalVersion}`,
          })}
        </p>
        <p>{t('AboutScene.edition')}</p>
        <p>{t('AboutScene.translations')}</p>
        <a
          class="pd-about-source"
          href={sourceUrl(import.meta.env.VITE_SOURCE_REF)}
          target="_blank"
          rel="noopener"
        >
          {uiText('About.sourceCode')}
        </a>
        <button
          type="button"
          class="pd-about-licenses"
          aria-haspopup="dialog"
          onClick={() => {
            playClick();
            openLicenses(stack);
          }}
        >
          {uiText('About.licenses')}
        </button>
      </div>
      <ExitButton
        onClick={() => {
          props.onBack();
        }}
      />
      <WindowHost stack={stack} />
    </div>
  );
}
