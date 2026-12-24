// 查文字用的引擎（chamdom）里每个测试文件开头跑一次：换语言时载入项目自己的字体。新写的。

import { simulatedHost, useHost } from './host';
import { loadRealFonts } from './real-fonts';

useHost({ ...simulatedHost, loadFonts: loadRealFonts });
