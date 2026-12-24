// 通用检查报出来、但本来就该这样的地方。是毛病的要修，不往这里加。
// 每一条写到具体的屏、尺寸、语言、元素，被盖住的还要写盖住它的是什么。新写的。

import type { CheckName, Problem } from './checks';
import { COMPLETE_LANGUAGES, RTL_LANGUAGES, type TestedLanguage } from './env';

interface Exception {
  readonly check: CheckName;
  readonly screens: readonly string[];
  readonly sizes: readonly string[];
  /** 'any' 只给和文字无关的装饰图 */
  readonly codes: readonly TestedLanguage[] | 'any';
  /** 出问题的元素要匹配的 CSS 选择器 */
  readonly element: string;
  /** 元素上的文字 */
  readonly text?: RegExp;
  /** 被盖住时：盖住它的元素要匹配的选择器 */
  readonly by?: string;
  /** 横向放不下时：伸出去的是什么，整个匹配 */
  readonly sticking?: string;
  /** 文字伸出按钮时：从哪几边伸出去，整个匹配 */
  readonly sides?: string;
  /** 文字伸出按钮时：最多伸出去多少，按原版的像素算 */
  readonly within?: number;
  readonly reason: string;
}

const PHONES = ['320×568@2', '390×844@3'];
const TITLE_SCREENS = [
  '标题页',
  '标题页加语言没载到的提示',
  '标题页加离开地牢带回的话',
  '标题页加有新版本的提示',
];
const PROMPT_SCREENS = ['地牢界面加选格子的提示', '地牢界面加投掷的提示', '地牢界面加法杖的提示'];
const PROMPT_REASON =
  '原版 GameScene.prompt 把提示条放在离屏幕底 60 处，最后加进场景，本来就盖在 AttackIndicator 上面。' +
  '手机竖屏上提示条宽到右边时盖住攻击按钮一角。';
// 两种手机屏幕上都盖得到的语言。
const COVERED_ON_PHONES: readonly TestedLanguage[] = [
  'be',
  'cs',
  'de',
  'el',
  'en',
  'eo',
  'es',
  'fr',
  'he',
  'hu',
  'id',
  'it',
  'ko',
  'ms',
  'nl',
  'pl',
  'pt-BR',
  'ru',
  'sv',
  'tr',
  'uk',
  'vi',
  'ar',
  // 从右往左时两者一起换到左边。
  ...RTL_LANGUAGES,
];
const START_SCREENS = ['选职业页，没有存档', '选职业页，有存档', '选职业页，职业没解锁'];
// 阿拉伯语一行 16 个字体像素，比别的语言高，职业名伸出去的更多。
const TALL_LINES: readonly TestedLanguage[] = ['ar', 'ar-long'];

