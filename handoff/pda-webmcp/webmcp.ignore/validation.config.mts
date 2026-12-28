// 只给本机验收：保持真实游戏及项目 Vite 插件，取消热更新、文件监听，避免并行编辑重载测试局。
import config from '../vite.config.ts';
export default { ...config, server: { ...config.server, watch: null, hmr:false }, plugins: [...config.plugins, {name:'close-local-validation',configureServer(server){setTimeout(()=>{void server.close()}, 30*60_000).unref();}}] };
