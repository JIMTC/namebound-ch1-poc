'use strict'
// 第一章新增的小謎題。每題自己畫圖、檢查答案；解開後的劇情在 game.js 的 solved 裡。
const svgBox=(w,h,b)=>'<div class="pz"><svg viewBox="0 0 '+w+' '+h+'">'+b+'</svg></div>'
const zb=(id,a,label,cl='',off)=>btn('z_'+id+'_'+a,label,cl,off)
const zx=()=>s.x
function newX(done){ // done：舊存檔已走過的題目直接算完成
 return {done:done||[],h:{},basin:[],paper:[1,1],water:0,mesh:1,tv:0,trace:[2,-2,1],land:0,map:1,signs:[0,0,0],prints:[],trip:0,mimic:0}
}
const isDone=id=>zx().done.includes(id)

// 臥室：水沿窗框往下流，遇到斜木條就轉到低的那一邊
const WCOL=5,WET=[1,3],BARS=[[1,1,-1],[1,3,1],[2,1,1],[2,3,-1],[3,1,-1],[3,3,1],[4,1,1],[4,3,1],[5,1,-1],[5,3,-1],[6,2,1],[7,2,1],[8,0,-1],[8,2,-1]] // [列, 左溝, 1 往右低／-1 往左低]
function waterTo(c){for(let r=1;r<=8;r++){const b=BARS.find(v=>v[0]===r&&(v[2]>0?v[1]===c:v[1]+1===c));if(b)c+=b[2]}return c}
function windowArt(){
 const X=c=>34+c*58,Y=r=>34+r*25
 return svgBox(300,290,'<rect width="300" height="290" fill="#26332f"/><rect x="14" y="26" width="272" height="226" fill="#1a2624" stroke="#705638" stroke-width="7"/>'
  +[0,1,2,3,4].map(c=>'<path d="M'+X(c)+' 30V250" stroke="#8b6b45" stroke-width="9"/><path d="M'+X(c)+' 30V250" stroke="#4a3622" stroke-width="3"/>').join('')
  +BARS.map(([r,c,d])=>'<path d="M'+X(c)+' '+(Y(r)-(d>0?9:-9))+'L'+X(c+1)+' '+(Y(r)+(d>0?9:-9))+'" stroke="#a98456" stroke-width="7" stroke-linecap="round"/>').join('')
  +WET.map(c=>'<path d="M'+(X(c)-13)+' 22q13 14 26 0z" fill="#8fc7d2"/><path d="M'+X(c)+' 30v16" stroke="#8fc7d2" stroke-width="5" stroke-linecap="round"/>').join('')
  +zx().basin.map((c,i)=>'<path d="M'+(X(c)-22)+' 262h44l-6 20h-32z" fill="'+(i?'#c9b98e':'#8b4038')+'" stroke="#000" stroke-opacity=".4"/>').join(''))
}
// 臥室：畫紙四邊的膠帶痕，轉對方向才接得上
const TAPES=[[0,.25],[1,.7],[2,.6]] // [邊（上右下左）, 位置]
function tapeAt(side,t,r,f){if(f&&side%2)side=4-side;else if(f)t=1-t;if(f&&side===4)side=0
 for(let i=0;i<r;i++){if(side===0){side=1}else if(side===1){side=2;t=1-t}else if(side===2){side=3}else{side=0;t=1-t}}return [side,t]}
