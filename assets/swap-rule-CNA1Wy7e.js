var e=(e,t)=>`${t} > 0.5 && mod(floor(floor(${e} + 0.5) / ${t}), 2.0) > 0.5`,t=`
// 보 자리 갈아 끼우기(층 조각 1판, 검수 r49b): 정점의 aSwap은 그 부품을 잘린 모양으로 바꾸는 시안의 비트 묶음.
// uSwapBit는 보 켬일 때 지금 시안의 비트(2의 거듭제곱), 보 끔이면 0. 비트가 서 있으면 원래 부품을 그리지 않고 잘린 모양 덩어리가 대신 보임
uniform float uSwapBit;
bool ktSwapped(float s) { return ${e(`s`,`uSwapBit`)}; }
`,n=`
bool ktSwappedBy(float s, float bit) { return ${e(`s`,`bit`)}; }
`;function r(e,t,n){return n?`${e}|${t?`beam`:`nobeam`}|facade:${n}`:t?e??null:null}function i(e,t,n){return r(t,!!e?.beam,n||null)}function a(e,t){let n=[];for(let r of e?.facades||[])if(r.covers)for(let[e,i]of Object.entries(r.covers)){let a=i?.[t];a?.length&&n.push({facade:r.facade,vid:e,parts:new Set(a)})}return n}function o(e){return[...new Set((e?.facades||[]).filter(e=>e.piece&&e.facade!==`none`).map(e=>e.facade))]}function s(e,t,n,i=[],a=[]){let o=e.length,s=new Float32Array(o),c=new Float32Array(o),l=new Float32Array(o),u=new Map(e.map((e,t)=>[e.id,t])),d=(e,t,r)=>{if(r==null)return;let i=n(r);Math.floor(e[t]/i)%2==0&&(e[t]+=i)};for(let e of t)for(let t of e.swapParts||[]){let n=u.get(t);if(n==null)throw Error(`잘린 모양 노드의 가릴 부품 ${t}이 부품 표에 없음`);for(let t of e.variants||[]){d(s,n,r(t,!0,null));for(let e of a)d(s,n,r(t,!0,e))}}for(let e of i)for(let t of e.parts){let n=u.get(t);if(n!=null){for(let t of[!0,!1])d(s,n,r(e.vid,t,e.facade)),d(l,n,r(e.vid,t,e.facade));d(c,n,r(e.vid,!0,e.facade))}}return{orig:s,cut:c,plan:l}}function c(e,t,n){return!e.variants||(e.withBeam?!!t?.beam&&e.variants.includes(n):e.variants.includes(n))}var l=`
attribute float aSrc;
uniform vec4 uSrcOn[16];
bool ktSourceHidden(float s) {
  if (s < 1.5) return false;
  int i = int(s + 0.5) - 2;
  vec4 q = uSrcOn[i / 4];
  int c = i - (i / 4) * 4;
  float on = c == 0 ? q.x : c == 1 ? q.y : c == 2 ? q.z : q.w;
  return on < 0.5;
}
`,u=`if (ktSourceHidden(aSrc)) gl_Position = vec4(0.0, 0.0, 2.0, 1.0);`;function d(e,t){return t>.5&&Math.floor(Math.floor(e+.5)/t)%2==1}function f(e,t){if(!(t>.5)||!e?.face)return!0;let n=e.object?.geometry?.getAttribute?.(`aSwap`);return!n||!d(n.getX(e.face.a),t)}var p=new WeakMap;function m(e){return p.has(e)?p.get(e):e?.piece??null}function h(e,t,n){let r=m(e);if(t==null)return r;let i=(e?.layouts||[]).find(e=>String(e.id)===String(t))?.pieces?.[0];return i&&(!n||n[i])?i:r}function g(e,t){let n=[];for(let r of e?.variants||[])for(let i of r.storeys||[]){if(!Array.isArray(i.layouts)||!i.layouts.length)continue;p.has(i)||p.set(i,i.piece);let a=h(i,t(r.id,i.storey),e.pieces);a!==i.piece&&(n.push({variant:r.id,storey:i.storey,from:i.piece,to:a}),i.piece=a)}return n}function _(e,t,n){return e?.storeys?.some(e=>Array.isArray(e.layouts)&&e.layouts.length)?{...e,storeys:e.storeys.map(e=>Array.isArray(e.layouts)&&e.layouts.length?{...e,piece:h(e,t(e.storey),n)}:e)}:e}export{g as a,o as c,s as d,i as f,t as i,f as l,_ as m,u as n,m as o,c as p,n as r,a as s,l as t,d as u};