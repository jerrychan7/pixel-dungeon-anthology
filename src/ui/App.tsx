// 对应 [RankingsScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/RankingsScene.java#archs)。
/**
 * 应用的最外层：启动过程中显示进度和失败原因，启动完成后放上画布。
 *
 * 现在是哪一页记在 page 里，打开网页先到标题页。拱门背景放在这一层，菜单类的页面之间换页时不重建。
 */
import { createSignal, Errored, Match, onSettled, Show, Switch } from 'solid-js';
import { GameInput } from '@logic/GameInput';
import { decodeImage, readPixels } from '@platform/browser-images';
import { openBrowserSaves } from '@platform/browser-saves';
import type { SaveStorage } from '@platform/SaveStorage';
import { ImageStore } from '@render/textures/ImageStore';
import { appSettings as settings } from './app-settings';
import { ASSET_PATH } from './asset-path';
import { BottomNotices } from './BottomNotices';
import { imageNames } from './image-names';
import { keepUrl } from './keep-url';
import { createLanguageFailure } from './language-failure';
import { languageReady, setSaveFlush } from './language-session';
import { loadInterfaceFonts } from './load-interface-fonts';
import { loadUiFonts } from './load-fonts';
import { resetGlyphFonts } from '@render/scenes/fonts';
import { stopOnCrash } from './leave-dungeon';
import { AboutScene } from './pages/AboutScene';
import { Archs } from './pages/Archs';
import { BadgesScene } from './pages/BadgesScene';
import { DungeonPage } from './pages/DungeonPage';
import { fadesIn, type Page, pageAfterDungeon } from './pages/navigation';
import type { DungeonExit, Launch } from './pages/pages';
import { RankingsScene } from './pages/RankingsScene';
import { StartScene } from './pages/StartScene';
import { StoryPages } from './pages/StoryPages';
import { TitleScene, type TitleTarget } from './pages/TitleScene';
import { prepareLogic } from './prepare-logic';
import { createStartup, failed, type StartupState } from './startup';
import { provideAssets } from './widgets/assets';
import { installChrome } from './widgets/chrome';

const assetUrlOf = (name: string) => `${import.meta.env.BASE_URL}${ASSET_PATH}${name}`;
// 载入过的图片转成内存里的地址，界面画图时不再请求一次。
const loadedUrls = new Map<string, string>();
provideAssets((name) => loadedUrls.get(name) ?? assetUrlOf(name));

function decodeAndKeep(name: string): Promise<ImageBitmap> {
  return decodeImage(
    assetUrlOf(name),
    keepUrl(
      {
        fetch: (url) => fetch(url),
        createImageBitmap: (blob, options) => createImageBitmap(blob, options),
      },
      (blob) => URL.createObjectURL(blob),
      (url) => {
        loadedUrls.set(name, url);
      },
    ),
  );
}

function loadFonts(): Promise<void> {
  return loadInterfaceFonts(languageReady, (code) =>
    loadUiFonts(
      document.fonts,
      assetUrlOf,
      FontFace,
      () => {
        // 画布上用系统字体画过的字丢掉重画。
        resetGlyphFonts();
        // 字体晚到时文字重新排版，让按窗口大小调整的地方都再走一遍。
        window.dispatchEvent(new Event('resize'));
      },
      { urlOf: (file) => `${import.meta.env.BASE_URL}${file}`, code },
    ),
  );
}

