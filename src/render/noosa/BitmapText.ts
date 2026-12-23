// 对应 [BitmapText.java](/pd.ignore/original/PD-classes/com/watabou/noosa/BitmapText.java#BitmapText,text,font,vertices,quads,realLength,dirty,destroy,updateMatrix,draw,updateVertices,measure,baseLine:188-190)。
// 内部类 Font 在 Font.ts。
// 原版的字段 text、font 在这里叫 currentText、currentFont：TypeScript 里字段和方法不能同名。
// 原版的 vertices 和 quads 存每个字的顶点，这里换成 glyphs，画的时候每个字调用一次 drawQuad。

import { at, present } from '@shared/at';
import { stripIsolates } from '@shared/i18n';
import { RectF } from '@shared/RectF';
import type { QuadDraw, Renderer } from '../Renderer';
import { Camera } from './Camera';
import type { Font } from './Font';
import { Matrix } from './Matrix';
import { Visual } from './Visual';

/** 排好的一个字：取贴图的哪一块，画在哪里。上边总是 0。 */
interface Glyph {
  readonly uv: RectF;
  readonly x: number;
  readonly width: number;
  readonly height: number;
}

type Mutable<T> = { -readonly [K in keyof T]: T[K] };

export class BitmapText extends Visual {
  protected currentText: string | null;
  protected currentFont: Font | null;

  private glyphs: Glyph[] = [];
  /** 每个字都用这一个对象传给画图接口，第一次画的时候才建。 */
  private quad: Mutable<QuadDraw> | null = null;

  /** 上次排字排了几个字，画的时候只画前这么多个。改得比字数大，画的时候抛 RangeError。 */
  public realLength = 0;

  /** 下次画的时候要重新排字。 */
  protected dirty = true;

  constructor(font?: Font | null);
  constructor(text: string | null, font: Font | null);
  constructor(...args: [font?: Font | null] | [text: string | null, font: Font | null]) {
    super(0, 0, 0, 0);
    if (args.length === 2) {
      [this.currentText, this.currentFont] = args;
    } else {
      this.currentText = '';
      this.currentFont = args[0] ?? null;
    }
  }

  override destroy(): void {
    this.currentText = null;
    this.currentFont = null;
    this.glyphs = [];
    this.quad = null;
    super.destroy();
  }

  // 不管 origin，并且先乘缩放再乘旋转，次序和 Visual 相反。
  protected override updateMatrix(): void {
    Matrix.setIdentity(this.matrix);
    Matrix.translate(this.matrix, this.x, this.y);
    Matrix.scale(this.matrix, this.scale.x, this.scale.y);
    Matrix.rotate(this.matrix, this.angle);
  }

  override draw(renderer: Renderer): void {
    super.draw(renderer);

    // 换了字体没有换文字时不重新排字：贴图是新字体的，每个字的位置和贴图坐标还是旧的。和原版一样。
    const { texture } = this.fontOrThrow();

    if (this.dirty) {
      this.updateVertices();
    }

    renderer.setCamera(Camera.orMain(this.getCamera()));

    for (let i = 0; i < this.realLength; i += 1) {
      const glyph = at(this.glyphs, i);
      this.quad ??= { ...glyph, texture, y: 0, matrix: this.matrix, color: this };
      this.quad.texture = texture;
      this.quad.uv = glyph.uv;
      this.quad.x = glyph.x;
      this.quad.width = glyph.width;
      this.quad.height = glyph.height;
      renderer.drawQuad(this.quad);
    }
  }

  protected updateVertices(): void {
    this.glyphs = [];
    this.layOut((glyph) => this.glyphs.push(glyph));
    this.realLength = this.glyphs.length;
    this.dirty = false;
  }

  /** 只算 width 和 height，不排字，所以下次画的时候照样重新排。 */
  measure(): void {
    this.layOut(() => {});
  }

  /** 基线离顶边多远，乘过缩放。 */
  baseLine(): number {
    return this.fontOrThrow().baseLine * this.scale.y;
  }

  font(): Font | null;
  font(value: Font | null): void;
  font(...args: [] | [Font | null]): Font | null | undefined {
    if (args.length === 0) {
      return this.currentFont;
    }
    // 和原版一样不设 dirty，所以要先换字体再换文字。
    [this.currentFont] = args;
    return undefined;
  }

  text(): string | null;
  text(str: string | null): void;
  text(...args: [] | [string | null]): string | null | undefined {
    if (args.length === 0) {
      return this.currentText;
    }
    [this.currentText] = args;
    this.dirty = true;
    return undefined;
  }

  // 原版的 updateVertices 和 measure 各写了一遍同样的循环，合在这里。
  // 文字是空字符串时用不到字体，字体是空也不抛错。
  private layOut(place: (glyph: Glyph) => unknown): void {
    this.width = 0;
    this.height = 0;

    this.currentText ??= '';
    // 从右往左的语言给参数加的隔离符不画。
    const text = stripIsolates(this.currentText);

    // 文字是空的时不碰字体。
    for (const char of text.length > 0 ? this.fontOrThrow().pieces(text) : []) {
      const font = this.fontOrThrow();
      const rect = present(font.get(char), `BitmapText：字体里的「${char}」字`);
      const w = font.width(rect);
      const h = font.height(rect);

      place({ uv: new RectF(rect), x: this.width, width: w, height: h });

      this.width += w + font.tracking;
      if (h > this.height) {
        this.height = h;
      }
    }

    if (text.length > 0) {
      this.width -= this.fontOrThrow().tracking;
    }
  }

  private fontOrThrow(): Font {
    return present(this.currentFont, 'BitmapText：字体');
  }
}
