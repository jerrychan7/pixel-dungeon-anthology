// 无损 WebP 的编码：有 sharp 用 sharp；装不上 sharp 的机器（例如 Termux，sharp 没有安卓的预编译包）
// 用系统装的 cwebp。两条路的参数相同，同一版 libwebp 编出的字节相同。新写的。

import { execFile, execFileSync } from 'node:child_process';
import { mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { promisify } from 'node:util';
import type { RawImage } from '../../../src/shared/encode-png.ts';

const run = promisify(execFile);
const require = createRequire(import.meta.url);

// exact 保留透明像素下的颜色：标题页的火把用线性插值取色，颜色改了画面就变。
const SHARP_OPTIONS = { lossless: true, exact: true, effort: 6, quality: 100 };
const CWEBP_OPTIONS = ['-lossless', '-exact', '-m', '6', '-q', '100'];

export const INSTALL_HELP = [
  '拼不出游戏图片的大图：npm 依赖 sharp 载入不了（这个平台没有它的预编译包时就是这样），也找不到 cwebp。',
  '装 libwebp 的命令行工具，再重新打包；开发服务器只在启动时找一次，要重启 pnpm dev：',
  '  macOS：brew install webp',
  '  Debian、Ubuntu：sudo apt install webp',
  '  Fedora：sudo dnf install libwebp-tools',
  '  Arch：sudo pacman -S libwebp-utils',
  '  Termux：pkg install libwebp',
  '  Windows：scoop install libwebp',
].join('\n');

export interface Encoder {
  /** 影响产物字节的东西：libwebp 的版本和参数。进缓存键。 */
  readonly id: string;
  readonly encode: (image: RawImage) => Promise<Buffer>;
}

const idOf = (version: string): string => `libwebp ${version} ${CWEBP_OPTIONS.join(' ')}`;

type Sharp = typeof import('sharp').default;

function sharpEncoder(load: () => unknown): Encoder | Error {
  let sharp: Sharp;
  try {
    // load 默认是 require('sharp')，拿到的就是这个类型。
    // oxlint-disable-next-line typescript/no-unsafe-type-assertion
    sharp = load() as Sharp;
  } catch (error) {
    return error instanceof Error ? error : new Error(String(error));
  }
  return {
    id: idOf(sharp.versions.webp ?? ''),
    encode: ({ width, height, data }) =>
      sharp(data, { raw: { width, height, channels: 4 } })
        .webp(SHARP_OPTIONS)
        .toBuffer(),
  };
}

/** PAM：一段文本头加原始像素，cwebp 能直接读。 */
async function runCwebp({ width, height, data }: RawImage): Promise<Buffer> {
  const directory = await mkdtemp(join(tmpdir(), 'atlas-'));
  try {
    const source = join(directory, 'source.pam');
    const webp = join(directory, 'atlas.webp');
    const header = `P7\nWIDTH ${width}\nHEIGHT ${height}\nDEPTH 4\nMAXVAL 255\nTUPLTYPE RGB_ALPHA\nENDHDR\n`;
    await writeFile(source, Buffer.concat([Buffer.from(header), data]));
    await run('cwebp', ['-quiet', ...CWEBP_OPTIONS, source, '-o', webp]);
    return await readFile(webp);
  } finally {
    await rm(directory, { recursive: true, force: true });
  }
}

function cwebpEncoder(): Encoder | null {
  try {
    const output = execFileSync('cwebp', ['-version'], { encoding: 'utf8', stdio: 'pipe' });
    return { id: idOf(output.split('\n')[0]?.trim() ?? ''), encode: runCwebp };
  } catch {
    return null;
  }
}

/**
 * 这台机器能用的编码办法。两样都没有时返回一个错误，内容是安装办法和 sharp 载入失败的原因。
 * loadSharp 在测试里换掉。
 */
export function findEncoder(loadSharp: () => unknown = () => require('sharp')): Encoder | Error {
  const sharp = sharpEncoder(loadSharp);
  if (!(sharp instanceof Error)) {
    return sharp;
  }
  return (
    cwebpEncoder() ??
    new Error(`${INSTALL_HELP}\nsharp 载入失败的原因：${sharp.message}`, { cause: sharp })
  );
}
