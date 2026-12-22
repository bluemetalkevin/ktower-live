import{U as e,to as t}from"./three.core-zYe0HDhv.js";var n={outerM:.44,bandM:.1,edgeM:.03,fill:.22,ok:16777215,target:1867478,bad:16734799,heightTolM:.06,edgePx:2.5},r=2,i=`
uniform vec4 uWalkMark[${r}];   // x, z, 바닥 높이, 보임(0에서 1)
uniform vec4 uWalkMarkB[${r}];  // 바깥 반지름, 띠, 테두리, 못 감(1)
uniform vec4 uWalkMarkN[${r}];  // 걷는 면의 법선 xyz, 평면에서 칠할 거리 tol
uniform vec3 uWalkMarkC[${r}];  // 색
uniform float uWalkMarkFill;
uniform float uWalkMarkEdgePx;
vec3 ktWalkMarks(vec3 base, vec3 n) {
  vec3 P = vec3(vKtXZ.x, vKtY, vKtXZ.y);
  // 화면 미분은 갈래(아래의 return, continue, 표시마다 다른 if) 앞, 모든 화소가 함께 지나는 자리에서 한 번 잰다.
  // 갈래 안의 fwidth는 GLSL에서 값이 정해지지 않아(D3D11의 ANGLE에서 0에 가까움) 테두리 화소 하한이 듣지 않고
  // 10m 앞에서 테두리가 0.4화소 점선이 되었음(gate ee755274 walk-ring). 거리의 미분은 이 두 값으로 셈해 냄
  vec3 ktDx = dFdx(P);
  vec3 ktDy = dFdy(P);
  if (n.y < 0.5) return base;
  for (int i = 0; i < ${r}; i++) {
    vec4 m = uWalkMark[i];
    if (m.w <= 0.0) continue;
    vec4 pn = uWalkMarkN[i];
    vec3 q = P - vec3(m.x, m.z, m.y);
    float h = dot(q, pn.xyz);
    if (abs(h) > pn.w) continue;
    vec4 b = uWalkMarkB[i];
    // 평면 위의 거리. 높이가 다른 조각(계단 단)은 평면으로 내려 잼
    vec3 qp = q - pn.xyz * h;
    float d = length(qp);
    // fwidth(d)와 같은 값: d의 기울기는 평면 위에서 qp / d(위에서 잰 ktDx, ktDy를 씀)
    vec3 g = qp / max(d, 1e-5);
    float aa = max(abs(dot(ktDx, g)) + abs(dot(ktDy, g)), 1e-4);
    // 어두운 테두리는 미터와 화면 화소 가운데 굵은 쪽(멀리서도 uWalkMarkEdgePx 화소 이상, 명도 대비 3:1을 지키려고).
    // 굵기는 다 어두운 몫으로 센다: 양 끝의 부드럽게 함(smoothstep, 각 aa)이 굵기를 2aa 먹으므로 그만큼 더함.
    // 앞 판은 e = 2.5aa에서 다 어두운 몫이 0.5화소뿐이라 10m 앞에서 테두리가 점선처럼 끊겨 대비 3:1을 잃었음(gate ee755274 walk-ring)
    float e = max(b.z, aa * uWalkMarkEdgePx) + 2.0 * aa;
    if (d > b.x + e + 0.05) continue;
    float inner = b.x - b.y;
    float band = smoothstep(inner - aa, inner + aa, d) * (1.0 - smoothstep(b.x - aa, b.x + aa, d));
    float edgeOut = smoothstep(b.x - aa, b.x + aa, d) * (1.0 - smoothstep(b.x + e - aa, b.x + e + aa, d));
    // 안쪽 테두리(띠 안쪽 끝, 이중 고리): 밝은 바닥에서도 띠의 양쪽이 어둡게 갈라져 보임
    float ei = max(b.z * 0.6, aa * uWalkMarkEdgePx * 0.75) + 2.0 * aa;
    float edgeIn = smoothstep(inner - ei - aa, inner - ei + aa, d) * (1.0 - smoothstep(inner - aa, inner + aa, d));
    float fill = 1.0 - smoothstep(inner - ei - aa, inner - ei + aa, d);
    vec3 c = uWalkMarkC[i];
    vec3 o = mix(base, c, fill * uWalkMarkFill);
    if (b.w > 0.5) {
      // 못 가는 자리: 고리 안에 사선 하나. 평면 위 좌표로(화면 x와 z 축)
      float s = abs(qp.x - qp.z) * 0.70710678;
      float aq = max(0.70710678 * (abs(ktDx.x - ktDx.z) + abs(ktDy.x - ktDy.z)), 1e-4);
      float bar = (1.0 - smoothstep(b.y * 0.45 - aq, b.y * 0.45 + aq, s)) * (1.0 - smoothstep(inner - ei - aa, inner - ei + aa, d));
      o = mix(o, c, bar);
    }
    o = mix(o, c, band);
    vec3 dark = vec3(0.06, 0.07, 0.08);
    o = mix(o, dark, max(edgeOut, edgeIn));
    base = mix(base, o, m.w);
  }
  return base;
}
`;function a(){return{uWalkMark:{value:Array.from({length:r},()=>new t(0,0,0,0))},uWalkMarkB:{value:Array.from({length:r},()=>new t(n.outerM,n.bandM,n.edgeM,0))},uWalkMarkC:{value:Array.from({length:r},()=>new e(n.ok))},uWalkMarkN:{value:Array.from({length:r},()=>new t(0,1,0,n.heightTolM))},uWalkMarkFill:{value:n.fill},uWalkMarkEdgePx:{value:n.edgePx}}}function o(e){let t=e.uniforms;if(!t?.uWalkMark||!e.fragmentShader.includes(`ktWalkMarks(base, n)`))throw Error(`walk-marks: 면 재질에 바닥 표시 셰이더 조각이 없음(materials.js)`);let r={outerM:n.outerM,bandM:n.bandM,edgeM:n.edgeM};return{size:r,set(e,i){let a=t.uWalkMark.value[e];if(!i){a.w=0;return}let o=i.scale??1;a.set(i.x,i.z,i.y,Math.max(0,Math.min(1,i.alpha??1))),t.uWalkMarkB.value[e].set(r.outerM*o,r.bandM*o,r.edgeM,+!i.ok),t.uWalkMarkC.value[e].setHex(i.ok?i.kind===`target`?n.target:n.ok:n.bad);let s=i.normal||[0,1,0],c=Math.hypot(s[0],s[1],s[2])||1;t.uWalkMarkN.value[e].set(s[0]/c,s[1]/c,s[2]/c,Math.max(n.heightTolM,i.tolM??0))},get(e){let n=t.uWalkMark.value[e],r=t.uWalkMarkB.value[e],i=t.uWalkMarkN.value[e];return n.w>0?{x:n.x,z:n.y,y:n.z,alpha:n.w,outerM:r.x,bandM:r.y,ok:r.w<.5,color:t.uWalkMarkC.value[e].getHex(),normal:[i.x,i.y,i.z],tolM:i.w}:null}}}export{o as i,i as n,a as r,n as t};