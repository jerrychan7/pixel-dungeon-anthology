// 扫描用的清单：每个页面、每个窗口怎样摆出来。新增了页面或窗口要在这里加一项，
// 没加的话 screens.ui.test.tsx 会列出漏掉的文件。新写的。

import { ResultDescriptions } from '@content/ResultDescriptions';
import { chapterText, introText } from '@content/story-texts';
import { Badges } from '@logic/Badges';
import { HeroSubClass } from '@logic/actors/hero/HeroSubClass';
import { Dungeon } from '@logic/Dungeon';
import { GLog } from '@logic/GLog';
import { GameInput } from '@logic/GameInput';
import { GameQueries } from '@logic/GameQueries';
import { Journal } from '@logic/Journal';
import { t as heroText } from '@logic/actors/hero/i18n';
import { t as mobText } from '@logic/actors/mobs/i18n';
import { t as npcText } from '@logic/actors/mobs/npcs/i18n';
import { t as itemText } from '@logic/items/i18n';
import { t as wandText } from '@logic/items/wands/i18n';
import { t as featureText } from '@logic/levels/features/i18n';
import { Play } from '@logic/testing/play';
import { Utils } from '@shared/Utils';
import { capitalizeShown } from '@shared/i18n';
import type { JSX } from '@solidjs/web';
import { UnsupportedBrowserError } from '@platform/SaveOpener';
import { ImageLoadError } from '@render/textures/ImageStore';
import { vi } from 'vitest';
import { appSettings } from '../app-settings';
import { BottomNotices } from '../BottomNotices';
import { FAILURE } from '../failure-messages';
import { NewerSave } from '../NewerSave';
import { setSaveFlush } from '../save-wait';
import { failed, type StartupState } from '../startup';
import { StartupPhase } from '../StartupPhase';
import type { Session, WindowData } from '../game-session';
import { windowContent, type WindowContent } from '../DungeonUi';
import { t as uiText } from '../i18n';
import { t as hudText } from '../hud/i18n';
import { AboutScene } from '../pages/AboutScene';
import { AmuletScene } from '../pages/AmuletScene';
import { BadgesScene } from '../pages/BadgesScene';
import { InterlevelScene } from '../pages/InterlevelScene';
import { IntroScene } from '../pages/IntroScene';
import { RankingsScene } from '../pages/RankingsScene';
import { StartScene } from '../pages/StartScene';
import { SurfaceScene } from '../pages/SurfaceScene';
import { TitleScene } from '../pages/TitleScene';
import { setSettingsGame } from '../windows/settings-game';
import {
  type Game,
  onCleanUp,
  press,
  setUp,
  settle,
  show,
  showHud,
  startGame,
  type TestedLanguage,
} from './env';
import type { Component } from './components';
import type { Viewport } from './viewports';

export interface Screen {
  readonly name: string;
  /** 这一屏摆出了哪些组件，见 components.ts。扫描时逐个核对页面上真的有 */
  readonly covers: readonly Component[];
  readonly show: (viewport: Viewport, code: TestedLanguage) => Promise<void> | void;
}

// 画布上画什么这里不查，每一屏都画的话扫描会慢很多，换成什么也不画。
vi.mock('../pages/torch-canvas', () => ({ startTorches: () => () => {} }));
vi.mock('../pages/surface-canvas', () => ({ startSurface: () => ({ stop() {} }) }));
// 许可原文用一段固定的、有长行和长网址的文字代替，名字带 seroval 的那份取不到。
vi.mock('../windows/license-text', () => ({
  licenseUrl: (file: string) => `/${file}`,
  loadLicenseText: async (file: string) => {
    if (file.includes('seroval')) {
      throw new Error(file);
    }
    return 'Permission is hereby granted, free of charge, to any person obtaining a copy of this software.\nhttps://example.com/a/very/long/address/that/does/not/have/any/place/to/break/at/all\n'.repeat(
      20,
    );
  },
}));

