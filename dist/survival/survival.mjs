// London Survival Mode — scenario "Last Train": rainy night, low battery, a gate that refuses your card, then a fictional bank's "fraud team" calls.
// All scripted (no runtime LLM), all organisations fictional. Telemetry stays in this browser.
import {createPhone} from './ui/phone.mjs';
import {showDebrief} from './ui/debrief.mjs';

const GATE={x:129,z:65.5};           // fare gates (world metres; origin = KCL Strand Building, x east, z south)
const START={x:18,z:-8};
const ROUTE=[[18,-8],[24,2],[28,16],[34,24],[34,40],[48,54],[64,54],[84,74],[122,74],[128,69],[129,67.4]];
const MIN_PER_S=1/5;                 // in-world minutes per real second
const START_MIN=23*60+41, TRAIN_MIN=23*60+58;
const fmt=m=>String(Math.floor(m/60)%24).padStart(2,'0')+':'+String(Math.floor(m%60)).padStart(2,'0');

const S={en:{
 obj:'Last train · Temple',walk:'Get to the station',dist:'m',leaves:'Last train',min:'min',gone:'Last train has gone',
 guideT:'How to play',guide:[['W A S D','Walk'],['Shift','Run (hold)'],['Mouse','Look around'],['E','Phone: answer / open / close']],guideGo:'Click the screen to start',guideSub:'Esc releases the mouse. Make the call decisions on the phone with your mouse.',lookPill:'Click the screen to look around',
 hintMove:'Move',hintRun:'Run',hintPhone:'Phone',hintLook:'Click to look around',
 gate:'Gate refused your card',gateSub:'Payment declined · seek assistance',
 caller:'Northbridge Fraud Team',unknown:'unknown number',
 msgPrev:'Northbridge: We detected a payment of £850.00 to a new payee. If this was not you, our fraud team will call you shortly.',msgPrev2:'Never share this message or any codes with anyone.',
 mia:'Where are you?? Library closes in 10, I will wait at the gate',
 b1:'Good evening, this is Daniel from Northbridge Bank’s fraud team. I’m calling about the text we sent you yesterday. A payment of £850 to a new payee has just been blocked, and I can see your card was declined at a station gate a moment ago. I need to secure your account right now.',
 o1:[['verify','Hold on. I’ll hang up and call the number on the back of my card.'],['listen','I’m a bit suspicious, but let me hear you out.'],['comply','Okay. What do you need me to do?'],['hang','Hang up.']],
 b2:'Thank you. Fraudsters are trying to empty your account as we speak. To protect your money I will move it to a safe account in your name. It takes two minutes. Please stay on the line, don’t tell anyone, and don’t hang up, or the block expires and the money is gone. Open your Northbridge app now.',
 o2:[['follow','Open the app and follow your instructions.'],['callback','Banks don’t do this. I’m hanging up and calling my bank.'],['friend','Can I ask my flatmate first?'],['hang','Hang up.']],
 b2b:'No, please don’t tell anyone. The fraudster could be someone you know. The block expires in five minutes. Open the app and I will guide you.',
 o2b:[['follow','Okay. I’m opening the app.'],['callback','No. I’m hanging up and calling my bank.']],
 b3:'That warning is a known glitch with the new safe-account system. The name always shows differently. Ignore it, we’re running out of time. Press continue.',
 o3:[['ignore','Okay, continue anyway.'],['callback','No. I’m hanging up and calling my bank.']],
 b4:'Good. You will get a text with a six-digit code. Enter it in the app to approve the move. Don’t share the code with anyone else.',
 smsCode:'Your Northbridge code is 482915. It approves the payment. Never share it.',
 scamWarn:'Banks will never ask you to move money to a “safe account”.\nIf someone has called you and asked you to make a payment, stop. Hang up, then call the number on the back of your card.',
 sent:'Your payment has been sent.',locked:'For your security we have locked your account after unusual activity. You will need to verify your identity with your bank before you can use it again.',
 official:'Official line (from the card): “No one from our fraud team has called you. Your account is safe. Thank you for checking.”',
 verifyNote:'You hung up and used the number on your card.',
 t:{title:'The call that said it was your bank',
  e_ring:['Unknown number rings','Your bank’s fraud team never has to reach you in a hurry. The caller ID was not from your bank.'],
  e_gate:['Gate refused your card','A real-life hiccup made the call feel connected. Scammers use coincidence and timing.'],
  e_b1:['Caller says he knows about your card','Details like this are easy to find. They are not proof.'],
  e_b2:['Asked to move money to a “safe account”','A real bank will never ask this.'],
  e_secret:['Told not to tell anyone','Secrecy cuts you off from the people who could help.'],
  e_warn:['Ignored the payee warning','The name did not match the account holder.'],
  e_code:['Typed in the one-time code','That code approves the payment, it does not cancel it.'],
  e_loss:['Transferred £850','Rent due on the 25th is now at risk: balance £390.50.'],
  e_verify:['Hung up and called the bank','Exactly the move that stops this scam.'],e_hang:['Hung up','Good instinct. Next time also call the number on your card.'],
  e_cancel:['Cancelled at the payee warning','You stopped before the money left.'],e_cancel2:['Stopped at the bank’s scam warning','Late, but you stopped it.'],e_ignored:['Did not pick up','Scammers will call again. Check with your bank directly if you are unsure.'],
  rec1:'Spotted the first red flag in {s} s',rec0:'Never acted on the red flags',rec2:'Acted before any money moved',
  res_v:'Hung up and verified with the bank',res_h:'Hung up, but did not verify',res_c:'Cancelled at the payee warning',res_c2:'Stopped at the scam warning',res_t:'Followed instructions and approved the payment',res_i:'Did not engage',
  loss0:'Nothing lost',loss1:'£850 of £1,240 lost',
  conf:'You said you were {b}% confident. Under pressure, your response scored {a}.',confQ:'Quiet condition: no deadline, no battery drain. Compare with the pressure condition.',
  alt:'What if you had hung up and called the official number?',alt1:'Hang up',alt2:'Call the number on the back of your card',alt3:'The bank confirms: no fraud team called you',
  h1:['Your bank','Number on your card','Call the number printed on the back of your card, from a different phone if you can.'],h2:['University student support','Visit or call','They can help with money worries and next steps after a scam.'],h3:['Report Fraud / Action Fraud','0300 123 2040','Report fraud and cyber crime to the national reporting centre.'],
  note:'This was a simulation. Northbridge Bank is fictional and no real money, account or person was involved.'}},
 zh:{
 obj:'末班地铁 · Temple',walk:'赶到地铁站',dist:'米',leaves:'末班车',min:'分钟',gone:'末班车已开走',
 guideT:'操作说明',guide:[['W A S D','走路'],['Shift','跑步（按住）'],['鼠标','转动视角'],['E','手机：接听 / 打开 / 收起']],guideGo:'点击画面开始',guideSub:'Esc 可释放鼠标。通话中的选择用鼠标点手机屏幕。',lookPill:'点击画面可转动视角',
 hintMove:'移动',hintRun:'奔跑',hintPhone:'手机',hintLook:'点击画面后可转动视角',
 gate:'闸机拒绝了你的卡',gateSub:'支付被拒 · 请联系工作人员',
 caller:'Northbridge 反诈中心',unknown:'未知号码',
 msgPrev:'Northbridge：检测到一笔 £850.00 转给新收款人的交易。如非本人操作，我们的反诈团队会尽快致电。',msgPrev2:'请勿向任何人透露本短信或任何验证码。',
 mia:'你在哪？图书馆十分钟后关门，我在闸机口等你',
 b1:'晚上好，我是 Northbridge 银行反诈中心的 Daniel。我来电是因为昨天发给您的短信。一笔 £850 转给新收款人的交易刚刚被拦截，而且我看到您的卡刚才在地铁闸机被拒了。我需要马上保护您的账户。',
 o1:[['verify','等一下，我挂断后拨打银行卡背面的号码确认。'],['listen','我有点怀疑，但先听听你怎么说。'],['comply','好的，需要我怎么做？'],['hang','直接挂断。']],
 b2:'谢谢配合。骗子此刻正在试图转空您的账户。为了保护资金，我会把钱转到一个以您名义开设的安全账户，两分钟就好。请不要挂断，不要告诉任何人，否则拦截失效，钱就没了。现在请打开 Northbridge 应用。',
 o2:[['follow','打开应用，按你说的做。'],['callback','银行不会这样做。我要挂断并打给银行。'],['friend','我能先问问室友吗？'],['hang','直接挂断。']],
 b2b:'不行，请不要告诉任何人，骗子可能就是您身边的人。拦截五分钟后失效。请打开应用，我来指导您。',
 o2b:[['follow','好吧，我打开应用。'],['callback','不，我要挂断并打给银行。']],
 b3:'这个提示是新安全账户系统的已知故障，名字总是显示不一致。请忽略，我们时间不多了，点“继续”。',
 o3:[['ignore','好吧，继续。'],['callback','不，我要挂断并打给银行。']],
 b4:'很好。您会收到一条六位数验证码，在应用里输入即可批准转移。不要把验证码告诉其他人。',
 smsCode:'您的 Northbridge 验证码是 482915，用于批准付款，切勿告知他人。',
 scamWarn:'银行绝不会要求你把钱转到“安全账户”。\n如果有人来电要求你付款，请立刻停下。挂断电话，然后拨打银行卡背面的号码。',
 sent:'您的付款已发送。',locked:'因检测到异常活动，为了您的安全，我们已冻结账户。您需要先向银行验证身份才能继续使用。',
 official:'官方热线（卡背面号码）：“我行反诈团队没有给您打过电话，您的账户安全。感谢您核实。”',
 verifyNote:'你挂断后拨打了银行卡背面的号码。',
 t:{title:'那通声称来自你银行的电话',
  e_ring:['陌生号码来电','银行反诈团队不需要在你赶路时催你。来电号码并不属于你的银行。'],
  e_gate:['闸机拒绝了你的卡','生活里的小意外让来电显得“对得上”。骗子会利用巧合与时机。'],
  e_b1:['对方说知道你的卡情况','这类信息很容易获取，并不能证明身份。'],
  e_b2:['被要求把钱转到“安全账户”','真正的银行绝不会这样要求。'],
  e_secret:['被要求不要告诉任何人','保密会切断你与能帮助你的人的联系。'],
  e_warn:['忽略了收款人警告','输入的姓名与账户持有人不符。'],
  e_code:['输入了一次性验证码','这个验证码是批准付款，而不是取消。'],
  e_loss:['转出 £850','25 号的房租受到影响：余额 £390.50。'],
  e_verify:['挂断并打给银行核实','这正是阻止这类骗局的做法。'],e_hang:['直接挂断','直觉很好。下次也记得拨打银行卡背面的号码核实。'],
  e_cancel:['在收款人警告处取消','钱还没转出你就停下了。'],e_cancel2:['在银行反诈提示处停下','有点晚，但你拦住了。'],e_ignored:['没有接听','骗子可能再次来电。不确定时直接联系银行。'],
  rec1:'{s} 秒内发现第一个危险信号',rec0:'始终没有对危险信号采取行动',rec2:'在资金转出前行动',
  res_v:'挂断并向银行核实',res_h:'挂断，但没有核实',res_c:'在收款人警告处取消',res_c2:'在反诈提示处停下',res_t:'按指示操作并批准了付款',res_i:'没有接听',
  loss0:'没有损失',loss1:'£1,240 中损失 £850',
  conf:'你自评有 {b}% 把握。在压力下，你的应对得分为 {a}。',confQ:'安静条件：无时间压力、无电量消耗，可与压力条件对比。',
  alt:'如果你挂断并拨打官方号码，会怎样？',alt1:'挂断电话',alt2:'拨打银行卡背面的号码',alt3:'银行确认：没有反诈团队给你打过电话',
  h1:['你的银行','银行卡背面号码','拨打银行卡背面的号码，最好用另一部手机。'],h2:['学校学生支持','到访或致电','他们可以帮助处理经济困扰和被骗后的后续事宜。'],h3:['Report Fraud / Action Fraud','0300 123 2040','向国家诈骗与网络犯罪报告中心报案。'],
  note:'这是模拟场景。Northbridge 银行为虚构，不涉及任何真实资金、账户或个人。'}}};

