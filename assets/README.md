# 别人做的素材源文件

每个来源一个子目录，文件原样放进来，不改内容、不改名。打包和开发服务器用它们生成产物，见
[原版的图片和声音从哪里来](../docs/architecture/tech-stack.md#原版的图片和声音从哪里来)。

## original/pixel-dungeon

原版《像素地牢》的图片和声音：82 个 PNG、49 个 MP3。

- 来源：<https://github.com/watabou/pixel-dungeon> 的 `assets/` 目录，提交 `ca458a28f053612973d5d6059dae5f6f2ca4fcb7`（版本 1.9.1）。
- 作者：Watabou。原版的关于页另写了音乐作者 Cube_Code。
- 许可：原版仓库按 GPLv3 发布，这里的文件同样按 GPLv3 分发，全文见 [LICENSE](../LICENSE)。
- 改动：没有改动，和上游逐字节相同。每个文件的 sha256 见[许可记录](../docs/licenses.md#原版素材的校验值)。
- 没有确认：素材有没有单独的授权约定，见 [许可记录](../docs/licenses.md#原版的代码和素材)。

## fusion-pixel

缝合像素字体的源文件，中日韩文、带声调的字母、西里尔和希腊字母用它。打包和开发服务器按现在的词条从里面切出要用的字。

- 来源：<https://github.com/TakWolf/fusion-pixel-font> 2026.11.10 版发布页的三个 `proportional-otf.woff2` 包。
- 许可：SIL Open Font License 1.1，全文和它包含的上游字体的许可在 [public/licenses/fusion-pixel/](../public/licenses/fusion-pixel/OFL.txt)。
- 改动：没有改动。只放了包里的一部分文件，放了哪些、每个文件的 sha256 见[许可记录](../docs/licenses.md#缝合像素字体)。
