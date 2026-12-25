// 首页的脚本。链接和英文文字直接写在 index.html 里，这里只做翻译、换成游戏的样子和选语言。
// 不引入 src/logic/、src/render/，不下载游戏的大图、声音和词条。新写的。

import { GAME_INFO } from '@content/game-info';
import { defaultZoomFor } from '@shared/default-zoom';
import { hubFontFile, hubPixelLanguage } from '@shared/hub-font';
import { language as shownLanguage, textDirection } from '@shared/i18n';
import {
  ENGLISH_LANGUAGE_WORD,
  LANGUAGE_CODES,
  LANGUAGES,
  type LanguageCode,
  languageInfo,
  shownName,
} from '@shared/languages';
import { FONT_SHEETS } from '@shared/bitmap-font';
import { NAME_FONT_SIZES, nameFontFamily, nameFontFile, pixelFontFamily } from '@shared/pixel-font';
import { sourceUrl } from '@shared/project-url';
import icon from 'virtual:language-icon';
import chromeUrl from '../../../assets/original/pixel-dungeon/chrome.png?url';
import { appSettings } from '../app-settings';
import { chooseLanguage, useLanguage } from '../apply-language';
import { ASSET_PATH } from '../asset-path';
import { applyUiFonts, bitmapFontFamily, bitmapFontFile } from '../bitmap-font-css';
import { deployUrl } from '../deploy-url';
import { cutChrome } from '../widgets/chrome-patches';
import { applyUiScale, uiPixel } from '../widgets/scale';
import { t } from './i18n';
import { MESSAGES } from './messages';

// index.html 里 data-t 的值 → 这一处的文字。
const TEXTS: Readonly<Record<string, () => string>> = {
  title: () => t('Hub.title'),
  language: () => t('Hub.language'),
  close: () => t('Hub.close'),
  unofficial: () => t('Hub.unofficial'),
  unreviewed: () => t('Hub.unreviewed'),
  sourceCode: () => t('Hub.sourceCode'),
  licenses: () => t('Hub.licenses'),
  pixelDungeonName: () => t('PixelDungeon.name'),
  play: () => t('PixelDungeon.play'),
  wiki: () => t('PixelDungeon.wiki'),
  portedFrom: () =>
    t('PixelDungeon.portedFrom', {
      game: `${GAME_INFO.name} ${GAME_INFO.originalVersion}`,
    }),
};

/** 原版 wiki 首页的地址，相对首页。和 src/wiki/core/pages.ts 的 pagePath 一致，check:subpath 点进去核对。 */
export function wikiHref(code: string): string {
  return code === 'en' || code === 'test' ? 'wiki/original/' : `wiki/original/${code}/`;
}

/** 内容宽度按这么多个原版像素算界面倍数：标题横幅宽 128，两边留边。 */
const DESIGN_WIDTH = 150;
/** 宽屏上一个原版像素最多这么多 CSS 像素。 */
const LARGEST_PIXEL = 3;

/** 打开首页时最多为像素字体等这么久（毫秒），到时间先用后备字体显示译文。 */
export const FONT_WAIT = 2000;

/** 字体载完、载入失败或者等够时间后返回。 */
function settled(faces: readonly FontFace[]): Promise<unknown> {
  return Promise.race([
    Promise.allSettled(faces.map((face) => face.load())),
    new Promise((done) => setTimeout(done, FONT_WAIT)),
  ]);
}

/** 窗口宽 width 个 CSS 像素时的界面倍数：一个原版像素是几个屏幕像素。 */
export function hubZoom(width: number, density: number): number {
  const fit = Math.floor((width * density) / DESIGN_WIDTH);
  return Math.max(1, Math.min(fit, Math.floor(LARGEST_PIXEL * density)));
}

// 加进页面的字体用到时浏览器才下载。
function addFont(family: string, file: string): FontFace {
  const face = new FontFace(family, `url("${deployUrl(file)}")`, { display: 'swap' });
  document.fonts.add(face);
  return face;
}

