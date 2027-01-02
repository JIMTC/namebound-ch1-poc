'use strict'
// 騎樓第二題：紙箱和麵粉。第三排鞋印只在玻璃裡，地上永遠是空的。
// 狀態 s.x.fl：on 紙箱鋪在哪一格（-1 沒鋪）　flour 撒過粉了　hit 踩下去了
Object.assign(items,{
 24:['攤平的紙箱','IT_card','靠裡面放，沒有淋到雨。'],
 25:['半包麵粉','IT_flour','過期的麵粉。早餐店拿來吸地上的油。'],
 26:['撒了麵粉的紙箱','IT_cardf','上面撒了一層麵粉。拿的時候不能晃。']})
const FL=()=>s.x.fl
const fling=()=>s.n===19&&s.x.trip===4&&!!FL() // 鞋印題解完，還沒走
// 近景座標：玻璃底邊在 FY。地上離玻璃 d，倒影就在另一邊
const FY=800,GND=d=>FY+34+d,REF=d=>FY-20-d*.8,STRIDE=130
// 走過去：腳尖朝右，左腳靠玻璃。轉身走回來：腳尖朝左，右腳靠玻璃
const TRACK=[[85,40,1],[215,125,1],[345,40,1],[475,125,1],[605,40,1],[605,205,0],[475,290,0]]
const SPOTS=[[345,205],[345,290],[210,205],[210,290],[735,205],[735,290]] // 第 0 格才對
const mark=(x,y,right,k=1)=>'<g transform="translate('+x+' '+y+') scale('+2.2*k+' '+1.35*k+') rotate('+(right?90:-90)+')">'+sole('g',0,0)+'</g>'
const svgAll=(b,cl='')=>'<svg class="'+cl+'" viewBox="0 0 900 1600">'+b+'</svg>'
const sheet=(c,k)=>{const [x,d]=SPOTS[c],w=150,h=75
 return '<image href="'+src(k)+'" x="'+(x-w/2)+'" y="'+(GND(d)-h/2)+'" width="'+w+'" height="'+h+'" preserveAspectRatio="none"/>'
  +'<g transform="translate(0 '+REF(d)+') scale(1 -.8)" opacity=".62"><image href="'+src(k)+'" x="'+(x-w/2)+'" y="'+-h/2+'" width="'+w+'" height="'+h+'" preserveAspectRatio="none"/></g>'}
const dent=()=>{const [x,d]=SPOTS[0];return '<g transform="translate('+x+' '+REF(d)+') scale(2 1.25) rotate(-90)"><path d="M-8-4q-1-13 8-14 9 1 8 14l-2 6h-12zM-6 5h12q3 12-6 13-9-1-6-13z" fill="#4b3a2b" stroke="#2a2019" stroke-width="1.5"/><path d="M6-6L-4-16M6 0L-7-12M4 14L-5 7" stroke="#cfc8b8" stroke-width="2"/></g>'}
Object.assign(GLYPH,{
 X_arc:()=>{const t=s?.x?.trip;if(!(t===3||t===4))return ''
  return (taken(25)?'':prop('IT_flour',70.5,51.2,7.5,0,'dusk'+(fling()?' pick':'')))+(taken(24)?'':prop('IT_card',83.5,54.5,13,-4,'dusk'+(fling()?' pick':'')))},
 X_track:()=>svgAll(TRACK.map(([x,d,r])=>mark(x,REF(d),r)).join(''),'track'),
 X_sheet:()=>FL()&&FL().on>=0?svgAll(sheet(FL().on,FL().flour?'X_cardf':'X_card')):'',
 X_aPour:()=>{const [x,d]=SPOTS[Math.max(0,FL().on)],y=GND(d);return svgAll('<g class="bare">'+sheet(Math.max(0,FL().on),'X_card')+'</g><g fill="#f6f1e4">'+Array.from({length:46},(_,i)=>'<circle class="dust" cx="'+(x-62+i*37%124)+'" cy="'+(y-16+i*13%34)+'" r="'+(1.5+i%3)+'" style="animation-delay:'+(.25+i*.022)+'s"/>').join('')+'</g>')+'<i class="fxs pouring" style="left:'+(x/9-50)+'%;top:'+(y/16-50)+'%">'+im('IT_flour','t')+'</i>'},
 X_aPaste:()=>svgAll('<g class="paste"><path d="M283 1039q8-15 31-12 14-12 36-5 26-9 38 6 24 1 20 14 9 12-15 15-14 13-38 6-25 10-41-3-31 1-31-21z" fill="#b9ae97" opacity=".8"/><path d="M304 1040q16-10 34-5 22-8 36 3 14 4 5 11-15 9-34 4-27 6-41-13z" fill="#d6ccb6" opacity=".75"/><path d="M262 1052h9M414 1028h7M421 1050h11M300 1068h8M372 1070h6" stroke="#c9bfa9" stroke-width="6" stroke-linecap="round" opacity=".6"/></g>')+'<i class="fxs pouring" style="left:-12%;top:14%">'+im('IT_flour','t')+'</i>',
 X_aStep:()=>svgAll(dent(),'stepin'),
 X_step:()=>svgAll(dent())})
const taken=k=>has(k)||!!FL()&&(k===24?FL().on>=0||has(26):!!FL().flour)
COMBO['24+25']=()=>{s.sel=0;play('聿舟：先把紙箱鋪好再撒，不然走兩步就灑光了。')}
const STEP='BG014+X_track+X_sheet'
function arcadeStart(){s.r=7;s.x.fl={on:-1,flour:0,hit:0};s.sel=0;panel='';view=''}
function arcadeScene(){ // 大場景的熱區
 if(!fling())return hit('prints','玻璃',...SPOT.glass,MARK)
 return hit('steps','玻璃',...SPOT.glass,MARK)+(taken(25)?'':hit('takeFlour','鐵捲門邊的紙袋',70.5,51.2,13,8))+(taken(24)?'':hit('takeCard','柱子旁的紙箱',84,54.5,15,10))}