const none = () => {};
// 页面只把它交给画布，画布在这里换掉了。
// oxlint-disable-next-line typescript/consistent-type-assertions, typescript/no-unsafe-type-assertion
const images = {} as Parameters<typeof TitleScene>[0]['images'];

function query<E extends Element = HTMLElement>(selector: string, index = 0): E {
  const found = document.querySelectorAll<E>(selector);
  const element = index < 0 ? found[found.length + index] : found[index];
  if (element === undefined) {
    throw new Error(`页面上没有第 ${index} 个 ${selector}，这一屏的摆法要跟着组件改。`);
  }
  return element;
}

async function click(selector: string, index = 0): Promise<void> {
  press(query(selector, index));
  await settle();
}

// ---- 地牢以外的页面 ----

/** 开局以后关掉这一层：逻辑里有数据，但不在地牢里。 */
function outsideDungeon(prepare: (play: Play) => void = none): void {
  const play = new Play(1);
  play.start('WARRIOR');
  prepare(play);
  GameInput.closeLevel();
}

function unlockBadges(): void {
  Badges.validateGrimWeapon();
  Badges.validateNightHunter();
  Badges.validateDeathFromFire();
  Badges.validateDeathFromPoison();
  Badges.validateDeathFromHunger();
}

function answerFetch(respond: () => Promise<Response>): void {
  vi.stubGlobal('fetch', respond);
  onCleanUp(() => {
    vi.unstubAllGlobals();
  });
}

function page(
  name: string,
  covers: Component | readonly Component[],
  ui: () => JSX.Element,
  options: { prepare?: () => void; after?: () => Promise<void> } = {},
): Screen {
  return {
    name,
    covers: [covers].flat(),
    async show(viewport, code) {
      (options.prepare ?? outsideDungeon)();
      await setUp(viewport, code);
      show(ui);
      await settle();
      await options.after?.();
    },
  };
}

const startPage = () => (
  <StartScene settings={appSettings} error={null} onLaunch={none} onIntro={none} onBack={none} />
);

/** 有一份战士的存档，上次选的是它。 */
function savedGame(): void {
  appSettings.setLastClass('WARRIOR');
  appSettings.setIntro(true);
  outsideDungeon(() => {
    GameInput.save();
  });
}

function noSave(heroClass: 'WARRIOR' | 'HUNTRESS'): () => void {
  return () => {
    appSettings.setLastClass(heroClass);
    appSettings.setIntro(true);
    new Play(1);
  };
}

function rankedGames(): void {
  outsideDungeon(() => {
    unlockBadges();
    Dungeon.fail(Utils.format(ResultDescriptions.HUNGER, Dungeon.depth));
  });
}

const rankings = () => <RankingsScene onBack={none} />;

function startScreens(): Screen[] {
  const open = (name: string, covers: Component, after: () => Promise<void>) =>
    page(name, covers, startPage, { prepare: noSave('WARRIOR'), after });
  return [
    page('选职业页，没有存档', 'StartScene', startPage, { prepare: noSave('WARRIOR') }),
    page('选职业页，有存档', 'StartScene', startPage, { prepare: savedGame }),
    page('选职业页，职业没解锁', 'StartScene', startPage, { prepare: noSave('HUNTRESS') }),
    page(
      '打开存档出错',
      'WndError',
      () => (
        <StartScene
          settings={appSettings}
          error={uiText('Failure.openSavesDetail')}
          onLaunch={none}
          onIntro={none}
          onBack={none}
        />
      ),
      { prepare: noSave('WARRIOR') },
    ),
    page('选职业页的覆盖存档确认', 'WndDialog', startPage, {
      prepare: savedGame,
      after: () => click('.pd-start-actions button', 1),
    }),
    open('职业说明', 'WndClass', () => click('.pd-shield')),
    open('挑战没解锁', 'WndDialog', () => click('.pd-challenge')),
    {
      name: '选挑战',
      covers: ['WndChallenges'],
      async show(viewport, code) {
        noSave('WARRIOR')();
        outsideDungeon(() => {
          Badges.validateVictory();
        });
        await setUp(viewport, code);
        show(startPage);
        await settle();
        await click('.pd-challenge');
      },
    },
  ];
}