const edgeXY=(side,t,o)=>side===0?[60+180*t,60-o]:side===1?[240+o,60+180*t]:side===2?[60+180*t,240+o]:[60-o,60+180*t]
function paperArt(){
 const [r,f]=zx().paper,tape=(side,t,o,c)=>{const [x,y]=edgeXY(side,t,o),h=side%2===0;return '<rect x="'+(x-(h?15:8))+'" y="'+(y-(h?8:15))+'" width="'+(h?30:16)+'" height="'+(h?16:30)+'" fill="'+c+'"/>'}
 const body=f?'<rect x="72" y="74" width="92" height="58" fill="#b9694a"/><rect x="176" y="76" width="46" height="8" fill="#6f6a60"/><rect x="176" y="92" width="36" height="6" fill="#8a8478"/><path d="M76 156h140M76 172h120M76 188h132M76 204h88" stroke="#8a8478" stroke-width="4"/>'
  :'<g fill="none" stroke="#4a443d" stroke-width="3"><path d="M80 84h140v110H80zM92 78v12M108 78v12M124 78v12M140 78v12M156 78v12M172 78v12M188 78v12"/><circle cx="150" cy="140" r="24"/><path d="M82 194a40 40 0 0 1 40-40" stroke-dasharray="4 5"/></g>'
 return svgBox(300,300,'<rect width="300" height="300" fill="#5b3a22"/><path d="M0 70h300M0 150h300M0 235h300" stroke="#3f2715" stroke-width="2"/>'
  +TAPES.map(([a,t])=>tape(a,t,9,'#d9cfa8')).join('')
  +'<g transform="rotate('+r*90+' 150 150)'+(f?' translate(300 0) scale(-1 1)':'')+'"><rect x="60" y="60" width="180" height="180" fill="#e9dfc6"/></g><g transform="rotate('+r*90+' 150 150)">'+body+'</g>'
  +TAPES.map(([a,t])=>{const [c,u]=tapeAt(a,t,r,f);return tape(c,u,-8,'#c2b683')}).join(''))
}
// 廚房：內鍋刻度
function riceArt(){const {water}=zx(),y=v=>178-v*34
 return svgBox(300,210,'<rect width="300" height="210" fill="#1d1712"/><path d="M60 24h180v154q0 20-20 20H80q-20 0-20-20z" fill="#8f9693" stroke="#d5d8d2" stroke-width="5"/>'
  +(s.cups?'<path d="M68 '+(190-s.cups*11)+'h164V178q0 14-14 14H82q-14 0-14-14z" fill="#efe7d2"/>':'')
  +(water?'<rect x="66" y="'+y(water/2)+'" width="168" height="'+(190-y(water/2))+'" fill="#8fc7d2" opacity=".42"/>':'')
  +[1,2,3,4].map(i=>'<path d="M198 '+y(i)+'h30" stroke="#222" stroke-width="3"/><path d="M212 '+(y(i)+17)+'h16" stroke="#222" stroke-width="2"/><text x="186" y="'+(y(i)+6)+'" font-size="17" fill="#222" text-anchor="middle">'+i+'</text>').join(''))}
// 玄關：三袋飲料
const ORDERS=[['聿舟','528','少冰＋正常冰'],['回收阿姨','582','少冰＋少冰'],['五樓學生','285','去冰＋正常冰'],['四樓伯伯','825','少冰＋正常冰']]
const BAGS=[['甲','▒▒5','鞋櫃上'],['乙','5▒▒','聿舟手上'],['丙','▒8▒','鞋櫃上'],['丁','▒2▒','阿姨手上']]
const bags=()=>zx().bags||=[-1,-1,-1,-1]
function bagArt(i){const clear=i===2,cup=(x,ice)=>'<path d="M'+x+' 62h24l-3 44h-18z" fill="#c98b4a"/><path d="M'+(x-2)+' 58h28v5h-28z" fill="#ece5d2"/>'+Array.from({length:ice},(_,k)=>'<rect x="'+(x+4+k%2*9)+'" y="'+(66+(k>>1)*10)+'" width="7" height="7" fill="#e6f1f0" opacity=".9" transform="rotate(12 '+(x+8)+' 70)"/>').join('')
 return '<svg viewBox="0 0 120 124"><path d="M42 42q-4-32 18-32t18 32" fill="none" stroke="#bfc9c5" stroke-width="5"/><path d="M20 40h80l7 76H13z" fill="#aebbb7" opacity=".42" stroke="#dbe4e0" stroke-width="2"/>'+cup(32,clear?0:3)+cup(65,clear?6:3)+(clear?'':'<path d="M20 52h80l5 62H15z" fill="#c3cecb" opacity=".9"/><path d="M34 60v20M52 56v32M72 62v24M90 58v18" stroke="#eef5f3" stroke-width="2" opacity=".6"/>')+'<rect x="30" y="'+(clear?28:74)+'" width="60" height="24" fill="#f3ead0"/><text x="60" y="'+(clear?46:92)+'" text-anchor="middle" font-size="19" fill="#2a211a">'+BAGS[i][1]+'</text></svg>'}