const EXCEPTIONS: readonly Exception[] = [
  {
    check: 'covered',
    screens: PROMPT_SCREENS,
    sizes: ['320×568@2'],
    codes: [...COVERED_ON_PHONES, 'zh-Hans'],
    element: 'button.pd-tag:has(.pd-tag-target)',
    by: '.pd-toast',
    reason: PROMPT_REASON,
  },
  {
    check: 'covered',
    screens: PROMPT_SCREENS,
    sizes: ['390×844@3'],
    codes: COVERED_ON_PHONES,
    element: 'button.pd-tag:has(.pd-tag-target)',
    by: '.pd-toast',
    reason: PROMPT_REASON,
  },
  {
    check: 'text',
    screens: TITLE_SCREENS,
    sizes: ['390×844@3', '844×390@3'],
    codes: ['es', 'pt-BR'],
    element: 'button.pd-dashboard-item',
    text: /^(Clasificación|Classificação)$/,
    reason: '原版 DashboardItem 的名字居中在图下面，没有外框，比图宽的名字伸到两边。',
  },
  {
    check: 'text',
    screens: START_SCREENS,
    sizes: ['390×844@3'],
    codes: ['fr'],
    element: 'button.pd-shield',
    text: /^CHASSERESSE$/,
    reason: '原版 ClassShield 的职业名居中在头像下面，没有外框，长名字伸到两边。',
  },
  {
    check: 'text',
    screens: START_SCREENS,
    sizes: ['844×390@3', '1280×720@1'],
    codes: [...COMPLETE_LANGUAGES, ...RTL_LANGUAGES].filter((code) => !TALL_LINES.includes(code)),
    element: 'button.pd-shield',
    sides: 'bottom',
    within: 8,
    reason:
      '原版 ClassShield.layout 横屏时头像和按钮一样高（都是 56），头像和名字合在一起上下居中，' +
      '名字在头像底下 2，下沿伸出按钮 2 加名字高度的一半，约 7。',
  },
  {
    check: 'text',
    screens: START_SCREENS,
    sizes: ['844×390@3'],
    codes: TALL_LINES,
    element: 'button.pd-shield',
    sides: 'bottom',
    within: 10.5,
    reason: '原因同上一条。阿拉伯语名字这一行高 14 左右，伸出约 10。',
  },
  {
    check: 'text',
    screens: START_SCREENS,
    sizes: ['1280×720@1'],
    codes: TALL_LINES,
    element: 'button.pd-shield',
    sides: 'bottom',
    within: 10.5,
    reason: '原因同上一条。',
  },
  {
    check: 'text',
    screens: TITLE_SCREENS,
    // 320 宽的竖屏上阿拉伯语的两列放宽了，名字不伸出去，见 pages.css。
    sizes: ['390×844@3', '844×390@3', '1280×720@1'],
    codes: ['ar'],
    element: 'button.pd-dashboard-item',
    text: /^(التصنيفات|حول اللعبة)$/,
    reason: '原版 DashboardItem 的名字居中在图下面，没有外框，比图宽的名字伸到两边。',
  },
  {
    check: 'covered',
    screens: PROMPT_SCREENS,
    sizes: ['320×568@2'],
    codes: ['ar-long'],
    element: 'button.pd-tool, button.pd-slot',
    by: '.pd-toast',
    reason:
      '原版 GameScene.prompt 的提示条顶边固定，字多时换行向下长，最后加进场景，盖在工具栏上面。' +
      '只有逐词换成的长句子在最小的屏幕上换行。',
  },
  {
    check: 'covered',
    screens: ['选职业页，职业没解锁'],
    sizes: ['844×390@3'],
    codes: ['ar-long'],
    element: 'button.pd-challenge',
    by: 'p.pd-unlock',
    reason:
      '原版 StartScene 先加挑战按钮、后加解锁说明，说明的字多时盖在按钮上。只有逐词换成的长句子有这么长。',
  },
  {
    check: 'covered',
    screens: ['选职业页，职业没解锁'],
    sizes: ['390×844@3'],
    codes: ['ar-long'],
    element: 'button.pd-shield',
    by: 'p.pd-unlock',
    reason: '原因同上一条：竖屏上盖到的是下面一排职业。',
  },
  {
    check: 'scroll',
    screens: [
      ...TITLE_SCREENS,
      '标题页的设置',
      '语言列表',
      '语言按钮打开的语言列表',
      '正在换语言的语言列表',
      '换语言失败的窗口',
      '退出时存档没写成',
    ],
    sizes: PHONES,
    codes: 'any',
    element: '.pd-title-page',
    sticking: 'span.pd-torches>canvas.pd-torch-canvas',
    reason: '画火焰的画布比火把大一圈，让火星飞出去；窄屏上画布伸出屏幕两边，页面裁掉它。',
  },
  {
    check: 'scroll',
    screens: ['排行榜', '排行榜里的数据页', '排行榜里的物品页', '排行榜里的徽章页'],
    sizes: PHONES,
    codes: 'any',
    element: '.pd-page',
    sticking: 'span.pd-record-shield>span.pd-flare.pd-flare-record',
    reason: '原版排行榜在每一行的盾牌后面转一圈光芒，靠屏幕左边的那部分在屏幕外面。',
  },
];

const near = ({ within = Infinity }: Exception, { beyond = 0 }: Problem): boolean =>
  beyond <= within;

function matches(e: Exception, screen: string, problem: Problem): boolean {
  return (
    e.check === problem.check &&
    e.screens.includes(screen) &&
    problem.target.matches(e.element) &&
    (e.text?.test(problem.target.textContent) ?? true) &&
    near(e, problem) &&
    (e.by === undefined || problem.by?.closest(e.by) != null) &&
    (e.sticking === undefined || problem.sticking === e.sticking) &&
    (e.sides === undefined || problem.sides === e.sides)
  );
}

/** 一种屏幕、一种语言用到的例外。用过哪些会记下来，扫完以后看有没有登记了却没出现的。 */
export function exceptionsFor(size: string, code: TestedLanguage) {
  const listed = EXCEPTIONS.filter(
    (e) => e.sizes.includes(size) && (e.codes === 'any' || e.codes.includes(code)),
  );
  const seen = new Set<Exception>();
  return {
    /** 这一屏上没有登记成例外的问题 */
    unexpected: (screen: string, problems: readonly Problem[]): Problem[] =>
      problems.filter((problem) => {
        const known = listed.filter((e) => matches(e, screen, problem));
        for (const e of known) {
          seen.add(e);
        }
        return known.length === 0;
      }),
    /** 登记了，但是它的哪一屏上都没有出现的例外 */
    unused: (): string[] =>
      listed.filter((e) => !seen.has(e)).map((e) => `${e.check}｜${e.element}`),
  };
}
