// 关于页。署名照原版，另加说明本项目是重写、译文取自哪里的两段，和本版源码、开源许可两个链接。
// 对应 [AboutScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/AboutScene.java#AboutScene,TXT,LNK,create,onBackPressed)。

import { t } from '@ui/pages/i18n';
import { Icons } from '@content/Icons';
import { LICENSES_PATH, SOURCE_URL } from '@shared/project-url';
import { onSettled } from 'solid-js';
import { t as uiText } from '../i18n';
import { Icon } from '../widgets/Icon';
import { Isolated } from '../widgets/Isolated';
import { ExitButton } from './ExitButton';
import { fitScale, focusPage, listenEscape } from './page-frame';
import '../widgets/widgets.css';
import './pages.css';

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
    <div class="pd-page pd-about">
      <h1 class="pd-visually-hidden">{t('AboutScene.title')}</h1>
      <span class="pd-about-logo">
        <span class="pd-flare pd-flare-about" aria-hidden="true" />
        <Icon rect={Icons.WATA} />
      </span>
      <div class="pd-about-text">
        <p>{t('AboutScene.text')}</p>
        <a href={`http://${LINK}`} target="_blank" rel="noopener">
          <Isolated text={LINK} />
        </a>
        <p>{t('AboutScene.edition')}</p>
        <p>{t('AboutScene.translations')}</p>
        <a class="pd-about-source" href={SOURCE_URL} target="_blank" rel="noopener">
          {uiText('About.sourceCode')}
        </a>
        <a href={`${import.meta.env.BASE_URL}${LICENSES_PATH}`} target="_blank" rel="noopener">
          {uiText('About.licenses')}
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