function rankingScreens(): Screen[] {
  const tab = (name: string, index: number, more: Component[] = []): Screen =>
    page(name, ['WndRanking', ...more], rankings, {
      prepare: rankedGames,
      after: async () => {
        await click('.pd-record');
        await click('.pd-tab', index);
      },
    });
  return [
    page('排行榜，还没有记录', 'RankingsScene', rankings),
    page('排行榜', 'RankingsScene', rankings, { prepare: rankedGames }),
    tab('排行榜里的数据页', 0),
    tab('排行榜里的物品页', 1),
    tab('排行榜里的徽章页', 2, ['BadgesList']),
  ];
}

const about = () => <AboutScene onBack={none} />;

/** 打开清单里名称是 name 的那一项。 */
async function licenseText(name: string): Promise<void> {
  await click('.pd-about-licenses');
  const names = [...document.querySelectorAll('.pd-licenses .pd-license-name')];
  await click(
    '.pd-licenses .pd-button',
    names.findIndex((element) => element.textContent === name),
  );
}

function otherPages(): Screen[] {
  const title = () => <TitleScene images={images} onOpen={none} />;
  const badges = () => <BadgesScene onBack={none} />;
  const earned = () => {
    outsideDungeon(unlockBadges);
  };
  return [
    page('标题页', ['TitleScene', 'LanguageButton', 'ExitButton', 'TitleExit'], title),
    page('退出时存档没写成', 'WndDialog', title, {
      after: async () => {
        setSaveFlush(() => Promise.reject(new Error('满了')));
        onCleanUp(() => {
          setSaveFlush(() => Promise.resolve());
        });
        await click('.pd-exit');
        await vi.waitFor(() => {
          if (document.querySelector('.pd-window') === null) {
            throw new Error('窗口还没开');
          }
        });
        await settle();
      },
    }),
    page('语言按钮打开的语言列表', 'LanguageList', title, {
      after: () => click('.pd-lang'),
    }),
    page('标题页的设置', ['WndSettings'], title, {
      after: () => click('.pd-prefs'),
    }),
    page('语言列表', 'LanguageList', title, {
      after: async () => {
        await click('.pd-prefs');
        await click('.pd-settings button', -1);
      },
    }),
    page('正在换语言的语言列表', 'LanguageList', title, {
      after: async () => {
        // 下载一直没有结果，停在换到一半的样子。收掉页面时下载中止。
        answerFetch(() => new Promise<Response>(() => {}));
        await click('.pd-lang');
        await click('.pd-languages button', 1);
      },
    }),
    page('换语言失败的窗口', 'WndDialog', title, {
      after: async () => {
        answerFetch(() => Promise.resolve(new Response('', { status: 500 })));
        await click('.pd-lang');
        await click('.pd-languages button', 1);
        await vi.waitFor(() => {
          if (document.querySelectorAll('dialog').length < 2) {
            throw new Error('还没有失败');
          }
        });
        await settle();
      },
    }),
    page('徽章页', ['BadgesScene', 'ExitButton'], badges, { prepare: earned }),
    page('徽章说明', 'WndBadge', badges, {
      prepare: earned,
      after: () => click('button.pd-badge-cell'),
    }),
    startup('启动时读存档', { phase: 'opening' }),
    page('存档是新版本写的', 'NewerSave', () => <NewerSave loadLook={() => Promise.resolve()} />),
    startup('启动时载入图片', { phase: 'loading', done: 3, total: 10 }),
    startup(
      '启动失败可以重试',
      failed(FAILURE.images, new ImageLoadError(['items.png'], undefined), true),
    ),
    startup('启动失败不能重试', failed(FAILURE.unsupported, new UnsupportedBrowserError(), false)),
    // 离开地牢带回的话只在地牢以外出现。
    page('标题页加语言没载到的提示', 'BottomNotices', title, {
      after: async () => {
        await showMeasuredNotices({ languageFailed: 'Deutsch' });
      },
    }),
    page('标题页加离开地牢带回的话', 'BottomNotices', title, {
      after: async () => {
        await showMeasuredNotices({ notice: uiText('App.saveFailed') });
      },
    }),
    page('标题页加有新版本的提示', 'BottomNotices', title, {
      after: async () => {
        await showMeasuredNotices({ updateReady: true });
      },
    }),
    page('关于页', 'AboutScene', about),
    page('开源许可', ['WndLicenses', 'WindowHost', 'GameWindow'], about, {
      after: () => click('.pd-about-licenses'),
    }),
    page('许可原文', 'WndLicenseText', about, { after: () => licenseText('Pixel Dungeon') }),
    page('许可原文取不到', 'WndLicenseText', about, { after: () => licenseText('seroval') }),
    page('介绍页', ['IntroScene', 'WndStory'], () => <IntroScene onDone={none} />),
    page('护身符页', 'AmuletScene', () => (
      <AmuletScene noText={false} onExit={none} onStay={none} />
    )),
    page('地面结局页', 'SurfaceScene', () => (
      <SurfaceScene
        heroClass="WARRIOR"
        night={false}
        badge="HAPPY_END"
        images={images}
        onGameOver={none}
        onError={none}
      />
    )),
    page('换层过场', 'InterlevelScene', () => (
      <InterlevelScene
        mode="resurrect"
        run={none}
        fadesMusic={() => false}
        onDone={none}
        onError={none}
      />
    )),
  ];
}

