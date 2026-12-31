// 设置窗口，游戏里和标题页打开的内容不同：给了 game 是游戏里的。
// 对应 [WndSettings.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndSettings.java#WndSettings,TXT_ZOOM_IN,TXT_ZOOM_OUT,TXT_ZOOM_DEFAULT,TXT_SCALE_UP,TXT_IMMERSIVE,TXT_MUSIC,TXT_SOUND,TXT_BRIGHTNESS,TXT_QUICKSLOT,btnZoomOut,btnZoomIn,zoom,updateEnabled)。
// 横竖屏的按钮不移植，按窗口形状自动排版。「Immersive mode」改成浏览器的全屏，不保存：
// 浏览器只在玩家操作时让页面进全屏。第二格快捷栏归逻辑，不进设置。
// 选语言的一项和让 AI 玩游戏的开关是本项目加的。

import { createSignal, onSettled, Show, flush } from 'solid-js';
import { setToolsAllowed, toolsAllowed } from '../agent/allowed';
import { appSettings } from '../app-settings';
import { music, setSoundEffects } from '../audio';
import { fitPageScale } from '../page-scale';
import { language } from '@shared/i18n';
import { choices } from '../language-session';
import { Button } from '../widgets/Button';
import { Checkbox } from '../widgets/Checkbox';
import { playClick } from '../widgets/click';
import { LanguageList } from './LanguageList';
import { t as pageText } from '../pages/i18n';
import { t } from './i18n';
import { languageLabel } from './language-label';
import type { SettingsGame } from './settings-game';
import { steppedZoom, zoomButtons, zoomOffset } from './settings-state';
import { WindowSize } from './WindowSize';
import './windows.css';

function Zoom(props: { game: SettingsGame }) {
  const [zoom, setZoom] = createSignal(() => props.game.zoom());
  const change = (value: number) => {
    props.game.setZoom(value);
    appSettings.setZoom(zoomOffset(value, props.game.defaultZoom()));
    setZoom(value);
  };
  const step = (delta: number) => {
    const { game } = props;
    change(steppedZoom(game.zoom(), delta, game.minZoom(), game.maxZoom()));
  };
  const enabled = () => zoomButtons(zoom(), props.game.minZoom(), props.game.maxZoom());
  return (
    <div class="pd-zoom">
      <Button
        label={t('WndSettings.zoomOut')}
        disabled={!enabled().out}
        onClick={() => {
          step(-1);
        }}
      >
        -
      </Button>
      <Button
        onClick={() => {
          change(props.game.defaultZoom());
        }}
      >
        {t('WndSettings.defaultZoom')}
      </Button>
      <Button
        label={t('WndSettings.zoomIn')}
        disabled={!enabled().in}
        onClick={() => {
          step(1);
        }}
      >
        +
      </Button>
    </div>
  );
}

function TitleOptions() {
  const [scaleUp, setScaleUp] = createSignal(appSettings.scaleUp());
  const [fullscreen, setFullscreen] = createSignal(document.fullscreenElement !== null);
  onSettled(() => {
    const sync = () => {
      setFullscreen(document.fullscreenElement !== null);
    };
    document.addEventListener('fullscreenchange', sync);
    return () => {
      document.removeEventListener('fullscreenchange', sync);
    };
  });
  return (
    <>
      <Checkbox
        label={t('WndSettings.scaleUp')}
        checked={scaleUp()}
        onChange={(on) => {
          setScaleUp(on);
          appSettings.setScaleUp(on);
          fitPageScale(on);
        }}
      />
      <Show when={document.fullscreenEnabled}>
        <Checkbox
          label={t('WndSettings.immersive')}
          checked={fullscreen()}
          onChange={(on) => {
            const request = on
              ? document.documentElement.requestFullscreen()
              : document.exitFullscreen();
            request.catch((error: unknown) => {
              console.warn('全屏没有切换成功。', error);
            });
          }}
        />
      </Show>
    </>
  );
}

function GameOptions(props: { game: SettingsGame }) {
  const [brightness, setBrightness] = createSignal(appSettings.brightness());
  const [quickslot, setQuickslot] = createSignal(() => props.game.secondQuickslot());
  return (
    <>
      <Checkbox
        label={t('WndSettings.brightness')}
        checked={brightness()}
        onChange={(on) => {
          setBrightness(on);
          appSettings.setBrightness(on);
          props.game.setBrightness(on);
        }}
      />
      <Checkbox
        label={t('WndSettings.quickslot')}
        checked={quickslot()}
        onChange={(on) => {
          setQuickslot(on);
          props.game.setSecondQuickslot(on);
        }}
      />
    </>
  );
}

// 「语言：日本語 (42%)」，写界面现在显示的语言：按钮用界面字体，名字里的字一定都有。启动时没载到语言
// 文件时界面是英文，这里写英文。?lang=test 不在 choices 里，只写「语言」。
function currentLanguage() {
  return choices.find(({ code }) => code === language());
}

function LanguageChoice(props: { onClick: () => void }) {
  const shown = () => {
    const found = currentLanguage();
    return found === undefined ? '' : `: ${languageLabel(found.code, found.percent)}`;
  };
  return (
    <Button onClick={props.onClick}>
      {t('Language.label')}
      {shown()}
    </Button>
  );
}

export function WndSettings(props: { game?: SettingsGame | undefined }) {
  const [choosing, setChoosing] = createSignal(false);
  const [musicOn, setMusicOn] = createSignal(appSettings.music());
  const [soundOn, setSoundOn] = createSignal(appSettings.soundFx());
  const [agentOn, setAgentOn] = createSignal(toolsAllowed());
  let list: HTMLDivElement | undefined;
  const options = () => (
    <div
      class="pd-settings"
      ref={(element) => {
        list = element;
      }}
    >
      <WindowSize of="WndSettings" />
      <Show when={props.game} fallback={<TitleOptions />}>
        {(game) => <Zoom game={game()} />}
      </Show>
      <Checkbox
        label={t('WndSettings.music')}
        checked={musicOn()}
        onChange={(on) => {
          setMusicOn(on);
          appSettings.setMusic(on);
          music.enable(on);
        }}
      />
      <Checkbox
        label={t('WndSettings.sound')}
        checked={soundOn()}
        onChange={(on) => {
          setSoundOn(on);
          appSettings.setSoundFx(on);
          setSoundEffects(on);
          // 原版改完以后再放一次：打开时听到这一次，关掉时只听到按下那一次。
          playClick();
        }}
      />
      <Show when={props.game}>{(game) => <GameOptions game={game()} />}</Show>
      <Checkbox
        label={t('WndSettings.agent')}
        checked={agentOn()}
        onChange={(on) => {
          setAgentOn(on);
          setToolsAllowed(on);
        }}
      />
      <LanguageChoice
        onClick={() => {
          setChoosing(true);
        }}
      />
    </div>
  );
  return (
    <Show when={choosing()} fallback={options()}>
      <LanguageList
        inGame={props.game !== undefined}
        backText={pageText('ExitButton.back')}
        groupLabel={t('Language.label')}
        onBack={() => {
          setChoosing(false);
          // 设置项重新建出来以后，焦点放回最后那个语言按钮。
          flush();
          [...(list?.querySelectorAll('button') ?? [])].at(-1)?.focus();
        }}
      />
    </Show>
  );
}
