'use strict'
// 各房間的道具關：先遇到阻礙，再找東西、拿去用，畫面跟著改變。狀態在 s.x.rm
Object.assign(items,{
 15:['臉盆','IT_basin','平常接漏水用的。口寬，裝得多。'],
 16:['水杯','IT_cup','喝完水的空杯子。一下就會滿。'],
 17:['紙膠帶','IT_tape','昨晚在床上改稿用的。撕得下來，不傷紙。'],
 18:['長尺','IT_ruler','畫圖用的鋼尺。又長又扁。'],
 19:['小螺絲','IT_screw','電扇網罩的螺絲。沾了一層灰。'],
 20:['擦手巾','IT_towel','早上才換的，還是乾的。'],
 21:['描圖紙','IT_trace','半透明的。壓在上面，就能照著描。'],
 22:['鉛筆','IT_pencil','削得很尖。'],
 23:['描圖紙和鉛筆','IT_tracing','還有兩張。壓在牆上就能描。']})
const RM=()=>{let v=s.x.rm
 if(!v){v=s.x.rm={slot:{},hung:0,wiped:0,t1:0,t2:0}
  if(s.n===18&&s.light){v.t1=1;if(isDone('trace'))v.t2=1;else if(!has(23))s.inv.push(23)} // 舊存檔：燈已經動過，當作描過第一張
  if(s.n===19&&s.x.trip===3&&!has(9))s.inv.push(9)}
 return v}
// 拿走的東西不再回到場景。看進度判斷，不看道具欄，用掉以後也一樣不見
function gone(k){const v=RM(),{n}=s;if(has(k))return true
 switch(k){
 case 15:case 16:return n>1||isDone('basin')||v.slot[k]!==undefined
 case 'drip':return n>1||isDone('basin') // 接好以後，水不再滴到地上
 case 17:return n>1||isDone('paper')||!!s.flags.taped
 case 18:return n>1||has(19)||!!v.hung
 case 20:return n>4||!!v.wiped
 case 21:case 22:return n>18||has(23)||!!v.t1}
 return false}
const SPARK='<span class="spark"></span>'
COMBO['21+22']=()=>{lose(21,22);gain(23);play('#X_bench+X_aPair\n!pencil\n（她把鉛筆夾在描圖紙上。）\n以安：壓在牆上描就好。')}

// 漏水的窗框：水順著溝往下流，碰到斜木條就滑到低的那邊
const GX=c=>130+c*160,GY=r=>600+(r-1)*82
function streamPath(c){let d='M'+GX(c)+' 430V'+(GY(1)-30)
 for(let r=1;r<=8;r++){const b=BARS.find(v=>v[0]===r&&(v[2]>0?v[1]===c:v[1]+1===c));d+='V'+(GY(r)-16);if(b){c+=b[2];d+='L'+GX(c)+' '+(GY(r)+18)}}
 return d+'V1270'}
GLYPH.X_win=()=>'<svg viewBox="0 0 900 1600" fill="none" stroke-linecap="round">'+[0,1,2,3,4].map(c=>'<path d="M'+GX(c)+' 540V1262" stroke="#0e0906" stroke-width="26" opacity=".75"/><path d="M'+(GX(c)+13)+' 545V1258" stroke="#8a6844" stroke-width="3" opacity=".6"/>').join('')
 +BARS.map(([r,c,d])=>{const q='M'+(GX(c)+4)+' '+(GY(r)-d*20)+'L'+(GX(c+1)-4)+' '+(GY(r)+d*20);return '<path d="'+q+'" stroke="#0d0805" stroke-width="28" transform="translate(3 8)" opacity=".7"/><path d="'+q+'" stroke="#7d5a36" stroke-width="20"/><path d="'+q+'" stroke="#b98f5e" stroke-width="4" transform="translate(0 -7)"/>'}).join('')
 +WET.map((c,i)=>'<path d="M'+GX(c)+' 400V540" stroke="#9fd0da" stroke-width="'+(i?16:5)+'" opacity=".55"/><path class="drip'+(i?' fast':'')+'" d="M'+GX(c)+' 536q-13 18 0 30q13-12 0-30z" fill="#bfe6ec"/>'+(i?'<path class="drip fast two" d="M'+GX(c)+' 536q-13 18 0 30q13-12 0-30z" fill="#bfe6ec"/>':'')).join('')+'</svg>'