// ---- 地牢里 ----

/** 四个右边标签、日志都在的地牢界面数据。 */
function crowdedHud(game: Game): Game['hud'] {
  const { play, hud, frame } = game;
  // 真实开局里没有敌人、战利品和可以继续走的路，换成一份四个标签都有的数据。
  const view = {
    ...GameQueries.hud(),
    hp: 4,
    visibleEnemies: 2,
    canResume: true,
    gold: 123456,
    exit: { ...GameQueries.hud().exit, known: true },
    loot: { key: 'item:1', look: { image: 5, glowing: null }, topLeft: '3' },
  };
  const real = { ...GameQueries };
  GameQueries.hud = () => view;
  GameQueries.heroBuffs = () => [
    { icon: 1, name: 'buff' },
    { icon: 2, name: 'buff' },
  ];
  GameQueries.adjacentEnemies = () => [{ char: 3, look: { kind: 'rat' }, cell: 2 }];
  onCleanUp(() => {
    Object.assign(GameQueries, real);
  });
  frame(() => {
    play.view.notify({ kind: 'heroTurn' });
    play.view.notify({ kind: 'heroBuffsChanged' });
    play.view.notify({ kind: 'pickedUp', look: { image: 5, glowing: null } });
    GLog.w(() => uiText('App.saveFailed'));
  });
  return hud;
}

function inDungeon(
  name: string,
  covers: readonly Component[],
  open: (game: Game, session: Session<WindowContent>) => Promise<void> | void,
  { hud = false }: { hud?: boolean } = {},
): Screen {
  return {
    name,
    covers,
    async show(viewport, code) {
      const game = startGame();
      await setUp(viewport, code);
      showHud(hud ? crowdedHud(game) : game.hud, { windows: game.session.stack });
      await open(game, game.session);
      await settle();
    },
  };
}

function window_(name: string, covers: Component, data: (game: Game) => WindowData): Screen {
  return inDungeon(name, [covers, 'WindowHost', 'GameWindow'], (game, session) => {
    const content = data(game);
    session.stack.open({
      label: name,
      content: windowContent(content),
      ...(content.kind === 'story' ? { frame: 'scroll' as const } : {}),
    });
  });
}

