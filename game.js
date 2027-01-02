'use strict'
const game=document.querySelector('#game')
const rooms=['客廳','餐廳','廚房','臥室','走廊','玄關','樓梯間','騎樓'], paths=[[4,1,5],[0,2],[1],[4],[3,0],[0],[],[]]
const items={2:['紅棉線','THR','從扇軸上拆下來的。褪了色，兩頭都打了結。用來綁東西剛好。'],4:['木筷','STK','多出來的那雙。跟家裡其他筷子長得一模一樣，沒有綁過東西的痕跡。'],5:['綁了紅線的筷子','STR','紅線繞了三圈，打了死結。這樣就不會跟別雙弄混。'],1:['十字起子','OBJ011','握把沾著乾掉的白漆。十字頭，剛好能拆小螺絲。'],6:['湯鍋','SOUP','蘿蔔湯，滿滿一鍋。底下墊著隔熱布，快點找地方放。'],3:['青魚碗','OBJ013','碗足有一道缺口。青魚的尾巴，剛好斷在那裡。']}
// 每一步：[時間, 目標（只在「提示」裡出現）, 第一層提示, 第二層提示]
const steps=[
['18:02','回聿舟的訊息','手機在書桌上。','點臥室左邊亮著的手機。'],
['18:06','找出客廳喀噠聲的來源','聲音跟風向有關。得先讓它停下來，再打開網罩。','拔掉插頭，用十字起子拆網罩。工具箱收在電視櫃裡，櫃門沒關緊。軸心的線要從最上面那一圈開始抽。','每個交叉點都看一下，誰壓著誰。一路都壓在別人上面的，才抽得動。裝回網罩時，掛鉤朝上，先掛上緣再壓下緣。'],
['18:12','準備兩人份的晚飯','米要煮幾杯，冰箱上的便條寫得很清楚。','一個人一杯，明天不帶便當。新米，水要比米的刻度少半格。','米兩杯，水加到 1 跟 2 的中間。'],
['18:20','把草圖補完','圖紙跟著以安到了廚房。','點電鍋旁的圖紙和鉛筆。'],
['18:39','去應門','聿舟在門外，兩手都拿著飲料。','從餐廳、客廳走到玄關，點大門。'],
['18:41','讓陽台的門打得開','六個條件要同時成立。大桌子怎麼擺都塞不下。','先把桌子畫小，直著擺。蔥和曬衣架都靠欄杆，會佔掉最上面那排三格。','桌子直放在第二欄最上面。以安坐最左邊那欄的第二格，蔥在她正上方。聿舟坐桌子另一邊，曬衣架放到右上角。'],
['18:43','看看桌上的碗','飯剛盛好。','左、中、右三只碗都碰碰看。'],
['18:45','把湯端上桌','湯還在爐子上。','到廚房，點爐上的湯鍋。'],
['18:46','把湯端上桌','湯在手上，還很燙。','回餐廳。點一下物品欄的湯鍋，再點餐桌。'],
['18:47','再看看桌上的碗','端湯前後，有些東西變了，有些沒有。','把三只碗再各碰一次。'],
['18:48','看清楚中間那碗飯','比一比端湯前後。哪一碗沒有變？','用筷子碰中間那碗。'],
['19:18','收拾餐桌','有一碗飯沒人動過。','點餐桌中間那碗飯。'],
['19:21','弄清楚這碗飯是哪來的','先想有哪些可能，再一個一個推翻。線索散在廚房、餐廳和玄關。','看電鍋內鍋、冰箱、餐桌中間、大門。收齊後按「想一想」。','鍋裡的份量推翻多盛，沒撕過的膠帶推翻剩飯，涼的桌面推翻墊東西，反鎖的門推翻外人。'],
['19:24','把這副碗筷做個記號，分開放','筷子每雙都一樣。手邊有什麼能綁上去？','點紅棉線，再點木筷，綁在一起。然後把筷子和青魚碗分別放進上方櫥櫃。'],
['23:40','休息','今天先到這裡。','點臥室的床。'],
['翌日 18:50','準備開飯','電鍋蓋沒蓋好。','在廚房，點電鍋。'],
['18:54','桌上這副，是昨晚那副嗎','碗要比，筷子也要比。昨晚做過記號。','打開上櫃。看碗底；再拿起手上的筷子，跟櫃子裡那雙比。然後按「想一想」。','還在布上的碗，推翻又拿出來。沒動過的死結，推翻換過筷子。吻合的缺口，推翻只是長得像。'],
['18:58','跟上聿舟的視線','他剛才一直看著走廊。','從客廳往走廊。'],
['19:05','看清楚牆上的影子','先弄清楚哪兩道影子是自己的，再看是什麼東西投出來的。','先描一張。立燈亮著時，請兩個人各抬一次手。再換燈、拉窗簾、搬椅子，描第二張，把兩張對齊，最後點坐著的那道影子。'],
['19:20','回到桌邊','以安想再擺一次碗筷。','經過客廳，回餐廳。'],
['19:26','找出多一副碗筷的條件','要弄清楚三件事：跟誰坐下、坐哪裡、用什麼碗，有沒有關係。只有四次機會。','跟前面試過的比，一次只換一樣，才知道是哪一件造成的。以安坐的時候不會多，看不出座位和碗有沒有關係。','第一次請以安坐，第二次只換成聿舟。後面兩次都讓聿舟坐，一次只換座位，一次只換碗。'],
['19:50','留住他','他還站在門邊，不敢坐下。','點餐桌右邊發亮的那張椅子，替他拉開。'],
['23:16','休息','明天再說吧。','點臥室的床。'],
['02:14','聿舟去哪了','門縫裡有光。','經過走廊和客廳，到餐廳。'],
['02:14','看清楚桌上','空椅前面，放著什麼？','點桌上那截紅色的東西。'],
['02:14','靠近一點','他還沒發現以安。','點下面的「再靠近一點」。'],
['02:15','第三位客人','','']]
const A='以安',Y='聿舟',stairsOnly=location.hash==='#stairs',key=stairsOnly?'nb-stairs':'nb-ch1-4',END=26
const BOWLS='BG001+OBJ003+OBJ004+OBJ001+OBJ002'
const T={two:'BG001+OBJ004+OBJ001+OBJ002+FX001+FX003',three:BOWLS+'+FX001+FX002+FX003',soup:BOWLS+'+OBJ005+FX002',done:'BG001+OBJ003+OBJ008',next:'BG001+X_next+OBJ001+OBJ002'}
let s,home=true,panel='',view='',warning='',saved=true
try{s=JSON.parse(localStorage.getItem(key))}catch{saved=false}
// The cabinet plates now include the cloth, chopsticks and knot. Retire queued overlays in old saves.
for(const line of s?.q||[]){
 if(line[2]==='BG008+X_shelf_bowl+TH1')line[2]='X_shelf_bowl'
 if(line[2]==='CG025+TH2')line[2]='CG025'
}
if(s&&!s.x){s.x=newX([['basin','paper'],['mesh'],['bag'],['trace'],['exit','signs','prints']].filter((_,i)=>s.n>[0,1,4,18,18][i]).flat());if(s.n>=19)s.x.trip=5;if(s.fan>3)s.x.done.push('mesh')} // 舊存檔：走過的段落不補題
if(s&&!s.tm)s.tm=newTm(1) // 舊存檔：從現在開始計時
if(s&&!s.four){s.tests=[];s.last=null;s.four=1} // 舊存檔：換座位改成四次，從頭試
const people=[A,Y],seats=['靠窗','靠門'],sets=['白瓷碗','淺褐陶碗'],sides=['左邊的碗','中間的碗','右邊的碗']

// 線索：推理板用。每個可能都要找到能推翻它的線索
const clues={warm:'左右兩碗都涼了，中間那碗還燙。',memo:'便條上寫，一個人一杯米。',pot:'內鍋只少了兩碗飯。',left:'冰箱那盒剩飯，膠帶還封著。',cold:'碗底下的桌面是涼的，什麼都沒有。',chain:'大門從裡面反鎖著。聿舟進門後沒人來過。',
 two:'聿舟說，他只拿了兩只碗。',line:'紅線只有一截，是從電扇拆下來的。',cloth:'昨晚那只碗，還倒扣在藍布上。',chip:'兩只碗底的缺口完全吻合。',knot:'櫃子裡的筷子，死結沒有動過。',bare:'手上這雙筷子沒有紅線。'}
const boards={rice:['中間那碗飯，是哪來的？',[['聿舟多盛了一碗',['pot']],['有人把剩飯拿出來熱過',['left']],['底下墊了東西，才會一直燙',['cold']],['外面的人端進來的',['chain']]]],
 set:['桌上多出來這副，是哪來的？',[['聿舟又把櫃子裡那副拿出來',['cloth','bare']],['有人解開紅線，換過筷子',['knot']],['只是一只長得很像的碗',['chip']]]]}
