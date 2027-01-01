'use strict'
// 影01–05. Coordinates match the corridor painting at 390 × 693.
// Only silhouettes are drawn. No external assets, audio creation or puzzle state.
const hallShadow=(()=>{
 const svg='viewBox="0 0 390 693" aria-hidden="true"'
 const mix=(a,b,t)=>a+(b-a)*t
 const ramp=(t,l,h)=>Math.min(1,Math.max(0,(t-l)/(h-l)))
 const ease=(t,l,h)=>{const x=ramp(t,l,h);return x*x*(3-2*x)}
 // Joint positions are shared by the sleeve hem, wrist, knee and ankle.
 function limb(ax,ay,bx,by,a,b){
  const angle=Math.atan2(ay-by,bx-ax),x=Math.sin(angle),y=Math.cos(angle)
  return `<path d="M${ax-a*x} ${ay-a*y} L${bx-b*x} ${by-b*y} a${b} ${b} 0 0 1 ${2*b*x} ${2*b*y} L${ax+a*x} ${ay+a*y} a${a} ${a} 0 0 1 ${-2*a*x} ${-2*a*y}Z"/>`
 }
 const locks=`<path d="M-9 -11 Q-13 7 -16 23 L-13 19 -16 34 -9 21 -6 9 -6 27 1 13 6 10 9 28 11 20 14 32 12 -9Z"/>
 <path d="M-9 -18 C-19 -6 -10 10 -20 31 M10 -18 C18 1 8 11 20 33 M12 -13 Q11 15 18 21" stroke="currentColor" fill="none" stroke-width="1.2"/>`
 const scalp=`<path d="M-6 7 Q-11 3 -12 -6 C-15 -17 -10 -26 -5 -27 Q4 -32 11 -24 Q17 -19 14 -5 L12 5 11 -2 8 10 7 1 5 13 -5 13Z"/>
 <path d="M-10 -20 Q-14 -10 -13 6 L-11 0 -8 4 M10 -23 Q18 -6 12 5 L9 -5Z"/>
 <path d="M-9 -24 Q-17 -18 -15 1 M8 -26 Q16 -22 16 -6" fill="none" stroke="currentColor" stroke-width=".9"/>`
 const fingers=`<path d="M-3 -2 Q-6 4 -5 10 L-6 16 -4 15 -2 8 -2 17 -4 22 -1 20 1 11 2 17 1 22 4 18 4 8 6 15 7 13 6 5 10 10 8 4 3 -2Z"/>`
 function pose(t,tilt=0){
  const lean=ease(t,220,920),lift=ease(t,740,1920),snap=ease(t,1330,1530)
  const tall=lift*.7+snap*.3,unfold=ease(t,980,1950)
  const bend=lean*(1-tall),twist=ease(t,1980,2075)
  const hipX=233-10*tall-8*bend,hipY=354-57*tall
  const x=231-9*tall-24*bend,y=304-83*tall+11*bend
  const w=14+6*tall,neck=y-8-8*snap
  let d=''
  for(const side of [-1,1]){
   const knee=mix(194+side*4,223+side*10,unfold)-9*bend
   const ky=mix(355+side*3,343,unfold)-10*bend
   const foot=mix(192+side*5,223+side*9,unfold)
   const fy=401-12*lift+side*2
   d+=limb(hipX+side*6,hipY,knee,ky,10,6.4)+limb(knee,ky,foot,fy,6.5,3.4)
   d+=`<path transform="translate(${foot} ${fy}) rotate(${-6-42*tall})" d="M-3 -4 Q-5 0 -14 2 Q-18 6 -6 6 L3 5 3 -3Z"/>`
   const shoulder=x+side*w*.78,sy=y+side*(2+twist*3)
   const elbow=mix(213+side*8,x+side*(w+7),lift)-15*bend
   const ey=mix(334,y+47,lift)+side*4
   const wrist=mix(193+side*9,x+side*(w+10),lift)-13*bend+side*10*snap*(1-twist)+side*4*twist
   const wy=mix(356,y+86,lift)+side*6-10*bend
   d+=limb(shoulder,sy,elbow,ey,7,5)+limb(elbow,ey,wrist,wy,5,2.8)
   d+=`<g transform="translate(${wrist} ${wy}) rotate(${side*22-15*bend}) scale(${-side} 1)">${fingers}</g>`
  }
  d+=`<path d="M${x-w} ${y+4} Q${x-w-1} ${y-5} ${x-6} ${y-10} L${x-5} ${neck-9} h11 L${x+7} ${y-10} Q${x+w} ${y-5} ${x+w} ${y+4} C${x+w+3} ${y+26} ${hipX+13} ${hipY-27} ${hipX+19} ${hipY+7+tall*13} l-4 -4 -1 8 -4 -6 -3 11 -3 -8 -4 5 -1 -6 -4 10 -3 -6 -4 2 -2 -9 -5 4 Q${x-w-2} ${y+26} ${x-w} ${y+4}Z"/>
  <g class="skull"><g transform="translate(${x-2-7*bend} ${neck}) rotate(${-16-41*lean+50*snap+47*twist+tilt})">${scalp}<g transform="rotate(${10+40*lean-41*snap-47*twist} 0 -14)">${locks}</g></g></g>`
  return d
 }
 // 影05a：坐著的影子慢半拍，把手抬到耳邊
 const ear=()=>`<g>${limb(243,308,262,331,7,5)}<g class="fore">${limb(262,331,246,286,5,2.8)}<g transform="translate(246 286) rotate(196)">${fingers}</g></g></g>`
 const picture=(standing,tilt=0,mimic=0)=>`<svg ${svg} class="specter${standing?' upright':''}${mimic>1?' waking':''}" fill="#090609" color="#090609">${pose(standing?3000:0,tilt)}${mimic?ear():''}</svg>`
 // A separate foreshortened hand crosses the edge of the frame for one beat.
 const face='<img class="lunge" src="art/CG041.webp" alt="">' // 撲到鏡頭前的臉
 const reach=`<svg ${svg} class="reach" fill="#070507" color="#070507">
 <path d="M-80 704 Q42 443 102 416 Q127 392 159 392 L163 327 236 336 260 401 Q399 398 467 666 L480 780 H-80Z"/>
 <g transform="translate(194 354) rotate(37) scale(5.2)">${scalp}${locks}<g fill="#cfc6b0" stroke="none"><ellipse cx="-4.500" cy="-10" rx="1.5" ry=".8"/><ellipse cx="5" cy="-10" rx="1.5" ry=".8"/></g><g fill="#1b0908" stroke="none"><circle cx="-4.500" cy="-10" r=".45"/><circle cx="5" cy="-10" r=".45"/></g></g>
 <path d="M292 572 C262 456 251 397 235 375 L199 334 165 322 142 279 160 291 180 306 203 303
 Q200 270 188 222 L155 178 134 165 Q166 161 173 171 L206 208 Q223 250 233 271
 Q239 217 232 183 L211 123 182 103 Q215 105 221 112 L252 174 Q261 200 262 262
 Q278 197 280 182 L278 129 264 107 Q292 118 293 126 L302 180 Q292 248 289 278
 Q324 225 327 217 L337 180 327 160 Q350 169 350 177 L346 226 Q318 294 314 307
 Q325 347 308 394 L429 595Z" fill="#020203"/>
 </svg>`
 // 影05：先歪頭，再一節一節站起來；燈每暗一次就靠近一步，最後撲到鏡頭前
 const JOLT=[[1650,620],[2050,900],[2400,1330],[2800,1720],[3150,3000]] // [時間, 姿勢]
 const DARK=[[3900,4130,1.5],[4620,4850,2.3],[5340,6050,3.4]] // [暗下, 亮起, 之後的大小]；最後一次停得最久
 const RUSH=6050,LAST=7800
 const CUES=[[0,'heart'],[750,'crack'],[1000,'breath'],...JOLT.map(v=>[v[0],'crack']),[3350,'heart'],[3900,'drag'],[4620,'drag'],[5340,'whisper'],[RUSH,'scream'],[7000,'after']]
 function play(frame,cue){
  if(!frame||matchMedia('(prefers-reduced-motion: reduce)').matches){cue('rise');return}
  const actor=frame.querySelector('.specter')
  if(!actor)return
  const speech=frame.closest('.speech')
  speech.classList.add('shadow-playing')
  frame.insertAdjacentHTML('beforeend',face+reach)
  speech.insertAdjacentHTML('beforeend','<span class="line thought hush">（雨聲好像遠了。）</span>')
  const hush=speech.querySelector('.hush'),hand=frame.querySelector('.reach'),close=frame.querySelector(".lunge")
  let time=0,last=0,next=0
  function paint(t){
   let p=0;for(const [at,to] of JOLT)p=mix(p,to,ease(t,at,at+110))
   const tilt=44*ease(t,750,850)*(1-ease(t,2400,2510))
   let size=1,black=0
   for(const [on,off,z] of DARK){black=Math.max(black,ramp(t,on,on+50)*(1-ramp(t,off,off+60)));if(t>=on+50)size=z}
   const rush=ease(t,RUSH,RUSH+170),out=ramp(t,RUSH+780,RUSH+830),back=ramp(t,7250,7700)
   black=Math.max(black,out*(1-back))
   if(t>RUSH+830)size=1
   const shake=rush*(1-out),gloom=.8*ease(t,300,3200)*(1-back)
   hush.style.opacity=1-ease(t,900,1400)
   actor.innerHTML=pose(t>RUSH+830?3000:p,tilt)
   actor.style.opacity=.86+.12*ease(t,1500,3200)
   actor.style.transform='scale('+size+')'
   frame.style.setProperty('--gloom',gloom)
   frame.style.transform=`translateX(-50%) translate(${shake*9*Math.sin(t*.11)}px,${shake*7*Math.cos(t*.14)}px) scale(${1+.1*ease(t,400,3600)*(1-out)})`
   frame.style.filter='brightness('+(1-.25*gloom*(1-rush))*(1-black)+')'
   // 手先伸到，再讓開露出臉
   const near=ease(t,RUSH+130,RUSH+300)
   hand.style.opacity=shake*(1-near)
   hand.style.transform='scale('+(.25+1.05*rush)+')'
   close.style.opacity=(t>=RUSH+130?1:0)*(1-out)
   close.style.transform='scale('+(1+.2*near+.06*ramp(t,RUSH+300,RUSH+780))+')'
  }
  function tick(now){
   if(!frame.isConnected)return
   if(document.hidden){last=0;requestAnimationFrame(tick);return}
   time+=last?Math.min(80,now-last):0
   last=now
   while(next<CUES.length&&time>=CUES[next][0])cue(CUES[next++][1])
   if(time<LAST){paint(time);requestAnimationFrame(tick);return}
   actor.innerHTML=pose(3000)
   actor.removeAttribute('style')
   hand.remove()
   close.remove()
   hush.remove()
   frame.removeAttribute('style')
   speech.classList.remove('shadow-playing')
  }
  paint(0)
  requestAnimationFrame(tick)
 }
 return {picture,play}
})()