type Dialog = Extract<WindowData, { kind: 'dialog' }>['question'];

function dialog(
  name: string,
  question: () => Partial<Omit<Dialog, 'options'>> & { text: string; options: readonly string[] },
): Screen {
  return window_(name, 'WndDialog', () => {
    const { options, ...rest } = question();
    return {
      kind: 'dialog',
      question: {
        ...rest,
        kind: 'dialog',
        id: 1,
        icon: rest.icon ?? { char: { kind: 'rat' } },
        title: rest.title ?? '',
        closable: true,
        options: options.map((label) => ({ label, enabled: true })),
      },
      onOption: none,
    };
  });
}

function dialogScreens(): Screen[] {
  return [
    dialog('幽灵给奖励', () => ({
      title: npcText('Ghost.name'),
      text: npcText('Ghost.rose1'),
      options: [npcText('Ghost.weapon'), npcText('Ghost.armor')],
    })),
    dialog('老法杖匠给奖励', () => ({
      title: npcText('Wandmaker.name'),
      text: npcText('Wandmaker.message'),
      options: [npcText('Wandmaker.battle'), npcText('Wandmaker.nonBattle')],
    })),
    dialog('选进阶职业', () => ({
      text: HeroSubClass.desc('GLADIATOR') + '\n\n' + HeroSubClass.desc('BERSERKER'),
      options: [
        capitalizeShown(HeroSubClass.title('GLADIATOR')),
        capitalizeShown(HeroSubClass.title('BERSERKER')),
        itemText('TomeOfMastery.decideLater'),
      ],
    })),
    dialog('复活', () => ({
      text: heroText('WndResurrect.message'),
      options: [heroText('WndResurrect.yes'), heroText('WndResurrect.no')],
    })),
    dialog('跳下深渊', () => ({
      title: featureText('Chasm.title'),
      text: featureText('Chasm.jump'),
      options: [featureText('Chasm.yes'), featureText('Chasm.no')],
    })),
    dialog('出售', () => ({
      text: itemText('Trade.sale', {
        item: GameQueries.bags().equipped[0]?.name ?? '',
        price: 100,
      }),
      options: [
        itemText('Trade.sellOne', { price: 100 }),
        itemText('Trade.sellAll', { price: 1000 }),
        itemText('Trade.cancel'),
      ],
    })),
    window_('只有一句话的提示', 'WndDialog', () => ({
      kind: 'message',
      text: uiText('App.saveFailed'),
    })),
    window_('很短的提示', 'WndDialog', () => ({ kind: 'message', text: heroText('Hero.leave') })),
  ];
}

function infoScreens(): Screen[] {
  return [
    inDungeon('英雄窗口', ['WndHero'], (_, session) => {
      session.openHero();
    }),
    inDungeon('图鉴', ['WndCatalogus'], (_, session) => {
      session.openCatalogue();
    }),
    inDungeon('日志簿', ['WndJournal'], async (_, session) => {
      for (const feature of [
        'ALCHEMY',
        'GARDEN',
        'WELL_OF_HEALTH',
        'GHOST',
        'WANDMAKER',
      ] as const) {
        Journal.add(feature);
      }
      session.openHero();
      await settle();
      // 英雄窗口里第二个按钮打开日志簿。
      await click('dialog button', 1);
    }),
    window_('查看地形', 'WndInfoCell', () => {
      const view = GameQueries.describeCell(GameQueries.hud().pos);
      const near =
        view.kind === 'terrain' ? view : GameQueries.describeCell(GameQueries.hud().pos + 1);
      if (near.kind !== 'terrain') {
        throw new Error('英雄脚下和旁边都不是地形。');
      }
      return { kind: 'cellInfo', view: near };
    }),
    window_('查看怪物', 'WndInfoMob', () => ({
      kind: 'mobInfo',
      view: {
        kind: 'mob',
        look: { kind: 'rat' },
        title: mobText('Yog.name'),
        text: mobText('Yog.desc'),
        health: 0.5,
        buffs: [],
        subject: 'actors.mobs.Yog',
      },
    })),
    window_('查看植物', 'WndInfoPlant', () => ({
      kind: 'plantInfo',
      view: {
        kind: 'plant',
        image: 1,
        title: mobText('King.name'),
        text: mobText('King.desc'),
        subject: 'plants.Earthroot',
      },
    })),
    window_('图鉴里的说明', 'WndInfoItem', () => ({
      kind: 'itemInfo',
      look: { image: 5, glowing: null },
      title: itemText('TomeOfMastery.name'),
      titleTone: 'normal',
      text: itemText('TomeOfMastery.info'),
      subject: 'items.TomeOfMastery',
    })),
  ];
}