function clue(k){if(s.clues.includes(k))return;s.clues.push(k);s.notes.push(clues[k])}
const thinking=()=>s.n===12&&!s.flags.rice?'rice':s.n===16?'set':''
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
if(s&&s.n===19&&s.x.trip<3&&(s.x.trip>0||s.inv.length)&&s.x.st?.loop===undefined){s.x.trip=0;s.r=5;s.inv=[];s.q=[]} // 舊存檔：樓梯間改版，從玄關重新出門
function start(){
 s={n:0,r:3,q:[],inv:[],sel:0,notes:[],flags:{},fan:0,box:0,cups:0,temp:[0,0],light:0,who:0,seat:0,set:0,tests:[],wind:[],clues:['warm','memo'],board:{rice:['','','',''],set:['','','']},row:0,took:0,four:1,plan:{t:[2,1],a:[1,1],y:[4,2],p:[0,0],r:[3,0],small:0,turn:0,pick:''},rot:5,raise:0,x:newX(),tips:0,level:0,miss:0,mute:s?.mute||false,guide:false,tm:newTm()}
 home=false;panel='';view=''
 play(`#BLACK
（現代，台灣。這場雨下到第五天了。）
#CG010
我叫林以安，二十九歲，在家接案畫插圖。這棟老公寓的三樓，是我們的家。
#BG004
@130
我男朋友叫周聿舟，工程師，大我兩歲。每天下班，他都會先傳訊息問我要喝什麼。
#${T.two}
我們都忙，有時候一整天說不到幾句話。但是不管多晚，晚飯一定一起吃。
兩個人，兩副碗筷。一直都是這樣。
#BLACK
!put
直到那天晚上，桌上多了一副。
#X_leak
（那天傍晚，六點多。窗框又滲水了。一滴一滴，落進書桌下的臉盆。）
#CG011
（今晚要交的稿子還沒畫完。以安卻把一張房仲廣告翻到背面，補完陽台的欄杆。圓桌外面多了一個鉛筆畫的方框。）
以安：周聿舟，你又改我的圖。
#
!buzz
（手機亮了。）`)
}
const btn=(id,label,cl='',off)=>'<button data-do="'+id+'" class="'+cl+'"'+(off?' disabled':'')+'>'+label+'</button>'
const row=(...a)=>'<div class="row">'+a.join('')+'</div>'
const p=t=>'<p>'+t+'</p>'
const GLYPH={SOUP:()=>'<svg viewBox="445 875 195 195"><image href="'+src('OBJ005')+'" width="900" height="1600"/></svg>',STK:()=>sticks(),STR:()=>sticks(1),TH3:()=>thread(60,44.6,1.15,-4,1),THR:()=>'<svg viewBox="0 0 100 100" fill="none" stroke="#cf473c" stroke-width="5" stroke-linecap="round"><ellipse cx="44" cy="44" rx="26" ry="20"/><ellipse cx="56" cy="54" rx="25" ry="20" stroke="#a8322b"/><path d="M20 52q-8 16 2 30M80 46q12-10 8-26"/><circle cx="22" cy="83" r="3"/><circle cx="88" cy="19" r="3"/></svg>'}
const sticks=m=>'<svg viewBox="0 0 100 100"><g stroke-linecap="round" stroke-width="5"><path d="M16 82 78 12M28 88 88 20" stroke="#1d100a" stroke-width="7"/><path d="M16 82 78 12M28 88 88 20" stroke="#6b3c22"/></g>'+(m?'<path d="M38 50 56 66M41 46 59 62M44 42 62 58M56 64q8 14-2 24M58 62q16 6 18 20" fill="none" stroke="#a8322b" stroke-width="4" stroke-linecap="round"/>':'')+'</svg>'
const thread=(x,y,k,r,loose)=>'<svg viewBox="0 0 900 1600"><g transform="translate('+x*9+' '+y*16+') rotate('+r+') scale('+k+')" fill="none" stroke-linecap="round"><g stroke="#2a0a08" stroke-width="6" opacity=".6" transform="translate(1 3)">'+thr(loose)+'</g><g stroke="#b23a31" stroke-width="3.4">'+thr(loose)+'</g></g></svg>'
const thr=l=>l?'<path d="M-34 6q12-20 30-8t30-4q14-10 22 2M-34 6l-5-4M48-4l5 5"/>':'<path d="M-6-9v18M0-9v18M6-9v18M6 8q6 10 1 20M0 9q-8 8-5 18"/>'
// Keep the old layer names valid in saved dialogue queues.
GLYPH.X_sit=()=>hallShadow.picture(false,s.light&2?-13:0)
// 夜04：空椅後面牆上的影子，頭先轉過來
GLYPH.X_turned=()=>'<svg class="turned" viewBox="0 0 900 1600" fill="#03050a"><path d="M452 590q0-98 50-122 24-10 34-18v-34h36v34q10 8 34 18 50 24 50 122z"/><g class="head"><path d="M554 292q44 0 46 56 0 46-24 68-22 16-44 0-24-22-24-68 2-56 46-56z"/><path d="M510 330q-14 52-10 106l12-22 4 34 10-46zM598 330q14 52 10 106l-12-22-4 34-10-46z"/><path class="nose" d="M514 340l-24 26 24 10z"/></g></svg>'
GLYPH.X_ear=()=>hallShadow.picture(false,-13,1).replace('specter','specter cocked')
GLYPH.X_earing=()=>hallShadow.picture(false,-13,2)
GLYPH.X_faced=()=>GLYPH.X_turned().replace('turned','turned faced')
GLYPH.X_plate=()=>'<svg class="plate" viewBox="0 0 900 1600"><g text-anchor="middle">'+PLATE()+'</g></svg>'
GLYPH.X_stand=()=>hallShadow.picture(true)
const revisedArt=new Set(['X_shelf_bowl','CG024','CG025','CG003','CG005','CG006','CG007','X_mid2','X_right2'])
const src=k=>'art/'+k+'.webp'+(revisedArt.has(k)?'?v=17':'')
const art=k=>GLYPH[k]?GLYPH[k]():'<img alt="" draggable="false" src="'+src(k)+'">'
const layers=v=>(v+roomPatch(v)).split('+').filter(Boolean).map(k=>k.startsWith('SK')?sketch(+k[2]):art(k)).join('')
const MARK='<span class="mark"></span>'
const CAB=[86,45,28,13] // 電視櫃沒關緊的那扇門
function hit(id,label,x,y,w,h,inner=''){return '<button class="hit" aria-label="'+label+'" data-do="'+id+'" style="left:'+x+'%;top:'+y+'%;width:'+w+'%;height:'+h+'%">'+inner+'</button>'}
// 草圖：補了兩張椅子，門會撞到
function sketch(){
 const chair=(x,y,r)=>'<g transform="translate('+x+' '+y+') rotate('+r+')"><path d="M-17-13h34v26h-34zM-19-19h38"/></g>'
 return '<svg class="sketch" viewBox="0 0 360 640" aria-hidden="true"><rect width="360" height="640" fill="#1d1510"/><g transform="rotate(-3 180 270)"><rect x="28" y="92" width="304" height="372" fill="#d9ccb0"/><g stroke="#a89a7f" opacity=".35"><path d="M52 118h120M52 130h180M52 142h150M230 440h80M210 428h100"/></g><g fill="none" stroke="#4a443d" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M58 170h244v232h-244zM66 178h228M58 178v-8"/>'+Array.from({length:15},(_,i)=>'<path d="M'+(68+i*16)+' 170v10"/>').join('')+'<path d="M58 302v84h84" stroke-width="3"/><path d="M58 302a84 84 0 0 1 84 84" stroke-dasharray="5 6"/>'+'<path d="M132 226h102v102h-102z"/><circle cx="183" cy="277" r="38"/>'+chair(118,318,-55)+chair(256,262,90)+'</g></g></svg>'
}
function hall(arm=''){
 const {n,light}=s
 if(n!==18)return n>18?'X_hall_top+X_curtain':'BG006'
 return (light&1?'X_hall_top+X_pair_short':'X_hall_lamp+X_pair_long'+arm)+(light&2?'+X_curtain':'+FX014')+(s.x.mimic?'+X_ear':'+X_sit')+(light&4?'':(light&1?'+FX013':'+FX012')+'+OBJ015')
}
function scene(){
 const {n,r,flags,fan,box,light}=s
 let pic,a='',acts=''
 if(view==='box19'){const v=boxScene();pic=v.pic;a=v.a}else
 if(view==='win'||view==='sofa'){const v=roomView();pic=v.pic;a=v.a}else
 if(view==='steps'){const v=arcadeView();pic=v.pic;a=v.a}else
 if(view==='fan'){
  pic=fan===3?(RM().hung?'X_fan_locked':'CG018b'):['CG015','CG016','CG017','','X_fan_locked','CG031'][fan]
  if(fan===0)a=hit('guard','電扇網罩',52,31,68,40)+hit('plug','插頭',8,68,20,14)
  if(fan===1)a=hit('guard','電扇網罩',52,31,68,40)
  if(fan===2)a=hit('thread','扇軸',52,31,40,22)
  if(fan===3)a=RM().hung?hit('guard','掛好的網罩',52,31,68,40,s.sel?GLINT:''):hit('lock','拆下的網罩',19,55,32,32,s.sel?GLINT:'')
  if(fan===4)a=hit('plug','插頭',18,77,34,12)
 }else if(view==='box'){
  pic=['CG047','CG047','BG007+X_driver','BG007'][box]
  if(box<2)a=hit('lid','打開工具箱',50,50,80,34)
  if(box===2)a=hit('driver','十字起子',66,59,26,20)
 }else if(view==='cab'){
  pic='X_shelf_bowl';a=hit('notch','最上層的碗',29,34,28,13)+hit('tied','碗旁邊的筷子',59,39,32,11)
 }else if(r===0){
  pic='BG003b'
  if(n===1)a+=hit('fan','電扇',18,42,24,40)
  if(n===1&&box<3)a+=hit('box','電視櫃',...CAB)
  if(n<21&&!flags['tv'+(n>=17)])a+=hit('tv','電視',88,30,24,17)
 }else if(r===1){
  pic=n<6?'BG001':n<9?T.three:n<11?T.soup:n===11?T.done:n<15?'BG001':n<20?T.next:n<23?'BG001':n===23?'BG010':'CG028'+(n<26?'+TH3':'')
  if(n===12&&!flags.rice)a+=hit('cold','餐桌中間',50,45,34,13)
  if(n===5||n===8||n===19||n===20)a+=hit('table','餐桌',50,56,92,26)
  if(n===6||n===9)for(const i of [0,1,2])a+=hit('feel'+i,sides[i],[20,50,80][i],[55.5,44,55.5][i],24,11)
  if(n===10)for(const i of [0,1,2])a+=hit('chop'+i,sides[i],[20,50,80][i],[55.5,44,55.5][i],24,11)
  if(n===11)a+=hit('mid','中間的碗',50,44,30,12)
  if(n===21)a+=hit('chair','右邊的椅子',90,48,20,20,MARK)
  if(n===24)a+=hit('found','空椅前的桌面',59,45,34,14,MARK)
  if(n<20&&!flags.rain)a+=hit('window','窗戶',27,22,36,30)
 }else if(r===2){
  pic='BG005'+(n>=8?'+OBJ023':'')+(n>=3?'+OBJ025':'')+(n===16?'+OBJ022':'')
  if(n===2||n===15)a+=hit('cook','電鍋',9,50,22,16)
  if(n===12&&!flags.rice)a+=hit('potin','電鍋',9,50,22,16)+hit('fridge','冰箱',88,44,20,36)
  if(n===2)a+=hit('memo','冰箱上的便條',88,36,20,16)
  if(n===3)a+=hit('pencil','圖紙和鉛筆',27,57.5,19,7,'<span class="paper"></span>')
  if(n===7)a+=hit('pot','湯鍋',66,48,16,10)
  if(n===12)a+=hit('sink','水槽',43,53,30,10)
  if(n===13||n===16)a+=hit('cab','櫥櫃',44,20,36,27)
 }else if(r===3){
  pic=n>=23?'BG009':'BG002'+(n?'+OBJ024':'')
  if(!n||n===14&&!flags.mom||n>0&&n<4&&!flags.shop)a+=hit('phone','手機',22,58,18,7)
  if(n===14||n===22)a+=hit('bed','床',73,66,52,34)
  if(n===1&&!isDone('basin'))a+=hit('win','漏水的窗框',36,24,30,26,MARK)
  if(n===1&&!isDone('paper'))a+=hit('paper','畫紙',13,64,24,8,MARK)
  else if(n<3&&!flags.desk)a+=hit('desk','畫紙',13,64,24,8)
 }else if(r===4){
  pic=hall()
  if(n===18){
   a+=hit('shadow','牆上的影子',55,46,18,24,s.sel?GLINT:'')
   a+=hit('light0','立燈',67,42,12,13)+hit('light1','窗戶',83,37,20,36)
   if(!(light&4))a+=hit('light2','椅子',67,62,20,17)
   if(isDone('trace')&&!s.x.mimic)a+=hit('notit','站著的影子',42,66,26,8)
  }
 }else if(r===6){
  const v=stairScene();pic=v.pic;a=v.a;acts=v.acts||''
 }else if(r===7){
  pic='BG012+X_arc';a=s.x.trip>3?arcadeScene():''
 }else{
  pic='BG004'
  if(n===4)a+=hit('door','大門',38,49,34,50,MARK)
  if(n===19&&s.x.trip<5)a+=hit('out','大門',38,49,34,50,MARK)
  if(n===12&&!flags.rice)a+=hit('chain','大門',38,49,34,50)
  if(n<21&&!flags.shoes)a+=hit('shoes','拖鞋',67,79,28,10)
 }
 if(homeTrip()&&!view)a+=homeScene(r)
 a+=roomScene(r)
 const dark=n>=23&&r!==1&&r!==3
 return '<div class="room'+(dark?' night':'')+(s.guide?' guides':'')+'">'+layers(pic)+a+'</div>'+(!view&&thinking()||n===16?'<div class="acts">'+btn('board','想一想')+'</div>':r===1&&n===25?'<div class="acts">'+btn('step','再靠近一點')+'</div>':r===4&&n===18?'<div class="acts">'+btn('raise0','以安抬手')+btn('raise1','請聿舟抬手')+(RM().t2&&!isDone('trace')?btn('trace','比對描圖','main'):'')+'</div>':acts?'<div class="acts">'+acts+'</div>':'')
}
function render(){
 const cue=!home&&s.q[0]?.[4]
 if(cue)s.q[0][4]=''
 if(!home)try{localStorage.setItem(key,JSON.stringify(s))}catch{saved=false}
 let html=''
 if(home)html='<div class="title"><div class="mast"><small>ＮＡＭＥＢＯＵＮＤ</small><h1>寄名</h1><span class="seal">壹</span><p class="sub">多一副碗筷</p></div><div class="titlebar"><p>第一章　・　第三位客人</p>'+btn(s?'resume':'start',s?(s.n===END&&!s.q.length?'章末紀錄':'繼續遊戲'):'開始遊戲','main')+row(s?btn('reset','重新開始','quiet'):'',btn('credits','製作與授權','quiet'))+'</div></div>'
 else{
  const {n,r,q,inv,sel}=s,idle=!q.length&&n===1&&r===3&&!(isDone('basin')&&isDone('paper')),tie=inv.includes(2)&&inv.includes(4)&&!q.length // 第一次組合道具，提示到綁好為止
  html='<header>'+btn('menu','☰ 選單')+'<b>'+rooms[r]+'</b><span>'+(r>5?'19:20':steps[n][0])+'</span>'+btn('notes','筆記')+btn('hint','提示')+'</header><div class="play">'+scene()+'<nav>'+(view?btn('back','‹ 返回'):paths[r].map((v,i)=>btn('go'+v,(i?'':'‹ ')+rooms[v]+(i?' ›':''))).join(''))+'</nav></div>'+(saved?'':'<div class="task"><b>未存檔</b>此瀏覽器無法儲存進度。</div>')+(tie?'<div class="task tip" role="status"><b>組合</b>'+(sel===2?'再點木筷，綁在一起。':sel===4?'再點紅棉線，綁在一起。':'先點紅棉線，再點木筷。')+'</div>':'')+(idle&&!view?'<div class="task tip" role="status"><b>先處理</b>窗框在漏水，畫紙也鬆了。點發亮的地方。</div>':'')+'<footer>'
  for(let i=0;i<5;i++)html+=inv[i]?btn('pick'+inv[i],'<span class="item">'+art(items[inv[i]][1])+'</span><span class="sr">'+items[inv[i]][0]+'</span>','slot'+(inv[i]===sel?' chosen':tie&&(inv[i]===2||inv[i]===4)?' pair-up':'')):'<span class="slot"></span>'
  html+=btn(sel?'inspect':'help',sel?'查看'+items[sel][0]:'玩法','quiet')+'</footer>'
  if(q.length){
   const [who,line,pic,face]=q[0]
   html+=btn('talk',(pic==='BLACK'?'<span class="still"></span>':pic?'<span class="still'+(face?' dim':'')+(cue==='turn'||cue==='rise'||cue==='grab'?' '+cue:'')+'">'+layers(pic)+'</span>':'')+(face?'<img class="face f'+face+'" alt="" src="'+src('CG'+face)+'">':'')+'<span class="line'+(who?'':' thought')+'">'+(who?'<b>'+who+'</b>':'')+line+'<i>▼</i></span>','speech'+(pic?' film':''))
   q.slice(1,4).forEach(v=>{v[2].split('+').forEach(load);v[3]&&load('CG'+v[3])})
  }else if(n===END&&!panel)panel='end'
 }
 game.innerHTML=html+(panel?modal():'')
 if(cue==='rise')hallShadow.play(game.querySelector('.still.rise'),k=>sfx(k))
 else if(cue)sfx(cue)
 if(view==='bend')bendPaint()
}
const loaded={}
function load(k){if(k&&k!=='BLACK'&&!k.startsWith('SK')&&!GLYPH[k]&&!loaded[k]){loaded[k]=new Image;loaded[k].src=src(k)}}
let fresh=-1 // 剛寫下的那筆紀錄
const same=(a,b,...k)=>k.every(v=>a[v]===b[v])
const pair=(f)=>s.tests.find(a=>s.tests.some(b=>f(a,b)))
const byWho=()=>pair((a,b)=>same(a,b,'seat','set')&&a.who!==b.who)
const bySeat=()=>pair((a,b)=>a.who&&b.who&&a.set===b.set&&a.seat!==b.seat)
const bySet=()=>pair((a,b)=>a.who&&b.who&&a.seat===b.seat&&a.set!==b.set)
// 四次內要弄清楚三件事：換人、換座位、換餐具
const TRIES=4,FACTS=[['換個人坐，會不會不一樣？','換成聿舟坐，就多一副。'],['跟坐哪裡有關係嗎？','聿舟換了座位，還是多一副。'],['跟用什麼碗有關係嗎？','聿舟換了碗，還是多一副。']]
const found=()=>[byWho(),bySeat(),bySet()]
const seatArt=o=>'BG001+'+['OBJ017','OBJ018','OBJ019','OBJ020'][o.who*2+o.seat]
const setArt=o=>o.set?'OBJ007':'OBJ001+OBJ002'
const result=o=>seatArt(o)+(o.who?'+OBJ003':'')+'+'+setArt(o)
function modal(){
 let t,b=''
 const {n,cups,who,seat,set,tests,last}=s||{}
 if(PZ[panel]){t=PZ[panel].t;b=pzBody(panel)}
 switch(panel){
 case 'credits':t='製作與授權';b=p('寄名　第一部・第一章試玩版\n靜態插圖為本專案以 AI 圖像工具製作，走廊影子、草圖與紅線以程式繪製。\n雨、敲門、開箱、碗筷、椅子、布料等為真人錄音，影子的驚悚音效取自 Freesound，其餘短音由程式合成。\n人物配音為 AI 合成語音（Google Gemini 3.8 Flash TTS），虛構聲線，試音中，只有部分台詞。')+'<p><a href="https://commons.wikimedia.org/wiki/File:Rain_(1).ogg" target="_blank" rel="noopener">Rain (1)</a> · ezwa（pdsounds.org）· 公有領域</p>'+p('物件錄音：stephan、chocoholic、thore（pdsounds.org，經 Wikimedia Commons）· 公有領域。錄音均經剪輯並調整音量。\n影子音效：bewareofkites20、ericnorcross81、loudernoises、Tommi3426、craigsmith、IENBA、qubodup、courtneyeck（freesound.org）· CC0 1.0。');break
 case 'reset':t='重頭開始？';b=p('將覆蓋這個瀏覽器的第一章進度。')+btn('start','確認重玩','main')+btn('close','取消');break
 case 'menu':t='第三位客人';b=p(saved?'已自動儲存在此瀏覽器。':'此瀏覽器無法儲存進度。')+btn('mute',s.mute?'開啟聲音':'關閉聲音')+btn('guide',s.guide?'隱藏互動點':'標示可互動處')+btn('time','遊玩時間　'+mmss(s.tm.all))+btn('help','玩法')+btn('credits','製作與授權')+btn('home','回標題');break
 case 'time':t='遊玩時間';b=timeBody()+p('回標題、切到別的畫面，或三分鐘沒有動作，都不會計時。紀錄只留在這個瀏覽器。');break
 case 'help':t='屋內探索';b=p('點場景裡的物件調查。點下方地名移動，點對話往下讀。')+p('點一下道具拿在手上，再點要使用的地方。再點一次道具就能放下。右下角可以查看細節。')+p('有些道具可以組合。先點一件，再點另一件。')+p('找不到路時，試試「提示」，或在選單開啟互動點。');break
 case 'notes':t='以安的筆記';b='<div class="reading">'+(s.notes.map(p).join('')||p('雨一直下。記得把畫稿交出去。'))+'</div>';break
 case 'hint':t='想一想';const h=n===12&&s.flags.rice?['','把碗洗好','水槽裡還剩最後一只碗。','點廚房的水槽。']:tripHint()||steps[n];b=p(h[1])+h.slice(2,2+s.level).map(p).join('')+(s.level<h.length-2?btn('more',['給我一點方向','看具體做法','直接看答案'][s.level]):btn('guide',s.guide?'隱藏互動點':'標示可互動處'))+(n===20?btn('skiptest','跳過這題，繼續劇情 ›','skip'):'');break
 case 'inspect':t=items[s.sel][0];b='<span class="item big">'+art(items[s.sel][1])+'</span>'+p(items[s.sel][2])+(s.sel===13&&s.r===6?btn('unbend','拉直它','main'):'');break
 case 'memo':t='冰箱上的便條';b='<div class="memos"><p>一個人一杯米。\n再多就是稀飯了。　<i>舟</i></p><p>這包是新米，\n水比米的刻度<b>少半格</b>。　<i>舟</i></p><p>要帶便當，\n再加一杯。</p><p>明天早上吃蛋餅，\n<b>不帶便當！</b>　<i>安</i></p></div>';break
 case 'wind':t='纏住的扇軸';b=(s.x.tv?tvArt(s.x.tv):'')+windArt()+p('七圈線疊在一起。從沒被壓住的那圈開始抽，抽錯了會彈回去。');break
 case 'potin':t='電鍋內鍋';b=potArt()+p('內壁留著一圈飯漬，是剛煮好時的高度。一格，剛好盛一碗。')+p('鍋裡少了幾碗？')+row(btn('fewer','－'),'<strong>'+s.took+' 碗</strong>',btn('moref','＋'))+btn('tookok','記下來','main');break
 case 'board':t=boards[thinking()||'set'][0];b=boardArt(thinking()||'set');break
 case 'plan':t='陽台的桌椅';b=planArt()+row(btn('rub0','擦掉一張椅子'),btn('rub2',s.plan.small?'桌子畫回原樣':'把桌子畫小'),s.plan.small?btn('rub3','桌子轉向'):'')+btn('swing','開門試試','main');break
 case 'match':t='兩只碗底';b='<div class="pair"><figure>'+art('OBJ013')+'<figcaption>櫃子裡</figcaption></figure><figure><span style="transform:rotate('+s.rot*30+'deg)">'+art('OBJ013')+'</span><figcaption>聿舟手上</figcaption></figure></div>'+p('兩只碗底都有青魚。轉到同一個方向，才比得出來。')+row(btn('spin0','↺'),btn('spin1','↻'))+btn('fit','疊起來比對','main');break
 case 'cook':t='晚飯';b=riceArt()+p('今晚該煮幾杯？水加到哪裡？便條上都有寫。')+row(btn('less','－'),'<strong>米 '+cups+' 杯</strong>',btn('plus','＋'))+row(btn('wless','－'),'<strong>水 '+s.x.water/2+' 格</strong>',btn('wplus','＋'))+btn('memo','看便條','quiet')+btn('boil','按下開關','main');break
 case 'test':t='再擺一次';b=btn('skiptest','跳過這題，繼續劇情 ›','skip')+'<div class="pic stage">'+layers(last?result(last):'BG001')+'</div>'
  +(tests.length<TRIES?
   row('<small>誰坐下</small>',...people.map((v,i)=>btn('who'+i,v,who===i?'selected':'',i&&!tests.length&&!s.flags.count)))
   +row('<small>座位</small>',...seats.map((v,i)=>btn('seat'+i,v,seat===i?'selected':'')))
   +row('<small>餐具</small>',...sets.map((v,i)=>btn('set'+i,v,set===i?'selected':'')))
   +btn('run','擺兩副，數到十（還剩 '+(TRIES-tests.length)+' 次）','main')
  :p('四次用完了，還有事情沒弄清楚。跟前面試過的比，一次只換一樣，才知道是哪一件造成的。'+(tests.filter(v=>!v.who).length>1?'以安坐的時候換哪裡都是兩副，要看座位和碗，得請聿舟坐。':''))+btn('again','收掉，重新試四次','main'))
  +'<h3>要弄清楚的事　'+found().filter(Boolean).length+'／3</h3><ul class="facts">'+FACTS.map(([ask,ans],i)=>found()[i]?'<li class="known">✓ '+ans+'</li>':'<li>？ '+ask+'</li>').join('')+'</ul>'
  +(tests.length?'<h3>試過的擺法</h3>':'')+tests.map((o,i)=>'<div class="rec'+(fresh===i?' fresh'+(warning?' known':''):'')+'">'+people[o.who]+'　'+seats[o.seat]+'　'+sets[o.set]+'　／　<b>'+(o.who?'三副':'兩副')+'</b></div>').reverse().join('')
  break
 case 'end':t='第一章　完';b=p('第三位客人')+p('查看提示 '+s.tips+' 次\n額外發現 '+s.notes.filter(x=>x.startsWith('◇')).length+' 則')+timeBody()+btn('review','回看筆記')+btn('home','回標題')+btn('reset','重新試玩');break
 }
 return '<div class="veil"><section class="card" role="dialog" aria-modal="true">'+row('<h2>'+t+'</h2>',panel==='end'?'':btn('close','×','close'))+b+(warning?'<p role="status" class="clue warn">'+warning+'</p>':'')+'</section></div>'
}
// 扇軸：七圈線互相壓著，只有完全沒被壓住的那圈抽得動
const LOOPS=[[0,129],[51,232],[103,283],[154,335],[206,25],[257,77],[309,180]],STACK=[3,6,1,4,0,5,2] // STACK 由下往上
const at=d=>[150+104*Math.cos(d*Math.PI/180),150+104*Math.sin(d*Math.PI/180)]
const crosses=(i,j)=>{const [a,b]=[...LOOPS[i]].sort((x,y)=>x-y);return LOOPS[j].filter(v=>v>a&&v<b).length===1}
const stuck=i=>STACK.slice(STACK.indexOf(i)+1).some(j=>!s.wind.includes(j)&&crosses(i,j))
function windArt(){
 const left=STACK.filter(i=>!s.wind.includes(i)),L=(i,w,c)=>{const [x,y]=at(LOOPS[i][0]),[u,v]=at(LOOPS[i][1]);return '<path d="M'+x+' '+y+'L'+u+' '+v+'" stroke="'+c+'" stroke-width="'+w+'"/>'}
 return '<div class="knot"><svg viewBox="0 0 300 300"><rect width="300" height="300" fill="#2b2018"/><circle cx="150" cy="150" r="112" fill="#3b2f22" stroke="#1a130d" stroke-width="4"/><circle cx="150" cy="150" r="30" fill="#8a6a3c" stroke="#1a130d" stroke-width="4"/>'+left.map(i=>L(i,15,'#150b07')+L(i,8,'#bd4137')+L(i,1.5,'#f0a08c')).join('')+'</svg>'+left.map(i=>{const [x,y]=at(LOOPS[i][0]);return btn('pull'+i,i+1,'').replace('<button','<button aria-label="第'+(i+1)+'圈" style="left:'+((x-150)*1.2/3+50)+'%;top:'+((y-150)*1.2/3+50)+'%"')}).join('')+'</div>'
}
// 陽台草圖：5×4 格。門往裡開，佔左下四格。室外機固定，排水孔不能壓
const AC=9,DRAIN=18,ARC=[10,11,15,16],PIECES={t:'桌',a:'以安',y:'聿舟',p:'蔥',r:'曬衣架'}
const size=k=>k==='r'?[2,1]:k!=='t'?[1,1]:!s.plan.small?[2,2]:s.plan.turn?[2,1]:[1,2]
const cells=k=>{const [x,y]=s.plan[k],[w,h]=size(k),o=[];for(let j=0;j<h;j++)for(let i=0;i<w;i++)o.push((y+j)*5+x+i);return o}
const near=(a,b)=>Math.abs(a%5-b%5)+Math.abs((a/5|0)-(b/5|0))===1
const fits=k=>{const [x,y]=s.plan[k],[w,h]=size(k);return x+w<=5&&y+h<=4&&!cells(k).some(c=>c===AC||Object.keys(PIECES).some(v=>v!==k&&cells(v).includes(c)))}
function planArt(){
 const o=s.plan,at={}
 for(const k in PIECES)cells(k).forEach((c,i)=>at[c]=[k,i])
 return '<div class="plan">'+Array.from({length:20},(_,i)=>{const v=at[i],n=v?.[0]
  return btn('cell'+String(i).padStart(2,'0'),i===AC?'室外機':n?(v[1]?'':PIECES[n]):i===DRAIN?'排水孔':'',(ARC.includes(i)?'arc ':'')+(n?'pc '+n+(o.pick===n?' pick':''):i===AC?'fixed':i===DRAIN?'drain':''))}).join('')+'<svg viewBox="0 0 100 100" preserveAspectRatio="none"><path d="M0 0v100h100" stroke-width="5"/><path d="M0 0A100 100 0 0 1 100 100" stroke-dasharray="5 5" stroke-width="2"/></svg></div>'
  +'<p class="muted">'+(o.pick?'再點要放的格子（大件以左上角為準）。':'上排是欄杆，左下是門。點家具，再點要放的格子。')+'</p>'
  +'<ul class="rules"><li>門要能開到底，排水孔不能壓住</li><li>以安「我們要面對面坐。」</li><li>以安「蔥放我旁邊，坐著就澆得到。」</li><li>聿舟「別讓我貼著室外機吹熱風。」</li><li>蔥和曬衣架都要靠著欄杆</li><li>每張椅子、曬衣架都走得到</li></ul>'
}
function planCell(i){
 const o=s.plan,on=Object.keys(PIECES).find(k=>cells(k).includes(i))
 if(on===o.pick&&on&&size(on).join()==='1,1'){o.pick='';return}
 if(on&&on!==o.pick){o.pick=on;return}
 if(!o.pick)return
 const k=o.pick,old=o[k];o[k]=[i%5,i/5|0]
 if(!fits(k)){o[k]=old;return fail('這裡放不下。')}
 o.pick='';sfx('put')
}
function planWrong(){
 const c=Object.fromEntries(Object.keys(PIECES).map(k=>[k,cells(k)])),all=Object.values(c).flat(),[a]=c.a,[y]=c.y,[tx,ty]=s.plan.t,[w,h]=size('t')
 if(all.some(v=>ARC.includes(v)))return '門才開一點就卡住了。虛線裡還有東西。'
 if(all.includes(DRAIN))return '排水孔被壓住了。下雨會淹進客廳。'
 const X=v=>v%5,Y=v=>v/5|0,facing=(p,q)=>Y(p)===Y(q)&&Y(p)>=ty&&Y(p)<ty+h&&X(p)===tx-1&&X(q)===tx+w||X(p)===X(q)&&X(p)>=tx&&X(p)<tx+w&&Y(p)===ty-1&&Y(q)===ty+h
 if(!facing(a,y)&&!facing(y,a))return '以安「這樣我看不到你啊。」兩張椅子要隔著桌子正對著。'
 if(c.p[0]>4||c.r[0]>4)return '蔥和曬衣架得靠著欄杆，才曬得到太陽。'
 if(!near(a,c.p[0]))return '以安「蔥太遠了，我澆不到。」'
 if(near(y,AC))return '聿舟「我整個背都是熱風。」'
 const seen=new Set(ARC),q=[...ARC];while(q.length){const v=q.pop();for(let d=0;d<20;d++)if(near(v,d)&&d!==AC&&!all.includes(d)&&!seen.has(d)){seen.add(d);q.push(d)}}
 if([c.a,c.y].some(v=>![...seen].some(d=>near(d,v[0])))||!c.r.some(v=>seen.has(v+5)))return '東西都擺好了，人卻走不過去。'
 return ''
}
function potArt(){return '<div class="pic potpic"><svg viewBox="0 0 300 220"><rect width="300" height="220" fill="#1d1712"/><path d="M60 30h180v150q0 20-20 20H80q-20 0-20-20z" fill="#8f9693" stroke="#d5d8d2" stroke-width="5"/><path d="M68 124q82-12 164 0v54q0 14-14 14H82q-14 0-14-14z" fill="#f1ead9"/><path d="M68 60q82-10 164 0" fill="none" stroke="#f1ead9" stroke-width="3" stroke-dasharray="3 7"/><g stroke="#333" stroke-width="2.5">'+[0,1,2,3,4].map(i=>'<path d="M216 '+(188-i*32)+'h16"/>').join('')+'</g></svg></div>'}
function boardArt(k){
 const b=s.board[k],rows=boards[k][1],seen=s.clues.filter(c=>k==='rice'?['warm','memo','pot','left','cold','chain'].includes(c):['two','line','cloth','chip','knot','bare'].includes(c))
 return p('把不可能的劃掉。每一個說法，配一條能推翻它的線索。')+rows.map((v,i)=>btn('row'+i,'<b>'+v[0]+'？</b><small>'+(b[i]?'不對。'+clues[b[i]]:'還沒辦法推翻')+'</small>','claim'+(s.row===i?' selected':''))).join('')+'<h3>手上的線索</h3><div class="chips">'+seen.map(c=>btn('clue_'+c,clues[c],b.includes(c)?'used':'')).join('')+'</div>'+btn('solve','這樣就說得通了','main')
}
function deduced(){s.r=2;play(`#X_shelf_bowl
!bowl
（她把櫃門推到剩一指寬。喀。裡頭有瓷器輕碰的聲音。）
#CG037
!dread
（她又拉開。藍布深處，白色足圈露出半圈。一截斷掉的魚尾。）
#X_shelf_bowl
（她挪了半步，那裡又只有木板。）
#CG025
以安：你手上那個……先別放下。
以安：你剛剛說要收哪一副？
@134
聿舟：……兩副都收掉。妳不要再碰了。
#
@119
以安：昨天你說怕我燙到，我就當你真的怕我燙到。
以安：可是你剛才，連看都沒看。
@134
（他沒看我，目光移向走廊。）
聿舟：妳先站到我這邊來。
@
!bowl
（他把手上的碗放進水槽，瓷底磕了一聲。她也把那雙筷子扔了進去。）
以安：走廊怎麼了？你一直在看那邊。`);s.inv=[]}
function served(){next('桌子畫小了一半，兩張椅子都留著，門也開得了。');play(`#BG001
以安：桌子買小一點就好了。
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
以安：我在問你耶。
#${T.three}
（三碗飯都冒著煙。她伸手，想先把碗挪開。）`)
 s.notes.push('聿舟盛了兩碗飯。桌上有三副碗筷。')}
