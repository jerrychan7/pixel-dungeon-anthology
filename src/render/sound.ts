// 画面自己要放的声音从这里出去。实际放声音的函数由界面的 [audio.ts](/src/ui/audio.ts) 设进来。
// 参数的次序同原版 Sample.play：文件名、左右声道音量、播放速度。

export type SoundPlayer = (name: string, left: number, right: number, rate: number) => void;

let player: SoundPlayer = () => {};

export function setSoundPlayer(value: SoundPlayer): void {
  player = value;
}

export function playSound(name: string, left = 1, right = 1, rate = 1): void {
  player(name, left, right, rate);
}
