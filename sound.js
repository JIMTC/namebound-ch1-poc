'use strict'
// 聲音：雨與 sfx/ 內的是真人錄音，其餘由程式即時合成。錄音載不到時改用同名合成音。
function makeSound(ctx){
 const out=ctx.createGain(),comp=ctx.createDynamicsCompressor(),bus=ctx.createGain(),rev=ctx.createConvolver(),wet=ctx.createGain()
 comp.threshold.value=-10;comp.ratio.value=6;comp.attack.value=.002
 out.connect(comp);comp.connect(ctx.destination);bus.connect(out);rev.connect(wet);wet.connect(bus);wet.gain.value=.5
 const white=ctx.createBuffer(1,ctx.sampleRate*2,ctx.sampleRate),w=white.getChannelData(0)
 for(let i=0;i<w.length;i++)w[i]=Math.random()*2-1
 const ir=ctx.createBuffer(2,ctx.sampleRate*2,ctx.sampleRate)
 for(let c=0;c<2;c++){const d=ir.getChannelData(c);for(let i=0;i<d.length;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/d.length,3.2)}
 rev.buffer=ir
 const now=()=>ctx.currentTime+.01
 let vol=1
 function env(peak,dur,at,attack,space){
  peak*=vol
  const g=ctx.createGain(),t=now()+at
  g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(peak,t+attack);g.gain.exponentialRampToValueAtTime(.0001,t+Math.max(dur,attack+.01))
  g.connect(bus);if(space){const r=ctx.createGain();r.gain.value=space;g.connect(r);r.connect(rev)}
  return g
 }
 // 雜訊短音：布、水、摩擦、脆響
 function hiss(peak,dur,freq,{at=0,attack=.004,type='bandpass',q=1,to=0,space=0}={}){
  const s=ctx.createBufferSource(),f=ctx.createBiquadFilter(),t=now()+at
  s.buffer=white;s.loop=true;f.type=type;f.Q.value=q;f.frequency.setValueAtTime(freq,t);if(to)f.frequency.exponentialRampToValueAtTime(to,t+dur)
  s.connect(f);f.connect(env(peak,dur,at,attack,space));s.start(t,Math.random());s.stop(t+dur+.05)
 }
 function tone(peak,dur,freq,{at=0,attack=.003,type='sine',to=0,space=0,lp=0,trem=0}={}){
  const o=ctx.createOscillator(),t=now()+at;let n=o
  o.type=type;o.frequency.setValueAtTime(freq,t);if(to)o.frequency.exponentialRampToValueAtTime(to,t+dur)
  if(lp){const f=ctx.createBiquadFilter();f.type='lowpass';f.frequency.value=lp;n.connect(f);n=f}
  if(trem){const g=ctx.createGain(),l=ctx.createOscillator(),d=ctx.createGain();g.gain.value=.6;d.gain.value=.4;l.frequency.value=trem;l.connect(d);d.connect(g.gain);l.start(t);l.stop(t+dur+.05);n.connect(g);n=g}
  n.connect(env(peak,dur,at,attack,space));o.start(t);o.stop(t+dur+.05)
 }
const heel=(v,at,space)=>{tone(v,.16,98,{at,to:52,space});hiss(v*.7,.07,620,{at,space});hiss(v*.25,.12,1700,{at:at+.09,space})}
 const boom=(p,at=0)=>{tone(p,1.5,120,{at,to:38,space:.3});tone(p*.5,.7,210,{at,to:70,type:'triangle'});hiss(p*.5,.25,300,{at,type:'lowpass'})}
 const china=(p,at=0,k=1)=>[1,2.32,3.9,5.6].forEach((m,i)=>tone(p/(i+1),.5/(i*.6+1),920*k*m,{at,space:.15}))
 const fx={
  click(){hiss(.5,.035,1900,{q:2});tone(.3,.05,310);hiss(.4,.04,1300,{at:.09,q:2});tone(.25,.06,220,{at:.09})},
  buzz(){for(const at of [0,.5]){tone(.16,.34,165,{at,attack:.02,type:'square',lp:500});hiss(.04,.34,400,{at,attack:.02})}},
  plug(){hiss(.35,.05,900,{q:1.5});tone(.3,.08,170);hiss(.1,.9,420,{at:.12,to:90,type:'lowpass'})},
  hum(){hiss(.12,1.6,120,{attack:.9,to:500,type:'lowpass'});tone(.1,1.6,96,{attack:.8,type:'triangle'})},
  latch(){for(const at of [0,.16]){hiss(.4,.04,3200,{at,q:4});tone(.16,.16,1750,{at});tone(.1,.12,2630,{at})}},
  lid(){hiss(.16,.5,700,{attack:.1,to:1500,q:7});tone(.05,.45,410,{attack:.1,to:620,type:'sawtooth',lp:1400});tone(.25,.12,190,{at:.5});hiss(.3,.05,1500,{at:.5})},
  tool(){tone(.14,.3,2100);tone(.1,.22,3260);hiss(.25,.03,2500,{q:2})},
  screw(){for(let i=0;i<5;i++){hiss(.2,.14,1100+i*130,{at:i*.2,attack:.04,q:5});tone(.05,.1,520+i*30,{at:i*.2,type:'sawtooth',lp:1500})}tone(.16,.3,2400,{at:1.1})},
  thread(){hiss(.1,.3,2600,{attack:.1,to:3900,q:2})},
  tight(){hiss(.13,.16,800,{attack:.03,q:6});tone(.1,.1,140)},
  pencil(){for(let i=0;i<5;i++)hiss(.09,.13,2900+Math.random()*900,{at:i*.16,attack:.03,q:1.5})},
  erase(){for(let i=0;i<4;i++)hiss(.1,.14,900,{at:i*.17,attack:.05,q:.9})},
  put(){tone(.18,.07,260);hiss(.14,.04,900)},
  rice(){for(let i=0;i<22;i++)hiss(.05+Math.random()*.06,.03,3000+Math.random()*3000,{at:Math.random()*.55,q:3})},
  cook(){hiss(.4,.04,1500,{q:2});tone(.3,.07,240);tone(.1,.5,1320,{at:.1})},
  hot(){hiss(.13,.2,5200,{attack:.02,type:'highpass'});china(.05,.02)},
  bowl(){china(.13);tone(.16,.07,240)},
  stick(){tone(.14,.05,1150,{type:'triangle'});tone(.12,.05,980,{at:.07,type:'triangle'})},
  pour(){hiss(.14,1.1,1000,{attack:.2,to:1700,q:.8});china(.04,1)},
  cloth(){hiss(.22,.28,1700,{attack:.05,to:700,q:.7})},
  curtain(){hiss(.2,.75,1300,{attack:.18,to:2300,q:.6});for(let i=0;i<7;i++)tone(.03,.05,2600+i*90,{at:i*.09})},
  lamp(){hiss(.5,.03,2300,{q:2});tone(.25,.04,400)},
  chair(){for(let i=0;i<9;i++)tone(.1,.1,150+Math.random()*50,{at:i*.075,attack:.02,type:'sawtooth',lp:900});hiss(.15,.72,480,{attack:.08,q:2.5});tone(.25,.1,110,{at:.78})},
  slippers(){for(let i=0;i<5;i++){hiss(.06+i*.025,.16,620,{at:i*.46,attack:.05,q:.8});tone(.05+i*.03,.08,105,{at:i*.46+.1})}},
  step(){tone(.2,.1,95);hiss(.08,.1,500)},
  // 抓腕：衣袖一聲，心口一沉
  grab(){hiss(.5,.2,1900,{attack:.01,to:600,q:.6});tone(.5,.3,150,{at:.07,to:60});hiss(.3,.06,700,{at:.07});[233,247,349].forEach(f=>tone(.05,1.7,f,{at:.08,attack:.05,type:'sawtooth',lp:1300,space:.6}));for(const at of [.75,.95,1.75,1.95])tone(.32,.18,82,{at,to:52})},
  // 多出一副：很輕，像聽錯
  odd(){[196,207.6].forEach(f=>tone(.1,2.8,f,{attack:.7,space:.7}));tone(.035,2.4,1244,{at:.3,attack:.8,space:.9})},
  // 不該在的東西出現
  dread(){boom(.45);[146.8,155.6,220,233].forEach((f,i)=>tone(.075,3.6,f,{attack:.5+i*.12,to:f*1.03,type:'sawtooth',lp:1100,space:.7,trem:5}));tone(.05,3,1480,{at:.4,attack:.9,to:1397,space:1})},
  // 影子站起來
  rise(){boom(.85);[220,233,311,330,466,494].forEach((f,i)=>tone(.085,3.3,f,{attack:.05+i*.05,to:f*1.19,type:'sawtooth',lp:2600,space:.6,trem:9+i}));hiss(.13,2.4,700,{attack:.9,to:3800,q:1.4,space:.6});boom(.5,1.5)},
  // 影子用：骨節、心跳、貼近耳邊的吸氣、拖行、低語、尖叫、耳鳴
  crack(){const n=5+Math.random()*4|0;for(let i=0;i<n;i++){const at=i*.021+Math.random()*.02;hiss(.95,.014,1500+Math.random()*2600,{at,attack:.001,q:1.6,space:.25});tone(.28,.03,260+Math.random()*160,{at,type:'triangle'})}tone(.3,.09,130,{to:70})},
  heart(){for(const t of [0,.95,1.8,2.55])for(const [d,p] of [[0,.6],[.2,.42]]){tone(p,.2,105,{at:t+d,to:48});tone(p*.5,.1,190,{at:t+d,to:90,type:'triangle'})}},
  breath(){hiss(.34,1.1,900,{attack:.85,to:2300,q:2.2,space:.3});hiss(.26,1.3,1700,{at:1.35,attack:.12,to:520,q:2.4,space:.4});for(let i=0;i<9;i++)tone(.05,.05,88+Math.random()*14,{at:1.45+i*.1,type:'sawtooth',lp:900})},
  drag(){hiss(.42,.62,420,{attack:.12,to:760,q:3});for(let i=0;i<10;i++)tone(.09,.07,74+Math.random()*26,{at:i*.055,type:'sawtooth',lp:800});boom(.45,.05)},
  whisper(){for(let v=0;v<3;v++)for(let i=0;i<5;i++)hiss(.17,.075+Math.random()*.06,1300+Math.random()*2600,{at:v*.05+i*.125+Math.random()*.04,attack:.02,q:4,space:.5})},
  scream(){boom(1.1);hiss(.8,.85,2600,{attack:.005,to:4600,q:.7,space:.5});[740,786,1108,1175,1480,1568].forEach((f,i)=>tone(.13,1.15,f*.72,{attack:.012,to:f*(1.28+i*.02),type:'sawtooth',lp:5600,space:.7,trem:23+i*3}));[92.5,98].forEach(f=>tone(.22,1,f,{attack:.01,type:'sawtooth',lp:900}));boom(.9,.2)},
  after(){tone(.05,4.5,3120,{attack:.15});tone(.03,4.5,3310,{attack:.2});tone(.1,4,58,{attack:.8,type:'triangle',space:.3});hiss(.13,1.6,620,{at:.7,attack:.9,to:380,q:3,space:.5})},
  // 抬手學人：手臂一節一節抬，最後歪頭
  mimic(){boom(.4);for(const ms of [900,1300,1700,2100,2900])later(ms,'crack');later(3000,'breath')},
  neck(){tone(.07,2.6,61,{attack:.5,type:'sawtooth',lp:500,trem:7});for(const ms of [650,800,960])later(ms,'crack');later(1150,'whisper')},
  // 樓梯間：沒電還在響的收音機、鎖頭落地、一層層下來的腳步
  radio(){hiss(.3,1.9,2100,{attack:.1,to:1500,q:.9});for(let i=0;i<16;i++)tone(.045+Math.random()*.05,.06+Math.random()*.1,330+Math.random()*420,{at:.25+i*.095,attack:.01,type:'sawtooth',lp:1500});for(let i=0;i<6;i++)hiss(.35,.03,4200,{at:Math.random()*1.8,attack:.001})},
  unscrew(){for(let i=0;i<6;i++){hiss(.22,.13,1500-i*90,{at:.45+i*.2,attack:.03,q:5});tone(.05,.09,640-i*25,{at:.45+i*.2,type:'sawtooth',lp:1600})}tone(.14,.25,2500,{at:1.75});tone(.08,.2,3300,{at:1.85})},
  flour(){for(let i=0;i<9;i++)hiss(.07+Math.random()*.05,.11,3600+Math.random()*1500,{at:.3+i*.11,attack:.03,q:.8})},
  press(){hiss(.3,.5,520,{at:.9,attack:.12,to:260,q:1.2});tone(.22,.5,88,{at:.9,attack:.06,to:52});hiss(.26,.42,700,{at:1.45,attack:.1,to:300,q:1.2})},
  torch(){for(const at of [.35,.6]){tone(.16,.08,420,{at});hiss(.2,.05,1500,{at,q:3})}for(let i=0;i<4;i++)hiss(.13,.07,2400,{at:.85+i*.09,q:5});hiss(.5,.03,2300,{at:1.3,q:2});tone(.25,.04,400,{at:1.3})},
  roll(){for(let i=0;i<9;i++){tone(.16,.09,130+Math.random()*40,{at:i*.14,type:'triangle'});hiss(.13,.11,520,{at:i*.14,attack:.03})}tone(.2,.12,210,{at:1.3})},
  wire(){for(let i=0;i<9;i++)tone(.05,.16,900+i*170+Math.random()*80,{at:i*.16,attack:.04,to:1250+i*190,type:'sawtooth',lp:3200});hiss(.1,.7,3400,{attack:.2,to:4600,q:5});tone(.12,.3,1900,{at:1.5})},
  clank(){for(const [at,v] of [[0,1],[.21,.45],[.33,.2]]){tone(.2*v,.5,1240,{at,type:'triangle',space:.8});tone(.14*v,.7,1873,{at,space:.8});tone(.4*v,.18,120,{at,to:60,space:.5});hiss(.3*v,.05,2600,{at,space:.6})}},
  foot1(){for(const at of [0,.85,1.7])heel(.16,at,.9)},
  foot2(){[0,.62,1.14,1.56,1.9,2.18,2.42,2.64].forEach((at,i)=>heel(.16+i*.06,at,.9-i*.06))},
  foot3(){heel(.95,.25,.3);tone(.08,2.2,58,{at:.5,attack:.5,type:'sawtooth',lp:420,trem:6})},
  // 踩到塑膠袋：一大把碎脆聲，再慢慢彈回
  bag(){for(let i=0;i<70;i++){const x=Math.pow(Math.random(),1.7);hiss((.5+Math.random()*.5)*(1-x*.72),.012+Math.random()*.035,2400+Math.random()*5200,{at:x*1.15,attack:.001,q:1+Math.random()*3})}hiss(.35,.3,4200,{attack:.012,type:'highpass'});tone(.2,.09,95)},
  // 他回頭
  turn(){boom(1);hiss(.6,.5,3200,{type:'highpass',space:.6});[587,622,831,880,1245,1319].forEach((f,i)=>tone(.11,2.4,f,{attack:.006,to:f*(i%2?1.06:.95),type:'sawtooth',lp:5200,space:.6,trem:13+i}));[73,77.8,110].forEach(f=>tone(.16,2.6,f,{attack:.02,type:'sawtooth',lp:700,space:.3}));boom(.6,.42)},
  cut(){const g=bus.gain,t=ctx.currentTime;g.cancelScheduledValues(t);g.setValueAtTime(g.value,t);g.linearRampToValueAtTime(0,t+.04);g.setValueAtTime(0,t+4);g.linearRampToValueAtTime(1,t+4.1)}
 }
 // 生活聲整體拉高，讓手機喇叭也聽得到；驚嚇音維持原設計
 const LOUD={unscrew:1.2,torch:1.2,roll:1.3,wire:1.2,radio:1.3,clank:1.2,foot1:1.4,foot2:1.2,foot3:1.1,crack:1.1,heart:1.2,breath:1.3,drag:1.2,whisper:1.4,scream:1,after:1,mimic:1,neck:1.2,grab:1.2,dread:1.3,rise:1,turn:1,odd:1,cut:1,bag:1.9,buzz:1.6,lid:1.8,latch:1.8,hum:1.6,chair:1.9,click:2}
 for(const k in fx){const f=fx[k];fx[k]=()=>{vol=LOUD[k]||3.2;f();vol=1}}
 // 持續的底聲，只有音量會變
 function bed(src,type,freq){const f=ctx.createBiquadFilter(),g=ctx.createGain();f.type=type;f.frequency.value=freq;g.gain.value=0;src.connect(f);f.connect(g);g.connect(out);return{f,g,v:-1,
  set(v,cut,time=1.2){if(cut)this.f.frequency.setTargetAtTime(cut,ctx.currentTime,time/3);if(v===this.v)return;this.v=v;this.g.gain.cancelScheduledValues(ctx.currentTime);this.g.gain.setTargetAtTime(v,ctx.currentTime,time/3)}}}
 const noise=()=>{const s=ctx.createBufferSource();s.buffer=white;s.loop=true;s.start();return s}
 const mix=ctx.createGain(),rain=bed(mix,'lowpass',900),fan=bed(noise(),'lowpass',330)
 const dark=ctx.createGain(),tension=bed(dark,'lowpass',950)
 for(const [f,v] of [[73.4,.5],[77.8,.4],[110,.3],[146.8,.26],[220.6,.2],[233.1,.13]]){const o=ctx.createOscillator(),g=ctx.createGain(),l=ctx.createOscillator(),d=ctx.createGain();o.type='sawtooth';o.frequency.value=f;g.gain.value=v;l.frequency.value=.07+Math.random()*.12;d.gain.value=v*.5;l.connect(d);d.connect(g.gain);o.connect(g);g.connect(dark);o.start();l.start()}
 return{ctx,out,fx,rain,fan,tension,
  feed(buffer){const s=ctx.createBufferSource();s.buffer=buffer;s.loop=true;s.connect(mix);s.start()},
  once(buffer){const s=ctx.createBufferSource(),g=ctx.createGain();s.buffer=buffer;g.gain.value=.8;s.connect(g);g.connect(bus);s.start()}}
}
let sound=null
const takes={},TAKES=['knock','latch','lid','bowl','put','stick','cloth','thread','tool','chair','crack1','crack2','crack3','crack4','heart','breath','drag','whisper','scream'] // 真人錄音，sfx/ 內同名檔
const grab=f=>fetch(f).then(r=>r.ok?r.arrayBuffer():Promise.reject()).then(b=>sound.ctx.decodeAudioData(b))
function wake(){
 const C=window.AudioContext||window.webkitAudioContext
 if(!C)return
 if(!sound)try{
  sound=makeSound(new C())
  grab('rain.wav').then(b=>sound.feed(b),()=>{}) // 載不到就沒有雨聲，不拿雜訊代替
  for(const k of TAKES)grab('sfx/'+k+'.wav').then(b=>takes[k]=b,()=>{})
 }catch{sound=null;return}
 if(sound.ctx.state!=='running'&&!document.hidden)sound.ctx.resume().catch(()=>{})
}
// 畫面還停在同一張才響，玩家點過去就算了
const later=(ms,k)=>{const pic=s.q[0]?.[2];setTimeout(()=>s?.q[0]?.[2]===pic&&sfx(k),ms)}
function sfx(k){
 if(!sound||s?.mute)return
 const real=takes[k==='crack'?'crack'+(1+Math.random()*4|0):k]
 if(real)return sound.once(real)
 if(k==='knock')k='step'
 sound.fx[k]?.()
}
// 雨聲整章只有一軌，從不重播，只隨門窗遠近變大小和變悶：[音量, 悶的程度]
const RAIN={3:[.036,1800],0:[.026,1100],1:[.022,1000],2:[.007,700],4:[.012,600],5:[.009,600],6:[.014,700],7:[.055,3200]}
function rainAt(){
 const {n,r,q,flags}=s,pic=q[0]?.[2]||''
 if(n>=END-1)return [0,500,pic==='BLACK'?.05:3] // 只有結尾切黑才全靜，中間的黑畫面雨照下
 let [v,cut]=RAIN[r],t=3
 if(flags.mom)v*=.75 // 臉盆墊了毛巾
 if(n>=15)v*=.65 // 第二天雨小了
 if(n>=23)v*=.7
 if(n===24){v*=.25;t=8} // 午夜對空椅說話，雨慢慢退
 if(/^CG001/.test(pic)){v*=.5;t=.3} // 抓腕，背景退讓
 if(n===19&&/^(X_hall_top|CG026)/.test(pic)){v*=.15;t=2} // 影子站起，雨遠了
 return [v,cut,t]
}
function ambience(){
 if(!sound)return
 const {n,r,mute,q,fan}=s||{},off=home||mute||document.hidden
 sound.out.gain.setTargetAtTime(off?0:1,sound.ctx.currentTime,.05)
 if(off)return
 sound.rain.set(...rainAt())
 sound.fan.set(n===1&&fan===0&&r===0?.045:0,0,.5)
 const black=q[0]?.[2]==='BLACK',t=black||n===END?0:n>=24?.085:n===23?(r===1?.07:.035):n===18||s.x?.trip>0&&s.x.trip<5?.06:n===10?.035:0
 sound.tension.set(t,0,black||n===END?.05:2.5)
}
document.addEventListener('visibilitychange',()=>{if(sound){document.hidden?sound.ctx.suspend():sound.ctx.resume();ambience()}})
