'use strict'
// 樓梯間三關：找東西、拿去用、場景改變，再拿到下一件。狀態都在 s.x.st
// g：1 停電　2 繞圈　3 鐵門。open 收音機已拆　tie 紅線綁在哪一層（-1 沒綁）　proof 已證明繞圈　pull 勾門閂次數
Object.assign(items,{
 7:['手電筒','IT_torch','床底下找到的。按了沒反應，電池倉是空的。'],
 8:['兩顆電池','IT_cells','從收音機裡倒出來的。還是溫的。'],
 9:['亮著的手電筒','IT_torch','裝了電池，光有點黃。可以照路。'],
 10:['紅棉線','IT_thread','綁在扶手上的。兩頭都打了結，跟櫃子裡那截一模一樣。'],
 11:['舊鎖頭','IT_lock','鑰匙早就不見了。黃銅的，沉甸甸。'],
 12:['綁了鎖頭的紅線','IT_plumb','線垂下去會是直的。碰到底，手上感覺得到。'],
 13:['鐵衣架','IT_hanger','洗衣店給的那種。鐵絲很軟，徒手就扳得動。'],
 14:['鐵絲鉤','IT_hook','衣架扳直做的。前面彎了一個鉤。']})
const newStair=()=>({g:1,open:0,tie:-1,proof:0,pull:0,up:0,bend:0,loop:0,took:[]})
const ST=()=>s.x.st
const has=k=>s.inv.includes(k)
function gain(k){if(!has(k))s.inv.push(k);s.sel=0}
function lose(...k){s.inv=s.inv.filter(v=>!k.includes(v));s.sel=0}
// 兩件道具點在一起，先點哪一件都可以
const COMBO={'7+8':()=>{lose(7,8);gain(9);play(`#X_bench+X_aTorch
!torch
（電池推進去，蓋子轉緊。光閃了一下，亮了。）
聿舟：還能用。`);if(s.r===6)lightUp()},
 '10+11':()=>{if(!ST().proof){s.sel=0;return play('以安：線先留著。我想在扶手上做個記號。')}
  lose(10,11);gain(12);play('#X_bench+X_aPlumb\n!thread\n（紅線穿過鎖環，繞兩圈，拉緊。）\n以安：垂下去，就知道下面有多深。')}}
function combine(a,b){const f=COMBO[Math.min(a,b)+'+'+Math.max(a,b)];if(f)f();return !!f}
const prop=(k,x,y,w,rot=0,cl='')=>'<img class="prop '+cl+'" alt="" draggable="false" src="'+src(k)+'" style="left:'+x+'%;top:'+y+'%;width:'+w+'%;transform:translate(-50%,-50%) rotate('+rot+'deg)">'
const SP={bag:[26,73,30,17],stairs:[68,77,34,13],rail:[78,62,20,12],gap:[59,68.5,16,8],bench:[26,62.5,20,5],hook:[47,35,18,11],plate:[19,41,13,6],shoes:[26,57.5,24,6],win:[47,47,28,13],floor:[68,34,12,7]}

