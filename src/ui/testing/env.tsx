// 界面测试共用的准备工作：设好窗口大小和语言、挂上组件、用真实规则开一局。只给界面测试用。新写的。
// 怎样加界面测试见 docs/conventions/ui-testing.md。

import { render, type JSX } from '@solidjs/web';
import { flush } from 'solid-js';
import { afterEach } from 'vitest';
import { Play } from '@logic/testing/play';
import { useTestLanguage } from '@logic/testing/use-language';
import { GameInput } from '@logic/GameInput';
import { GameQueries } from '@logic/GameQueries';
import { setLanguage, setTestDirection, textDirection } from '@shared/i18n';
import { LANGUAGE_CODES, type LanguageCode, languageInfo } from '@shared/languages';
import { windowContent } from '../DungeonUi';
import { setFontLanguage } from '../font-language';
import { createSession } from '../game-session';
import { createHud } from '../hud/hud-state';
import { listenToLog, wipeLog } from '../hud/log-store';
import { Hud } from '../hud/Hud';
import { fitPageScale } from '../page-scale';
import { keepTextSharp } from '../snap-text';
import { provideAssets } from '../widgets/assets';
import { Chrome, chromeCss } from '../widgets/chrome';
import { WindowHost } from '../windows/WindowHost';
import '../styles.css';
import '../widgets/widgets.css';
import '../pages/pages.css';
import '../pages/scenes.css';
import '../windows/windows.css';
import '../hud/hud.css';
import { longMessages } from './rtl-text';
import type { Viewport } from './viewports';

/** 语言表里标为完整的全部语言，新加的语言不用改测试。 */
export const COMPLETE_LANGUAGES = LANGUAGE_CODES.filter((code) => languageInfo(code).complete);

/**
 * 扫描和界面测试能用的语言。'mirror-ltr'、'mirror-rtl' 是同一种测试语言分别从左往右、从右往左排，
 * 'ar-long'、'he-long' 是 rtl-text.ts 的阿拉伯语、希伯来语长句子。
 */
export type TestedLanguage = LanguageCode | 'mirror-ltr' | 'mirror-rtl' | 'ar-long' | 'he-long';

export const RTL_LANGUAGES = ['mirror-rtl', 'ar-long', 'he-long'] as const;

/** 这种语言在根元素上写的语言代码，选字体也按它。 */
export function rootLanguage(code: TestedLanguage): LanguageCode {
  if (code === 'mirror-ltr' || code === 'mirror-rtl') {
    return 'en';
  }
  if (code === 'ar-long') {
    return 'ar';
  }
  return code === 'he-long' ? 'he' : code;
}

function useTested(code: TestedLanguage): void {
  setTestDirection(code === 'mirror-rtl' ? 'rtl' : 'ltr');
  if (code === 'mirror-ltr' || code === 'mirror-rtl') {
    setLanguage('test');
  } else if (code === 'ar-long' || code === 'he-long') {
    const real = code === 'ar-long' ? 'ar' : 'he';
    setLanguage(real, longMessages(real));
  } else {
    useTestLanguage(code);
  }
}

const disposers: (() => void)[] = [];

/** 撤掉这个用例挂上的全部东西。 */
export function cleanUp(): void {
  for (const dispose of disposers.splice(0).toReversed()) {
    dispose();
  }
  flush();
}
afterEach(cleanUp);

export const onCleanUp = (dispose: () => void): void => {
  disposers.push(dispose);
};

export function resize({ width, height, density }: Viewport): void {
  Object.defineProperty(window, 'devicePixelRatio', { value: density, configurable: true });
  if (window.innerWidth !== width || window.innerHeight !== height) {
    window.resizeTo(width, height);
  }
  // 查文字用的引擎改不了窗口大小，大小由 vite.config.ts 里的测试项目定。
  if (window.innerWidth !== width || window.innerHeight !== height) {
    throw new Error(
      `窗口是 ${window.innerWidth}×${window.innerHeight}，改不成 ${width}×${height}。` +
        '这个引擎的窗口大小写在 vite.config.ts 的测试项目里，见 docs/conventions/ui-testing.md。',
    );
  }
}

