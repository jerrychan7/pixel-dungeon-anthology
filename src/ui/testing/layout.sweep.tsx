// 扫全部页面和窗口的版面：横向滚动条、只多出一两像素的滚动条、超出屏幕、可点的东西被盖住。新写的。

import { layoutProblems } from './checks';
import { sweep } from './sweep';

sweep(layoutProblems);
