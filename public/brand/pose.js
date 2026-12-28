// Handoff • one clock in seconds, one 100-unit master. All output is centred on 0,0.
// The mark below is the original outline from Crost-symbol-main.svg.
const outline = 'M50 1 C51.7 1 52.4 2.4 51.4 3.7 C38.5 16.1 32.7 27.6 32.7 39.5 C32.7 54.6 43.7 65.5 59.2 65.5 C72.6 65.5 85.1 59.2 96.7 48.8 C98 47.6 99.7 48.4 99.5 50.3 C97.6 77.9 75.7 99 48.8 99 C20.3 99 0.5 78.3 0.5 51.7 C0.5 24.5 21.8 2.7 50 1Z'
const durations = {idle:4.8, listening:3.2, thinking:3.2, working:4.8, writing:3.2, review:3.2, done:2.4}
const tau = 2*Math.PI, sin=Math.sin, cos=Math.cos
const clamp = x => Math.min(1,Math.max(x,0))
const mix = (a,b,t) => a*(1-t)+b*t
const smooth = x => (x=clamp(x), x*x*(3-2*x))
const s = (t,a,b) => smooth((t-a)/(b-a))
const pulse = (t,a,b,c) => s(t,a,b)*(1-s(t,b,c))
const windowed = (t,a,b,c,d) => s(t,a,b)*(1-s(t,c,d))
const n = x => Math.round(x*1000)/1000
const rot = (x,y,a) => [x*cos(a)-y*sin(a), x*sin(a)+y*cos(a)]
const master = (f,x=0,y=0,a=0,w=1,h=1) =>
  '<path fill="'+f+'" transform="translate('+n(x)+' '+n(y)+') scale('+n(w)+' '+n(h)+') rotate('+n(a)+') translate(-50 -50)" d="'+outline+'"/>'
const dot = (f,x,y,r,k=1) => '<ellipse fill="'+f+'" cx="'+n(x)+'" cy="'+n(y)+'" rx="'+n(r*k)+'" ry="'+n(r/k)+'"/>'
const stroke = (c,d,w=2.4,o=1) => '<path fill="none" stroke="'+c+'" stroke-width="'+n(w)+'" stroke-linecap="round" stroke-linejoin="round" opacity="'+n(o)+'" d="'+d+'"/>'
const line = (c,x,y,X,Y,w,o) => stroke(c,'M'+n(x)+' '+n(y)+'L'+n(X)+' '+n(Y),w,o)
const home = angle => rot(29.3,-28.5,angle*tau/360)
const star = (c,x,y,r) => '<path transform="translate('+n(x)+' '+n(y)+') scale('+n(r)+')" fill="'+c+'" d="M0 -1 Q.11 -.09 .85 0 Q.11 .09 0 1 Q-.11 .09 -.85 0 Q-.11 -.09 0 -1Z"/>'
const ripple = (c,x,y,r,t) => t>0 && t<1 ? '<circle fill="none" stroke="'+c+'" stroke-width="'+n(2.8-1.9*t)+'" opacity="'+n(.78*(1-t))+'" cx="'+n(x)+'" cy="'+n(y)+'" r="'+n(r+22*(1-(1-t)**2))+'"/>' : ''

