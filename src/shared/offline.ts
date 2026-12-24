// 断网也能玩用到的开关和名字，页面、service worker 和打包脚本都读这里。新写的。
// 做法见 docs/architecture/tech-stack.md 的「断网也能玩」。

/**
 * 改成 false 就是撤掉 service worker：打包出的 sw.js 只做清理和注销自己，页面也不再注册它。
 * 发布步骤见 docs/operations/releasing.md 的「撤掉 service worker」。
 */
export const OFFLINE_ENABLED: boolean = true;

/** service worker 脚本的文件名，在部署的根目录下。已经发布过就不能改名，改了旧的那个更新不到。 */
export const WORKER_FILE = 'sw.js';

/** 本项目的缓存名都以它开头。github.io 上别的项目和这里同一个域名，只能动自己的缓存。 */
export const CACHE_PREFIX = 'pixel-dungeon-anthology|';
