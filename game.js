'use strict'
const game=document.querySelector('#game')
const rooms=['客廳','餐廳','廚房','臥室','走廊','玄關'], paths=[[4,1,5],[0,2],[1],[4],[3,0],[0]]
const items={2:['紅棉線','THR','從扇軸上拆下來的。褪了色，兩頭都打了結。用來綁東西剛好。'],4:['木筷','STK','多出來的那雙。跟家裡其他筷子長得一模一樣。'],5:['綁了紅線的筷子','STR','紅線繞了三圈，打了死結。這樣就不會跟別雙弄混。'],1:['十字起子','OBJ011','握把沾著乾掉的白漆。十字頭，剛好能拆小螺絲。'],3:['青魚碗','OBJ013','碗足有一道缺口。青魚的尾巴，剛好斷在那裡。']}
// 每一步：[時間, 目標（只在「提示」裡出現）, 第一層提示, 第二層提示]
const steps=[
['18:02','回聿舟的訊息','手機在書桌上。','點臥室左邊亮著的手機。'],
['18:06','找出客廳喀噠聲的來源','聲音跟風向有關。軸心要是纏了東西，看線頭垂在哪一邊。','拔掉插頭，用紅箱裡的十字起子拆網罩。線頭垂左邊就往左轉，垂右邊就往右轉。'],
['18:12','準備兩人份的晚飯','米要煮幾杯，冰箱上的便條寫得很清楚。','一個人一杯。明天不帶便當，所以是兩杯。'],
['18:20','把草圖補完','圖紙跟著以安到了廚房。','點電鍋旁的圖紙和鉛筆。'],
['18:39','去應門','有人敲門。','從客廳往玄關，點大門。'],
['18:41','讓陽台的門打得開','兩張椅子都想留下來。那能變的是什麼？','先把桌子擦小。桌子放在離門最遠的地方，兩張椅子都貼著桌子，讓開虛線。'],
['18:43','看看桌上的碗','飯剛盛好。','左、中、右三只碗都碰碰看。'],
['18:45','把湯端上桌','湯還在爐子上。','到廚房，點爐上的湯鍋。'],
['18:46','把湯端上桌','隔熱墊旁邊還有空位。','端著湯回餐廳，點桌面。'],
['18:47','再看看桌上的碗','端湯前後，有些東西變了，有些沒有。','把三只碗再各碰一次。'],
['18:48','看清楚中間那碗飯','比一比端湯前後。哪一碗沒有變？','用筷子碰中間那碗。'],
['19:18','收拾餐桌','有一碗飯沒人動過。','點餐桌中間那碗飯。'],
['19:21','把碗洗好','水槽裡還剩最後一只碗。','點廚房的水槽。'],
['19:24','把這副碗筷做個記號，分開放','筷子每雙都一樣。手邊有什麼能綁上去？','點紅棉線，再點木筷，綁在一起。然後把筷子和青魚碗分別放進上方櫥櫃。'],
['23:40','休息','今天先到這裡。','點臥室的床。'],
['翌日 18:50','準備開飯','電鍋蓋沒蓋好。','在廚房，點電鍋。'],
['18:54','桌上這副，是昨晚那副嗎','碗要比，筷子也要比。昨晚做過記號。','打開上櫃，看碗和筷子。再回餐廳看桌上留下的那雙筷子。'],
['18:58','跟上聿舟的視線','他剛才一直看著走廊。','從客廳往走廊。'],
['19:05','看清楚牆上的影子','先弄清楚哪兩道影子是自己的，再看是什麼東西投出來的。','立燈亮著時，請兩個人各抬一次手。再換燈、拉窗簾、搬椅子，最後看那道影子。'],
['19:20','回到桌邊','以安想再擺一次碗筷。','點餐廳的桌面。'],
['19:26','找出多一副碗筷的條件','每次只換一件事。','同座位同餐具換人。再讓聿舟換座位、換餐具各一次。'],
['19:50','留住他','他還站在門邊。','點餐桌右邊那張椅子。'],
['23:16','休息','明天再說吧。','點臥室的床。'],
['02:14','聿舟去哪了','門縫裡有光。','經過走廊和客廳，到餐廳。點那張空椅。'],
['02:14','看清楚桌上','空椅前面，放著什麼？','點桌上那截紅色的東西。'],
['02:14','靠近一點','他還沒發現以安。','點畫面中央。'],
['02:15','第三位客人','','']]
const A='以安',Y='聿舟',key='nb-ch1-3',END=26
const BOWLS='BG001+OBJ003+OBJ004+OBJ001+OBJ002'
const T={two:'BG001+OBJ004+OBJ001+OBJ002+FX001+FX003',three:BOWLS+'+FX001+FX002+FX003',soup:BOWLS+'+OBJ005+FX002',done:'BG001+OBJ003+OBJ008',next:'BG001+OBJ006+OBJ001+OBJ002'}
let s,home=true,panel='',view='',warning='',saved=true
try{s=JSON.parse(localStorage.getItem(key))}catch{saved=false}
const people=[A,Y],seats=['靠窗','靠門'],sets=['白瓷碗','淺褐陶碗'],sides=['左邊的碗','中間的碗','右邊的碗']