// 客廳：電扇網罩
function meshArt(){const r=zx().mesh
 return svgBox(300,300,'<rect width="300" height="300" fill="#33261a"/><circle cx="150" cy="150" r="106" fill="#211a13" stroke="#8a7040" stroke-width="5"/><path d="M118 40v-14M182 40v-14" stroke="#e6bc82" stroke-width="6" stroke-linecap="round"/><circle cx="150" cy="270" r="7" fill="#000" stroke="#e6bc82" stroke-width="3"/>'
  +'<g fill="#8d6b3a">'+[0,1,2,3].map(i=>'<ellipse cx="150" cy="103" rx="22" ry="42" transform="rotate('+(i*90+20)+' 150 150)"/>').join('')+'</g><circle cx="150" cy="150" r="16" fill="#5b4526"/>'
  +'<g transform="rotate('+r*90+' 150 150)" fill="none" stroke="#c9c2ad" stroke-width="2.5"><circle cx="150" cy="150" r="116" stroke-width="5"/><circle cx="150" cy="150" r="78"/><circle cx="150" cy="150" r="40"/>'+Array.from({length:16},(_,i)=>'<path d="M150 34V110" transform="rotate('+i*22.5+' 150 150)"/>').join('')+'<path d="M118 38v-18q0-8 9-8M182 38v-18q0-8-9-8" stroke-width="6" stroke="#f0e6c8"/><circle cx="150" cy="270" r="11" stroke="#f0e6c8" stroke-width="5"/></g>')}
// 熄掉的電視：抽線時映出來的人，抽得越多越近
function tvArt(k){
 const body=['','<path d="M196 0h9l2 84 9 5h-15zM214 0h9l2 82 9 5h-14z"/>','<path d="M150 96V40q0-16 17-19l3-7q-7-17 8-21 17 2 10 22l3 6q18 3 18 20v55z"/><path d="M152 30q-10 30-8 62l8 1zM208 32q9 28 7 60l-8 1z"/>','<path d="M110 130V84q4-30 40-36l18-8V18q4 12 24 14 20-2 27-16l1 24 14 8q40 8 46 42v40z"/><path d="M168-4q-2 26 24 34 26-8 28-34z" fill="#2c221b"/>'][k]
 return '<div class="tvbox">'+art('CG034')+'<svg viewBox="0 0 300 120" preserveAspectRatio="none" fill="#0a0808" opacity=".9">'+body+'</svg></div>'}
// 走廊：兩張描圖紙對齊
function traceArt(){const [r,x,y]=zx().trace
 const room='<path d="M70 70V220M70 70H118V220M40 232H270" stroke-width="5"/>',sit='<path d="M196 138q-10-16 4-24 16-2 16 14l-4 10q14 6 14 26l-2 24h-34v40M190 178h-16v38" />'
 return svgBox(300,290,'<rect width="300" height="290" fill="#2a241c"/><rect x="20" y="28" width="262" height="232" fill="#d9ccb0"/><g fill="none" stroke="#4a443d" stroke-width="3" stroke-linejoin="round">'+room+sit+'<path d="M140 222v-92q-6-20 8-24 14 4 8 24v92"/></g>'
  +'<g class="sheet" transform="translate('+x*14+' '+y*14+') rotate('+r*15+' 150 145)"><rect x="20" y="28" width="262" height="232" fill="#cfe0da" opacity=".38"/><g fill="none" stroke="#b0392c" stroke-width="3" stroke-dasharray="8 4">'+room+sit+'<path d="M136 226q12-18 24 0"/></g></g>')}
