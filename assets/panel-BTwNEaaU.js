import{i as e,n as t,r as n,s as r,u as i}from"./parking-live-Bie78_8I.js";import{i as a,n as o,r as s,t as c}from"./cars-raiwbHUg.js";import{n as l,t as u}from"./fleet-share-DMYYzoz4.js";var d={R1in:`1F`,R1out:`B1`,R2in:`B1`,R2out:`B2`},f=`kt-ramp-trial`;function p(e,t,n){let r=new URL(e);return i(r.searchParams,t),r.searchParams.set(`live`,n),r}function m(t){try{let r=sessionStorage.getItem(f);if(!r)return;sessionStorage.removeItem(f);let i=JSON.parse(r);if(i.seed===t&&e.every(e=>i.profile[e]===n[e]))return i}catch{}}function h(t){let i=document.createElement(`details`);i.className=`kl-ramps`;let a=e=>r(e).map(e=>`<option value="${e}">${e?e+`m`:`원본`}</option>`).join(``);i.innerHTML=`<summary>램프 완화구간 <span></span></summary>
    <div>입차 방향 기준</div>
    <div class="kl-ramp-fields">${e.map(e=>`
      <label>${e} (${d[e]})<select name="${e}" aria-label="${e} ${d[e]} 완화 길이">${a(e)}</select></label>`).join(``)}</div>
    <div class="kl-ramp-apply" hidden>새로고침 후 시험을 다시 시작합니다.<button type="button">적용</button></div>`;let o=i.querySelector(`summary span`),s=i.querySelector(`.kl-ramp-apply`),c=[...i.querySelectorAll(`select`)],l=e.filter(e=>n[e]).length;for(let e of c)e.value=String(n[e.name]);function u(){let e=c.some(e=>+e.value!==n[e.name]);s.hidden=!e,o.textContent=e?`변경 중`:l?l+`곳 적용`:`원본`}return i.onchange=u,i.querySelector(`button`).onclick=()=>t(Object.fromEntries(c.map(e=>[e.name,Number(e.value)]))),u(),i}function g(e,t,n,r){let i=p(location.href,t,n);try{let n=r.map(e=>e.settings());sessionStorage.setItem(f,JSON.stringify({seed:e,profile:t,settings:n}))}catch{}location.assign(i.href)}function _(e){let t=Math.floor(e+1e-6);return[t/3600%24,t/60%60,t%60].map(e=>String(Math.floor(e)).padStart(2,`0`)).join(`:`)}var v={IDLE:`대기`,BOARDING:`탑승 중`,CLEARING:`통로 확보 중`,UNLOADING:`하차 중`,BLOCKED:`하차 대기`,CALLING:`호출 중`,MOVING:`이동 중`,OPENING:`문 열리는 중`,CLOSING:`문 닫히는 중`,FAULT:`점검 필요`},y=e=>e>0?` · `+e+`대 대기`:``,b=e=>(e.up?`상행 허가`:e.down?`하행 허가`:`양방향 정지`)+y(e.waiting);function x(e){let{lights:t,gate:n,lift:r}=e,i=r.target&&r.target!==r.floor?r.floor+` → `+r.target:r.floor,a=r.door>=.99?`문 열림`:r.door<=.01?`문 닫힘`:`문 작동 중`,o=v[r.phase]||`작동 중`,s=Object.entries(r.tables??{}).map(([e,t])=>{let n=(Math.round(t*180/Math.PI)%360+360)%360;return e+` `+n+`°`});return[b(t.R1),b(t.R2),n<.03?`닫힘`:n>1.42?`열림`:`작동 중`,i+` · `+(r.phase===`IDLE`?a:o)+y(r.waiting),s.join(` · `)||`—`]}function S(e){let t=e.go===`in`?`입차`:`출차`,n=e.bay?e.go===`in`?`입차 → `+e.bay:e.bay+` → 출차`:t;return[e.no+`번 `+e.name,e.floor+` · `+n,e.status||t,Math.round(e.speed)+` km/h`]}var C={play:[`재생`,`<path fill="currentColor" stroke="none" d="M6 4.8a1.4 1.4 0 0 1 2.1-1.2l12 7.2a1.4 1.4 0 0 1 0 2.4l-12 7.2A1.4 1.4 0 0 1 6 19.2Z"/>`],pause:[`일시정지`,`<path stroke-width="4.5" stroke-linecap="butt" d="M7.5 4.5v15m9-15v15"/>`],restart:[`처음부터 다시 시작`,`<path d="M3.5 5v6h6M4 10a8.25 8.25 0 1 1 1 7"/>`],collapse:[`접기`,`<path d="M5 12h14"/>`],expand:[`펼치기`,`<path d="m5 9 7 7 7-7"/>`]};function w(e,t){if(e.dataset.icon===t)return;let[n,r]=C[t];e.dataset.icon=t,e.title=n,e.setAttribute(`aria-label`,n),(t===`play`||t===`pause`)&&e.setAttribute(`aria-pressed`,String(t===`pause`)),(t===`expand`||t===`collapse`)&&e.setAttribute(`aria-expanded`,String(t===`collapse`)),e.innerHTML=`<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" focusable="false"
    style="display:block;margin:auto;pointer-events:none" fill="none" stroke="currentColor"
    stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round">${r}</svg>`}var T=`0.3.52`,E=[`B1`,`B2`,`B3`,`B4`],D={B1:`B1-3`,B2:`B2-3`,B3:`B3-2`,B4:`B4-2`},O={B1:`B1-5`,B2:`B2-2`,B3:`B3-4`,B4:`B4-4`};function k(e,t){let n=(e,t,n)=>{if(!E.includes(e))throw Error(`Unknown parking floor `+e);return{t:0,tool:`place_car`,args:{who:/^B[34]$/.test(e)?`tenant`:`guest`,go:t,bay:n,skill:`mid`}}};return{v:1,name:`m4-in-`+e+`-out-`+t,actions:[{t:0,tool:`scene_reset`,args:{seed:530,start:`08:00`,fill:{guest:0,tenant:0}}},n(t,`out`,D[t]),n(e,`in`,O[e])]}}var A=c.filter(e=>e.shape!==`truck`).map(o),j=new Map(A.map(e=>[e.id,e])),M=e=>j.get(e).hint.replace(/^(람보르기니 우라칸 |페라리 |맥라렌 |벤츠 )/,``);function ee(e,t=[],n=!1,r=Math.random,i=[],o=1/0){let c=(e,t)=>a(e,i[t])===i[t],l=e.map((e,t)=>c(e,t)?e:``),d=new Set(l.filter(Boolean));for(let e of d)if(!j.has(e))throw Error(`알 수 없는 차종 `+e);let f=u(o)-l.filter(s).length,p=(e,t)=>c(e,t)&&!d.has(e)&&(!s(e)||f>0);function m(e){return s(e)&&f--,d.add(e),e}if(!n)for(let e=0;e<l.length;e++)!l[e]&&t[e]&&p(t[e],e)&&(l[e]=m(t[e]));return l.map((e,n)=>{if(e)return e;let i=A.filter(e=>p(e.id,n)&&e.id!==t[n]),a=i[Math.floor(r()*i.length)].id;return m(a)})}function te(e,t){let n=structuredClone(e.script),r=n.actions.filter(e=>e.tool===`place_car`).map(e=>e.args);if(r.length!==t.length)throw Error(`차량 대수와 차종 선택 수가 달라요.`);let i=t.map(e=>j.get(e));r.forEach((e,t)=>{e.car=i[t].id,e.skill&&=a(e.car,e.skill)});let o=e=>e.wb/2+e.fo,s=e=>e.wb/2+e.ro;if(e.id===`line`){let e=r[2].at,t=r[3].at,n=o(i[2])+s(i[3])+.4;t.x=Math.max(t.x,e.x+(n-(t.y-e.y)*Math.sin(e.psi))/Math.cos(e.psi))}if(e.id===`cycle`){let e=r[0].at,t=r[2].at;t.y=Math.min(t.y,e.y-s(i[0])-o(i[2])-.4)}return n}var ne=`
#ktTests{position:absolute;z-index:3;left:12px;top:calc(var(--topb,60px) + 10px);
display:flex;flex-direction:column;width:min(336px,calc(100% - 24px));
max-height:calc(100% - var(--topb,60px) - 105px);overflow:hidden;
color:#f3f7ff;background:#101c2cf5;border:1px solid #ffffff25;border-radius:14px;
box-shadow:0 6px 24px #06182c29;font-variant-numeric:tabular-nums}
#ktTests [hidden]{display:none!important}
#ktTests :is(#ktTrial,#ktFlow) button[data-icon]{flex:none;display:grid;place-items:center;
padding:0;width:34px;min-height:34px;border-radius:9px}
#ktTests :is(#ktFold,#ktFlowFold)[data-icon]{width:30px;min-height:30px}
#ktTests :is(#ktFold,#ktFlowFold):hover{background:#334e72;color:#f3f7ff}
#ktTests button[data-icon]:focus-visible{outline:2px solid #a0e9ff;outline-offset:1px}
@media(pointer:coarse){#ktTests :is(#ktTrial,#ktFlow) button[data-icon]{width:38px;min-height:38px}}
#ktTests [role=tablist]{flex:none;display:flex;gap:4px;margin:9px 10px 0;padding:3px;
background:#091423;border:1px solid #ffffff14;border-radius:10px}
#ktTests [role=tab]{flex:1;display:flex;align-items:center;justify-content:center;gap:6px;
min-height:34px;padding:0 4px;font-size:13px;font-weight:650;white-space:nowrap;
border:1px solid transparent;border-radius:7px;background:transparent;color:#b6c8de}
#ktTests [role=tab]:hover{background:#20334a;color:#f3f7ff}
#ktTests [role=tab][aria-selected=true]{background:#184448;border-color:#69d9c981;color:#aaf4e6}
#ktTests [role=tab]:focus-visible{outline:2px solid #a0e9ff;outline-offset:0}
#ktTests [role=tab] svg{width:16px;height:16px;fill:none;stroke:currentColor;stroke-width:1.7;
stroke-linecap:round;stroke-linejoin:round}
#ktTests [role=tabpanel]{min-height:0;overflow:auto;padding:9px 12px 10px;
overscroll-behavior:contain;touch-action:pan-y;scrollbar-width:thin;scrollbar-color:#546c85 transparent}
@media(max-width:860px){#ktTests{width:min(318px,calc(100% - 24px))}
#ktTests [role=tabpanel]{padding:7px 10px}}
@media(max-width:640px){#ktTests{max-height:min(50%,calc(100% - var(--topb,60px) - 130px))}}
@media(max-height:570px) and (orientation:landscape){#ktTests{width:min(286px,calc(100% - 24px));
max-height:calc(100% - var(--topb,60px) - 88px)}
#ktTests [role=tablist]{margin:5px 6px 0}#ktTests [role=tab]{min-height:30px}}
`,N=`
#ktTrial{font-size:13px;line-height:1.42;letter-spacing:-.01em}
#ktTrial :is(header,nav){display:flex;align-items:center;gap:6px}
#ktTrial header{margin-bottom:8px}
#ktTrial header b{color:#f2f5fc;font-size:14px}
#ktTrial header span{margin-right:auto;color:#91a9c5;font-size:11px}
#ktTrial :is(select,button){border:1px solid #ffffff30;color:inherit;background:#223550;
border-radius:8px;padding:0 9px;font:inherit;font-weight:630;cursor:pointer;min-height:34px}
#ktTrial select{flex:1;min-width:0;text-overflow:ellipsis}
#ktTrial button:is(:hover,:focus-visible){background:#334e72}
#ktTrial :is(button,select):disabled{opacity:.6;cursor:wait}
#ktTrial option{color:#f3f7ff;background:#223550}
#ktTrial :is(#ktFold,#ktFocus,#ktReverse){min-height:26px;padding:0 5px;background:transparent;color:#c3d5eb;font-size:12px}
#ktTrial #ktReverse{color:#9fe9dc;border-color:#82d2c883;white-space:nowrap}
#ktTrial header:has(#ktReverse:not([hidden])):has(#ktFocus:not([hidden])) #ktMode{display:none}
#ktTrial header:has(#ktReverse:not([hidden])) #ktTitle{margin-right:auto}
#ktTrial #ktFloors{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:7px;margin-top:7px}
#ktTrial #ktFloors label{display:flex;align-items:center;gap:5px;font-size:12px;font-weight:600;color:#c7daeb}
#ktTrial #ktFloors select{font-size:12px;min-height:30px;color:#acf4e4;background:#14373f;
border-color:#50908b;padding:0 6px}
#ktTrial #ktAllocation{grid-column:1/-1;display:flex;gap:5px;font-size:11.5px;align-items:center;justify-content:space-between;color:#b4d5e6}
#ktTrial #ktFull{font-size:11px;padding:0 6px;min-height:26px;white-space:nowrap}
#ktTrial #ktFull[aria-pressed=true]{border-color:#ffc978;color:#ffe0a6;background:#49371f}
#ktTrial #ktOccupancy{display:flex;gap:7px;align-items:center;margin-top:6px;font-size:12px;color:#c7daeb;white-space:nowrap}
#ktTrial #ktFill{flex:1;min-width:0;width:0;height:32px;cursor:pointer;accent-color:#8de1d5;margin:0;touch-action:pan-y}
#ktTrial #ktFill:focus-visible{outline:2px solid #a0e9ff;outline-offset:1px}
#ktTrial #ktFill:disabled{opacity:.6;cursor:default}
#ktTrial #ktCount{font-size:12px;color:#aaf0e1;min-width:62px;text-align:right;font-variant-numeric:tabular-nums}
#ktTrial #ktFillReset{font-size:11px;min-height:28px;padding:0 7px}
#ktTrial #ktLimit{font-size:11px;color:#ffcf85;margin-top:4px}
#ktTrial #ktLimit+#ktLineup{margin-top:6px;padding-top:4px}
#ktTrial #ktLineup{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:5px 7px;
border-top:1px solid #ffffff20;padding-top:6px;margin-top:8px}
#ktLineup .ktLineTitle{grid-column:1/-1;display:flex;align-items:center;gap:5px;font-size:12px;color:#e4f3ff}
#ktLineup .ktLineTitle span{font-size:11px;color:#aebed0}
#ktTrial #ktShuffle{margin-left:auto;min-height:25px;padding:1px 7px;color:#a4efe3;font-size:11px}
#ktLineup .ktPickSlot{display:grid;min-width:0;gap:3px}
#ktTrial #ktLineup select{font-size:12px;min-height:30px;padding:0 4px;width:100%}
#ktTrial #ktLineup .ktPickFocus{font-size:11.5px;min-height:25px;padding:2px 5px;text-align:left;color:#c6d6e6;
background:transparent;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
#ktTrial #ktLineup .ktPickFocus[aria-pressed=true]{color:#a3f2e2;background:#163e45;border-color:#75bcaf}
#ktTrial #ktLineup .ktPickFocus[aria-pressed=true]::before{content:"● ";font-size:10px}
#ktTrial :is(button,select):focus-visible{outline:2px solid #a0e9ff;outline-offset:2px}
#ktTrial #ktPlay{color:#0a2731;background:#8de1d5}
#ktTrial #ktPlay[aria-pressed=true]{background:#dce9f6}
#ktTrial table{table-layout:fixed;margin-top:7px}
#ktTrial :is(th,td){color:#e8f2ff;border-color:#ffffff1e;font-size:12px;padding:5px 0;
text-align:center;line-height:1.28;overflow-wrap:anywhere}
#ktTrial th{color:#b2c7de;font-weight:500;font-size:11px}
#ktTrial th:nth-child(2){width:26%}
#ktTrial td:first-child,#ktTrial th:first-child{text-align:left;width:17%;font-weight:700}
#ktTrial td.info{border:0;padding:0 0 6px;font-size:11.5px;color:#b2c7de;font-weight:500}
#ktTrial .info::before{content:"";display:inline-block;width:6px;height:6px;margin:0 6px 1px 1px;
background:#809bb7;border-radius:50%}
#ktTrial .info[data-color=red]::before{background:#ff8d8b}
#ktTrial .info[data-color=green]::before{background:#81e6b7}
#ktTrial .info[data-color=amber]::before{background:#ffcd74;box-shadow:0 0 6px #ffb94085}
#ktTrial [data-color=amber]{color:#ffcd74!important}
#ktTrial [data-color=green]{color:#8ce3d8}
#ktTrial [data-color=alert]{color:#ff9b8b}
#ktTrial output{display:block;color:#9ae6dc;font-weight:600;border-top:1px solid #ffffff20;
margin-top:5px;padding-top:7px;font-size:12px;overflow-wrap:anywhere}
#ktTrial small{display:block;color:#d1dded;font-size:12px;overflow-wrap:anywhere}
#ktTrial #ktCars{margin-top:4px;color:#bfd0e6}
#ktTrial #ktFleet{margin-top:8px;display:grid;gap:5px}
#ktTrial .ktVehicle{display:grid;grid-template-columns:1fr auto;align-items:center;gap:2px 6px;
padding:5px 8px;text-align:left;font-size:12px;color:#f3f7ff}
#ktTrial .ktVehicle[aria-pressed=true]{background:#133b42;border-color:#8de1d5;color:#a4efe3}
#ktTrial .ktVehicle:disabled{opacity:.7;cursor:default}
#ktTrial .ktVehicle small{color:#c8daef;font-size:11px;grid-column:1 / -1;font-weight:450}
#ktTrial #ktResults{font-size:11.5px;margin-top:1px}
@media(max-width:860px){
#ktTrial header{margin-bottom:5px}#ktTrial :is(th,td){padding:4px 0}#ktTrial td.info{padding-bottom:4px}
#ktTrial table{margin-top:4px}}
@media(max-width:640px){
#ktTrial :is(td,th){padding:3px 0}
#ktTrial #ktCars{font-size:11px}}
@media(max-height:570px) and (orientation:landscape){#ktTrial header{margin-bottom:4px}}
`,re=`
#ktFlow{font-size:12px;line-height:1.45;--kl-mint:#aaf0e1;--kl-warn:#ffcf85}
#ktFlow :is(header,nav,.flow-row){display:flex;gap:6px;align-items:center}
#ktFlow header strong{font-size:14px;margin-right:auto}
#ktFlow :is(button,select){color:inherit;background:#223550;border:1px solid #ffffff30;
border-radius:8px;padding:0 7px;min-height:32px;cursor:pointer;font:inherit;font-weight:620}
#ktFlow header button,#ktFlowDefault{background:transparent;color:#c3d5eb;
min-height:27px;text-decoration:none;display:flex;align-items:center}
#ktFlow button:hover{background:#334e72}
#ktFlow :focus-visible{outline:2px solid #a0e9ff;outline-offset:1px}
#ktFlow nav{margin:8px 0 3px}
#ktFlow select{width:50%;color:#afeede}
#ktFlowFill{margin:0;flex:1;height:32px;accent-color:#8de1d5;cursor:pointer;touch-action:pan-y}
#ktFlow output,#ktFlowStatus{color:var(--kl-mint)}
#ktFlow #ktFlowPlay{background:#8de1d5;color:#0a2731}
#ktFlow #ktFlowPlay[aria-pressed=true]{background:#dce9f6}
#ktFlowPlay:disabled{opacity:.65;cursor:default}
#ktFlowTime{margin-left:auto;color:#c3d5eb;text-align:right;word-break:keep-all}
#ktFlow .flow-row button{flex:none}
#ktFlow .metrics{display:grid;grid-template-columns:repeat(3,1fr);gap:6px 4px;
margin:8px 0;padding:8px 0;border-block:1px solid #ffffff20;color:#b2c7de}
#ktFlow .metrics b{display:block;font-size:15px;line-height:1.35;color:#f3f7ff;font-weight:650}
#ktFlow .metrics #ktFlowWait,#ktFlow .metrics #ktFlowRate{color:#9ae6dc}
#ktFlowIssues[data-alert=true],#ktFlowBlock{color:var(--kl-warn);overflow-wrap:anywhere}
#ktFlow details{margin-top:5px;color:#b2c7de}
#ktFlow summary{cursor:pointer;color:#c3d5eb}
#ktFlowFleet{display:grid;gap:4px}
#ktFlow .flow-extra{display:flex;align-items:center;justify-content:space-between;gap:4px;margin-top:5px;color:#b2c7de}
#ktFlow .flow-extra label{display:flex;align-items:center;gap:4px;cursor:pointer}
#ktFlow .flow-extra input{width:15px;height:15px;accent-color:#8de1d5;margin:0}
#ktFlowCompare{color:#aaf0e1;margin-top:5px}
#ktFlowFleet:not(:empty){margin-top:7px}
#ktFlowFleet button{text-align:left;overflow-wrap:anywhere;line-height:1.4;padding-block:4px}
#ktFlowFleet button[aria-pressed=true]{border-color:#8de1d5;background:#133b42;color:#a4efe3}
`,P=`
#ktPair{margin-top:11px;line-height:1.42;font-size:12px}
#ktPair .ktline,#ktPair .ktrole,#ktPair .ktModel{display:flex;align-items:center;justify-content:space-between;gap:4px}
#ktPair .ktline{margin:6px 0;color:#b6c9df}
#ktPair #ktStatus{font-size:14px;color:#fff}
#ktPair #ktDistance{font-size:11px;color:#bfcee2}
#ktPair .ktgrid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:6px}
#ktTrial #ktPair .ktcard{padding:8px;background:#ffffff0a;border:1px solid #ffffff1c;border-radius:10px;text-align:left;white-space:normal;min-width:0}
#ktPair .ktModel{font-size:12px;font-weight:640;line-height:1.42;margin:0 0 4px}
#ktPair .ktModel b{word-break:keep-all;overflow-wrap:anywhere}
#ktPair .ktModel span{font-size:11px;color:#c3d5eb;font-weight:450;white-space:nowrap}
#ktPair .ktrole{flex-wrap:wrap}
#ktPair .ktrole b{color:#c3d5eb;white-space:nowrap}
#ktPair .ktrole span{color:#ddedff;font-size:11px;white-space:nowrap}
#ktTrial #ktPair .ktcard[data-role=yield]{background:#ffbd560f;border-color:#f2ba6754}
#ktPair .ktcard[data-role=yield] .ktrole b{color:#ffd588}
#ktTrial #ktPair .ktcard[data-role=pass]{background:#65f1d90c;border-color:#65f1d958}
#ktPair .ktcard[data-role=pass] .ktrole b{color:#7de6d4}
#ktTrial #ktPair .ktcard:disabled{cursor:default;opacity:.65}
#ktTrial #ktPair .ktcard:where(:enabled):hover{box-shadow:inset 0 0 0 1px #ffffff85}
#ktTrial #ktPair .ktcard[aria-pressed=true]{box-shadow:inset 0 0 0 2px #8de1d5}
#ktTrial #ktPair .ktcard:focus-visible{outline:2px solid #fff;outline-offset:1px}
#ktPair #ktWhy{margin:8px 0 3px;color:#eef6ff;overflow-wrap:anywhere}
#ktPair #ktEvidence{color:#b8cde5;font-size:11.5px}
#ktPair #ktAgo{margin:7px 0;border-left:2px solid #a1b3cc;padding-left:7px;color:#c7d6e8}
#ktPair summary{cursor:pointer;padding:5px 0;color:#b7cde9}
#ktPair details[open] summary{color:#fff}
#ktPair #ktOptions{white-space:pre-line;font-size:11px;line-height:1.65;color:#c3d5eb;margin:0 0 6px;overflow-wrap:anywhere}
#ktPair nav{margin-top:6px}
#ktPair nav button{flex:1;min-height:31px;padding:2px 4px;color:#cee3fa;font-size:12px}
#ktPair #ktStep{background:#203b48;color:#94eee1}
#ktPair #ktBefore{padding:6px 0;border-top:1px solid #ffffff18;color:#b1c6dc;font-size:11.5px;line-height:1.6}
#ktPair #ktBefore b{display:inline-block;width:62px;color:#d3e6fa;font-weight:550}
#ktPair #ktBefore #ktAfter{color:#a3ebdc}
@media(max-width:640px){
#ktPair{margin-top:5px}#ktTrial #ktPair .ktcard{padding:5px 6px}
#ktPair .ktModel{margin-bottom:1px}#ktPair .ktline{margin:3px 0}
#ktPair #ktWhy{margin-top:5px}#ktPair #ktBefore{padding:3px 0;font-size:11px}
}
`,F=`
#ktChain{font-size:12px;line-height:1.45}
#ktTrial #ktChain nav{margin-top:8px;gap:4px}
#ktTrial #ktChain nav button{min-height:31px;padding:0 5px;flex:1;font-size:12px}
#ktTrial #ktChain nav button[aria-pressed=true],#ktTrial #ktChainStep{color:#a4f3e3;background:#143c42;border-color:#82d2c883}
#ktTrial #ktChainStep{flex:1.15}
#ktChain .ktHeader{margin:11px 0 2px;display:flex;align-items:center;justify-content:space-between;gap:6px}
#ktChain .ktHeader b{font-size:15px}
#ktChain .ktHint,#ktChain .ktHeader span,#ktTrial #ktChainHint{color:#b5cade;font-size:11.5px}
#ktTrial #ktChainHint{margin-top:6px}
#ktChain #ktLinks{border-left:2px solid #ffc16e;padding-left:9px;margin:8px 0}
#ktChain #ktEdges{display:block;color:#ffda92;font-size:16px;letter-spacing:.01em}
#ktChain #ktWhyChain{margin:4px 0;overflow-wrap:anywhere;color:#e2edfb}
#ktTrial #ktChain .ktUnit{display:grid;grid-template-columns:minmax(0,1.25fr) minmax(0,1fr) minmax(0,1fr);align-items:center;gap:3px;
width:100%;min-width:0;text-align:left;padding:5px 6px;margin:3px 0;background:#ffffff08;
border:1px solid #ffffff1c;line-height:1.4;color:#eaf4ff;white-space:normal;word-break:keep-all;overflow-wrap:anywhere}
#ktTrial #ktChain .ktUnit:disabled{cursor:default;opacity:.65}
#ktTrial #ktChain .ktUnit:where(:enabled):hover{box-shadow:inset 0 0 0 1px #ffffff85}
#ktTrial #ktChain .ktUnit[aria-pressed=true]{box-shadow:inset 0 0 0 2px #8de1d5}
#ktTrial #ktChain .ktUnit:focus-visible{outline:2px solid #fff;outline-offset:1px}
#ktChain .ktUnit b{font-weight:600}
#ktChain .ktUnit span:nth-child(2){text-align:center;font-size:11.5px}
#ktChain .ktUnit span:last-child{text-align:right;color:#b6c7df;font-size:11.5px}
#ktChain .ktUnit[data-role=yield] :is(b,span:nth-child(2)){color:#ffda92}
#ktChain .ktUnit[data-role=pass] :is(b,span:nth-child(2)){color:#8eeadc}
#ktChain .ktUnit[data-role=free] :is(b,span:nth-child(2)){color:#a8c9ff}
#ktChain .ktEvent{display:grid;grid-template-columns:54px 1fr;gap:4px;
margin-top:4px;overflow-wrap:anywhere;color:#c6ddf2;font-size:11.5px}
#ktChain .ktEvent time{color:#a0b6ce}
#ktChain .ktEvent[data-last=yes]{color:#97e8da}
#ktTrial #ktChainLog{border-top:1px solid #ffffff20;padding:6px 0 1px;color:#b5cade}
#ktTrial #ktChainLog summary{cursor:pointer;color:#dceafb}
#ktTrial #ktHistory{margin:.5em 0;white-space:pre-line;font:inherit;line-height:1.65;overflow-wrap:anywhere}
#ktTrial #ktChainLog[open]~.ktEvent{display:none}
@media(max-width:640px){#ktChain .ktHeader{margin-top:5px}
#ktTrial #ktChain nav{margin-top:5px}#ktTrial #ktChain .ktUnit{padding:3px 5px}}
`,I=[{key:`traffic`,label:`관제 테스트`,icon:`M3 6h14l-4-4m4 4-4 4M17 14H3l4 4m-4-4 4-4`},{key:`flow`,label:`혼잡도 테스트`,icon:`M3 17h14M5 13V9m5 4V3m5 10V6`}],L=e=>`<div role="tablist" aria-label="테스트 선택">${e.map(({key:e,label:t,icon:n})=>`
      <button type="button" role="tab" id="ktTab-${e}" aria-controls="ktPane-${e}"
        title="전환하면 현재 운행이 끝나고 선택한 테스트가 처음부터 준비됩니다">
        <svg aria-hidden="true" viewBox="0 0 20 20"><path d="${n}"/></svg>${t}</button>`).join(``)}
    </div>${e.map(({key:e})=>`<div role="tabpanel" id="ktPane-${e}" aria-labelledby="ktTab-${e}" hidden></div>`).join(``)}`;L(I);var R=[5,19,25,40],z=`<section id="ktChain" hidden>
  <nav id="ktDelays" aria-label="뒤차 출발 지연 시간"><span class="ktHint">뒤차 대기</span>
    ${R.map(e=>`<button type="button" id="ktDelay${e}" aria-pressed="false">${e}초</button>`).join(``)}</nav>
  <div class="ktHeader"><b id="ktChainStatus"></b><span id="ktChainClock"></span></div>
  <div id="ktLinks"><span class="ktHint">기다리는 차 → 길을 비워야 할 차</span>
    <b id="ktEdges"></b></div>
  <div id="ktWhyChain"></div>
  ${[0,1,2,3].map(e=>`<button type="button" id="ktUnit${e}" class="ktUnit" title="이 차량 따라가기" aria-pressed="false" disabled>
  <b id="ktCar${e}"></b><span id="ktState${e}"></span><span id="ktMotion${e}"></span></button>`).join(``)}
  <nav><button type="button" id="ktSwitch"></button><button type="button" id="ktChainStep"></button></nav>
  <small id="ktChainHint"></small>
  <div class="ktHint" id="ktReference" hidden></div>
  <details id="ktChainLog"><summary>관제 기록</summary><div id="ktHistory"></div></details>
  ${[0,1,2].map(e=>`<div id="ktEvent${e}" class="ktEvent">
  <time id="ktTime${e}"></time><span id="ktAction${e}"></span></div>`).join(``)}
</section>`,B=e=>`<button type="button" id="ktCard${e}" class="ktcard" title="이 차량 따라가기" aria-pressed="false" disabled>
  <span class="ktModel"><b id="ktType${e}"></b><span id="ktDir${e}"></span></span>
  <span class="ktrole"><b id="ktRole${e}"></b><span id="ktPairSpeed${e}"></span></span></button>`,V=`<div id="ktPair" hidden>
  <div class="ktline"><b id="ktStatus"></b><span id="ktDistance"></span></div>
  <div class="ktgrid">${B(0)}${B(1)}</div>
  <p id="ktWhy"></p><small id="ktEvidence"></small>
  <div id="ktAgo" hidden></div>
  <details id="ktCompare"><summary>양쪽 후보와 판단 근거</summary><p id="ktOptions"></p></details>
  <div id="ktBefore" hidden>
    <div><b>기준 기록</b><span id="ktRef"></span></div>
    <div><b>이번 운행</b><span id="ktAfter"></span></div>
  </div>
  <nav><button id="ktSwap" type="button"></button><button id="ktStep" type="button"></button></nav>
</div>`,H=(e,t)=>`<tr><td>${t}</td><td id="kt${e}Phase"></td><td id="kt${e}Admit"></td>
  <td id="kt${e}Inside"></td><td id="kt${e}Wait"></td></tr>
  <tr><td colspan="5" class="info" id="kt${e}Info"></td></tr>`,ie=`<header><b id="ktTitle">입출차 테스트</b><span id="ktMode">테스트</span>
  <button type="button" id="ktFocus" aria-label="다음 차량으로 시점 전환" title="다음 차량으로 시점 전환"></button>
  <button type="button" id="ktReverse" hidden title="두 차량의 입출차를 바꿔 다시 보기">입출차 바꾸기</button>
  <button type="button" id="ktFold" aria-controls="ktDetails"></button></header>
  <nav><select id="ktScene" aria-label="관제 장면"></select>
  <button type="button" id="ktPlay"></button>
  <button type="button" id="ktReset"></button></nav>
  <section id="ktDetails">
    <section id="ktFloors" aria-label="입출차층 설정" hidden>
      <label>출차층<select id="ktOutFloor" aria-label="출차층"></select></label>
      <label>입차층<select id="ktInFloor" aria-label="입차층"></select></label>
      <div id="ktAllocation" hidden><span id="ktAssignment"></span>
        <button type="button" id="ktFull" aria-pressed="false" title="우선층을 모두 채워 대체층 배정 확인">우선층 만차</button>
      </div>
    </section>
    <div id="ktOccupancy">
      <label for="ktFill">주차수</label>
      <input id="ktFill" type="range" min="0" step="1" aria-label="주차수" title="일반칸의 시작 주차수 · 놓으면 같은 차량으로 다시 시작합니다">
      <span id="ktCount" title="출차 전 일반 주차칸 기준. 경차와 장애인 전용칸 제외"></span>
      <button type="button" id="ktFillReset" title="장면의 기본 주차수로 돌아가기">기본</button>
    </div>
    <small id="ktLimit" role="status" hidden></small>
    <section id="ktLineup" aria-label="차종 선택">
      <div class="ktLineTitle"><b>차종</b><span>차량 번호를 누르면 따라가요</span>
        <button type="button" id="ktShuffle" title="랜덤인 차량만 다시 뽑기">다시 뽑기</button></div>
      ${[0,1,2,3].map(e=>`<div class="ktPickSlot" hidden id="ktSlot${e}">
  <button type="button" id="ktPickFocus${e}" class="ktPickFocus" aria-pressed="false" title="이 차량 따라가기"></button>
  <select id="ktPick${e}" aria-label="${e+1}번 차량 차종"></select>
