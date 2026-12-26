// 变体名对应 docs/research/ 的子目录，仓库键对应 upstream.lock.json。gdx 只作参考，不是要移植的游戏。
const REPOS = {
  original: ['original/pixel-dungeon', 'original/PD-classes'],
  espd: ['espd'],
  sprouted: ['SproutedPixelDungeon'],
  shattered: ['shattered-pixel-dungeon'],
  yapd: ['YetAnotherPixelDungeon'],
  remixed: ['remixed-dungeon'],
  gdx: ['pixel-dungeon-gdx'],
} as const;

export type VariantId = keyof typeof REPOS;
export const VARIANT_IDS: readonly VariantId[] = Object.keys(REPOS).filter(
  (key): key is VariantId => Object.hasOwn(REPOS, key),
);

export function reposOf(variant: VariantId): readonly string[] {
  return REPOS[variant];
}

export function variantOf(repoKey: string): VariantId | undefined {
  return VARIANT_IDS.find((id) => reposOf(id).includes(repoKey));
}

export interface Selection {
  readonly variant?: VariantId;
  readonly all: boolean;
  readonly scope?: string;
}

function optionValue(option: string, value: string | undefined): string {
  if (value === undefined || value.trim() === '' || value.startsWith('-'))
    throw new Error(`${option} 后面要给一个值。`);
  return value;
}

/** 只取共用选项，其余参数按原序交还子命令。不给变体时用哪个范围由子命令决定。 */
export function parseSelection(args: readonly string[]): Selection & { rest: string[] } {
  let variant: VariantId | undefined;
  let all = false;
  let scope: string | undefined;
  const rest: string[] = [];
  for (let i = 0; i < args.length; i += 1) {
    const arg = args[i] ?? '';
    const [option] = arg.split('=', 1);
    if (option === '--all') {
      if (all || arg !== option) throw new Error('--all 只能写一次，不能带值。');
      all = true;
    } else if (option === '--variant' || option === '--scope') {
      const value = optionValue(option, arg === option ? args[++i] : arg.slice(option.length + 1));
      if (option === '--variant') {
        if (variant !== undefined) throw new Error('--variant 只能写一次。');
        variant = VARIANT_IDS.find((id) => id === value);
        if (variant === undefined)
          throw new Error(`不认识的变体：${value}。--variant 可选：${VARIANT_IDS.join('、')}。`);
      } else {
        if (scope !== undefined) throw new Error('--scope 只能写一次。');
        scope = normalizedScope(value);
      }
    } else rest.push(arg);
  }
  if (all && variant !== undefined) throw new Error('--variant 和 --all 不能一起用。');
  return { variant, all, scope, rest };
}

/** 允许复制链接里的路径或用点分隔的包名。文件名末尾的 .java 不拆开。 */
function normalizedScope(value: string): string {
  const path = value
    .trim()
    .replaceAll('\\', '/')
    .replace(/^(?:\.\/|\/)|\/$/g, '');
  const scope = path.includes('/') ? path : path.replace(/\.(?!java$)/g, '/');
  if (
    scope.split('/').some((part) => !part || part === '.' || part === '..') ||
    /[*?#:]/.test(scope)
  )
    throw new Error(`--scope 需要 Java 路径、包名或文件名：${value}`);
  return scope;
}

/** 只匹配连续的完整路径段，例如 hero 不会匹配 heroes，Hero.java 不会匹配 AntiHero.java。 */
export function matchesScope(repoKey: string, file: string, scope?: string): boolean {
  if (scope === undefined) return true;
  return `/pd.ignore/${repoKey}/${file}/`.includes(`/${normalizedScope(scope)}/`);
}
