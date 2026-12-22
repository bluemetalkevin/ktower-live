import{$i as e,A as t,Qr as n,U as r,Xi as i,ft as a}from"./three.core-zYe0HDhv.js";import{c as o}from"./cut-scope-BrlNl7Or.js";import{ri as s}from"./index-DUzPiH0Q.js";var c=s.light,l=e=>Number.isInteger(e)?`${e}.0`:String(e),u=null,d=()=>(u||(u=new a(new Uint8Array([255,255,255,255]),1,1,n),u.colorSpace=i,u.name=`kt-furniture-white`,u.needsUpdate=!0),u),f=`
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec3 vKtNormalW;
void main() {
  #include <uv_vertex>
  #include <color_vertex>
  vec4 p = vec4(position, 1.0);
  vec3 nrm = normal;
  #ifdef USE_INSTANCING
    p = instanceMatrix * p;
    nrm = mat3(instanceMatrix) * nrm;
  #endif
  vKtNormalW = normalize(mat3(modelMatrix) * nrm);
  vec4 mvPosition = modelViewMatrix * p;
  gl_Position = projectionMatrix * mvPosition;
  #include <clipping_planes_vertex>
}
`,p=`
// 빛 몫: furniture-look.json light(ambient, sun, sky, fromCeiling)
#include <common>
#include <uv_pars_fragment>
#include <color_pars_fragment>
#include <map_pars_fragment>
#include <clipping_planes_pars_fragment>
uniform vec3 diffuse;
uniform float opacity;
uniform vec3 uSunDir;
uniform float uKtFrontOnly;
varying vec3 vKtNormalW;
void main() {
  // 한쪽 면 재질: 앞의 면 추리기(FrontSide)와 같은 화소만 남김
  if (uKtFrontOnly > 0.5 && !gl_FrontFacing) discard;
  #include <clipping_planes_fragment>
  vec4 diffuseColor = vec4(diffuse, opacity);
  #include <map_fragment>
  #include <color_fragment>
  vec3 n = normalize(vKtNormalW);
  if (!gl_FrontFacing) n = -n;
  float lit = max(dot(n, normalize(uSunDir)), 0.0);
  float sky = 0.5 + 0.5 * n.y;
  // 뼈대 셰이더와 같은 꼴의 빛 식(materials.js fragmentShader의 base). 해와 하늘 몫은 같고, 바닥 몫을 낮춰 옆면이 윗면보다 어둡게,
  // 위를 보는 면에 반자 매입등 몫을 더해 윗면 밝기는 뼈대와 같게(값과 까닭은 furniture-look.json light.note)
  float up = max(n.y, 0.0);
  gl_FragColor = vec4(diffuseColor.rgb * (${l(c.ambient)} + ${l(c.sun)} * lit + ${l(c.sky)} * sky + ${l(c.fromCeiling)} * up), diffuseColor.a);
  #include <colorspace_fragment>
}
`;function m(e){let n=e;if(n?.attributes?.position&&!n.attributes.color){let e=new t(new Uint8Array(n.attributes.position.count*4).fill(255),4,!0);e.name=`kt-furniture-white`,n.setAttribute(`color`,e)}return n?.attributes?.position&&o(n),e}function h(t,n){let i=!!t?.transparent||(t?.opacity??1)<1,a=t?.map||d(),o=t?.side===2,s=new e({name:`kt-furniture`,vertexShader:f,fragmentShader:p,uniforms:{diffuse:{value:new r().copy(t?.color||new r(1,1,1))},opacity:{value:t?.opacity??1},map:{value:a},mapTransform:{value:a.matrix},uSunDir:n.sharedUniforms.uSunDir,uKtFrontOnly:{value:+!o}},vertexColors:!0,transparent:i,depthWrite:!i,...i?{}:{blending:5,blendEquation:100,blendSrc:201,blendDst:200},side:2,clipping:!0,clippingPlanes:n.skeleton.clippingPlanes});return s.map=a,a.updateMatrix?.(),s.userData.ktPbrSource=t||null,s.userData.ktFrontOnly=!o,s.forceSinglePass=i&&!o,s}export{h as n,m as t};