// 樓梯間與騎樓：SPOT 是畫面上可以點的位置（中心 x、y、寬、高，百分比）
const SPOT={plate:[19,41,13,6],shoes:[26,60,26,11],win:[47,41,29,30],floor:[68,34,12,7],glass:[36,45,56,52]}
const PLATE=()=>{const v=land();return '<text x="174" y="668" font-size="27" fill="#17130e">'+v.d+'</text><text x="609" y="568" font-size="46" fill="#d9cfae">'+v.f+'</text>'}
const stairPic=k=>'BG011'+(LANDS[k].shoe?'+X_st_shoes':'')+(LANDS[k].sign?'+X_st_sign':'')+'+X_plate'+k
for(let k=0;k<4;k++)GLYPH['X_plate'+k]=()=>{const old=s.x.land;s.x.land=k;const o=GLYPH.X_plate();s.x.land=old;return o}
function look(i){const v=land();play([v.d===2?'（門牌尾數是 2。）':'（門牌尾數是 3。跟他們家一樣。）',v.shoe?'（大人和小孩的雨鞋，還有一袋空瓶。是回收阿姨家。）':'（兩雙拖鞋。她的那雙，鞋頭朝外。）',v.sign?'（早餐店的招牌跟窗戶一樣高，光直接照進來。）':'（早餐店的招牌在很下面，要低頭才看得到。）','（樓層牌寫著「'+v.f+'」。螺絲是鬆的。）'][i])}
function tripHint(){const x=s.x,rh=roomHint()||arcadeHint();if(rh)return rh
 if(s.n===18&&s.light===7&&s.raise===3)return isDone('trace')?['','看清楚是哪一道','燈、窗、椅子都動過了。有一道影子從來沒有變。','點坐著的那道影子。']:['','比對兩張描圖','人會動，牆不會動。','按「比對描圖」，把門框和牆腳線疊在一起。']
 if(s.n!==19||x.trip>4)return
 return x.trip<2?stairHint():[,['','看清楚玻璃裡的地上','地上的鞋印，比兩個人多。','點騎樓的玻璃，把不是他們的鞋印點出來。']][x.trip-3]
}
const solved={
 basin(){s.notes.push('窗縫有兩個地方在進水。臉盆和水杯剛好接住。');if(isDone('paper'))play('以安：好。去看看客廳那個聲音。')},
 paper(){s.notes.push('桌上的膠帶痕，跟畫紙對上了。欄杆那一邊朝上。');play('#X_bench+X_aTape\n!cloth\n（膠帶一條一條接上。畫的是陽台，欄杆在最上面。）'+(isDone('basin')?'\n以安：好。去看看客廳那個聲音。':''))},
 mesh(){s.fan=4;s.inv=s.inv.filter(v=>v!==1);s.sel=0;play('#X_fan_locked+X_aScrewFan\n!screw\n（螺絲一圈一圈轉緊。）\n#X_fan_locked\n（網罩不晃了，起子也收回箱子。插頭還在地上。）')},
 bag(){next('聿舟回來了，提著兩杯一樣的飲料。他那袋差點被鄰居帶走。');play(`#CG012
鄰居：哎呀，差一點。走了走了，車要跑了！
（聿舟把袋子換回來。電梯門關上了。）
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
（以安接過袋子，掛在餐廳門旁的掛鉤上。聿舟去洗手。）
以安：洗完來餐廳，幫我看一下草圖。`)},
 trace(){s.notes.push('對齊牆角以後，只有坐著的那道影子，從頭到尾沒動過位置。');play('（門框對上了。牆腳也對上了。站著的影子換了長短，坐著的那道，一點都沒動。）\n以安：是哪一道，再看一次。')},
 exit(){s.x.trip=3;s.r=7;view='';s.notes.push('腳步聲一直跟到一樓。門一開，就停了。');play(`#X_aTug
!screw
（勾到了。鐵閂鏽住，只動了一半。）
!foot2
（樓上有腳步聲，一階接一階，越來越快。）
@136
聿舟：它下來了。
@120
以安：別回頭，一起拉！
#X_aTug
!latch
（喀。鐵閂整根滑開。）
!foot3
（最後一階。就在背後。）
#BG013+X_aOpen
!cut
（門開了。她拉著他跨出去。身後什麼聲音都沒有。）
#BG012+X_arc
（騎樓下有人收雨傘。鐵捲門降了一半。以安聽見車聲，才把聿舟的手放開。）
聿舟：出來了。
以安：我們剛才到底在幾樓？
（旁邊有一整面玻璃，映著他們剛才走過的地面。）`)},
 prints(){arcadeStart();s.notes.push('玻璃裡有第三排鞋印，停在聿舟背後。回頭看，地上只有兩排。');play(`#CG033
!dread
（第三排停在聿舟背後的柱腳。）
#BG012+X_arc
（她回頭。地上只有兩排。）
@119
以安：鞋印到這裡就停了。它走了嗎？
@136
聿舟：不知道。說不定還站在這裡。
@120
以安：地上撒點粉，它一走動就看得出來。
@136
聿舟：早餐店有麵粉，平常拿來吸地上的油。鐵捲門旁邊就有一包。`)}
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
（他拉開椅子，把隔熱墊擺到桌上。她轉身去廚房端湯。）`)}
 else{next('端湯回來再摸一次。左邊不燙，中間燙，右邊不燙。');play(`#CG035
!odd
（中間的飯面慢慢陷出兩道細溝。她湊近，飯粒又鬆開了。）
#CG036
（剛喝空的湯勺裡，躺著一截蔥。）
以安：你又挑給我喔？
聿舟・廚房：什麼？
#${T.soup}
（水聲還在。空椅的坐墊往下陷了一點。她扭頭，聿舟正拿毛巾擦手，從廚房回來。）
@115
以安：是不是底下墊了什麼？
（她拿起自己面前的筷子。）`)}
}
function run(){
 const {who,seat,set}=s,o={who,seat,set},pic='#'+result(o)+'\n',f=s.flags,had=found()
 if(s.tests.length>=TRIES)return
 fresh=s.tests.findIndex(v=>same(v,o,'who','seat','set'))
 if(fresh>=0){warning='這種擺法試過了，不算次數。換一樣再試。';return}
 s.last=o;sfx(who?'odd':'put')
 fresh=s.tests.push(o)-1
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
 const now=found()
 FACTS.forEach(([,ans],i)=>{if(now[i]&&!had[i])s.notes.push(ans)})
 if(now.every(Boolean))return act('person')
 if(now.some((v,i)=>v&&!had[i]))return
 if(s.tests.length>=TRIES)return
 if(!who&&s.tests.some(v=>v!==o&&!v.who))warning='以安坐，換哪裡都是兩副。要看座位或碗有沒有關係，得請聿舟坐。'
 else if(s.tests.length>1)warning='跟前面任何一次比，都不只換了一樣。這次看不出是哪一件造成的。'
}
function act(a){
 if(a!=='talk'){warning='';fresh=-1}
 if(a.startsWith('z_'))return pzAct(a)
 if(/^look\d$/.test(a))return look(+a[4])
 if(stairAct(a)||roomAct(a)||arcadeAct(a))return
 const i=Number(a.slice(-1))
 if(/^pull\d$/.test(a)){
  if(stuck(i)){s.wind.pop();return fail('被別圈壓住了。一扯，剛才抽掉的那圈又縮了回去。')}
  s.wind.push(i);sfx('thread');s.x.tv=Math.max(s.x.tv,s.wind.length>=6?3:s.wind.length>=3?2:1)
  if(s.wind.length===LOOPS.length){panel='';s.fan=3;s.inv.push(2);s.notes.push('從扇軸上拆下一截暗紅棉線，兩頭都打了結。先收著。');play('（最後一圈鬆開了。棉線滑進她的手心。）\n以安：留著綁東西好了。\n#CG018b+X_aFall\n!tool\n（她一縮手，碰翻了碟子。螺絲叮叮叮地彈開，滾進沙發底下。）\n以安：……好吧。')}
  return}
 if(/^row\d$/.test(a)){s.row=i;return}
 if(a.startsWith('clue_')){
  const b=s.board[thinking()],k=a.slice(5),j=b.indexOf(k);if(j>=0)b[j]='';if(j!==s.row)b[s.row]=k
  const e=b.indexOf('');if(j!==s.row&&e>=0)s.row=e
  sfx('pencil');return}
 if(/^cell\d\d$/.test(a))return planCell(Number(a.slice(-2)))
 if(/^rub\d$/.test(a)){
  if(i===0)return fail('以安「不行。一人一張，少一張都不行。」')
  const o=s.plan,k=i===2?'small':'turn';o[k]^=1
  if(!fits('t')){o[k]^=1;return fail('旁邊擺了東西，放不下。先把桌子旁邊清開。')}
  sfx('erase');return}
 if(/^spin\d$/.test(a)){s.rot=(s.rot+(i?1:11))%12;sfx('put');return}
 if(/^chop\d$/.test(a)){if(i===1)a='mid';else{play('（這碗早就不燙了。筷子碰下去，就只是飯。）');return}}
 if(/^raise\d$/.test(a)){
  if(s.light&1){play('（頂燈底下，影子全縮在腳邊。手抬起來也看不出是誰。）');return}
  const had=s.raise;s.raise|=1<<i
  play('#'+hall(i?'_y':'_a')+(i?'\n以安：你把手舉起來。\n（中間那道影子把手抬到耳邊，小指微微彎著。）':'\n（她抬了一下手。左邊那道影子也抬手。）'))
  if(had!==3&&s.raise===3){s.notes.push('左邊的影子是我，中間的是聿舟。坐著的那道，誰抬手它都不動。');play(`#${hall()}
（椅子上的那一個沒動。）
@117
以安：……你看得到嗎？
@135
（聿舟往她身前挪了半步。）
聿舟：妳退後一點。`)}
  return}
 if(/^go\d$/.test(a)){
  if(s.n===1&&s.r===3&&!(isDone('basin')&&isDone('paper'))){play('以安：先等一下。水都要滴到畫稿上了。');return}
  if(s.n===19&&s.x.trip===0&&i===0){play('（她的鞋還沒穿好。大門就在旁邊。）');return}
  s.r=i;view=''
  if(i===1&&(s.n===5||s.n===19&&s.x.trip>4))return act('table')
  if(i===1&&s.n===23)return act('door2')
  if(s.n===4&&!s.flags['k'+i]&&(i===0||i===5)){s.flags['k'+i]=1;play(i?'!knock\n（敲門聲就在門板後面。）':'!knock\n（玄關的門又響了兩下。）\n以安：來了來了。')}
  if(i===1&&s.n===17&&!s.flags.left){s.flags.left=1;play('（桌上剩下他們自己的兩副碗筷。中間那個位置，又空了。）')}
  if(i===4&&s.n===17){next('走廊牆上有三道影子。家裡只有兩個人。');play(`#${hall()}
!dread
（牆上有兩道站著的影子。椅子上還坐著一道。）
以安：聿舟，先不要動。`)}
  return}
 if(/^pick\d$/.test(a)&&s.sel+i===6&&s.sel!==i&&s.sel*i===8){s.inv=s.inv.filter(v=>v!==2&&v!==4);s.inv.push(5);s.sel=0;play('#X_bench+X_aMark\n!thread\n（紅線在筷子上繞了三圈，打了個死結。）\n以安：這樣就認得出來了。');return}
 if(/^pick\d+$/.test(a)){const k=+a.slice(4);if(s.sel&&s.sel!==k&&combine(s.sel,k))return;s.sel=s.sel===k?0:k;return}
 if(/^feel\d$/.test(a))return feel(i)
 if(/^who\d$/.test(a)){s.who=i;return}
 if(/^seat\d$/.test(a)){s.seat=i;return}
 if(/^set\d$/.test(a)){s.set=i;return}
 if(/^light\d$/.test(a)){
  const old=s.light;if(i===2&&old&4)return
  const before=hall()
  s.light^=1<<i;if(i!==2)sfx(['lamp','curtain'][i])
  if(s.flags['l'+i])return
  s.flags['l'+i]=1
  s.notes.push(['改開頂燈，兩人的影子縮到腳下。坐著的那道沒變。','拉上窗簾，車燈照不進來。坐著的那道還在。','椅子搬走了。那道影子還坐在原來的高度。'][i])
  play('#'+(i===2?before:hall())+'\n'+['（頂燈亮了，兩人的影子縮到腳下。）\n以安：它怎麼沒變？','（車燈從窗簾後滑過。）\n!breath\n聿舟：窗戶關好了。','以安：這張椅子，你昨天不是說要搬回房間？\n聿舟：……搬到一半，我就睡著了。\n以安：你抓這邊。我不想走到它前面。\n#'+hall()+'\n!chair\n（椅子搬開了。那個人還坐在原來的高度。）'][i]);return
 }
 switch(a){
 case 'copytime':copyTime();break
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
以安：你也挑今天要交稿的時候。
@
（水滴打在桌角。臉盆沒接準，畫紙的膠帶也鬆了一邊。）
以安：先顧這邊。`)}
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
  if(s.fan===3){if(s.sel!==1){play('（網罩只是掛著，一碰就晃。要用起子鎖緊。）');break}
   s.x.done.push('mesh');solved.mesh();break}
  if(s.sel!==1){play(s.inv.includes(1)?'（起子還在旁邊，沒拿在手上。）':'（網罩底下有一顆十字螺絲。徒手轉不動。）\n以安：工具箱……他修完電視，塞回電視櫃了吧。');break}
  s.fan=2;s.sel=0;play('#CG016+X_aScrewFan\n!unscrew\n（螺絲轉下來，先放在碟子裡。）\n#CG017\n（軸心繞著一小截暗紅棉線，兩頭都打了結。）\n以安：你從哪裡捲來的？');break
 case 'thread':panel='wind';break
 case 'lock':if(s.sel===19){panel='mesh';break}
  play(s.inv.includes(19)?'（螺絲找回來了。拿在手上，再裝。）':'（網罩擺得回去，可是沒有螺絲，鎖不住。）\n以安：滾到沙發底下去了。');break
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
（廚房裡的湯蓋碰了兩下。以安看了一眼時間。）
以安：該去煮飯了。`);break
 case 'box':view='box';if(s.box<2)sfx('lid');break
 case 'lid':s.box=2;sfx('latch');setTimeout(()=>sfx('lid'),350);break // 點一次就開：扣環彈開，接著掀蓋
 case 'driver':s.box=3;s.inv.push(1);sfx('tool');play('〔操作〕點一下道具拿在手上，再點要使用的地方。再點一次道具就能放下。');break
 case 'cook':
  if(s.n===15){next('聿舟拿了兩只碗。桌上又多出一副，碗底也有斷尾的青魚。');play(`（她把鍋蓋扶正，再回頭。）