const arcadeView=()=>({pic:STEP,a:hit('seeTrack','玻璃裡的鞋印',45,42,80,12)
 +SPOTS.map(([x,d],i)=>hit('spot'+i,(i>3?'右邊':i>1?'左邊遠處':'左邊')+(i%2?'外側':'靠玻璃')+'的地磚',x/9,GND(d)/16,14.8,5.2,FL().on===i?(FL().flour||s.sel===25?GLINT:''):s.sel?GLINT:'')).join('')})
function arcadeAct(a){if(!s||home||!fling()||s.q.length)return false
 const f=FL(),{sel}=s
 if(/^spot\d$/.test(a)){const c=+a[4]
  if(f.on===c){
   if(sel===25){f.flour=1;lose(25);judge(c,'#BG014+X_track+X_sheet+X_aPour\n!flour\n（她抖著紙袋，薄薄撒了一層。）\n');return true}
   gain(f.flour?26:24);f.on=-1;sfx('cloth');return true}
  if(sel===24||sel===26){lose(sel);f.on=c;sfx('put');if(sel===26)judge(c,'');return true}
  if(sel===25){s.sel=0;play('#BG014+X_track+X_sheet+X_aPaste\n!flour\n（麵粉一落地，就吸了水，糊成一團。）\n以安：地太濕了。下面要墊個乾的東西。');return true}
  play(f.on>=0?'（濕濕的地磚。紙箱鋪在旁邊。）':'（濕濕的地磚，什麼都沒有。）\n以安：下面墊個乾的，再撒麵粉。它一踩就看得到。');return true}
 switch(a){
 case 'steps':view='steps';if(!s.flags.steps){s.flags.steps=1;play('#BG014+X_track\n（鞋印從樓梯口走到柱子旁邊。現在多了兩步，是往回走的。）\n以安：它還在動。下一步會踩在哪裡？')}return true
 case 'seeTrack':play(s.sel?'（那是玻璃裡的倒影，碰不到。東西要放在外面的地上。）':'（左腳、右腳輪流踩，每一步都一樣遠。）\n（靠近柱子的那兩個，腳尖朝著另一邊。）');return true
 case 'takeFlour':gain(25);sfx('cloth');play('（早餐店的麵粉，還剩半包。）');return true
 case 'takeCard':gain(24);sfx('put');play('（回收阿姨綁好的紙箱。她抽了一片，摸起來是乾的。）');return true}
 return false}
// 鋪好、撒好，就等它踩下一步
function judge(c,lead){const f=FL(),pic='#'+STEP+'\n'
 if(c){s.miss++;play(lead+pic+'（等了一會。地上和玻璃裡的麵粉，都沒有動。）\n'
   +(c>3?'以安：它已經轉身了，應該會往另一邊走。':c>1?'聿舟：太遠了，它一步跨不到這裡。':'聿舟：它剛剛踩的是左腳，下一步應該是右腳。')
   +(s.flags.movecard?'':'\n〔操作〕點鋪好的紙箱，可以拿起來換位置。'));s.flags.movecard=1;return}
 f.hit=1;s.x.trip=5;s.r=5;s.inv=[];s.sel=0;view='';s.x.done.push('flour')
 s.notes.push('照鞋印的間隔，在下一步的地方鋪紙箱、撒麵粉。玻璃裡的麵粉被踩了一腳。地上的，一直是平的。')
 play(lead+pic+`（等了一會。地上的麵粉沒有動。）
#${STEP}+X_aStep
!press
（玻璃裡的麵粉，慢慢陷下去。先是腳跟，再是腳尖。）
#${STEP}+X_step
（她低頭看。腳邊的麵粉還是平的。）
@119
以安：……它就在我們旁邊。
#${STEP}+X_step
!dread
（腳尖朝著樓梯口。）
`+arcadeEnd)}
const arcadeEnd=`#CG033
（玻璃映出聿舟低頭看著手機。通話鍵上是「媽」。）
@119
以安：別打了。我不敢帶它去她那裡。
@136
聿舟：那去哪？
@120
以安：回去。那副碗筷到底是跟著哪一個，我要親眼看。
#BG012
（她撿起地上的手電筒，關掉。）
#BG004
（沿原路回到三樓。她牽著他跨過門檻，沒讓他一個人留在外面。）
@120
以安：每次都是我們兩個坐一起，才多出一副。這次分開坐，就知道它跟著誰。
@136
聿舟：那我先坐。
@120
以安：我先。你站門口，幫我看著桌子。
@137
聿舟：……好。不對勁就馬上起來。
@120
以安：好。`
function arcadeHint(){if(!fling())return
 const f=FL(),look='看最後兩個鞋印。腳尖朝哪邊？每一步隔多遠？'
 if(!has(24)&&!has(26)&&f.on<0||!has(25)&&!f.flour)return ['','讓它的下一步看得見','聿舟說，早餐店拿麵粉吸地上的油。','地是濕的，麵粉要撒在乾的東西上。','鐵捲門邊有半包麵粉，柱子旁有攤平的紙箱。兩樣都拿。']
 if(f.on>=0&&!f.flour)return ['','讓它的下一步看得見','紙箱鋪好了。','拿麵粉，點鋪好的紙箱。']
 return ['','猜它下一步踩哪裡',look,'左腳踩完換右腳。往回走的時候，右腳靠玻璃那一側。','拿紙箱，鋪在最後一個鞋印左邊一步、靠玻璃的那一格，再撒麵粉。']}
