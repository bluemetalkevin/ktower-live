import{$a as e,$i as t,Er as n,Hi as r,Lt as i,Wa as a,Xi as o,Ya as s,Yt as c,bt as l,co as u,eo as d,ft as f,gr as p,ir as m,j as h,rr as g}from"./three.core-zYe0HDhv.js";var _=new n(-1,1,1,-1,0,1),v=new class extends h{constructor(){super(),this.setAttribute(`position`,new i([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute(`uv`,new i([0,2,0,0,2,0],2))}},y=class{constructor(e){this._mesh=new m(v,e)}dispose(){this._mesh.geometry.dispose()}render(e){let t=e.xr.enabled;e.xr.enabled=!1,e.render(this._mesh,_),e.xr.enabled=t}get material(){return this._mesh.material}set material(e){this._mesh.material=e}},b={name:`GTAOShader`,defines:{PERSPECTIVE_CAMERA:1,SAMPLES:16,NORMAL_VECTOR_TYPE:1,DEPTH_SWIZZLING:`x`,SCREEN_SPACE_RADIUS:0,SCREEN_SPACE_RADIUS_SCALE:100,SCENE_CLIP_BOX:0},uniforms:{tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new e},cameraNear:{value:null},cameraFar:{value:null},cameraProjectionMatrix:{value:new g},cameraProjectionMatrixInverse:{value:new g},cameraWorldMatrix:{value:new g},radius:{value:.25},distanceExponent:{value:1},thickness:{value:1},distanceFallOff:{value:1},scale:{value:1},sceneBoxMin:{value:new d(-1,-1,-1)},sceneBoxMax:{value:new d(1,1,1)}},vertexShader:`

		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		varying vec2 vUv;
		uniform highp sampler2D tNormal;
		uniform highp sampler2D tDepth;
		uniform sampler2D tNoise;
		uniform vec2 resolution;
		uniform float cameraNear;
		uniform float cameraFar;
		uniform mat4 cameraProjectionMatrix;
		uniform mat4 cameraProjectionMatrixInverse;
		uniform mat4 cameraWorldMatrix;
		uniform float radius;
		uniform float distanceExponent;
		uniform float thickness;
		uniform float distanceFallOff;
		uniform float scale;
		#if SCENE_CLIP_BOX == 1
			uniform vec3 sceneBoxMin;
			uniform vec3 sceneBoxMax;
		#endif

		#include <common>
		#include <packing>

		#ifndef FRAGMENT_OUTPUT
		#define FRAGMENT_OUTPUT vec4(vec3(ao), 1.)
		#endif

		vec3 getViewPosition( const in vec2 screenPosition, const in float depth ) {
			#ifdef USE_REVERSED_DEPTH_BUFFER
				vec4 clipSpacePosition = vec4( vec2( screenPosition ) * 2.0 - 1.0, depth, 1.0 );
			#else
				vec4 clipSpacePosition = vec4( vec3( screenPosition, depth ) * 2.0 - 1.0, 1.0 );
			#endif
			vec4 viewSpacePosition = cameraProjectionMatrixInverse * clipSpacePosition;
			return viewSpacePosition.xyz / viewSpacePosition.w;
		}

		float getDepth(const vec2 uv) {
			return textureLod(tDepth, uv.xy, 0.0).DEPTH_SWIZZLING;
		}

		float fetchDepth(const ivec2 uv) {
			return texelFetch(tDepth, uv.xy, 0).DEPTH_SWIZZLING;
		}

		float getViewZ(const in float depth) {
			#if PERSPECTIVE_CAMERA == 1
				return perspectiveDepthToViewZ(depth, cameraNear, cameraFar);
			#else
				return orthographicDepthToViewZ(depth, cameraNear, cameraFar);
			#endif
		}

		vec3 computeNormalFromDepth(const vec2 uv) {
			vec2 size = vec2(textureSize(tDepth, 0));
			ivec2 p = ivec2(uv * size);
			float c0 = fetchDepth(p);
			float l2 = fetchDepth(p - ivec2(2, 0));
			float l1 = fetchDepth(p - ivec2(1, 0));
			float r1 = fetchDepth(p + ivec2(1, 0));
			float r2 = fetchDepth(p + ivec2(2, 0));
			float b2 = fetchDepth(p - ivec2(0, 2));
			float b1 = fetchDepth(p - ivec2(0, 1));
			float t1 = fetchDepth(p + ivec2(0, 1));
			float t2 = fetchDepth(p + ivec2(0, 2));
			float dl = abs((2.0 * l1 - l2) - c0);
			float dr = abs((2.0 * r1 - r2) - c0);
			float db = abs((2.0 * b1 - b2) - c0);
			float dt = abs((2.0 * t1 - t2) - c0);
			vec3 ce = getViewPosition(uv, c0).xyz;
			vec3 dpdx = (dl < dr) ? ce - getViewPosition((uv - vec2(1.0 / size.x, 0.0)), l1).xyz : -ce + getViewPosition((uv + vec2(1.0 / size.x, 0.0)), r1).xyz;
			vec3 dpdy = (db < dt) ? ce - getViewPosition((uv - vec2(0.0, 1.0 / size.y)), b1).xyz : -ce + getViewPosition((uv + vec2(0.0, 1.0 / size.y)), t1).xyz;
			return normalize(cross(dpdx, dpdy));
		}

		vec3 getViewNormal(const vec2 uv) {
			#if NORMAL_VECTOR_TYPE == 2
				return normalize(textureLod(tNormal, uv, 0.).rgb);
			#elif NORMAL_VECTOR_TYPE == 1
				return unpackRGBToNormal(textureLod(tNormal, uv, 0.).rgb);
			#else
				return computeNormalFromDepth(uv);
			#endif
		}

		vec3 getSceneUvAndDepth(vec3 sampleViewPos) {
			vec4 sampleClipPos = cameraProjectionMatrix * vec4(sampleViewPos, 1.);
			vec2 sampleUv = sampleClipPos.xy / sampleClipPos.w * 0.5 + 0.5;
			float sampleSceneDepth = getDepth(sampleUv);
			return vec3(sampleUv, sampleSceneDepth);
		}

		void main() {
			float depth = getDepth(vUv.xy);

			#ifdef USE_REVERSED_DEPTH_BUFFER
				if (depth <= 0.0) {
					discard;
					return;
				}
			#else
				if (depth >= 1.0) {
					discard;
					return;
				}
			#endif
			
			vec3 viewPos = getViewPosition(vUv, depth);
			vec3 viewNormal = getViewNormal(vUv);

			float radiusToUse = radius;
			float distanceFalloffToUse = thickness;
			#if SCREEN_SPACE_RADIUS == 1
				float radiusScale = getViewPosition(vec2(0.5 + float(SCREEN_SPACE_RADIUS_SCALE) / resolution.x, 0.0), depth).x;
				radiusToUse *= radiusScale;
				distanceFalloffToUse *= radiusScale;
			#endif

			#if SCENE_CLIP_BOX == 1
				vec3 worldPos = (cameraWorldMatrix * vec4(viewPos, 1.0)).xyz;
				float boxDistance = length(max(vec3(0.0), max(sceneBoxMin - worldPos, worldPos - sceneBoxMax)));
				if (boxDistance > radiusToUse) {
					discard;
					return;
				}
			#endif

			vec2 noiseResolution = vec2(textureSize(tNoise, 0));
			vec2 noiseUv = vUv * resolution / noiseResolution;
			vec4 noiseTexel = textureLod(tNoise, noiseUv, 0.0);
			vec3 randomVec = noiseTexel.xyz * 2.0 - 1.0;
			vec3 tangent = normalize(vec3(randomVec.xy, 0.));
			vec3 bitangent = vec3(-tangent.y, tangent.x, 0.);
			mat3 kernelMatrix = mat3(tangent, bitangent, vec3(0., 0., 1.));

			const int DIRECTIONS = SAMPLES < 30 ? 3 : 5;
			const int STEPS = (SAMPLES + DIRECTIONS - 1) / DIRECTIONS;
			float ao = 0.0;
			for (int i = 0; i < DIRECTIONS; ++i) {

				float angle = float(i) / float(DIRECTIONS) * PI;
				vec4 sampleDir = vec4(cos(angle), sin(angle), 0., 0.5 + 0.5 * noiseTexel.w);
				sampleDir.xyz = normalize(kernelMatrix * sampleDir.xyz);

				vec3 viewDir = normalize(-viewPos.xyz);
				vec3 sliceBitangent = normalize(cross(sampleDir.xyz, viewDir));
				vec3 sliceTangent = cross(sliceBitangent, viewDir);
				vec3 normalInSlice = normalize(viewNormal - sliceBitangent * dot(viewNormal, sliceBitangent));

				vec3 tangentToNormalInSlice = cross(normalInSlice, sliceBitangent);
				vec2 cosHorizons = vec2(dot(viewDir, tangentToNormalInSlice), dot(viewDir, -tangentToNormalInSlice));

				for (int j = 0; j < STEPS; ++j) {
					vec3 sampleViewOffset = sampleDir.xyz * radiusToUse * sampleDir.w * pow(float(j + 1) / float(STEPS), distanceExponent);

					vec3 sampleSceneUvDepth = getSceneUvAndDepth(viewPos + sampleViewOffset);
					vec3 sampleSceneViewPos = getViewPosition(sampleSceneUvDepth.xy, sampleSceneUvDepth.z);
					vec3 viewDelta = sampleSceneViewPos - viewPos;
					if (abs(viewDelta.z) < thickness) {
						float sampleCosHorizon = dot(viewDir, normalize(viewDelta));
						cosHorizons.x += max(0., (sampleCosHorizon - cosHorizons.x) * mix(1., 2. / float(j + 2), distanceFallOff));
					}

					sampleSceneUvDepth = getSceneUvAndDepth(viewPos - sampleViewOffset);
					sampleSceneViewPos = getViewPosition(sampleSceneUvDepth.xy, sampleSceneUvDepth.z);
					viewDelta = sampleSceneViewPos - viewPos;
					if (abs(viewDelta.z) < thickness) {
						float sampleCosHorizon = dot(viewDir, normalize(viewDelta));
						cosHorizons.y += max(0., (sampleCosHorizon - cosHorizons.y) * mix(1., 2. / float(j + 2), distanceFallOff));
					}
				}

				vec2 sinHorizons = sqrt(1. - cosHorizons * cosHorizons);
				float nx = dot(normalInSlice, sliceTangent);
				float ny = dot(normalInSlice, viewDir);
				float nxb = 1. / 2. * (acos(cosHorizons.y) - acos(cosHorizons.x) + sinHorizons.x * cosHorizons.x - sinHorizons.y * cosHorizons.y);
				float nyb = 1. / 2. * (2. - cosHorizons.x * cosHorizons.x - cosHorizons.y * cosHorizons.y);
				float occlusion = nx * nxb + ny * nyb;
				ao += occlusion;
			}

			ao = clamp(ao / float(DIRECTIONS), 0., 1.);
		#if SCENE_CLIP_BOX == 1
			ao = mix(ao, 1., smoothstep(0., radiusToUse, boxDistance));
		#endif
			ao = pow(ao, scale);

			gl_FragColor = FRAGMENT_OUTPUT;
		}`};function x(e=5){let t=Math.floor(e)%2==0?Math.floor(e)+1:Math.floor(e),n=S(t),i=n.length,a=new Uint8Array(i*4);for(let e=0;e<i;++e){let t=n[e],r=2*Math.PI*t/i,o=new d(Math.cos(r),Math.sin(r),0).normalize();a[e*4]=(o.x*.5+.5)*255,a[e*4+1]=(o.y*.5+.5)*255,a[e*4+2]=127,a[e*4+3]=255}let o=new f(a,t,t);return o.wrapS=r,o.wrapT=r,o.needsUpdate=!0,o}function S(e){let t=Math.floor(e)%2==0?Math.floor(e)+1:Math.floor(e),n=t*t,r=Array(n).fill(0),i=Math.floor(t/2),a=t-1;for(let e=1;e<=n;)i===-1&&a===t?(a=t-2,i=0):(a===t&&(a=0),i<0&&(i=t-1)),r[i*t+a]===0?(r[i*t+a]=e++,a++,i--):(a-=2,i++);return r}function C(e,t,n){if(!e.includes(t))throw Error(`구석 그늘: GTAOShader에서 바꿀 글을 찾지 못함(${t})`);return e.replace(t,n)}var w=`
precision highp sampler2D;
varying vec2 vUv;
uniform sampler2D tColor;
uniform sampler2D tDepth;
uniform sampler2D tAo;
uniform mat4 uProjInv;
uniform float uStrength;
uniform float uShow;
vec3 viewPos(vec2 uv, float d) { vec4 p = uProjInv * vec4(vec3(uv, d) * 2.0 - 1.0, 1.0); return p.xyz / p.w; }
void main() {
  ivec2 px = ivec2(vUv * vec2(textureSize(tColor, 0))); // 전체 화면 한 장이라 장의 좌표가 곧 칸(화면 좌표는 쓰지 않음, shader-allowlist)
  vec4 col = texelFetch(tColor, px, 0);
  float d = texelFetch(tDepth, px, 0).r;
  gl_FragDepth = d;
  float ao = 1.0;
  if (d < 1.0) {
    vec2 t = 1.0 / vec2(textureSize(tDepth, 0));
    vec3 p = viewPos(vUv, d);
    vec3 r = viewPos(vUv + vec2(t.x, 0.0), texelFetch(tDepth, px + ivec2(1, 0), 0).r) - p;
    vec3 l = p - viewPos(vUv - vec2(t.x, 0.0), texelFetch(tDepth, px - ivec2(1, 0), 0).r);
    vec3 u = viewPos(vUv + vec2(0.0, t.y), texelFetch(tDepth, px + ivec2(0, 1), 0).r) - p;
    vec3 b = p - viewPos(vUv - vec2(0.0, t.y), texelFetch(tDepth, px - ivec2(0, 1), 0).r);
    vec3 n = normalize(cross(abs(r.z) < abs(l.z) ? r : l, abs(u.z) < abs(b.z) ? u : b));
    vec2 size = vec2(textureSize(tAo, 0));
    ivec2 c = ivec2(vUv * size);
    ivec2 hi = ivec2(size) - 1;
    float tol = 0.02 + 0.004 * -p.z;
    float sum = 0.0;
    float w = 0.0;
    for (int y = -2; y <= 2; y++) for (int x = -2; x <= 2; x++) {
      ivec2 q = clamp(c + ivec2(x, y), ivec2(0), hi);
      vec2 s = texelFetch(tAo, q, 0).rg; // r 가림, g 눈에서 깊이(m)
      vec3 ray = viewPos((vec2(q) + 0.5) / size, 0.5);
      vec3 sp = ray * (s.g / -ray.z);
      float k = exp(-abs(dot(sp - p, n)) / tol) + 1e-4;
      sum += s.r * k;
      w += k;
    }
    ao = pow(clamp(sum / w, 0.0, 1.0), uStrength);
  }
  if (uShow > 0.5) { gl_FragColor = vec4(vec3(ao), 1.0); return; }
  // 밝은 면은 둘레에서 튄 빛으로 구석도 덜 어두움(Jimenez 2016의 여러 번 튐 근사). 색은 sRGB이므로 풀었다가 되돌림
  vec3 lin = pow(col.rgb, vec3(2.2));
  vec3 A = 2.0404 * lin - 0.3324;
  vec3 B = -4.7951 * lin + 0.6417;
  vec3 C = 2.7552 * lin + 0.6903;
  vec3 m = max(vec3(ao), ((ao * A + B) * ao + C) * ao);
  gl_FragColor = vec4(pow(lin * m, vec3(1.0 / 2.2)), col.a);
}`;function T({samples:n=4}={}){let r=null,i=null,d=null,f=new e,m=x(),h=C(C(b.fragmentShader,`uniform float radius;`,`uniform float radius;
uniform vec3 uRadius;`),`float radiusToUse = radius;`,`float radiusToUse = clamp(-viewPos.z * uRadius.x, uRadius.y, uRadius.z);`),_=new t({name:`kt-ao`,defines:{...b.defines,NORMAL_VECTOR_TYPE:0,FRAGMENT_OUTPUT:`vec4(ao, -viewPos.z, 0., 1.)`},uniforms:{...a.clone(b.uniforms),uRadius:{value:null}},vertexShader:b.vertexShader,fragmentShader:C(C(h,`abs(viewDelta.z) < thickness`,`abs(viewDelta.z) < thickness * radiusToUse`),`abs(viewDelta.z) < thickness)`,`abs(viewDelta.z) < thickness * radiusToUse)`),blending:0,depthTest:!1,depthWrite:!1,toneMapped:!1});_.uniforms.uRadius.value=[.03,.3,1.5],_.uniforms.tNoise.value=m;let v=new t({name:`kt-ao-out`,uniforms:{tColor:{value:null},tDepth:{value:null},tAo:{value:null},uProjInv:{value:new g},uStrength:{value:1},uShow:{value:0}},vertexShader:`varying vec2 vUv;
void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }`,fragmentShader:w,blending:0,depthFunc:1,toneMapped:!1}),S=new y(null),T=(e,t,a,d)=>{if(!r){let f=new l(e,t,s);r=new u(e,t,{samples:n,depthTexture:f,minFilter:p,magFilter:p,colorSpace:o,internalFormat:`RGBA8`}),r.isXRRenderTarget=!0,i=new u(a,d,{type:c,minFilter:p,magFilter:p,depthBuffer:!1})}(r.width!==e||r.height!==t)&&r.setSize(e,t),(i.width!==a||i.height!==d)&&i.setSize(a,d)};return{render(e,t,n,a){e.getDrawingBufferSize(f);let o=a.resolution/Math.max(1,e.getPixelRatio());T(f.x,f.y,Math.max(1,Math.round(f.x*o)),Math.max(1,Math.round(f.y*o)));let s=e.getRenderTarget();e.setRenderTarget(r),e.render(t,n);let c=_.uniforms;_.defines.SAMPLES!==a.samples&&(_.defines.SAMPLES=a.samples,_.needsUpdate=!0),c.tDepth.value=r.depthTexture,c.resolution.value.set(i.width,i.height),c.cameraNear.value=n.near,c.cameraFar.value=n.far,c.cameraProjectionMatrix.value.copy(n.projectionMatrix),c.cameraProjectionMatrixInverse.value.copy(n.projectionMatrixInverse),c.uRadius.value=[a.radiusPerM,a.radiusMinM,a.radiusMaxM];let l=v.uniforms;l.tColor.value=r.texture,l.tDepth.value=r.depthTexture,l.tAo.value=i.texture,l.uProjInv.value.copy(n.projectionMatrixInverse),l.uStrength.value=a.strength;let u=e.info.autoReset,p=e.autoClear;e.info.autoReset=!1,e.autoClear=!1,e.setRenderTarget(i),S.material=_,S.render(e),e.setRenderTarget(s),S.material=v,S.render(e),e.info.autoReset=u,e.autoClear=p,d={width:f.x,height:f.y,aoWidth:i.width,aoHeight:i.height,...a}},show(e){v.uniforms.uShow.value=+!!e},describe:()=>d,materials:()=>[_,v],release(){r?.depthTexture?.dispose(),r?.dispose(),i?.dispose(),r=i=d=null,_.dispose(),v.dispose()}}}export{T as createAmbientOcclusion};