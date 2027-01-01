'use strict'
// 樓梯間三關：找東西、拿去用、場景改變，再拿到下一件。狀態都在 s.x.st
// g：1 停電　2 繞圈　3 鐵門。open 收音機已拆　tie 紅線綁在哪一層（-1 沒綁）　proof 已證明繞圈　pull 勾門閂次數
Object.assign(items,{
 7:['手電筒','IT_torch','鞋櫃上的舊手電筒。按了沒反應，電池倉是空的。'],
 8:['兩顆電池','IT_cells','從收音機裡倒出來的。還是溫的。'],
 9:['亮著的手電筒','IT_torch','裝了電池，光有點黃。可以照路。'],
 10:['紅棉線','IT_thread','綁在扶手上的。兩頭都打了結，跟櫃子裡那截一模一樣。'],
 11:['舊鎖頭','IT_lock','鑰匙早就不見了。黃銅的，沉甸甸。'],
 12:['綁了鎖頭的紅線','IT_plumb','線垂下去會是直的。碰到底，手上感覺得到。'],
 13:['鐵衣架','IT_hanger','洗衣店給的那種。鐵絲很軟，卡住一頭就扳得動。'],
 14:['鐵絲鉤','IT_hook','衣架扳直做的。前面彎了一個鉤。']})
const newStair=()=>({g:1,open:0,tie:-1,proof:0,pull:0,up:0,took:[]})
const ST=()=>s.x.st
const has=k=>s.inv.includes(k)
function gain(k){if(!has(k))s.inv.push(k);s.sel=0}
function lose(...k){s.inv=s.inv.filter(v=>!k.includes(v));s.sel=0}
// 兩件道具點在一起，先點哪一件都可以
const COMBO={'7+8':()=>{lose(7,8);gain(9);play('!click\n（電池推進去，蓋子轉緊。光亮了一下，暗掉，又亮了。）\n聿舟：還能用。')},
 '10+11':()=>{if(!ST().proof){s.sel=0;return play('以安：線先留著。我想在扶手上做個記號。')}
  lose(10,11);gain(12);play('!thread\n（紅線穿過鎖環，繞兩圈，拉緊。她放手讓它晃了晃。）\n以安：垂下去，就知道下面有多深。')}}
function combine(a,b){const f=COMBO[Math.min(a,b)+'+'+Math.max(a,b)];if(f)f();return !!f}
const prop=(k,x,y,w,rot=0)=>'<img class="prop" alt="" draggable="false" src="'+src(k)+'" style="left:'+x+'%;top:'+y+'%;width:'+w+'%;transform:translate(-50%,-50%) rotate('+rot+'deg)">'
const SP={bag:[26,73,30,17],stairs:[68,77,34,13],rail:[78,62,20,12],gap:[59,68.5,16,8],bench:[26,62.5,20,5],hook:[47,35,18,11],plate:[19,41,13,6],shoes:[26,57.5,24,6],win:[47,47,28,13],floor:[68,34,12,7]}

// 綁在扶手上的紅線
const KNOT='<svg class="prop" viewBox="0 0 100 150" style="left:77.5%;top:63%;width:13%;transform:translate(-50%,-50%)" fill="none" stroke-linecap="round"><g stroke="#3a0806" stroke-width="9"><path d="M34 22l22 26M42 16l22 26M50 10l22 26"/></g><g stroke="#d8402f" stroke-width="5"><path d="M34 22l22 26M42 16l22 26M50 10l22 26"/><path d="M56 46q-14 22-4 44t-6 44M60 44q10 20 2 38t8 34" stroke-width="3.5"/><circle cx="58" cy="45" r="5" fill="#d8402f"/></g></svg>'
// 玄關：出門前，鞋櫃上有兩件東西
function hallwayArt(){let a=''
 if(!has(7)&&!has(9))a+=prop('IT_torch',72,57,13,42)+hit('takeTorch','手電筒',72,57,14,7)
 if(!has(1))a+=prop('IT_driver',86,58.2,12,42)+hit('takeDriver','十字起子',87,58,13,7)
 return a}