// 劇本：#圖片　@表情　!音效（跟著下一句）　（動作）　人名：台詞
function play(text){
 let pic='',face='',cue=''
 for(const l of text.trim().split('\n').map(v=>v.trim())){
  if(!l)continue
  if(l[0]==='#'){pic=l.slice(1);face='';continue}
  if(l[0]==='@'){face=l.slice(1);continue}
  if(l[0]==='!'){cue=l.slice(1);continue}
  const i=l[0]==='（'||l[0]==='〔'?-1:l.indexOf('：')
  s.q.push([i<0?'':l.slice(0,i),l.slice(i+1),pic,face,cue]);cue=''
 }
}
function next(note){if(note)s.notes.push(note);s.n++;s.level=0;s.sel=0;panel='';view=''}
function fail(msg){warning=msg;s.miss++;sfx('tight')}
function start(){
 s={n:0,r:3,q:[],inv:[],sel:0,notes:[],flags:{},fan:0,box:0,cups:0,temp:[0,0],light:0,who:0,seat:0,set:0,tests:[],wind:[0,1,1,0],plan:{t:[2,1],a:[1,1],y:[2,0],small:0,pick:''},rot:5,raise:0,ev:0,tips:0,level:0,miss:0,mute:s?.mute||false,guide:false}
 home=false;panel='';view=''
 play(`#CG010
（雨從遮雨棚破洞滴下來。三樓有人拿臉盆去接。）
#CG011
（林以安把一張房仲廣告翻到背面，補完陽台的欄杆。圓桌外面多了一個鉛筆畫的方框。）
以安：周聿舟，你又改我的圖。
#
!buzz
（手機亮了。）`)
}
const btn=(id,label,cl='',off)=>'<button data-do="'+id+'" class="'+cl+'"'+(off?' disabled':'')+'>'+label+'</button>'
const row=(...a)=>'<div class="row">'+a.join('')+'</div>'
const p=t=>'<p>'+t+'</p>'
const GLYPH={STK:()=>sticks(),STR:()=>sticks(1),TH1:()=>thread(47,35.3,1.5,18),TH2:()=>thread(50,28.6,1.5,4),TH3:()=>thread(60,44.6,1.15,-4,1),TS:()=>'<svg viewBox="0 0 900 1600"><g stroke-linecap="round"><path d="M364 756 540 747M372 772 548 758" stroke="#120a06" stroke-width="13"/><path d="M364 753 540 744M372 769 548 755" stroke="#8a5836" stroke-width="7"/></g></svg>',THR:()=>'<svg viewBox="0 0 100 100" fill="none" stroke="#cf473c" stroke-width="5" stroke-linecap="round"><ellipse cx="44" cy="44" rx="26" ry="20"/><ellipse cx="56" cy="54" rx="25" ry="20" stroke="#a8322b"/><path d="M20 52q-8 16 2 30M80 46q12-10 8-26"/><circle cx="22" cy="83" r="3"/><circle cx="88" cy="19" r="3"/></svg>'}
const sticks=m=>'<svg viewBox="0 0 100 100"><g stroke-linecap="round" stroke-width="5"><path d="M16 82 78 12M28 88 88 20" stroke="#1d100a" stroke-width="7"/><path d="M16 82 78 12M28 88 88 20" stroke="#6b3c22"/></g>'+(m?'<path d="M38 50 56 66M41 46 59 62M44 42 62 58M56 64q8 14-2 24M58 62q16 6 18 20" fill="none" stroke="#a8322b" stroke-width="4" stroke-linecap="round"/>':'')+'</svg>'
const thread=(x,y,k,r,loose)=>'<svg viewBox="0 0 900 1600"><g transform="translate('+x*9+' '+y*16+') rotate('+r+') scale('+k+')" fill="none" stroke-linecap="round"><g stroke="#2a0a08" stroke-width="6" opacity=".6" transform="translate(1 3)">'+thr(loose)+'</g><g stroke="#b23a31" stroke-width="3.4">'+thr(loose)+'</g></g></svg>'
const thr=l=>l?'<path d="M-34 6q12-20 30-8t30-4q14-10 22 2M-34 6l-5-4M48-4l5 5"/>':'<path d="M-6-9v18M0-9v18M6-9v18M6 8q6 10 1 20M0 9q-8 8-5 18"/>'
const src=k=>'art/'+k+'.webp'
const art=k=>GLYPH[k]?GLYPH[k]():'<img alt="" draggable="false" src="'+src(k)+'">'
const layers=v=>v.split('+').filter(Boolean).map(k=>k.startsWith('SK')?sketch(+k[2]):art(k)).join('')
function hit(id,label,x,y,w,h,inner=''){return '<button class="hit" aria-label="'+label+'" data-do="'+id+'" style="left:'+x+'%;top:'+y+'%;width:'+w+'%;height:'+h+'%">'+inner+'</button>'}
// 草圖：補了兩張椅子，門會撞到
function sketch(){
 const chair=(x,y,r)=>'<g transform="translate('+x+' '+y+') rotate('+r+')"><path d="M-17-13h34v26h-34zM-19-19h38"/></g>'
 return '<svg class="sketch" viewBox="0 0 360 640" aria-hidden="true"><rect width="360" height="640" fill="#1d1510"/><g transform="rotate(-3 180 270)"><rect x="28" y="92" width="304" height="372" fill="#d9ccb0"/><g stroke="#a89a7f" opacity=".35"><path d="M52 118h120M52 130h180M52 142h150M230 440h80M210 428h100"/></g><g fill="none" stroke="#4a443d" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M58 170h244v232h-244zM66 178h228M58 178v-8"/>'+Array.from({length:15},(_,i)=>'<path d="M'+(68+i*16)+' 170v10"/>').join('')+'<path d="M58 302v84h84" stroke-width="3"/><path d="M58 302a84 84 0 0 1 84 84" stroke-dasharray="5 6"/>'+'<path d="M132 226h102v102h-102z"/><circle cx="183" cy="277" r="38"/>'+chair(118,318,-55)+chair(256,262,90)+'</g></g></svg>'
}
function hall(arm=''){
 const {n,light}=s
 if(n!==18)return n>18?'X_hall_top+X_curtain':'BG006'
 return (light&1?'X_hall_top+X_pair_short':'X_hall_lamp+X_pair_long'+arm)+(light&2?'+X_curtain':'+FX014')+'+X_sit'+(light&4?'':(light&1?'+FX013':'+FX012')+'+OBJ015')
}
function scene(){
 const {n,r,flags,fan,box,light}=s
 let pic,a=''
 if(view==='fan'){
  pic=['CG015','CG016','CG017','CG018','X_fan_locked','CG031'][fan]
  if(fan===0)a=hit('guard','電扇網罩',52,31,68,40)+hit('plug','插頭',8,68,20,14)
  if(fan===1)a=hit('guard','電扇網罩',52,31,68,40)
  if(fan===2)a=hit('thread','扇軸',52,31,40,22)
  if(fan===3)a=hit('lock','拆下的網罩',19,55,32,32)
  if(fan===4)a=hit('plug','插頭',18,77,34,12)
 }else if(view==='box'){
  pic=['CG013','CG014','BG007+X_driver','BG007'][box]
  if(box===0)a=hit('latch','扣環',50,60,90,20)
  if(box===1)a=hit('lid','箱蓋',50,47,92,34)
  if(box===2)a=hit('driver','十字起子',66,59,26,20)
 }else if(view==='cab'){
  pic='BG008+X_shelf_bowl+TH1';a=hit('notch','最上層的碗',33,35,22,17)+hit('tied','碗旁邊的筷子',54,37,24,12)
 }else if(r===0){
  pic='BG003'+(box>1&&fan<4?'+OBJ021':'')
  if(n===1)a+=hit('fan','電扇',18,42,24,40)
  if(n===1&&box<3)a+=hit('box','工具箱',82,53,26,14)
  if(n<21&&!flags['tv'+(n>=17)])a+=hit('tv','電視',88,30,24,17)
 }else if(r===1){
  pic=n<6?'BG001':n<9?T.three:n<11?T.soup:n===11?T.done:n<15?'BG001':n===16?T.next+'+TS':n<20?T.next:n<23?'BG001':n===23?'BG010':'CG028'+(n===24?'+TH3':'')
  if(n===5||n===8||n===19||n===20)a+=hit('table','餐桌',50,56,92,26)
  if(n===6||n===9)for(const i of [0,1,2])a+=hit('feel'+i,sides[i],[20,50,80][i],[55.5,44,55.5][i],24,11)
  if(n===10)for(const i of [0,1,2])a+=hit('chop'+i,sides[i],[20,50,80][i],[55.5,44,55.5][i],24,11)
  if(n===11)a+=hit('mid','中間的碗',50,44,30,12)
  if(n===16)a+=hit('sticks','桌上多出來的筷子',50,47.3,30,8)
  if(n===21)a+=hit('chair','右邊的椅子',91,48,20,20)
  if(n===23)a+=hit('door2','空椅',44,48,70,40)
  if(n===24)a+=hit('found','空椅前的桌面',59,45,34,14)
  if(n===25)a+=hit('step','往前一步',44,52,80,50)
  if(n<20&&!flags.rain)a+=hit('window','窗戶',27,22,36,30)
 }else if(r===2){
  pic='BG005'+(n>=8?'+OBJ023':'')+(n>=3?'+OBJ025':'')+(n===16?'+OBJ022':'')
  if(n===2||n===15)a+=hit('cook','電鍋',9,50,22,16)
  if(n===2)a+=hit('memo','冰箱上的便條',88,36,20,16)
  if(n===3)a+=hit('pencil','圖紙和鉛筆',27,57.5,19,7,'<span class="paper"></span>')
  if(n===7)a+=hit('pot','湯鍋',66,48,16,10)
  if(n===12)a+=hit('sink','水槽',43,53,30,10)
  if(n===13||n===16)a+=hit('cab','櫥櫃',44,20,36,27)
 }else if(r===3){
  pic=n>=23?'BG009':'BG002'+(n?'+OBJ024':'')
  if(!n||n===14&&!flags.mom||n>0&&n<4&&!flags.shop)a+=hit('phone','手機',22,58,18,7)
  if(n===14||n===22)a+=hit('bed','床',73,66,52,34)
  if(n<3&&!flags.desk)a+=hit('desk','畫紙',13,64,24,8)
 }else if(r===4){
  pic=hall()
  if(n===18){
   a+=hit('shadow','牆上的影子',55,46,18,24)
   a+=hit('light0','立燈',67,42,12,13)+hit('light1','窗戶',83,37,20,36)
   if(!(light&4))a+=hit('light2','椅子',67,62,20,17)
  }
 }else{
  pic='BG004'
  if(n===4)a+=hit('door','大門',38,49,34,50)
  if(n<21&&!flags.shoes)a+=hit('shoes','拖鞋',67,79,28,10)
 }
 const dark=n>=23&&r!==1&&r!==3
 return '<div class="room'+(dark?' night':'')+(s.guide?' guides':'')+'">'+layers(pic)+a+'</div>'+(r===4&&n===18?'<div class="acts">'+btn('raise0','以安抬手')+btn('raise1','請聿舟抬手')+'</div>':'')
}
function render(){
 const cue=!home&&s.q[0]?.[4]
 if(cue)s.q[0][4]=''
 if(!home)try{localStorage.setItem(key,JSON.stringify(s))}catch{saved=false}
 let html=''
 if(home)html='<div class="title"><div class="mast"><small>ＮＡＭＥＢＯＵＮＤ</small><h1>寄名</h1><span class="seal">壹</span><p class="sub">多一副碗筷</p></div><div class="titlebar"><p>第一章　・　第三位客人</p>'+btn(s?'resume':'start',s?(s.n===END&&!s.q.length?'章末紀錄':'繼續遊戲'):'開始遊戲','main')+row(s?btn('reset','重新開始','quiet'):'',btn('credits','製作與授權','quiet'))+'</div></div>'
 else{
  const {n,r,q,inv,sel}=s
  html='<header>'+btn('menu','☰ 選單')+'<b>'+rooms[r]+'</b><span>'+steps[n][0]+'</span>'+btn('notes','筆記')+btn('hint','提示')+'</header><div class="play">'+scene()+'<nav>'+(view?btn('back','‹ 返回'):paths[r].map((v,i)=>btn('go'+v,(i?'':'‹ ')+rooms[v]+(i?' ›':''))).join(''))+'</nav></div>'+(saved?'':'<div class="task"><b>未存檔</b>此瀏覽器無法儲存進度。</div>')+'<footer>'
  for(let i=0;i<5;i++)html+=inv[i]?btn('pick'+inv[i],'<span class="item">'+art(items[inv[i]][1])+'</span><span class="sr">'+items[inv[i]][0]+'</span>','slot'+(inv[i]===sel?' chosen':'')):'<span class="slot"></span>'
  html+=btn(sel?'inspect':'help',sel?'查看'+items[sel][0]:'玩法','quiet')+'</footer>'
  if(q.length){
   const [who,line,pic,face]=q[0]
   html+=btn('talk',(pic==='BLACK'?'<span class="still"></span>':pic?'<span class="still'+(face?' dim':'')+(cue==='turn'||cue==='rise'||cue==='grab'?' '+cue:'')+'">'+layers(pic)+'</span>':'')+(face?'<img class="face f'+face+'" alt="" src="'+src('CG'+face)+'">':'')+'<span class="line'+(who?'':' thought')+'">'+(who?'<b>'+who+'</b>':'')+line+'<i>▼</i></span>','speech'+(pic?' film':''))
   q.slice(1,4).forEach(v=>{v[2].split('+').forEach(load);v[3]&&load('CG'+v[3])})
  }else if(n===END&&!panel)panel='end'
 }
 game.innerHTML=html+(panel?modal():'')
 if(cue)sfx(cue)
}
const loaded={}
function load(k){if(k&&k!=='BLACK'&&!k.startsWith('SK')&&!GLYPH[k]&&!loaded[k]){loaded[k]=new Image;loaded[k].src=src(k)}}
const same=(a,b,...k)=>k.every(v=>a[v]===b[v])
const pair=(f)=>s.tests.find(a=>s.tests.some(b=>f(a,b)))
const byWho=()=>pair((a,b)=>same(a,b,'seat','set')&&a.who!==b.who)
const bySeat=()=>pair((a,b)=>a.who&&b.who&&a.set===b.set&&a.seat!==b.seat)
const bySet=()=>pair((a,b)=>a.who&&b.who&&a.seat===b.seat&&a.set!==b.set)
const seatArt=o=>'BG001+'+['OBJ017','OBJ018','OBJ019','OBJ020'][o.who*2+o.seat]
const setArt=o=>o.set?'OBJ007':'OBJ001+OBJ002'
const result=o=>seatArt(o)+(o.who?'+OBJ003':'')+'+'+setArt(o)
function modal(){
 let t,b=''
 const {n,cups,who,seat,set,tests,last}=s||{}
 switch(panel){
 case 'credits':t='製作與授權';b=p('寄名　第一部・第一章試玩版\n靜態插圖為本專案以 AI 圖像工具製作，走廊影子、草圖與紅線以程式繪製。\n雨聲與敲門為錄音，其餘音效由程式即時合成。')+'<p><a href="https://commons.wikimedia.org/wiki/File:Sound_of_rain.ogg" target="_blank" rel="noopener">Sound of rain</a> · Effib · <a href="https://creativecommons.org/licenses/by-sa/3.0/" target="_blank" rel="noopener">CC BY-SA 3.0</a><br><a href="https://commons.wikimedia.org/wiki/File:Door_knocker_audio.ogg" target="_blank" rel="noopener">Door knocker audio</a> · Mx. Granger · <a href="https://creativecommons.org/publicdomain/zero/1.0/" target="_blank" rel="noopener">CC0 1.0</a></p>'+p('錄音檔未修改，播放時依房間調整音量與悶度。');break
 case 'reset':t='重頭開始？';b=p('將覆蓋這個瀏覽器的第一章進度。')+btn('start','確認重玩','main')+btn('close','取消');break
 case 'menu':t='第三位客人';b=p(saved?'已自動儲存在此瀏覽器。':'此瀏覽器無法儲存進度。')+btn('mute',s.mute?'開啟聲音':'關閉聲音')+btn('guide',s.guide?'隱藏互動點':'標示可互動處')+btn('help','玩法')+btn('credits','製作與授權')+btn('home','回標題');break
 case 'help':t='屋內探索';b=p('點場景裡的物件調查。點下方地名移動，點對話往下讀。')+p('點一下道具拿在手上，再點要使用的地方。再點一次道具就能放下。右下角可以查看細節。')+p('找不到路時，試試「提示」，或在選單開啟互動點。');break
 case 'notes':t='以安的筆記';b='<div class="reading">'+(s.notes.map(p).join('')||p('雨一直下。記得把畫稿交出去。'))+'</div>';break
 case 'hint':t='想一想';b=p(steps[n][1])+steps[n].slice(2,2+s.level).map(p).join('')+(s.level<2?btn('more',s.level?'看具體做法':'給我一點方向'):btn('guide',s.guide?'隱藏互動點':'標示可互動處'));break
 case 'inspect':t=items[s.sel][0];b='<span class="item big">'+art(items[s.sel][1])+'</span>'+p(items[s.sel][2]);break
 case 'memo':t='冰箱上的便條';b='<div class="memos"><p>一個人一杯米。\n再多就是稀飯了。　<i>舟</i></p><p>要帶便當，\n再加一杯。</p><p>明天早上吃蛋餅，\n<b>不帶便當！</b>　<i>安</i></p></div>';break
 case 'wind':t='纏住的扇軸';b=windArt()+p(s.wind.length>4?'越纏越緊了。看看線頭是從哪一邊垂下來的。':'一圈一圈，纏的方向不太一樣。')+row(btn('turn0','↺ 往左轉'),btn('turn1','往右轉 ↻'));break
 case 'plan':t='陽台的桌椅';b=planArt()+row(btn('rub0','擦掉聿舟的椅子'),btn('rub1','擦掉以安的椅子'),btn('rub2',s.plan.small?'桌子畫回原樣':'把桌子擦小'))+btn('swing','開門試試','main');break
 case 'match':t='兩只碗底';b='<div class="pair"><figure>'+art('OBJ013')+'<figcaption>櫃子裡</figcaption></figure><figure><span style="transform:rotate('+s.rot*30+'deg)">'+art('OBJ013')+'</span><figcaption>聿舟手上</figcaption></figure></div>'+p('兩只碗底都有青魚。轉到同一個方向，才比得出來。')+row(btn('spin0','↺'),btn('spin1','↻'))+btn('fit','疊起來比對','main');break
 case 'deduce':t='桌上這副，是哪來的？';b=s.notes.slice(-3).map(v=>'<p class="clue">'+v+'</p>').join('')+btn('claim0','他把櫃子裡那副又拿出來了')+btn('claim1','有人解下紅線，掉包了兩雙筷子')+btn('claim2','櫃子裡那副沒動過，這是另外一副');break
 case 'cook':t='晚飯';b='<div class="pic cooker">'+art('CG019')+'</div>'+p('內鍋空著。今晚該煮幾杯？')+row(btn('less','－'),'<strong>'+cups+' 杯米</strong>',btn('plus','＋'))+btn('boil','加水，按下開關','main');break
 case 'test':t='再擺一次';b='<div class="pic stage">'+layers(last?result(last):'BG001')+'</div>'
  +row('<small>誰坐下</small>',...people.map((v,i)=>btn('who'+i,v,who===i?'selected':'',i&&!tests.length)))
  +row('<small>座位</small>',...seats.map((v,i)=>btn('seat'+i,v,seat===i?'selected':'')))
  +row('<small>餐具</small>',...sets.map((v,i)=>btn('set'+i,v,set===i?'selected':'')))
  +btn('run','清空桌面，擺兩副，數到十','main')
  +tests.map(o=>'<p class="clue">'+people[o.who]+'　'+seats[o.seat]+'　'+sets[o.set]+'　／　<b>'+(o.who?'三副':'兩副')+'</b></p>').join('')
  if(tests.length>1)b+=p('多出來的那副，跟什麼有關？')+row(btn('place','座位'),btn('bowl','餐具'),btn('person','聿舟'))
  break
 case 'end':t='第一章　完';b=p('第三位客人')+p('查看提示 '+s.tips+' 次\n額外發現 '+s.notes.filter(x=>x.startsWith('◇')).length+' 則')+btn('review','回看筆記')+btn('home','回標題')+btn('reset','重新試玩');break
 }
 return '<div class="veil"><section class="card" role="dialog" aria-modal="true">'+row('<h2>'+t+'</h2>',panel==='end'?'':btn('close','×','close'))+(warning?'<p role="status" class="clue warn">'+warning+'</p>':'')+b+'</section></div>'
}
// 扇軸：線頭垂在哪一邊，就往哪一邊轉
function windArt(){
 const w=s.wind,d=w[0]?1:-1
 return '<div class="pic wind"><svg viewBox="0 0 300 200"><rect width="300" height="200" fill="#2b2018"/><g fill="#4b3d2c" stroke="#1a130d" stroke-width="3"><path d="M150 92C90 20 40 40 52 78s70 30 98 22zM150 108c60 72 110 52 98 14s-70-30-98-22z"/><path d="M158 100c40-66 20-110-14-98s-14 66 0 92zM142 100c-40 66-20 104 14 96s14-66 0-90z"/></g><circle cx="150" cy="100" r="27" fill="#8a6a3c" stroke="#1a130d" stroke-width="4"/><circle cx="150" cy="100" r="8" fill="#3b2b18"/><g fill="none" stroke="#c2443a" stroke-width="4.5" stroke-linecap="round">'+w.map((_,i)=>'<circle cx="150" cy="100" r="'+(30+(w.length-1-i)*6)+'" stroke="'+(i?'#8c2f29':'#d04b40')+'"/>').join('')+'<path d="M150 '+(100+30+(w.length-1)*6)+'q'+d*30+' 2 '+d*50+' 14t'+d*26+' 24"/></g></svg></div>'
}
// 陽台草圖：4×3 格。門往裡開，佔左下四格。花盆固定。
const POTS=[0,3],ARC=[4,5,8,9]
const cells=k=>{const o=s.plan,[x,y]=o[k],i=y*4+x;return k!=='t'?[i]:o.small?[i,i+4]:[i,i+1,i+4,i+5]}
function planArt(){
 const o=s.plan,at={}
 for(const k of ['t','a','y'])cells(k).forEach((c,i)=>at[c]=[k,i])
 return '<div class="plan">'+Array.from({length:12},(_,i)=>{const v=at[i],n=v?.[0]
  return btn('cell'+String(i).padStart(2,'0'),POTS.includes(i)?'盆栽':n==='t'?(v[1]?'':'桌'):n==='a'?'以安':n==='y'?'聿舟':'',(ARC.includes(i)?'arc ':'')+(n?'pc '+n+(o.pick===n?' pick':''):'')+(POTS.includes(i)?'pot':''))}).join('')+'<svg viewBox="0 0 100 100" preserveAspectRatio="none"><path d="M0 0v100h100" stroke-width="5"/><path d="M0 0A100 100 0 0 1 100 100" stroke-dasharray="5 5" stroke-width="2"/></svg></div>'+p(o.pick?'再點要放的格子。':'點一件家具拿起來，再點要放的格子。虛線是門會掃過的地方。')
}
function planCell(i){
 const o=s.plan,on=['t','a','y'].find(k=>cells(k).includes(i))
 if(on&&on!==o.pick){o.pick=on;return}
 if(!o.pick||POTS.includes(i))return
 const k=o.pick,old=o[k],x=i%4,y=i>>2
 o[k]=[x,y]
 const mine=cells(k),clash=(k==='t'&&(y>1||!o.small&&x>2))||mine.some(c=>POTS.includes(c)||['t','a','y'].some(v=>v!==k&&cells(v).includes(c)))
 if(clash){o[k]=old;return fail('這裡放不下。')}
 o.pick='';sfx('pencil')
}
function deduced(){s.r=2;play(`#CG025+TH2
（以安伸手要關櫃門，又停下來。）
以安：你剛剛說要收哪一副？
@134
聿舟：……妳的飯要涼了。
#
@119
以安：昨天你說怕我燙到，我就當你真的怕我燙到。
以安：可是你剛才，連看都沒看。
@134
（他沒看我，目光移向走廊。）
聿舟：妳先站到我這邊來。
@
!bowl
（他把手上的碗放進水槽，瓷底磕了一聲。）`)}
function served(){next('桌子畫小了一半，兩張椅子都留著，門也開得了。');play(`以安：桌子買小一點就好了。
（聿舟拿指頭沿著開門的弧線走了一遍。這回過得去了。）
#BG001
以安：幫我盛飯，我去拿菜。
#${T.two}
!bowl
（聿舟把兩碗飯放在桌子兩邊，轉身去掛抹布。以安把兩盤菜放下。）
#${T.three}
!odd
（她正要把隔熱墊往桌子中間推。墊子碰到一只碗。）
@113
以安：你今天有找人來？
@131
聿舟：沒有啊。
@113
以安：那這碗給誰的？
#${T.three}
（他看了桌子一會兒。）
@131
聿舟：……我盛了幾碗？
@113
以安：我在問你耶。`)
 s.notes.push('聿舟盛了兩碗飯。桌上有三副碗筷。')}