GLYPH.X_flow=()=>'<svg class="flow" viewBox="0 0 900 1600" fill="none" stroke="#a9dce6" stroke-linejoin="round" stroke-linecap="round">'+WET.map((c,i)=>'<path pathLength="1" d="'+streamPath(c)+'" stroke-width="'+(i?15:6)+'" opacity=".8"/>').join('')+'</svg>'
const SLOTY=79
const placed=(o=RM().slot)=>Object.entries(o).map(([k,c])=>prop(items[k][1],GX(+c)/9,SLOTY,+k===15?25:13)).join('')
GLYPH.X_set=()=>placed(RM().shown||{})
function pour(){const v=RM();v.shown={...v.slot};const e=WET.map(waterTo),b=v.slot[15],c=v.slot[16],pic='#CG049+X_win+X_set+X_flow\n!pour\n'
 if(b===e[1]&&c===e[0]){play(pic+'（一邊細細的，落進水杯。一邊滴得急，都進了臉盆。）');v.slot={};view='';solve('basin');return}
 const out=e.filter(k=>k!==b&&k!==c)
 play(pic+(out.length?'（滴答。第 '+out.map(k=>k+1).sort().join('、')+' 道溝底下，沒接到。）\n以安：不是這裡。再看一次水往哪邊流。':'（兩邊都接到了。可是水杯那邊滴得急，一下就滿出來。）\n以安：大的那個，要接水多的。'))
 const old=v.slot;play('（她把東西拿起來，重新擺。）');v.slot={};for(const k in old)s.inv.push(+k)
 s.miss++}

// 道具動作
const WALL='M318 452V985H622',STAND1='M330 955V640q0-40 10-52-14-52 14-62 26 8 12 62 14 14 12 60V955',STAND2='M384 950V620q0-50 24-62-16-90 14-97 30 8 14 97 34 12 36 60V780',SIT='M496 690q-18-70 30-74t32 76q24 50 22 148H470l-4 96h-46l16-130 44-40q22-60 30-74'
const tracing=a=>'<i class="fxs tracing"><svg viewBox="0 0 900 1600"><rect x="300" y="430" width="340" height="575" fill="#dfe9df" opacity=".34" stroke="#fff" stroke-opacity=".5"/></svg><svg class="ln" viewBox="0 0 900 1600" fill="none" stroke="#f4efe0" stroke-linecap="round" stroke-linejoin="round">'+[WALL,...a].map((d,i)=>'<path class="wrap" pathLength="1" d="'+d+'" stroke-width="4" style="animation-delay:'+(.2+i*.45)+'s"/>').join('')+'</svg>'+im('IT_pencil','t')+'</i>'
Object.assign(GLYPH,{
 X_aPair:act_('tying',im('IT_trace','t')+im('IT_pencil','c')+im('IT_tracing','done')),
 X_aMark:()=>'<i class="fxs marking">'+sticks(1)+'</i>',
 X_aTape:act_('taping','<svg viewBox="0 0 300 300"><rect x="62" y="60" width="180" height="180" fill="#e9dfc6" transform="rotate(-1 150 150)"/><g fill="none" stroke="#4a443d" stroke-width="3"><path d="M84 88h136v104H84zM96 82v12M112 82v12M128 82v12M144 82v12M160 82v12M176 82v12"/><circle cx="152" cy="142" r="22"/></g><g fill="#d9cc9c" stroke="#00000030"><rect class="s1" x="90" y="48" width="38" height="20"/><rect class="s2" x="230" y="160" width="20" height="38"/><rect class="s3" x="150" y="230" width="38" height="20"/></g></svg>'),
 X_aFall:act_('falling',im('IT_screw','c')),
 X_aSweep:act_('sweeping',im('IT_screw','c')+im('IT_ruler','t')),
 X_aScrewFan:()=>GLYPH.X_aScrew().replace('screwing','screwing fan'),
 X_aWipe:act_('wiping','<div class="b">'+'</div>'+im('IT_towel','t')),
 X_aTrace:()=>tracing([STAND1,STAND2,SIT]),X_aTrace2:()=>tracing([SIT]),
 X_aLow:()=>'<i class="fxs lowbeam"><svg viewBox="0 0 900 1600"><g transform="translate(40 640) scale(1.55)">'+[...STEPS].sort((a,b)=>b[2]-a[2]).map(([k,x,y],i)=>'<g class="pr" style="animation-delay:'+(.9+i*.14)+'s">'+sole(k,x,y)+'</g>').join('')+'</g></svg><b></b>'+im('IT_torch','t')+'</i>'})
