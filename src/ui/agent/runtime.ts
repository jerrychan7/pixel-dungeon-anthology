// AI 第一次调用时才载入的部分：命令执行、返回的文字、脚本沙箱和开局前的检查。不用 AI 的玩家
// 首屏不下载它们。只经 bridge.ts 的动态载入引用，别的文件不要直接引用这里面的东西。全新编写。

export { createAgent, formatAct, formatLook, formatRun } from '@agent';
export { openRefusals, PAUSED_OUTSIDE } from '@agent/messages';
export { planOpen } from './open-game';
export { agentRunApi, runScript } from './run';