// Lift, split into four, pass two waves down the line, recombine, catch.
function work(t,f,c,small){
  const up = windowed(t,.04,.54,4.06,4.66)
  const rise = windowed(t,.18,.80,3.78,4.42)
  const dip = pulse(t,.06,.48,.73)+pulse(t,3.80,4.02,4.40)
  const spring = pulse(t,.48,.68,1.07)+pulse(t,4.02,4.28,4.58)
  const four = windowed(t,.93,1.56,3.12,3.64)
  const wave = (t-1.65)*tau/1.24
  const nod = sin(wave-.3)*four
  const a = -45.78*up - 8*pulse(t,.20,.50,.85) + 6*pulse(t,3.68,4.08,4.34) + 5*pulse(t,4.39,4.62,4.8) - 9*nod
  const x = 3*nod
  const y = 20*rise+13*dip-8*spring + 2.7*cos(2*wave)*four
  const sx = 1-.055*rise+.11*dip-.035*spring
  const sy = 1-.119*rise-.145*dip+.060*spring
  let art = master(f,x,y,a,sx,sy)
  const [hx,hy]=home(a)
  const inHand = windowed(t,.12,.48,.48,.72)+windowed(t,3.80,4.02,4.02,4.39)
  const bx = x+hx*mix(1,.48,inHand)
  const by = y+hy*mix(1,.35,inHand)
  // Hand follows the ball for the first few frames, then lets gravity take over.
  const air = windowed(t,.49,.65,3.87,4.02)
  const flight = t<1.07 ? -55+60*((t-1.07)/.58)**2 : t>3.50 ? -55+66*((t-3.5)/.52)**2 : -55
  const cx = mix(bx,-3*cos((t-1.07)*Math.PI/2.43),air)
  const cy = mix(by,flight,air)
  const squash = 1+.14*dip-.11*pulse(t,.50,.65,.98)-.10*pulse(t,3.57,3.82,4.01)
  if(!four) return art+dot(c,cx,cy,18.15,squash)
  for(let i=0;i<4;i++){
    const column=i-1.5, angle=wave-1.29*column
    const lift=1-(.5-.5*cos(angle))**1.48
    const px=mix(cx,28.5*column+2.1*sin(angle),four)
    const py=mix(cy,-23-28*lift-1.34*Math.abs(column),four)
    const r=mix(18.15,(small?11.8:10.55)+.85*lift,Math.sqrt(four))
    if(!small){
      const flash=pulse(lift,.86,.99,1.18)*windowed(t,1.54,1.66,3.09,3.21)
      if(flash>.02) art+=line(c,px,py-r-5,px,py-r-5-flash*6,2.7,flash)
    }
    art+=dot(c,px,py,r,1+four*(.055*Math.cos(angle*2)-.016))
  }
  return art
}
function listen(t,f,c,small){
  const on=windowed(t,0,.52,2.65,3.19)
  const spread=windowed(t,.23,.68,2.48,2.96)
  const a=-21*on+3.6*sin(tau*t/1.6)*on
  const [x,y]=home(a)
  let art=master(f,-5*on,7*on,a,1-.06*on,1-.06*on)
  for(let i=-2;i<=2;i++){
    if(i && !spread)continue
    const z=t*2.15+i*.23, env=.65+.35*sin(tau*(t*.98+i*.14))
    const h=(1.7+(14-3.2*Math.abs(i))*env*(.56+.44*cos(tau*z)))*spread
    const w=mix(36.3,small?10:8.3,spread**.68)
    const px=mix(x,18+i*13.3,spread),py=mix(y+7*on,-32,spread)
    art+=h<.02?dot(c,px,py,w/2):line(c,px,py-h,px,py+h,w)
  }
  return art
}
function think(t,f,c,small){
  const on=windowed(t,.04,.57,2.67,3.18)
  const a=-45.78*on+5*on*sin((t-.42)*tau/1.20)
  const [x,y]=home(a)
  const k=windowed(t,.21,.63,2.58,3.02)
  const arc=u=>[mix(x,31*sin(u),k),mix(y+14*on,-42+14*sin(u*2),k)]
  const u=(t-.38)*tau/1.24
  let art=master(f,0,18*on,a,1-.06*on,1-.10*on)
  if(k && !small){
    for(let j=16;j>0;j--){
      const [ax,ay]=arc(u-j*.14), [dx,dy]=arc(u-(j-1)*.14)
      art+=line(c,ax,ay,dx,dy,(8.6-j*.425)*k,1)
    }
  }
  const [px,py]=arc(u)
  return art+dot(c,px,py,18.15-k*(small?4:6))
}
function write(t,f,c,small){
  const on=windowed(t,0,.52,2.68,3.2)
  const a=-12*on
  const [x,y]=home(a)
  let art=master(f,-8*on,9*on,a,1-.11*on,1-.11*on)
  let px=mix(x,3,on),py=mix(y,-47,on)
  const fade=1-s(t,2.33,2.72)
  for(let i=0;i<3;i++){
    const start=.50+i*.59, last=[52,58,39][i],y0=-47+i*17
    const u=s(t,start,start+.38)
    if(u>0 && fade>0)art+=line(c,mix(last,3,fade),y0,mix(3,last,u),y0,small?7:5.4,fade)
    if(t>=start && t<start+.59){
      const v=s(t,start+.38,start+.59)
      px=mix(mix(3,last,u),i===2?30:3,v)
      py=y0+(i===2?-12:17)*v-6*sin(v*Math.PI)
    }
  }
  if(t>=2.27){px=mix(30,x,on===1?0:1-on);py=mix(-25,y,1-on)}
  return art+dot(c,px,py,18.15-10.9*windowed(t,.09,.51,2.44,2.95))
}
function review(t,f,c,small){
  const beat=pulse(t,.02,.27,.61)+.48*pulse(t,.6,.81,1.20)
  const a=3.6*beat,[x,y]=home(a)
  let art=master(f,0,0,a)
  if(!small)art+=ripple(c,x,y,21,(t-.25)/1.13)+ripple(c,x,y,20,(t-.77)/1.08)
  return art+dot(c,x,y,18.15+beat*3.5)
}
function done(t,f,c,small,bg){
  const a=-12*pulse(t,0,.18,.61)+6*pulse(t,.27,.5,.86)
  const [x,y]=home(a), pop=windowed(t,.11,.47,1.56,2.13)
  const nod=pulse(t,0,.16,.4)-.60*pulse(t,.17,.36,.74)+.23*pulse(t,.40,.64,.89)
  const px=x+3*pop,py=y-3*pop+nod*6
  let art=master(f,0,6*nod,a,1+.04*nod,1-.12*nod)+dot(c,px,py,18.15+pop*5.5+2*pulse(t,.24,.4,.64))
  const check=windowed(t,.32,.65,1.53,1.9)
  if(check>0){
    const u=clamp(check*2.7),v=clamp((check-.37)/.63)
    art+=stroke(bg,'M'+n(px-10)+' '+n(py)+' l'+n(u*7)+' '+n(u*7)+' l'+n(v*14)+' '+n(-v*14),small?5.6:4.3,Math.min(1,check*3))
  }
  if(!small)for(const [X,Y,R,delay] of [[-9,-54,10,0],[57,4,7,.08],[60,-55,5,.18]]){
    const q=pulse(t,.28+delay,.54+delay,.94+delay)
    if(q>0)art+=star(c,X,Y-q*4,R*q)
  }
  return art
}
// Only the enumerated states / palettes are allowed. Never interpolate user input into SVG.
function handoffFrame(state='idle',seconds=0,{light=false,small=false,still=false}={}){
  const f=light?'#002F2A':'#D8FFE3',c=light?'#0D614D':'#D2FF32',ink=light?'#F6F6EC':'#002F2A'
  const t=still||!Number.isFinite(seconds)?0:Math.max(0,seconds)%(durations[state]||4.8)
  switch(state){
    case 'listening':return listen(t,f,c,small)
    case 'thinking':return think(t,f,c,small)
    case 'working':return work(t,f,c,small)
    case 'writing':return write(t,f,c,small)
    case 'review':return review(t,f,c,small)
    case 'done':return done(t,f,c,small,ink)
    default:{
      const k=(1-cos(t*tau/4.8))*.5
      const a=-3.4*k,[x,y]=home(a)
      return master(f,0,-1.4*k,a,1-.012*k,1+.022*k)+dot(c,x,y-4.4*k,18.15+.28*k)
    }
  }
}
