// 在工作线程里切一个像素字体：一个字体要算一秒多，放在主线程上开发服务器这期间不响应。新写的。

import { parentPort, workerData } from 'node:worker_threads';
import { buildSubset, type Subset } from './subsets.ts';

// workerData 只由 generator.ts 里建这个线程的地方给。
// oxlint-disable-next-line typescript/no-unsafe-type-assertion
const { root, subset } = workerData as { root: string; subset: Subset };
parentPort?.postMessage(buildSubset(root, subset));