</div>`).join(``)}
    </section>
    ${z}${V}
    <section id="ktFleet" hidden aria-label="차량 선택">
      ${[0,1].map(e=>`<button type="button" id="ktTrack${e}" class="ktVehicle" title="이 차량 따라가기">
        <b id="ktModel${e}"></b><span id="ktSpeed${e}"></span><small id="ktRoute${e}"></small></button>`).join(``)}
      <small id="ktResults"></small>
    </section>
    <table id="ktZones" aria-label="설비별 허가, 점유, 대기 차량 번호"><thead>
      <tr><th>설비</th><th>상태</th><th>허가</th><th>점유</th><th>대기</th></tr></thead>
      <tbody>${H(`R1`,`R1`)}${H(`R2`,`R2`)}${H(`Lift`,`리프트`)}</tbody></table>
    <output id="ktRecent" aria-live="off"></output><small id="ktCars"></small>
  </section>`,U=`<header><strong>배차 관제</strong><span id="ktFlowStatus" role="status"></span>
<button type="button" id="ktFlowFold" aria-controls="ktFlowBody"></button></header>
<div id="ktFlowBody">
<nav><select id="ktFlowScene" aria-label="시간대"><option value="work">출근</option>
<option value="lunch">점심</option><option value="home">퇴근</option><option value="rush" selected>10분 집중</option></select>
<select id="ktFlowPolicy" aria-label="배차 방식"><option value="smart">자동 배차</option>
<option value="fifo">기존 순서</option></select></nav>
<div class="flow-row"><label for="ktFlowFill">초기 주차수</label>
<input type="range" min="0" max="33" step="1" id="ktFlowFill"><output id="ktFlowCount" for="ktFlowFill"></output>
<button type="button" id="ktFlowDefault">기본</button></div>
<div class="flow-row"><button type="button" id="ktFlowPlay"></button><button type="button" id="ktFlowReset"></button><span id="ktFlowTime"></span></div>
<div class="flow-extra"><label title="운행 중이거나 대기하는 차가 없을 때만 빠르게 진행합니다"><input id="ktFlowIdle" type="checkbox" checked>빈 시간 빨리감기</label><span id="ktFlowBest"></span></div>
<div class="metrics">
<span>평균 대기<b id="ktFlowWait"></b></span><span title="배차된 차량 중 95%가 이 시간 안에 출발했습니다">95% 대기<b id="ktFlowP95"></b></span>
<span>최대 대기<b id="ktFlowMax"></b></span>
<span>시간당 환산<b id="ktFlowRate"></b></span><span>최근 1시간<b id="ktFlowHour"></b></span>
<span>최고 동시주행<b id="ktFlowPeak"></b></span></div>
<div id="ktFlowDone"></div><div id="ktFlowIssues"></div><div id="ktFlowQueue"></div>
<div id="ktFlowBlock"></div>
<details><summary id="ktFlowSignal"></summary><div id="ktFlowSurfaces"></div></details>
<div id="ktFlowCompare" hidden></div><div id="ktFlowFleet" aria-label="추적할 차량"></div></div>`,W=(e,t)=>{e.textContent!==t&&(e.textContent=t)},G=e=>e.toFixed(2)+`초`,K=e=>e===`me`?`내 차`:e+`번`,q=e=>e.hint||e.name||e.id,J={WAIT:`통과 대기`,PASS:`우선 통과`,REVERSE:`후진 양보`,REFUGE:`빈칸 피양`,CHECK:`경로 확인`,BAY:`칸 안 대기`,ASIDE:`양보 대기`,STOP:`경로 검토`,BLOCKED:`재검토`};function ae(e){let t=e.car.longitudinal*3.6;return Math.abs(t)<.2?`정차`:(t<0?`후진 `:``)+Math.abs(t).toFixed(1)+` km/h`}function oe(e,t,n,r){if(!e)return[`done`,`종료`];if(e.devHold)return[`yield`,`출발 대기`];if(e.manual)return[``,`대본 운전`];if(e.m3Hold)return[`yield`,e.m3Move&&e.p0?`교행 일시 정지`:e.p0?`후진 중단`:`관제 대기`];if(e.m3Move)return[`pass`,e.p0?`교행 통로 확보 중`:`먼저 후진`];let i=e.p0?.state;return[`PASS`,`ASIDE`,`REVERSE`,`CHECK`].includes(i)?[i===`PASS`?`pass`:`yield`,J[i]]:t?[`yield`,K(t.to)+` 대기`]:e.id===n?[`pass`,`진행 가능`]:i?[`yield`,J[i]??`검토 중`]:r?[`free`,`별도 경로`]:[``,e.go===`out`?`출차`:`입차`]}function se(e){let t=e.filter((t,n)=>n===e.findIndex(e=>e.from===t.from&&e.to===t.to)),n=[];for(;t.length;){let e=t.find(e=>!t.some(t=>t.to===e.from))??t[0],r=[e.from],i=e;for(;i&&(t.splice(t.indexOf(i),1),r.push(i.to),r.indexOf(i.to)===r.length-1);)i=t.find(e=>e.from===i.to);n.push(r.map(K).join(` → `))}return n.join(`  /  `)}function ce({S:e,stage:t,plan:n,follow:r=async()=>{},isFocused:i=()=>!1,root:a=null}){let o=e=>a?a.querySelector(`#kt`+e):document.getElementById(`kt`+e),s=[0,1,2,3].map(n=>{let i=document.createElement(`div`);i.className=`ktMark`,i.hidden=!0,t.appendChild(i);let a={marker:i,row:o(`Unit`+n),name:o(`Car`+n),state:o(`State`+n),speed:o(`Motion`+n)};return a.row.onclick=async()=>{!a.row.disabled&&e.guests.list.includes(a.vehicle)&&(await r(a.vehicle.id),_())},a}),c,l;function u(){c=l=null,o(`Chain`).hidden=!0,o(`ChainLog`).open=!1;for(let e of s)e.vehicle=null,e.marker.hidden=!0,e.title=``,e.id=null,e.row.disabled=!0,e.row.setAttribute(`aria-pressed`,`false`)}function d(e){u(),c=e,l=e.release,o(`Chain`).hidden=!1,o(`Delays`).hidden=!e.delay;for(let t of R)o(`Delay`+t).setAttribute(`aria-pressed`,String(e.delay===t));W(o(`Switch`),e.swap);let t=e.reference;o(`Reference`).hidden=!t,t&&W(o(`Reference`),`기준 기록 · `+t.trips+`/`+e.count+`대 완료 · `+(t.trips===e.count?G(t.last):[t.fail?`실패 `+t.fail+`건`:``,t.left?`300초 후 잔여 `+t.left+`대`:``].filter(Boolean).join(` · `))),W(o(`ChainHint`),e.hint),_()}let f=()=>!e.guests.list.length&&!c.script.actions.some(t=>t.t>e.sim.clock.t&&t.tool===`place_car`),p={held:`뒤차 출발까지`,watch:`다음 판단까지`,chosen:`통과 시작까지`,passing:`양보 해제까지`,entry:`진입 감지까지`,helper:`후방 개방까지`,released:`주행 끝까지`};function m(){let t=e.guests;if(e.REC.fail.length||f())return`done`;if(l&&t.list.some(e=>e.id===l.args.id&&e.devHold))return`held`;let n=t.list.find(e=>e.p0?.out)?.p0;return!n&&t.m2Events?.some(e=>e.stage===`release`)&&!t.m3?.edges?.length?`released`:n?.peer?.p0?.state===`PASS`?`passing`:c.id===`third`&&!t.m3Events?.some(e=>e.stage===`interrupt`)?`entry`:t.m3?.stage===`move`||t.list.some(e=>e.m3Hold&&e.p0)?`helper`:n?.state===`REVERSE`?`chosen`:`watch`}let h=()=>[m(),e.guests.m3Events?.at(-1)?.time,e.guests.m2Events?.findLast(e=>e.stage===`choice`||e.stage===`release`)?.time].join(`/`);function g(){let t=e.guests,n=(t.m2Events??[]).filter(e=>[`choice`,`release`,`risk`].includes(e.stage)),r=[...t.m3Events??[],...n].filter(e=>Number.isFinite(e.time)&&e.what).map(e=>{let t=e.stage===`choice`&&e.m2?.yieldId!=null?K(e.m2.yieldId)+` 양보 · `:e.stage===`wait`&&e.moverId!=null||e.stage===`move`&&e.moverId!=null?K(e.moverId)+` · `:``,n=e.stage===`move`&&Number.isFinite(e.distance)?` · 목표 `+e.distance.toFixed(1)+`m`:e.stage===`cycle`&&e.cycle?.length?` · `+e.cycle.map(K).join(` → `):``;return{time:e.time,what:t+e.what+n}}),i={car_release:` 출발 대기 해제`,move_by:` 후진 명령`,give_back:` 자동 운전 복귀`};for(let t of c.script.actions)t.t<e.sim.clock.t&&t.args.id>=3&&i[t.tool]&&r.push({time:t.t,what:K(t.args.id)+i[t.tool]+` · 대본`});let a=r.sort((e,t)=>e.time-t.time).filter((e,t,n)=>!t||n[t-1].what!==e.what||Math.abs(e.time-n[t-1].time)>.02);W(o(`History`),a.map(e=>G(e.time)+`  `+e.what).join(`
`)),o(`ChainLog`).hidden=!a.length;let s=a.slice(-3);for(let e=0;e<3;e++){let t=s[e],n=o(`Event`+e);n.hidden=!t,t&&(n.dataset.last=e===s.length-1?`yes`:`no`,W(o(`Time`+e),G(t.time)),W(o(`Action`+e),t.what))}}function _(){if(!c)return;let t=e.guests,n=e.sim.clock.t,r=t.m3,a=m(),u=a===`passing`&&r?.stage===`clear`?[]:r?.edges??[],d=t.list.find(e=>e.p0?.out),h=d?.p0,_=r?.stage===`clear`?null:r?.moverId,v=u.length>0,{fail:y,trips:b,car:x,wall:S,near:C}=e.REC,w=f(),T=t.m3Events?.at(-1),E=J[h?.state]??`목적지로 이동`;y.length?E=`주행 실패`:w?E=b.length===c.count?`주행 종료`:`미완료 확인`:r?.stage===`move`?E=Number.isFinite(r.distance)?`뒤차 먼저 후진`:`교행 통로 확보 중`:r?.cycle?.length?E=`순환 대기 감지`:a===`passing`?E=`우선 차량 통과 중`:d?.m3Hold?E=`후진 중단`:v&&r?.stage!==`clear`&&(E=`통로 대기 중`),W(o(`ChainStatus`),E);let D=w&&b.length===c.count?b.at(-1)?.at:n;W(o(`ChainClock`),G(D??n)+` · `+b.length+`/`+c.count+`대 완료`),W(o(`Edges`),se(u)),o(`Links`).hidden=!v;let O=h?.m2?.action===`wait`?null:h?.m2?.reason,k=r?.what??O??T?.what??`차량의 위치와 진로를 확인하고 있어요.`;r?.stage===`clear`&&a===`chosen`&&(k=`후방 확인 완료 · `+K(d.id)+`이 후진으로 공간을 확보해요.`),y.length?k=y.at(-1).msg:w?k=`대본이 끝났어요. 아래 기록에서 판단 시점을 확인하세요.`:a===`passing`&&h?.peer&&(k=K(h.peer.id)+`이 통과할 때까지 `+K(d.id)+`은 대기해요.`),W(o(`WhyChain`),k);for(let e of t.list){if(s.some(t=>t.id===e.id))continue;let t=s.find(e=>e.id==null);t&&(t.id=e.id)}for(let[e,r]of s.entries()){let o=r.id,s=t.list.find(e=>e.id===o&&(!e.trip?.done||e.refuge));if(r.vehicle=s,r.row.hidden=e>=c.count,r.row.disabled=!s||r.row.hidden,r.row.setAttribute(`aria-pressed`,String(!r.row.disabled&&i(s.id))),r.row.hidden)continue;let d=u.find(e=>e.from===o);s&&(r.title=K(o)+` `+q(s.c));let[f,p]=oe(s,d,_,c.id===`third`&&e===3);!s&&!r.title&&(p=`진입 전`),W(r.name,r.title||`–`),W(r.state,p),W(r.speed,s?o===l?.args.id&&a===`held`&&l.t>n?(l.t-n).toFixed(1)+`초 후 해제`:ae(s):`–`),W(r.marker,K(o)+` · `+p),r.row.dataset.role=r.marker.dataset.role=f}return o(`ChainStep`).hidden=a===`done`,W(o(`ChainStep`),a===`held`&&c.id===`line`?`4번 출발까지`:p[a]??``),g(),`접촉 `+(x.length+S.length)+`건 · 근접 `+C.length+`건 · 실패 `+y.length+`건`}function v(){if(!c||!n)return;let r=t.clientWidth,i=t.clientHeight,a=i/(2*e.orbit.zoom),o=[],l=e.watch&&e.st.cam===`plan`?e.focus()[1]:null,u=s.map(({vehicle:e})=>{if(l==null||!e||Math.abs(l-e.car.pos.y)>2.6)return null;let t=e.car.pos.clone().project(n);if(Math.abs(t.x)>1||Math.abs(t.y)>1)return null;let o=Math.abs(Math.cos(e.car.psi)),s=Math.abs(Math.sin(e.car.psi)),c=e.c.L+Math.abs(e.c.fo-e.c.ro);return{x:(t.x+1)*r/2,y:(1-t.y)*i/2,rx:a*(o*c+s*e.c.W)/2,ry:a*(s*c+o*e.c.W)/2}});for(let[e,{marker:t,vehicle:n}]of s.entries()){let a=u[e];if(!a||n.tag?.visible){t.hidden=!0;continue}let{x:s,rx:c}=a,l=Math.max(14,Math.min(i-14,a.y)),d=c+6,f=s>r*.54,p=[f,!f].map(e=>({l:e,u:s+(e?-d-112:d)})).find(({u:e})=>e>=0&&e+112<r&&!u.some(t=>t&&t!==a&&Math.abs(t.y-l)<t.ry+13&&e<t.x+t.rx&&e+112>t.x-t.rx)&&!o.some(t=>Math.abs(t.y-l)<25&&Math.abs(t.u-e)<118));p?(o.push({u:p.u,y:l}),t.style.transform=`translate(${Math.round(s+(p.l?-d:d))}px,${Math.round(l)}px) translate(${p.l?`-100%`:`0`},-50%)`,t.hidden=!1):t.hidden=!0}}return{reset:u,begin:d,update:_,project:v,seekPhase:m,stamp:h}}var Y=Math.min,X=Math.max,le=e=>e?.length===4&&e.every(e=>Number.isFinite(e?.[0])&&Number.isFinite(e?.[1]));function ue(e,t){let n=-1/0;for(let r=0;r<e.length;r++){let i=e[r],a=e[(r+1)%e.length],o=a[1]-i[1],s=i[0]-a[0],c=Math.sqrt(o*o+s*s);if(c<1e-10)continue;let l=1/0,u=-1/0,d=1/0,f=-1/0;for(let t of e){let e=t[0]*o+t[1]*s;l=Y(l,e),u=X(u,e)}for(let e of t){let t=e[0]*o+e[1]*s;d=Y(d,t),f=X(f,t)}n=X(n,(l-f)/c,(d-u)/c)}return n}function de(e,t){let n=1/0;for(let r=0;r<t.length;r++){let i=t[r],a=t[(r+1)%t.length],o=a[0]-i[0],s=a[1]-i[1],c=o*o+s*s;if(c)for(let t of e){let e=t[0]-i[0],r=t[1]-i[1],a=Y(1,X(0,(o*e+s*r)/c));n=Y(n,(e-a*o)**2+(r-a*s)**2)}}return n}function fe(e,t){let n=X(ue(e,t),ue(t,e));return n<=0?n:Math.sqrt(Y(de(e,t),de(t,e)))}function pe(e,t){return le(e)&&le(t)?fe(e,t):-1/0}var me={hold:`제자리 대기`,reverse:`우측 후진 정렬`,bay:`칸 안에서 대기`,right:`우측 밀착`,refuge:`빈칸 피양`,wait:`정차 후 재검토`},he={BAY:`칸 안에서 대기`,STOP:`정차 후 경로 확인`,REVERSE:`우측 후진 정렬`,REFUGE:`빈칸 피양`,BLOCKED:`경로 재검토`,CHECK:`통과 공간 확인`,ASIDE:`상대 차량 통과 중`},ge=e=>e.hint||e.name||e.id,Z=e=>e===`me`?`내 차`:e+`번`,_e=e=>e?.m2?.action&&e.m2.action!==`wait`,Q=(e,t)=>{e.textContent!==t&&(e.textContent=t)},ve=e=>Number.isFinite(e)?e.toFixed(2)+`초`:`–`,ye=e=>e.filter(Boolean).join(` · `),be=(e,t)=>ye([e==null?`해제 전`:`첫 해제 `+ve(e),`재정차 `+t+`회`]);function xe(e){return e.map(e=>{let t=Number.isFinite(e.metres)&&e.metres>.01?`후진 `+e.metres.toFixed(1)+`m`:``,n=Number.isFinite(e.clearance)&&e.clearance>=0?`여유 `+e.clearance.toFixed(2)+`m`:``;return ye([Z(e.id),me[e.action]??`검토`,e.ok?`가능`:`제외`,t,n,e.ok?``:e.reason])}).join(`
`)}function Se(e){if(!e)return`주행 종료`;let t=e.car.longitudinal*3.6;return Math.abs(t)<.2?`정차`:(t<0?`후진 `:``)+Math.abs(t).toFixed(1)+` km/h`}function Ce({stage:e,S:t,plan:n,rectOf:r,follow:i=async()=>{},isFocused:a=()=>!1,root:o=null}){let s=e=>o?o.querySelector(`#kt`+e):document.getElementById(`kt`+e),c=[0,1].map(n=>{let r=document.createElement(`div`);r.className=`ktMark`,r.hidden=!0,e.appendChild(r);let a={marker:r,slot:s(`Card`+n),name:s(`Type`+n),dir:s(`Dir`+n),role:s(`Role`+n),speed:s(`PairSpeed`+n)};return a.slot.onclick=async()=>{!a.slot.disabled&&t.guests.list.includes(a.vehicle)&&(await i(a.vehicle.id),y())},a}),l=null,u=[],d=null,f=()=>t.guests.m2Events??t.REC.meets.filter(e=>e.m2),p=()=>t.guests.list.find(e=>e.p0?.out);function m(){let e=p()?.p0;return t.guests.list.length?!e&&f().some(e=>e.stage===`release`)?`released`:e?.peer?.p0?.state===`PASS`?`passing`:e?.m2?.action&&e.m2.action!==`wait`?`chosen`:`starting`:`done`}let h={starting:`양보 결정까지`,chosen:`통과 시작까지`,passing:`해제까지`,released:`주행 끝까지`};function g(){for(let e of c)e.marker.hidden=!0,e.vehicle=null,e.slot.disabled=!0,e.slot.setAttribute(`aria-pressed`,`false`);s(`Pair`).hidden=!0,s(`Compare`).open=!1,l=d=null}function _(e,t){l=e,u=[],s(`Pair`).hidden=!1,s(`Swap`).hidden=!l.compare,Q(s(`Swap`),e.swap),s(`Before`).hidden=!e.before,e.before&&Q(s(`Ref`),be(e.before.release,e.before.repeated)),s(`Ago`).hidden=!t,t&&Q(s(`Ago`),`직전 `+t),y()}function v(){if(!l)return null;let e=f().findLast(e=>e.stage===`choice`&&_e(e))?.m2??p()?.p0?.m2,t=u.find(t=>t.id===e?.yieldId);return t&&e?.action!==`wait`?ye([l.name,t.dir+` `+t.name+` 양보`]):null}function y(){if(!l)return;let e=f(),n=p()?.p0,i=e.at(-1),o=e.find(e=>e.stage===`release`),g=e.findLast(e=>e.stage===`choice`&&_e(e))?.m2,_=n?.m2,v=_??g,y=n&&_&&_.action!==`wait`,b=e.filter(e=>e.stage===`risk`).length,x=o?e.slice(e.indexOf(o)+1).filter(e=>e.stage===`start`||e.stage===`risk`||e.stage===`choice`&&e.m2?.action===`bay`).length:0,S=n?.state===`BLOCKED`?n.why:_?.reason,C=v?.candidates??[],w=C.find(e=>e.id===v.yieldId&&e.action===v.action&&e.ok),T=C.find(e=>!e.ok&&e.action===`reverse`&&/후방 차단|경사 점유/.test(e.reason));for(let{id:e,c:n,go:r}of t.guests.list){if(u.length===c.length)break;u.some(t=>t.id===e)||u.push({id:e,name:ge(n),dir:r===`out`?`출차`:`입차`})}let E=u.map(e=>t.guests.list.find(t=>t.id===e.id&&(!t.trip?.done||t.refuge)));d=m();let D=`–`;if(E.length===2&&E.every(Boolean)&&Math.abs(E[0].car.pos.y-E[1].car.pos.y)<1.2){let e=pe(...E.map(({c:e,car:t})=>r(e,t.pos.x,-t.pos.z,t.psi)));Number.isFinite(e)&&(D=Math.max(0,e).toFixed(2)+`m`)}Q(s(`Distance`),`차체 간격 `+D);let O=n?.state===`ASIDE`&&u.find(e=>e.id===_?.passId),k=O?Z(O.id)+` `+O.dir+` 우선 통과`:he[n?.state]??`교행 중`;Q(s(`Status`),d===`done`?`주행 종료`:n?k:o?`양보 해제`:`접근 중`);let A=i?.stage===`release`?i.what?.replace(/^교행 공간 통과. */,``):g?.reason;Q(s(`Why`),n?S||`양쪽의 이동 경로를 확인하고 있어요.`:o?A||`두 차가 각자의 경로로 돌아갔어요.`:`두 차의 위치와 앞으로 지나갈 공간을 비교해요.`);for(let[e,t]of c.entries()){let r=E[e],i=u[e];if(t.vehicle=r,t.slot.disabled=!r,t.slot.setAttribute(`aria-pressed`,String(!!r&&a(r.id))),!i){Q(t.name,`진입 전`),Q(t.dir,``),Q(t.role,`대기`),Q(t.speed,`–`),t.slot.dataset.role=``,t.marker.hidden=!0;continue}let s=r&&y?i.id===_.yieldId?`yield`:i.id===_.passId?`pass`:``:``,c=s===`yield`?`양보`:s===`pass`?r?.p0?.state===`WAIT`?`통과 대기`:`우선 통과`:r?n?`검토 중`:o?`해제`:`주행`:`종료`;Q(t.name,Z(i.id)+` `+i.name),Q(t.dir,i.dir),Q(t.role,c),Q(t.speed,Se(r)),t.slot.dataset.role=t.marker.dataset.role=s,Q(t.marker,Z(i.id)+` `+(s?c:i.dir))}let j=``;if(y&&w){let e=Number.isFinite(w.clearance)?`예상 통과 여유 `+w.clearance.toFixed(2)+`m`:``;j=ye([T?Z(T.id)+` `+T.reason:``,w.metres>0?`후진 `+w.metres.toFixed(1)+`m`:``,e])}s(`Evidence`).hidden=!j,Q(s(`Evidence`),j),s(`Compare`).hidden=!C.length,Q(s(`Options`),xe(C));let M=o?.time??o?.at;return l.before&&Q(s(`After`),be(M,x)),s(`Step`).hidden=d===`done`,Q(s(`Step`),h[d]??``),ye([ve(t.sim.clock.t),y?`선택 `+(me[_.action]??_.action):A&&o?`해제 `+ve(M):`B1 교행`,b?`위험 재감지 `+b+`회`:``,t.REC.fail.length?`실패 `+t.REC.fail.length+`건`:d===`done`?`장면 전체 `+t.REC.trips.length+`건 완료`:``])}function b(){if(!n||!l)return;let r=e.clientWidth,i=e.clientHeight,a=i/(2*t.orbit.zoom),o=c.map(e=>e.vehicle?.car.pos.clone().project(n));for(let[e,n]of c.entries()){let s=o[e],c=o[1-e],l=n.marker;if(!t.watch||t.st.cam!==`plan`||!s||Math.abs(s.x)>1||Math.abs(s.y)>1||n.vehicle.tag?.visible){l.hidden=!0;continue}let u=(s.x+1)*r/2,d=Math.max(14,Math.min(i-14,(1-s.y)*i/2)),{c:f,car:p}=n.vehicle,m=a*(Math.abs(Math.cos(p.psi))*(f.L+Math.abs(f.fo-f.ro))+Math.abs(Math.sin(p.psi))*f.W)/2+7,h=c?s.x<c.x:u>r/2;u-m<90&&(h=!1),u+m>r-90&&(h=!0),l.hidden=!1,l.style.transform=`translate(${Math.round(u+(h?-m:m))}px,${Math.round(d)}px) translate(${h?`-100%`:`0`},-50%)`}}return{begin:_,reset:g,update:y,summary:v,project:b,seekPhase:m}}function $(e,t){e.textContent!==t&&(e.textContent=t)}function we(e,t){e.getAttribute(`aria-pressed`)!==String(t)&&e.setAttribute(`aria-pressed`,String(t))}var Te=e=>e.filter(Boolean).join(` · `),Ee=({go:e,bay:t})=>e===`out`?t+` → 출차`:`입차 → `+(t??`자동 배정`);function De({host:e,configs:t,seed:n,start:r,play:i,selectCar:o,fold:s}){let c=document.createElement(`div`);c.id=`ktTrial`,c.innerHTML=ie,e.appendChild(c);let u=new Map([...c.querySelectorAll(`[id]`)].map(e=>[e.id.slice(2),e])),d=e=>u.get(e),f=d(`Scene`),p=d(`Play`),m=d(`Focus`),h=d(`Recent`),g=d(`OutFloor`),_=d(`InFloor`),v=d(`Full`),y=d(`Fill`),b=l(n),x={id:`replay`,name:`B1 교행 기록`,replay:!0},S=[...t,x];for(let e of S)f.add(new Option(e.name,e.id));for(let e of E)g.add(new Option(e,e)),_.add(new Option(e,e));_.add(new Option(`손님 자동`,`guest`)),_.add(new Option(`입주차 자동`,`tenant`));let C=t.find(e=>e.m4);C&&(g.value=C.outFloor,_.value=C.inFloor);let D,O,j,ne,N,re=!1,P=[],F=[],I=[],L=[],z=null,B=!1,V=e=>P.find(t=>t.no===e);function H(e){let t=V(e);t&&o(t.id)}let U={sim:{clock:{t:0}}},W={root:c,S:U,stage:document.createDocumentFragment(),rectOf:e=>e.rect,follow:H,isFocused:e=>e===j},G=Ce(W),K=ce(W),q=[0,1,2,3].map(e=>{let t=d(`Pick`+e),n=d(`PickFocus`+e);t.add(new Option(`랜덤`,``));for(let e of A)t.add(new Option(e.hint,e.id));return n.onclick=()=>H(e+1),t.onchange=()=>{q[e].saved=null,t.value||(F=ee(F.map((t,n)=>e===n?``:t),F,!0,b,I,z??0)),Y({focus:e+1})},{pick:t,button:n,wrap:d(`Slot`+e)}}),J=[0,1].map(e=>{let t=d(`Track`+e);return t.onclick=()=>H(e+1),{button:t,model:d(`Model`+e),speed:d(`Speed`+e),route:d(`Route`+e)}});function ae(e,t){let n=e.actions.filter(e=>e.tool===`place_car`).map(e=>e.args);return I=n.map(e=>e.skill),L=n.map((e,t)=>{let n=q[t],r=n.pick,i=t=>a(t,e.skill)===e.skill;for(let e of r.options)e.hidden=e.disabled=!i(e.value);return i(r.value)?n.saved&&i(n.saved)&&(r.value=n.saved,n.saved=null):(n.saved=r.value,r.value=``),r.value}),F=ee(L,F,t,b,I,z??0),q.forEach(({wrap:e,button:t,pick:r},i)=>{e.hidden=!n[i],e.hidden||($(t,i+1+`번 · `+Ee(n[i])),t.disabled=!0,we(t,!1),r.options[0].text=L[i]?`랜덤`:`랜덤 · `+M(F[i]),r.title=A.find(e=>e.id===F[i]).hint,t.title=i+1+`번 `+r.title+` 따라가기`)}),d(`Shuffle`).disabled=L.every(Boolean),te({...D,script:e},F)}function oe(e,t,n){re=e&&!n,re&&t||(N=null),!t&&O&&se(),w(p,re?`pause`:`play`),p.disabled=!t||!!n}function se(){O=null,j=null,P=[],G.reset(),K.reset(),y.disabled=!0,d(`Fleet`).hidden=d(`Zones`).hidden=m.hidden=d(`Limit`).hidden=!0,h.dataset.color=``,$(h,`장면 준비 중`)}function Y({focus:e,reroll:t=!1,compare:i=null}={}){if(D=S[f.selectedIndex],ne=i,se(),oe(!1,!1,!1),d(`Lineup`).hidden=d(`Occupancy`).hidden=D.replay===!0,d(`Reverse`).hidden=!(D.fleet||D.id===`ramp`),d(`Floors`).hidden=!D.m4,d(`Cars`).hidden=!0,$(d(`Title`),D.m4?`전 층 관제`:D.fleet?`입출차 테스트`:D.chain?`B1 연쇄 대기`:D.pair||D.replay?`B1 교행`:`교통관제`),$(d(`Mode`),D.replay?`기록 재생`:D.m4||D.fleet||D.chain?`v`+T:D.pair?`협력 관제`:`단독 점유`),D.replay)return r({mode:`replay`},!0);let a=D.m4&&!E.includes(_.value)?_.value:null;d(`Allocation`).hidden=!a;let o=D.m4?k(a?`B1`:_.value,g.value):D.script;if(a){let e=o.actions.find(e=>e.tool===`place_car`&&e.args.go===`in`);e.args.who=a,delete e.args.bay,we(v,B),$(d(`Assignment`),`주차면 배정 중`)}return r({mode:`traffic`,seed:n,script:ae(o,t),sceneId:D.id,preferred:B?a:null,count:z,start:D.start,focus:e??D.focus},!1)}function X(){if(!O?.traffic)return;let e=Number(y.value),t=O.traffic.total;$(d(`Count`),e+` / `+t+`대`),d(`Count`).dataset.color=e===t?`amber`:``,y.setAttribute(`aria-valuetext`,e+`대, 전체 `+t+`대`)}function le({count:e,min:t,max:n,total:r,denied:i,assignment:a}){y.min=String(t),y.max=String(n),y.value=String(e),y.disabled=t===n,X();let o=r-n,s=i?Te([d(`Allocation`).hidden?i:``,`2번 입차 불가, 1번 출차 진행`]):o&&e===n?`이 장면은 `+o+`칸을 비워 둬서 최대 `+n+`대입니다.`:z==null||z===e?``:B&&!d(`Allocation`).hidden?`우선층 만차 조건을 먼저 적용합니다.`:`출차 차량과 고정 차량은 유지합니다.`;$(d(`Limit`),s),d(`Limit`).hidden=!s,$(d(`Assignment`),a),i?$(q[1].button,`2번 · 입차 불가`):!d(`Allocation`).hidden&&V(2)&&$(q[1].button,`2번 · `+Ee(V(2)))}function ue(e){let{traffic:t,lift:n,lights:r}=e;for(let[e,i]of Object.entries(t.zones)){let t=d(e+`Phase`),a=d(e+`Info`),o=r[e];$(t,i.state),$(d(e+`Admit`),i.grant),$(d(e+`Inside`),i.occupy),$(d(e+`Wait`),i.wait),$(a,i.info),t.dataset.color=i.alert?`alert`:i.assigned?`green`:``,a.dataset.color=e===`Lift`?i.alert?`amber`:n.door>=.99?`green`:``:o.beacon?`amber`:o.up||o.down?`green`:`red`}let i=t.guests?.list.find(e=>e.p0?.out&&e.p0.peer);$(h,i?Te([`B1 교행`,i.id+`번 양보`,i.p0.peer.id+`번 통과`]):t.recent)}function de(e){let{traffic:t,done:n,failed:r,contacts:i,wall:a,near:o}=e;for(let[e,n]of J.entries()){let r=e+1,i=V(r),a=t?.guests?.list.find(e=>e.id===r);if(n.button.hidden=!!t?.denied&&r===2,n.button.disabled=!i,we(n.button,!!i&&r===j),!i){let e=t?.trips?.some(e=>e.id===r);$(n.speed,e?`완료`:`중단`),$(n.route,n.path??``);continue}let o=a?a.car.longitudinal*3.6:i.speed,s=a?.ramp.transferBlocked,c=t&&Object.entries(t.zones).find(([,e])=>e.physicalIds?.includes(r))?.[0],l=c===`Lift`?`리프트`:c||i.floor;$(n.model,r+`번 `+i.name),$(n.speed,a?.releaseIn>0?`정지 해제까지 `+Math.ceil(a.releaseIn-1e-7)+`초`:/카리프트 (내려|올라)/.test(a?.trip.phase)?`리프트`:Math.abs(o)<.2?`정지`:(o<0?`후진 `:``)+Math.abs(o).toFixed(1)+` km/h`),n.path=Ee(i),$(n.route,Te([n.path,l,s==null?a?.manual?`수동 운전`:a?.trip.phase||i.status:s+`번 B2 통로 비우기 대기`]))}let s=d(`Results`);s.hidden=!!D.replay,D.replay?$(h,e.finished?`교행 기록 재생 완료`:`B1 교행 기록 · `+Math.floor(e.t)+` / `+e.duration+`초`):(s.dataset.color=r||i||a?`alert`:o?`amber`:``,$(s,Te([`완료 `+n+`/`+(t.requested-Number(!!t.denied)),`실패 `+r,`차량 접촉 `+i,`벽 등 접촉 `+a,`근접 `+o])),ue(e))}function fe(){if(m.hidden=P.length<2||(D.fleet||D.replay)&&!d(`Details`).hidden,!m.hidden){let e=P.findIndex(e=>e.no===j);$(m,P[(e+1)%P.length].no+`번 보기`)}}function pe(e){d(`Details`).hidden=e,w(d(`Fold`),e?`expand`:`collapse`),fe()}function me(){let e=D.chain?K:G,t=e.seekPhase();t!==`done`&&O&&!O.finished&&(N={phase:t,stamp:e.stamp?.(),until:O.t+(D.chain?200:190)},re||i())}function he(e,t){let{guests:n,trips:r,fail:a}=e.traffic;U.guests=n,U.sim.clock.t=e.t,U.REC={trips:r,fail:a,car:{length:e.contacts},wall:{length:e.wall},near:{length:e.near}};let o=D.chain?K:G;t&&o.begin(D,ne),h.dataset.color=e.failed||e.contacts||e.wall?`alert`:e.near?`amber`:``,$(h,o.update()),N&&re&&(o.seekPhase()!==N.phase||D.chain&&[`watch`,`chosen`].includes(N.phase)&&K.stamp()!==N.stamp||e.failed||e.t>=N.until)&&(N=null,i())}function ge(e,t,n){if(!D||!e||(D.replay?!Number.isFinite(e.duration):!e.traffic))return;oe(n,!0,e.finished);let r=e.cars.find(e=>e.id===t&&!e.parked)?.no;if(O===e&&j===r)return;let i=!O;O=e,P=e.cars.filter(e=>!e.parked),j=r,fe(),i&&(D.replay||le(e.traffic),d(`Fleet`).hidden=!!(D.pair||D.chain),d(`Zones`).hidden=!!(D.pair||D.chain||D.replay)),D.replay||q.forEach(({button:e,wrap:t},n)=>{t.hidden||(e.disabled=!V(n+1),we(e,j===n+1))}),D.pair||D.chain?he(e,i):de(e)}function Z(e,t){return f.value=e,Y({compare:t})}d(`Swap`).onclick=()=>Z(D.compare,G.summary()),d(`Switch`).onclick=()=>Z(D.compare);for(let e of R)d(`Delay`+e).onclick=()=>Z(`rear-`+e);return d(`Step`).onclick=d(`ChainStep`).onclick=me,d(`Fold`).onclick=()=>s(),d(`Reset`).onclick=()=>Y({focus:j}),d(`Shuffle`).onclick=()=>Y({reroll:!0,focus:j}),p.onclick=()=>{N=null,i()},f.onchange=()=>Y({reroll:!0}),m.onclick=()=>{if(P.length<2)return;let e=P.findIndex(e=>e.no===j);o(P[(e+1)%P.length].id)},d(`Reverse`).onclick=()=>{q[0].pick.value=L[1],q[1].pick.value=L[0],F.reverse(),Y({focus:j===1?2:1})},g.onchange=()=>Y({focus:1}),_.onchange=()=>{B=!1,Y({focus:2})},v.onclick=()=>{B=!B,Y({focus:2})},y.oninput=X,y.onchange=()=>{z=Number(y.value),Y({focus:j})},d(`FillReset`).onclick=()=>{z=null,B=!1,Y({focus:j})},w(d(`Reset`),`restart`),pe(!1),oe(!1,!1,!1),{activate(e=!1){return e&&(f.value=x.id),Y({focus:j})},update:ge,controls:oe,compact:pe,settings:()=>({scene:f.value,out:g.value,entry:_.value,requested:z,fillPreferred:B,picks:q.map(e=>e.saved||e.pick.value),drawn:F}),restore(e){if(!e||!S.some(t=>t.id===e.scene))return;f.value=e.scene,E.includes(e.out)&&(g.value=e.out),[...E,`guest`,`tenant`].includes(e.entry)&&(_.value=e.entry),Number.isInteger(e.requested)&&e.requested>=0&&e.requested<=33&&(z=e.requested),B=e.fillPreferred===!0;let t=e=>A.some(t=>t.id===e);q.forEach(({pick:n},r)=>{t(e.picks?.[r])&&(n.value=e.picks[r]),t(e.drawn?.[r])&&(F[r]=e.drawn[r])})}}}function Oe(e){if(!Number.isFinite(e))return`–`;let t=Math.max(0,Math.round(e));return t<60?t+`초`:Math.floor(t/60)+`분`+(t%60?` `+t%60+`초`:``)}function ke(e){let t=e.nextAt==null?`접수 종료`:`다음 요청 `+Oe(Math.ceil(e.nextAt-e.elapsed))+` 후`,n=e.waiting+e.active,r=e.contacts,i=Object.entries(e.rampContacts??{}).map(([e,t])=>e+` `+t+`건`).join(`, `);return{Time:Oe(Math.floor(e.elapsed))+` · `+(e.finished?`운행 종료`:t),Wait:Oe(e.avgWait),P95:Oe(e.p95Wait),Max:Oe(e.maxWait),Rate:Number.isFinite(e.perHour)?e.perHour.toFixed(1)+`대`:`–`,Hour:e.elapsed+1e-6>=3600&&Number.isFinite(e.lastHour)?e.lastHour+`대`:`–`,Peak:e.peak+`대`,Best:`최다 1시간 `+(e.bestHour==null?`–`:e.bestHour+`대`),Done:`요청 ${e.requested} · 완료 ${e.done} (입차 ${e.inDone} / 출차 ${e.outDone})`,Issues:`잔여 ${n} (대기 ${e.waiting} / 주행 ${e.active}) · 거절 ${e.denied} · 실패 ${e.failed}`+(e.failedOutside?` (도로 진출 후 `+e.failedOutside+`)`:``),Queue:`최대 대기열 ${e.peakQueue}대 · 순서 조정 ${e.bypasses}회`+(e.exitHeavy?` · 출차 합류 보호`:``),Signal:`정적 물체 접촉 신호 `+(r?.signals??0)+`건`+(r?.signals?` (충격량 감지 `+r.withImpulse+`건)`:``),Surfaces:r?.signals?`바닥 경계 ${r.groundEdge} / 기타 하부 ${r.underbody} / 주차 차량 ${r.parked} / 구조물 ${r.structure} / 복합 또는 미확인 ${r.other}`+(i?` (접속부 인근 바닥 경계 `+i+`)`:``):`접촉이 감지되면 위치별로 표시합니다.`,Block:e.waiting?`현재 최장 대기 ${Oe(e.oldestWait)}`+(e.blocked?` · `+e.blocked:``):``}}var Ae=3600,je=Object.freeze([5,11,10,10,4,11,9,9,8,5,4,3,2,1]);Object.freeze([1,3,6,7,6,6,6,5,4,3,2,2,1,1]),je.length*Ae;function Me(e={}){if(!e||typeof e!=`object`||Array.isArray(e))throw RangeError(`하루 운영 조건 오류`);let{type:t=`weekday`,demand:n=`normal`}=e;if(![`weekday`,`holiday`].includes(t))throw RangeError(`평일 또는 휴일을 선택하세요.`);if(![`low`,`normal`,`high`].includes(n))throw RangeError(`방문 수요를 확인하세요.`);return{type:t,demand:n}}var Ne=e=>String(e).padStart(2,`0`),Pe=e=>(e*100).toFixed(1)+`%`;function Fe(e){if(!Number.isFinite(e))return`–`;let t=Math.max(0,Math.round(e));return t<60?t+`초`:t<3600?Math.floor(t/60)+`분 `+t%60+`초`:Math.floor(t/3600)+`시간 `+Math.floor(t/60)%60+`분`}function Ie(e){return e.finished?`운행 종료`:e.elapsed>=e.endAt?`접수 종료 · 잔여 운행 중`:e.nextAt==null?`예정된 요청 없음`:`다음 `+(e.day.next===`in`?`입차`:`출차`)+` 요청 `+Fe(Math.ceil(e.nextAt-e.elapsed))+` 후`}function Le(e){let t=e.flow,n=t.day,r=n.report,i=t.contacts,a=r.busiestHour;return[[`입차 요청`,n.requestedIn+`대`],[`입차 · 출차 완료`,t.inDone+`대 · `+t.outDone+`대`],[`평균 · 최대 주차수`,r.avgParked.toFixed(1)+`대 · `+r.maxParked+`대`],[`만차 시간`,Fe(r.fullSeconds)],[`평균 출발 대기`,Fe(t.avgWait)],[`95% 출발 대기`,Fe(t.p95Wait)],[`최장 출발 대기`,Fe(t.maxWait)],[`시간당 완료`,t.perHour==null?`–`:t.perHour.toFixed(1)+`대`],[`최다 1시간 완료`,t.bestHour==null?`–`:t.bestHour+`대`],[`최대 대기열`,t.peakQueue+`대`],[`최고 동시주행`,r.peakMoving+`대`],[`요청 최다 시간`,a==null?`–`:Ne(a)+`–`+Ne(a+1)+`시 · `+r.busiestRequests+`건`],[`R1 · R2 가동률`,Pe(r.util.R1)+` · `+Pe(r.util.R2)],[`카리프트 가동률`,Pe(r.util.lift)],[`입차 거절 · 운행 실패`,(t.deniedIn||0)+`건 · `+t.failed+`건`],[`순환 대기 · 해제`,r.cycles+`건 · `+r.cleared+`건`],[`차량 접촉 · 근접`,e.contacts+i.parked+`건 · `+e.near+`건`],[`구조물 · 기타 접촉`,i.structure+`건 · `+i.other+`건`],[`바닥 경계 · 기타 하부`,i.groundEdge+`건 · `+i.underbody+`건`],[`재현 시드`,String(t.seed)],[`LIVE 버전`,`v`+T]]}function Re(e,t){e.textContent!==t&&(e.textContent=t)}function ze(e,t){let n=document.createElement(`section`);n.className=`kl-day`,n.innerHTML=`
    <div class="kl-day-options">
      <label>운영일<select name="type"><option value="weekday">평일</option><option value="holiday">휴일</option></select></label>
      <label>방문 수요<select name="demand"><option value="low">한산</option><option value="normal" selected>보통</option><option value="high">혼잡</option></select></label>
    </div>
    <div class="kl-day-stats">
      <div class="kl-day-parking"><b>현재 주차수</b><strong></strong></div>
      <meter min="0" aria-label="현재 주차수"></meter>
      <div class="metrics">${[`입차 완료`,`출차 완료`,`대기`,`평균 대기`,`입차 거절`,`운행 실패`].map(e=>`<span>${e}<b></b></span>`).join(``)}</div>
      <details><summary>상세 통계</summary><dl></dl><div class="kl-day-failure" hidden></div></details>
      <div class="kl-day-next"></div>
    </div>`;let[r,i]=n.querySelectorAll(`select`),a=()=>Me({type:r.value,demand:i.value});r.onchange=i.onchange=t;let o=n.querySelector(`.kl-day-stats`),s=o.querySelector(`strong`),c=o.querySelector(`meter`),l=o.querySelectorAll(`.metrics b`),u=o.querySelector(`details`),d=u.querySelector(`summary`),f=u.querySelector(`.kl-day-failure`),p=u.querySelector(`dl`),m=o.querySelector(`.kl-day-next`),h=e(`Scene`).closest(`nav`),g=e(`Status`).parentElement.querySelector(`strong`),_=g.textContent,v=document.createElement(`button`);v.type=`button`,w(v,`restart`),v.onclick=t,e(`Fold`).before(v),h.before(n);let y=!1,b;function x(){if(!b||!u.open)return;let e=Le(b),t=b.flow.lastFailure;if(f.hidden=!t,t&&Re(f,[`최근 운행 실패`,t.no+`번 `+t.model,t.bay,t.reason].filter(Boolean).join(` · `)),!p.childElementCount)for(let[t]of e){let e=document.createElement(`dt`);e.textContent=t,p.append(e,document.createElement(`dd`))}e.forEach(([,e],t)=>Re(p.children[2*t+1],e))}function S(){y=u.open=!1,b=null,d.textContent=`상세 통계`}return u.ontoggle=x,{read:a,restore(e){if(!e)return;let t=Me(e);r.value=t.type,i.value=t.demand},show(t){n.hidden=v.hidden=!t,e(`Body`).classList.toggle(`kl-daily`,t),g.textContent=t?`08:00 – 22:00`:_,o.hidden=!0,S()},update(e){y&&!e.flow.finished&&S(),b=e;let t=e.flow,n=t.day;o.hidden=!1,Re(m,Ie(t));let r=n.parked+` / `+n.capacity+`대`;s.textContent!==r&&(Re(s,r),c.max=n.capacity,c.value=n.parked,c.setAttribute(`aria-valuetext`,r));let i=[t.inDone+`대`,t.outDone+`대`,t.waiting+`대`,Fe(t.avgWait),(t.deniedIn||0)+`건`,t.failed+`건`];l.forEach((e,t)=>Re(e,i[t])),t.finished&&!y&&(y=!0,d.textContent=`일일 운영 리포트`,u.open=!0),x()}}}function Be(e={}){if(!e||typeof e!=`object`||Array.isArray(e))throw RangeError(`부하 시험 조건 오류`);let{rate:t=18,step:n=12,inPct:r=50,stages:i=4}=e;if(i!==4&&i!==6)throw RangeError(`시험 시간은 40분 또는 60분입니다.`);if(!Number.isInteger(t)||t<6||t>90||t%6!=0)throw RangeError(`시작 요청 수는 시간당 6대에서 90대까지 6대 단위입니다.`);if(![0,6,12,18,24].includes(n))throw RangeError(`단계별 증가량은 시간당 0대에서 24대까지 6대 단위입니다.`);if(!Number.isInteger(r)||r<0||r>100||r%10!=0)throw RangeError(`입차 비율은 0%에서 100%까지 10% 단위입니다.`);return{rate:t,step:n,inPct:r,stages:i}}var Ve=10,He=[[`R1`,`R1`],[`R2`,`R2`],[`lift`,`리프트`]],Ue=(e,t)=>e.map(e=>`<option value="${e}">${t(e)}</option>`).join(``),We=(e,t,n=0)=>Array.from({length:e},(e,r)=>n+r*t),Ge=(e,t)=>{e.textContent!==String(t)&&(e.textContent=String(t))};function Ke(e,t){let n=[e.key,e.seed??t,e.initialCount];return e.load&&n.push(e.load.rate,e.load.step,e.load.inPct,e.load.stages),n.join(`/`)}function qe(e){let t=e.capacity,n=t.elapsed>=e.endAt,r=Math.min(e.load.stages,Math.floor(t.elapsed/600)+1),i=n&&e.endAt===3600,a=Math.max(0,Math.round(e.elapsed-e.endAt)),o=t.waiting+t.active;return{progress:n?`접수 종료`:`${r} / ${e.load.stages}구간`,peak:t.peakRate==null?`–`:t.peakRate+`대`,rateTitle:i?`1시간 실측`:`접수 중 환산`,rate:i?t.done+`대`:t.elapsed?(t.done*3600/t.elapsed).toFixed(1)+`대`:`–`,onset:t.onset==null?n?`대기열 연속 증가 없음`:`대기열 추이 측정 중`:`시간당 ${t.onset}대부터 대기 연속 증가`,drain:n?`${e.endAt/60}분 내 ${t.done}/${t.requested}대 완료 · 마감 시 잔여 ${o}대`+(o?` · ${e.finished?`추가 소요`:`마감 후`} ${Math.floor(a/60)}분 ${a%60}초`:``):``}}function Je(e,t){e(`Scene`).add(new Option(`한계 부하`,`load`));let n=document.createElement(`div`);n.className=`kl-load-options`,n.innerHTML=`
    <label>시작 수요<select name="rate">${Ue(We(15,6,6),e=>e+`대/h`)}</select></label>
    <label>10분마다<select name="step">${Ue(We(5,6),e=>e?`+`+e+`대/h`:`유지`)}</select></label>
    <label>입차 / 출차 (%)<select name="inPct">${Ue(We(11,10),e=>e+` / `+(100-e))}</select></label>`,e(`Fill`).parentElement.after(n);let r=document.createElement(`label`);r.innerHTML=`<input type="checkbox">1시간 실측`,r.title=`기본 40분에서 60분으로 늘립니다. 같은 수요로 측정하려면 증가량을 유지로 설정하세요.`,e(`Best`).before(r);let i=r.querySelector(`input`);i.onchange=t;let a=[...n.querySelectorAll(`select`)],o=()=>Be({...Object.fromEntries(a.map(e=>[e.name,Number(e.value)])),stages:i.checked?6:4});function s(e){let t;try{t=Be(e)}catch{t=Be()}for(let e of a)e.value=String(t[e.name]);i.checked=t.stages===6}s(),n.onchange=t;let c=document.createElement(`section`);c.className=`kl-load`,c.setAttribute(`aria-label`,`구간별 처리량과 설비 가동률`),c.innerHTML=`
    <table aria-label="10분 구간별 요청과 완료, 구간 말 대기 대수">
      <thead><tr><th>분</th><th>수요/h</th><th>접수</th><th>완료</th><th>대기</th><th>거절</th><th>실패</th></tr></thead>
      <tbody>${We(6,Ve).map(e=>`<tr><th scope="row">${e}–${e+Ve}</th><td></td><td></td><td></td><td></td><td></td><td></td></tr>`).join(``)}</tbody>
    </table>
    <div class="kl-usage" aria-label="접수 중 설비 가동률">${He.map(([,e])=>`<span>${e}<b></b><i></i></span>`).join(``)}</div>
    <div class="kl-drain"></div>
    <div class="kl-hour"></div>
    <div class="kl-fault"></div>
    <details><summary></summary>
      대기는 각 구간이 끝날 때 출발하지 못한 대수입니다. 두 구간 연속 늘면 첫 구간의 수요를 표시합니다.
      거절과 실패는 따로 셉니다. 구간 최고는 10분 완료 대수를 시간당으로 환산한 추정치입니다.
      설비 가동률은 램프의 허가부터 비움까지, 리프트의 배정과 운행 시간을 기준으로 합니다.
      접수 종료 뒤의 운행은 구간 집계에서 빠집니다. 최다 1시간은 잔여 운행까지 포함해 연속 60분 동안 가장 많이 완료한 대수입니다.
    </details>`,e(`Idle`).closest(`.flow-extra`).after(c);let l=[...c.querySelectorAll(`tbody tr`)],u=[...c.querySelectorAll(`.kl-usage span`)],d=c.querySelector(`summary`),f=c.querySelector(`.kl-drain`),p=c.querySelector(`.kl-fault`),m=c.querySelector(`.kl-hour`),h=e(`Rate`).parentElement.firstChild,g=e(`Hour`).parentElement.firstChild,_=[h.nodeValue,g.nodeValue];return{read:o,restore:s,reset(e){return n.hidden=r.hidden=!e,c.hidden=!0,l.forEach((e,t)=>{e.hidden=t>=4&&!i.checked}),h.nodeValue=e?`접수 중 환산`:_[0],g.nodeValue=e?`구간 최고/h`:_[1],e?o():void 0},update(e,t){c.hidden=!1;let n=e.capacity,r=qe(e);t.Best=r.progress,n.elapsed<e.endAt&&e.nextAt==null&&(t.Time=t.Time.split(` · `)[0]+` · 마지막 구간`),t.Hour=r.peak,t.Rate=r.rate,h.nodeValue!==r.rateTitle&&(h.nodeValue=r.rateTitle),Ge(m,e.bestHour==null?``:`최다 1시간 ${e.bestHour}대 · 마감 후 운행 포함`),Ge(d,r.onset),Ge(f,r.drain);let i=e.lastFailure;Ge(p,[e.denied?`거절 · 입차 ${e.deniedIn??0}대 / 출차 ${e.deniedOut??0}대`:``,i?`최근 실패 · ${Math.floor(i.at/60)}분 ${Math.floor(i.at%60)}초 · ${i.no}번 ${i.model} ${i.bay} ${i.go===`in`?`입차`:`출차`} · ${i.reason}`:``].filter(Boolean).join(`
`)),d.dataset.alert!==String(n.onset!=null)&&(d.dataset.alert=String(n.onset!=null)),n.stages.forEach((t,r)=>{let i=l[r],a=n.elapsed<e.endAt&&r===Math.floor(n.elapsed/600);i.classList.contains(`current`)!==a&&i.classList.toggle(`current`,a),Ge(i.cells[1],t.rate),[t.requested,t.done,t.waiting,t.denied,t.failed].forEach((e,n)=>Ge(i.cells[n+2],t.elapsed||a?e:`–`))}),He.forEach(([e],t)=>{let r=Math.round(n.util[e]*100)+`%`;Ge(u[t].firstElementChild,n.elapsed?r:`–`),u[t].style.getPropertyValue(`--usage`)!==r&&u[t].style.setProperty(`--usage`,r)})}}}function Ye(e,t){e.textContent!==t&&(e.textContent=t)}function Xe({host:e,dayHost:t,seed:n,start:r,play:i,selectCar:a,fold:o,fastIdle:s}){let c=document.createElement(`section`);c.id=`ktFlow`,c.innerHTML=U,e.appendChild(c);let l=new Map([...c.querySelectorAll(`[id]`)].map(e=>[e.id.slice(6),e])),u=e=>l.get(e),d=u(`Scene`),f=u(`Policy`),p=u(`Fill`),m=u(`Idle`),h=u(`Play`),g=u(`Reset`),_=u(`Fleet`),v=u(`Compare`),y=new Map,b=new Map,x=`flow`,S,C=!0,T,E;function D(e){u(`Body`).hidden=e,w(u(`Fold`),e?`expand`:`collapse`)}function O(e,t,n){Ye(u(`Status`),t?n?`완료`:e?`진행 중`:`정지`:`준비 중`),w(h,e&&!n?`pause`:`play`),h.disabled=!t||!!n}function k(){Ye(u(`Count`),p.value+` / `+p.max+`대`),p.setAttribute(`aria-valuetext`,p.value+`대, 전체 `+p.max+`대`)}function A(){C=!0,T=null,v.hidden=!0,_.replaceChildren(),b.clear(),O(!1,!1,!1);let e=x===`day`,t=j.reset(!e&&d.value===`load`);return M.show(e),r(e?{mode:`live`,key:`day`,day:M.read(),policy:`smart`,fastIdle:!0}:{mode:`live`,key:d.value,policy:f.value,count:S,fastIdle:m.checked,load:t},!0)}let j=Je(u,A),M=ze(u,A);function ee(e){let t=Ke(e,n),r=e.policy===`fifo`?`기존 순서`:`자동 배차`;e.finished&&y.set(t+`/`+e.policy,r+` 결과 · 완료 `+e.done+`/`+e.requested+` · 평균 대기 `+ke(e).Wait+(e.capacity?` · `+e.endAt/60+`분 내 `+e.capacity.done+`대`:``));let i=y.get(t+`/`+(e.policy===`fifo`?`smart`:`fifo`));v.hidden=!i,i&&Ye(v,i)}function te(e,t,n){let r=new Set;for(let i of n?.length?[...e,...n]:e){if(i.parked)continue;let{id:e,no:n,go:o,bay:s,status:c}=i;r.add(e);let l=b.get(e);l||(l=document.createElement(`button`),l.type=`button`,l.onclick=()=>a(e),b.set(e,l),_.appendChild(l));let u=String(e===t);l.getAttribute(`aria-pressed`)!==u&&l.setAttribute(`aria-pressed`,u);let d=o===`out`?s+` → 출차`:s?`입차 → `+s:`입차`,f=n==null?`대기`:n+`번`,p=n==null&&o===`in`&&e===t;Ye(l,[f,x===`day`&&i.name,d,p?`출발 시 추적`:c].filter(Boolean).join(` · `)),i.purpose&&l.title!==i.purpose&&(l.title=i.purpose),l.style.order!==(n==null?`1`:`0`)&&(l.style.order=n==null?`1`:`0`)}for(let[e,t]of b)r.has(e)||(t.remove(),b.delete(e))}function ne(e,t,n){let r=e?.flow,i=x===`day`;if(r&&r.key===(i?`day`:d.value)&&r.policy===(i?`smart`:f.value)&&(O(n,!0,r.finished),e!==T||t!==E)){if(C?(i||(p.value=String(r.initialCount),k()),C=!1,i||ee(r)):!i&&r.finished&&ee(r),i)M.update(e);else if(e!==T){let e=ke(r);r.capacity&&j.update(r,e);for(let[t,n]of Object.entries(e))Ye(u(t),n);u(`Issues`).dataset.alert=String(!!(r.denied||r.failed))}te(e.cars,t,r.day?.queue),T=e,E=t}}d.onchange=f.onchange=g.onclick=A,p.oninput=k,p.onchange=()=>{S=Number(p.value),A()},u(`Default`).onclick=()=>{S=void 0,A()},m.onchange=()=>s(m.checked),h.onclick=()=>i(),u(`Fold`).onclick=()=>o(),w(g,`restart`),D(!1),O(!1,!1,!1);function N(e,t){x=e,t.appendChild(c),A()}return{day:{activate:()=>N(`day`,t),update:ne,controls:O,compact:D,settings:M.read,restore:M.restore},flow:{activate:()=>N(`flow`,e),update:ne,controls:O,compact:D,settings:()=>({scene:d.value,policy:f.value,count:S,idle:m.checked,load:j.read()}),restore(e){e&&(e.load&&j.restore(e.load),[...d.options].some(t=>t.value===e.scene)&&(d.value=e.scene),[...f.options].some(t=>t.value===e.policy)&&(f.value=e.policy),Number.isInteger(e.count)&&e.count>=0&&e.count<=Number(p.max)&&(S=e.count),e.idle!=null&&(m.checked=e.idle))}}}}function Ze(e,t){e.textContent!==t&&(e.textContent=t)}var Qe=[{key:`day`,label:`하루 운영`,icon:`M18 10a8 8 0 1 1-16 0 8 8 0 1 1 16 0M10 5v5l3 2`},...I];function $e({configs:e,seed:n,start:r,play:i,speed:a,floor:o,selectCar:s,fastIdle:c,trail:l=()=>{}}){let u=document.createElement(`aside`);u.id=`ktTests`,u.setAttribute(`aria-label`,`주차 테스트`),u.innerHTML=`<style></style>${L(Qe)}
    <div role="status" class="kl-notice" hidden></div>
    <div class="kl-transport" role="group" aria-label="주행 시간과 배속">
      <time>--:--:--</time>
      <button type="button" class="kl-play"></button>
      ${[1,2,5,10].map(e=>`<button type="button" data-rate="${e}">${e}배</button>`).join(``)}
      <button type="button" class="kl-about" title="층 이동과 설비 현황" aria-label="층 이동과 설비 현황" aria-expanded="false" aria-controls="kl-details">
        <svg width="17" height="17" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><circle cx="10" cy="10" r="8"/><path d="M10 9v5M10 5.5v1.8"/></svg>
      </button>
    </div>
    <section id="kl-details" aria-label="층 이동과 설비 현황" hidden>
      <div class="kl-floors" role="group" aria-label="주차층 보기">
        ${[`1F`,`B1`,`B2`,`B3`,`B4`].map(e=>`<button type="button" title="${e} 층단면 보기" aria-label="${e} 층단면 보기" data-floor="${e}">${e}</button>`).join(``)}
      </div>
      <button type="button" class="kl-exit" hidden></button>
      <dl><dt>램프 R1</dt><dd></dd><dt>램프 R2</dt><dd></dd><dt>차단기</dt><dd></dd><dt>카리프트</dt><dd></dd><dt>턴테이블</dt><dd></dd></dl>
      <details><summary>차량 모델 출처</summary>
      Sketchfab 모델을 경량화하고 차량 치수에 맞췄습니다.
      <br>2022 Ferrari 296 GTB · matlop00739
      <br>2021 Lamborghini Huracán STO · DisneyCars
      <br>2017 McLaren 720S · Ddiaz Design
      <br><a href="https://sketchfab.com/3d-models/2023-land-rover-range-rover-evoque-f9997207d55d4f5eb9d02240986bd07f" target="_blank" rel="noopener noreferrer">2023 Land Rover Range Rover Evoque · twr422</a>
      <br><a href="https://sketchfab.com/3d-models/chevrolet-damas-70f8556e4b3840e7b975f0e000b54757" target="_blank" rel="noopener noreferrer">Chevrolet Damas · own.guest</a>
      <br><a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener noreferrer">CC BY 4.0</a>
      </details>
    </section>`;let d=e=>u.querySelector(e);d(`style`).textContent=[ne,N,P,F,re].join(`
`);let f=Qe.map(({key:e})=>d(`#ktTab-`+e)),p=Qe.map(({key:e})=>d(`#ktPane-`+e)),v=d(`time`),y=d(`.kl-play`),b=d(`.kl-notice`),C=d(`.kl-about`),T=d(`#kl-details`),E=d(`.kl-exit`),D=[...u.querySelectorAll(`[data-rate]`)],O=[...u.querySelectorAll(`[data-floor]`)],k=[...T.querySelectorAll(`dd`)],A=-1,j=!1,M,ee,te;function I(e){C.setAttribute(`aria-expanded`,String(e)),T.hidden=!e}function R(e=!0){j=e,I(!1),J[A].compact(e),p[A].scrollTop=0}let z;function B(e){A<0||(e?(z??=j,R(!0)):z!=null&&(R(z),z=void 0))}let V=document.createElement(`label`);V.className=`kl-trail`;let H=document.createElement(`input`);H.type=`checkbox`,H.onchange=()=>l(H.checked),V.append(H,`선택 차량 궤적`);let ie=document.createElement(`div`);ie.className=`kl-ramp-replay`,ie.textContent=`기록 재생은 원본 노면을 사용합니다.`;let U={seed:n,play:i,selectCar:s,fold:()=>R(!j),start(e,t){return se.hidden=e.mode===`replay`,ie.hidden=!se.hidden,r(e,t)}},{day:W,flow:G}=Xe({...U,host:d(`#ktPane-flow`),dayHost:d(`#ktPane-day`),fastIdle:c}),K=De({...U,host:d(`#ktPane-traffic`),configs:e}),q={day:W,traffic:K,flow:G},J=Qe.map(({key:e})=>q[e]),ae=[K,G,W],oe=m(n);ae.forEach((e,t)=>e.restore(oe?.settings?.[t]));let se=h(e=>g(n,e,Qe[A].key,ae));function ce(e,t){e!==A&&(A=e,f.forEach((t,n)=>{t.tabIndex=n===e?0:-1,t.setAttribute(`aria-selected`,String(n===e)),p[n].hidden=n!==e}),d(J[e]===K?`#ktLineup`:`#ktFlowBody > .metrics`).before(ie,se,V),R(j),J[e].activate(t))}f.forEach((e,t)=>{e.onclick=()=>ce(t),e.onkeydown=e=>{let n={ArrowLeft:(t+f.length-1)%f.length,ArrowRight:(t+1)%f.length,Home:0,End:f.length-1}[e.key];Number.isInteger(n)&&(e.preventDefault(),f[n].focus(),ce(n))}}),y.onclick=i,C.onclick=()=>I(T.hidden),E.onclick=()=>s(null);for(let e of D)e.onclick=()=>a(Number(e.dataset.rate));for(let e of O)e.onclick=()=>{o(e.dataset.floor),I(!1)};return{el:u,compact:R,foldForSeat:B,get trail(){return J[A]!==W&&H.checked},get folded(){return j},activate(e){e===`load`&&G.restore({scene:`load`}),ce(Qe.findIndex(({key:n})=>n===t(e)),e===`replay`)},error(e){b.hidden=!1,Ze(b,String(e))},controls(e,t,n,r){if(!(A<0)){J[A].controls(e,t,n),w(y,n?`restart`:e?`pause`:`play`),y.disabled=!t;for(let e of D)e.setAttribute(`aria-pressed`,String(Number(e.dataset.rate)===r));b.hidden=t,t||(M=null,Ze(v,`--:--:--`),Ze(b,`장면 준비 중…`),I(!1)),C.disabled=!t}},update(e,t,n,r){if((e!==M||n!==ee||r!==te)&&(e.finished&&!M?.finished&&J[A]===W&&R(!1),Ze(v,_(e.timeOfDay)),J[A].update(e,n,r),M=e,ee=n,te=r),T.hidden)return;for(let e of O){let n=t.view===`storey`&&e.dataset.floor===t.storey;e.ariaPressed!==String(n)&&e.setAttribute(`aria-pressed`,String(n))}let i=n==null?null:e.cars.find(e=>e.id===n);E.hidden=!i,i&&Ze(E,S(i)[0]+` · 추적 해제`),x(e).forEach((e,t)=>Ze(k[t],e))}}}export{$e as createPanel};