export default function App() {
  const [state, setState] = createSignal<StartupState>({ phase: 'opening' });
  const [saveWarning, setSaveWarning] = createSignal(false);
  const [notice, setNotice] = createSignal('');
  const languageFailure = createLanguageFailure();

  const images = new ImageStore<ImageBitmap>({
    decode: decodeAndKeep,
    readPixels,
  });
  const start = createStartup<SaveStorage>(
    {
      openSaves: openBrowserSaves,
      prepare: (saves) => {
        // 参数是 null 表示以前没写成功的内容已经写进去了。
        saves.failure.add({
          onSignal: (error) => {
            setSaveWarning(error !== null);
          },
        });
        prepareLogic(saves);
        setSaveFlush(() => saves.flush());
      },
      loadImages: async (onProgress) => {
        // 语言和图片同时下载。
        await Promise.all([images.load(imageNames(), onProgress), languageFailure.load()]);
        // 字体在进页面以前载好，页面第一次画出来就是它。按语言选字体要在语言定下来之后。
        await Promise.all([installChrome(document), loadFonts()]);
      },
    },
    setState,
  );
  const begin = () => {
    start().catch((error: unknown) => {
      console.error(error);
      setState(failed('游戏启动失败，请刷新页面。', error, false));
    });
  };
  onSettled(begin);

  const [page, setPage] = createSignal<Page>({ kind: 'title' });

  // 现在这一页进来时要不要从黑色淡入。
  const [fading, setFading] = createSignal(fadesIn(null, 'title'));

  const go = (next: Page) => {
    setFading(fadesIn(page().kind, next.kind));
    setNotice('');
    // 语言没载到的提示在页面底部，进地牢时收起，不挡住工具栏。
    if (next.kind === 'dungeon') {
      languageFailure.dismiss();
    }
    setPage(next);
  };
  const toTitle = () => {
    go({ kind: 'title' });
  };
  const launch = (next: Launch) => {
    go({ kind: 'dungeon', launch: next });
  };
  const exit = (to: DungeonExit) => {
    if (to.kind === 'restart') {
      // 和原版一样，把这一局的挑战存进设置。
      settings.setChallenges(to.challenges);
    }
    go(pageAfterDungeon(to));
    if (to.kind === 'menu') {
      setNotice(to.notice ?? '');
    }
  };

  const startPage = () => {
    const current = page();
    return current.kind === 'start' ? current : null;
  };
  const dungeonLaunch = () => {
    const current = page();
    return current.kind === 'dungeon' ? current.launch : null;
  };
  const open = (target: TitleTarget) => {
    go(target === 'start' ? { kind: target, error: null } : { kind: target });
  };

  const slow = () => {
    const current = state();
    return (current.phase === 'opening' || current.phase === 'loading') && current.slow === true;
  };
  const failure = () => {
    const current = state();
    return current.phase === 'failed' ? current : null;
  };
  const progress = () => {
    const current = state();
    return current.phase === 'loading' ? current : null;
  };

  return (
    <>
      <Switch>
        <Match when={state().phase === 'ready'}>
          <Errored
            fallback={(error) => {
              stopOnCrash(
                error(),
                () => {
                  GameInput.save();
                },
                setState,
              );
              return null;
            }}
          >
            <Archs
              hidden={page().kind === 'dungeon' || page().kind === 'amulet'}
              reversed={page().kind === 'surface'}
            />
            <div class={{ 'pd-fading': fading() }}>
              <Show when={page().kind === 'title'}>
                <TitleScene images={images} onOpen={open} />
              </Show>
              <Show when={startPage()} keyed>
                {(current) => (
                  <StartScene
                    settings={settings}
                    error={current.error}
                    onLaunch={launch}
                    onBack={toTitle}
                  />
                )}
              </Show>
              <Show when={page().kind === 'rankings'}>
                <RankingsScene onBack={toTitle} />
              </Show>
              <Show when={page().kind === 'badges'}>
                <BadgesScene onBack={toTitle} />
              </Show>
              <Show when={page().kind === 'about'}>
                <AboutScene onBack={toTitle} />
              </Show>
              <StoryPages
                page={page()}
                images={images}
                go={go}
                onError={(message, error) => {
                  setState(failed(message, error, false));
                }}
              />
            </div>
            <Show when={dungeonLaunch()} keyed>
              {(current) => (
                <DungeonPage
                  launch={current}
                  images={images}
                  settings={settings}
                  onExit={exit}
                  onError={(message, error) => {
                    setState(failed(message, error, false));
                  }}
                />
              )}
            </Show>
          </Errored>
        </Match>
        <Match when={state().phase === 'opening'}>
          <main>
            <p role="status">正在读存档……</p>
          </main>
        </Match>
        <Match when={progress()}>
          {(current) => (
            <main>
              <p role="status">正在载入图片</p>
              <progress value={current().done} max={current().total} aria-label="载入图片的进度" />
            </main>
          )}
        </Match>
        <Match when={failure()}>
          {(current) => (
            <main>
              <p role="alert">{current().message}</p>
              <p>{current().detail}</p>
              <button type="button" hidden={!current().retry} onClick={begin}>
                重试
              </button>
            </main>
          )}
        </Match>
      </Switch>
      <p class="slow-hint" role="status" hidden={!slow()}>
        用了很久还没有结果。可以接着等，或者刷新页面。
      </p>
      <BottomNotices
        notice={notice()}
        saveWarning={saveWarning()}
        languageFailed={languageFailure.name()}
        onCloseLanguage={() => {
          languageFailure.dismiss();
        }}
      />
    </>
  );
}