#X_g23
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
#X_g23
（她指著中間。這次他沒回頭數。）
聿舟：妳別碰。我來。
以安：等一下。你拿高一點。
#X_g23+OBJ013
（碗底露出一截斷尾的青魚。）
@117
以安：碗你拿著。筷子給我。
#X_g23
（她把中間那雙筷子抽走，緊緊握在手裡。兩個人走到上櫃前面。）`);s.inv.push(4);s.clues.push('two','line');s.row=0;break}
  panel='cook';break
 case 'less':s.cups=Math.max(0,s.cups-1);break
 case 'plus':s.cups=Math.min(5,s.cups+1);sfx('rice');break
 case 'wless':s.x.water=Math.max(0,s.x.water-1);break
 case 'wplus':s.x.water=Math.min(8,s.x.water+1);break
 case 'boil':
  if(s.cups!==2)return fail('米再算一下。今晚就兩個人，明天不帶便當。')
  if(s.x.water!==3)return fail(s.x.water>3?'水太多了，會變稀飯。倒掉一點。':'水太少了，飯心會硬硬的。')
  next('電鍋裡煮了兩杯米，兩人份。');play(`#CG032
!cook
以安：兩杯。明天早上吃蛋餅。
（飯煮上了。她把湯轉小火，擦乾手。房仲廣告上，陽台那張桌子旁還空著。）
以安：飯還要一下。先把草圖畫完好了。`);break
 case 'pencil':next('陽台草圖上多了兩張椅子。');
  play(`#SK1
