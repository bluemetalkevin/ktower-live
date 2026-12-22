import{$a as e,$i as t,Pn as n,U as r,eo as i,jn as a,kr as o,rr as s,to as c}from"./three.core-zYe0HDhv.js";import{n as l,r as u}from"./walk-marks-CiPvnzo8.js";import{t as ee}from"./material-share-Bs7KfElB.js";import{i as d,n as f,t as p,u as te}from"./swap-rule-CNA1Wy7e.js";import{r as m}from"./feature-slots-CTX3ohlc.js";import{t as h}from"./tokens-marks-CHsq9Ke2.js";var g=16054008,_={unresolved:{rgb:h.unresolved.rgb,k:.38},provisional:{rgb:h.provisional.rgb,k:.3}},v=e=>Number.isInteger(e)?e.toFixed(1):String(e),y=e=>`vec3(${e.map(v).join(`, `)})`;function b(e,t,n,i){let a=t===`unresolved`?_.unresolved:t===`provisional`&&i?_.provisional:null;return!n||!a?e.clone():e.clone().lerp(new r(...a.rgb),a.k)}var x=`
uniform float uPolyOn;
uniform int uPolyN;
uniform vec2 uPoly[6];
uniform float uPolyInset;
// 꺾은선의 왼쪽까지의 부호 있는 거리(왼쪽 +). 양 끝 변은 끝없이 늘인다. 꼭짓점 쪽은 두 변 왼쪽 방향의 합으로 편을 가른다.
float ktPolySide(vec2 p) {
  float best = 1e9;
  float sgn = 1.0;
  for (int i = 0; i < 5; i++) {
    if (i >= uPolyN - 1) break;
    vec2 a = uPoly[i];
    vec2 b = uPoly[i + 1];
    vec2 d = b - a;
    float L = max(length(d), 1e-6);
    vec2 l = vec2(d.y, -d.x) / L;
    float t = dot(p - a, d) / (L * L);
    float s;
    float dist;
    if (t > 1.0 && i < uPolyN - 2) {
      vec2 c = uPoly[i + 2];
      vec2 d2 = c - b;
      vec2 l2 = vec2(d2.y, -d2.x) / max(length(d2), 1e-6);
      dist = length(p - b);
      s = dot(p - b, l + l2);
    } else if (t < 0.0 && i > 0) {
      vec2 z = uPoly[i - 1];
      vec2 d0 = a - z;
      vec2 l0 = vec2(d0.y, -d0.x) / max(length(d0), 1e-6);
      dist = length(p - a);
      s = dot(p - a, l + l0);
    } else {
      dist = abs(dot(p - a, l));
      s = dot(p - a, l);
    }
    if (dist < best) { best = dist; sgn = s >= 0.0 ? 1.0 : -1.0; }
  }
  return sgn * best;
}
`,S=`
attribute vec3 edgeDist;
attribute float aStatus;
attribute float aSwap;
attribute float aPaint;
varying float vPaint;
varying float vSwap;
varying vec3 vColor;
varying vec3 vNormalW;
varying vec3 vEdge;
varying float vStatus;
varying vec2 vKtXZ;
varying float vKtY;
uniform mat4 uKtModelInv;
${p}
#include <clipping_planes_pars_vertex>
void main() {
  #if defined( USE_COLOR_ALPHA )
    vColor = color.rgb;
  #elif defined( USE_COLOR )
    vColor = color;
  #else
    vColor = vec3(0.8);
  #endif
  vNormalW = normalize(mat3(uKtModelInv * modelMatrix) * normal);
  vEdge = edgeDist;
  vStatus = aStatus;
  vSwap = aSwap;
  vPaint = aPaint; // 에디터에서 칠한 부품. 소수부 = 덮임, 정수부 = 마감재 번호(features/part-edit/finish.js). 칸이 없는 형상은 0
  vec4 ktW = uKtModelInv * modelMatrix * vec4(position, 1.0);
  vKtXZ = ktW.xz;
  vKtY = ktW.y;
  vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
  gl_Position = projectionMatrix * mvPosition;
  #include <clipping_planes_vertex>
  ${f}
}
`,C=`
uniform vec3 uSunDir;
uniform vec3 uLineColor;
uniform float uLineWidth;
uniform float uLineOn;
uniform float uMarkOn;
uniform float uMarkProv;
varying float vPaint;
uniform float uOpacity;
uniform sampler2D uMarkTex;
uniform vec4 uMarkBox;
uniform float uMarkY;
uniform float uMarkLine;
uniform float uMarkingOn;
uniform vec3 uMarkColor;
varying float vKtY;
varying vec3 vColor;
varying vec3 vNormalW;
varying vec3 vEdge;
varying float vStatus;
varying vec2 vKtXZ;
varying float vSwap;
${x}
${d}
#include <clipping_planes_pars_fragment>
${l}
float edgePx(float d) {
  // 화면 미분으로 굵기를 화소 단위로 맞춘다. 특징 모서리가 아닌 변은 값이 1000으로 고정이라 미분이 0이고 선이 생기지 않는다.
  float w = max(fwidth(d), 1e-6);
  return d / w;
}
void main() {
  #include <clipping_planes_fragment>
  if (uPolyOn > 0.5 && ktPolySide(vKtXZ) < uPolyInset) discard;
  if (ktSwapped(vSwap)) discard;
  vec3 n = normalize(vNormalW);
  if (!gl_FrontFacing) n = -n;
  float diffuse = max(dot(n, normalize(uSunDir)), 0.0);
  float sky = 0.5 + 0.5 * n.y;
  vec3 base = vColor * (0.52 + 0.36 * diffuse + 0.16 * sky);
  // 미확정 표시: unresolved는 주황, provisional은 자홍(기본은 주황만, 자홍은 따로 켬. 검수 R8 11절 의견).
  // 색은 면에 붙는 값(부품의 status)에서만 나온다. 화면 좌표(gl_FragCoord)를 쓰면 VR 두 눈의 시차가 0이 되어
  // 표시가 면 위가 아니라 화면에 붙는다(11-24 의뢰인 지적, 셰이더 전수 S2). 방식은 색 하나(11-24 의뢰인 결정 "색", 줄무늬는 걷어 냄)
  if (uMarkOn > 0.5 && (vStatus > 1.5 || (vStatus > 0.5 && uMarkProv > 0.5))) {
    bool unres = vStatus > 1.5;
    // 색약을 생각해 색상과 함께 밝기도 다르게: 주황은 밝게, 자홍은 어둡게
    vec3 mc = unres ? ${y(_.unresolved.rgb)} : ${y(_.provisional.rgb)};
    float k = unres ? ${v(_.unresolved.k)} : ${v(_.provisional.k)};
    base = mix(base, mc, k);
  }
  // 주차 표시선: 바닥판 윗면(그 층 표시선 높이, 위를 보는 면)에 미리 그린 표시선 그림을 칠한다(r14 S5). 선을 따로 그리면
  // 바닥과 같은 평면에서 다투므로(남은 지지직 화소의 91%) 바닥 셰이더 안에서 그린다
  if (uMarkLine > 0.5 && uMarkingOn > 0.5 && n.y > 0.9 && abs(vKtY - uMarkY) < 0.03) {
    vec2 uv = (vKtXZ - uMarkBox.xy) / uMarkBox.zw;
    if (uv.x >= 0.0 && uv.y >= 0.0 && uv.x <= 1.0 && uv.y <= 1.0) base = mix(base, uMarkColor, texture2D(uMarkTex, uv).r);
  }
  // 걷기의 바닥 표시(눌러 이동할 자리, 도착 자리): 표시선과 같은 길로 바닥 셰이더 안에서 칠함(walk-marks.js)
  base = ktWalkMarks(base, n);
  float px = min(min(edgePx(vEdge.x), edgePx(vEdge.y)), edgePx(vEdge.z));
  float line = (1.0 - smoothstep(uLineWidth - 0.5, uLineWidth + 0.5, px)) * uLineOn;
  gl_FragColor = vec4(mix(base, uLineColor, line), max(uOpacity, fract(vPaint)));
  #include <colorspace_fragment>
}
`,w={sketch:!1,render:!1,baked:!1},T=e=>w[e]??!0,E=1e6;function D(){let l=new o(new i(0,-1,0),E),g=[l],_=!0,v=`shader`,y={uSunDir:{value:new i(.45,.8,.35)},uLineColor:{value:new r(2500134)},uLineWidth:{value:1},uLineOn:{value:1},uMarkOn:{value:1},uMarkProv:{value:0},uMarkingOn:{value:1},uMarkColor:{value:new r(5205903)},...u()},b={uSrcOn:{value:new Float32Array(64).fill(1)}};Object.assign(y,b);let w={uSwapBit:{value:0}},T=new Map,D=e=>{if(!T.has(e)&&T.size>=23)throw Error(`갈아 끼우기 상태가 23개를 넘음(${e}). 시안과 외관이 늘었으면 비트 배정을 고쳐야 함`);return T.has(e)||T.set(e,2**T.size),T.get(e)};Object.assign(y,w);let O={uPolyOn:{value:0},uPolyN:{value:0},uPoly:{value:Array.from({length:6},()=>new e)},uPolyInset:{value:.001},uKtModelInv:{value:new s},uKtModel:{value:new s}},k={uGroupOn:{value:new i(1,1,1)},uSwapBit:w.uSwapBit},A=(e,t=!1,n=!1)=>{let r=n?{uSrcOn:{value:new Float32Array(64).fill(1)}}:null;return n&&(e.userData.ktSrcUniform=r.uSrcOn,e.defaultAttributeValues={aSrc:[0]}),e.onBeforeCompile=e=>{Object.assign(e.uniforms,O,t?k:{},r||{}),e.vertexShader=e.vertexShader.replace(`#include <common>`,(t?`#include <common>\nuniform mat4 uKtModelInv;\nvarying vec2 vKtXZ;\nattribute float aGroup;\nattribute float aSwap;\nuniform vec3 uGroupOn;\nvarying float vKtHide;\n${d}`:`#include <common>
uniform mat4 uKtModelInv;
varying vec2 vKtXZ;`)+(n?`\n${p}`:``)).replace(`#include <project_vertex>`,(t?`#include <project_vertex>
vKtXZ = (uKtModelInv * modelMatrix * vec4(transformed, 1.0)).xz;
vKtHide = ktSwapped(aSwap) ? 1.0 : aGroup < 0.5 ? 1.0 - uGroupOn.x : aGroup < 1.5 ? 1.0 - uGroupOn.y : 1.0 - uGroupOn.z;`:`#include <project_vertex>
vKtXZ = (uKtModelInv * modelMatrix * vec4(transformed, 1.0)).xz;`)+(n?`\n${f}`:``)),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>\nvarying vec2 vKtXZ;\n${t?`varying float vKtHide;`:``}\n${x}`).replace(`#include <clipping_planes_fragment>`,`#include <clipping_planes_fragment>\nif (uPolyOn > 0.5 && ktPolySide(vKtXZ) < uPolyInset) discard;${t?`
if (vKtHide > 0.5) discard;`:``}`)},e.customProgramCacheKey=()=>`kt-poly-${e.name}${t?`-g`:``}${n?`-b`:``}`,e},j=(e,n,r={})=>new t({name:e,vertexShader:S,fragmentShader:C,vertexColors:!0,clipping:!0,clippingPlanes:g,side:0,uniforms:{...y,...O,uOpacity:{value:n},uMarkTex:{value:null},uMarkBox:{value:new c(0,0,1,1)},uMarkY:{value:0},uMarkLine:{value:0}},...r}),M=j(`kt-skeleton`,1),N=j(`kt-glass`,.54,{transparent:!0,depthWrite:!1,defines:{KT_GLASS:1}}),P=A(new a({name:`kt-line`,color:2500134,clippingPlanes:g}),!0),F=A(new a({name:`kt-line-over-glass`,color:2500134,clippingPlanes:g,transparent:!0,depthWrite:!0}),!0),I=A(new a({name:`kt-marking`,color:5205903,clippingPlanes:g})),L=new a({name:`kt-overlay`,color:14037868,depthTest:!1,transparent:!0,opacity:.9}),R=new a({name:`kt-floor-above`,color:h.floorAbove?.hex??`#0e7c86`,depthTest:!1,transparent:!0,opacity:.32}),z=new a({name:`kt-floor-below`,color:h.floorBelow?.hex??`#6d4bd8`,depthTest:!1,transparent:!0,opacity:.32}),B=new n({name:`kt-floor-below-dash`,color:h.floorBelow?.hex??`#6d4bd8`,depthTest:!1,transparent:!0,opacity:1,dashSize:.3,gapSize:.3}),V=new t({name:`kt-section-fill`,vertexColors:!0,side:2,uniforms:{uLineColor:y.uLineColor,uSwapBit:w.uSwapBit,uSrcOn:b.uSrcOn},vertexShader:`
${p}
attribute vec3 sectionEdge;
attribute float aSwap;
varying float vSwap;
varying vec3 vColor;
varying vec3 vEdge;
void main() {
  #if defined( USE_COLOR_ALPHA )
    vColor = color.rgb;
  #elif defined( USE_COLOR )
    vColor = color;
  #else
    vColor = vec3(0.4);
  #endif
  vEdge = sectionEdge;
  vSwap = aSwap;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  ${f}
}`,fragmentShader:`
uniform vec3 uLineColor;
varying vec3 vColor;
varying vec3 vEdge;
varying float vSwap;
${d}
void main() {
  if (ktSwapped(vSwap)) discard;
  vec3 w = max(fwidth(vEdge), vec3(1e-6));
  vec3 px = vEdge / w;
  float d = min(min(px.x, px.y), px.z);
  float line = 1.0 - smoothstep(1.0, 2.0, d);
  gl_FragColor = vec4(mix(vColor, vec3(0.067), line), 1.0);
  #include <colorspace_fragment>
}`}),H=new a({name:`kt-section-outline`,color:1118481}),U=new a({name:`kt-highlight`,color:14239759,depthTest:!1,transparent:!0});for(let e of[M,N,V])e.defaultAttributeValues={...e.defaultAttributeValues,aSrc:[0]};let W=new Set([M,N,V,P,I]),G=new WeakMap,K=e=>{if(e===P||e===I){let t=e===P,n=A(new a({name:e.name,color:e.color.getHex(),clippingPlanes:g}),t,!0);return G.set(n,e),n}return e},ne=(e,t)=>{e.isShaderMaterial&&e.uniforms.uSrcOn?(e.uniforms.uSrcOn.value=t,e.uniformsNeedUpdate=!0):e.userData?.ktSrcUniform&&(e.userData.ktSrcUniform.value=t)},q=[],re=(e,t,n,r=`main`)=>{let i=ee(M);return q.push(i),i.name=`kt-skeleton`,i.uniforms={...M.uniforms,uMarkTex:{value:e},uMarkBox:{value:new c(...t)},uMarkY:{value:n},uMarkLine:{value:1}},i.clippingPlanes=M.clippingPlanes,i.userData.ktMarkings=!0,i.userData.ktMarkingOwner=r,i},ie=(e=`main`)=>{for(let t=q.length-1;t>=0;t--){let n=q[t];n.userData.ktMarkingOwner===e&&(q.splice(t,1),n.uniforms.uMarkTex.value?.dispose(),n.dispose())}},J=[],ae=0,Y=0,X=`  base = ktWalkMarks(base, n);`,Z=`float edgePx(float d) {`,Q=()=>[M,N,...q],oe=()=>{let e=J.filter(e=>e.declare||e.apply);if(!e.length)return C;let t=e.map(e=>e.declare?`// 기능 ${e.id}\n${e.declare}\n`:``).join(``),n=e.map(e=>e.apply?`  // 기능 ${e.id}\n  ${e.apply}\n`:``).join(``);return C.replace(Z,`${t}${Z}`).replace(X,`${n}${X}`)},$=()=>{let e=oe();for(let t of Q())t.fragmentShader!==e&&(t.fragmentShader=e,t.dispose(),t.needsUpdate=!0)};return{skeleton:M,skeletonWithMarkings:re,batchable:W,batchMaterialFor:K,setSourceBits:ne,batchSourceOf:e=>G.get(e)||e,addShaderBundle:(e,{uniforms:t={},declare:n=``,apply:r=``,renderApply:i=``,onGlass:a=!1,order:o=0}={})=>{let s=J.some(t=>t.id===e)?`셰이더 값 묶음 ${e}가 이미 있음`:Object.keys(t).filter(e=>e in M.uniforms||J.some(t=>e in t.uniforms)).map(t=>`셰이더 값 묶음 ${e}: 값 이름 ${t}가 이미 있음`)[0];if(s)return m.report(s),()=>{};let c={id:e,uniforms:t,declare:n,apply:r,renderApply:i,onGlass:a,order:o,seq:ae++};J.push(c),J.sort((e,t)=>e.order-t.order||(e.id<t.id?-1:e.id>t.id?1:e.seq-t.seq));for(let e of Q())Object.assign(e.uniforms,t);return(n||r)&&$(),i&&Y++,()=>{let e=J.indexOf(c);if(!(e<0)){J.splice(e,1);for(let e of Q())for(let n of Object.keys(t))delete e.uniforms[n];(n||r)&&$(),i&&Y++}}},shaderBundleEntries:()=>J.map(({id:e,order:t,declare:n,apply:r,renderApply:i})=>({id:e,order:t,code:!!(n||r),render:!!i})),renderBundles:()=>J.filter(e=>e.renderApply).map(({id:e,uniforms:t,declare:n,renderApply:r,onGlass:i})=>({id:e,uniforms:t,declare:n,renderApply:r,onGlass:i})),get renderBundleVersion(){return Y},baseFragmentShader:C,sharedUniforms:y,disposeMarkings:ie,swapBit:D,setSwap(e){w.uSwapBit.value=e?D(e):0},get swapBitNow(){return w.uSwapBit.value},isSwapped(e){return te(e,w.uSwapBit.value)},setMarkingOn(e){y.uMarkingOn.value=+!!e},glass:N,line:P,lineOverGlass:F,marking:I,overlay:L,floorAbove:R,floorBelow:z,floorBelowDash:B,sectionFill:V,sectionOutline:H,highlight:U,clipPlane:l,setLineMode(e){v=e,y.uLineOn.value=e===`shader`&&_?1:0;for(let t of[M,N,...q])t.polygonOffset=e===`lines`,t.polygonOffsetFactor=1,t.polygonOffsetUnits=1},setOutlines(e){_=!!e,y.uLineOn.value=v===`shader`&&_?1:0,P.visible=_,F.visible=_},get outlinesOn(){return _},setMarks(e,t=!1){y.uMarkOn.value=+!!e,y.uMarkProv.value=+!!t},setLineGroups({structure:e=!0,hall:t=!0,glazing:n=!0}){k.uGroupOn.value.set(+!!e,+!!t,+!!n)},get polyClipOn(){return O.uPolyOn.value===1},setPolyClip(e,t=.001){if(!e){O.uPolyOn.value=0;return}let n=Math.min(e.length,6);for(let t=0;t<n;t++)O.uPoly.value[t].set(e[t][0],e[t][1]);O.uPolyN.value=n,O.uPolyInset.value=t,O.uPolyOn.value=1},setClip(e,t){e?l.set(e.clone().normalize(),t):l.set(new i(0,-1,0),E)}}}export{x as a,T as i,D as n,b as r,g as t};