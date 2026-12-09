/* Fénix de fuego: cruza la pantalla batiendo las alas cada cierto tiempo. */
(()=>{
if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
const c=document.createElement('canvas');c.className='fenixc';c.setAttribute('aria-hidden','true');document.body.appendChild(c);
const g=c.getContext('2d');let W=0,H=0,D=1;
function rs(){D=Math.min(devicePixelRatio||1,2);W=innerWidth;H=innerHeight;c.width=W*D;c.height=H*D}
rs();addEventListener('resize',rs);
const PERIOD=(window.FENIX_PERIOD||50)*1000,DUR=(window.FENIX_DUR||9)*1000,DELAY=window.FENIX_DELAY!=null?window.FENIX_DELAY:10000;
const T0=performance.now();let parts=[],last=0,running=false;
const R=Math.random,S=Math.sin,C=Math.cos,PI=Math.PI;
/* proyección 3D simple: x hacia adelante, y arriba, z hacia la cámara */
const KX=-0.18,KY=0.30;
const P=(x,y,z)=>[x+z*KX,-y+z*KY];
function feather(a,b,w,core,alpha){ /* pluma con forma de llama: base ancha, punta fina */
  const dx=b[0]-a[0],dy=b[1]-a[1],L=Math.hypot(dx,dy)||1,nx=-dy/L,ny=dx/L;
  const m=[a[0]+dx*.45+nx*w*.6,a[1]+dy*.45+ny*w*.6];
  g.beginPath();g.moveTo(a[0]+nx*w,a[1]+ny*w);
  g.quadraticCurveTo(m[0]+nx*w*.5,m[1]+ny*w*.5,b[0],b[1]);
  g.quadraticCurveTo(m[0]-nx*w*.9,m[1]-ny*w*.9,a[0]-nx*w,a[1]-ny*w);g.closePath();
  const gr=g.createLinearGradient(a[0],a[1],b[0],b[1]);
  gr.addColorStop(0,`rgba(255,${core},90,${alpha})`);gr.addColorStop(.45,`rgba(255,${core*.45|0},20,${alpha*.9})`);gr.addColorStop(1,'rgba(200,20,0,0)');
  g.fillStyle=gr;g.fill();
}
function wing(side,ph,t,amp,alpha,emit,ox,oy){
  /* cadena hombro-codo-muñeca con latigazo (cada tramo va retrasado) */
  const a1=.18+amp*.95*S(ph), a2=a1+.45*S(ph-.9)*amp-.08, a3=a2+.55*S(ph-1.7)*amp-.12;
  const fold=.5+.5*C(ph); /* en la subida pliega un poco hacia atrás */
  const pts=[[4,0,0]];
  const seg=(p,L,a,back)=>[p[0]-back,p[1]+L*S(a),p[2]+L*C(a)];
  const E=seg(pts[0],34,a1,4+fold*3),Wr=seg(E,32*(1-.12*fold),a2,5+fold*7);
  const Tp=seg(Wr,15,a3,5);
  const sz=side;const pr=q=>P(q[0],q[1]-2,q[2]*sz);
  /* secundarias: plumas a lo largo del brazo hacia atrás */
  for(let i=0;i<14;i++){
    const u=i/13;const base=u<.5?lerp3(pts[0],E,u*2):lerp3(E,Wr,(u-.5)*2);
    const len=(26+12*u)*(1+.07*S(t*18+i*1.7));
    const aa=(u<.5?a1:a2);
    const tip=[base[0]-len*.92,base[1]+len*.12*S(aa)-len*.28,base[2]+len*.08*C(aa)];
    feather(pr(base),pr(tip),4,190,alpha*.6);
    const cv=[base[0]-len*.45,base[1]-len*.12,base[2]+len*.04];feather(pr(base),pr(cv),3,235,alpha*.55); /* coberteras */
    if(emit&&R()<.07)spawn(pr(tip),ox,oy);
  }
  /* primarias: abanico en la mano */
  for(let i=0;i<9;i++){
    const u=i/8;const base=lerp3(Wr,Tp,u);
    const spread=(1-u)*1.15+.08;const len=(42+26*u)*(1+.06*S(t*21+i*2.3));
    const tip=[base[0]-len*S(spread)-6,base[1]+len*C(spread)*S(a3)-len*.1,base[2]+len*C(spread)*C(a3)];
    feather(pr(base),pr(tip),3.2+u*1.2,230,alpha);
    if(emit&&R()<.12)spawn(pr(tip),ox,oy);
  }
  /* borde de ataque brillante */
  g.beginPath();const q0=pr(pts[0]),q1=pr(E),q2=pr(Wr),q3=pr(Tp);
  g.moveTo(q0[0],q0[1]);g.quadraticCurveTo(q1[0],q1[1],q2[0],q2[1]);g.lineTo(q3[0],q3[1]);
  g.strokeStyle=`rgba(255,220,140,${alpha*.85})`;g.lineWidth=2.4;g.lineCap='round';g.stroke();
}
function lerp3(a,b,u){return[a[0]+(b[0]-a[0])*u,a[1]+(b[1]-a[1])*u,a[2]+(b[2]-a[2])*u]}
let M=[1,0,0,1,0,0];
function spawn(p,ox,oy){ /* chispa en coordenadas de pantalla */
  const [a,b,cc,d,e,f]=M;parts.push({x:a*p[0]+cc*p[1]+e,y:b*p[0]+d*p[1]+f,vx:-(30+R()*60),vy:-(10+R()*40),l:0,L:.5+R()*.8,s:.8+R()*2.2})
}
function tail(t,s){
  for(let k=0;k<5;k++){
    const off=(k-2)*.16,len=95+ (k%2?0:30)+(k===2?35:0);
    g.beginPath();const n=16;let px=-26,py=4;
    const P2=[];for(let i=0;i<=n;i++){const u=i/n;const x=-26-len*u,y=4+u*len*(.18+off)+S(t*5.5-u*4+k)*u*u*14;P2.push([x,y])}
    const L=[],Rr=[];for(let i=0;i<=n;i++){const a=P2[Math.max(0,i-1)],b=P2[Math.min(n,i+1)],dx=b[0]-a[0],dy=b[1]-a[1],h=Math.hypot(dx,dy)||1,w=(1-i/n)*3.2+.4+(i===n?0:S(i*1.3+t*9)*.4);
      L.push([P2[i][0]-dy/h*w,P2[i][1]+dx/h*w]);Rr.push([P2[i][0]+dy/h*w,P2[i][1]-dx/h*w])}
    g.beginPath();g.moveTo(L[0][0],L[0][1]);for(const q of L)g.lineTo(q[0],q[1]);for(const q of Rr.reverse())g.lineTo(q[0],q[1]);g.closePath();
    const tg=g.createLinearGradient(-26,4,P2[n][0],P2[n][1]);tg.addColorStop(0,'rgba(255,200,90,.95)');tg.addColorStop(.35,'rgba(255,110,25,.8)');tg.addColorStop(1,'rgba(190,20,0,0)');
    g.fillStyle=tg;g.fill();
    { const e2=P2[n],e1=P2[n-5];const dx=e2[0]-e1[0],dy=e2[1]-e1[1];feather([e1[0],e1[1]],[e2[0]+dx*.5,e2[1]+dy*.5],4.2,150,.45); }
    const e=P2[n];if(R()<.25)spawn([e[0],e[1]]);
  }
}
function body(t){
  g.beginPath();g.moveTo(-30,4);
  g.bezierCurveTo(-18,12,6,10,18,2);g.bezierCurveTo(26,-4,30,-12,36,-15);
  g.bezierCurveTo(42,-18,47,-16,51,-13); /* pico */
  g.lineTo(44,-10);g.bezierCurveTo(38,-6,30,-6,22,-6);
  g.bezierCurveTo(8,-9,-14,-6,-30,4);g.closePath();
  const gr=g.createLinearGradient(-30,0,50,-14);gr.addColorStop(0,'rgba(220,40,10,.65)');gr.addColorStop(.6,'rgba(255,140,40,.95)');gr.addColorStop(1,'rgba(255,235,170,1)');
  g.fillStyle=gr;g.fill();
  /* cresta de llamas */
  for(let i=0;i<4;i++){const f=S(t*14+i*2)*2.5;feather([36-i*3,-15+i],[24-i*7+f,-30+i*4+f],1.8,210,.9)}
  g.beginPath();g.arc(41,-14,1.6,0,7);g.fillStyle='#fff6d8';g.fill();
}
function frame(now){
  const el=now-T0-DELAY;
  if(el<0||document.hidden){running=false;return schedule()}
  const cyc=el%PERIOD;const dt=Math.min(.05,(now-last)/1000||.016);last=now;
  g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,c.width,c.height);
  const p=window.FENIX_P!=null?window.FENIX_P:cyc/DUR;const t=now/1000;
  if(p<=1){
    const sc=window.FENIX_SC||Math.max(.5,Math.min(.9,W/1400));
    const X=-0.12*W+p*1.26*W,Y=H*(.42-.26*p)+S(p*PI*2)*H*.03;
    const glide=.5+.5*S(p*PI*3.2);const amp=.55+.45*Math.min(1,glide*1.6); /* alterna aleteo fuerte y planeo */
    const ph=t*PI*2*1.45;const bob=-S(ph+.6)*4*amp;
    const ang=-.2+.06*S(ph-1);
    g.globalCompositeOperation='lighter';g.globalAlpha=Math.min(1,p*8,(1-p)*8);
    g.setTransform(D*sc*C(ang),D*sc*S(ang),-D*sc*S(ang),D*sc*C(ang),D*X,D*(Y+bob));
    M=[sc*C(ang),sc*S(ang),-sc*S(ang),sc*C(ang),X,Y+bob];
    g.shadowColor='rgba(255,70,10,.9)';g.shadowBlur=10*sc*D;
    wing(-1,ph,t,amp,.55,true);
    tail(t,sc);body(t);
    wing(1,ph,t,amp,.85,true);
    g.shadowBlur=0;g.globalAlpha=1;
  }
  /* chispas */
  g.setTransform(D,0,0,D,0,0);g.globalCompositeOperation='lighter';
  parts=parts.filter(q=>(q.l+=dt)<q.L);
  for(const q of parts){q.x+=q.vx*dt;q.y+=q.vy*dt;q.vy-=20*dt;const k=1-q.l/q.L;
    g.beginPath();g.arc(q.x,q.y,q.s*k+.3,0,7);g.fillStyle=`rgba(255,${(120+120*k)|0},${(40*k)|0},${k})`;g.fill()}
  if(p>1&&!parts.length){g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,c.width,c.height);running=false;return schedule()}
  requestAnimationFrame(frame);
}
function schedule(){
  const el=performance.now()-T0-DELAY;const wait=el<0?-el:(el%PERIOD<DUR?0:PERIOD-(el%PERIOD));
  setTimeout(()=>{if(!running){running=true;last=0;requestAnimationFrame(frame)}},Math.max(50,wait));
}
schedule();
})();