// 綁在扶手上的紅線
const knot=cl=>'<svg class="prop '+cl+'" viewBox="0 0 100 150" style="left:77.5%;top:63%;width:13%;transform:translate(-50%,-50%)" fill="none" stroke-linecap="round"><g stroke="#3a0806" stroke-width="9"><path d="M34 22l22 26M42 16l22 26M50 10l22 26"/></g><g stroke="#d8402f" stroke-width="5"><path class="wrap" pathLength="1" d="M34 22l22 26M42 16l22 26M50 10l22 26"/><path class="wrap late" pathLength="1" d="M56 46q-14 22-4 44t-6 44M60 44q10 20 2 38t8 34" stroke-width="3.5"/><circle cx="58" cy="45" r="5" fill="#d8402f"/></g></svg>'
// 道具的動作：工具碰到東西、東西改變。畫在對話插圖上，CSS 負責動
const act_=(cl,b)=>()=>'<i class="fxs '+cl+'">'+b+'</i>',im=(k,cl)=>'<img alt="" class="'+cl+'" src="'+src(k)+'">'
Object.assign(GLYPH,{
 X_bench:()=>'<i class="bench"></i>',
 X_aScrew:act_('screwing','<svg class="cross" viewBox="0 0 40 40"><circle cx="20" cy="20" r="15" fill="#a8a294" stroke="#201d18" stroke-width="3"/><path d="M20 9v22M9 20h22" stroke="#201d18" stroke-width="5"/></svg>'+'<svg class="tool" viewBox="0 0 100 300"><path d="M44 6h12l3 14-4 150H45L41 20z" fill="#9fa6a4" stroke="#262b2b" stroke-width="2"/><path d="M48 10l2 158" stroke="#e8eeec" stroke-width="3"/><path d="M36 170h28l6 20v88q0 16-20 16t-20-16v-88z" fill="#b9652a" stroke="#3a1c0a" stroke-width="3"/><path class="ridge" d="M38 196v84M50 192v94M62 196v84" stroke="#f0a765" stroke-width="5" stroke-linecap="round"/></svg>'),
 X_aCells:act_('cells',im('IT_cells','')),
 X_aTorch:act_('loading',im('IT_cells','c')+im('IT_torch','t')+'<b class="glow"></b>'),
 X_aPlumb:act_('tying',im('IT_thread','t')+im('IT_lock','c')+im('IT_plumb','done')),
 X_aTie:()=>knot('draw'),
 X_aDrop:act_('dropping',im('IT_plumb','c')),
 X_aHang:act_('hanging',im('IT_plumb','c')),
 X_aPull:()=>'<img alt="" class="jerk" src="'+src('CG043')+'">',
 X_aTug:()=>'<img alt="" class="tug" src="'+src('CG045b')+'">',
 X_aOpen:()=>'<img alt="" class="opening" src="'+src('BG013_open')+'">',
 X_aRoll:act_('rolling',im('IT_torch','c'))})
const GLINT='<span class="glint"></span>'
const use=(...a)=>hit(...a,s.sel?GLINT:'') // 手上有道具時，能用道具的位置一起泛光

// 停電後可以回家找東西：手電筒在臥室床底，起子在客廳電視櫃的工具箱
const homeTrip=()=>s.n===19&&s.x.trip===1&&ST()?.g===1
function homeScene(r){const t=ST()
 if(r===3&&!has(7)&&!has(9))return prop('IT_torch',57,80.5,13,38,'pick under')+hit('underBed','床底下',57,80,34,11)
 if(r===0&&!has(1)&&!t.open)return hit('box19','電視櫃',...CAB)
 return ''}
function boxScene(){return s.x.tb?{pic:'BG007+X_driver',a:hit('driver19','十字起子',66,59,26,20)}:{pic:'CG047',a:hit('lid19','打開工具箱',50,50,80,34)}}
function stairScene(){
 const t=ST()
 if(view==='radio'){
  return {pic:t.open?'CG042b':'CG042',a:t.open?'':hit('screw','收音機背面的螺絲',50,52,62,26,s.sel?GLINT:'<span class="spark"></span>')}
 }
 if(view==='bend'){return {pic:'CG046',a:bendArt()}
 }
 if(t.g===3&&!t.up)return {pic:'BG013',a:prop('IT_lock',44,86,9,60)+hit('bolt','門外的鐵閂',...SP3.bolt,s.sel?GLINT:s.flags.bolt?'':MARK),acts:btn('climb','↑ 回二樓')}
 const k=s.x.land,v=LANDS[k]
 let a='',pic=stairPic(k)
 if(k===0){a+=prop('X_rbag',26,73,30)
  if(t.g===1)a+=(t.open?'':'<i class="ember" style="left:23%;top:68%"></i>')+hit('rbag','地上的回收袋',...SP.bag)}
 if(t.g===1)return {pic,a:a+'<div class="blackout"></div>'+hit('dark','往下的樓梯',...SP.stairs),acts:btn('home19','‹ 回家裡')}
 a+=hit('look0','門牌',...SP.plate)+hit('look1','鞋架',...SP.shoes)+hit('look2','窗外',...SP.win)+hit('look3','樓層牌',...SP.floor)
 if(v.d===2&&!t.took.includes(11))a+=prop('IT_lock',26,62.5,9,0,'pick')+hit('takeLock','鞋架底下的鎖頭',...SP.bench)
 if(v.d===2&&!t.took.includes(13))a+=prop('IT_hanger',47,35,17,0,'pick swing')+hit('takeHanger','掛在窗框上的衣架',...SP.hook)
 if(t.g===2){
  if(!t.took.includes(10)&&k===0&&t.loop||t.tie===k)a+=knot(t.proof?'':'sway')
  a+=use('rail','扶手',...SP.rail)+hit('gap','樓梯中間的縫',...SP.gap,s.sel?GLINT:t.proof&&!s.flags.gap?MARK:'')}
 return {pic,a:a+'<div class="beam"></div>',acts:t.g===3?btn('descend','↓ 到鐵門'):btn('up','↑ 上一層')+btn('down','↓ 下一層')}
}
const SP3={bolt:[72,48,32,16]}

