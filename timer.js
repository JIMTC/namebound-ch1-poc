'use strict'
// 遊玩計時：只存在玩家自己的瀏覽器，不上傳。回標題、切走畫面、超過三分鐘沒碰都停下來。
const SEGS=['窗邊漏水、貼畫紙','修電扇','煮飯、補草圖','四袋飲料','陽台桌椅','三碗飯到抓手','查飯、綁紅線、收碗','第二晚比對碗筷','走廊影子','樓梯間','騎樓','換座位試驗','午夜']
const newTm=part=>({all:0,read:0,seg:SEGS.map(()=>0),part:part?1:0})
function segOf(){
 const n=s.n,trip=s.x?.trip||0
 if(n<2)return n===1&&isDone('basin')&&isDone('paper')?1:0
 return n<4?2:n===4?3:n===5?4:n<11?5:n<15?6:n<17?7:n<19?8:n===19?(trip<3?9:trip<5?10:11):n<23?11:12}
const mmss=t=>{t=Math.round(t/1000);return (t/60|0)+' 分 '+String(t%60).padStart(2,'0')+' 秒'}
const IDLE=18e4
let tmAt=performance.now(),tmTouch=tmAt,tmSave=0
function tmTick(){
 const now=performance.now(),d=Math.min(now-tmAt,2000);tmAt=now
 if(home||!s?.tm||document.hidden||now-tmTouch>IDLE||s.n===END&&!s.q.length)return
 const t=s.tm;t.all+=d;t.seg[segOf()]+=d;if(s.q.length)t.read+=d
 if(now-tmSave>5000)tmKeep()}
function tmKeep(){tmSave=performance.now();if(!home&&s?.tm)try{localStorage.setItem(key,JSON.stringify(s))}catch{saved=false}}
setInterval(tmTick,500)
for(const k of ['pointerdown','keydown','wheel','touchmove'])addEventListener(k,()=>{tmTick();tmTouch=performance.now()},{capture:true,passive:true})
document.addEventListener('visibilitychange',()=>{if(document.hidden){const d=performance.now()-tmAt;if(!home&&s?.tm&&d<2000&&!(s.n===END&&!s.q.length)){s.tm.all+=d;s.tm.seg[segOf()]+=d;if(s.q.length)s.tm.read+=d}tmKeep()}tmAt=tmTouch=performance.now()})
addEventListener('pagehide',tmKeep)
const tmRows=()=>SEGS.map((v,i)=>[v,s.tm.seg[i]]).filter(v=>v[1]>=500)
const tmNote=()=>s.tm.part?'這份進度在加上計時以前就開始了，前面的時間沒有算到。':''
const timeBody=()=>'<p class="total">總時間　<b>'+mmss(s.tm.all)+'</b></p>'+p('看對話 '+mmss(s.tm.read)+'\n找東西和解謎 '+mmss(s.tm.all-s.tm.read))+(tmNote()?p(tmNote()):'')+'<ul class="facts times">'+tmRows().map(v=>'<li><span>'+v[0]+'</span><b>'+mmss(v[1])+'</b></li>').join('')+'</ul>'+btn('copytime','複製時間紀錄')
const timeText=()=>['《寄名》第一章遊玩時間','總時間 '+mmss(s.tm.all)+(s.n===END?'（已玩完）':'（還沒玩完）'),'看對話 '+mmss(s.tm.read)+'，找東西和解謎 '+mmss(s.tm.all-s.tm.read),...tmRows().map(v=>v[0]+'：'+mmss(v[1])),'查看提示 '+s.tips+' 次'+(s.flags.skipped?'，跳過換座位試驗':''),tmNote()].filter(Boolean).join('\n')
function copyTime(){
 const done=m=>{warning=m;render()},ok='已複製，可以直接貼給別人。',a=document.createElement('textarea')
 a.value=timeText();a.readOnly=true;a.style.cssText='position:fixed;top:0;opacity:0';document.body.append(a);a.select()
 let hit=false;try{hit=document.execCommand('copy')}catch{}
 a.remove();if(hit){warning=ok;return}
 (navigator.clipboard?.writeText(timeText())||Promise.reject()).then(()=>done(ok),()=>done('這個瀏覽器不能複製，請直接截圖。'))}
