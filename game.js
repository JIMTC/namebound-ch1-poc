'use strict'
const game=document.querySelector('#game'), rain=document.querySelector('#rain'), knock=document.querySelector('#knock')
const rooms=['客廳','餐廳','廚房','臥室','走廊','玄關'], paths=[[4,1,5],[0,2],[1],[4],[3,0],[0]]
const names=['飯碗','十字起子','紅棉線','青魚碗']
const goals=['回聿舟的訊息','找出客廳喀噠聲的來源','準備兩人份的晚飯','去應門','到餐廳吃飯','找出不對勁的那碗飯','看看那只碗有什麼特徵','把青魚碗收進廚房','隔天晚餐，看看餐桌','查清楚昨晚的碗在哪裡','看看走廊牆上的影子','回到餐桌，試出多一副碗筷的條件','夜深了，回房休息','聿舟去哪了？','第三位客人']
const hints=[
['手機在書桌上。','點臥室左側亮著的手機。'],
['聲音跟著風向走。先斷電。','客廳右下紅箱裡有工具。選好起子，點左側電扇再拆網罩。'],
['廚房在餐廳的另一頭。','點廚房左側的電鍋，量兩杯米。'],
['有人敲門。','從客廳往玄關，點大門。'],
['數一數桌上的東西。','點餐廳的桌面。'],
['剛盛好時，哪碗都很燙。','摸過三碗，等一會兒，再各摸一次。找沒變涼的那碗。'],
['別只看碗裡面。','點餐桌，翻過來看碗底。'],
['想辦法讓它跟其他碗分開。','選下方的青魚碗，再點廚房上方的櫥櫃。'],
['昨晚只收起一只。','點餐桌，比對碗底。'],
['如果有人取出來，原來的地方就空了。','檢查廚房上櫃，再比對兩地的記錄。'],
['先讓不同的光源照到牆上。','在走廊點影子，改用頂燈、拉窗簾、搬走椅子，再看牆。'],
['換座位時，人先別換。換人時，座位別動。','讓聿舟分別坐兩邊，再讓以安坐其中一邊。每次都要擺好兩副碗筷。'],
['明天再問吧。','點臥室的床。'],['他在跟誰說話？','點餐廳的空位。']]
const key='nb-ch1-1'
let s,home=true,panel='',warning='',saved=true
try{s=JSON.parse(localStorage.getItem(key))}catch{saved=false}
function start(){
 s={n:0,r:3,q:[],inv:[],sel:0,notes:[],flags:{},fan:0,cups:0,temp:[0,0],wait:0,light:0,who:0,seat:0,tests:[],tips:0,level:0,miss:0,mute:s?.mute||false,guide:false}
 home=false;panel=''
 say('雨水順著窗框滴進接水的臉盆。畫稿還差一張。','喀噠。喀噠。客廳那台電扇又開始了。','嗡——桌上的手機亮了。')
}
function say(...lines){s.q.push(...lines.map(v=>typeof v==='string'?['以安・心聲',v]:v))}
function film(f,...lines){say(...lines.map(v=>[...v,f]))}
function next(note){if(note)s.notes.push(note);s.n++;s.level=0;s.sel=0;panel=''}
function fail(msg){warning=msg;s.miss++}
function music(){
 if(home||s.mute||s.n===14){rain.pause();knock.pause();return}
 rain.volume=.23
 if(rain.paused)rain.play().catch(()=>{})
}
const btn=(id,label,cl='')=>'<button data-do="'+id+'" class="'+cl+'">'+label+'</button>'
const item=i=>'<span class="item i'+i+'"></span>'
const row=(...a)=>'<div class="row">'+a.join('')+'</div>'
const p=t=>'<p>'+t+'</p>'
function hit(id,label,x,y,w,h){return '<button class="hit" aria-label="'+label+'" data-do="'+id+'" style="left:'+x+'%;top:'+y+'%;width:'+w+'%;height:'+h+'%"></button>'}
function zoom(x,y,w,h){
 return '<div class="zoom" style="background-size:'+30000/w+'% '+20000/h+'%;--x:'+100*(s.r%3*100+x-w/2)/(300-w)+'%;--y:'+100*(Math.floor(s.r/3)*100+y-h/2)/(200-h)+'%"></div>'
}
function scene(){
 const {n,r,flags}=s
 let a=''
 if(r===0){
 if(n===1&&s.fan<4)a+=hit('fan','電扇',16,55,32,55)
 if(n===1&&!flags.tool)a+=hit('box','工具箱',89,69,22,16)
 if(n<12&&!flags['tv'+(n>=8)])a+=hit('tv','電視',88,39,24,20)
 if(!flags.home)a+=hit('plan','沙發上的圖紙',49,58,30,26)
 }
 if(r===1){
 if(n>=4&&n<=12){
 const three=![7,9,10].includes(n)&&(n!==11||s.tests[s.tests.length-1]?.who===1)
 for(const i of three?[0,1,2]:[0,2])a+='<div class="rice" style="left:'+[20,50,80][i]+'%;top:'+[76,70,76][i]+'%">'+item(0)+'</div>'
 }
 if([4,5,6,8,11,13].includes(n))a+=hit('table','餐桌',50,67,92,40)
 if(!flags.rain)a+=hit('window','窗戶',44,38,38,24)
 }
 if(r===2){
 if(n===2)a+=hit('cook','電鍋',19,56,34,26)
 if(n===7||n===9)a+=hit('cab','櫥櫃',39,19,58,31)
 if(!flags.shop)a+=hit('shop','冰箱',89,50,22,60)
 }
 if(r===3){
 if(!n||(!flags.mom&&n<12))a+='<div class="mobile"></div>'+hit('phone','手機',17,52,27,19)
 if(n===12)a+=hit('bed','床',74,69,51,39)
 if(!flags.desk)a+=hit('desk','畫桌',34,48,15,30)
 }
 if(r===4&&(n===10||n===11&&s.q.length))a+='<div class="silhouette"></div>'+(n===10?hit('shadow','牆上的影子',50,47,94,80):'')
 if(r===5){
 if(n===3)a+=hit('door','大門',46,39,54,65)
 if(!flags.shoes)a+=hit('shoes','鞋子',48,81,66,15)
 }
 return '<div class="room '+(n>=13?'night ':'')+(s.guide?'guides':'')+'" style="--x:'+r%3*50+'%;--y:'+Math.floor(r/3)*100+'%">'+a+'</div>'
}
function render(){
 if(!home)try{localStorage.setItem(key,JSON.stringify(s))}catch{saved=false}
 let html=''
 if(home)html='<div class="title"><div class="mast"><small>ＮＡＭＥＢＯＵＮＤ</small><h1>寄名</h1><span class="seal">壹</span><p class="sub">多一副碗筷</p></div><div class="titlebar"><p>第一章　・　第三位客人</p>'+btn(s?'resume':'start',s?(s.n===14&&!s.q.length?'章末紀錄':'繼續遊戲'):'開始遊戲','main')+row(s?btn('reset','重新開始','quiet'):'',btn('credits','製作與授權','quiet'))+'</div></div>'
 else{
 const {n,r,q,inv,sel}=s
 html='<header>'+btn('menu','☰ 選單')+'<b>'+rooms[r]+'</b><span>'+(['18:02','18:04','18:10','18:36','18:38','18:39','18:45','18:46','翌日 18:50','18:52','19:05','19:20','23:16','02:14','02:15'][n])+'</span>'+btn('notes','筆記')+btn('hint','提示')+'</header><div class="play">'+scene()+'<nav>'+paths[r].map((v,i)=>btn('go'+v,(i?'':'‹ ')+rooms[v]+(i?' ›':''))).join('')+'</nav></div><div class="task"><b>'+(saved?'此刻':'未存檔')+'</b>'+goals[n]+'</div><footer>'
 for(let i=0;i<5;i++)html+=inv[i]?btn('pick'+inv[i],item(inv[i])+'<span class="sr">'+names[inv[i]]+'</span>','slot'+(inv[i]===sel?' chosen':'')):'<span class="slot"></span>'
 html+=btn(sel?'inspect':'help',sel?'查看'+names[sel]:'玩法','quiet')+'</footer>'
 if(q.length){
 const [who,line,f]=q[0]
 html+=btn('talk',(f!=null&&f>=0?'<span class="still" style="--frame:'+f+'%"></span>':'')+'<span class="line '+(who.includes('心聲')?'thought':'')+'"><b>'+who+'</b>'+line+'<i>▼</i></span>','speech'+(f!=null?' film':''))
 }else if(n===14&&!panel)panel='end'
 }
 game.innerHTML=html+(panel?modal():'')
}
const positions=['左','中','右'],people=['以安','聿舟']
function modal(){
 let t,b=''
 const {n,fan,cups,wait,temp,light,who,seat,tests}=s||{}
 switch(panel){
 case 'credits':t='製作與授權';b=p('寄名　第一部・第一章試玩版\n靜態概念圖使用 OpenAI ImageGen 製作。')+'<p><a href="https://commons.wikimedia.org/wiki/File:Sound_of_rain.ogg" target="_blank" rel="noopener">Sound of rain</a> · Effib · <a href="https://creativecommons.org/licenses/by-sa/3.0/" target="_blank" rel="noopener">CC BY-SA 3.0</a><br><a href="https://commons.wikimedia.org/wiki/File:Door_knocker_audio.ogg" target="_blank" rel="noopener">Door knocker audio</a> · Mx. Granger · <a href="https://creativecommons.org/publicdomain/zero/1.0/" target="_blank" rel="noopener">CC0 1.0</a></p>'+p('兩段錄音均未修改。');break
 case 'reset':t='重頭開始？';b=p('將覆蓋這個瀏覽器的第一章進度。')+btn('start','確認重玩','main')+btn('close','取消');break
 case 'menu':t='第三位客人';b=p(saved?'已自動儲存在此瀏覽器。':'此瀏覽器無法儲存進度。')+btn('mute',s.mute?'開啟聲音':'關閉聲音')+btn('guide',s.guide?'隱藏互動點':'標示可互動處')+btn('help','玩法')+btn('credits','製作與授權')+btn('home','回標題');break
 case 'help':t='屋內探索';b=p('點場景裡的物件調查。點下方地名移動，點對話往下讀。')+p('點道具選取，再點場景使用。再選一次可放下。右下角可以查看細節。')+p('找不到路時，試試「提示」或在選單開啟互動點。已解開的機關會停止回應。');break
 case 'notes':t='以安的筆記';b='<div class="reading">'+(s.notes.map(p).join('')||p('雨一直下。記得把畫稿交出去。'))+'</div>';break
 case 'hint':t='想一想';b=p(goals[n])+hints[n].slice(0,s.level).map(p).join('')+(s.level<2?btn('more',s.level?'看具體做法':'給我一點方向'):btn('guide',s.guide?'隱藏互動點':'標示可互動處'));break
 case 'inspect':t=names[s.sel];b=item(s.sel)+p(['','握把沾著乾掉的白漆。十字頭，剛好能拆小螺絲。','纏在扇軸上的紅線。兩端都打了結。','碗足有一道缺口。青魚的尾巴，剛好斷在那裡。'][s.sel]);break
 case 'fan':t='喀噠，喀噠';b=zoom(16,52,32,35)+p(['轉到最左邊就響。網罩下有一顆十字螺絲。','插頭拔了。螺絲卡得很緊。','扇軸上纏著一截紅棉線。','線取下來了。試轉前要先裝好網罩。'][fan])+btn('fix',['拔掉插頭','拆網罩','取下棉線','鎖回網罩，再通電'][fan],'main');break
 case 'cook':t='晚飯';b=zoom(20,56,39,28)+p('我們一人吃一杯米，今晚不留便當。')+row(btn('less','－'),'<strong style="white-space:nowrap">'+cups+' 杯米</strong>',btn('plus','＋'))+btn('boil','加水，按下開關','main');break
 case 'temp':t='三碗飯';b=item(0)+p(wait?'五分鐘後。再試試碗沿的溫度。':'剛盛好的飯。試試每只碗的溫度。')+row(...positions.map((v,i)=>btn('feel'+i,v+'碗<br>'+(temp[wait]&(1<<i)?wait&&i!==1?'微溫':'燙手':'摸摸看'))))
 if(wait)b+=p('剛才三碗都燙手。')
 if(temp[wait]===7)b+=wait?p('哪一碗的溫度沒變？')+row(...positions.map((v,i)=>btn('hot'+i,v+'碗'))):btn('wait','等五分鐘','main');break
 case 'fish':t='碗底';b=item(3)+p('青魚的尾巴被一道缺口截斷了。')+btn('keep','記下缺口，收起這只碗');break
 case 'compare':t='櫃子裡的碗';b=item(3)+p('青魚斷尾。聿舟還端著餐桌上那只，站在我旁邊。')+btn('moved','他把櫃子裡的碗拿出來了')+btn('both','兩只碗有完全一樣的缺口');break
 case 'shadow':t='牆上的第三道影子';b='<div class="wall '+(light===7?'upright':'')+'" style="filter:brightness('+((light&1) ? .78 : 1)+')">'+(light&2?'':'<div class="beam"></div>')+(light&4?'':'<em></em>')+'<div class="silhouette"></div></div>'+p(light===7?'牆邊空了。那道影子卻站直了。':'我和聿舟靠在牆邊。正對面的牆上還有一道。')+['關掉立燈，改開頂燈','拉上窗簾','搬走椅子'].map((v,i)=>light&(1<<i)?'<p class="clue">'+['光換了方向，它沒動。','車燈照不進來了。','椅子搬出走廊了。'][i]+'</p>':btn('light'+i,v)).join('')+(light===7?btn('look','看它的腳','main'):'');break
 case 'test':t='再擺一次';b=p('每回只留一人坐在桌邊。收乾淨，擺兩副碗筷，再閉眼數到十。')+row(...people.map((v,i)=>btn('who'+i,v,who===i?'selected':'')))+row(...['靠窗','靠門'].map((v,i)=>btn('seat'+i,v,seat===i?'selected':'')))+btn('run','擺好，數到十','main')+tests.map(o=>'<p class="clue">'+people[o.who]+'　'+(o.seat?'靠門':'靠窗')+'　／　'+(o.who?'三副':'兩副')+'</p>').join('')
 if(tests.length)b+=row(btn('place','跟座位有關'),btn('person','跟聿舟有關'));break
 case 'end':t='第一章　完';b=p('第三位客人')+p('五道謎題已完成　・　查看提示 '+s.tips+' 次\n額外發現 '+s.notes.filter(x=>x.startsWith('◇')).length+' 則')+btn('review','回看筆記')+btn('home','回標題')+btn('reset','重新試玩');break
 }
 return '<div class="veil"><section class="card" role="dialog" aria-modal="true">'+row('<h2>'+t+'</h2>',panel==='end'?'':btn('close','×','close'))+b+(warning?'<p role="status" class="clue">'+warning+'</p>':'')+'</section></div>'
}
function act(a){
 warning=''
 const i=Number(a.slice(-1))
 if(a.startsWith('go')){s.r=i;return}
 if(a.startsWith('pick')){s.sel=s.sel===i?0:i;return}
 if(a.startsWith('feel')){s.temp[s.wait]|=1<<i;return}
 if(a.startsWith('hot')){
 if(i!==1)return fail('這碗已經涼了。')
 next('五分鐘後，只有中間那碗飯還是燙的。')
 film(46.8,['聿舟','不要吃！'],['以安','……我只是想看一下。'],['以安・心聲','他扣住我的手腕。手心全是汗。'],['以安','你怎麼了？'],['聿舟','沒事。'])
 return
 }
 if(a.startsWith('light')){s.light|=1<<i;return}
 if(a.startsWith('who')){s.who=i;return}
 if(a.startsWith('seat')){s.seat=i;return}
 if(s?.sel&&['desk','phone','plan','tv','shop','window','door','shoes','table','bed','shadow','cook','box'].includes(a)){
 say('這裡用不上'+names[s.sel]+'。再點一次道具就能放下。');return
 }
 function extra(flag,note,...lines){s.flags[flag]=true;s.notes.push('◇ '+note);say(...lines)}
 switch(a){
 case 'start':start();break
 case 'resume':home=false;break
 case 'review':panel='notes';break;case 'home':home=true;panel='';break
 case 'talk':s.q.shift();break
 case 'close':panel='';break
 case 'guide':s.guide=!s.guide;panel='';break
 case 'mute':s.mute=!s.mute;break
 case 'more':s.level++;s.tips++;break
 case 'phone':
 if(!s.n){
 next('聿舟　到樓下了。要不要喝什麼？\n我　無糖的。\n聿舟　妳昨天也是這樣講。然後妳把我的喝完了。\n我　……那你買兩杯你的。')
 say(['聿舟・訊息','到樓下了。要不要喝什麼？'],['以安','無糖的。'],['聿舟・訊息','妳昨天也是這樣講。然後妳把我的喝完了。'],['以安','……那你買兩杯你的。'],'喀噠。再不修，樓下又要上來了。')
 }else extra('mom','媽的留言　以安，妳一個人在家嗎？雨這麼大，陽台的衣服收了沒？',['媽・語音留言','以安，妳一個人在家嗎？雨這麼大，陽台的衣服收了沒？'],'媽總記得我曬衣服的日子。')
 break
 case 'desk':extra('desk','畫稿裡的餐桌，還少兩張椅子。','編輯說畫得太冷清了。明天補兩張椅子。');break
 case 'plan':extra('home','將來有陽台的房子。聿舟想擺方桌，我想擺圓桌。','他把方桌畫在我畫的圓桌外面。旁邊寫著「這樣妳就有四個地方放飲料」。');break
 case 'shop':extra('shop','早餐袋　阿舟，不加醬的那份我在袋子上畫圈喔。',['早餐店阿姨・袋上的字','阿舟，不加醬的那份我在袋子上畫圈喔。'],'今天兩份都畫了圈。');break
 case 'shoes':extra('shoes','門邊一直擺著兩雙拖鞋。','他的鞋尖朝外。我的總是被他順手擺好。');break
 case 'window':extra('rain','窗上的水痕。','玻璃上有一道乾的地方。像有人把額頭貼在上面，貼了很久。');break
 case 'tv':if(s.n>=8)extra('tvtrue','電視映出三個人。','黑掉的螢幕上，我身後有兩個人。','我回過頭。只有聿舟。')
 else extra('tvfalse','關掉的電視像面鏡子。','黑掉的螢幕上，只映著我一個人。');break
 case 'box':s.flags.tool=true;s.inv.push(1);say('找到十字起子了。點下方道具拿在手裡，再試試電扇。');break
 case 'fix':
 if(s.fan===1&&s.sel!==1)return fail('得用十字起子。先退出近看，從下方選取道具。')
 if(s.fan===1){s.inv=[];s.sel=0}
 if(s.fan===2)s.inv.push(2)
 if(++s.fan===4){next('扇軸上纏著紅棉線。拆了，轉到最左邊還是會響。');say('一圈。兩圈。','喀噠。','……星期六再修。先去煮飯。')}
 break
 case 'less':s.cups=Math.max(0,s.cups-1);break
 case 'plus':s.cups=Math.min(5,s.cups+1);break
 case 'boil':
 if(s.cups!==2)return fail('再算一下。今晚就我們兩個。')
 next('電鍋裡煮了兩人份。')
 if(!s.mute)knock.play().catch(()=>{})
 say('電鍋跳起來的時候，門上也響了幾聲。','叩、叩。');break
 case 'door':
 next('聿舟回來了。他手裡提著兩杯飲料。')
 say(['鄰居','阿舟，幫我按一下電梯！回收車來了！'],['聿舟','好，慢慢來，地上滑。'])
 film(0,['以安','買這麼久？'],['聿舟','排到巷口。這杯妳的，這杯……也是妳的。'],['以安','你先去洗手，我盛飯。']);break
 case 'table':
 switch(s.n){
 case 4:next('兩個人。三副碗筷。');say(['以安','今天有人要來？'],['聿舟','……沒有啊。'],'我明明只拿了兩只碗。中間那碗，飯尖還冒著白煙。');break
 case 5:panel='temp';break
 case 6:panel='fish';break
 case 8:next('第二晚，桌上又出現青魚斷尾的碗。');say('第三副。碗底也是那條斷尾的魚。',['以安','你拿出來的？'],['聿舟','妳放哪裡了？'],['以安','你拿著，跟我來。']);break
 case 11:panel='test';break
 case 13:next('凌晨兩點十四分，他在對空椅子說話。')
 film(96,['以安・心聲','他背對著我。對面的椅子上，沒有人。'],['聿舟','我知道。'],['聿舟','再給我一點時間。'],['聿舟','她什麼都不知道。'],['以安・心聲','腳底一聲脆響。是裝飲料的塑膠袋。'],['以安・心聲','他回過頭。'])
 film(-1,['以安・心聲','他一直都知道。']);break
 }break
 case 'wait':s.wait=1;break
 case 'keep':s.inv.push(3);next('碗底有一條青魚，尾巴缺了一角。');say('把它單獨收起來。這樣，明天就不會拿錯。');break
 case 'cab':
 if(s.n===9){panel='compare';break}
 if(s.sel!==3){say('最上層是空的。先從道具列選那只碗。');break}
 s.inv=s.inv.filter(v=>v!==3);next('青魚碗收在廚房最上層。')
 film(-1,['以安・心聲','隔天傍晚。'],['聿舟','以安，飯好了。'],['以安・心聲','今晚我一直站在廚房門邊，看著他拿出兩只碗。']);break
 case 'moved':fail('可是，我眼前的櫃子裡還有一只。');break
 case 'both':next('櫃子跟桌上，同時有兩只一樣的青魚碗。');say(['聿舟','碗都是一批燒的吧。'],['以安','連磕破的地方都一樣？'],'他沒看我。他看著走廊。');break
 case 'look':next('換了燈，遮住車光，移開椅子。第三道影子還在。');say('它的腳，離地有一個手掌高。',['聿舟','別看了。'],['以安','那就陪我再擺一次碗筷。']);break
 case 'run':
 s.tests=s.tests.filter(o=>o.who!==s.who||o.seat!==s.seat)
 s.tests.push({who:s.who,seat:s.seat});break
 case 'place':fail(s.tests.some(o=>s.tests.some(v=>v.seat===o.seat&&v.who!==o.who))?'同一個座位，換人之後結果變了。':'同一個座位，換個人試試。');break
 case 'person':
 if(!s.tests.some(o=>s.tests.some(v=>v.seat===o.seat&&v.who!==o.who)))return fail('先在同一個位置換人試試。')
 if(s.tests.filter(o=>o.who===1).length<2)return fail('讓聿舟也坐到另一邊看看。')
 next('在家裡試了兩個位置，只要聿舟坐下，就多一副。')
 say(['以安','換到哪邊都一樣。是跟著你的嗎？'],['聿舟','……明天還要早起。'], '他把第三副筷子擦得很慢。一直擦到上面的漆都快掉了。');break
 case 'bed':next();film(-1,['以安・心聲','凌晨兩點十四分。'],['以安・心聲','旁邊的床單是涼的。'],['以安・心聲','餐廳裡有人壓低了聲音。']);break
 default:panel=a
 }
}
game.addEventListener('click',e=>{
 const el=e.target.closest('button[data-do]')
 if(!el||(panel&&!el.closest('.card'))||(!home&&s.q.length&&el.dataset.do!=='talk'))return
 act(el.dataset.do);music();render()
})
render()