// 用錯時說出差在哪裡
const NOPE=(at,k)=>play(({
 rail:{9:'（光照在扶手上。木頭磨得發亮，'+(ST().proof?'沒有別的東西。）':'上面什麼記號都沒有。）'),11:'（鎖頭掛不住，一放就滑下去。要能綁的。）',12:'（綁在這裡，只會掛在扶手邊。要垂得到底下才有用。）',13:'（衣架掛在扶手上，風一吹就掉。要能綁緊的。）'},
 gap:{9:'（光往下照，照不到底。得有東西真的垂下去。）',13:'（衣架太輕，還沒下去就卡在扶手中間。）'}})[at][k]||'（太大了，放不進去。）')
function stairAct(a){ // 回傳 true 表示已處理
 if(!s||s.n!==19)return false
 if(s.x.trip===0&&a==='out'){leaveHome();return true}
 if(homeTrip()&&s.r!==6)return homeAct(a)
 const t=ST();if(s.r!==6||!t)return false
 const sel=s.sel
 switch(a){
 case 'rbag':view='radio';if(!s.flags.rbag){s.flags.rbag=1;play(`（昨天在電梯口破掉的那袋。阿姨說今天再來拿。）
!radio
（瓶罐中間有一台收音機，還亮著，沙沙地響。）
收音機：……這場雨，今天是第六天……`)}return true
 case 'screw':if(t.open)return true
  if(!sel){play('（背面的電池蓋，鎖著一顆十字螺絲。指甲轉不動。）'+(has(1)?'':'\n聿舟：起子在家裡。早上鎖完門鏈，我收回電視櫃的工具箱了。'));return true}
  if(sel!==1){play('（這個轉不動螺絲。要十字頭的。）');return true}
  t.open=1;lose(1);gain(8);play(`#CG042+X_aScrew
!unscrew
（螺絲一圈一圈鬆開。）
#CG042b+X_aCells
!tool
（兩顆電池倒進她手心。還是溫的。）
#CG042b
!radio
（收音機沒有停。）
收音機：……歡迎光臨。請問幾位？
@119
以安：……聿舟。電池在我手上。
#CG042b
!whisper
收音機：三位。裡面坐。
（那盞小燈，這才熄了。）`);s.notes.push('收音機的電池拿掉了，它還在說話。它說，三位。');return true
 case 'dark':
  if(sel===7&&!has(8)){play('（按了又按。沒有電。）\n以安：要先找到電池。');return true}
  play(s.flags.dark?'（還是什麼都看不到。要有光。）':'（往下一階，連自己的腳都看不見。）\n聿舟：別踩。這樣下去會摔。'+(has(7)?'':'\n聿舟：家裡不是有手電筒？上次停電，妳趴在床上照畫稿那支。'));s.flags.dark=1;return true
 case 'home19':s.r=5;s.sel=0;view='';sfx('latch');return true
 case 'unbend':view='bend';panel='';return true
 case 'twist':bendStep();return true
 case 'takeLock':if(t.took.includes(11))return true;t.took.push(11);gain(11);sfx('tool');play('（回收阿姨家鞋架底下，扔著一個舊鎖頭。比看起來重。）');return true
 case 'takeHanger':if(t.took.includes(13))return true;t.took.push(13);gain(13);sfx('tool');play('（窗框上掛著一支空衣架，被風吹得一直敲玻璃。）\n以安：阿姨，借一下。');return true
 case 'up':case 'down':walk(a==='up'?3:1);return true
 case 'rail':rail(sel);return true
 case 'gap':gap(sel);return true
 case 'climb':t.up=1;s.x.land=3;s.sel=0;sfx('step');return true
 case 'descend':t.up=0;s.sel=0;sfx('step');return true
 case 'bolt':bolt(sel);return true
 }
 return false
}
// 在家裡找東西
function homeAct(a){const t=ST()
 switch(a){
 case 'out':s.r=6;s.sel=0;s.x.land=0;view='';sfx('latch');if(has(9))lightUp();return true
 case 'go1':play('（餐桌那邊還暗著。她沒有往那裡看。）\n以安：不要進去。拿了東西就走。');return true
 case 'go0':if(s.r===4&&has(7)&&!s.flags.hallback){s.flags.hallback=1;s.r=0;play('#X_hall_top+X_curtain+X_stand\n!dread\n（經過走廊的時候，牆上那道影子還站著。）\n!neck\n（它的臉，現在朝著玄關。）\n聿舟：別停。走。');return true}break
 case 'underBed':gain(7);play(`#X_bench+X_aRoll
!roll
（床底下太深，手伸不到。她正要起身，手電筒自己滾了出來。）
以安：……
（她沒有問是誰推的。按了兩下，不亮。電池倉是空的。）`);return true
 case 'box19':view='box19';sfx('lid');return true
 case 'lid19':s.x.tb=1;sfx('latch');setTimeout(()=>sfx('lid'),350);return true
 case 'driver19':gain(1);view='';sfx('tool');play('（修電扇那支。握把上還沾著白漆。）');return true
 }
 return false}
