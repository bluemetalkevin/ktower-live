import{$i as e,A as t,ir as n,j as r,qt as i}from"./three.core-zYe0HDhv.js";import{t as a}from"./GLTFLoader-BsiThyjK.js";import{n as o}from"./BufferGeometryUtils-C7PMrOTa.js";var s=`/ktower-live/assets/mannequin-BDk8CW7W.glb`,c={_note:`마네킹 모델 파일(mannequin.glb) 옆 값 파일. 원점 보정은 코드 상수가 아니라 여기에 둡니다(1B 명세 B-08 '지난 판과 막는 법'). 모델 파일을 바꾸면 이 파일의 값과 sha256을 함께 고칩니다.`,file:`mannequin.glb`,sha256:`592F5FCB1560410DF2D9708D23D1F34C309839C8042151E6A51931154D3B75FA`,source:{name:`Prototyping Mannequin`,author:`burning_barb`,url:`https://burning-barb.itch.io/mannequin`,license:`CC0`,via:`옛 판 public/photoreal/assets/scale/mannequin.glb(옛 판 docs/assets/licenses.md 9줄, PR 129에서 Blender로 키 1.75m에 맞춰 낸 것, 원본 sha256 592CAD92B5D8AAF996867BF037FEDFF4F1C217EE560E8B8E9E7948A5C568F0AB)`,changes:`Draco 압축을 풀고 서기 자세(MANNEQUIN_stand)만 남김(@gltf-transform/core 4). 정점은 그대로`},node:`MANNEQUIN_stand`,units:`m, Y 위`,forward:`-Z`,_forwardSource:`옛 판 mannequin.js의 '앞 -Z'와 모델 정점으로 확인: 정강이(높이 0.2에서 0.3m)가 z +0.06에서 +0.13m이고 발바닥이 -0.06m까지 나가 발끝이 -Z, 엉덩이(높이 0.9m)가 +0.17m로 뒤가 +Z`,heightM:1.75,standOriginShiftM:{x:0,z:.036,_source:`옛 판 mannequin.js centerSoles(1116 r23)와 같은 방법으로 잰 값: 바닥 3cm 안 정점(발바닥)의 앞뒤 범위 -0.0614에서 +0.1334m의 가운데 +0.0360m, 좌우 가운데 0.0000m. 불러올 때 형상을 이만큼 반대로 옮겨 발바닥 가운데를 원점에 맞춥니다`,soleBandM:.03},jointMaterial:`MANNEQUIN_joint`},l=`
attribute vec3 ktColor;
varying vec3 vColor;
varying vec3 vNormalW;
void main() {
  vColor = ktColor;
  vNormalW = normalize(mat3(modelMatrix) * normal);
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`,u=`
uniform vec3 uSunDir;
varying vec3 vColor;
varying vec3 vNormalW;
void main() {
  vec3 n = normalize(vNormalW);
  if (!gl_FrontFacing) n = -n;
  float diffuse = max(dot(n, normalize(uSunDir)), 0.0);
  float sky = 0.5 + 0.5 * n.y;
  gl_FragColor = vec4(vColor * (0.52 + 0.36 * diffuse + 0.16 * sky), 1.0);
  #include <colorspace_fragment>
}
`;function d(e,t,n=0){let r=1/0,i=-1/0,a=1/0,o=-1/0,s=1/0,c=-1/0;for(let t=0;t<e.length;t+=3){let n=e[t+1];n<s&&(s=n),n>c&&(c=n)}for(let n=0;n<e.length;n+=3)e[n+1]-s>=t||(r=Math.min(r,e[n]),i=Math.max(i,e[n]),a=Math.min(a,e[n+2]),o=Math.max(o,e[n+2]));return{ymin:s-n,height:c-s,centerX:(r+i)/2,centerZ:(a+o)/2}}function f(e){let n=[];return e.updateMatrixWorld(!0),e.traverse(e=>{if(!e.isMesh)return;let i=e.geometry.index?e.geometry.toNonIndexed():e.geometry.clone(),a=new r;a.setAttribute(`position`,i.getAttribute(`position`).clone()),a.setAttribute(`normal`,i.getAttribute(`normal`).clone()),a.applyMatrix4(e.matrixWorld);let o=e.material?.color,s=a.getAttribute(`position`).count,c=new Float32Array(s*3);for(let e=0;e<s;e++)c.set([o?.r??.5,o?.g??.5,o?.b??.5],e*3);a.setAttribute(`ktColor`,new t(c,3)),n.push(a)}),n.length?o(n,!1):null}async function p({sunDir:t,skipOriginShift:r=!1,url:o=s,nodeName:d=c.node,originShift:p=null}={}){let m=await new a().loadAsync(o),h=m.scene.getObjectByName(d);if(!h)throw Error(`마네킹 모델에 ${d} 노드가 없음`);let g=f(h);if(!g)throw Error(`마네킹 모델에 메시가 없음`);let _=r?{x:0,z:0}:p||{x:c.standOriginShiftM.x,z:c.standOriginShiftM.z};g.translate(-_.x,0,-_.z),g.computeBoundingBox(),g.computeBoundingSphere(),m.scene.traverse(e=>{if(e.isMesh){e.geometry.dispose();for(let t of[e.material].flat())t?.dispose?.()}});let v=new e({name:`kt-mannequin`,uniforms:{uSunDir:t},vertexShader:l,fragmentShader:u,side:2}),y=new n(g,v);y.name=`kt-mannequin-body`,y.frustumCulled=!0;let b=new i;return b.name=`kt-mannequin`,b.add(y),b.userData.ktTool=`mannequin`,{object:b,mesh:y,material:v,shift:_,dispose(){b.removeFromParent(),g.dispose(),v.dispose()}}}export{p as loadFigure,c as mannequinSide,d as measureSoles};