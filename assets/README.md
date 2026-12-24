# 别人做的素材源文件

每个来源一个子目录，文件原样放进来，不改内容、不改名。打包和开发服务器用它们生成产物，见
[原版的图片和声音从哪里来](../docs/architecture/tech-stack.md#原版的图片和声音从哪里来)。

## original/pixel-dungeon

原版《像素地牢》的图片和声音：82 个 PNG、49 个 MP3。

- 来源：<https://github.com/watabou/pixel-dungeon> 的 `assets/` 目录，提交 `ca458a28f053612973d5d6059dae5f6f2ca4fcb7`（版本 1.9.1）。
- 作者：Watabou。原版的关于页另写了音乐作者 Cube_Code。
- 许可：原版仓库按 GPLv3 发布，这里的文件同样按 GPLv3 分发，全文见 [LICENSE](../LICENSE)。
- 1.9.2a 改过的 9 张图：`buffs.png`、`items.png`、`large_buffs.png`、`sheep.png`、`tiles0.png`、`tiles1.png`、`tiles2.png`、`tiles3.png`、`tiles4.png`。升级到 1.9.2a 时换成官方安装包 `Pixel_Dungeon-1.9.2a.apk`（SHA-256 `711216c9d55abff9b6a5039870c9f77f0ea06e8d374638689dadc1c35feac0c1`）里 `assets/` 的同名文件。安装包在版本库里的 [upstream/](../upstream/Pixel_Dungeon-1.9.2a.apk)；没有找到针对 1.9.2a 的许可说明，见[许可记录](../docs/licenses.md#原版-192a-的安装包)。
- 改动：没有改动。上面 9 张图换入以后和安装包逐字节相同，其余文件和上游提交逐字节相同。每个文件的 sha256 见[许可记录](../docs/licenses.md#原版素材的校验值)。
- 没有确认：素材有没有单独的授权约定，见 [许可记录](../docs/licenses.md#原版的代码和素材)。

## espd

Easier Sprouted PD 的图标图，标题页语言按钮的图标从里面切。

- 来源：<https://gitlab.com/K.W.W.T/espd> 的 `app/src/main/assets/icons.png`，提交 `a370e2d785e630e8eeab4d96a7c5199d70431b6b`。
- 作者：Easier Sprouted PD 的维护者（提交记录里署名 K W）。语言按钮的那个图标很可能改自 Shattered Pixel Dungeon（Evan Debenham，同为 GPLv3），依据见[许可记录](../docs/licenses.md#语言按钮的图标)。别的图标各是谁画的没有查。
- 许可：仓库按 GPLv3 发布，这个文件同样按 GPLv3 分发，全文见 [LICENSE](../LICENSE)。
- 改动：没有改动，和上游逐字节相同。sha256 见[许可记录](../docs/licenses.md#语言按钮的图标)。进产物的只有语言按钮那一块，见[许可记录](../docs/licenses.md#语言按钮的图标)。

## fusion-pixel

缝合像素字体的源文件，中日韩文、带声调的字母、西里尔和希腊字母用它。打包和开发服务器按现在的词条从里面切出要用的字。

- 来源：<https://github.com/TakWolf/fusion-pixel-font> 2026.11.10 版发布页的三个 `proportional-otf.woff2` 包。
- 许可：SIL Open Font License 1.1，全文和它包含的上游字体的许可在 [public/licenses/fusion-pixel/](../public/licenses/fusion-pixel/OFL.txt)。
- 改动：没有改动。只放了包里的一部分文件，放了哪些、每个文件的 sha256 见[许可记录](../docs/licenses.md#缝合像素字体)。

## pixelated-elegance

希伯来语的像素字体 Pixelated Elegance 0.4。打包和开发服务器按现在的词条从里面切出要用的希伯来字母；希伯来语的数字、符号和拉丁字母取缝合像素字体。

- 来源：<https://ggbot.itch.io/pixelated-elegance-font>。作者 GGBotNet，希伯来字母是 Niv Baehr 画的。
- 许可：CC0 1.0，全文是同目录的 `License.txt`。
- 改动：没有改动。只放了包里的 TTF 和许可文件，sha256 见[许可记录](../docs/licenses.md#pixelated-elegance)。

## arabixel

阿拉伯语的界面和画布、语言列表里阿拉伯语名字用的像素字体 Arabixel Adventure。打包和开发服务器按阿拉伯语的词条切出要用的字形。

- 来源：<https://arabiandev.itch.io/arabixel-adventure-font>。作者 ArabianDev。
- 许可：[CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)，要署名并说明改动。发布包里的说明是同目录的 `LICENSE.txt`。
- 改动：版本库里的文件没有改动；产物里只有部分字形，转成 WOFF2、加了黑描边、连写规则和变音符号的位置，挪低了变音符号，给四个词尾字形各补了一个像素。sha256 见[许可记录](../docs/licenses.md#arabixel-adventure)。