function bagScreens(): Screen[] {
  const openBag: Screen['show'] = async (viewport, code) => {
    await inDungeon('', [], (_, session) => {
      session.openBag('backpack');
    }).show(viewport, code);
  };
  return [
    { name: '背包', covers: ['WndBag'], show: openBag },
    inDungeon('挑一件放进快捷栏', ['WndBag'], (_, session) => {
      session.selectQuickslot(1);
    }),
    {
      name: '物品窗口',
      covers: ['WndItem'],
      async show(viewport, code) {
        await openBag(viewport, code);
        await click('.pd-bag button');
      },
    },
    window_('铁匠重铸', 'WndBlacksmith', () => ({
      kind: 'blacksmith',
      question: { kind: 'reforge', id: 1, char: { kind: 'rat' } },
      pick: none,
      verify: () => true,
      reforge: none,
    })),
    window_('章节故事', 'WndStory', () => ({
      kind: 'story',
      text: chapterText(0) ?? introText(),
      onClose: none,
    })),
  ];
}

/** 游戏里的设置要有画面登记的接口，菜单里才有「设置」按钮。 */
function withSettingsGame(): void {
  setSettingsGame({
    zoom: () => 3,
    minZoom: () => 2,
    maxZoom: () => 5,
    defaultZoom: () => 3,
    setZoom: none,
    setBrightness: none,
    secondQuickslot: () => true,
    setSecondQuickslot: none,
    setFrozen: none,
  });
  onCleanUp(() => {
    setSettingsGame(null);
  });
}

function menuScreens(): Screen[] {
  const menu = (
    name: string,
    covers: readonly Component[],
    after: () => Promise<void> = async () => {},
  ) =>
    inDungeon(name, covers, async (_, session) => {
      withSettingsGame();
      session.openMenu();
      await settle();
      await after();
    });
  return [
    menu('游戏菜单', ['WndGame']),
    inDungeon('死后的游戏菜单', ['WndGame'], (_, session) => {
      Dungeon.hero.HP = 0;
      session.openMenu();
    }),
    menu('游戏里的设置', ['WndSettings'], () => click('dialog button')),
    menu('游戏里的语言列表', ['LanguageList'], async () => {
      await click('dialog button');
      await click('.pd-settings button', -1);
    }),
    window_('这一局开的挑战', 'WndChallenges', () => ({ kind: 'challenges', checked: 5 })),
  ];
}

// crowdedHud 摆出来的地牢界面上有的组件。
const CROWDED: readonly Component[] = [
  'Hud',
  'StatusPane',
  'Toolbar',
  'QuickSlot',
  'Tag',
  'AttackIndicator',
  'DangerIndicator',
  'LootIndicator',
  'ResumeButton',
  'BuffIndicator',
  'Compass',
  'GameLog',
  'GoldIndicator',
  'PickedUpItem',
  'status-particles',
  'hud-sprite',
];

function die({ hud, frame }: Game): void {
  frame(() => {
    hud.handle({ kind: 'gameOver' });
  });
}

