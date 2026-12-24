// 界面测试用的两个引擎（@native-dom/vitest、chamdom）在这台机器上能不能用。新写的。
// 它们带各平台自己编译的二进制，是可选依赖。没有对应版本的平台（例如安卓上的 Termux）安装照样成功，
// 这时不跑界面测试，其余测试照常。有对应版本的平台载入失败就是装坏了，报错，不能悄悄跳过。

// 两个包都发了编译好的程序的平台，见它们 package.json 的 optionalDependencies。
const PREBUILT = new Set([
  'darwin-arm64',
  'darwin-x64',
  'linux-arm64',
  'linux-x64',
  'win32-arm64',
  'win32-x64',
]);

export interface Machine {
  readonly platform: string;
  readonly env: Readonly<Record<string, string | undefined>>;
  /** 载入一个包 */
  readonly load: (name: string) => Promise<unknown>;
}

const here: Machine = {
  platform: `${process.platform}-${process.arch}`,
  env: process.env,
  load: (name) => import(name),
};

/** 能用时返回 null，该跳过时返回要打印给人看的一句原因，装坏了时抛错。 */
export async function uiTestsUnavailable(machine: Machine = here): Promise<string | null> {
  const skipped = '跳过在模拟的页面里跑的界面测试（*.ui.test.tsx、*.font.test.tsx、*.sweep.tsx）';
  if (machine.env['PD_SKIP_UI_TESTS'] === '1') {
    return `${skipped}：环境变量 PD_SKIP_UI_TESTS=1。`;
  }
  if (!PREBUILT.has(machine.platform)) {
    return `${skipped}：两个排版引擎没有给 ${machine.platform} 编译好的程序。`;
  }
  for (const name of ['@native-dom/vitest', 'chamdom']) {
    try {
      await machine.load(name);
    } catch (error) {
      throw new Error(
        `界面测试要用的 ${name} 载入失败。这个平台（${machine.platform}）有编译好的程序，多半是没装全，` +
          '重新运行 pnpm install；确实要跳过界面测试时设 PD_SKIP_UI_TESTS=1。',
        { cause: error },
      );
    }
  }
  return null;
}
