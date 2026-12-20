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
 // Integrate two walks with eased starts and stops. Each hoof has a
 // fixed terrain coordinate between its own landing and toe-off.
 const clock=time<2.7?time/1.25:2.16+Math.max(0,time-3.75)/1.10
 const q=Math.min(2.16,clock<2.16?clock:clock-2.16), second=clock>=2.16
 const ramp=.43
 function travel(z){
  z=Math.max(0,Math.min(2.16,z))
  if(z<ramp)return z*z/(2*ramp)
  if(z>2.16-ramp)return 2.16-ramp-(2.16-z)**2/(2*ramp)
  return z-ramp/2
 }
 const length=second?880:816
 const dist=travel(q)*length
 const speed=Math.min(1,q/ramp,(2.16-q)/ramp)
 const phase=tau*q
 ctx.translate(833-.263*(dist+(second?816*1.73:0)),1050)
 ctx.scale(.263,.263)
 ctx.fillStyle='#140e20aa';ctx.beginPath();ctx.ellipse(0,-10,570,41,0,0,tau);ctx.fill()
 ctx.translate(-620,-1164)
 const bounce=10*speed*sin(phase*2-.6)+3*sin(t*2)
 function leg(rear,far){
  const delay=(far?0:.5)+(rear?0:.235)
  const rest=far?-52:52
  let plant=rest,lift=0
  for(let n=0;n<2;n++){
   const from=n+delay,duration=rear?.39:.365
   const v=clamp((q-from)/duration)
   const next=from+1>=2.16?1.73*length+rest:travel(from+(1+duration)/2)*length
   plant+=(next-plant)*ease(v)
   lift+=sin(Math.PI*v)**2
  }
  // Short settling steps for limbs whose next stride crosses the pause.
  if(delay<.16)plant+=(length*1.73+rest-plant)*ease((q-1.77)/.39)
  let dx=dist-plant
  let hip=rear?910:464,knee=rear?988:455
  let a=[hip+(far?-45:0),682+bounce],c=[(rear?980:450)+dx+(far?-45:0),1164-105*lift]
  let b=[knee+dx*.42+(rear?46:-90)*lift+(far?-45:0),890+bounce-26*lift+dx*(rear?-.12:0)]
  function bone(A,B,X,Y,U,V,left,width,top,bottom){
   ctx.save();ctx.translate(...A)
   ctx.rotate(Math.atan2(B[1]-A[1],B[0]-A[0])-Math.atan2(V-Y,U-X))
   let scale=Math.hypot(B[0]-A[0],B[1]-A[1])/Math.hypot(V-Y,U-X)
   ctx.scale(1,scale)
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
 ctx.save();ctx.translate(440,570);ctx.rotate(.055*speed*sin(phase*2-1.1)+.018*sin(t*2)+.14*Math.exp(-((time-3.18)**2)/.14))
 ctx.drawImage(buck,0,0,680,450,-440,-570,680,450)
 ctx.drawImage(buck,0,450,455,260,-440,-120,455,260)
 ctx.restore();ctx.restore()
 leg(true,false);leg(false,false)
 }
 ctx.restore()
}
const boot=new Image()
boot.src='forest-4/boot.png'
function clamp(v){return Math.min(1,Math.max(0,v))}
function ease(v){v=clamp(v);return v*v*(3-2*v)}
function stepPhase(t){return tau*(t*.86+.018*sin(4*t))}
function trailView(W,H,time,down=false){
 const look=down?1:ease((time-4.05)/1.15)*(1-ease((time-6.12)/1.15))
 const u=clamp(time/8),d=ease(u),stride=sin(Math.PI*u)
 const s=Math.max(W/im.width,H/im.height)*1.025*(1+.19*look)/(1-.59*d*d*d)
 const w=im.width*s,h=im.height*s
 const x=W/2-w*.505+stride*W*.009*sin(stepPhase(time))
 const y=H*(.47-.255*look)-h*.46+stride*H*.006*sin(2*stepPhase(time))
 return {x,y,w,h,d,u,look}
}
// Invert the same trail projection used by the renderer at foot contact.
function footprint(W,H,side,beat){
 let time=beat/.86
 for(let i=0;i<5;i++)time=(beat-.018*sin(4*time))/.86
 const v=trailView(W,H,time,true)
 const depth=(H*.799-v.y)/v.h-.605
 const a=2*depth/(1+Math.sqrt(1+4*v.d*depth))
 const k=v.w*(1+.7*a*v.d)
 return {a,b:(W*(.5+side*.126)-v.x-v.w/2)/k,size:W*.623/k}
}
function journey(ctx,w,h,time,look,t,ringX,ringY,view){
 ctx.save()
 if(look && boot.naturalWidth){
  const beat=stepPhase(time)/tau
  for(const side of [-1,1]){
   const offset=side===1?.25:.75
   const land=Math.floor(beat-offset)+offset
   const swing=clamp((beat-land-.61)/.39)
   const from=footprint(w,h,side,land),to=footprint(w,h,side,land+1)
   const mix=key=>from[key]+(to[key]-from[key])*ease(swing)
   const a=mix('a'),k=view.w*(1+.7*a*view.d)
   const X=view.x+view.w/2+k*mix('b'),Y=view.y+view.h*(.605+a*(1+view.d*a))
   const size=k*mix('size')
   if(Y>h+size*.15)continue
   ctx.save()
   ctx.translate(X,Y)
   ctx.rotate(side*.033)
   drawStep(ctx,size,side,beat-land,swing)
   ctx.restore()
  }
 }
 const end=ease((time-6.1)/1.85)
 const px=(1-end)*w*(.5+.135*sin(time*1.39)+.02*sin(t*2))+end*ringX
 const py=(1-end)*h*(.709-.28*ease(time/3)+.035*sin(time*2.45)+.09*look)+end*ringY
 const r=w*(.073+.008*sin(t*3))
 const halo=ctx.createRadialGradient(px,py,0,px,py,r)
 halo.addColorStop(0,'#fff');halo.addColorStop(.112,'#fffce1');halo.addColorStop(.17,'#ffe889ef');halo.addColorStop(.41,'#ffb62466');halo.addColorStop(1,'#ff9c1100')
 ctx.fillStyle=halo;ctx.fillRect(px-r,py-r,r*2,r*2)
 ctx.restore()
}
// Distances in units of boot length. Pitch rotates about the heel at
// contact and the ball at push-off. During stance both stay on the trail.
function drawStep(ctx,size,side,phase,swing){
 const strike=.245*(1-ease(phase/.105))
 const push=.38*ease((phase-.414)/.196)
 const transfer=ease((swing-.12)/.73)
 const pitch=strike-push+.625*transfer
 const lift=.245*sin(Math.PI*swing)**2
 const toe=Math.max(0,sin(pitch))+lift
 const heel=Math.max(0,-sin(pitch))+lift
 const reach=cos(pitch)
 const length=size*.81
 ctx.save()
 ctx.scale(side*length,length)
 ctx.translate(.029*sin(Math.PI*swing),0)
 // The rear foot rolls over the ball. The heel leads on landing.
 const front=pitch>0?1-reach:0
 function project(z,height){
  const depth=front+z*reach
  const rise=toe+z*(heel-toe)+height
  const scale=1/(1+.25*(.5-depth)-.12*rise)
  return {y:depth*.57-rise*.69,scale}
 }
 for(let j=0;j<=8;j++){
  const z=j/8,up=toe+(heel-toe)*z
  ctx.save()
  ctx.translate(.014+up*.12,(front+z*reach)*.57+.022)
  ctx.scale(.25+up*.17,.132+up*.12)
  const contact=ctx.createRadialGradient(0,0,0,0,0,1)
  contact.addColorStop(0,'rgba(12,5,1,.86)');contact.addColorStop(1,'rgba(12,5,1,0)')
  ctx.globalAlpha=.95*Math.exp(-5*up)
  ctx.fillStyle=contact;ctx.fillRect(-1,-1,2,2);ctx.restore()
 }
 // Project the curved upper from toe to ankle, then continue the shin
 // toward the knee independently of heel rotation.
 function upper(z){
  const h=.065+.045*ease(z/.18)+.115*ease((z-.32)/.62)
  const p=project(z,h)
  p.scale*=1.21
  return p
 }
 const ankle=upper(1)
 const cuff=688
 function vertex(row){
  if(row<=cuff)return upper(row/cuff)
  const r=(row-cuff)/848
  return {y:ankle.y+r*1.1,scale:ankle.scale+.22*r}
 }
 // Back-to-front order hides the instep behind the shin at toe-off.
 for(let row=0;row<1536;row+=16){
  const a=vertex(row),b=vertex(row+16)
  if(b.y<=a.y)continue
  const width=(a.scale+b.scale)/2
  ctx.drawImage(boot,0,row,1024,16,-width/2,a.y,width,b.y-a.y+.006)
 }
 ctx.restore()
}
