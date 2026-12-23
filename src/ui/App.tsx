/**
 * 应用的最外层：启动过程中显示进度和失败原因，启动完成后放上画布。
 *
 * 现在是哪一页记在 page 里：选职业页，或者地牢页。别的页面还没做。
 */
import { createSignal, Match, onSettled, Show, Switch } from 'solid-js';
import { decodeImage, readPixels } from '@platform/browser-images';
import { openBrowserSaves } from '@platform/browser-saves';
import type { SaveStorage } from '@platform/SaveStorage';
import { createSettings } from '@platform/Settings';
import { ImageStore } from '@render/textures/ImageStore';
import { ASSET_PATH } from './asset-path';
import { imageNames } from './image-names';
import { keepUrl } from './keep-url';
import { DungeonPage } from './pages/DungeonPage';
import type { DungeonExit, Launch } from './pages/pages';
import { StartScene } from './pages/StartScene';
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

type Page =
  | { readonly kind: 'start'; readonly error: string | null }
  | { readonly kind: 'dungeon'; readonly launch: Launch };

// 浏览器禁止存储时，读 localStorage 这个属性本身就抛错。
function browserStorage(): Storage | null {
  try {
    return window.localStorage;
  } catch {
    return null;
  }
}

export default function App() {
  const [state, setState] = createSignal<StartupState>({ phase: 'opening' });
  const [saveWarning, setSaveWarning] = createSignal(false);
  const [notice, setNotice] = createSignal('');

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
      },
      loadImages: async (onProgress) => {
        await images.load(imageNames(), onProgress);
        await installChrome(document);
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

  const [page, setPage] = createSignal<Page>({ kind: 'start', error: null });
  const settings = createSettings(browserStorage());

  const toStart = (error: string | null) => {
    setPage({ kind: 'start', error });
  };
  const launch = (next: Launch) => {
    setNotice('');
    setPage({ kind: 'dungeon', launch: next });
  };
  const exit = (to: DungeonExit) => {
    if (to.kind === 'menu') {
      setNotice(to.notice ?? '');
      toStart(null);
      return;
    }
    // 和原版一样，把这一局的挑战存进设置。
    settings.setChallenges(to.challenges);
    launch({
      kind: 'new',
      heroClass: to.heroClass,
      challenges: to.challenges,
      skipFirstStory: true,
    });
  };

  const startPage = () => {
    const current = page();
    return current.kind === 'start' ? current : null;
  };
  const dungeonLaunch = () => {
    const current = page();
    return current.kind === 'dungeon' ? current.launch : null;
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
          <Show when={startPage()} keyed>
            {(current) => (
              <StartScene settings={settings} error={current.error} onLaunch={launch} />
            )}
          </Show>
          <Show when={dungeonLaunch()} keyed>
            {(current) => (
              <DungeonPage
                launch={current}
                images={images}
                settings={settings}
                onExit={exit}
                onLaunchError={toStart}
                onError={(message, error) => {
                  setState(failed(message, error, false));
                }}
              />
            )}
          </Show>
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
      <p class="save-warning" role="alert" hidden={notice() === ''}>
        {notice()}
      </p>
      <p class="save-warning" role="alert" hidden={!saveWarning()}>
        存档没有写成功，现在关掉页面会丢进度。
      </p>
    </>
  );
}