!pencil
（她補了兩張椅子。靠陽台門那張，椅背壓住了開門的弧線。）
#CG032
!cook
（鉛筆尖才剛離開畫紙，電鍋喀的一聲跳了起來。）
!knock
（叩、叩。玄關有人在敲門。）
聿舟・門外：以安，我兩手都拿著飲料。幫我開一下門。
以安：等一下，我去開。`);break
 case 'door':if(s.flags.bag){panel='bag';break}s.flags.bag=1;panel='bag';play(`#CG012
鄰居：阿舟！電梯幫我按一下！回收車要走了！
（聿舟把兩杯飲料換到右手，伸長左手。）
聿舟：有有有。阿姨，袋子底下破了。
鄰居：哎喲，難怪越提越輕！
（他用鞋尖把一只空瓶撥回電梯裡。）
鄰居：等等，你手上那袋是不是我家的？
聿舟：店員把整棟的都掛在一起。樓上兩袋我先放鞋櫃了。
（標籤都被雨淋糊了。袋子上全是水氣，看不到裡面。）
以安：你們先別走，我對一下。先擦乾才看得到冰塊。`);break
 case 'table':
  if(s.n===5){panel='plan';if(s.flags.plan)break;s.flags.plan=1;play(`#SK1
（聿舟擦著手回來，看見桌上的草圖。）
聿舟：我坐這，妳陽台門就打不開了。
以安：對啊，你很佔位子。
聿舟：那擦掉我這張。
（她沒理他，把橡皮擦拿了過來。）`)}
  else if(s.n===8){
   if(s.sel!==6){play('（湯還端在手上。先點物品欄裡的湯鍋，再點餐桌放下。）');break}
   s.inv=s.inv.filter(v=>v!==6);next();play(`#${T.soup}
