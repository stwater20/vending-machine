// HDR post chain: ambient occlusion, depth of field, bloom, filmic grade.
import { T, drawQuad, quadVert } from './gfx.js';

const DEPTH = /* glsl */`
uniform sampler2D tDepth; uniform vec4 uCam; // near, far, tan(fov/2)*aspect, tan(fov/2)
float vz(vec2 uv){ float d = texture2D(tDepth, uv).x; return uCam.x * uCam.y / (uCam.y - d * (uCam.y - uCam.x)); }
vec3 vp(vec2 uv){ float z = vz(uv); return vec3((uv * 2. - 1.) * uCam.zw * z, -z); }
float ign(vec2 p){ return fract(52.9829189 * fract(dot(p, vec2(.06711056, .00583715)))); }`;
const mk = (uniforms, frag, extra = {}) => new T.ShaderMaterial({ uniforms, vertexShader: quadVert, fragmentShader: 'varying vec2 vUv;\n' + frag, depthTest: false, depthWrite: false, toneMapped: false, ...extra });

export class Post {
  constructor(renderer, quality) {
    this.r = renderer; this.q = quality;
    const half = { type: T.HalfFloatType, depthBuffer: false };
    this.main = new T.WebGLRenderTarget(4, 4, { type: T.HalfFloatType, samples: quality > 0 ? 4 : 0 });
    this.main.depthTexture = new T.DepthTexture(4, 4); this.main.depthTexture.type = T.UnsignedIntType;
    this.ao = new T.WebGLRenderTarget(4, 4, { depthBuffer: false });
    /* Mipmapped so a small bright thing, like one snowflake, is averaged into the blur rather than caught by a few of its samples. */ this.dofA = new T.WebGLRenderTarget(4, 4, { ...half, generateMipmaps: true, minFilter: T.LinearMipmapLinearFilter }); this.dofB = new T.WebGLRenderTarget(4, 4, half);
    this.mips = Array.from({ length: quality > 0 ? 6 : 4 }, () => [new T.WebGLRenderTarget(4, 4, half), new T.WebGLRenderTarget(4, 4, half)]);
    const cam = { value: new T.Vector4() }, dep = { value: this.main.depthTexture }, px = () => ({ value: new T.Vector2() });
    this.cam = cam;
    this.focus = { value: new T.Vector4(40, 14, 1, 0) }; // distance, in-focus half range, strength, vignette pulse
    this.mAO = mk({ tDepth: dep, uCam: cam, uPx: px() }, `${DEPTH} uniform vec2 uPx;
      void main(){ vec2 v0 = (floor(vUv / uPx + .25) + .5) * uPx; vec3 p = vp(v0); if (-p.z > 1400.) { gl_FragColor = vec4(1.); return; }
        vec3 a = vp(v0 + vec2(uPx.x * 2., 0.)) - p, b = p - vp(v0 - vec2(uPx.x * 2., 0.)), c = vp(v0 + vec2(0., uPx.y * 2.)) - p, d = p - vp(v0 - vec2(0., uPx.y * 2.));
        vec3 n = normalize(cross(abs(a.z) < abs(b.z) ? a : b, abs(c.z) < abs(d.z) ? c : d));
        float R = 11., sr = R / (-p.z * uCam.w * 2.), rot = (mod(floor(gl_FragCoord.x), 4.) * 4. + mod(floor(gl_FragCoord.y) * 3. + floor(gl_FragCoord.x) * 2., 4.) + .5) / 16. * 6.283, o = 0.; sr = clamp(sr, .012, .22);
        for (int i = 0; i < ${quality > 1 ? 14 : 9}; i++){ float f = (float(i) + .5) / ${quality > 1 ? '14.' : '9.'}, an = float(i) * 2.399 + rot; vec2 uv = v0 + vec2(cos(an) * uCam.w / uCam.z, sin(an)) * sr * f;
          vec3 v = vp(uv) - p; float l = length(v); o += max(0., dot(v, n) / (l + .02) - .12) * smoothstep(R * 1.6, R * .3, l); }
        o = 1. - clamp(o / ${quality > 1 ? '14.' : '9.'} * 2.1, 0., .85); gl_FragColor = vec4(o, 0., 0., 1.); }`);
    this.mPre = mk({ tMain: { value: this.main.texture }, tAO: { value: this.ao.texture }, tDepth: dep, uCam: cam, uFocus: this.focus, uPx: px(), uAO: { value: 1 } }, `${DEPTH} uniform sampler2D tMain, tAO; uniform vec4 uFocus; uniform vec2 uPx; uniform float uAO;
      float ao(vec2 uv){ float s = 0.; for (int y = 0; y < 4; y++) for (int x = 0; x < 4; x++) s += texture2D(tAO, uv + (vec2(x, y) - 1.5) * uPx * 2.).r; return mix(1., s / 16., uAO); }
      void main(){ vec3 c = vec3(0.); float cc = 0., wt = 0.;
        for (int i = 0; i < 4; i++){ vec2 o = (vec2(i & 1, i >> 1) - .5) * uPx; vec3 s = min(texture2D(tMain, vUv + o).rgb, vec3(9.)); float w = 1. / (1. + max(s.r, max(s.g, s.b))); c += s * w; wt += w; }
        float z = vz(vUv), k = (z - uFocus.x) / z * uFocus.x; k = sign(k) * max(0., abs(k) - uFocus.y * (k > 0. ? 1. : .6));
        cc = clamp(k / 60. * uFocus.z, -1., 1.); gl_FragColor = vec4(c / wt * ao(vUv), cc); }`);
    this.mDof = mk({ t: { value: this.dofA.texture }, uPx: px(), uLod: { value: 0 } }, `uniform sampler2D t; uniform vec2 uPx; uniform float uLod; ${DEPTH.split('\n').pop()}
      void main(){ vec4 c0 = textureLod(t, vUv, 0.); vec3 s = c0.rgb; float w = 1., near = max(0., -c0.a); const float R = ${quality > 0 ? '13.' : '9.'}; float rot = 0.;
        for (int i = 1; i < ${quality > 1 ? 44 : quality ? 30 : 16}; i++){ float f = sqrt(float(i) / ${quality > 1 ? '44.' : quality ? '30.' : '16.'}), a = float(i) * 2.39996 + rot; vec4 v = textureLod(t, vUv + vec2(cos(a), sin(a)) * f * R * uPx, uLod);
          float sz = abs(v.a); if (v.a > c0.a) sz = min(sz, abs(c0.a) * 1.6); float k = smoothstep(f - .18, f + .05, sz); k *= 1. + min(6., dot(v.rgb, vec3(.33))) * .6; s += v.rgb * k; w += k; near = max(near, max(0., -v.a) * step(f, -v.a)); }
        gl_FragColor = vec4(s / w, max(abs(c0.a), near)); }`);
    this.mDown = mk({ t: { value: null }, uPx: px(), uT: { value: 0 } }, `uniform sampler2D t; uniform vec2 uPx; uniform float uT;
      void main(){ vec3 c = textureLod(t, vUv, 0.).rgb * .25; for (int i = 0; i < 4; i++){ vec2 o = vec2(i & 1, i >> 1) * 2. - 1.; c += textureLod(t, vUv + o * uPx * .75, 0.).rgb * .125 + textureLod(t, vUv + (i < 2 ? vec2(o.x, 0.) : vec2(0., float(i) * 2. - 5.)) * uPx * 1.8, 0.).rgb * .0625; }
        if (uT > 0.) { float l = max(c.r, max(c.g, c.b)); c *= smoothstep(uT * .55, uT * 1.7, l); c = min(c, vec3(14.)); } gl_FragColor = vec4(c, 1.); }`);
    this.mUp = mk({ t: { value: null }, tB: { value: null }, uPx: px() }, `uniform sampler2D t, tB; uniform vec2 uPx;
      void main(){ vec3 c = texture2D(t, vUv).rgb * 4.; for (int i = 0; i < 4; i++){ vec2 o = vec2(i & 1, i >> 1) * 2. - 1.; c += texture2D(t, vUv + o * uPx).rgb + texture2D(t, vUv + (i < 2 ? vec2(o.x, 0.) : vec2(0., float(i) * 2. - 5.)) * uPx).rgb * 2.; } gl_FragColor = vec4(c / 16. * 1.02 + texture2D(tB, vUv).rgb, 1.); }`);
    this.mOut = mk({
      tMain: { value: this.main.texture }, tDof: { value: this.dofB.texture }, tBloom: { value: null }, tAO: { value: this.ao.texture }, uPx: px(), uPxH: px(), uTime: { value: 0 }, uExp: { value: 1 }, uBloom: { value: .16 },
      uAO: { value: 1 }, uFx: { value: new T.Vector4(0, 0, 0, 1) }, uShade: { value: new T.Vector4(.9, .97, 1.12, .8) }, uLight: { value: new T.Vector4(1.03, 1, .96, .8) }, uSat: { value: 1 }, uFocus: this.focus,
    }, `uniform sampler2D tMain, tDof, tBloom, tAO; uniform vec2 uPx, uPxH; uniform float uTime, uExp, uBloom, uAO, uSat; uniform vec4 uFx, uFocus, uShade, uLight;
      float h(vec2 p){ vec3 q = fract(vec3(p.xyx) * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
      vec3 aces(vec3 v){ v = mat3(.59719,.07600,.02840,.35458,.90834,.13383,.04823,.01566,.83777) * v; vec3 a = v * (v + .0245786) - .000090537, b = v * (.983729 * v + .4329510) + .238081; v = a / b; return clamp(mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602) * v, 0., 1.); }
      void main(){ vec2 d = vUv - .5; float r2 = dot(d, d);
        vec3 c = texture2D(tMain, vUv).rgb; float s = 0.; for (int y = 0; y < 4; y++) for (int x = 0; x < 4; x++) s += texture2D(tAO, vUv + (vec2(x, y) - 1.5) * uPxH).r; c *= mix(1., s / 16., uAO);
        vec4 b = texture2D(tDof, vUv) * .4; for (int i = 0; i < 4; i++) b += texture2D(tDof, vUv + (vec2(i & 1, i >> 1) - .5) * uPxH * 3.4) * .15; 
        c = mix(c, b.rgb, smoothstep(.04, .22, b.a) * step(.001, uFocus.z));
        c += texture2D(tBloom, vUv).rgb * uBloom; c *= uExp;
        c *= mix(1., smoothstep(1.05, .1, r2 * 1.5), .5);
        c = aces(c * 1.35);
        float l = dot(c, vec3(.2126, .7152, .0722)); c = mix(vec3(l), c, uSat);
        c = mix(c * mix(vec3(1.), uShade.rgb, uShade.a * (1. - smoothstep(0., .5, l))), c * mix(vec3(1.), uLight.rgb, uLight.a), smoothstep(.1, .85, l));
        c = pow(max(c, 0.), vec3(1. / 2.2)); c += (h(gl_FragCoord.xy + fract(uTime) * 91.7) - .5) * .022;
        c += uFx.y; c = mix(c, vec3(.05, .045, .04), uFx.x); gl_FragColor = vec4(c, 1.); }`);
    this.black = new T.DataTexture(new Uint8Array([0, 0, 0, 255]), 1, 1); this.black.needsUpdate = true;
    this.mAO.uniforms.uPx.value.set(1, 1);
  }
  setSize(w, h) {
    this.w = w; this.h = h; const hw = Math.max(2, w >> 1), hh = Math.max(2, h >> 1);
    this.main.setSize(w, h); this.ao.setSize(hw, hh); this.dofA.setSize(hw, hh); this.dofB.setSize(hw, hh);
    let a = hw, b = hh; for (const m of this.mips) { a = Math.max(2, a >> 1); b = Math.max(2, b >> 1); m[0].setSize(a, b); m[1].setSize(a, b); }
    this.mAO.uniforms.uPx.value.set(1 / w, 1 / h); this.mPre.uniforms.uPx.value.set(1 / w, 1 / h); this.mDof.uniforms.uPx.value.set(h / w * 1 / 480, 1 / 480); { const [R, n] = [[9, 16], [13, 30], [13, 44]][this.q]; this.mDof.uniforms.uLod.value = Math.min(2.5, Math.max(0, Math.log2(R / 480 * hh * Math.sqrt(Math.PI / n)) - .2)); }
    this.mOut.uniforms.uPx.value.set(1 / w, 1 / h); this.mOut.uniforms.uPxH.value.set(1 / hw, 1 / hh);
  }
  render(scene, camera, time, screen = null) {
    const r = this.r, t = Math.tan(camera.fov * Math.PI / 360); this.cam.value.set(camera.near, camera.far, t * camera.aspect, t);
    r.setRenderTarget(this.main); r.clear(); r.render(scene, camera);
    if (this.q > 0) drawQuad(r, this.mAO, this.ao); else { this.mPre.uniforms.uAO.value = this.mOut.uniforms.uAO.value = 0; }
    drawQuad(r, this.mPre, this.dofA); if (this.focus.value.z > 0) drawQuad(r, this.mDof, this.dofB);
    let src = this.dofA, i = 0;
    for (const m of this.mips) { const u = this.mDown.uniforms; u.t.value = src.texture; u.uPx.value.set(1 / src.width, 1 / src.height); u.uT.value = i++ === 0 ? (this.thr || .62) : 0; drawQuad(r, this.mDown, m[0]); src = m[0]; }
    for (let k = this.mips.length - 2; k >= 0; k--) { const u = this.mUp.uniforms, up = k === this.mips.length - 2 ? this.mips[k + 1][0] : this.mips[k + 1][1]; u.t.value = up.texture; u.tB.value = this.mips[k][0].texture; u.uPx.value.set(1 / up.width, 1 / up.height); drawQuad(r, this.mUp, this.mips[k][1]); }
    this.mOut.uniforms.tBloom.value = this.mips[0][1].texture; this.mOut.uniforms.uTime.value = time;
    drawQuad(r, this.mOut, screen); r.setRenderTarget(null);
  }
}