function hudScreens(): Screen[] {
  const prompt = (name: string, text: () => string): Screen => ({
    name,
    covers: ['Hud', 'Toast'],
    async show(viewport, code) {
      const game = startGame();
      await setUp(viewport, code);
      showHud(crowdedHud(game), { prompt: text() });
      await settle();
    },
  });
  return [
    inDungeon('地牢界面', CROWDED, none, { hud: true }),
    prompt('地牢界面加选格子的提示', () => hudText('Toolbar.examinePrompt')),
    prompt('地牢界面加投掷的提示', () => itemText('Item.throwPrompt')),
    prompt('地牢界面加法杖的提示', () => wandText('Wand.prompt')),
    inDungeon('地牢界面，动作进行中', ['BusyIndicator'], ({ hud, frame }) => {
      const view = { ...GameQueries.hud(), ready: false };
      const real = { ...GameQueries };
      GameQueries.hud = () => view;
      onCleanUp(() => {
        Object.assign(GameQueries, real);
      });
      frame(() => {
        hud.handle({ kind: 'heroTurn' });
      });
    }),
    inDungeon('得到徽章的横幅', ['BadgeBanner'], ({ hud, frame }) => {
      frame(() => {
        hud.handle({ kind: 'badge', badge: 'DEATH_FROM_FIRE' });
      });
    }),
    inDungeon('死后的地牢界面', ['Hud', 'Banner'], die),
    {
      name: '死后的地牢界面加存档失败的提示',
      covers: ['Banner', 'BottomNotices'],
      async show(viewport, code) {
        const game = startGame();
        await setUp(viewport, code);
        showHud(crowdedHud(game));
        die(game);
        await showMeasuredNotices({ saveWarning: true });
      },
    },
    notices('地牢里存档失败的提示', { saveWarning: true }),
    notices('地牢里语言没载到的提示', { languageFailed: 'Deutsch' }),
    notices('地牢里两条提示同时出现', { saveWarning: true, languageFailed: 'Deutsch' }),
  ];
}

function startup(name: string, state: StartupState): Screen {
  return page(name, 'StartupPhase', () => <StartupPhase state={state} onRetry={none} />);
}

/** 地牢界面上面再出一条提示。 */
function notices(name: string, shown: Parameters<typeof showNotices>[0]): Screen {
  return {
    name,
    // 存档失败的提示排在前面，这时语言的提示还不显示。
    covers:
      shown.saveWarning === true || shown.languageFailed === undefined
        ? ['BottomNotices']
        : ['BottomNotices', 'LanguageNotice'],
    async show(viewport, code) {
      const game = startGame();
      await setUp(viewport, code);
      showHud(crowdedHud(game));
      await showMeasuredNotices(shown);
    },
  };
}

function showNotices(shown: {
  notice?: string;
  saveWarning?: boolean;
  languageFailed?: string;
  updateReady?: boolean;
}) {
  show(() => (
    <BottomNotices
      notice={shown.notice ?? ''}
      saveWarning={shown.saveWarning ?? false}
      languageFailed={shown.languageFailed ?? null}
      updateReady={shown.updateReady ?? false}
      onCloseNotice={none}
      onCloseSaveWarning={none}
      onCloseLanguage={none}
    />
  ));
}

/** 出提示，并等它的高度量好（标题页和死后的横幅按它让位）：ResizeObserver 的回调要到浏览器画下一帧时才跑。 */
async function showMeasuredNotices(shown: Parameters<typeof showNotices>[0]) {
  showNotices(shown);
  await new Promise(requestAnimationFrame);
  await settle();
}

export const SCREENS: readonly Screen[] = [
  ...otherPages(),
  ...startScreens(),
  ...rankingScreens(),
  ...hudScreens(),
  ...bagScreens(),
  ...menuScreens(),
  ...infoScreens(),
  ...dialogScreens(),
];