function evidence(bit,note){
 if(!(s.ev&bit)){s.ev|=bit;s.notes.push(note)}
 if(s.ev===7)panel='deduce'
}
function extra(flag,note,text){s.flags[flag]=true;s.notes.push('◇ '+note);play(text)}
const talk1=[`#CG005
（她要把碗往左挪。指尖一碰到碗壁就縮回來。）
@114
以安：嘶，好燙。`,`#CG003
（中間那碗也燙得端不起來。）
@114
以安：這碗是哪裡拿的啊？`,`#CG006
（右邊碗沿一樣燙。）
@131
聿舟：我拿布，先別端。`]
const talk2=[`#CG007
（手指貼了好一會兒。）
以安：這碗可以拿了。`,`#X_mid2
（手猛地縮回來。）
@115
以安：怎麼還這麼燙？`,`#X_right2
（右邊的碗也只剩一點溫度。）`]
function feel(i){
 const k=s.n===6?0:1
 if(s.temp[k]&1<<i)return
 s.temp[k]|=1<<i;sfx(k&&i!==1?'bowl':'hot');play([talk1,talk2][k][i])
 if(s.temp[k]!==7)return
 if(!k){next('剛盛好的三碗飯，左、中、右都燙手。');play(`#${T.three}
以安：算了，先放著。湯放我這邊就好。
聿舟：我去端。
以安：你上次用濕抹布端，燙到整鍋都放在地上。
聿舟：……那我負責開路。
（他拉開椅子，拿走鍋蓋。）`)}
 else{next('端湯回來再摸一次。左邊不燙，中間燙，右邊不燙。');play(`#${T.soup}
@115
以安：是不是底下墊了什麼？
（她拿起自己面前的筷子。）`)}
}
function run(){
 const {who,seat,set}=s,o={who,seat,set},pic='#'+result(o)+'\n',f=s.flags,had=[byWho(),bySeat(),bySet()]
 s.last=o;sfx(who?'odd':'put')
 if(!s.tests.some(v=>same(v,o,'who','seat','set')))s.tests.push(o)
 if(s.tests.length===1&&!f.count){f.count=1;play(pic+`（以安坐下。聿舟站在門框外，手搭著門邊。）
以安：十下。你幫我數。
聿舟：一、二……
（她的手還壓在桌邊。數到十，桌上仍是兩副。）
@120
以安：換你。剛才那張椅子，先不要挪。
@136
聿舟：如果我坐下去，真的多了呢？
@120
以安：那我就坐在這邊陪你。`);return}
 if(who&&!f.first){f.first=1;play(pic+`（她數到七就停了。）
聿舟：還有三下。
以安：……不用數了。`)}
 if(!had[0]&&byWho())play(pic+'@120\n以安：椅子沒換過。你坐下，它才來。')
 if(!had[1]&&bySeat())play(pic+'@136\n聿舟：換到這邊也是。')
 if(!had[2]&&bySet())play(pic+(set?'（兩只淺褐色的碗中間，多了一只白瓷碗。）':'（換回白瓷碗，中間還是多了一只。）'))
}
function act(a){
 warning=''
 const i=Number(a.slice(-1))
 if(/^turn\d$/.test(a)){
  if(s.wind[0]===i){s.wind.shift();sfx('thread')}
  else{if(s.wind.length<6)s.wind.unshift(s.wind[0]);sfx('tight')}
  if(!s.wind.length){panel='';s.fan=3;s.inv.push(2);s.notes.push('從扇軸上拆下一截暗紅棉線，兩頭都打了結。先收著。');play('（最後一圈鬆開了。棉線滑進她的手心。）\n以安：留著綁東西好了。')}
  return}
 if(/^cell\d\d$/.test(a))return planCell(Number(a.slice(-2)))
 if(/^rub\d$/.test(a)){
  if(i===0)return fail('以安「不行。這張是你的。」')
  if(i===1)return fail('聿舟「那我跟誰吃飯？」')
  const o=s.plan;if(o.small&&cells('t')[0]%4>2)return fail('先把桌子往左挪，才畫得回去。')
  o.small^=1;if(!o.small&&cells('t').some(c=>POTS.includes(c)||cells('a').includes(c)||cells('y').includes(c))){o.small=1;return fail('旁邊擺了東西，畫不回去。')}
  sfx('erase');return}
 if(/^spin\d$/.test(a)){s.rot=(s.rot+(i?1:11))%12;sfx('put');return}
 if(/^claim\d$/.test(a)){
  if(i===0)return fail('櫃子裡那副還在原位，紅線也還綁著。')
  if(i===1)return fail('紅線的死結沒有鬆過。碗也是兩只同時在眼前。')
  next('櫃子裡那副沒有動過。桌上多出來的，是另外一副。');deduced();return}
 if(/^chop\d$/.test(a)){if(i===1)a='mid';else{play('（這碗早就不燙了。筷子碰下去，就只是飯。）');return}}
 if(/^raise\d$/.test(a)){
  if(s.light&1){play('（頂燈底下，影子全縮在腳邊。手抬起來也看不出是誰。）');return}
  const had=s.raise;s.raise|=1<<i
  play('#'+hall(i?'_y':'_a')+(i?'\n以安：你把手舉起來。\n（中間那道影子舉起了手。）':'\n（她抬了一下手。左邊那道影子也抬手。）'))
  if(had!==3&&s.raise===3){s.notes.push('左邊的影子是我，中間的是聿舟。坐著的那道，誰抬手它都不動。');play(`#${hall()}
（椅子上的那一個沒動。）
@117
以安：……你看得到嗎？
@135
（聿舟往她身前挪了半步。）
聿舟：妳退後一點。`)}
  return}
 if(/^go\d$/.test(a)){s.r=i;view=''
  if(i===4&&s.n===17){next('走廊牆上有三道影子。家裡只有兩個人。');play(`#${hall()}
!dread
（牆上有兩道站著的影子。椅子上還坐著一道。）
以安：聿舟，先不要動。`)}
  return}
 if(/^pick\d$/.test(a)&&s.sel+i===6&&s.sel!==i&&s.sel*i===8){s.inv=s.inv.filter(v=>v!==2&&v!==4);s.inv.push(5);s.sel=0;sfx('thread');play('（紅線在筷子上繞了三圈，打了個死結。）\n以安：這樣就認得出來了。');return}
 if(/^pick\d$/.test(a)){s.sel=s.sel===i?0:i;return}
 if(/^feel\d$/.test(a))return feel(i)
 if(/^who\d$/.test(a)){s.who=i;return}
 if(/^seat\d$/.test(a)){s.seat=i;return}
 if(/^set\d$/.test(a)){s.set=i;return}
 if(/^light\d$/.test(a)){
  const old=s.light;if(i===2&&old&4)return
  s.light^=1<<i;sfx(['lamp','curtain','chair'][i])
  if(s.flags['l'+i])return
  s.flags['l'+i]=1
  s.notes.push(['改開頂燈，兩人的影子縮到腳下。坐著的那道沒變。','拉上窗簾，車燈照不進來。坐著的那道還在。','椅子搬走了。那道影子還坐在原來的高度。'][i])
  play('#'+hall()+'\n'+['（頂燈亮了，兩人的影子縮到腳下。）\n以安：它怎麼沒變？','（車燈從窗簾後滑過。）\n聿舟：窗戶關好了。','以安：你抓這邊。我不想走到它前面。\n（椅子搬開了。那個人還坐在原來的高度。）'][i]);return
 }
 switch(a){
 case 'start':start();break
 case 'resume':home=false;break
 case 'review':panel='notes';break
 case 'home':home=true;panel='';view='';break
 case 'talk':s.q.shift();break
 case 'close':panel='';break
 case 'back':view='';break
 case 'guide':s.guide=!s.guide;panel='';break
 case 'mute':s.mute=!s.mute;break
 case 'more':s.level++;s.tips++;break
 // 第一晚
 case 'phone':
  if(!s.n){next('聿舟　到樓下了。要不要喝什麼？\n我　無糖的。\n聿舟　那我手上這杯算誰的？');play(`@111
聿舟・訊息：到樓下了。要不要喝什麼？
以安：無糖的。
聿舟・訊息：妳昨天也是這樣講。
聿舟・訊息：然後妳把我的喝完了。
以安：……那你買兩杯你的。
聿舟・訊息：那我手上這杯算誰的？
!click
（以安笑了一下。客廳傳來一聲喀噠。）
!click
（隔了幾秒，又一聲。）
@112
以安：你也挑今天要交稿的時候。`)}
  else if(s.n===14)extra('mom','媽沒問飯的事，只叫我在臉盆底下墊條毛巾。',`@110
以安：媽，妳以前有沒有不小心多擺一副碗筷？
媽・電話：怎麼了？妳現在一個人嗎？
以安：沒有啦。畫稿要用的。
媽・電話：又是畫稿。妳那個臉盆，底下墊條毛巾。滴一整晚怎麼睡？
@
（以安找了條舊毛巾。雨聲遠了一點。）`)
  else extra('shop','早餐群組。不加醬的那份，袋子上會畫圈。',`早餐店老闆娘・群組：阿舟，今天那份不加醬的，我在袋子上畫圈喔。
聿舟・群組：畫兩個，昨天她連我的都吃了。
以安：最好是。`)
  break
 case 'desk':extra('desk','陽台的草圖。我畫圓桌，他在外面畫了方桌。',`#CG011
（方桌的四個角上各畫了一杯飲料。有一杯插了兩根吸管。）
以安：這麼小的陽台，椅子要擺哪裡啦。`);break
 case 'shoes':extra('shoes','門邊兩雙拖鞋。','（兩雙拖鞋並排放著。她的那雙，被人順手轉過了方向。）');break
 case 'window':extra('rain','窗上的水痕。','（玻璃上有一道乾的地方。像有人把額頭貼在上面，貼了很久。）');break
 case 'tv':s.n>=17?extra('tvtrue','電視映出三個人。','（黑掉的螢幕上，以安身後有兩個人。）\n（她回過頭。只有聿舟。）'):extra('tvfalse','關掉的電視像面鏡子。','（黑掉的螢幕上，只映著以安一個人。）');break
 case 'fan':view='fan';if(!s.flags.fan){s.flags.fan=1;play(`#CG015
（風扇轉向沙發。安安靜靜。再往左一點。）
!click
喀噠。
@112
以安：啊，抓到了。`)}break
 case 'guard':
  if(!s.fan){play('（扇葉還在轉。）\n以安：等一下。');break}
  if(s.sel!==1){play(s.inv.includes(1)?'（起子還在旁邊，沒拿在手上。）':'（網罩底下有一顆十字螺絲。徒手轉不動。）');break}
  s.fan=2;s.sel=0;play('#CG017\n!screw\n（軸心繞著一小截暗紅棉線，兩頭都打了結。）\n以安：你從哪裡捲來的？');break
 case 'thread':panel='wind';break
 case 'lock':s.fan=4;s.inv=s.inv.filter(v=>v!==1);s.sel=0;play('!screw\n（網罩鎖好了，起子也收回箱子。插頭還在地上。）');break
 case 'plug':
  if(!s.fan){s.fan=1;play('!plug\n（插頭拔掉了。扇葉慢慢停下來。）');break}
  s.fan=5;next('取下棉線、裝回網罩。轉到最左邊還是會響。聿舟說星期六修。')
  play(`#CG031
!hum
（第一圈，沒事。第二圈，轉到最左邊。）
!click
喀噠。
以安・訊息：宣布失敗。
聿舟・訊息：星期六我修。妳把起子留在我看得到的地方。
以安：你上次也是這樣講。
聿舟・訊息：所以這次我設鬧鐘了。
#
（廚房裡的湯蓋碰了兩下。以安看了一眼時間。）`);break
 case 'box':view='box';break
 case 'latch':s.box=1;sfx('latch');break
 case 'lid':s.box=2;sfx('lid');break
 case 'driver':s.box=3;s.inv.push(1);sfx('tool');play('〔操作〕點一下道具拿在手上，再點要使用的地方。再點一次道具就能放下。');break
 case 'cook':
  if(s.n===15){next('聿舟拿了兩只碗。桌上又多出一副，碗底也有斷尾的青魚。');play(`（電鍋蓋滑了一下。她伸手扶正，再回頭。）
#CG023
!dread
（她手裡的隔熱布掉了。）
@117
以安：……聿舟？
@134
聿舟：嗯？
@117
以安：你拿了幾只碗？
@134
聿舟：兩只啊。
#CG023
（她指著中間。這次他沒回頭數。）
聿舟：妳別碰。我來。
以安：等一下。你拿高一點。
#CG023+OBJ013
（碗底露出一截斷尾的青魚。）
@117
以安：你就這樣拿著。跟我來。`);break}
  panel='cook';break
 case 'less':s.cups=Math.max(0,s.cups-1);break
 case 'plus':s.cups=Math.min(5,s.cups+1);sfx('rice');break
 case 'boil':
  if(s.cups!==2)return fail('再算一下。今晚就兩個人。')
  next('電鍋裡煮了兩杯米，兩人份。');play(`#CG032
!cook
以安：兩杯。明天早上吃蛋餅。
（飯煮上了。她把湯轉小火，擦乾手。房仲廣告上，陽台那張桌子旁還空著。）`);break
 case 'pencil':next('陽台草圖上多了兩張椅子。');
  play(`#SK1
!pencil
（她補了兩張椅子。靠陽台門那張，椅背壓住了開門的弧線。）
#CG032
!knock
（鉛筆尖才剛離開畫紙，電鍋跳了起來。門上接著響了兩聲。）`);break
 case 'door':next('聿舟回來了，提著兩杯一樣的飲料。');play(`#CG012
鄰居：阿舟！電梯幫我按一下！回收車要走了！
（聿舟把兩杯飲料換到右手，伸長左手。）
聿舟：有有有。阿姨，袋子底下破了。
鄰居：哎喲，難怪越提越輕！
（他用鞋尖把一只空瓶撥回電梯裡。）
#
@110
以安：你真的買兩杯一樣的？
@130
聿舟：一杯少冰。一杯等妳喝完第一杯，冰就剛好化掉了。
@110
以安：那你喝什麼？
@130
聿舟：湯吧。妳有留給我吧？
@
（以安接過袋子，掛在餐廳門旁的掛鉤上。聿舟去洗手。）`);break
 case 'table':
  if(s.n===5){panel='plan';if(s.flags.plan)break;s.flags.plan=1;play(`#SK1
（聿舟擦著手回來，看見桌上的草圖。）
聿舟：我坐這，妳陽台門就打不開了。
以安：對啊，你很佔位子。
聿舟：那擦掉我這張。
（她沒理他，把橡皮擦拿了過來。）`)}
  else if(s.n===8){next();play(`#${T.soup}
!pour
（湯端上來了。聿舟把鍋裡僅有的一小截蔥，撈進她的湯勺。）
（左右兩碗的白煙都散了。中間那縷還在。）`)}
  else if(s.n===19){next();panel='test';play(`#BG001+OBJ009
（她勉強吃了兩口，聿舟也把筷子放下。他們把吃過的菜先收進冰箱。）
（聿舟在水槽邊停了一下，洗好那只新出現的碗，放到瀝水架。）
#CG027
（以安擺好兩副碗筷，把椅子拉開。聿舟站在門框外，手搭著門邊。）`)}
  else if(s.n===20)panel='test'
  break
 case 'swing':{
  const o=s.plan,c=['t','a','y'].map(cells),near=k=>cells(k).some(i=>cells('t').some(j=>Math.abs(i%4-j%4)+Math.abs((i>>2)-(j>>2))===1))
  if(c.flat().some(i=>ARC.includes(i)))return fail('門才開一點就卡住了。虛線裡還有東西。')
  if(!near('a'))return fail('以安的椅子離桌子太遠，坐下來搆不到飲料。')
  if(!near('y'))return fail('聿舟的椅子離桌子太遠，坐下來搆不到飲料。')
  sfx('put');served();break}
 case 'notch':if(s.ev&1){play('（缺口的位置一模一樣。）');evidence(1)}else panel='match';break
 case 'fit':
  if(s.rot)return fail('魚的方向還沒對上，看不出缺口是不是同一個位置。')
  panel='';play(`#CG025+TH2
!odd
（藍條紋布上，昨晚擱的那副還在。兩條魚，尾巴都缺在同一個地方。）`);evidence(1,'兩只碗的缺口完全吻合。光看碗，分不出來。');break
 case 'tied':play('（紅線還綁在這雙筷子上。三圈，死結，跟昨晚一樣。）');evidence(2,'櫃子裡的筷子，紅線還綁得好好的。');break
 case 'sticks':play('!stick\n（桌上留著多出來的那雙筷子。她翻過來看。沒有紅線，也沒有綁過的痕跡。）');evidence(4,'桌上多出來的那雙筷子，沒有紅線。');break
 case 'found':next('空椅前的桌上有一截紅線。我明明把它綁在櫃子裡那雙筷子上。');play(`#CG028+TH3
!dread
（空椅前的桌面上，放著一截紅線。兩頭都打了結。）
（她明明把它綁在櫃子裡。）`);break
 case 'pot':next();play(`#CG020
!cook
（以安關火，墊好隔熱布。）
聿舟：那個陽台，妳畫完了？
以安：剩盆栽。你要種什麼？
聿舟：蔥。
以安：你明明每次都挑掉。
聿舟：妳每次都撿去吃啊。`);break
 case 'mid':
  if(s.n===10){next('聿舟不讓我動中間那碗飯。他說怕我燙到，可是我拿的是筷子。');play(`#CG004
（筷尖停在飯的上方。）
#CG001
!grab
聿舟：不要吃！
@116
以安：……我只是想看一下。
#CG001
（他的手心全是汗。）
@116
以安：你怎麼了？
#CG002
（聿舟鬆開手，避開她的眼睛。）
@133
聿舟：沒事。
@116
以安：你手還在抖。
@133
聿舟：怕妳燙到。
@116
以安：我拿的是筷子。
#CG002
（他端起湯，沒喝，又放下。）
聿舟：先吃。今天這鍋妳熬了很久。
#${T.done}
（他們把兩邊的飯吃完。中間那雙筷子，誰都沒碰。）`)}
  else if(s.n===11){next();s.r=2;play(`#CG021
!pour
（以安把那碗沒動過的飯撥進廚餘桶。水槽裡只剩最後一只碗。）`)}
  break
 case 'sink':next('碗底有一條青花小魚，尾巴缺了一角。是我以前摔過的那只。');s.inv.push(3,4);play(`#BG005+OBJ023+OBJ013
（她把碗倒過來。青花小魚的尾巴，剛好缺了一角。）
以安：這是我以前摔過的那只。
聿舟：都缺成這樣了，丟掉好了。
以安：又沒缺在嘴巴碰的地方。
#
（她擦乾碗，拿了塊藍條紋布。）
以安：先放上面。這樣明天就知道你拿了幾只。
（碗有缺口，認得出來。可是筷子每雙都長得一樣。）`);break
 case 'cab':
  if(s.n===16){if(s.ev===7){panel='deduce';break}view='cab';sfx('lid');if(!s.flags.cab){s.flags.cab=1;play(`#CG024
（聿舟右手托著碗，左手護住上櫃的尖角。以安習慣性地低了頭。）
以安：我早就不會撞到了。
聿舟：嗯。妳先吃，我來收。`)}break}
  if(s.sel===4){play('以安：就這樣放進去，明天又多一雙，怎麼分？');break}
  if(s.sel===2){play('（紅線得先綁在東西上。）');break}
  if(!s.sel){play(s.inv.length>1?'（最上層還空著。碗和筷子都還在流理台上。）':'（還有一件沒放進來。）');break}
  s.inv=s.inv.filter(v=>v!==s.sel);s.sel=0;sfx('bowl')
  if(s.inv.length){play(s.inv[0]===5||s.inv[0]===3?'（放好了。還有一件。）':'（碗倒扣在藍條紋布上。還有那雙筷子。）');break}
  next('青魚碗和綁了紅線的筷子，收在廚房最上層，底下墊了藍條紋布。');play(`#BG008+X_shelf_bowl+TH1
（碗倒扣在最上層，魚尾朝外。綁了紅線的筷子就擱在旁邊。）
聿舟：妳今天還要畫多久？
以安：你困就先睡。
聿舟：我等妳。
#
（她把手機帶回房間，繼續趕稿。下筆前，手指在媽媽的電話號碼上停了一會兒。）`);s.r=3;break
 // 第二晚
 case 'bed':
  if(s.n===14){next('隔天傍晚。我看著他把兩副碗筷放上桌。');s.r=2;play(`#BLACK
（凌晨一點，她關掉桌燈。他在沙發上睡著了，手機還握在手裡。）
（隔天傍晚。雨停了，窗上還掛著水痕。）
#CG022
（她站在廚房門邊，看著聿舟把兩副碗筷分別放在靠窗和靠門的位置。）
聿舟：林老師，這樣可以開飯了嗎？
以安：可以。今天給你一百分。`)}
  else{next('凌晨兩點，聿舟不在床上。');play(`#BG001
（兩人把餐桌收乾淨。最後一雙筷子擱進筷筒時，客廳又響了一聲。）
!click
喀噠。
以安：你有設鬧鐘嗎？
聿舟：星期六，早上十點。
以安：九點半。還要去買早餐。
聿舟：好。九點半。
#BG002+OBJ024
（她沒再問了。躺下後，手一直搭在他的手背上。）
#BLACK
（凌晨兩點十四分。）
#BG009
（手底下只剩床單。枕頭凹著，摸上去已經涼了。）
@121
（門縫裡漏進一線光。餐廳傳來一個很輕的聲音。）
以安：……聿舟？`)}
  break
 case 'shadow':
  if(s.raise!==3){play('（三道影子。要先弄清楚，哪兩道是他們自己的。）');break}
  if(s.light!==7){play('（它還坐在那裡。會不會是燈、車光，還是椅子的影子？）');break}
  const top='X_hall_top+X_pair_short+X_curtain+'
  next('換了燈，拉上窗簾，搬走椅子。第三道影子還在。它站起來的時候，腳沒有碰到地。');s.r=5
  play(`#${top}X_sit
（屋子裡忽然很安靜。）
#${top}X_stand
!rise
（那道影子站了起來。它的腳離地有一個手掌高。）
@118
以安：啊！
#CG026
（她撞進聿舟懷裡，攥住他的袖口。）
以安：開門。我要出去。
聿舟：好。鞋子，我幫妳拿鞋。
以安：你不要走！
（他停住。她抓著他的手，一起退到玄關。）
#BG004
（門外有人拖著買菜車上樓。一階，一階，輪子磕在水泥上。）
@119
以安：你怎麼知道要我站到你那邊？
@136
聿舟：……
@119
以安：周聿舟。你看著我。
@137
聿舟：我去拿妳的外套。我們今晚去妳媽那邊。
@119
以安：要是到我媽家也多一副呢？
#BG004
（他伸出去的手停在門把上。）
@136
聿舟：那我不進去。
#BG004
（他往門檻外退了半步。她鬆開他的袖口，鞋穿到一半，腳又縮了回來。）
@119
以安：……為什麼是你不進去？
@136
聿舟：以安，我不想再看一次。
@119
以安：我也不想。
以安：可是你要我現在打電話跟我媽說什麼？我把你留在這裡，自己回去？
#BG004
（樓梯間的感應燈熄了。她摸到他的手，把他牽回門裡。）
@120
以安：你站在我看得見的地方。我先坐。你不用進來。
@137
聿舟：妳一喊，我就過去。
@120
以安：好。`);break
 case 'run':run();break
 case 'place':fail(byWho()?'同一個座位、同一副餐具，以安坐是兩副，聿舟坐是三副。位子沒換過。':'同一個座位，先換個人試試。');break
 case 'bowl':fail(bySet()?'聿舟坐同一個位子，兩種碗都多了一副。':'同一個人、同一個座位，先換一種碗試試。');break
 case 'person':
  if(!byWho())return fail('先用同一個座位、同一副餐具，換個人試試。')
  if(!bySeat())return fail('她把剛才坐的位置圈起來。聿舟還沒用同一副餐具坐過另一邊。')
  if(!bySet())return fail('還有一處沒法對上。聿舟在同一個座位，只換碗試試。')
  next('在家裡試過的兩個位置、兩種碗，只要坐下的是聿舟，就會多一副。');play(`@120
以安：在家裡，剛才試過的兩個位置……只要坐下來的是你，就會多一副。
@136
聿舟：嗯。
@119
以安：你剛說你不進去。是不是早就想過要自己留在這裡？
#BG001
（試過的碗都收上了餐車。聿舟在廚房門口擦手。以安把兩張椅子推回桌下。）
（她看看門邊，手還搭在他那張椅背上。）`);break
 case 'chair':next('我把他那張椅子拉開了。他走回來，坐下。');play(`#BG001
!chair
（她把椅子拉出來一點。指節還是白的。）
!slippers
（門口那雙拖鞋轉了過來。他走回來，坐下。）
#BG001+OBJ020
（他把桌上剩的一雙木筷對齊。過了一會兒，又對了一次。）
@136
聿舟：我只是在想，今天要是我沒回來，妳是不是就能好好吃頓飯。
@119
以安：我等你回來，才開飯的。
@137
（他終於抬頭看她。）`);break
 // 凌晨
 case 'door2':next('凌晨兩點十四分，他在對一張空椅子說話。');play(`#CG028
（聿舟背對著門坐在桌邊。對面那張椅子上，沒有人。）
聿舟：我知道。
（他低下頭，聽了一會兒。）
聿舟：再給我一點時間。
（他伸手按住桌緣。）
聿舟：她什麼都不知道。`);break
 case 'step':next();play(`#CG029
!bag
（腳下一聲脆響。掛在門邊的飲料袋不知什麼時候掉了下來。）
#CG030
!turn
（他回過頭。）
#BLACK
!cut
（他一直都知道。）`);break
 default:panel=a
 }
}
game.addEventListener('click',e=>{
 const el=e.target.closest('button[data-do]')
 const talking=!home&&s.q.length
 if(!el||(talking?el.dataset.do!=='talk':panel&&!el.closest('.card')))return
 wake();act(el.dataset.do);render();ambience()
})
render()
// 進場後在背景依序備好常用場景，換房間不閃黑
addEventListener('load',()=>['BG002','CG010','CG011','CG111','CG112','BG003','BG006','BG001','BG005','BG004','CG015','CG013','OBJ021','OBJ024'].forEach(load))