GLYPH.X_aWipe=()=>'<i class="fxs wiping"><span class="fog">'+bagArt(2,0)+'</span><span class="clean">'+bagArt(2,1)+'</span>'+im('IT_towel','t')+'</i>'

function roomScene(r){ // 疊在原本場景上的道具與熱區
 const v=RM(),{n}=s;let a=''
 if(view)return ''
 if(r===3&&n<23){
  if(!gone(17))a+=prop('IT_tape',64,51.6,6.5,0,n===1&&s.flags.needtape&&!isDone('paper')?'pick':'')
  if(!gone(18))a+=prop('IT_ruler',41,56.5,16,20,n===1&&s.flags.reach&&!v.hung&&!has(19)?'pick':'')
  if(n===1){
   if(!gone(15))a+=hit('takeBasin','臉盆',24,81,25,11,s.flags.win?SPARK:'')
   if(!gone(16))a+=hit('takeCup','水杯',26.7,54.5,9,8,s.flags.win?SPARK:'')
   if(!gone(17))a+=hit('takeTape','床頭的紙膠帶',64,51.5,12,6)
   if(!gone(18))a+=hit('takeRuler','長尺',41,55.5,16,6)}
  if(n===18){
   if(!gone(21))a+=prop('IT_trace',35,59,9,10,v.need?'pick':'')+hit('takeTrace','描圖紙',36,59,12,6)
   if(!gone(22))a+=hit('takePencil','鉛筆',25,61.5,9,5,v.need?SPARK:'')}}
 if(r===0&&n===1&&s.fan===3&&!v.hung&&!has(19))a+=hit('sofa','沙發底下',48,51,42,8,SPARK)
 if(r===5&&n===4&&!gone(20))a+=hit('takeTowel','牆上的擦手巾',90,46,13,17,s.flags.bag?SPARK:'')
 if(r===7&&s.x.trip===3)a+=hit('glass','玻璃',...SPOT.glass,s.sel?GLINT:'')+hit('ground','騎樓的地面',50,84,80,16,s.sel?GLINT:SPARK)
 if(r===7&&s.x.trip===3)a+=hit('seeFlour','鐵捲門邊的紙袋',70.5,51.2,13,8)+hit('seeCard','柱子旁的紙箱',84,54.5,15,10)
 return a}
// 畫在底圖上的東西，拿走後補上空位。房間和過場都走這裡
const PATCH={BG002:[[15,'X_nobasin'],[16,'X_noglass'],[22,'X_nopencil'],['drip','X_nodrip']],BG009:[[15,'X_night']],BG004:[[20,'X_nocloth']]}
const roomPatch=v=>s&&!home?(PATCH[v.split('+')[0]]||[]).filter(([k])=>gone(k)).map(([,p])=>'+'+p).join(''):''
function roomView(){
 if(view==='win'){const v=RM();return {pic:'CG049+X_win',a:placed()+[0,1,2,3,4].map(c=>hit('slot'+c,'第 '+(c+1)+' 道溝底下',GX(c)/9,SLOTY,17,10,s.sel?GLINT:'<b class="num">'+(c+1)+'</b>')).join('')}}
 if(view==='sofa')return {pic:'CG048',a:hit('reach','沙發底下的螺絲',58,42.5,60,17,s.sel?GLINT:SPARK)}}