!put
（湯端上來了。聿舟把浮在自己碗裡的一截蔥撈給她。她一口喝掉。）
（湯裡還有幾截。他去廚房沖掉手上的湯汁。）
（左右兩碗的白煙都散了。中間那縷還在。）
以安：……怎麼只剩那碗在冒煙？`)}
  else if(s.n===19){next();panel='test';play(`#${T.next}
（他們沒再吃。兩人把菜收進冰箱。）
（聿舟把水槽裡那只碗洗好，放到瀝水架。）
#CG027
（以安擺好兩副碗筷，把椅子拉開。聿舟站在門框外，手搭著門邊。）`)}
  else if(s.n===20)panel='test'
  break
 case 'swing':{const bad=planWrong();if(bad)return fail(bad);sfx('put');served();break}
 case 'notch':clue('cloth');if(s.clues.includes('chip'))play('（缺口的位置一模一樣。）');else panel='match';break
 case 'fit':
  if(s.rot)return fail('魚的方向還沒對上，看不出缺口是不是同一個位置。')
  panel='';play(`#CG025
!odd
（藍條紋布上，昨晚擱的那副還在。兩條魚，尾巴都缺在同一個地方。）`);clue('chip');break
 case 'tied':
  if(s.sel!==4){play('（紅線還綁在這雙筷子上。拿手上那雙過來比比看。）');break}
  s.sel=0;play('!stick\n（兩雙並排。櫃子裡這雙，紅線三圈，死結跟昨晚一樣緊。手上這雙什麼都沒有，連綁過的壓痕都沒有。）');clue('knot');clue('bare');break
 case 'cold':play('（她把手掌貼在中間那塊桌面上。涼的。底下也沒有墊東西。）');clue('cold');break
 case 'fridge':play('（冰箱裡有一盒昨天的剩飯。封口的膠帶，一角都沒掀過。）');clue('left');break
 case 'chain':play('（門從裡面反鎖著，是聿舟進門時順手轉上的。門口只有他們的拖鞋。）');clue('chain');break
 case 'potin':panel=s.clues.includes('pot')?'':'potin';if(!panel)play('（少了兩碗。跟聿舟盛的一樣。）');break
 case 'fewer':s.took=Math.max(0,s.took-1);break
 case 'moref':s.took=Math.min(5,s.took+1);break
 case 'tookok':if(s.took!==2)return fail('再對一次飯漬和現在的高度。');panel='';clue('pot');play('以安：兩碗。他真的只盛了兩碗。');break
 case 'solve':{
  const k=thinking(),b=s.board[k]
  if(b.includes(''))return fail('還有說法沒被推翻。線索不夠的話，再去找找。')
  if(boards[k][1].some((v,j)=>!v[1].includes(b[j])))return fail('有的線索推翻不了那個說法。再想想。')
  panel=''
  if(k==='set'){next('櫃子裡那副沒有動過。桌上多出來的，是另外一副一模一樣的。');deduced();break}
  s.flags.rice=1;s.level=0;s.notes.push('不是多盛，不是剩飯，也沒有人來過。那碗飯不是我們家煮的。');play(`（飯只盛出去兩碗。剩飯沒動過。門反鎖著。桌面是涼的。）
