// London Survival Mode — title / intake screen. Shown immediately while the 3D city loads, then asks for the (anonymous) profile.
const QS=new URLSearchParams(location.search);
if(!QS.has('classic')){
const zhDefault=QS.get('lang')==='zh'||(!QS.get('lang')&&/^zh/i.test(navigator.language||''));
let lang=zhDefault?'zh':'en';
const T={en:{
 eyebrow:'Pressure-tested fraud resilience training',h1a:'London',h1b:'Survival Mode',
 lede:'Nobody falls for a scam while answering a quiz. People fall for it on a wet night, with 19% battery, rushing for the last train. Walk through a real map of London, live a normal evening, and find out what you actually do when the call comes.',
 loading:'Loading the city',ready:'City ready',who:'You are',w1:'International student',w2:'UK-based student',w3:'Other',
 conf:'How confident are you that you would spot a fake call from your bank?',cond:'Condition',c1:'Real evening · rain, deadline, low battery',c2:'Quiet · no time pressure',
 consent:'This is a research prototype and a simulation. Every organisation, number and account in it is fictional. Nothing leaves your device; a run is stored only in this browser.',begin:'Begin the evening',
 foot:'Prototype · Strand, London WC2',lang:'中文'},
 zh:{eyebrow:'压力测试下的反诈韧性训练',h1a:'London',h1b:'Survival Mode',
 lede:'没有人是在做题的时候被骗的。人是在下雨的夜里、手机只剩 19% 电、赶最后一班地铁的时候上当的。在真实的伦敦地图里过一个普通的夜晚，看看电话响起时你究竟会怎么做。',
 loading:'正在载入城市',ready:'城市已就绪',who:'你的身份',w1:'国际学生',w2:'英国本地学生',w3:'其他',
 conf:'你有多大把握能识破冒充银行的诈骗电话？',cond:'实验条件',c1:'真实夜晚 · 下雨、赶时间、电量低',c2:'安静对照 · 无时间压力',
 consent:'这是研究原型和模拟场景。其中所有机构、号码、账户均为虚构；数据不会离开你的设备，运行记录只保存在本浏览器中。',begin:'开始这个夜晚',
 foot:'原型 · 伦敦 Strand WC2',lang:'EN'}};
const t=k=>T[lang][k];
const el=document.createElement('div');el.id='sv-title';el.setAttribute('role','dialog');el.setAttribute('aria-label','London Survival Mode');
el.innerHTML=`<canvas aria-hidden="true"></canvas>
<header><span id="sv-foot0"></span><button type="button" id="sv-lang"></button></header>
<main><p class="eyebrow" id="sv-eb"></p><h1 id="sv-h1"></h1><p class="lede" id="sv-lede"></p>
<div class="sv-load" id="sv-load"><div id="sv-loadmsg"></div><div class="bar"><i id="sv-loadfill"></i></div></div>
<form id="sv-form" hidden>
 <fieldset><legend id="sv-l-who"></legend><div class="sv-chips" id="sv-who"></div></fieldset>
 <div><span class="lab" id="sv-l-conf"></span><div class="range"><input id="sv-conf" type="range" min="0" max="100" value="70" aria-labelledby="sv-l-conf"><output id="sv-confo">70</output></div></div>
 <fieldset><legend id="sv-l-cond"></legend><div class="sv-chips" id="sv-cond"></div></fieldset>
 <p class="sv-consent" id="sv-consent"></p><button type="submit" id="sv-begin"></button></form></main>
<footer><span id="sv-foot1"></span><span>v0.9-demo</span></footer>`;
const mount=()=>document.body.appendChild(el);
if(document.body)mount();else addEventListener('DOMContentLoaded',mount);
const $=s=>el.querySelector(s);
const state={who:'intl',cond:'life'};
function chips(host,name,items,cur){host.innerHTML=items.map(([v,l])=>`<span><input type="radio" name="${name}" id="${name}-${v}" value="${v}"${v===cur?' checked':''}><label for="${name}-${v}">${l}</label></span>`).join('');}
function paint(){document.documentElement.lang=lang==='zh'?'zh-CN':'en-GB';
 $('#sv-eb').textContent=t('eyebrow');$('#sv-h1').innerHTML=`${t('h1a')}<em>${t('h1b')}</em>`;$('#sv-lede').textContent=t('lede');$('#sv-lang').textContent=t('lang');
 $('#sv-foot0').textContent=t('foot');$('#sv-foot1').textContent='';$('#sv-l-who').textContent=t('who');$('#sv-l-conf').textContent=t('conf');$('#sv-l-cond').textContent=t('cond');
 $('#sv-consent').textContent=t('consent');$('#sv-begin').textContent=t('begin')+'  ▸';
 chips($('#sv-who'),'who',[['intl',t('w1')],['uk',t('w2')],['other',t('w3')]],state.who);chips($('#sv-cond'),'cond',[['life',t('c1')],['quiet',t('c2')]],state.cond);
 syncLoad();}
let ready=false;function syncLoad(){const m=document.getElementById('loadmsg');$('#sv-loadmsg').textContent=ready?t('ready'):(t('loading')+(m&&/[\d%]/.test(m.textContent)?'  ·  '+m.textContent.replace(/[^\d%\/ ·.]/g,'').trim().slice(0,24):'')) ;}
$('#sv-lang').onclick=()=>{lang=lang==='zh'?'en':'zh';paint();window.dispatchEvent(new CustomEvent('sv-lang',{detail:lang}))};
el.addEventListener('change',e=>{if(e.target.name==='who')state.who=e.target.value;if(e.target.name==='cond')state.cond=e.target.value;});
$('#sv-conf').oninput=e=>{$('#sv-confo').textContent=e.target.value};
// loading bar mirrors the engine's own progress element
const fill=$('#sv-loadfill');const tick=setInterval(()=>{const b=document.getElementById('loadbar');if(b)fill.style.width=(b.style.width||'0%');syncLoad();},250);
// atmosphere: rain streaks + bokeh
const cv=el.querySelector('canvas'),cx=cv.getContext('2d');let W=0,H=0,drops=[],bok=[],raf=0;
function size(){W=cv.width=innerWidth;H=cv.height=innerHeight;drops=Array.from({length:Math.round(W*H/9000)},()=>({x:Math.random()*W,y:Math.random()*H,l:10+Math.random()*26,s:6+Math.random()*10}));
 bok=Array.from({length:26},()=>({x:Math.random()*W,y:H*(.45+Math.random()*.5),r:10+Math.random()*44,h:[28,200,190,350,45][Math.floor(Math.random()*5)],a:.05+Math.random()*.14,p:Math.random()*6}));}
size();addEventListener('resize',size);
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
function draw(ts){cx.clearRect(0,0,W,H);
 for(const b of bok){const a=b.a*(.8+.2*Math.sin(ts/1400+b.p));const g=cx.createRadialGradient(b.x,b.y,0,b.x,b.y,b.r);g.addColorStop(0,`hsla(${b.h},90%,66%,${a})`);g.addColorStop(1,`hsla(${b.h},90%,60%,0)`);cx.fillStyle=g;cx.beginPath();cx.arc(b.x,b.y,b.r,0,7);cx.fill();}
 cx.strokeStyle='rgba(190,215,240,.30)';cx.lineWidth=1;cx.beginPath();
 for(const d of drops){cx.moveTo(d.x,d.y);cx.lineTo(d.x-d.l*.18,d.y+d.l);if(!reduce){d.y+=d.s;d.x-=d.s*.18;if(d.y>H){d.y=-d.l;d.x=Math.random()*W+40}}}
 cx.stroke();raf=requestAnimationFrame(draw);}
raf=requestAnimationFrame(draw);
paint();
window.addEventListener('sv-world-ready',()=>{ready=true;fill.style.width='100%';syncLoad();$('#sv-load').style.display='none';$('#sv-form').hidden=false;
 if(QS.has('autostart'))setTimeout(()=>$('#sv-begin').click(),400);},{once:true});
$('#sv-form').addEventListener('submit',async e=>{e.preventDefault();
 const settings={lang,who:state.who,cond:state.cond,confidence:+$('#sv-conf').value,demo:QS.has('demo'),autowalk:QS.has('autowalk')||QS.has('demo')};
 window.SV_SETTINGS=settings;el.classList.add('out');clearInterval(tick);
 try{const m=await import('./survival.mjs?v=1');await m.start(settings);}catch(err){console.error(err);}
 setTimeout(()=>{cancelAnimationFrame(raf);el.remove()},1200);});
}