function roomAct(a){const v=s&&!home&&s.x&&!s.q.length?RM():0;if(!v)return false
 const {n,sel,r}=s
 if(/^slot\d$/.test(a)){const c=+a[4],on=Object.keys(v.slot).find(k=>v.slot[k]===c)
  if(on){delete v.slot[on];s.inv.push(+on);sfx('put');return true}
  if(sel!==15&&sel!==16){play(sel?'（這個接不了水。）':has(15)||has(16)?'（先點物品欄裡的容器，再點溝底下。）':'（水會從哪一道溝流下來？要找東西接。）\n以安：兩個地方在漏，一個臉盆不夠。');return true}
  v.slot[sel]=c;lose(sel);sfx('put');if(Object.keys(v.slot).length===2)pour();return true}
 switch(a){
 case 'win':view='win';if(!s.flags.win){s.flags.win=1;play('（窗縫有兩個地方在進水。左邊細細的，右邊滴得急。）\n（水順著溝往下流，碰到斜的木條，就滑到低的那一邊。）\n以安：先找東西接。兩邊都要。')}return true
 case 'takeBasin':case 'takeCup':{if(!s.flags.win){play('（窗框滴滴答答的。先看看水往哪裡流。）');return true}
  const k=a==='takeCup'?16:15;gain(k);sfx(k===16?'bowl':'put');play(k===16?'（杯底剩一口水。她喝掉了。）':'（裡面積了一層水。她端到窗邊倒掉。）');return true}
 case 'paper':if(isDone('paper'))return true
  if(s.flags.taped){panel='paper';return true}
  if(sel===17){s.flags.taped=1;lose(17);sfx('cloth');panel='paper';return true}
  if(sel){play('（要能黏住紙的。）');return true}
  s.flags.needtape=1;play('（舊膠帶受潮，一點都不黏了。）\n以安：紙膠帶……昨晚在床上改稿，應該還放在床頭。');return true
 case 'takeTape':if(!s.flags.needtape){play('（一捲紙膠帶。昨晚在床上改稿用的。）');return true}gain(17);sfx('tool');play('（還剩半捲。）');return true
 case 'takeRuler':if(!s.flags.reach){play('（畫圖用的長尺。她昨天才量過陽台。）');return true}gain(18);sfx('tool');play('（又長又扁。應該伸得進去。）');return true
 case 'sofa':view='sofa';if(!s.flags.sofa){s.flags.sofa=1;play('（她趴下來，臉貼著地板。最裡面，有一點光。）')}return true
 case 'reach':if(sel!==18){s.flags.reach=1;play(sel===1?'（起子太短了。還差一大截。）':sel?'（搆不到。）':'（手伸到肩膀，指尖還是碰不到。）\n以安：要又長又扁的。'+(has(18)?'':'書桌上那把長尺應該可以。'));return true}
  lose(18);gain(19);view='';play('#CG048+X_aSweep\n!drag\n（長尺貼著地板掃過去。叮。螺絲跟著灰塵滾出來。）\n以安：沙發底下是多久沒掃了。');return true
 case 'takeTowel':if(!s.flags.bag){play('（擦手巾。早上才換的，還是乾的。）');return true}gain(20);sfx('cloth');play('（乾的。拿來擦袋子剛好。）');return true
 case 'door':if(sel!==20||!s.flags.bag)return false
  v.wiped=1;lose(20);play('#X_bench+X_aWipe\n!cloth\n（她一袋一袋擦過去。甲、乙、丁的霧在裡面，擦不掉。）\n（丙袋的水氣在外面。一擦，就看得到冰塊了。）');panel='bag';return true
 case 'takeTrace':case 'takePencil':if(!v.need){play(a==='takeTrace'?'（描圖紙，還有兩張。）':'（剛削好的鉛筆。）');return true}gain(a==='takeTrace'?21:22);sfx(a==='takeTrace'?'cloth':'put');if(has(21)&&has(22)&&!v.both){v.both=1;play('〔操作〕兩件道具可以組合。先點一件，再點另一件。')}return true
 case 'light0':case 'light1':case 'light2':if(n!==18||v.t1)return false
  v.need=1;play('@118\n以安：先別動。動了，就不知道原本是什麼樣子。\n@135\n聿舟：那怎麼記？\n@118\n以安：描下來。描圖紙跟鉛筆，在我書桌上。');return true
 case 'shadow':if(n!==18||s.x.mimic||isDone('trace'))return false
  if(sel===23){
   if(!v.t1){v.t1=1;s.sel=0;s.notes.push('動燈以前，先把三道影子描了下來。');play('#'+hall()+'+X_aTrace\n!pencil\n（描圖紙壓在牆上。她連牆角跟門框，一起描了下來。）\n以安：好。現在可以動了。燈、窗簾、椅子，一樣一樣試。');return true}
   if(s.light!==7||s.raise!==3){play(s.light!==7?'以安：等燈、窗簾、椅子都動過，再描第二張。':'以安：先弄清楚，哪兩道是我們自己的。再描。');return true}
   v.t2=1;lose(23);play('#'+hall()+'+X_aTrace2\n!pencil\n（第二張，壓在同一個地方。）\n以安：疊起來看，就知道誰沒動過。');panel='trace';return true}
  if([21,22].includes(sel)){play(sel===21?'（沒有筆，描不了。）':'（直接畫在牆上，就不能拿來比了。要有紙。）');return true}
  if(!v.t1&&s.raise===3){v.need=1;play('（椅子上那道，到底是什麼東西的影子？）\n以安：先描下來，等一下才比得出來。描圖紙跟鉛筆，在我書桌上。');return true}
  if(s.light===7&&s.raise===3&&!v.t2){play('以安：再描一張。跟剛才那張疊起來比。');return true}
  return false
 case 'seeFlour':play('（早餐店的麵粉，還剩半包。過期的拿來吸地上的油。）');return true
 case 'seeCard':play('（回收阿姨綁好的紙箱。靠著裡側，沒有淋到雨。）');return true
 case 'glass':if(s.x.trip!==3)return false
  play(sel===9?'（光打在玻璃上，只照見她自己的臉。）\n以安：不是照這裡。':'（玻璃映著身後的地面。黑黑的，什麼都看不清楚。）\n以安：剛才那些腳步聲……地上應該有鞋印。');return true
 case 'ground':if(sel!==9){play(sel?'（這個不會發光。地上還是黑黑的。）':'（磨石子地濕濕的。路燈太高，照不出什麼。）\n聿舟：光要貼著地照。濕的地方會反光。');return true}
  lose(9);s.x.trip=4;play(`#BG012+X_arc+X_aLow
!torch
（她蹲下來，把手電筒平放在地上。光貼著地面掃過去。玻璃裡，鞋印一個一個亮起來。從樓梯口，一路走到這裡。）
@119
以安：……怎麼不只兩排？`);panel='prints';return true
 }
 return false}

