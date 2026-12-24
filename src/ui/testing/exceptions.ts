// 通用检查报出来、但本来就该这样的地方。是毛病的要修，不往这里加。
// 每一条写到具体的屏、尺寸、语言、元素，被盖住的还要写盖住它的是什么。新写的。

import type { CheckName, Problem } from './checks';
import { COMPLETE_LANGUAGES, RTL_LANGUAGES, type TestedLanguage } from './env';
import { isSimulated } from './host';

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
  /** 只在模拟的页面里出现，真的 Chrome 里没有这个问题 */
  readonly simulatedOnly?: true;
  readonly reason: string;
}

const PHONES = ['320×568@2', '390×844@3'];
const TITLE_SCREENS = ['标题页', '标题页加语言没载到的提示', '标题页加离开地牢带回的话'];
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
  // 从右往左时两者一起换到左边。
  ...RTL_LANGUAGES,
];
const START_SCREENS = ['选职业页，没有存档', '选职业页，有存档', '选职业页，职业没解锁'];

const EXCEPTIONS: readonly Exception[] = [
  {
    check: 'text',
    screens: ['排行榜里的数据页', '排行榜里的物品页', '排行榜里的徽章页'],
    sizes: PHONES,
    codes: ['mirror-rtl'],
    element: 'button.pd-tab',
    simulatedOnly: true,
    reason:
      '测试语言在英文两边加方括号，长出四个字符，标签放不下；从左往右排也一样伸出去，和方向无关。',
  },
  {
    check: 'covered',
    screens: PROMPT_SCREENS,
    sizes: ['320×568@2'],
    codes: [...COVERED_ON_PHONES, 'he', 'zh-Hans'],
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
    check: 'covered',
    screens: PROMPT_SCREENS,
    sizes: PHONES,
    codes: ['ar', 'he', 'zh-Hans'],
    element: 'button.pd-tag:has(.pd-tag-target)',
    by: '.pd-toast',
    simulatedOnly: true,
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
    codes: [...COMPLETE_LANGUAGES, ...RTL_LANGUAGES],
    element: 'button.pd-shield',
    sides: 'bottom',
    within: 10,
    reason:
      '原版 ClassShield.layout 横屏时头像和按钮一样高（都是 56），名字的上沿在头像底下 2，' +
      '本来就伸到按钮下沿外面。',
  },
  {
    check: 'covered',
    screens: ['标题页加离开地牢带回的话'],
    sizes: ['320×568@2'],
    codes: ['de', 'fr'],
    element: 'button.pd-dashboard-item',
    by: 'p.save-warning',
    reason: '最小的屏幕上这句话很高，盖住下面一排图标的上沿。它只在存档失败后出现，可以关掉。',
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
    (e) =>
      e.sizes.includes(size) &&
      (e.codes === 'any' || e.codes.includes(code)) &&
      (e.simulatedOnly !== true || isSimulated()),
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
    /** 登记了，但是它的哪一屏上都没有出现的例外。模拟的页面以后要删，不查。 */
    unused: (): string[] =>
      isSimulated()
        ? []
        : listed.filter((e) => !seen.has(e)).map((e) => `${e.check}｜${e.element}`),
  };
}