function lightUp(){const t=ST();if(t.g>1)return;t.g=2;view='';s.x.land=0;play(`#${stairPic(0)}+X_beam
（光圈落在牆上。兩個人的影子。她數了兩遍。）
聿舟：看得到了。慢慢走。`)}
function leaveHome(){s.r=6;s.x.trip=1;s.x.land=0;s.x.st=newStair();s.sel=0;view='';play(`#${stairPic(0)}
（電梯的燈暗著，按了也沒反應。他們改走樓梯。）
!latch
（門在背後帶上。樓梯間的燈管閃了兩下。）
#BLACK
!click
（啪。）
#
聿舟：不要動。牽著我。
（伸手不見五指。只有地上，有一點橘色的光。沙沙地響。）`)}
GLYPH.X_beam=()=>'<i class="beam"></i>' // 停電後的過場也只剩手電筒的光
// 第一次往下走到「又是三樓」
function loopSeen(){ST().loop=1;play(`#CG040
（他們又往下一層。）
#${stairPic(2)}+X_beam
!dread
（牆上又是三樓。）
@120
以安：我們剛才，是往下走吧？
@136
聿舟：是。
#${stairPic(2)}+X_beam
聿舟：樓層牌可以換。早餐店的招牌換不了。我每次在二樓等妳，它就跟窗戶一樣高。
以安：要是能在樓梯上做個記號，就知道是不是一直在繞。`)}
function walk(d){const t=ST(),k=s.x.land=(s.x.land+d)%4;sfx('step');s.sel=0
 t.off=(t.off||0)+(d===1?1:-1) // 綁線後走了幾層，走回頭路不算繞圈
 if(!t.loop){if(k===1)play('（門口是回收阿姨家的雨鞋和瓶子。二樓。）');else if(k===2)loopSeen();return}
 if(t.tie===k&&!t.proof&&t.off){t.proof=1;t.tie=-1;gain(10);s.notes.push('在扶手上綁了紅線，一直往下走，又回到那條線前面。樓梯在繞圈。');play(`#${stairPic(k)}+X_beam
!odd
（紅線就綁在眼前的扶手上。）
以安：是我剛剛綁的那條。我們根本沒有下去。
（她綁了一個結。現在是兩個。）
@120
以安：……拿走。一定有一層是通的。
#${stairPic(k)}+X_beam
（樓梯中間有一道縫，直直通到底。從那裡垂個東西下去，就知道哪一層是真的。紅線太輕，要有重物。）`);return}
 if(!t.took.includes(10)&&k===0&&!s.flags.redseen){s.flags.redseen=1;play(`（扶手上綁著一條紅線。剛才沒有。）
聿舟：家裡不是只有一截嗎？
以安：那截還在櫃子裡。`)}}
function rail(sel){const t=ST(),k=s.x.land
 if(!t.took.includes(10)&&k===0){t.took.push(10);gain(10);sfx('thread');s.notes.push('樓梯間的扶手上，也有一條紅線。家裡那截還綁在櫃子裡。');play('（兩頭都打了結。跟櫃子裡那截，一模一樣。她把它解了下來。）');return}
 if(t.tie===k){t.tie=-1;gain(10);return sfx('thread')}
 if(sel===10){if(t.proof)return play('（記號做過了。同一條樓梯，一直在繞。）')
  t.tie=k;t.off=0;lose(10);play('#'+stairPic(k)+'+X_beam+X_aTie\n!thread\n（紅線繞上扶手，她打了一個結。）\n以安：一直往下走。再看到它，就是繞回來了。');return}
 if(sel)return NOPE('rail',sel)
 play('（木頭扶手磨得發亮。摸過去，涼的。）')}