function stairScene(){
 const t=ST()
 if(view==='radio'){
  return {pic:t.open?'CG042b':'CG042',a:t.open?'':hit('screw','收音機背面的螺絲',50,50,62,36)}
 }
 if(t.g===3&&!t.up)return {pic:'BG013',a:prop('IT_lock',44,86,9,60)+hit('bolt','門外的鐵閂',...SP3.bolt)+hit('bend','扶手的縫',...SP3.rail),acts:btn('climb','↑ 回二樓')}
 const k=s.x.land,v=LANDS[k]
 let a='',pic=stairPic(k)
 if(k===0){a+=prop('X_rbag',26,73,30)
  if(t.g===1)a+=(t.open?'':'<i class="ember" style="left:23%;top:68%"></i>')+hit('rbag','地上的回收袋',...SP.bag)}
 if(t.g===1)return {pic,a:a+'<div class="blackout"></div>'+hit('dark','往下的樓梯',...SP.stairs),acts:''}
 a+=hit('look0','門牌',...SP.plate)+hit('look1','鞋架',...SP.shoes)+hit('look2','窗外',...SP.win)+hit('look3','樓層牌',...SP.floor)
 if(v.d===2&&!t.took.includes(11))a+=prop('IT_lock',26,62.5,9)+hit('takeLock','鞋架底下的鎖頭',...SP.bench)
 if(v.d===2&&!t.took.includes(13))a+=prop('IT_hanger',47,35,17)+hit('takeHanger','掛在窗框上的衣架',...SP.hook)
 if(t.g===2){
  if(!t.took.includes(10)&&k===0||t.tie===k)a+=KNOT
  a+=hit('rail','扶手',...SP.rail)+hit('gap','樓梯中間的縫',...SP.gap)}
 return {pic,a:a+'<div class="beam"></div>',acts:t.g===3?btn('descend','↓ 到鐵門'):btn('up','↑ 上一層')+btn('down','↓ 下一層')}
}
const SP3={bolt:[72,48,32,16],rail:[92,52,16,24]}