// 樓梯間：四個平台。牆上的樓層牌會騙人
const LANDS=[{f:'3F',d:3,shoe:0,sign:0},{f:'2F',d:2,shoe:1,sign:0},{f:'3F',d:3,shoe:0,sign:1},{f:'3F',d:2,shoe:1,sign:1}]
const land=()=>LANDS[zx().land]
function mapArt(){const r=zx().map
 return svgBox(300,300,'<rect width="300" height="300" fill="#3a3f3b"/><g transform="rotate('+r*90+' 150 150)"><path d="M40 40H232L260 68V260H40z" fill="#e4dfcf"/><g fill="none" stroke="#33403b" stroke-width="5"><path d="M66 66H234V234H66z"/></g>'
  +'<path d="M66 120v56" stroke="#9a4a2a" stroke-width="12"/><text x="84" y="156" font-size="19" fill="#9a4a2a">門</text><path d="M110 66h70" stroke="#4a8796" stroke-width="12"/><text x="135" y="94" font-size="19" fill="#2f6674">窗</text>'
  +'<g fill="#33403b" font-size="17"><path d="M182 102h46v44h-46zM182 184h46v44h-46zM72 184h46v44H72z" fill="#c8c4b2"/><text x="188" y="131">▼ 下</text><text x="188" y="213">▲ 上</text><text x="78" y="213">▼ 下</text></g><circle cx="150" cy="150" r="8" fill="#b0392c"/></g>')}
// 騎樓：玻璃裡的反字
const SIGNS=['早餐','洗衣','鎖印']
function glassArt(){return svgBox(300,150,'<rect width="300" height="150" fill="#121b1e"/><path d="M0 20L60 0H120L20 150H0z" fill="#fff" opacity=".04"/>'+SIGNS.map((v,i)=>'<g transform="translate('+(52+i*98)+' 70) scale(-1 1)"><rect x="-38" y="-27" width="76" height="54" fill="'+['#e9b65a','#8cc0c6','#d8d2c0'][i]+'" opacity=".82"/><text y="10" text-anchor="middle" font-size="27" fill="#221a12">'+v+'</text></g>').join('')+'<path d="M0 126h300" stroke="#49575a" stroke-width="2"/>')}
// 騎樓：鞋印。a 以安、y 聿舟、g 多出來的那排（斜紋方向相反）
const STEPS=[['a',78,272],['y',135,272],['g',195,272],['a',84,234],['y',138,234],['g',190,234],['a',92,164],['g',138,164],['y',190,164],['a',96,126],['g',145,126],['y',188,126],['g',150,88]]
const sole=(k,x,y)=>'<g transform="translate('+x+' '+y+')"><path d="M-8-4q-1-13 8-14 9 1 8 14l-2 6h-12zM-6 5h12q3 12-6 13-9-1-6-13z" fill="#9fc2c6" opacity=".85"/><g stroke="#15292d" stroke-width="2">'+(k==='a'?'<path d="M-7-10q3.500-4 7 0t7 0M-7-4q3.500-4 7 0t7 0M-5 11q2.500-3 5 0t5 0" fill="none"/>':k==='y'?'<path d="M-6-6L4-16M-6 0L7-12M-4 14L5 7"/>':'<path d="M6-6L-4-16M6 0L-7-12M4 14L-5 7"/>')+'</g></g>'
function printArt(){const on=zx().prints
 return '<div class="pz prints"><svg viewBox="0 0 300 300"><rect width="300" height="300" fill="#14201f"/><path d="M0 60h300M0 110h300M0 160h300M0 220h300M60 0v300M120 0v300M180 0v300M240 0v300" stroke="#223130"/>'+[60,150,240].map(x=>'<rect x="'+(x-20)+'" y="14" width="40" height="52" fill="#6d6757" stroke="#2c2a22" stroke-width="3"/>').join('')+'<path d="M0 199h300" stroke="#8fc7d2" stroke-width="16" stroke-dasharray="3 9" opacity=".4"/>'+STEPS.map(([k,x,y],i)=>(on.includes(i)?'<circle cx="'+x+'" cy="'+y+'" r="23" fill="#9a4a2a" stroke="#ffdf9e" stroke-width="2"/>':'')+sole(k,x,y)).join('')+'</svg>'+STEPS.map(([,x,y],i)=>'<button data-do="z_prints_'+i+'" aria-label="第'+(i+1)+'個鞋印" style="left:'+x/3+'%;top:'+y/3+'%"></button>').join('')+'</div>'
  +'<div class="soles"><svg viewBox="0 0 120 44">'+sole('a',20,22)+'<text x="36" y="28">以安</text></svg><svg viewBox="0 0 120 44">'+sole('y',20,22)+'<text x="36" y="28">聿舟</text></svg></div>'}