// 页面整个只做一次：图片网址、外框样式和文字对齐。
let prepared = false;
function prepare(): void {
  if (prepared) {
    return;
  }
  prepared = true;
  provideAssets((name) => `/original-assets/${name}`);
  // 外框的图换成一张空图：这里不画画面，只要边框的宽度对。
  for (const name of Object.keys(Chrome)) {
    document.documentElement.style.setProperty(
      `--chrome-${name}`,
      'url("data:image/png;base64,iVBORw0KGgo=")',
    );
  }
  const style = document.createElement('style');
  style.textContent = chromeCss();
  document.head.append(style);
  document.documentElement.style.setProperty(
    '--status-sheet-rtl',
    'url("data:image/png;base64,iVBORw0KGgo=")',
  );
  keepTextSharp();
  // 转动和淡入淡出停在起点：查的时候转到哪个角度不固定，结果会时好时坏。
  const still = document.createElement('style');
  still.textContent = '*, *::before, *::after { animation: none !important; }';
  document.head.append(still);
}

/**
 * 换语言和界面倍数。倍数用游戏自己的默认倍数。开局会把语言改回英文，所以要在 startGame 之后调用。
 */
export function setUp(viewport: Viewport, code: TestedLanguage): void {
  resize(viewport);
  prepare();
  useTested(code);
  const shown = rootLanguage(code);
  setFontLanguage(shown);
  document.documentElement.lang = shown;
  document.documentElement.dir = textDirection();
  fitPageScale(false);
}

/** 等排版需要的事都做完：Solid 更新页面，文字对齐的 MutationObserver 跑完。不靠固定时间。 */
export async function settle(): Promise<void> {
  flush();
  await new Promise((resolve) => {
    setTimeout(resolve, 0);
  });
  flush();
}

export function show(ui: () => JSX.Element): HTMLElement {
  const root = document.createElement('div');
  root.id = 'app';
  document.body.append(root);
  const dispose = render(ui, root);
  onCleanUp(() => {
    dispose();
    root.remove();
  });
  flush();
  return root;
}

/** 用真实规则开一局战士，接上真实的窗口会话和地牢界面层。开完要重新调用 setUp 设语言。 */
export function startGame() {
  const play = new Play(1);
  play.start('WARRIOR');
  wipeLog();
  onCleanUp(listenToLog());
  const session = createSession({
    queries: GameQueries,
    input: GameInput,
    exit: () => {},
    content: windowContent,
    wide: () => window.innerWidth > window.innerHeight,
  });
  const hud = createHud({
    queries: GameQueries,
    input: GameInput,
    random: () => 0,
    scene: {
      focusHeroIfHidden() {},
      focusOnChar() {},
      targetChar: null,
      setTargetChar() {},
      cameraCenter: () => ({ x: 0, y: 0 }),
      cellCenter: () => ({ x: 5, y: 5 }),
    },
  });
  const notify = play.view.notify.bind(play.view);
  play.view.notify = (event) => {
    notify(event);
    hud.handle(event);
  };
  /** 做一步，和画面循环的一帧一样。 */
  const frame = (run: () => void): void => {
    hud.frame(run);
    flush();
  };
  return { play, session, hud, frame };
}

export type Game = ReturnType<typeof startGame>;

const none = () => {};

export function showHud(
  hud: Game['hud'],
  { prompt = null, windows }: { prompt?: string | null; windows?: Game['session']['stack'] } = {},
): void {
  show(() => (
    <>
      <Hud
        hud={hud}
        prompt={prompt}
        onPromptClose={none}
        onHero={none}
        onMenu={none}
        onInventory={none}
        onCatalogue={none}
        onExamine={none}
        onSelectQuickslot={none}
        onRestart={none}
      />
      {windows === undefined ? undefined : <WindowHost stack={windows} />}
    </>
  ));
}

function fire(element: Element, type: string): void {
  const init = { bubbles: true, cancelable: true, button: 0, detail: 1 };
  element.dispatchEvent(
    type.startsWith('pointer') ? new PointerEvent(type, init) : new MouseEvent(type, init),
  );
}

/** 手指按一下；during 在按着的时候执行。 */
export function press(element: Element, during: () => void = none): void {
  fire(element, 'pointerdown');
  during();
  flush();
  fire(element, 'pointerup');
  fire(element, 'click');
  flush();
}