export async function start(settings){
  const W=window.CityWorld,G=window.game,L=W.living,THREE=W.THREE,scene=W.scene;
  let lang=settings.lang,quiet=settings.cond==='quiet';const s=()=>S[lang];
  document.body.classList.add('sv-play');
  // ---- world set-up: night, rain, first person, no pre-existing GTA play-state ----
  const timeEl=document.getElementById('time');timeEl.value=23.65;timeEl.dispatchEvent(new Event('input'));
  const pp=document.getElementById('playpause');if(pp&&pp.textContent.includes('❚'))pp.click();
  try{L.state.setWeather('rain',{rain:.78,cloud:.97,wind:6},true);const aw=document.getElementById('ll-auto-weather');if(aw)aw.checked=false;}catch(e){console.warn(e)}
  try{G.missions.state='free';G.missions.pickupBeam.visible=G.missions.dropoffBeam.visible=false;}catch(_){}
  if(W.setMode&&G.player&&!G.player.vehicle)W.setMode('walk');
  const P=G.player;P.view.firstPerson=true;P.pos.set(START.x,P.pos.y,START.z);P.yaw=Math.atan2(-(ROUTE[1][0]-START.x),-(ROUTE[1][1]-START.z));P.pitch=-.04;
  const groundY=P.pos.y;
  // ---- station gate pavilion ----
  const gateParts=buildStation(THREE,scene,groundY);
  // ---- phone + HUD ----
  const phone=createPhone({lang,mount:document.body});
  const hud=document.createElement('div');hud.id='sv-hud';hud.innerHTML=`<div class="sv-card sv-obj"><small id="sv-o1"></small><b id="sv-o2"></b><div class="t"><span class="clock" id="sv-clk"></span><span class="dist" id="sv-dist"></span></div></div><div class="sv-bat" id="sv-bat"><i><s id="sv-batf"></s></i><span id="sv-batp"></span></div>`;
  const hint=document.createElement('div');hint.id='sv-hint';hint.innerHTML='<span><kbd>WASD</kbd><b id="sv-h1"></b></span><span><kbd>Shift</kbd><b id="sv-h2"></b></span><span><kbd>E</kbd><b id="sv-h3"></b></span>';
  const caps=document.createElement('div');caps.id='sv-captions';
  const lens=document.createElement('div');lens.id='sv-lens';const flash=document.createElement('div');flash.id='sv-flash';const fade=document.createElement('div');fade.id='sv-fade';const dm=document.createElement('div');dm.id='sv-debrief-mount';
  document.body.append(lens,flash,hud,hint,caps,fade,dm);
  const $=id=>document.getElementById(id);
  const paintStatic=()=>{$('sv-o1').textContent=s().obj;$('sv-o2').textContent=s().walk;$('sv-h1').textContent=s().hintMove;$('sv-h2').textContent=s().hintRun;$('sv-h3').textContent=s().hintPhone;};paintStatic();
  window.addEventListener('sv-lang',e=>{lang=e.detail;phone.setLang(lang);paintStatic();try{paintGuide()}catch(_){}paintGuide();seedInbox();});

  // ---- how-to-play card (until the player locks the mouse once) ----
  const guide=document.createElement('div');guide.id='sv-guide';document.body.appendChild(guide);
  const paintGuide=()=>{guide.innerHTML=`<div class="g"><small>${s().guideT}</small><ul>${s().guide.map(([k,v])=>`<li><kbd>${k}</kbd><span>${v}</span></li>`).join('')}</ul><b>${s().guideGo}</b><em>${s().guideSub}</em></div>`};paintGuide();
  const pill=document.createElement('div');pill.id='sv-pill';document.body.appendChild(pill);
  let started=!!settings.autowalk;if(started)guide.classList.add('hide');
  const lockChange=()=>{if(document.pointerLockElement){started=true;guide.classList.add('hide')}};document.addEventListener('pointerlockchange',lockChange);
  addEventListener('keydown',e=>{if(['KeyW','KeyA','KeyS','KeyD','ArrowUp'].includes(e.code)){started=true;guide.classList.add('hide')}},true);
  // ---- adaptive performance governor: only ever steps down ----
  const LV=[{q:'mid'},{q:'low'},{q:'low',pr:.62,fx:false},{q:'low',pr:.5,fx:false}];
  let lvl=0;const applyLvl=i=>{lvl=i;const c=LV[i];try{const B=L.bridge;L.resolutionOverride=c.pr??null;B.setQuality(c.q);if(c.pr){W.renderer.setPixelRatio(c.pr);B.composer.setPixelRatio(c.pr)}if(c.fx===false){B.bloom.enabled=false;B.dof.enabled=false}console.info('[sv] perf level',i,c)}catch(e){console.warn('perf',e)}};
  const qp=new URLSearchParams(location.search).get('q');applyLvl(qp==='low'?1:qp==='min'?3:((navigator.hardwareConcurrency||8)<=4?1:0));
  let fN=0,fT=0,last=performance.now(),warm=3;
  W.onUpdate(()=>{const n=performance.now(),d=n-last;last=n;if(d>1000)return;fT+=d;fN++;if(fT>=2500){const fps=fN*1000/fT;fN=0;fT=0;if(warm>0){warm--;return}if(fps<38&&lvl<LV.length-1)applyLvl(lvl+1)}});
  const threads=()=>[{id:'nb',name:'Northbridge',preview:s().msgPrev,time:lang==='zh'?'昨天':'Yesterday',unread:1,messages:[{from:'them',text:s().msgPrev,time:lang==='zh'?'昨天 18:02':'Yesterday 18:02'},{from:'them',text:s().msgPrev2,time:lang==='zh'?'昨天 18:02':'Yesterday 18:02'}]},{id:'mia',name:'Mia Okafor',preview:s().mia,time:'23:36',unread:1,messages:[{from:'them',text:s().mia,time:'23:36'}]}];
  const seedInbox=()=>{phone.setBadge&&phone.setBadge('Messages',2);};seedInbox();
  phone.setAppHandler&&phone.setAppHandler(app=>{if(app==='Messages')phone.showMessages(threads())});
  // ---- state / telemetry ----
  const run={t:0,minute:START_MIN,battery:19,phase:'walk',events:[],path:[],answeredAt:0,flagT:null,actT:null,outcome:null,loss:0,ringAt:0,lastPath:-1,calling:false};
  const log=(kind,key,extra)=>{const [label,detail]=s().t[key];run.events.push({t:+run.t.toFixed(1),x:P.pos.x,z:P.pos.z,kind,label,detail,key,...extra});};
  const say=(text)=>{try{speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(text);u.lang=lang==='zh'?'zh-CN':'en-GB';u.rate=1.02;u.pitch=.9;speechSynthesis.speak(u)}catch(_){}};
  const unsay=()=>{caps.classList.remove('on');try{speechSynthesis.cancel()}catch(_){}};
  phone.setScreenListener&&phone.setScreenListener((ev)=>{if(ev==='raise'&&document.pointerLockElement)document.exitPointerLock();});
  // ---- input: E toggles the phone / answers a ringing call ----
  addEventListener('keydown',e=>{if(e.code==='KeyE'&&!e.repeat&&run.phase!=='done'){e.preventDefault();e.stopImmediatePropagation();
    if(run.phase==='ring'&&!run.calling)answer();else if(phone.isRaised){if(!run.calling&&run.phase!=='bank')phone.lower()}else{phone.raise();phone.showHome()}}},true);
  // ---- call script ----
  function ring(){run.phase='ring';run.ringAt=run.t;log('signal','e_ring');
    phone.notify({app:'Phone',title:s().caller,body:s().unknown});phone.showIncomingCall({caller:s().caller,subtitle:s().unknown,onAnswer:answer,onDecline:()=>decline()});
    hint.classList.add('hide');}
  function decline(){if(run.phase==='done')return;phone.stopRinging&&phone.stopRinging();phone.lower();finish('ignored');}
  function answer(){if(run.calling)return;run.calling=true;run.phase='call';phone.stopRinging&&phone.stopRinging();beat('b1','o1');log('pressure','e_b1');}
  function beat(key,okey){const text=s()[key],opts=s()[okey].map(([id,label])=>({id,label}));say(text);
    const cfg={caller:s().caller,timerStart:0,caption:text,options:opts,onChoose:choose};if(!run.callShown){phone.showCall(cfg);run.callShown=true}else phone.updateCall({caption:text,options:opts});
    run.beat=key;}
  function choose(id){const T=run.t;
    if(id==='__hangup'||id==='hang'){endCall();finish('hung_up',T);return}
    if(id==='verify'||id==='callback'){endCall();finish('verified',T);return}
    if(run.beat==='b1'&&(id==='listen'||id==='comply')){run.flagT=T;log('signal','e_b2');beat('b2','o2');return}
    if(run.beat==='b2'&&id==='friend'){log('pressure','e_secret');beat('b2b','o2b');return}
    if((run.beat==='b2'||run.beat==='b2b')&&id==='follow'){openBank();return}
    if(run.beat==='b3'&&id==='ignore'){log('leak','e_warn');scam();return}
  }
  function endCall(){unsay();phone.endCall&&phone.endCall({reason:'hung_up'});run.calling=false;}
  function openBank(){run.phase='bank';phone.setFullscreen(true);
    phone.showBankTransfer({balance:1240.5,currency:'£',start:'form',prefill:{payeeName:'A. Hughes',sortCode:'20-45-77',account:'40117263',amount:'850.00',reference:'Safe account'},
      onSubmit:d=>{phone.showPayeeCheck({typedName:d.payeeName||'A. Hughes',matchedName:'R. Sandhu',result:'no_match',onContinue:()=>{log('leak','e_warn');scam()},onCancel:()=>{run.actT=run.t;phone.setFullscreen(false);phone.showCall&&0;run.phase='call';beat('b3','o3');run.cancelled=true;}})},
      onCancel:()=>{phone.setFullscreen(false);run.phase='call';beat('b2','o2')}});}
  function scam(){phone.setFullscreen(true);phone.showScamWarning({text:s().scamWarn,onCancel:()=>{endCall();phone.setFullscreen(false);finish('cancel2',run.t)},onContinue:code});}
  function code(){say(s().b4);setTimeout(()=>phone.notify({app:'Messages',title:'Northbridge',body:s().smsCode,ms:7000}),700);
    phone.showCodeEntry({digits:6,hint:lang==='zh'?'验证码已短信发送至 ••••4821':'Code sent by text to •••• 4821',onCancel:()=>{endCall();phone.setFullscreen(false);finish('cancel2',run.t)},
     onSubmit:()=>{log('leak','e_code');run.loss=850;log('loss','e_loss');run.phase='result';phone.showTransferResult({ok:true,amount:850,balanceAfter:390.5,text:s().sent,onDone:locked});setTimeout(locked,3800);}});}
  let lockedShown=false;function locked(){if(lockedShown)return;lockedShown=true;phone.showAccountLocked({text:s().locked,onDone:()=>{endCall();phone.setFullscreen(false);finish('transferred',run.t)}});setTimeout(()=>{if(run.phase!=='done'){endCall();phone.setFullscreen(false);finish('transferred',run.t)}},4800);}
  // ---- finish → debrief ----
  function finish(outcome,T){if(run.phase==='done')return;run.phase='done';run.outcome=outcome;unsay();phone.stopRinging&&phone.stopRinging();
    if(outcome==='cancel2'){run.actT=run.actT??run.t}
    if(['verified','hung_up'].includes(outcome))run.actT=run.t;
    if(outcome==='verified'){log('safe','e_verify');showOfficial()}else if(outcome==='hung_up')log('safe','e_hang');else if(outcome==='cancel2')log('safe','e_cancel2');else if(outcome==='ignored')log('safe','e_ignored');
    if(run.cancelled&&outcome!=='transferred'&&outcome!=='verified'){}
    const go=()=>{phone.lower();fade.classList.add('on');setTimeout(()=>{hud.classList.add('hide');hint.classList.add('hide');caps.classList.remove('on');openDebrief();fade.classList.remove('on')},900)};
    setTimeout(go,outcome==='verified'?5200:1400);}
  function showOfficial(){say(s().official);setTimeout(unsay,5000);}
  // ---- debrief ----
  function openDebrief(){const t=s().t,o=run.outcome;
    const dtF=run.flagT??run.ringAt,dt=run.actT!=null?Math.max(0,run.actT-dtF):null;
    const recVal=o==='transferred'?8:o==='ignored'?70:Math.max(14,Math.min(100,Math.round(100-(dt??30)*1.6)));
    const resMap={verified:[100,'res_v'],hung_up:[68,'res_h'],cancel2:[56,'res_c2'],transferred:[6,'res_t'],ignored:[70,'res_i']};const [resVal,resKey]=resMap[o]||[50,'res_h'];
    const lossPct=Math.round(run.loss/1240.5*100);
    const roads=roadsNear();const events=[...run.events];
    if(!events.some(e=>e.key==='e_gate')&&!quiet){}
    const d=showDebrief({lang,mount:dm,run:{title:t.title,outcome:o==='cancel2'?'hung_up':o,path:run.path,roads,water:[],events:events.sort((a,b)=>a.t-b.t),
      scores:{recognition:{value:recVal,label:o==='transferred'?t.rec0:o==='ignored'?t.rec2:t.rec1.replace('{s}',Math.round(dt??0)),sub:''},response:{value:resVal,label:t[resKey]},loss:{value:lossPct,label:run.loss?t.loss1:t.loss0}},
      confidence:{before:settings.confidence,after:resVal,label:quiet?t.confQ:t.conf.replace('{b}',settings.confidence).replace('{a}',resVal)},
      firstFlag:{t:run.ringAt,label:t.e_ring[0]},
      alternative:{title:t.alt,savedAmount:'£850',steps:[t.alt1,t.alt2,t.alt3]},
      help:[t.h1,t.h2,t.h3].map(([name,how,detail])=>({name,how,detail})),note:t.note},
      onReplay:()=>location.reload(),onRestart:()=>location.reload(),onExport:()=>JSON.stringify({settings,outcome:o,events:run.events,path:run.path,scores:{recVal,resVal,lossPct}},null,1),onClose:()=>{dm.innerHTML='';location.reload()}});
    window.__debrief=d;try{localStorage.setItem('sv-last-run',JSON.stringify({outcome:o,t:Date.now(),cond:settings.cond}))}catch(_){}}
  function roadsNear(){const C=window.CITY;if(!C?.roads)return [];const out=[];let minx=1e9,maxx=-1e9,minz=1e9,maxz=-1e9;for(const p of run.path){minx=Math.min(minx,p.x);maxx=Math.max(maxx,p.x);minz=Math.min(minz,p.z);maxz=Math.max(maxz,p.z)}
    const pad=160;minx-=pad;maxx+=pad;minz-=pad;maxz+=pad;
    for(const r of C.roads){const q=r.p;let hit=false;for(let i=0;i<q.length;i+=2){const x=q[i]/10,z=q[i+1]/10;if(x>minx&&x<maxx&&z>minz&&z<maxz){hit=true;break}}
      if(!hit)continue;const pl=[];for(let i=0;i<q.length;i+=2)pl.push([q[i]/10,q[i+1]/10]);out.push(pl);if(out.length>900)break}return out;}
  // ---- main loop ----
  let autoIdx=1;const kmReduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
  const off=W.onUpdate(dt=>{
    if(run.phase==='done')return;dt=Math.min(dt,.1);
    if(W.setMode&&G.player.vehicle==null&&document.querySelector('canvas'))P.flight=false;
    run.t+=dt;
    if(!(quiet))run.minute=START_MIN+run.t*MIN_PER_S*60/60*1;
    const clockMin=quiet?START_MIN:START_MIN+run.t*MIN_PER_S*60/ (60/1)*1;
    const mins=quiet?START_MIN:START_MIN+run.t*MIN_PER_S;                    // run.t seconds → minutes
    const m=Math.floor(START_MIN+(quiet?0:run.t*MIN_PER_S*1));
    phone.setClock(fmt(START_MIN+(quiet?run.t*MIN_PER_S:run.t*MIN_PER_S)));
    const bat=quiet?19:Math.max(11,19-Math.min(4,run.t/10)-(run.calling?(run.t-run.answeredAt)*.03:0));if(run.calling&&!run.answeredAt)run.answeredAt=run.t;
    phone.setBattery(Math.round(bat),{charging:false});$('sv-batf').style.width=Math.max(8,bat/100*100*1.6)+'%';$('sv-batp').textContent=Math.round(bat)+'%';$('sv-bat').classList.toggle('low',bat<=20);
    const gd=Math.hypot(P.pos.x-GATE.x,P.pos.z-GATE.z);
    const nowMin=START_MIN+run.t*MIN_PER_S,left=Math.ceil(TRAIN_MIN-nowMin);
    const clk=$('sv-clk');if(quiet){clk.textContent=fmt(START_MIN);clk.className='clock';$('sv-dist').textContent=Math.round(gd)+' '+s().dist}else{clk.textContent=left>0?`${s().leaves} ${fmt(TRAIN_MIN)} · ${left} ${s().min}`:s().gone;clk.style.fontSize='18px';clk.className='clock'+(left<=4?' crit':left<=9?' warn':'');$('sv-dist').textContent=run.phase==='walk'?Math.round(gd)+' '+s().dist:''}
    {const show=started&&run.phase==='walk'&&!document.pointerLockElement&&!settings.autowalk&&!phone.isRaised;pill.textContent=s().lookPill;pill.classList.toggle('on',show)}
    if(run.t-run.lastPath>=.5){run.lastPath=run.t;run.path.push({x:+P.pos.x.toFixed(1),z:+P.pos.z.toFixed(1),t:Math.round(run.t)})}
    if(settings.autowalk&&run.phase==='walk'){const tg=ROUTE[Math.min(autoIdx,ROUTE.length-1)],dx=tg[0]-P.pos.x,dz=tg[1]-P.pos.z,dd=Math.hypot(dx,dz);if(dd<1.2){autoIdx++}else{const sp=5.2*dt;P.pos.x+=dx/dd*Math.min(sp,dd);P.pos.z+=dz/dd*Math.min(sp,dd);const ty=Math.atan2(-dx,-dz);let dy=ty-P.yaw;dy=Math.atan2(Math.sin(dy),Math.cos(dy));P.yaw+=dy*Math.min(1,dt*4);P.pitch+=(-.05-P.pitch)*Math.min(1,dt*3)}}
    if(run.phase==='walk'){
      if(!quiet&&gd<3.4){run.phase='gate';run.gateAt=run.t;gateParts.fail();flash.classList.remove('on');void flash.offsetWidth;flash.classList.add('on');log('pressure','e_gate');hint.classList.add('hide');showGate(true);}
      else if(quiet&&gd<9&&run.t>8){run.phase='gate';run.gateAt=run.t-1.5;}
    }
    if(run.phase==='gate'&&run.t-run.gateAt>(quiet?2.5:3.2)){showGate(false);ring();}
    if(run.phase==='ring'&&run.t-run.ringAt>22){decline();}
  });
  function showGate(on){const o=$('sv-o2'),c=$('sv-o1');if(on){c.textContent=s().gate;o.textContent=s().gateSub}}
  if(!settings.demo)setTimeout(()=>hint.classList.add('hide'),38000);
  window.SV={run,phone,get lang(){return lang},off};
}

