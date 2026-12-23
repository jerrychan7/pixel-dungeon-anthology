// 关于页。署名照原版，另加一段说明本项目是重写，和本版源码、开源许可两个链接。
// 对应 [AboutScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/AboutScene.java#AboutScene,TXT,LNK,create,onBackPressed)。

import { Icons } from '@content/Icons';
import { LICENSES_PATH, SOURCE_URL } from '@shared/project-url';
import { onSettled } from 'solid-js';
import { t } from '../i18n';
import { Icon } from '../widgets/Icon';
import { ExitButton } from './ExitButton';
import { fitScale, focusPage, listenEscape } from './page-frame';
import '../widgets/widgets.css';
import './pages.css';

const TEXT =
  'Code & graphics: Watabou\n' +
  'Music: Cube_Code\n\n' +
  "This game is inspired by Brian Walker's Brogue. " +
  "Try it on Windows, Mac OS or Linux - it's awesome! ;)\n\n" +
  'Please visit official website for additional info:';

const LINK = 'pixeldungeon.watabou.ru';

export function AboutScene(props: { onBack: () => void }) {
  onSettled(() => {
    focusPage();
    const stopScale = fitScale();
    const stopKeys = listenEscape(() => {
      props.onBack();
    });
    return () => {
      stopScale();
      stopKeys();
    };
  });

  return (
    <div class="pd-page">
      <h1 class="pd-visually-hidden">About</h1>
      <span class="pd-about-logo">
        <span class="pd-flare pd-flare-about" aria-hidden="true" />
        <Icon rect={Icons.WATA} />
      </span>
      <div class="pd-about-text">
        <p>{TEXT}</p>
        <a href={`http://${LINK}`} target="_blank" rel="noopener">
          {LINK}
        </a>
        <p>
          This edition is a from-scratch TypeScript rewrite of Pixel Dungeon, released under GPLv3.
        </p>
        <a href={SOURCE_URL} target="_blank" rel="noopener">
          {t('About.sourceCode')}
        </a>
        <a href={`${import.meta.env.BASE_URL}${LICENSES_PATH}`} target="_blank" rel="noopener">
          {t('About.licenses')}
        </a>
      </div>
      <ExitButton
        onClick={() => {
          props.onBack();
        }}
      />
    </div>
  );
}