function gap(sel){const t=ST(),k=s.x.land
 if(sel===10)return play('（線飄在半空，被風吹得亂轉。太輕了，要綁個重的。）')
 if(sel===11)return play('聿舟：直接丟下去，就拿不回來了。')
 if(sel!==12)return sel?NOPE('gap',sel):play('（扶手跟扶手中間，一道手掌寬的縫。光照下去，照不到底。）')
 s.sel=0;s.flags.gap=1
 if(k!==3){const n=t.miss=(t.miss||0)+1;s.miss++;return play(`#CG043+X_aDrop
!thread
（鎖頭慢慢往下垂。一層。兩層。）
#${stairPic(k)}+X_beam+X_aHang
!dread
（有東西，從上面垂了下來。）
#CG044
（停在她眼前。是同一個鎖頭。）
${n>1?'聿舟：這層也是假的。窗外的招牌，有沒有跟窗戶一樣高？':'以安：……不是這一層。收回來。'}`)}
 t.g=3;lose(12);s.notes.push('窗外招牌跟窗戶一樣高的，才是真的二樓。線從那裡一直垂到了底。');s.sel=0;play(`#CG043+X_aDrop
!thread
（鎖頭往下垂。一層。兩層。沒有從上面出現。）
!clank
#CG043
（咚。碰到底了。）
聿舟：通了。收上來吧。
（她往上拉。線沒有動。）
#X_aPull
!heart
（線繃得筆直。下面，有人輕輕拉了一下。）
@119
以安：你拉的？
@136
聿舟：我兩隻手都在這裡。
#X_aPull
!drag
（又一下。這次很用力。紅線從她指間抽走，往下，不見了。）
@120
以安：……走。趁它在下面，還是趁它在上面？
@136
聿舟：不知道。走。
#BG013
（一樓到了。鐵門關著。門外就是騎樓，有雨聲，有路燈。）
（鎖頭躺在地上。紅線不見了。）`)}
function bolt(sel){const t=ST()
 if(t.pull>2)return
 if(sel===13){view='bend';s.sel=0;return play('（衣架太寬，卡在鐵條上，穿不過去。）\n以安：拉直就過得去了。')}
 if(sel!==14){if(sel)return play(sel===9?'（光照得到鐵閂。就在外面，手搆不到。）':'（搆不到。）')
  play(s.flags.bolt?'（差一個手掌。要又細又長，穿得過鐵條的。）':'#BG013\n（鐵閂在門外。她把手伸出鐵條，指尖差了一個手掌。）\n以安：要有個又細又長的東西，勾得到它。'+(t.took.includes(13)?'':'\n聿舟：鐵絲之類的？剛才二樓窗邊，有東西一直在敲玻璃。'));s.flags.bolt=1;return}
 t.pull++
 if(t.pull===1)play(`#X_aTug
!screw
（鉤子碰到鐵閂，滑開了。）
!foot1
（樓上，三樓的位置，有人踩下第一階。）
聿舟：再一次。`)
 else if(t.pull===2)play(`#X_aTug
!screw
（勾住了。鐵閂動了一半，鏽住。）
!foot2
（腳步下到二樓。不急，一階，一階。）
@120
以安：不要回頭。數給我聽。
@136
聿舟：……還有一層。`)
 else{lose(14);solve('exit')}}

