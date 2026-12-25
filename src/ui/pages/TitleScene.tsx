// 标题页。打开网页先到这里。
// 换语言时这一页不拆掉重建，只把字换掉，淡入不重放，火把接着烧。
// 右上角的退出按钮回网站首页，见 TitleExit.tsx；左上角的两个按钮打开设置和语言列表。两个火把画在一块小画布上，见 Torches.tsx。
// 对应 [TitleScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/TitleScene.java#TitleScene,TXT_PLAY,TXT_HIGHSCORES,TXT_BADGES,TXT_ABOUT,create,placeTorch,DashboardItem,SIZE,IMAGE_SIZE,image,label,createChildren,layout,onTouchDown,onTouchUp)。
// 对应 [PrefsButton.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/ui/PrefsButton.java#PrefsButton,image,createChildren,layout,onTouchDown,onTouchUp,onClick)。
// 语言按钮后面到内置 wiki 的链接原版没有。
// 语言按钮原版没有，加在设置按钮旁边，位置照 Easier Sprouted PD 的 [TitleScene.java](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/scenes/TitleScene.java#create)。

import { t } from '@ui/pages/i18n';
import { t as windowText } from '@ui/windows/i18n';
import { Assets } from '@content/Assets';
import { BannerSprites } from '@content/BannerSprites';
import { GAME_INFO } from '@content/game-info';
import { Icons } from '@content/Icons';
import { gridRect, type SheetRect } from '@content/sheets';
import type { ImageStore } from '@render/textures/ImageStore';
import type { JSX } from '@solidjs/web';
import { For, onSettled } from 'solid-js';
import { playSceneMusic } from '../audio';
import { useSaid } from '../language-said';
import { wikiUrl } from '../wiki-href';
import { clickOnPress } from '../widgets/click';
import { Icon } from '../widgets/Icon';
import { WindowStack } from '../windows/window-stack';
import { LanguageList } from '../windows/LanguageList';
import { t as uiText } from '../i18n';
import { WikiLink } from '../widgets/WikiLink';
import { WindowHost } from '../windows/WindowHost';
import { WndSettings } from '../windows/WndSettings';
import { LanguageButton } from './LanguageButton';
import { TitleExit } from './TitleExit';
import { fitScale, focusPage, listenEscape } from './page-frame';
import { Torches } from './Torches';
import '../widgets/widgets.css';
import './pages.css';

// 本项目的版本号，括号里是这款游戏移植自原版的哪一版。原版字体只有 ASCII，没有「·」一类的分隔号。
// 原版的图标图里有这本书，原版自己没有用到。
const BOOK: SheetRect = { ...Icons.PREFS, x: 16, y: 14, width: 14, height: 14 };

const VERSION = `v ${PROJECT_VERSION} (${GAME_INFO.shortName} ${GAME_INFO.originalVersion})`;

export type TitleTarget = 'start' | 'rankings' | 'badges' | 'about';

// image 是 dashboard.png 里的第几格。次序是横屏时从左到右的次序，竖屏排成两行两列。
const ITEMS: readonly { label: () => string; target: TitleTarget; image: number }[] = [
  { label: () => t('TitleScene.play'), target: 'start', image: 0 },
  { label: () => t('TitleScene.rankings'), target: 'rankings', image: 2 },
  { label: () => t('TitleScene.badges'), target: 'badges', image: 3 },
  { label: () => t('TitleScene.about'), target: 'about', image: 1 },
];

export function TitleScene(props: {
  images: ImageStore<ImageBitmap>;
  onOpen: (target: TitleTarget) => void;
}) {
  const stack = new WindowStack<() => JSX.Element>(() => {});
  // 打开着的窗口里是旧语言的字，换语言时收掉。
  const said = useSaid(() => {
    stack.clear();
  });

  onSettled(() => {
    focusPage();
    playSceneMusic('title');
    const stopScale = fitScale();
    // 标题页本身按返回键没有作用，只用来关窗口。
    const stopKeys = listenEscape(() => {
      stack.back();
    });
    return () => {
      stopScale();
      stopKeys();
      stack.clear();
    };
  });

  return (
    <div class="pd-page pd-title-page">
      <h1 class="pd-logo">
        <Icon rect={BannerSprites.PIXEL_DUNGEON} label={said(() => t('TitleScene.name'))} />
        <Icon rect={BannerSprites.PIXEL_DUNGEON_SIGNS} class="pd-signs" />
        <Torches images={props.images} />
      </h1>
      <nav class="pd-dashboard">
        <For each={ITEMS}>
          {(item) => (
            <button
              type="button"
              class="pd-dashboard-item"
              {...clickOnPress(() => {
                props.onOpen(item.target);
              }, 'title')}
            >
              <Icon rect={gridRect(Assets.DASHBOARD, 32, item.image)} />
              <span>{said(item.label)}</span>
            </button>
          )}
        </For>
      </nav>
      <button
        type="button"
        class="pd-prefs"
        aria-label={said(() => t('TitleScene.settings'))}
        {...clickOnPress(() => {
          stack.open({ label: windowText('WndSettings.label'), content: () => <WndSettings /> });
        })}
      >
        <Icon rect={Icons.PREFS} />
      </button>
      <LanguageButton
        onClick={() => {
          stack.open({
            label: windowText('Language.label'),
            content: () => (
              <LanguageList
                inGame={false}
                backText={uiText('App.close')}
                onBack={() => {
                  stack.back();
                }}
              />
            ),
          });
        }}
      />
      <WikiLink href={said(() => wikiUrl() ?? '')} icon={BOOK} class="pd-title-wiki" />
      <TitleExit stack={stack} />
      <p class="pd-version">
        <bdi dir="ltr">{VERSION}</bdi>
      </p>
      <WindowHost stack={stack} />
    </div>
  );
}
