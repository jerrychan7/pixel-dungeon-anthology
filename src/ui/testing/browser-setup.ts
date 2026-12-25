// 每个界面测试文件开头跑一次。新写的。
// 这里不能导入应用的代码：测试文件的 vi.mock 换不掉在它之前已经载入的模块。

// 几个测试文件先后用同一个浏览器页面，前一个文件存下的设置、存档和存档的备份不能带过来。
localStorage.clear();
await Promise.all(
  (await indexedDB.databases()).map(
    ({ name }) =>
      new Promise<void>((resolve, reject) => {
        const request = indexedDB.deleteDatabase(name ?? '');
        request.onsuccess = () => {
          resolve();
        };
        request.onerror = () => {
          reject(request.error ?? new Error(`删不掉前一个测试留下的数据库 ${name}`));
        };
      }),
  ),
);

export {};