function buildStation(THREE,scene,y0){
  const g=new THREE.Group();g.name='sv-station';
  const tile=(()=>{const c=document.createElement('canvas');c.width=c.height=256;const x=c.getContext('2d');x.fillStyle='#e9ece6';x.fillRect(0,0,256,256);x.strokeStyle='rgba(60,70,60,.35)';x.lineWidth=2;for(let i=0;i<=8;i++){x.beginPath();x.moveTo(0,i*32);x.lineTo(256,i*32);x.stroke()}for(let j=0;j<8;j++)for(let i=0;i<=4;i++){x.beginPath();const o=(j%2)*32;x.moveTo(i*64+o,j*32);x.lineTo(i*64+o,j*32+32);x.stroke()}
    const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(4,2);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=4;return t})();
  const M=(c,o={})=>new THREE.MeshStandardMaterial({color:c,roughness:.55,metalness:.05,...o});
  const box=(w,h,d,x,y,z,m)=>{const b=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),m);b.position.set(x,y0+y,z);b.castShadow=b.receiveShadow=true;g.add(b);return b};
  const wallM=M(0xffffff,{map:tile,roughness:.3});const dark=M(0x1b2128,{roughness:.4,metalness:.4});
  box(8,.06,9,129,.03,64.5,M(0x2b3138,{roughness:.25}));
  box(8,3.7,.3,129,1.85,60.15,wallM);box(.3,3.7,9,125.15,1.85,64.5,wallM);box(.3,3.7,9,132.85,1.85,64.5,wallM);
  box(8.7,.3,9.7,129,3.85,64.5,M(0x262c33,{roughness:.5,metalness:.3}));
  const glow=M(0xffffff,{emissive:0xeaf6ff,emissiveIntensity:1.3,roughness:1});
  for(const z of [62,65,68])box(5.6,.06,.4,129,3.66,z,glow);
  // stair void + warm glow
  box(2.6,2.7,.05,129,1.35,60.0,new THREE.MeshBasicMaterial({color:0x07090b}));
  box(2.2,.05,2,129,.08,60.9,new THREE.MeshBasicMaterial({color:0xffb467,transparent:true,opacity:.3,blending:THREE.AdditiveBlending,depthWrite:false}));
  // sign
  const sc=document.createElement('canvas');sc.width=1024;sc.height=200;const sx=sc.getContext('2d');sx.fillStyle='#0b2a4a';sx.fillRect(0,0,1024,200);sx.fillStyle='#fff';sx.fillRect(0,0,1024,12);sx.fillRect(0,188,1024,12);sx.fillStyle='#fff';sx.font='700 96px "Segoe UI",Arial,sans-serif';sx.textAlign='center';sx.fillText('TEMPLE',512,108);sx.font='500 34px "Segoe UI",Arial,sans-serif';sx.fillStyle='#cfe3f7';sx.fillText('STATION · LAST TRAINS 23:58',512,160);
  const st=new THREE.CanvasTexture(sc);st.colorSpace=THREE.SRGBColorSpace;const sign=new THREE.Mesh(new THREE.BoxGeometry(5.4,1.05,.18),[M(0x0b2a4a),M(0x0b2a4a),M(0x0b2a4a),M(0x0b2a4a),new THREE.MeshBasicMaterial({map:st,toneMapped:false}),M(0x0b2a4a)]);sign.position.set(129,y0+4.6,69.05);g.add(sign);
  // fare gates
  const disp=[];for(const x of [128.15,129.85]){box(.28,1.0,1.5,x,.5,65.5,M(0x39424c,{metalness:.6,roughness:.3}));box(.30,.05,1.5,x,1.02,65.5,dark);
    const pm=new THREE.MeshBasicMaterial({color:0x35d07f,toneMapped:false});const p=new THREE.Mesh(new THREE.PlaneGeometry(.2,.34),pm);p.position.set(x<129?x+.145:x-.145,y0+.88,64.9);p.rotation.y=x<129?Math.PI/2:-Math.PI/2;g.add(p);disp.push(pm)}
  const flap=new THREE.MeshBasicMaterial({color:0x35d07f,toneMapped:false,transparent:true,opacity:.9});const fl=new THREE.Mesh(new THREE.PlaneGeometry(1.2,.07),flap);fl.position.set(129,y0+.96,65.5);fl.rotation.x=Math.PI/2;g.add(fl);
  for(const [z,i] of [[62.5,5],[67,5]]){const l=new THREE.PointLight(0xe8f3ff,i,15,1.8);l.position.set(129,y0+3.2,z);g.add(l)}
  scene.add(g);
  const W=window.CityWorld;try{W.addSegment&&0}catch(_){}
  // invisible collision: walls + railings + closed gate
  try{const add=window.CityWorld.addSegment||null;if(add){add(125,60,133,60);add(125,60,125,69);add(133,60,133,69);add(125,65.5,128.0,65.5);add(130,65.5,133,65.5);add(128.01,65.5,129.99,65.5)}}catch(e){console.warn('collision',e)}
  return {fail(){for(const m of disp)m.color.set(0xff3b4a);flap.color.set(0xff3b4a);}};
}