const PZ={
 basin:{t:'漏水的窗框',hints:['從上面有水的兩道溝開始，一格一格往下看。','水碰到木條，會流到比較低的那一邊。木條如果是往這裡斜下來的，水就不會過去。','一個放第 1 道溝下面，一個放第 3 道。'],
  body:()=>p('窗縫有兩個地方在進水。水順著溝往下流，碰到斜的木條，就滑到低的那一邊。已經在低的那一邊，就照直往下流。')+windowArt()+row(...[0,1,2,3,4].map(c=>zb('basin',c,c+1,zx().basin.includes(c)?'selected':'')))+p('臉盆和水杯，各放在哪一道溝下面？')+zb('basin','ok','放好，等一下','main'),
  act(a){const b=zx().basin
   if(a!=='ok'){const i=b.indexOf(+a);i>=0?b.splice(i,1):(b.length>1&&b.shift(),b.push(+a));sfx('put');return}
   if(b.length<2)return fail('兩個地方在漏，要放兩個東西接。')
   const ends=WET.map(waterTo),miss=ends.filter(c=>!b.includes(c));if(miss.length)return fail('滴答。水滴在第 '+miss.map(c=>c+1).sort().join('、')+' 道溝底下，沒接到。')
   solve('basin')}},
 paper:{t:'鬆掉的畫紙',hints:['以安畫的是陽台。先讓畫的那一面朝上。','桌上留著三塊膠帶痕，紙邊也有三截斷掉的膠帶。','翻到畫圖那面，再轉到三截膠帶都接上桌上的痕跡。'],
  body:()=>p('膠帶鬆了，畫紙滑到一邊。對準桌上的膠帶痕，貼回原來的方向。')+paperArt()+row(zb('paper','flip','翻面'),zb('paper','turn','轉 ↻'))+zb('paper','ok','貼回去','main'),
  act(a){const v=zx().paper;if(a==='flip'){v[1]^=1;return sfx('cloth')}if(a==='turn'){v[0]=(v[0]+1)%4;return sfx('put')}
   if(v[1])return fail('這面是房仲廣告。畫在另外一面。')
   if(v[0])return fail('膠帶接不上。窗格的影子也跟紙上的線錯開了。')
   solve('paper')}},
 bag:{t:'四袋飲料',hints:['先別急著找聿舟的。每個號碼，都寫下它可能是哪幾張訂單。','只有丙袋看得到裡面：一杯沒有冰塊，一杯冰塊很多。丙袋可能是 582 或 285，哪張訂單是這樣？','丙是 285。所以甲只能是 825，丁只能是 528，乙就是 582。'],
  body:()=>'<div class="memos"><p>'+ORDERS.map(v=>'<b>'+v[1]+'</b>　'+v[0]+'　'+v[2]).join('\n')+'</p></div>'+p('店員把四袋掛在同一支鉤子上，號碼被雨淋糊了。把每一袋對回訂單，才知道誰拿錯。')+'<div class="bags">'+BAGS.map((v,i)=>'<div>'+bagArt(i)+'<small>'+v[0]+'　'+v[2]+'</small>'+zb('bag',i,bags()[i]<0?'哪一張？':ORDERS[bags()[i]][1]+' '+ORDERS[bags()[i]][0],bags()[i]<0?'':'selected')+'</div>').join('')+'</div>'+p('點按鈕換訂單。袋子起霧，只有丙袋看得到裡面。')+zb('bag','ok','就這樣分','main'),
  act(a){const b=bags();if(a!=='ok'){b[a]=(b[a]+2)%5-1;return sfx('put')}
   if(b.includes(-1))return fail('還有袋子沒對到訂單。')
   if(new Set(b).size<4)return fail('有兩袋寫了同一張訂單。一張訂單只有一袋。')
   const off=b.findIndex((v,i)=>[...BAGS[i][1]].some((c,k)=>c!=='▒'&&c!==ORDERS[v][1][k]));if(off>=0)return fail(BAGS[off][0]+'袋露出來的數字，跟 '+ORDERS[b[off]][1]+' 對不起來。')
   if(b.join()!=='3,1,2,0')return fail('號碼都說得通。可是丙袋裡，有一杯完全沒有冰塊。')
   sfx('bowl');solve('bag')}},
 mesh:{t:'裝回網罩',hints:['電扇上緣有兩個缺口，下面有一個螺孔。','兩個掛鉤要朝上。','轉到掛鉤朝上，先掛上緣，再壓下緣。'],
  body:()=>p('網罩有兩個掛鉤和一個螺絲孔。轉對方向，再想好先扣哪一邊。')+meshArt()+row(zb('mesh','l','↺'),zb('mesh','r','↻'))+row(zb('mesh','top','先掛上緣'),zb('mesh','low','先壓下緣')),
  act(a){const x=zx();if(a==='l'||a==='r'){x.mesh=(x.mesh+(a==='r'?1:3))%4;return sfx('put')}
   if(x.mesh===2)return fail('掛鉤頂到底座，下面裝不進去。');if(x.mesh)return fail('螺絲孔在旁邊，跟電扇上的孔對不起來。');if(a==='low')return fail('下面先壓住，上緣就翹起來，掛鉤碰不到缺口。')
   solve('mesh')}},
 trace:{t:'兩張描圖',hints:['不要對人。人會動，牆不會動。','門框的轉角，和牆腳那條長線，兩個地方都要疊上。','往左轉兩次、往右移兩次、往上移一次。'],
  body:()=>p('黑線是換燈以前描的，紅線是剛才描的。移動紅線那張，把牆對齊，就看得出誰沒動過。')+traceArt()+row(zb('trace','l','↺'),zb('trace','r','↻'),zb('trace','w','←'),zb('trace','e','→'),zb('trace','n','↑'),zb('trace','s','↓'))+zb('trace','ok','疊好了','main'),
  act(a){const t=zx().trace,m={l:[0,-1],r:[0,1],w:[1,-1],e:[1,1],n:[2,-1],s:[2,1]}[a];if(m){const v=t[m[0]]+m[1];if(Math.abs(v)<=5)t[m[0]]=v;return sfx('pencil')}
   if(t[0])return fail('牆腳那條線還是斜的。');if(t[1]||t[2])return fail('門框的轉角還沒疊上。');solve('trace')}},
 exit:{t:'逃生圖',hints:['先把圖轉到跟眼前一樣：門在左邊，窗在正前方。','往下的樓梯有兩段。牆上通知寫著，通一樓的那段，扶手有鐵片接縫。','把圖轉正，走右前方。'],
  body:()=>p('圖被人貼歪了。眼前是這樣：門在左手邊，窗在正前方。')+mapArt()+row(zb('exit','l','↺'),zb('exit','r','↻'))+p('通知上寫：往一樓，請走扶手有鐵片接縫的那一段。')+p('左後方　扶手是一整根木頭\n右前方　扶手有鐵片接縫\n右後方　扶手有鐵片接縫')+row(zb('exit','lb','左後方'),zb('exit','rf','右前方'),zb('exit','rb','右後方')),
  act(a){const x=zx();if(a==='l'||a==='r'){x.map=(x.map+(a==='r'?1:3))%4;return sfx('cloth')}
   if(x.map)return fail('圖跟眼前的樣子還對不起來。先把圖轉正。');if(a!=='rf')return fail(a==='lb'?'走了半層，又回到同一個平台。扶手是一整根木頭，沒有接縫。':'這段是往上的。又回到同一個平台。')
   solve('exit')}},
 signs:{t:'玻璃裡的招牌',hints:['玻璃裡的字是反的，那是身後的街。','對著玻璃時，左邊的招牌在你左手邊。轉過身以後，它在哪一邊？','由左到右：鎖印、洗衣、早餐。'],
  body:()=>p('她面對著玻璃。招牌在她背後，映出來是反的。')+glassArt()+p('現在轉過身。街上的招牌，由左到右是？')+row(...[0,1,2].map(i=>zb('signs',i,zx().signs[i]?SIGNS[zx().signs[i]-1]:'？')))+p('點一下換招牌。')+zb('signs','ok','跟街上對一次','main'),
  act(a){const v=zx().signs;if(a!=='ok'){v[a]=v[a]%3+1;return sfx('put')}
   if(v.includes(0)||new Set(v).size<3)return fail('三塊招牌，一邊放一塊。');if(v.join()!=='3,2,1')return fail(v.join()==='1,2,3'?'這是玻璃裡的順序。轉過身，左右會換過來。':'中間那塊不管怎麼轉，都在中間。');solve('signs')}},
 prints:{t:'多出來的鞋印',hints:['先認得以安和聿舟的鞋底，把他們的跳過。','有一種紋路跟聿舟很像，可是斜的方向相反。','中間被雨水沖斷以後，兩排鞋印左右換了位置。反方向斜紋的一共五個，停在中間的柱子。'],
  body:()=>p('玻璃裡的地面有三排鞋印。把不是他們兩個的全部點出來，再看它停在哪根柱子。')+printArt()+row(zb('prints','p0','左邊柱子'),zb('prints','p1','中間柱子'),zb('prints','p2','右邊柱子')),
  act(a){const v=zx().prints;if(a[0]!=='p'){const i=v.indexOf(+a);i>=0?v.splice(i,1):v.push(+a);return sfx('put')}
   if(!v.length)return fail('先把多出來的鞋印點出來。')
   if(v.some(i=>STEPS[i][0]!=='g'))return fail('點到的裡面，有他們自己的鞋印。');if(v.length<5)return fail('還沒找齊。還差 '+(5-v.length)+' 個。')
   if(a!=='p1')return fail('鞋印沒有走到那根柱子。');solve('prints')}}
}
function pzAct(a){const [,id,v]=a.split('_');if(!PZ[id]||isDone(id))return
 if(v==='help'){const h=zx().h,n=h[id]||0;h[id]=Math.min(n+1,PZ[id].hints.length);if(n<PZ[id].hints.length)s.tips++;warning=PZ[id].hints[h[id]-1];return}
 PZ[id].act(v)}
const pzBody=id=>PZ[id].body()+zb(id,'help','給我提示','quiet')
function solve(id){if(isDone(id))return;zx().done.push(id);panel='';sfx('stick');solved[id]()}
