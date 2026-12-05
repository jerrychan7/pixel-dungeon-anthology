/**
 * 页面入口：把界面挂到页面上的 #app 容器里。
 *
 * Solid 的编译由 @solidjs/vite-plugin 接管（见 vite.config.ts），运行时这里只做一次挂载。
 */
import { render } from '@solidjs/web';
import App from './App';
import './styles.css';

const root = document.querySelector('#app');
if (!root) throw new Error('页面里找不到 #app 容器');

render(() => <App />, root);
