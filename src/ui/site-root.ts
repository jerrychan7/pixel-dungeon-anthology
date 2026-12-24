// 部署根的网址。部署根是放着 sw.js、manifest、assets/ 的那个目录，页面可能在它下面的子目录里。新写的。
//
// 页面里凡是要按部署根取文件的地方都用 SITE_ROOT，不用 import.meta.env.BASE_URL：
// 打包后它是字符串 ./，拼出的地址按当前页面解析，在 original/ 下会指错地方。

// 先赋给变量再用：直接写 new URL('../', import.meta.url) 会被 Vite 当成引用素材文件去处理。
const own: string = import.meta.url;

/** 以 / 结尾。打包后的脚本都在部署根的 assets/ 下；开发服务器上部署根是 /。 */
export const SITE_ROOT: string = import.meta.env.DEV ? '/' : new URL('../', own).href;
