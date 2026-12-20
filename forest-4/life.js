const buck=new Image()
const shadow=document.createElement('canvas')
buck.onload=()=>{
 shadow.width=buck.width;shadow.height=buck.height
 const q=shadow.getContext('2d')
 q.drawImage(buck,0,0);q.globalCompositeOperation='source-atop'
 q.fillStyle='#161c4555';q.fillRect(0,0,buck.width,buck.height)
}
buck.src='forest-4/buck.png'
const tau=Math.PI*2, sin=Math.sin,cos=Math.cos
function life(ctx,x,y,w,h,time,t){
 ctx.save()
 ctx.translate(x,y)
 ctx.scale(w/941,h/1671)
 for(const side of [0,1]){
  ctx.save()
  if(side){ctx.translate(941,0);ctx.scale(-1,1)}
  for(let i=0;i<9;i++){
   ctx.save()
   ctx.translate(-16,20+i*54)
   ctx.rotate(-.43+i*.044+.048*sin(1.6*t+i*.75+side)+.019*sin(3.2*t+i))
   let len=300-i*20+42*sin(i*23)
   ctx.lineWidth=3;ctx.strokeStyle='#120f20'
   ctx.beginPath();ctx.moveTo(0,0);ctx.quadraticCurveTo(len*.6,0,len,55);ctx.stroke()
   for(let j=0;j<26;j++){
    let u=j/26
    ctx.save();ctx.translate(u*len,55*u*u)
    ctx.rotate((j%2?1:-1)*(.85+.45*sin(i*38+j))+u*.38+.17*sin(t*2.5+j*.3+i))
    let l=29+15*sin(j*32+i)
    ctx.fillStyle=['#12152c','#192c37','#111727','#282046','#143039'][j%5]
    ctx.beginPath();ctx.moveTo(0,0);ctx.quadraticCurveTo(l*.6,-l*.5,l,1);ctx.quadraticCurveTo(l*.5,l*.41,0,0);ctx.fill()
    ctx.lineWidth=.85;ctx.strokeStyle=j%3?'#61779188':'#a184fc99';ctx.stroke()
    ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(l*.8,0);ctx.stroke()
    ctx.restore()
   }
   ctx.restore()
  }
  ctx.restore()
 }
 if(buck.naturalWidth){
 // Four beats per stride, with a listening pause on the trail.
 const smooth=a=>a*a*(3-2*a)
 const speed=smooth(Math.min(1,Math.max(0,time/.45))*Math.min(1,Math.max(0,(2.6-time)/.48,(time-3.85)/.48)))
 const p=Math.min(time,2.6)+Math.max(0,time-3.85)
 const cycle=p/1.3,phase=tau*cycle
 ctx.translate(833-180*p,1050+14*sin(p))
 ctx.scale(.263,.263)
 ctx.fillStyle='#140e20aa';ctx.beginPath();ctx.ellipse(0,-10,580,47,0,0,tau);ctx.fill()
 ctx.translate(-620,-1164)
 const bounce=9*speed*sin(phase*2)+3*sin(t*2)
 function leg(rear,far){
  let f=(cycle+(far?.5:0)+(rear?.2:0))%1
  let swing=Math.max(0,(f-.63)/.37)
  let lift=sin(Math.PI*swing)**2*speed
  let dx=890*(f-.315-swing*swing*(3-2*swing))
  dx=dx*speed+(1-speed)*(far?-60:62)
  let hip=rear?910:464,knee=rear?988:455
  let a=[hip+(far?-45:0),682+bounce],c=[(rear?980:450)+dx+(far?-45:0),1164-105*lift]
  let b=[knee+dx*.42+(rear?46:-90)*lift+(far?-45:0),890+bounce-26*lift+dx*(rear?-.12:0)]
  function bone(A,B,X,Y,U,V,left,width,top,bottom){
   ctx.save();ctx.translate(...A)
   ctx.rotate(Math.atan2(B[1]-A[1],B[0]-A[0])-Math.atan2(V-Y,U-X))
   let scale=Math.hypot(B[0]-A[0],B[1]-A[1])/Math.hypot(V-Y,U-X)
   ctx.scale(scale,scale)
   ctx.drawImage(far?shadow:buck,left,top,width,bottom-top,left-X,top-Y,width,bottom-top)
   ctx.restore()
  }
  ctx.save()

  bone(b,c,knee,890,rear?980:450,1164,rear?905:360,160,862,1198)
  bone(a,b,hip,682,knee,890,rear?820:375,rear?210:150,648,910)
  ctx.restore()
 }
 leg(true,true);leg(false,true)
 ctx.save();ctx.translate(0,bounce)
 ctx.drawImage(buck,360,400,800,350,360,400,800,350)
 ctx.save();ctx.translate(440,570);ctx.rotate(.044*sin(phase)+.025*sin(t*2)+.17*Math.exp(-((time-3.18)**2)/.14))
 ctx.drawImage(buck,0,0,680,450,-440,-570,680,450)
 ctx.drawImage(buck,0,450,455,260,-440,-120,455,260)
 ctx.restore();ctx.restore()
 leg(true,false);leg(false,false)
 }
 ctx.restore()
}
