// 扫全部页面和窗口里按钮上的字：伸出按钮、互相重叠、词从中间断开。载入项目自己的字体来量。新写的。

import { textProblems } from './checks';
import { rootLanguage } from './env';
import { loadRealFonts } from './real-fonts';
import { sweep } from './sweep';

sweep(textProblems, (code) => loadRealFonts(rootLanguage(code)));
