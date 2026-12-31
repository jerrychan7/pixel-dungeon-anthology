import { SaveStorage } from './SaveStorage';

// SaveStorage 自己在内存里保存全部文件，包括关卡、徽章和排行榜。每次从空的开始，
// 写完或离开页面时都不往别处复制，也不需要拿浏览器的存档锁。
export async function openTrialSaves(): Promise<SaveStorage> {
  const saves = new SaveStorage({
    loadAll: () => Promise.resolve(new Map()),
    commit: () => Promise.resolve(),
    leave: () => {},
  });
  await saves.loadAll();
  return saves;
}
