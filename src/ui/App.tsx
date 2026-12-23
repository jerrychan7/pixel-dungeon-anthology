// 对应 [RankingsScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/RankingsScene.java#archs)。
/**
 * 应用的最外层：启动过程中显示进度和失败原因，启动完成后放上画布。
 *
 * 现在是哪一页记在 page 里，打开网页先到标题页。拱门背景放在这一层，菜单类的页面之间换页时不重建。
 */
import { FAILURE } from './failure-messages';
import { t } from './i18n';
import { createSignal, Errored, Match, onSettled, Show, Switch } from 'solid-js';
import { GameInput } from '@logic/GameInput';
import { requireCompression } from '@shared/encode-png';
import { AtlasImages } from '@platform/atlas-images';
import { browserAtlas, readPixels } from '@platform/browser-images';
import { openBrowserSaves } from '@platform/browser-saves';
import type { SaveStorage } from '@platform/SaveStorage';
import { ImageStore } from '@render/textures/ImageStore';
import { appSettings as settings } from './app-settings';
import { ASSET_PATH } from './asset-path';
import { BottomNotices } from './BottomNotices';
import { imageNames } from './image-names';
import { deployUrl } from './deploy-url';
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

const assetUrlOf = (name: string) => deployUrl(`${ASSET_PATH}${name}`);
// 图片从一张大图里裁出来，界面画图用裁出的图的内存地址。
const atlas = new AtlasImages(assetUrlOf, browserAtlas);
provideAssets((name) => atlas.url(name));

// 缺了切图要用的接口时不往下走，归到浏览器不支持。
async function openSaves(): Promise<SaveStorage | null> {
  requireCompression();
  return openBrowserSaves();
}

function loadFonts(): Promise<() => Promise<void>> {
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
      { urlOf: deployUrl, code },
    ),
  );
}

// 字体整个页面只下一次，图片重试时不重来。返回的 Promise 给出「等字体载好」的函数。
let fonts: ReturnType<typeof loadFonts> | null = null;
function startFonts(): ReturnType<typeof loadFonts> {
  fonts ??= loadFonts();
  return fonts;
}

// 语言定下来没有。定下来以前页面上不写字：读存档时语言文件可能还没下载完，先写英文再换掉不好看。
// 页面标题也在这时换成当前语言的。
function useSpoken(): () => boolean {
  const [spoken, setSpoken] = createSignal(false);
  onSettled(() => {
    languageReady()
      .then(() => {
        document.title = t('App.pageTitle');
        setSpoken(true);
      })
      .catch((error: unknown) => {
        console.error(error);
        setSpoken(true);
      });
  });
  return spoken;
}

function Waiting() {
  return (
    <main>
      <progress aria-hidden="true" />
    </main>
  );
}

export default function App() {
  const [state, setState] = createSignal<StartupState>({ phase: 'opening' });
  const [saveWarning, setSaveWarning] = createSignal(false);
  const [notice, setNotice] = createSignal('');
  const languageFailure = createLanguageFailure();

  const images = new ImageStore<ImageBitmap>({
    decode: atlas.decode,
    readPixels,
  });
  const start = createStartup<SaveStorage>(
    {
      openSaves,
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
        // 语言、字体和图片同时下载；字体等语言定下来就开始。
        const [, , waitFonts] = await Promise.all([
          images.load(imageNames(), onProgress).finally(() => {
            atlas.release();
          }),
          languageFailure.load(),
          startFonts(),
        ]);
        // 字体在进页面以前载好，页面第一次画出来就是它。
        await Promise.all([installChrome(document), waitFonts()]);
      },
    },
    setState,
  );
  const begin = () => {
    start().catch((error: unknown) => {
      console.error(error);
      setState(failed(FAILURE.start, error, false));
    });
  };
  onSettled(begin);

  const spoken = useSpoken();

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

  // 语言文件最长要等 8 秒，这期间放一个不带字的进度条。已经失败了就不等语言，先用英文。
  return (
    <Show when={spoken() || failure() !== null} fallback={<Waiting />}>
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
            <p role="status">{t('App.readingSaves')}</p>
          </main>
        </Match>
        <Match when={progress()}>
          {(current) => (
            <main>
              <p role="status">{t('App.loadingImages')}</p>
              <progress
                value={current().done}
                max={current().total}
                aria-label={t('App.imageProgress')}
              />
            </main>
          )}
        </Match>
        <Match when={failure()}>
          {(current) => (
            <main>
              <p role="alert">{current().message()}</p>
              <p>{current().detail?.()}</p>
              <button type="button" hidden={!current().retry} onClick={begin}>
                {t('App.retry')}
              </button>
            </main>
          )}
        </Match>
      </Switch>
      <p class="slow-hint" role="status" hidden={!slow()}>
        {t('App.slow')}
      </p>
      <BottomNotices
        notice={notice()}
        saveWarning={saveWarning()}
        languageFailed={languageFailure.name()}
        onCloseNotice={() => setNotice('')}
        onCloseSaveWarning={() => setSaveWarning(false)}
        onCloseLanguage={languageFailure.dismiss}
      />
    </Show>
  );
}
