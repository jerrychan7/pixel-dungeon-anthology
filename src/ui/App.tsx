// 对应 [RankingsScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/RankingsScene.java#archs)。
/**
 * 应用的最外层：启动过程中显示进度和失败原因，启动完成后放上画布。
 *
 * 现在是哪一页记在 page 里，打开网页先到标题页。拱门背景放在这一层，菜单类的页面之间换页时不重建。
 *
 * 换语言时页面不刷新：写着字的部分包在 Relabel 里，按新语言重建，页面还是原来那一页，开着的窗口收起。
 * 标题页和地牢画面不重建，只换上面的字。
 * 地牢页不重建，它的画面自己按新语言重建这一局，见 [game-view.ts](/src/ui/game-view.ts)。图片和画布留着。
 */
import { FAILURE } from './failure-messages';
import { t } from './i18n';
import { t as pageText } from './pages/i18n';
import type { JSX } from '@solidjs/web';
import { createSignal, Errored, flush, onSettled, Show } from 'solid-js';
import { GAME_INFO } from '@content/game-info';
import { GameInput } from '@logic/GameInput';
import { requireCompression } from '@shared/encode-png';
import { AtlasImages } from '@platform/atlas-images';
import { browserAtlas, readPixels } from '@platform/browser-images';
import { openBrowserSaves } from '@platform/browser-saves';
import { isOutOfSpace, SaveNewerError, type SaveStorage } from '@platform/SaveStorage';
import { openTrialSaves } from '@platform/trial-saves';
import { ImageStore } from '@render/textures/ImageStore';
import { appSettings as settings } from './app-settings';
import { ASSET_PATH } from './asset-path';
import { BottomNotices } from './BottomNotices';
import { imageNames } from './image-names';
import { deployUrl } from './deploy-url';
import { createLanguageFailure } from './language-failure';
import { screenShown, updateReady } from './offline-session';
import { languageReady, onLanguageSwitched } from './language-session';
import { NewerSave } from './NewerSave';
import { loadInterfaceFonts } from './load-interface-fonts';
import { loadUiFonts } from './load-fonts';
import { setSaveFlush } from './save-wait';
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
import { fitPageScale } from './page-scale';
import { createStartup, failed, type StartupState } from './startup';
import { StartupPhase, Waiting } from './StartupPhase';
import { isTrial } from './trial';
import { agentHost } from './agent/host';
import { t as agentText } from './agent/i18n';
import { provideAssets } from './widgets/assets';
import { installChrome } from './widgets/chrome';

const assetUrlOf = (name: string) => deployUrl(`${ASSET_PATH}${name}`);
// 图片从一张大图里裁出来，界面画图用裁出的图的内存地址。
const atlas = new AtlasImages(assetUrlOf, browserAtlas);
provideAssets((name) => atlas.url(name));

// 启动时图片载入失败后重试，存档沿用已经交给规则代码的那一份。
let trialSaves: Promise<SaveStorage> | undefined;

