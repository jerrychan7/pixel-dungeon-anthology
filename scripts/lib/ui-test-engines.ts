// 界面测试用的两个引擎（@native-dom/vitest、chamdom）在这台机器上装没装上。新写的。
// 它们带各平台自己编译的二进制，是可选依赖：没有对应版本的平台（例如安卓上的 Termux）安装照样成功，
// 载入时才失败。这时不跑界面测试，其余测试照常。

/** 两个引擎都能载入时返回 null，否则返回要打印给人看的一句原因。load 是载入一个包的函数，测试时换掉。 */
export async function uiTestsUnavailable(
  load: (name: string) => Promise<unknown> = (name) => import(name),
): Promise<string | null> {
  for (const name of ['@native-dom/vitest', 'chamdom']) {
    try {
      await load(name);
    } catch (error) {
      // 有的报错把试过的路径全写在第一行，只留开头。
      const [line = ''] = String(error instanceof Error ? error.message : error).split('\n');
      const first = line.slice(0, 200);
      return (
        `跳过界面测试（*.ui.test.tsx、*.font.test.tsx、*.sweep.tsx）：${name} 在这台机器（${process.platform} ` +
        `${process.arch}）上载入失败：${first}`
      );
    }
  }
  return null;
}
