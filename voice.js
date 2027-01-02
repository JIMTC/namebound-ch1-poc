'use strict'
// 人物配音：vo/ 內的錄音。只配已錄的句子，其餘照常只有字幕。翻到下一句就停，不等播完。
const VO={
 '以安：周聿舟，你又改我的圖。':'A01','以安：……聿舟？':['A10','X_g23'],'以安：你不要走！':'A14','以安：周聿舟。你看著我。':'A16','以安：我等你回來，才開飯的。':'A19',
 '聿舟：一杯少冰。一杯等妳喝完第一杯，冰就剛好化掉了。':'Z01','聿舟：妳退後一點。':'Z13','聿舟：以安，我不想再看一次。':'Z17','聿舟：我只是在想，今天要是我沒回來，妳是不是就能好好吃頓飯。':'Z20',
 '以安：對啊，你很佔位子。':'S01','聿舟：那擦掉我這張。':'S02','聿舟：不要吃！':'S03','以安：……我只是想看一下。':'S04','聿舟：我知道。':'S05','聿舟：再給我一點時間。':'S06','聿舟：她什麼都不知道。':'S07'}
// 同一句在別場也出現時，第二格限定只在那張圖播
const voOf=q=>{const v=q&&q[0]&&VO[q[0]+'：'+q[1]];return !v?'':Array.isArray(v)?(q[2]===v[1]?v[0]:''):v}
const voBuf={}
const voLoad=k=>voBuf[k]??=grab('vo/'+k+'.mp3').catch(()=>{delete voBuf[k];return null})
let voLine=null,voNode=null
function voStop(){if(!voNode)return;const {src,g}=voNode,t=sound.ctx.currentTime;voNode=null;g.gain.cancelScheduledValues(t);g.gain.setTargetAtTime(0,t,.02);src.stop(t+.15)}
function voice(){
 const line=!home&&s?.q[0]||null
 if(s?.mute)voStop()
 if(line===voLine||!sound)return
 voLine=line;voStop()
 for(const q of s?.q.slice(0,8)||[]){const k=voOf(q);if(k)voLoad(k)} // 先載後面幾句
 const k=!s?.mute&&voOf(line);if(!k)return
 const t0=performance.now()
 voLoad(k).then(b=>{
  if(!b||voLine!==line||s.mute||document.hidden||performance.now()-t0>1500)return
  const src=sound.ctx.createBufferSource(),g=sound.ctx.createGain();src.buffer=b;src.connect(g);g.connect(sound.out);src.start()
  const me=voNode={src,g,id:k};src.onended=()=>{if(voNode===me)voNode=null}})}