// 扳衣架：三下，每一下都看得到鐵絲變形
const WIRE=[
 [[140,64],[134,46],[150,34],[167,46],[160,68],[150,86],[36,152],[44,164],[256,164],[264,152],[150,86]],
 [[92,40],[84,54],[98,64],[92,82],[76,104],[66,128],[80,158],[130,166],[200,152],[232,112],[248,70]],
 [[24,120],[48,121],[72,119],[96,120],[120,121],[146,119],[172,120],[198,121],[224,120],[250,119],[278,120]],
 [[24,120],[52,121],[80,119],[108,120],[136,121],[164,119],[192,120],[222,120],[246,112],[248,92],[230,88]]]
const GRIP=[[[134,74],[166,74]],[[70,118],[240,104]],[[60,120],[246,120]],[[60,120],[246,98]]] // 兩隻手抓的位置
const BENDS=[['扭開絞住的地方','脖子的地方，兩股鐵絲絞在一起。',150,80],['往兩邊拉直','鬆開了。抓住兩頭，往外拉。',150,140],['把前端彎成鉤','直了。最前面還要有個鉤。',252,118]]
const wireAt=(a,b,k)=>WIRE[a].map((v,i)=>v.map((n,j)=>n+(WIRE[b][i][j]-n)*k+(j?Math.sin(k*Math.PI)*(i%2?7:-5):0)))
const curve=p=>'M'+p[0]+p.slice(1,-1).map((v,i)=>{const n=p[i+2];return 'Q'+v+' '+(v[0]+n[0])/2+' '+(v[1]+n[1])/2}).join('')+'L'+p.at(-1)
let bendFrom=-1,bendBusy=false
function bendArt(){const n=ST().bend,b=BENDS[n]
 return '<div class="wirebox"><svg viewBox="0 0 300 220" fill="none" stroke-linecap="round" stroke-linejoin="round"><path class="w1" stroke="#000" stroke-opacity=".5" stroke-width="7" transform="translate(3 7)"/><path class="w2" stroke="#4d5150" stroke-width="5.5"/><path class="w3" stroke="#a9b0ad" stroke-width="3"/><path class="w4" stroke="#f1f5f2" stroke-width="1" transform="translate(-.6 -.9)"/></svg>'+im('X_handL','hand l')+im('X_handR','hand r')+'</div>'
  +(b?'<p class="tell">'+b[1]+'</p><button class="hit grab" aria-label="'+b[0]+'" data-do="twist" style="left:'+b[2]/3+'%;top:'+(31+b[3]*.1875)+'%;width:36%;height:15%">'+MARK+'</button>':'')}