// 缺了切图要用的接口时不往下走，归到浏览器不支持。
async function openSaves(): Promise<SaveStorage | null> {
  requireCompression();
  if (isTrial) {
    trialSaves ??= openTrialSaves();
    return trialSaves;
  }
  return openBrowserSaves(GAME_INFO.id);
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

// 载入图片、外框和界面字体。启动时发现存档是新版本写的话，NewerSave 也调用它。
async function loadLook(
  images: ImageStore<ImageBitmap>,
  onProgress: (done: number, total: number) => void,
  loadLanguage: () => Promise<unknown>,
): Promise<void> {
  // 语言、字体和图片同时下载；字体等语言定下来就开始。外框的切图和语言无关，图片到了就做。
  const [, , waitFonts] = await Promise.all([
    images
      .load(imageNames(), onProgress)
      .finally(() => {
        atlas.release();
      })
      .then(() => installChrome(document)),
    loadLanguage(),
    startFonts(),
  ]);
  // 字体在进页面以前载好，页面第一次画出来就是它。
  await waitFonts();
}

// NewerSave 用的载入。玩的途中发现的新版本存档，图片和字体早已载过。
function loadStartupLook(
  phase: StartupState['phase'],
  images: ImageStore<ImageBitmap>,
  loadLanguage: () => Promise<unknown>,
): Promise<void> {
  return phase === 'newer' ? loadLook(images, () => {}, loadLanguage) : Promise.resolve();
}

// 写不进去时提示玩家，参数是 null 表示以前没写成功的内容已经写进去了；发现存档是新版本写的时换成
// NewerSave。
function watchSaves(
  saves: SaveStorage,
  failed: (error: Error | null) => void,
  outdated: () => void,
): void {
  saves.failure.add({
    onSignal: (error) => {
      if (error instanceof SaveNewerError) {
        outdated();
      } else {
        failed(error);
      }
    },
  });
}

/** 游戏页的标题带上游戏的名字，和首页分得清。 */
function setTitle(): void {
  const title = `${pageText('TitleScene.name')} - ${t('App.pageTitle')}`;
  document.title = isTrial ? `${agentText('Agent.trial')} - ${title}` : title;
}

function trialLabel(state: StartupState, page: Page): string {
  return isTrial && state.phase === 'ready' && page.kind !== 'dungeon'
    ? agentText('Agent.trial')
    : '';
}

// 语言定下来没有。定下来以前页面上不写字：读存档时语言文件可能还没下载完，先写英文再换掉不好看。
// 页面标题也在这时换成当前语言的。
function useSpoken(): () => boolean {
  const [spoken, setSpoken] = createSignal(false);
  onSettled(() => {
    languageReady()
      .then(() => {
        setTitle();
        setSpoken(true);
      })
      .catch((error: unknown) => {
        console.error(error);
        setSpoken(true);
      });
  });
  return spoken;
}

// at 变了就把里面的内容拆掉重建，里面取的话才是新语言的。
function Relabel(props: { at: number; children: () => JSX.Element }) {
  return (
    <Show when={props.at} keyed>
      {(_at) => props.children()}
    </Show>
  );
}

// 换过几次语言，从 1 数起。换了以后改页面标题，再调用 switched。
function useSwitches(switched: () => void): () => number {
  const [switches, setSwitches] = createSignal(1);
  onSettled(() =>
    onLanguageSwitched(() => {
      setTitle();
      switched();
      setSwitches((count) => count + 1);
    }),
  );
  return switches;
}

function isSlow(state: StartupState): boolean {
  return (state.phase === 'opening' || state.phase === 'loading') && state.slow === true;
}

// 规则代码能读存档了没有。
let savesReady = false;

// AI 从标题页起就能看页面、开新局和读档。
function useAgent(
  phase: () => StartupState['phase'],
  page: () => Page,
  launch: (next: Launch) => void,
): void {
  onSettled(() =>
    agentHost.connect({
      page: () => {
        const now = phase();
        if (now !== 'ready') {
          return now === 'failed' || now === 'newer' ? 'other' : 'loading';
        }
        const { kind } = page();
        return kind === 'title' || kind === 'start' || kind === 'dungeon' ? kind : 'other';
      },
      savesReady: () => savesReady,
      challenges: () => settings.challenges(),
      launch: (next) => {
        // 刚离开地牢时先把旧的地牢页拆掉，新旧两页用同一块画布。
        flush();
        launch(next);
        flush();
      },
    }),
  );
}

export default function App() {
  const [state, setState] = createSignal<StartupState>({ phase: 'opening' });
  // 要提示的写存档错误，null 表示不用提示。
  const [saveError, setSaveError] = createSignal<Error | null>(null);
  const [notice, setNotice] = createSignal('');
  const languageFailure = createLanguageFailure();
  // 玩的途中写存档时发现存档是新版本写的。启动时发现的在 state 里。
  const [outdated, setOutdated] = createSignal(false);
  const newer = () => outdated() || state().phase === 'newer';

  const images = new ImageStore<ImageBitmap>({
    decode: atlas.decode,
    readPixels,
  });
  const start = createStartup<SaveStorage>(
    {
      openSaves,
      prepare: (saves) => {
        watchSaves(saves, setSaveError, () => setOutdated(true));
        prepareLogic(saves);
        savesReady = true;
        setSaveFlush(() => saves.flush(), saves.unwritten);
      },
      loadImages: async (onProgress) => {
        await loadLook(images, onProgress, () => languageFailure.load());
        // 这以后注册 service worker。NewerSave 载完不调用它：新版本刚装好时旧的 service worker
        // 收到注册后发的消息，Chrome 要多等大约 30 秒才启用新版本，刷新按钮就得多等这么久。
        screenShown();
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
  const loadNewerLook = () => loadStartupLook(state().phase, images, () => languageFailure.load());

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

  useAgent(() => (newer() ? 'newer' : state().phase), page, launch);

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

  // 按旧语言拼好存下来的话清掉。
  const switches = useSwitches(() => {
    // 字号跟着语言。地牢里按画面的倍数另算，见 game-view.ts。
    if (page().kind !== 'dungeon') {
      fitPageScale(settings.scaleUp());
    }
    // 重建出来的页面不再从黑色淡入一次。
    setFading(false);
    setNotice('');
    setPage((current) =>
      current.kind === 'start' && current.error !== null ? { ...current, error: null } : current,
    );
    languageFailure.dismiss();
  });

  // 存档是新版本写的时，页面上别的全部拆掉，只剩 NewerSave。
  // 语言文件最长要等 8 秒，这期间放一个不带字的进度条。已经失败了就不等语言，先用英文。
  return (
    <Show
      when={!newer() && (spoken() || state().phase === 'failed')}
      fallback={
        <Show when={newer() && spoken()} fallback={<Waiting />}>
          <NewerSave loadLook={loadNewerLook} />
        </Show>
      }
    >
      <Show
        when={state().phase === 'ready'}
        fallback={
          // 语言定下来以前只有失败页会走到这里，先写的是英文；定下来以后重建一次，换成选定的语言。
          <Show when={spoken()} fallback={<StartupPhase state={state()} onRetry={begin} />}>
            <Relabel at={switches()}>
              {() => <StartupPhase state={state()} onRetry={begin} />}
            </Relabel>
          </Show>
        }
      >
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
            hidden={['dungeon', 'intro', 'amulet'].includes(page().kind)}
            reversed={page().kind === 'surface'}
          />
          <div class={{ 'pd-fading': fading() }}>
            {/* 标题页自己换字，不在 Relabel 里。 */}
            <Show when={page().kind === 'title'}>
              <TitleScene images={images} onOpen={open} />
            </Show>
            <Relabel at={switches()}>
              {() => (
                <>
                  <Show when={startPage()} keyed>
                    {(current) => (
                      <StartScene
                        settings={settings}
                        error={current.error}
                        onLaunch={launch}
                        onIntro={(next) => {
                          go({ kind: 'intro', launch: next });
                        }}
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
                </>
              )}
            </Relabel>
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
      </Show>
      <Relabel at={switches()}>
        {() => (
          <>
            <p class="slow-hint" role="status" hidden={!isSlow(state())}>
              {t('App.slow')}
            </p>
            <BottomNotices
              trialLabel={trialLabel(state(), page())}
              notice={notice()}
              saveWarning={saveError() !== null}
              saveFull={isOutOfSpace(saveError())}
              languageFailed={languageFailure.name()}
              updateReady={updateReady() && state().phase === 'ready' && page().kind === 'title'}
              onCloseNotice={() => setNotice('')}
              onCloseSaveWarning={() => setSaveError(null)}
              onCloseLanguage={languageFailure.dismiss}
            />
          </>
        )}
      </Relabel>
    </Show>
  );
}
