// 三个顶点着色器和两个片元着色器。坐标先算成画布像素，最后一步换成 WebGL 的坐标。
//
// 颜色：先按「贴图颜色 × 乘 + 加」算，截到 0 到 1，再预先乘上透明度输出。混合方式固定成
// ONE、ONE_MINUS_SRC_ALPHA：加法混合时输出的透明度是 0，底色全部保留。两种混合因此能在同一批里。

const HEADER = `#version 300 es
precision highp float;
precision highp int;
`;

const TO_CLIP = `
uniform vec2 uViewport;
vec4 toClip(vec2 pixel) {
  return vec4(pixel.x / uViewport.x * 2.0 - 1.0, 1.0 - pixel.y / uViewport.y * 2.0, 0.0, 1.0);
}
`;

const VARYINGS_OUT = `
out vec2 vUv;
out vec4 vMul;
out vec4 vAdd;
out float vLight;
`;

export const QUAD_VERTEX = `${HEADER}${TO_CLIP}${VARYINGS_OUT}
layout(location = 0) in vec4 aMatrix;
layout(location = 1) in vec2 aTranslate;
layout(location = 2) in vec4 aUv;
layout(location = 3) in vec4 aMul;
layout(location = 4) in vec4 aAdd;
layout(location = 5) in float aLight;
void main() {
  vec2 corner = vec2(float(gl_VertexID & 1), float(gl_VertexID >> 1));
  gl_Position = toClip(mat2(aMatrix.xy, aMatrix.zw) * corner + aTranslate);
  vUv = mix(aUv.xy, aUv.zw, corner);
  vMul = aMul;
  vAdd = aAdd;
  vLight = aLight;
}
`;

// 每格一个实例，实例的数据就是它的贴图坐标；画在哪里由第几个实例算出来。
export const TILE_VERTEX = `${HEADER}${TO_CLIP}${VARYINGS_OUT}
layout(location = 0) in vec4 aUv;
uniform vec4 uMatrix;
uniform vec2 uTranslate;
uniform vec2 uCell;
uniform int uColumns;
uniform vec4 uMul;
uniform vec4 uAdd;
uniform float uLight;
void main() {
  vec2 corner = vec2(float(gl_VertexID & 1), float(gl_VertexID >> 1));
  vec2 cell = vec2(float(gl_InstanceID % uColumns), float(gl_InstanceID / uColumns));
  vec2 local = (cell + corner) * uCell;
  gl_Position = toClip(mat2(uMatrix.xy, uMatrix.zw) * local + uTranslate);
  vUv = mix(aUv.xy, aUv.zw, corner);
  vMul = uMul;
  vAdd = uAdd;
  vLight = uLight;
}
`;

// 图片里透明度是 0 的像素，颜色要当成 0。地牢里的图片都取最近的像素，所以在这里清掉就够了。
export const TEXTURE_FRAGMENT = `${HEADER}
in vec2 vUv;
in vec4 vMul;
in vec4 vAdd;
in float vLight;
uniform sampler2D uTexture;
uniform bool uClearTransparent;
out vec4 outColor;
void main() {
  vec4 t = texture(uTexture, vUv);
  if (uClearTransparent && t.a == 0.0) {
    t.rgb = vec3(0.0);
  }
  vec4 c = clamp(t * vMul + vAdd, 0.0, 1.0);
  outColor = vec4(c.rgb * c.a, c.a * (1.0 - vLight));
}
`;

export const RAY_VERTEX = `${HEADER}${TO_CLIP}
layout(location = 0) in vec3 aVertex;
uniform vec4 uMatrix;
uniform vec2 uTranslate;
out float vT;
void main() {
  gl_Position = toClip(mat2(uMatrix.xy, uMatrix.zw) * aVertex.xy + uTranslate);
  vT = aVertex.z;
}
`;

export const RAY_FRAGMENT = `${HEADER}
in float vT;
uniform vec4 uMul;
uniform vec4 uAdd;
uniform float uLight;
out vec4 outColor;
void main() {
  vec4 c = clamp(vec4(vT) * uMul + uAdd, 0.0, 1.0);
  outColor = vec4(c.rgb * c.a, c.a * (1.0 - uLight));
}
`;