function bendPaint(){const box=game.querySelector('.wirebox');if(!box)return
 const n=ST().bend,from=bendFrom<0?n:bendFrom,still=matchMedia('(prefers-reduced-motion: reduce)').matches,t0=performance.now();bendFrom=-1
 const draw=k=>{const d=curve(wireAt(from,n,k));box.querySelectorAll('path').forEach(v=>v.setAttribute('d',d))
  ;['.l','.r'].forEach((c,i)=>{const h=box.querySelector(c),g=j=>GRIP[from][i][j]+(GRIP[n][i][j]-GRIP[from][i][j])*k;h.style.left=g(0)/3+'%';h.style.top=g(1)/2.2+'%';h.style.opacity=from===n?0:Math.min(1,Math.sin(k*Math.PI)*4)})}
 if(from===n||still){draw(1);bendBusy=false;if(still&&from!==n)bendDone();return}
 bendBusy=true;box.parentNode.classList.add('bending')
 const tick=()=>{if(!box.isConnected){bendBusy=false;return}const k=Math.min(1,(performance.now()-t0)/1000),e=k<.5?2*k*k:1-(2-2*k)**2/2;draw(e);if(k<1)return requestAnimationFrame(tick);bendBusy=false;box.parentNode.classList.remove('bending');bendDone()}
 tick()}
function bendStep(){const t=ST();if(bendBusy||t.bend>2)return;bendFrom=t.bend++;sfx('wire');if(t.bend===3){lose(13);gain(14)}}
function bendDone(){if(ST().bend<3)return;setTimeout(()=>{if(view!=='bend'||s.q.length)return;view='';play('聿舟：夠長了。試試看。');render()},650)}
// 提示只看現在缺哪一步
function stairHint(){const t=ST()
 if(s.x.trip===0)return ['','離開這間屋子','鞋子穿好了。','點大門。']
 if(t.g===1&&!s.flags.dark&&!has(7))return ['','下樓','停電了，什麼都看不見。','先試著往下走，再看看地上哪裡有光。','點往下的樓梯。']
 if(t.g===1)return !has(7)?['','找到光','家裡有手電筒。','聿舟說，上次停電她趴在床上用過。','回家裡，到臥室，看看床底下。']
  :t.open?['','讓手電筒亮起來','手電筒缺的東西，已經拿到了。','先點電池，再點手電筒，組合在一起。']
  :has(1)?['','找到電池','黑暗裡，有一樣東西還亮著。','地上的收音機還有電。','回樓梯間點回收袋，拿著起子點收音機背面的螺絲。']
  :['','找到電池','手電筒缺電池。樓梯間有一樣東西還亮著。','收音機的電池蓋鎖著螺絲。起子在工具箱，工具箱收在電視櫃。','到客廳打開電視櫃，從工具箱拿起子，再回樓梯間拆收音機。']
 if(t.g===2){
  if(!t.loop)return ['','往下走','有光了。','按「下一層」。']
  if(!t.proof)return t.tie>=0?['','確認是不是在繞圈','記號做好了。','一直按「下一層」，直到再看到紅線。']
   :has(10)?['','確認是不是在繞圈','做個記號，就知道有沒有回到原地。','點紅棉線拿在手上，再點扶手。']
   :['','確認是不是在繞圈','繼續走走看。有一層的扶手上，多了東西。','在門口有回收袋的那一層，點扶手上的紅線。']
  if(!has(12))return has(11)?['','做一個垂下去的東西','紅線太輕了。','把鎖頭跟紅線組合在一起。']:['','做一個垂下去的東西','紅線太輕，要綁個重的。','看看回收阿姨家的鞋架底下。','點二樓鞋架底下的鎖頭，再跟紅線組合。']
  return ['','找出真的二樓','樓層牌可以換，窗外的招牌換不了。','找雨鞋那一家，而且早餐店招牌跟窗戶一樣高。','在那一層點「綁了鎖頭的紅線」，再點樓梯中間的縫。']}
 if(!s.flags.bolt&&!has(14))return ['','打開鐵門','門閂在外面那一側。','先伸手試試看，差多遠。','點門外的鐵閂。']
 return has(14)?['','打開鐵門','鐵閂在門外，鉤子勾得到。','拿著鐵絲鉤，點門外的鐵閂。沒勾開就再勾。']
  :has(13)?['','打開鐵門','衣架太寬，穿不過鐵條。','拿著衣架點鐵閂，再照著發亮的地方把它拉直、彎出鉤子。']
  :['','打開鐵門','手伸得出去，就是差一點。','二樓的窗框上掛著一支衣架。','按「回二樓」，點窗框上的衣架，再下來。']}