// 原版的五张位图字体和语言名字的两个小字体，哪种语言都可能用到。
function addSharedFonts(): FontFace[] {
  return [
    ...Object.values(FONT_SHEETS).map(({ name }) =>
      addFont(bitmapFontFamily(name), `${ASSET_PATH}${bitmapFontFile(name)}`),
    ),
    ...NAME_FONT_SIZES.map((size) => addFont(nameFontFamily(size), nameFontFile(size))),
  ];
}

function addPixelFonts(code: string): FontFace[] {
  const pixel = hubPixelLanguage(code);
  return pixel === null
    ? []
    : pixel.sizes.map((size) => addFont(pixelFontFamily(size), hubFontFile(pixel)));
}

/** 在 index.html 的内容上启动首页。返回撤掉它加的监听和字体的办法，测试用。 */
export function startHub(): () => void {
  const root = document.documentElement;
  const find = <T extends Element>(selector: string): T => {
    const found = document.querySelector<T>(selector);
    if (found === null) {
      throw new Error(`首页里没有 ${selector}。`);
    }
    return found;
  };
  const button = find<HTMLButtonElement>('.hub-lang');
  const dialog = find<HTMLDialogElement>('.hub-languages');
  const list = find<HTMLElement>('.hub-list');
  const wiki = find<HTMLAnchorElement>('.hub-wiki');
  const description = find<HTMLMetaElement>('meta[name="description"]');
  const aborted = new AbortController();
  const { signal } = aborted;
  const shared = addSharedFonts();
  // 当前语言的像素字体，换语言时换掉。
  let pixel: FontFace[] = [];
  const dropPixelFonts = () => {
    for (const face of pixel) {
      document.fonts.delete(face);
    }
  };

  const fit = () => {
    const density = window.devicePixelRatio;
    const zoom = hubZoom(root.clientWidth, density);
    const code = shownLanguage();
    applyUiScale(root, zoom, density);
    applyUiFonts(root, zoom, density, code, hubPixelLanguage(code));
    // 语言按钮和游戏标题页的一样大，用游戏的倍数。大窗口上游戏的倍数会很大，按钮最多放到首页自己的上限。
    const corner = Math.min(
      defaultZoomFor(
        window.innerWidth * density,
        window.innerHeight * density,
        density,
        appSettings.scaleUp(),
      ),
      Math.floor(LARGEST_PIXEL * density),
    );
    root.style.setProperty('--corner-px', `${uiPixel(corner, density)}px`);
  };

  const translate = () => {
    for (const element of document.querySelectorAll<HTMLElement>('[data-t]')) {
      const text = TEXTS[element.dataset['t'] ?? ''];
      if (text !== undefined) {
        element.textContent = text();
      }
    }
    wiki.href = wikiHref(shownLanguage());
    document.title = t('Hub.pageTitle');
    description.content = t('Hub.description');
    // 看不懂当前语言的玩家也要认得出语言按钮，所以名称里带上英文。
    const word = t('Hub.language');
    button.setAttribute(
      'aria-label',
      word === ENGLISH_LANGUAGE_WORD ? word : `${word} (${ENGLISH_LANGUAGE_WORD})`,
    );
  };

  // 页面现在按哪个存着的设置显示的。另一个标签页改了设置时和它比。
  let seen = appSettings.language();
  // 第几次换语言。等字体的那一次，等到时已经又换过就不再做。
  let turn = 0;

  // waitForFont 为 true 时等像素字体到了再换文字：先换文字、字体后到，版面要跳两次。
  const refresh = (search: string, waitForFont = false) => {
    const choice = chooseLanguage(
      search,
      appSettings,
      navigator.languages,
      LANGUAGE_CODES.filter((code) => code !== 'en'),
    );
    if (choice.search !== null) {
      history.replaceState(
        history.state,
        '',
        `${location.pathname}${choice.search}${location.hash}`,
      );
    }
    const { language } = choice;
    const messages =
      language === 'en' || language === 'test' ? {} : { 'ui/site': MESSAGES[language] };
    seen = appSettings.language();
    dropPixelFonts();
    pixel = addPixelFonts(language);
    turn += 1;
    const mine = turn;
    const show = () => {
      if (mine !== turn || signal.aborted) {
        return;
      }
      useLanguage(language, messages, root);
      root.dir = textDirection();
      translate();
      fit();
    };
    if (waitForFont && pixel.length > 0) {
      fit();
      void settled(pixel).then(show);
    } else {
      show();
    }
  };

  const choiceButton = (code: LanguageCode, noteId: string): HTMLButtonElement => {
    const item = document.createElement('button');
    item.type = 'button';
    item.classList.add('hub-button', 'frame--button');
    // 读屏软件念按钮的 aria-label 时按按钮的语言念。
    item.lang = code;
    const name = document.createElement('bdi');
    name.className = 'hub-name';
    name.lang = code;
    name.textContent = shownName(code);
    item.append(name);
    // 画出来的字和名字不一样时（阿拉伯语用展示形式），读屏软件念正常的名字。
    if (shownName(code) !== LANGUAGES[code].name) {
      item.setAttribute('aria-label', LANGUAGES[code].name);
    }
    if (languageInfo(code).unreviewed === true) {
      const star = document.createElement('span');
      // 和名字用同一个小字体：首页自己的小字体只含首页词条里的字。
      star.className = 'hub-name';
      star.setAttribute('aria-hidden', 'true');
      star.textContent = '*';
      item.append(star);
      item.setAttribute('aria-describedby', noteId);
    }
    if (code === shownLanguage()) {
      item.setAttribute('aria-current', 'true');
    }
    item.addEventListener('click', () => {
      appSettings.setLanguage(code);
      refresh('');
      dialog.close();
    });
    return item;
  };

  button.addEventListener(
    'click',
    () => {
      const note = find<HTMLElement>('.hub-note');
      list.replaceChildren(...LANGUAGE_CODES.map((code) => choiceButton(code, note.id)));
      dialog.showModal();
      list.querySelector<HTMLElement>('[aria-current]')?.focus();
    },
    { signal },
  );
  find<HTMLButtonElement>('.hub-close').addEventListener(
    'click',
    () => {
      dialog.close();
    },
    { signal },
  );
  // 点在窗口外面：事件的目标是 <dialog> 自己。
  dialog.addEventListener(
    'click',
    (event) => {
      if (event.target === dialog) {
        dialog.close();
      }
    },
    { signal },
  );
  // 从内存里恢复时重新读语言设置：玩家可能在游戏里换过语言再后退回来。
  window.addEventListener(
    'pageshow',
    (event) => {
      if (event.persisted) {
        dialog.close();
        refresh(location.search);
      }
    },
    { signal },
  );
  // 另一个标签页改了语言设置。
  window.addEventListener(
    'storage',
    () => {
      if (appSettings.language() !== seen) {
        dialog.close();
        refresh(location.search);
      }
    },
    { signal },
  );
  window.addEventListener('resize', fit, { signal });

  find<HTMLAnchorElement>('.hub-source').href = sourceUrl(import.meta.env.VITE_SOURCE_REF);
  find<HTMLElement>('.hub-lang > .hub-icon').style.backgroundImage = `url("${icon}")`;
  button.hidden = false;
  document.body.classList.add('hub-scripted');
  refresh(location.search, true);

  // 外框图读不出来时按钮用样式表里的普通边框。
  const image = new Image();
  image.src = chromeUrl;
  image.decode().then(
    () => {
      cutChrome(document, image);
    },
    (error: unknown) => {
      console.error(error);
    },
  );

  return () => {
    aborted.abort();
    dropPixelFonts();
    for (const face of shared) {
      document.fonts.delete(face);
    }
  };
}
