import{$a as e,Ga as t,Hi as n,Ii as r,Ln as i,Qr as a,Ri as o,V as s,Vn as c,dt as l,eo as u,ft as d,gr as f,to as p}from"./three.core-zYe0HDhv.js";import{Q as m,mr as h}from"./index-DUzPiH0Q.js";import"./runtime-BQN5wcVS.js";import{O as ee,k as te,x as g}from"./select-Cx4wt1qn.js";import{_ as ne,a as _,b as v,c as y,d as re,f as ie,g as ae,i as oe,l as se,m as ce,n as le,o as ue,p as de,s as fe,t as b,u as pe,v as x,y as me}from"./model-6XlNm0Gi.js";var S=`interior-load`,C=v,w=C.limits.storeys,he=C.limits.materials,T=C.limits.colorsPerSurface,ge={current:null};function _e(e,t,n){return{declare:`#define KT_FIN_MS ${w}
#define KT_FIN_MM ${he}
#define KT_FIN_MC ${T}
#define KT_FIN_CS ${C.limits.centerSteps??40}
uniform float uKtFinOn;
uniform int uKtFinStoreyN;
uniform vec4 uKtFinStorey[KT_FIN_MS];
uniform vec4 uKtFinMap[KT_FIN_MS];
uniform vec4 uKtFinMapSize[KT_FIN_MS];
uniform highp sampler2DArray uKtFinRooms;
uniform highp sampler2D uKtFinTable;
uniform vec4 uKtFinMat[KT_FIN_MM];
uniform vec3 uKtFinCol[KT_FIN_MM];
uniform highp sampler2DArray uKtFinTex;
uniform vec3 uKtFinClass[KT_FIN_MC * 3];
uniform ivec3 uKtFinClassN;
uniform vec4 uKtFinParams;
bool ktFinColIn(vec3 c, int off, int cnt) {
  for (int i = 0; i < KT_FIN_MC; i++) {
    if (i >= cnt) break;
    vec3 d = abs(c - uKtFinClass[off + i]);
    if (max(d.x, max(d.y, d.z)) < uKtFinParams.y) return true;
  }
  return false;
}
// 방 번호 그림의 한 칸(면 가운데 맞춤 무늬가 같은 방 칸의 끝을 찾을 때 씀)
int ktFinRoomAt(ivec2 q, float layer) {
  return int(texelFetch(uKtFinRooms, ivec3(q, int(layer)), 0).r * 255.0 + 0.5);
}
// 면 하나의 마감 색. 찾지 못하면 false. 자리 0 바닥, 1 벽, 2 천장(재질 번호표의 칸)
// 마지막으로 찾은 마감 재질 번호(0부터, 렌더 재질이 거칠기를 읽음)
int ktFinLastMat = 0;
bool ktFinish(vec3 wp, vec3 n, vec3 vc, out vec3 albedo) {
  albedo = vc;
  // 무늬 좌표의 화면 미분은 갈래 밖에서(방마다 갈라지는 자리에서 밉 단계가 튀지 않게)
  vec2 gxF = dFdx(wp.xz);
  vec2 gyF = dFdy(wp.xz);
  float gxY = dFdx(wp.y);
  float gyY = dFdy(wp.y);
  int surf = -1;
  if (n.y > uKtFinParams.z) { if (ktFinColIn(vc, KT_FIN_MC, uKtFinClassN.y)) surf = 0; }
  else if (n.y < -uKtFinParams.z) { if (ktFinColIn(vc, KT_FIN_MC * 2, uKtFinClassN.z)) surf = 2; }
  else if (abs(n.y) < uKtFinParams.w) { if (ktFinColIn(vc, 0, uKtFinClassN.x)) surf = 1; }
  if (surf < 0) return false;
  vec3 p = wp + n * uKtFinParams.x;
  for (int i = 0; i < KT_FIN_MS; i++) {
    if (i >= uKtFinStoreyN) break;
    vec4 s = uKtFinStorey[i];
    if (p.y < s.x || p.y >= s.y) continue;
    vec4 mp = uKtFinMap[i];
    vec4 ms = uKtFinMapSize[i];
    vec2 d = vec2(p.x - s.z, -(p.z - s.w));
    ivec2 c = ivec2(floor((d - mp.xy) / mp.z));
    if (c.x < 0 || c.y < 0 || c.x >= int(ms.x) || c.y >= int(ms.y)) return false;
    int room = int(texelFetch(uKtFinRooms, ivec3(c, int(mp.w)), 0).r * 255.0 + 0.5);
    if (room == 0) return false;
    int m = int(texelFetch(uKtFinTable, ivec2((room - 1) * 3 + surf, int(ms.z)), 0).r * 255.0 + 0.5);
    if (m == 0) return false;
    vec4 mat = uKtFinMat[m - 1];
    vec2 dw = vec2(wp.x - s.z, -(wp.z - s.w));
    vec2 uv;
    vec2 gx;
    vec2 gy;
    if (surf != 1) {
      uv = dw;
      gx = vec2(gxF.x, -gxF.y);
      gy = vec2(gyF.x, -gyF.y);
    } else if (abs(n.x) > abs(n.z)) {
      uv = vec2(dw.y, wp.y - s.x);
      gx = vec2(-gxF.y, gxY);
      gy = vec2(-gyF.y, gyY);
    } else {
      uv = vec2(dw.x, wp.y - s.x);
      gx = vec2(gxF.x, gxY);
      gy = vec2(gyF.x, gyY);
    }
    vec2 tile = abs(mat.xy);
    // 면 가운데 맞춤 무늬(재질 자료 centerOnFace, 가로 무늬 크기를 음수로 받음. 기둥 띠의 층 글자): 벽 좌표 가로가 도면 좌표라
    // 글자가 기둥 면마다 다른 자리에서 잘리고, 면 방향의 반쪽(-x, -z를 보는 면)은 좌우가 뒤집혔음. 짚은 칸에서 면을 따라 같은 방 칸이
    // 끝나는 데까지 양쪽으로 세어(기둥 둘레 칸은 기둥 둘레에 대칭) 그 가운데를 무늬 가운데로 두고, 보는 쪽에서 오른쪽이 늘게 부호를 맞춤
    if (mat.x < 0.0 && surf == 1) {
      bool ax = abs(n.x) > abs(n.z);
      ivec2 st = ax ? ivec2(0, 1) : ivec2(1, 0);
      int lo = 0;
      int hi = 0;
      for (int k = 1; k <= KT_FIN_CS; k++) { ivec2 q = c - st * k; if (q.x < 0 || q.y < 0 || ktFinRoomAt(q, mp.w) != room) break; lo = k; }
      for (int k = 1; k <= KT_FIN_CS; k++) { ivec2 q = c + st * k; if (q.x >= int(ms.x) || q.y >= int(ms.y) || ktFinRoomAt(q, mp.w) != room) break; hi = k; }
      float cc = (ax ? mp.y : mp.x) + (float(ax ? c.y : c.x) + 0.5 + float(hi - lo) * 0.5) * mp.z;
      float sg = (ax ? n.x : n.z) < 0.0 ? -1.0 : 1.0;
      uv.x = sg * (uv.x - cc) + 0.5 * tile.x;
      gx.x *= sg;
      gy.x *= sg;
    }
    albedo = uKtFinCol[m - 1];
    if (mat.z >= 0.0) albedo *= textureGrad(uKtFinTex, vec3(uv / tile, mat.z), gx / tile, gy / tile).rgb;
    ktFinLastMat = m - 1;
    return true;
  }
  return false;
}`,apply:`if (uKtFinOn > 0.5) { vec3 ktFa; if (ktFinish(vec3(vKtXZ.x, vKtY, vKtXZ.y), n, vColor, ktFa)) base += (ktFa - vColor) * (${e} + ${t} * diffuse + ${n} * sky); }`,renderApply:`if (uKtFinOn > 0.5) { vec3 ktFa; if (ktFinish(vKtW, ktNW, vKtColor, ktFa)) { diffuseColor.rgb = ktCapAlbedo(sRGBTransferEOTF(vec4(ktFa, 1.0)).rgb); ktRough = uKtFinMat[ktFinLastMat].w; ktMetal = 0.0; } }`}}function ve(e){let n=new l(new Uint8Array(e===1028?1:4),1,1,1);return n.format=e,n.type=t,n.minFilter=f,n.magFilter=f,n.generateMipmaps=!1,n.unpackAlignment=1,n.needsUpdate=!0,n}function ye(e){let t=0,n=e.length/4;for(let n=1;n<e.length;n+=4)t+=e[n];return n?t/n/255:null}function be(e,t,n=.8){let r=Number.isFinite(e?.roughness),i=Number.isFinite(t)?t:null,a=r?e.roughness*(i??1):i??n;return Math.min(1,Math.max(0,a))}async function xe(e,t=null){let n={colorSpaceConversion:`none`,premultiplyAlpha:`none`};t&&Object.assign(n,{resizeWidth:t,resizeHeight:t,resizeQuality:`high`});let r=await createImageBitmap(e,n),i=r.width,a=r.height,o=(typeof OffscreenCanvas<`u`?new OffscreenCanvas(i,a):Object.assign(document.createElement(`canvas`),{width:i,height:a})).getContext(`2d`,{willReadFrequently:!0});return o.drawImage(r,0,0),r.close?.(),{w:i,h:a,data:o.getImageData(0,0,i,a).data}}async function E(v,E=null){let{core:D}=v,O=D.storage??{get:e=>{try{return globalThis.localStorage?.getItem(e)??null}catch{return null}},set:(e,t)=>{try{globalThis.localStorage?.setItem(e,t)}catch{}}},k=D.fetchFn||((e,t)=>fetch(e,t)),Se=de()/1e3,A=m.exec(D.materials.baseFragmentShader);if(!A)throw Error(`스케치업 풍 셰이더에 빛 줄이 없습니다(materials.js가 바뀌었는지 확인)`);let{declare:Ce,apply:we,renderApply:Te}=_e(A[1],A[2],A[3]),Ee=C.colorTolerance255.value/255,j={uKtFinOn:{value:0},uKtFinStoreyN:{value:0},uKtFinStorey:{value:Array.from({length:w},()=>new p)},uKtFinMap:{value:Array.from({length:w},()=>new p(0,0,1,0))},uKtFinMapSize:{value:Array.from({length:w},()=>new p)},uKtFinRooms:{value:ve(o)},uKtFinTable:{value:null},uKtFinMat:{value:Array.from({length:he},()=>new p(1,1,-1,0))},uKtFinCol:{value:Array.from({length:he},()=>new u(1,1,1))},uKtFinTex:{value:ve(a)},uKtFinClass:{value:Array.from({length:T*3},()=>new u(-1,-1,-1))},uKtFinClassN:{value:[0,0,0]},uKtFinParams:{value:new p(Se,Ee,C.normal.floorMinY,C.normal.wallMaxAbsY)}},De=(e,n,r)=>{let i=new d(e,n,r,o,t);return i.minFilter=f,i.magFilter=f,i.unpackAlignment=1,i.needsUpdate=!0,i};j.uKtFinTable.value=De(new Uint8Array(1),1,1),v.shaderBundle(b,{uniforms:j,declare:Ce,apply:we,renderApply:Te,order:-10});let M=e=>D.store.set({[b]:{...D.state[b],...e}});v.stateSlice(b,{status:`loading`,notice:null,room:null,edits:{},info:null,applied:null,conflicts:[],stale:[],ceilings:{}});let N=null,P=null;try{P=h(D);let e=await k(P,{cache:`no-cache`});e.ok&&(N=await e.json())}catch{N=null}let F={},I={},Oe=N?.roomMaps?Promise.all(Object.keys(N.roomMaps).sort().map(async e=>{let t=N.roomMaps[e],n=await k(new URL(t.url,P).href);if(!n.ok)throw Error(`방 번호 그림을 받지 못함: ${t.url} (${n.status})`);let r=await xe(await n.blob()),[i,a]=t.sizePx;if(r.w!==i||r.h!==a)throw Error(`방 번호 그림 ${t.url}의 크기가 목록과 다름(${r.w}x${r.h}, 목록 ${i}x${a})`);return[e,y(r.data,i,a)]})):Promise.resolve([]);Oe.catch(()=>{});let L=N?.roomMaps||{},ke=``,Ae=(e,n)=>{let r=Object.keys(e).sort();if(L=e,F={...n},!r.length)return;let i=Math.max(...r.map(t=>e[t].sizePx[0])),a=Math.max(...r.map(t=>e[t].sizePx[1])),c=new Uint8Array(i*a*r.length);for(let[t,o]of r.entries()){let[r,s]=e[o].sizePx,l=n[o];for(let e=0;e<s;e++)c.set(l.subarray(e*r,(e+1)*r),t*i*a+e*i)}let u=new l(c,i,a,r.length);u.format=o,u.type=t,u.minFilter=f,u.magFilter=f,u.wrapS=s,u.wrapT=s,u.generateMipmaps=!1,u.unpackAlignment=1,u.needsUpdate=!0,j.uKtFinRooms.value.dispose(),j.uKtFinRooms.value=u,F.__layers=r},R=e=>E?.materials?.[e]||N?.materials?.[e]||null,je=e=>(F.__layers||[]).indexOf(e),z=new Map,Me=()=>{for(let e of D.building?.storeys.values()||[]){if(z.has(e.pieceId))continue;let t=[];e.template.scene.traverse(e=>{e.isMesh&&e.userData.kt?.role===`surface`&&t.push({color:e.geometry.getAttribute(`color`),part:e.geometry.getAttribute(`_part`),normal:e.geometry.getAttribute(`normal`)})}),z.set(e.pieceId,_(t,e.template.parts))}let e=new Map;for(let t of z.values())for(let[n,r]of t){e.has(n)||e.set(n,new Set);for(let t of r)e.get(n).add(t)}let t=ne(e);[`wall`,`floor`,`ceiling`].forEach((e,n)=>{let r=t[e].slice(0,T);t[e].length>T&&t.conflicts.push(`${e} 자리의 색이 ${T}개를 넘어 뒤의 것은 마감을 받지 않음`),r.forEach((e,t)=>j.uKtFinClass.value[n*T+t].set(e[0],e[1],e[2]));for(let e=r.length;e<T;e++)j.uKtFinClass.value[n*T+e].set(-1,-1,-1);j.uKtFinClassN.value[n]=r.length}),j.uKtFinClassN.value=[...j.uKtFinClassN.value],Ne=[...j.uKtFinClassN.value],Pe();for(let e of t.conflicts)console.warn(`마감: ${e}`);let n={};for(let[e,t]of z)n[e]=(C.kinds.ceiling||[]).some(e=>t.has(e));return{conflicts:t.conflicts,ceilings:n}},Ne=[0,0,0],B=!1,Pe=()=>{let e=[...Ne];B&&(e[2]=0),e.some((e,t)=>e!==j.uKtFinClassN.value[t])&&(j.uKtFinClassN.value=e,D.markDirty?.())},Fe=D.store.subscribe(e=>{let t=!!e[`exposed-ceiling`]?.on;t!==B&&(B=t,Pe())});B=!!D.state[`exposed-ceiling`]?.on;let V=new Map,H=()=>D.renderTiers?.settings?.()?.finishTextureSize??C.texture.sizePx,Ie=H(),U=e=>{let t=H();if(t!==Ie&&(Ie=t,V.clear()),!V.has(e)){let n=R(e)?.pbr?.baseColorTexture,r=E?.materials?.[e]?.pixels,i=r?Promise.resolve(r(t)).catch(t=>(console.warn(`마감 무늬를 만들지 못해 색만 씀: ${e}: ${String(t?.message||t)}`),null)):n?k(new URL(n,P).href).then(async e=>{if(!e.ok)throw Error(`${n} (${e.status})`);let r=await xe(await e.blob(),t);return new Uint8Array(r.data.buffer.slice(0))}).catch(t=>(console.warn(`마감 무늬를 받지 못해 색만 씀: ${e}: ${String(t?.message||t)}`),null)):Promise.resolve(null);V.set(e,i)}return V.get(e)},W=new Map,Le=e=>{if(!W.has(e)){let t=R(e)?.pbr?.ormTexture,n=t?k(new URL(t,P).href).then(async e=>{if(!e.ok)throw Error(`${t} (${e.status})`);return ye((await xe(await e.blob(),C.renderRoughnessFromOrm?.sizePx??32)).data)}).catch(t=>(console.warn(`마감 ORM 그림을 받지 못해 pbr.roughness를 그대로 씀: ${e}: ${String(t?.message||t)}`),null)):Promise.resolve(null);W.set(e,n)}return W.get(e)},Re=``;E&&E.prepare().then(()=>{for(let e of Object.keys(E.materials))U(e)}).catch(()=>{});for(let[e,t]of await Oe)I[e]=t;!E&&N?.roomMaps&&Ae(N.roomMaps,I);let G=(e,t)=>D.state[`interior-finishes`]?.edits?.[`${e}|${t}`]||[],ze=new Set,Be=(e,t)=>{let n=`${e}|${t}`;if(ze.has(n))return;ze.add(n);let r=x(N,e,t,g(D,t));if(!r)return;let{list:i,stale:a}=ce(O,ae(N.revision,e,t),r.layoutDigest),o=D.state[b];a&&M({stale:[...o.stale,n]}),i.length&&!o.edits[n]&&(Z=JSON.stringify({...o.edits,[n]:i}),M({edits:{...D.state[b].edits,[n]:i}}))},K=()=>D.manifest?.variants?.find(e=>e.id===D.state.variant)?.storeys||[],Ve=()=>(D.state.view===`walk`?D.state[S]?.walkStorey:D.state.storey)??null,q=0,J={conflicts:[],ceilings:{}},He=null,Ue=()=>(E&&N&&D.manifest&&(He||=E.prepare().then(()=>Promise.all([E.maps({interior:N,interiorPixels:I,pieces:[...new Set(K().map(e=>e.piece))]}),...Object.keys(E.materials).map(e=>U(e))])).catch(()=>null)),He),We=async()=>{let e=++q,r=D.state[S],o=!!r&&r.status===`ready`,s=!o&&!!E?.vacant?.();if(!o&&r?.status===`loading`&&Ue(),!N||!o&&!s||!D.building){(!E?.vacant||D.features?.isEnabled?.(S))&&Ue(),j.uKtFinOn.value=0,M({status:N?`waiting`:`nodata`,notice:N?r?.notice??`인테리어 시안을 기다림`:`인테리어 목록이 없어서 마감을 고를 수 없어요`,info:null,applied:null}),D.markDirty();return}if(E){if(s?await E.prepare():await Ue(),e!==q)return;let t=await E.maps({interior:N,interiorPixels:I,pieces:[...new Set(K().map(e=>e.piece))],vacant:s});if(e!==q)return;t.key!==ke&&(ke=t.key,Ae(t.maps,t.pixels))}let d=s?!1:!E||!!E.picking(),f=[],p={};for(let e of K()){let t=D.building.storeys.get(e.storey);if(!t||!L?.[e.piece])continue;let n=s?null:te(r.sel,e.storey);n&&Be(n,e.storey);let i=n&&!ee(N,D.manifest,e,n),a=new u;t.group.getWorldPosition(a);let o=i&&d?ue(N,n,e.storey,G(n,e.storey),e.piece):{},c=E?E.defaultsFor(e,s):{};for(let[e,t]of Object.entries(o))c[e]={...c[e]||{},...Object.fromEntries(Object.entries(t).filter(([,e])=>e))};let l=i&&d&&ie(N,n,e.storey,e.piece,G(n,e.storey));l&&(p[e.storey]=n),i&&(c=me(N,n,e.storey,e.piece,c,l)),f.push({storey:e.storey,piece:e.piece,theme:n,y0:a.y,y1:a.y+e.heightMm/1e3,tx:a.x,tz:a.z,finishes:c})}let m=oe(f,L),h=H(),g=await Promise.all(m.materials.map(e=>U(e))),ne=C.renderRoughnessFromOrm?.enabled===!1?m.materials.map(()=>null):await Promise.all(m.materials.map(e=>Le(e)));if(e!==q)return;let _=m.materials.filter((e,t)=>g[t]),v=`${h}|${_.join(`,`)}`;if(v!==Re){Re=v;let e;if(!_.length)e=ve(a);else{let r=new Uint8Array(h*h*4*_.length);_.forEach((e,t)=>r.set(g[m.materials.indexOf(e)],t*h*h*4)),e=new l(r,h,h,_.length),e.format=a,e.type=t,e.wrapS=n,e.wrapT=n,e.minFilter=c,e.magFilter=i,e.generateMipmaps=!0,e.anisotropy=Math.min(C.texture.anisotropyMax??1,D.renderer?.capabilities?.getMaxAnisotropy?.()??1),e.needsUpdate=!0}j.uKtFinTex.value.dispose(),j.uKtFinTex.value=e}m.materials.forEach((e,t)=>{let n=R(e)||{},[r,i]=n.tileMm||[1e3,1e3],a=be(n.pbr,ne[t],C.renderRoughnessDefault?.value??.8);j.uKtFinMat.value[t].set((n.centerOnFace?-1:1)*r/1e3,i/1e3,g[t]?_.indexOf(e):-1,a);let o=/^#([0-9a-f]{6})$/i.exec(n.pbr?.baseColor||``)?n.pbr.baseColor.slice(1):`ffffff`;j.uKtFinCol.value[t].set(parseInt(o.slice(0,2),16)/255,parseInt(o.slice(2,4),16)/255,parseInt(o.slice(4,6),16)/255)}),m.rows.forEach((e,t)=>{let n=L[e.piece];j.uKtFinStorey.value[t].set(e.y0,e.y1,e.tx,e.tz),j.uKtFinMap.value[t].set(n.originMm[0]/1e3,n.originMm[1]/1e3,n.cellMm/1e3,je(e.piece)),j.uKtFinMapSize.value[t].set(n.sizePx[0],n.sizePx[1],t,1)}),j.uKtFinStoreyN.value=m.rows.length,j.uKtFinTable.value.dispose(),j.uKtFinTable.value=De(m.table,3*m.maxRooms,Math.max(1,m.rows.length));let y=m.table.some(e=>e>0);j.uKtFinOn.value=+!!y;for(let e of m.dropped)console.warn(`마감: ${e}`);let re={storeys:m.rows.map(e=>({storey:e.storey,piece:e.piece,theme:e.theme,finishes:e.finishes})),materials:m.materials,textured:_,textureBytes:_.length*C.texture.sizePx*C.texture.sizePx*4,dropped:m.dropped,on:y,openFloors:p,picking:d,vacant:s};ge.current={built:m,roomPixels:F,roomMaps:L,probeM:Se,uniforms:j,interior:N},M({status:s?`waiting`:`ready`,notice:s?r?.notice??`인테리어 시안을 기다림`:null,applied:re,conflicts:J.conflicts,ceilings:J.ceilings,info:Ge(Ve())}),D.markDirty()},Ge=e=>{let t=D.state[S];if(!e||!t||t.status!==`ready`)return null;let n=K().find(t=>t.storey===e),r=te(t.sel,e),i=r?x(N,r,e,g(D,e)):null;if(!n||!i)return{storey:e,theme:r,rooms:[],reason:`이 층에는 시안이 없어서 마감을 고를 수 없어요`};let a=ee(N,D.manifest,n,r);if(a)return{storey:e,theme:r,rooms:[],reason:a};if(!N.roomMaps?.[n.piece])return{storey:e,theme:r,rooms:[],reason:`이 층의 방 번호 그림이 없어 마감을 입힐 수 없어요`};let o=G(r,e);return{storey:e,theme:r,piece:n.piece,rooms:se(N,r,e,g(D,e)),effective:ue(N,r,e,o,g(D,e)),user:o,ceiling:!!J.ceilings[n.piece],materials:Object.fromEntries(le.map(e=>[e,fe(N,e)])),reason:null}},Y=Promise.resolve(),X=()=>(Y=Y.then(We,We).catch(e=>v.fail(e)),Y),Z=JSON.stringify(D.state[b].edits),Q=``,Ke=e=>JSON.stringify([e[S]?.status,e[S]?.sel,e.variant,E?!!E.picking():0,E?.vacant?E.vacant(e):!1,H()]),qe=D.store.subscribe(e=>{let t=e[b];if(!t)return;let n=JSON.stringify(t.edits),r=Ke(e);if(n!==Z){let e=JSON.parse(Z);Z=n;for(let n of new Set([...Object.keys(e),...Object.keys(t.edits)])){if(JSON.stringify(e[n]||[])===JSON.stringify(t.edits[n]||[]))continue;let[r,i]=n.split(`|`),a=x(N,r,i,g(D,i));if(!a)continue;let o=ae(N.revision,r,i);try{O.set(o,re(O.get(o),{theme:r,storey:i,base:a.layoutDigest,finishes:t.edits[n]||[]}))}catch{}}Q=r,X()}else r!==Q&&(Q=r,X())});v.onView(b,()=>{D.state[`interior-finishes`]?.status===`ready`&&M({info:Ge(Ve())})});let Je=null;v.onFrame(b,()=>{let e=D.state[S]?.walkStorey??null;e!==Je&&D.state.view===`walk`&&(Je=e,M({info:Ge(Ve())}))}),v.onPieces(b,{added:e=>{e.kind===`building`&&(J=Me(),X())}}),D.building&&(J=Me()),E&&(E.resync=X),await X();let Ye={probe(t,n){let i=ge.current;if(!i||!D.building)return null;let a=new r;a.setFromCamera(new e(t,n),D.activeCamera);let o=[];D.building.root.traverseVisible(e=>e.isMesh&&e.userData.kt?.role===`surface`&&o.push(e));let s=D.intersectDrawn(a,o,{throughGlass:!0})[0];if(!s?.face)return null;let c=s.face.normal.clone().transformDirection(s.object.matrixWorld),l=s.object.geometry.getAttribute(`_part`),u=l?D.templates.get(s.object.userData.kt.pieceId)?.parts?.[l.getX(s.face.a)]?.kind??null:null,d=c.y>C.normal.floorMinY?`floor`:c.y<-C.normal.floorMinY?`ceiling`:Math.abs(c.y)<C.normal.wallMaxAbsY?`wall`:null,f=d?pe(i.built,i.roomPixels,i.roomMaps,s.point.toArray(),c.toArray(),i.probeM,d):null;return{kind:u,slot:d,storey:f?.storey??null,room:f?.room??null,material:f?.material??null}},get uniforms(){return j}},$=typeof window<`u`?window.__KT_QA__:null;return $&&($.finishes=Ye),()=>{$?.finishes===Ye&&delete $.finishes,qe(),Fe(),q++,D.state[`interior-finishes`]?.applied&&M({applied:null}),j.uKtFinOn.value=0,j.uKtFinRooms.value.dispose(),j.uKtFinTex.value.dispose(),j.uKtFinTable.value.dispose(),ge.current=null}}export{E as startFinishes};