@115
以安：那這碗飯……不是我們家煮的。
@
（浴室的水聲停了。聿舟擦著頭髮走進廚房。）
聿舟：怎麼還沒洗？
以安：……要洗了。`);s.r=2;break}
 case 'found':next('空椅前的桌上有一截紅線。我明明把它綁在櫃子裡那雙筷子上。');play(`#CG028+TH3
!dread
（是紅線。兩頭都打了結。）
（她明明把它綁在櫃子裡。）
（她想看得更清楚一點。）`);break
 case 'pot':next();s.inv.push(6);play(`#CG020
!cook
（以安關火，墊好隔熱布。）
聿舟：那個陽台，妳畫完了？
以安：剩盆栽。你要種什麼？
聿舟：蔥。
以安：你明明每次都挑掉。
聿舟：妳每次都撿去吃啊。
#
（她把整鍋湯端了起來。）
以安：好燙好燙。快讓我放到桌上。`);break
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
（他們把兩邊的飯吃完。中間那雙筷子，誰都沒碰。）
以安：你先去洗澡，桌子我收。中間那碗我拿去倒掉。`)}
  else if(s.n===11){next();s.r=2;play(`#CG021
!pour
（以安把那碗沒動過的飯撥進廚餘桶。水槽裡只剩最後一只碗。）
（浴室傳來水聲。她開了水龍頭，又關上。）
以安：我只煮了兩杯米，他也只盛了兩碗。
以安：那這碗飯，到底是哪來的？
〔操作〕到各處找線索，再按「想一想」，把不可能的說法一個一個推翻。`)}
  break
 case 'sink':if(!s.flags.rice){play('以安：先等一下。這碗飯是哪來的，我還沒想通。');break}
  next('碗底有一條青花小魚，尾巴缺了一角。是我以前摔過的那只。');s.inv.push(3,4);play(`#BG005+OBJ023+OBJ013
（她把碗倒過來。青花小魚的尾巴，剛好缺了一角。）
以安：這是我以前摔過的那只。
聿舟：都缺成這樣了，丟掉好了。
以安：又沒缺在嘴巴碰的地方。
#
（她擦乾碗，拿了塊藍條紋布。）
以安：先放上面。這樣明天就知道你拿了幾只。
（碗有缺口，認得出來。可是筷子每雙都長得一樣。得綁個東西做記號。）
〔操作〕道具可以組合。先點下方的紅棉線，再點木筷，就能綁在一起。`);break
 case 'cab':
  if(s.n===16){view='cab';sfx('lid');if(!s.flags.cab){s.flags.cab=1;play(`#CG024
（聿舟右手扶住上櫃的尖角，左手托著碗。以安習慣性地低了頭。）
以安：我早就不會撞到了。
聿舟：嗯。……一定要現在看嗎？
以安：現在看。`)}break}
  if(s.sel===4){play('以安：就這樣放進去，明天又多一雙，怎麼分？');break}
  if(s.sel===2){play('（紅線得先綁在東西上。）');break}
  if(!s.sel){play(s.inv.length>1?'（最上層還空著。碗和筷子都還在流理台上。）':'（還有一件沒放進來。）');break}
  s.inv=s.inv.filter(v=>v!==s.sel);s.sel=0;sfx('bowl')
  if(s.inv.length){play(s.inv[0]===5||s.inv[0]===3?'（放好了。還有一件。）':'（碗倒扣在藍條紋布上。還有那雙筷子。）');break}
  next('青魚碗和綁了紅線的筷子，收在廚房最上層，底下墊了藍條紋布。');play(`#X_shelf_bowl
（碗倒扣在最上層，魚尾朝外。綁了紅線的筷子就擱在旁邊。）
（最上層太高。她是踩著房間那張舊木椅放上去的。）
聿舟：椅子我等一下搬回去。
聿舟：妳今天還要畫多久？
以安：你困就先睡。
聿舟：我等妳。
#
（她把手機帶回房間，繼續趕稿。下筆前，手指在媽媽的電話號碼上停了一會兒。）`);s.r=3;break
 // 第二晚
 case 'bed':
  if(s.n===14){next('隔天傍晚。我看著他把兩副碗筷放上桌。');s.r=2;play(`#BLACK
（凌晨一點，她關掉桌燈。他在沙發上睡著了，手機還握在手裡。）
（隔天傍晚。雨小了，還沒停。）
#X_g22
（她站在廚房門邊，看著聿舟把兩副碗筷分別放在靠窗和靠門的位置。）
聿舟：林老師，這樣可以開飯了嗎？
以安：可以。今天給你一百分。
#
（電鍋蓋滑了一下，沒有蓋好。）`)}
  else{next('凌晨兩點，聿舟不在床上。');play(`#BG002+OBJ024
（燈關了。躺下後，她的手一直搭在他的手背上。）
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
  if(!isDone('trace')){panel='trace';break}
  if(!s.x.mimic){s.x.mimic=1;s.notes.push('我們都放下手以後，坐著的影子照著聿舟的樣子，把手抬到耳邊。');load('CG041');play('#'+hall().replace('X_ear','X_earing')+`
!mimic
（兩人都已經放下手。坐著的影子慢了半拍，照著聿舟剛才的樣子，把手抬到耳邊。連微彎的小指都一樣。）
@117
以安：你把手放下。
@135
聿舟：……妳現在抓著的就是我的手。
#${hall()}
（她低頭。兩隻手都在她眼前。）
!crack
（牆上那隻手還懸著。影子的頭，歪向他們這邊。）`);break}
  const top='X_hall_top+X_pair_short+X_curtain+'
  next('換了燈，拉上窗簾，搬走椅子。第三道影子還在。它站起來的時候，腳沒有碰到地。');s.r=5
  play(`#${top}X_stand
!rise
（那道影子站了起來。它的腳，離地有一個手掌高。）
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
以安：剛剛在廚房，你一直看走廊，還叫我站到你那邊。
以安：那時候我什麼都還沒看到。你怎麼知道那裡有東西？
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
（她穿好鞋，一把牽住他。）
@120
以安：先下樓。`);break
 case 'notit':play('（這兩道，跟著燈縮到腳邊去了。是他們自己的影子。）');break
 case 'run':run();break
 case 'again':s.tests=[];s.last=null;s.notes=s.notes.filter(v=>!FACTS.some(f=>f[1]===v));sfx('put');break
 case 'skiptest':if(s.n===20){s.flags.skipped=1;act('person')}break
 case 'person':
  next('在家裡試過的兩個位置、兩種碗，只要坐下的是聿舟，就會多一副。');play(`@120
以安：在家裡，剛才試過的兩個位置……只要坐下來的是你，就會多一副。
@136
聿舟：嗯。
@119
以安：你剛說你不進去。是不是早就想過要自己留在這裡？
#BG001
（試過的碗都收上了餐車。聿舟在廚房門口擦手。以安把兩張椅子推回桌下。）
（他還站在門邊，沒有要進來的意思。她看看他，又看看右邊那張空椅子。那是他的位子。）
@120
以安：過來坐。
@136
聿舟：……我站著就好。
@120
以安：那我幫你拉椅子。`);break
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
（他終於抬頭看她。）
#BG001
（兩人把餐桌收乾淨。最後一雙筷子擱進筷筒時，客廳又響了一聲。）
!click
喀噠。
以安：你有設鬧鐘嗎？
聿舟：星期六，早上十點。
以安：九點半。還要去買早餐。
聿舟：好。九點半。
（她沒再問了。餐廳的燈關掉，兩個人一起回了房間。）
#
以安：睡吧。明天再想。`);s.r=3;break
 // 凌晨
 case 'door2':next('凌晨兩點十四分，他在對一張空椅子說話。');play(`#BG010
（餐廳的門半掩著。燈關著，只有廚房透出一點光。）
#CG028
（聿舟背對著門坐在桌邊。對面那張椅子上，沒有人。）
聿舟：我知道。
（他低下頭，聽了一會兒。）
聿舟：再給我一點時間。
（他伸手按住桌緣。）
聿舟：她什麼都不知道。
!stick
（他把手邊的木筷磕齊。喀。又輕輕磕了一次。）
（他把兩手都擱到膝上。）
#CG038a
（對面那雙筷子，一長一短。）
#CG038b
!stick
（長的那根往回退了一截。喀。停了一下，又退了一點。）
#CG028
（聿舟連眼睛都沒抬。）
#CG028+TH3
（空椅前面的桌上，有一小截紅紅的東西。）`);break
 case 'step':next();play(`#CG029
!bag
（腳下一聲脆響。掛在門邊的飲料袋不知什麼時候掉了下來。）
#CG028+X_turned
!neck
（空椅後面那道影子，先轉過頭。）
#CG030+X_faced
!turn
（隔了一拍，聿舟才回頭。）
#BLACK
!cut
（他一直都知道。）`);break
 default:panel=a
 }
}
game.addEventListener('click',e=>{
 if(game.querySelector('.shadow-playing'))return
 const el=e.target.closest('button[data-do]')
 const talking=!home&&s.q.length
 if(!el||(talking?el.dataset.do!=='talk':panel&&!el.closest('.card')))return
 const was=panel,top=document.querySelector('.card')?.scrollTop||0
 wake();act(el.dataset.do);render();ambience();voice()
 if(panel&&panel===was){
  const card=document.querySelector('.card'),note=card.querySelector('.warn'),hit=card.querySelector('.fresh')||card.querySelector('[data-do="'+el.dataset.do+'"]')
  card.scrollTop=top
  if(fresh>=0)hit?.scrollIntoView({block:'nearest'})
  // 提示出現在下緣時，別蓋住剛按的按鈕
  if(note&&hit)card.scrollTop+=Math.max(0,hit.getBoundingClientRect().bottom+12-note.getBoundingClientRect().top)
 }
})
if(stairsOnly&&!s){start();home=true;s.tm=newTm(1);Object.assign(s,{n:19,r:5,q:[]});s.x=newX(['basin','paper','mesh','bag','trace'])} // 試玩用：網址加 #stairs 直接從出門開始，存檔分開
render()
// 進場後在背景依序備好常用場景，換房間不閃黑
addEventListener('load',()=>['X_nobasin','X_noglass','X_nopencil','X_nocloth','X_nodrip','X_night','BG002','X_leak','CG010','CG011','CG111','CG112','BG003b','CG049','CG048','BG006','BG001','BG005','BG004','CG015','CG047','BG007','X_driver','OBJ024'].forEach(load))