const NOPE=()=>play('（這個在這裡用不上。）')
function stairAct(a){ // 回傳 true 表示已處理
 if(!s||s.n!==19)return false
 if(a==='takeTorch'){if(has(7)||has(9))return true;gain(7);sfx('tool');play('（按了兩下，不亮。電池倉是空的。）\n以安：先帶著。');return true}
 if(a==='takeDriver'){if(has(1))return true;gain(1);sfx('tool');play('（門鏈是聿舟早上才鎖緊的。起子還擱在鞋櫃上。）');return true}
 if(s.x.trip===0&&a==='out'){
  if(!has(7)||!has(1))play('（貓眼外面，樓梯間的燈一閃一閃。）\n以安：等一下。帶個能照路的，還有工具。')
  else leaveHome()
  return true}
 const t=ST();if(s.r!==6||!t)return false
 const sel=s.sel
 switch(a){
 case 'rbag':view='radio';if(!s.flags.rbag){s.flags.rbag=1;play(`（昨天在電梯口破掉的那袋。阿姨說今天再來拿。）
!radio
（瓶罐中間有一台收音機，還亮著，沙沙地響。）
收音機：……這場雨，今天是第六天……`)}return true
 case 'screw':if(t.open)return true
  if(!sel){play('（背面的電池蓋，用一顆十字螺絲鎖著。指甲轉不動。）');return true}
  if(sel!==1){NOPE();return true}
  t.open=1;lose(1);gain(8);play(`#CG042
!screw
（螺絲轉開，兩顆電池倒進她手心。還是溫的。）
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
  if(sel===9){t.g=2;s.sel=0;firstLoop();return true}
  if(sel){NOPE();return true}
  play(has(9)?'（手電筒在手上。往下照照看。）':s.flags.dark?'（還是什麼都看不到。要有光。）':'（燈管啪地滅了。往下一階，連自己的腳都看不見。）\n聿舟：別踩。這樣下去會摔。');s.flags.dark=1;return true
 case 'takeLock':if(t.took.includes(11))return true;t.took.push(11);gain(11);sfx('tool');play('（回收阿姨家鞋架底下，扔著一個舊鎖頭。比看起來重。）');return true
 case 'takeHanger':if(t.took.includes(13))return true;t.took.push(13);gain(13);sfx('tool');play('（窗框上掛著一支空衣架，被風吹得一直敲玻璃。）\n以安：阿姨，借一下。');return true
 case 'up':case 'down':walk(a==='up'?3:1);return true
 case 'rail':rail(sel);return true
 case 'gap':gap(sel);return true
 case 'climb':t.up=1;s.x.land=3;s.sel=0;sfx('step');return true
 case 'descend':t.up=0;s.sel=0;sfx('step');return true
 case 'bend':
  if(sel!==13){if(sel)NOPE();else play('（扶手跟鐵條中間有一道縫，手指剛好塞得進去。）');return true}
  lose(13);gain(14);play('!screw\n（衣架一頭卡進扶手縫裡，兩個人一起扳。鐵絲直了，前端彎成一個鉤。）\n聿舟：夠長了。');return true
 case 'bolt':bolt(sel);return true
 }
 return false
}
function leaveHome(){s.r=6;s.x.trip=1;s.x.land=0;s.x.st=newStair();s.sel=0;view='';play(`#${stairPic(0)}
（電梯的燈暗著，按了也沒反應。他們改走樓梯。）
!latch
（門在背後帶上。樓梯間的燈管閃了兩下。）
#BLACK
!click
（啪。）
#
聿舟：不要動。牽著我。
（伸手不見五指。只有地上，有一點橘色的光。）`)}
GLYPH.X_beam=()=>'<i class="beam"></i>' // 停電後的過場也只剩手電筒的光
function firstLoop(){s.x.land=2;play(`#${stairPic(0)}+X_beam
!click
（光圈落在牆上。兩個人的影子。她數了兩遍。）
#CG040
（他們一階一階往下走。）
#${stairPic(1)}+X_beam
（二樓。門口是回收阿姨家的雨鞋和瓶子。）
#${stairPic(2)}+X_beam
!dread
（再往下一層。牆上又是三樓。）
@120
以安：我們剛才，是往下走吧？
@136
聿舟：是。
#${stairPic(2)}+X_beam
聿舟：樓層牌可以換。早餐店的招牌換不了。我每次在二樓等妳，它就跟窗戶一樣高。
以安：要是能做個記號，就知道是不是一直在繞。`)}
function walk(d){const t=ST(),k=s.x.land=(s.x.land+d)%4;sfx('step');s.sel=0
 t.off=(t.off||0)+(d===1?1:-1) // 綁線後走了幾層，走回頭路不算繞圈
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
  t.tie=k;t.off=0;lose(10);play('!thread\n（她在扶手上打了一個結。）\n以安：一直往下走。再看到它，就是繞回來了。');return}
 if(sel)return NOPE()
 play('（木頭扶手磨得發亮。摸過去，涼的。）')}
function gap(sel){const t=ST(),k=s.x.land
 if(sel===10)return play('（線飄在半空，被風吹得亂轉。太輕了，要綁個重的。）')
 if(sel===11)return play('聿舟：直接丟下去，就拿不回來了。')
 if(sel!==12)return sel?NOPE():play('（扶手跟扶手中間，一道手掌寬的縫。光照下去，照不到底。）')
 s.sel=0
 if(k!==3){const n=t.miss=(t.miss||0)+1;s.miss++;return play(`#CG043
!thread
（鎖頭慢慢往下垂。一層。兩層。）
#CG044
!dread
（有東西從上面垂下來，停在她眼前。是同一個鎖頭。）
${n>1?'聿舟：這層也是假的。窗外的招牌，有沒有跟窗戶一樣高？':'以安：……不是這一層。收回來。'}`)}
 t.g=3;lose(12);s.notes.push('窗外招牌跟窗戶一樣高的，才是真的二樓。線從那裡一直垂到了底。');s.sel=0;play(`#CG043
!thread
（鎖頭往下垂。一層。兩層。沒有從上面出現。）
!clank
（咚。碰到底了。）
聿舟：通了。收上來吧。
（她往上拉。線沒有動。）
!heart
（線繃得筆直。下面，有人輕輕拉了一下。）
@119
以安：你拉的？
@136
聿舟：我兩隻手都在這裡。
#CG043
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
 if(sel===13)return play('（衣架太寬，穿不過鐵條。要先弄直，前面還要有個鉤。）')
 if(sel!==14)return sel?NOPE():play(s.flags.bolt?'（差一個手掌。要有細長、前面能勾的東西。）':'（鐵閂在門外。她把手伸出鐵條，指尖差了一個手掌。）\n以安：要有個勾得到的東西。'+(has(13)||t.took.includes(13)?'':'\n聿舟：二樓窗邊好像掛著什麼。')),s.flags.bolt=1
 t.pull++
 if(t.pull===1)return play(`#CG045
!screw
（鉤子碰到鐵閂，滑開了。）
!foot1
（樓上，三樓的位置，有人踩下第一階。）
聿舟：再一次。`),s.sel=14
 if(t.pull===2)return play(`#CG045
!screw
（勾住了。鐵閂動了一半，鏽住。）
!foot2
（腳步下到二樓。不急，一階，一階。）
@120
以安：不要回頭。數給我聽。
@136
聿舟：……還有一層。`),s.sel=14
 lose(14);solve('exit')}
// 提示只看現在缺哪一步
function stairHint(){const t=ST()
 if(s.x.trip===0)return ['','出門前準備一下','外面的燈快壞了。','鞋櫃上有手電筒和十字起子，兩件都帶走，再點大門。']
 if(t.g===1)return has(9)?['','照亮樓梯','手電筒亮了。','點一下手電筒拿在手上，再點往下的樓梯。']
  :t.open?['','讓手電筒亮起來','手電筒缺的東西，已經拿到了。','先點電池，再點手電筒，組合在一起。']
  :['','找到光','手電筒缺電池。黑暗裡，有一樣東西還亮著。','地上的回收袋裡有收音機，它一定裝了電池。','點回收袋，用十字起子點收音機背面的螺絲。']
 if(t.g===2){
  if(!t.proof)return t.tie>=0?['','確認是不是在繞圈','記號做好了。','一直按「下一層」，直到再看到紅線。']
   :has(10)?['','確認是不是在繞圈','做個記號，就知道有沒有回到原地。','點紅棉線拿在手上，再點扶手。']
   :['','確認是不是在繞圈','繼續走走看。有一層的扶手上，多了東西。','在門口有回收袋的那一層，點扶手上的紅線。']
  if(!has(12))return has(11)?['','做一個垂下去的東西','紅線太輕了。','把鎖頭跟紅線組合在一起。']:['','做一個垂下去的東西','紅線太輕，要綁個重的。','看看回收阿姨家的鞋架底下。','點二樓鞋架底下的鎖頭，再跟紅線組合。']
  return ['','找出真的二樓','樓層牌可以換，窗外的招牌換不了。','找雨鞋那一家，而且早餐店招牌跟窗戶一樣高。','在那一層點「綁了鎖頭的紅線」，再點樓梯中間的縫。']}
 return has(14)?['','打開鐵門','鐵閂在門外，鉤子勾得到。','拿著鐵絲鉤，點門外的鐵閂。沒勾開就再勾。']
  :has(13)?['','打開鐵門','衣架太寬，穿不過鐵條。','拿著衣架，點右邊扶手的縫，把它扳直。']
  :['','打開鐵門','手伸得出去，就是差一點。','二樓的窗框上掛著一支衣架。','按「回二樓」，點窗框上的衣架，再下來。']}