function roomHint(){const v=RM(),{n}=s
 if(n===1&&isDone('basin')&&isDone('paper')){const f=s.fan
  if(!f)return ['','找出客廳喀噠聲的來源','聲音跟風向有關。','先讓電扇停下來。','點電扇，再點插頭。']
  if(f===1)return has(1)?['','打開網罩','網罩底下有一顆十字螺絲。','點物品欄的十字起子，再點網罩。']:['','打開網罩','網罩鎖著一顆十字螺絲。','工具箱收在電視櫃裡，櫃門沒關緊。','點客廳右邊的電視櫃，打開工具箱拿起子。']
  if(f===2)return ['','把線抽出來','七圈線疊在一起，要從最上面那圈開始。','每個交叉點都看一下，誰壓著誰。','一路都壓在別人上面的，才抽得動。']
  if(f>3)return ['','試試看還響不響','網罩鎖緊了，插頭還在地上。','點電扇，再點插頭。']}
 if(n===1&&!isDone('basin'))return !has(15)&&v.slot[15]===undefined||!has(16)&&v.slot[16]===undefined?['','接住漏水','窗縫有兩個地方在漏，要兩個東西接。','房間裡能裝水的，地上一個，桌上一個。','先點窗框，再拿臉盆和水杯。']
  :['','接住漏水','從上面兩道水開始，一格一格往下看。','木條往哪邊低，水就往哪邊滑。水多的那邊要用大的接。','水杯放第 '+(waterTo(WET[0])+1)+' 道，臉盆放第 '+(waterTo(WET[1])+1)+' 道。']
 if(n===1&&!isDone('paper'))return s.flags.taped?['','把畫紙貼回去','翻到畫圖那面，再對桌上的膠帶痕。','點畫紙。題目裡也有「給我提示」。']:['','把畫紙貼回去','舊膠帶不黏了。','紙膠帶在床頭櫃上，檯燈旁邊。','拿紙膠帶，點畫紙。']
 if(n===1&&s.fan===3&&!isDone('mesh'))return v.hung?['','把網罩鎖緊','網罩掛好了，還沒鎖。','拿起子，點網罩。']:has(19)?['','裝回網罩','螺絲找到了。','拿小螺絲，點拆下來的網罩。']
  :['','找回螺絲','螺絲滾進沙發底下了。','手搆不到。臥室書桌上，有又長又扁的東西。','拿臥室的長尺，點沙發底下。']
 if(n===4&&v.wiped)return ['','把四袋對回訂單','擦乾以後，丙袋看得到冰塊。從它開始。','點大門。題目裡也有「給我提示」。']
 if(n===4&&s.flags.bag&&!v.wiped)return ['','看清楚袋子裡面','袋子外面都是水氣。','門邊牆上掛著擦手巾。','拿擦手巾，點大門。']
 if(n===18&&!v.t1)return ['','先記下影子的樣子','動過以後，就不知道原本是什麼樣子。','臥室書桌上有描圖紙和鉛筆，組合起來。','拿著描圖紙和鉛筆，點坐著的那道影子。']
 if(n===12&&!s.flags.rice){const m=[['pot','廚房的電鍋內鍋'],['left','廚房的冰箱'],['cold','餐桌正中間'],['chain','玄關的大門']].filter(([k])=>!s.clues.includes(k)).map(c=>c[1])
  return m.length?['','弄清楚這碗飯是哪來的','先想有哪些可能，再一個一個推翻。','線索散在廚房、餐廳和玄關。','還沒看過：'+m.join('、')+'。']:['','弄清楚這碗飯是哪來的','線索齊了，按「想一想」。','每個說法，配一條跟它對不起來的線索。','鍋裡的份量推翻多盛，沒撕過的膠帶推翻剩飯，涼的桌面推翻墊東西，反鎖的門推翻外人。']}
 if(n===13)return has(2)?['','替這雙筷子做記號','筷子每雙都一樣。手邊有什麼能綁上去？','點紅棉線，再點木筷，綁在一起。']:['','把碗筷分開放','放到平常拿不到的地方，明天才分得出來。','拿著'+s.inv.filter(k=>k===3||k===5).map(k=>items[k][0]).join('或')+'，點廚房上方的櫥櫃。']
 if(n===16){const c=k=>s.clues.includes(k)
  return !c('chip')?['','桌上這副，是昨晚那副嗎','碗要比，筷子也要比。','昨晚那副收在廚房上櫃。','打開上櫃，點最上層的碗，轉到同一個方向再比。']:!c('knot')?['','筷子也要比','碗比過了。筷子昨晚做過記號。','拿起手上的木筷，點櫃子裡那雙。']
   :['','把不可能的劃掉','都比過了，按「想一想」。','每個說法，配一條跟它對不起來的線索。','還在布上的碗，推翻又拿出來。沒動過的死結，推翻換過筷子。吻合的缺口，推翻只是長得像。']}
 if(n===18&&v.t1&&!v.t2&&!(s.light===7&&s.raise===3)){const m=[s.raise===3?'':'請兩個人各抬一次手',s.light&1?'':'換成頂燈',s.light&2?'':'拉上窗簾',s.light&4?'':'搬走椅子'].filter(Boolean)
  return ['','看清楚坐著的是什麼','第一張描好了。現在可以動了。','先分出哪兩道是自己的，再把燈、窗、椅子都換過。','還沒做：'+m.join('、')+'。'+(s.raise!==3&&s.light&1?'頂燈下看不出抬手，先把立燈開回來。':'')]}
 if(n===20&&s.tests.length){const f=found(),y=[...s.tests].reverse().find(v=>v.who),a=s.tests.find(v=>!v.who),at=v=>'「'+seats[v.seat]+'、'+sets[v.set]+'」'
  if(s.tests.length>=TRIES)return ['','四次用完了','跟前面試過的比，一次只換一樣。','按「收掉，重新試四次」。','第一次以安坐，第二次只換成聿舟。後面兩次都讓聿舟坐，一次只換座位，一次只換碗。']
  return ['','找出多一副碗筷的條件','跟前面試過的比，一次只換一樣。','以安坐的時候不會多，看不出座位和碗有沒有關係。',!f[0]?(a?'照'+at(a)+'那次擺，只換成聿舟坐。':'照'+at(y)+'那次擺，只換成以安坐。'):'請聿舟坐，照'+at(y)+'那次擺，只換'+(f[1]?'碗':'座位')+'。']}
 if(n===18&&s.light===7&&s.raise===3&&!v.t2)return ['','再描一張','都動過了。跟第一張比，才知道誰沒動。','拿描圖紙和鉛筆，點坐著的那道影子。']
 if(n===19&&s.x.trip===3)return ['','看清楚地上','路燈太高，照不出鞋印。','光從上面打下來看不見。換成貼著地照，濕的地方會反光。','拿手電筒，點地面。']}
