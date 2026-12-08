(function(){
'use strict';
const ls={get(k,d){try{const v=localStorage.getItem('demo_'+k);return v?JSON.parse(v):d}catch(e){return d}},set(k,v){try{localStorage.setItem('demo_'+k,JSON.stringify(v))}catch(e){}}};
const ROLE=ls.get('role',null)||'member',UID='me',now=Date.now(),day=864e5,iso=t=>new Date(t).toISOString();
const SEED=window.DEMO_SEED;
function nextSessions(){const out=[];let d=new Date();d.setUTCHours(1,0,0,0);for(let i=-1;out.length<4&&i<20;i++){const t=new Date(d.getTime()+i*day);const bog=new Date(t.getTime()-5*3600e3);const wd=bog.getUTCDay();if((wd===2||wd===4)&&t.getTime()>now-3*3600e3)out.push(t)}return out}
const names=['Laura Gómez','Andrés Pérez','Camila Ruiz','Juan Torres','Valentina Díaz','Mateo López','Sofía Herrera','Daniel Castro'];
const DB={
 profiles:[{id:UID,email:ls.get('email','tu.correo@ejemplo.com'),name:ls.get('name',null)||'',country:ls.get('country',null)||'Colombia',goal:ls.get('goal',null),onboarded:ls.get('onb',false),whatsapp:ls.get('wa',null),role:ROLE,welcome_video_seen:false,last_chest:null,revenue:12000,last_seen:iso(now)},...names.map((n,i)=>({id:'u'+i,email:'miembro'+i+'@ejemplo.com',name:n,country:['Colombia','México','Guatemala','Panamá'][i%4],role:'member',onboarded:true}))],
 settings:SEED.settings,countries:SEED.countries,social_networks:SEED.social_networks,tools:SEED.tools,recognition_tiers:SEED.recognition_tiers,route_modules:SEED.route_modules,route_steps:SEED.route_steps,calc_defaults:SEED.calc_defaults,challenges:SEED.challenges,
 classes:[
  ['Bienvenida: cómo usar la plataforma','Empieza aquí','12 min','Un recorrido por cada sección para que sepas dónde está todo.'],
  ['Cómo encontrar un producto ganador','Producto','38 min','Las 5 señales de un producto que se vende solo.'],
  ['Tu tienda Shopify en 1 hora','Tienda','55 min','Plantilla, textos y fotos que generan confianza.'],
  ['Meta Ads desde cero','Publicidad','47 min','Tu primera campaña paso a paso con poco presupuesto.'],
  ['Creativos que venden en TikTok','Publicidad','32 min','Ganchos, guiones y edición desde el celular.'],
  ['Confirmación y devoluciones','Logística','29 min','Cómo subir tu efectividad de entrega.']].map((c,i)=>({id:i+1,title:c[0],category:c[1],duration:c[2],description:c[3],video_url:null,cover_url:null,published:true,position:i,created_at:iso(now-(6-i)*3*day)})),
 live_sessions:nextSessions().map((t,i)=>({id:i+1,title:['Revisión de tiendas en vivo','Preguntas y respuestas: anuncios','Producto ganador de la semana','Escalar sin quemar dinero'][i],starts_at:iso(t),meet_url:'https://meet.google.com/',platform:'Google Meet',host:'Sergio y equipo'})),
 class_views:[],attendance:[],questions:[],route_progress:[],challenge_claims:[],manual_done:[],
 xp_ledger:[...names.map((n,i)=>({user_id:'u'+i,xp:900-i*95,reason:'demo',ref:'x',created_at:iso(now-day)}))],
 achievements:[{id:1,user_id:'u0',type:'Primera venta',body:'¡Hoy hice mi primera venta contra entrega en Medellín! 🔥',status:'approved',created_at:iso(now-day)},{id:2,user_id:'u2',type:'Récord del mes',body:'Llegué a 120 pedidos en noviembre con un solo producto.',status:'approved',created_at:iso(now-3*day)},{id:3,user_id:'u4',type:'Tienda publicada',body:'Ya está lista mi tienda, mañana lanzo anuncios.',status:'pending',created_at:iso(now-3600e3)}],
 achievement_fires:[{user_id:'u1',achievement_id:1},{user_id:'u3',achievement_id:1}],
 revenue_reports:[{id:1,user_id:'u2',amount:52000,proof_url:null,status:'pending',created_at:iso(now-2*day)}],
 warehouses:[{id:1,name:'Bodega Ejemplo Bogotá',country:'Colombia',city:'Bogotá',whatsapp:'+57 300 000 0000',email:'alianzas@ejemplo.com',benefits:['Primer mes de almacenamiento gratis','Despacho el mismo día si pides antes de las 2 p. m.','Tarifa especial de alistamiento'],how_to:null,logo_url:null,color:'#2f7bff'},{id:2,name:'Fulfillment Ejemplo Medellín',country:'Colombia',city:'Medellín',whatsapp:'+57 300 000 0001',email:null,benefits:['10% de descuento en fletes','Asesoría para tu primer despacho'],how_to:'Escríbeles por WhatsApp\nEnvía tu correo de Dropi\nTe activan la tarifa en 24 horas',logo_url:null,color:'#3DD68C'},{id:3,name:'Bodega Ejemplo CDMX',country:'México',city:'Ciudad de México',whatsapp:'+52 55 0000 0000',email:'hola@ejemplo.com',benefits:['Almacenamiento gratis 15 días','Etiquetado incluido'],how_to:null,logo_url:null,color:'#FF7A45'},{id:4,name:'Bodega Ejemplo Guatemala',country:'Guatemala',city:'Ciudad de Guatemala',whatsapp:'+502 0000 0000',email:null,benefits:['Primer despacho sin costo de alistamiento'],how_to:null,logo_url:null,color:'#8C7CFF'}],
 products:[{id:1,name:'Corrector de postura (ejemplo)',country:'Colombia',price:89900,cost:24000,category:'Salud',week_label:'Semana 49',why:'Se entiende en 3 segundos de video, tiene mucho contenido orgánico y margen alto.',dropi_url:null,creatives_url:null,image_url:null,published_at:iso(now-day)},{id:2,name:'Organizador de cocina (ejemplo)',country:'México',price:549,cost:140,category:'Hogar',week_label:'Semana 49',why:'Resuelve un problema diario y funciona muy bien en TikTok.',dropi_url:null,creatives_url:null,image_url:null,published_at:iso(now-2*day)},{id:3,name:'Lámpara LED recargable (ejemplo)',country:'Guatemala',price:279,cost:65,category:'Hogar',week_label:'Semana 48',why:'Precio impulsivo y pocas devoluciones.',dropi_url:null,creatives_url:null,image_url:null,published_at:iso(now-8*day)}],
 events:[{id:1,title:'Encuentro presencial Leyendas en Bogotá',kind:'Presencial',place:'Bogotá, Colombia',description:'Charlas, networking y premiación de los mejores del mes.',starts_at:iso(now+12*day)}],
 event_seen:[],social_follows:[],allowed_emails:[],
 messages:[{id:1,member_id:UID,sender_id:'admin1',body:'¡Bienvenido a Leyendas Ecom! Cuéntanos cuál es tu meta de este mes y te ayudamos.',read_by_member:false,created_at:iso(now-5*3600e3)},{id:2,member_id:'u1',sender_id:'u1',body:'Hola equipo, ¿me revisan mi tienda?',read_by_member:true,created_at:iso(now-2*3600e3)}]};
let seq=1000;
const cmp=(a,b)=>a==null?(b==null?0:1):b==null?-1:(a<b?-1:a>b?1:0);
function Q(t){this.t=t;this.f=[];this.o=[];this.mode='select'}
Q.prototype={select(c,o){if(this.mode==='select'){this.head=o&&o.head;this.count=o&&o.count}return this},
 eq(k,v){this.f.push(r=>String(r[k])===String(v));return this},neq(k,v){this.f.push(r=>String(r[k])!==String(v));return this},
 gte(k,v){this.f.push(r=>r[k]>=v);return this},lte(k,v){this.f.push(r=>r[k]<=v);return this},
 order(k,o){this.o.push([k,!o||o.ascending!==false]);return this},limit(n){this.n=n;return this},single(){this.one=true;return this},
 insert(rows){this.mode='insert';this.rows=[].concat(rows);return this},update(p){this.mode='update';this.patch=p;return this},upsert(rows){this.mode='upsert';this.rows=[].concat(rows);return this},delete(){this.mode='delete';return this},
 run(){const T=DB[this.t]||(DB[this.t]=[]);const m=r=>this.f.every(f=>f(r));
  if(this.mode==='insert'){const out=this.rows.map(r=>{const x={id:++seq,created_at:iso(Date.now()),status:'pending',...r};if(this.t==='products')x.published_at=x.created_at;if(this.t==='classes')x.published=true;T.push(x);return x});return{data:out,error:null}}
  if(this.mode==='upsert'){this.rows.forEach(r=>{const k=r.key!=null?'key':'id';const e=T.find(x=>x[k]===r[k]);e?Object.assign(e,r):T.push(r)});return{data:null,error:null}}
  if(this.mode==='update'){T.filter(m).forEach(r=>{Object.assign(r,this.patch);if(this.t==='profiles'&&r.id===UID)['name','country','goal'].forEach(k=>k in this.patch&&ls.set(k,this.patch[k]));if(this.t==='profiles'&&this.patch.onboarded)ls.set('onb',true)});return{data:null,error:null}}
  if(this.mode==='delete'){DB[this.t]=T.filter(r=>!m(r));return{data:null,error:null}}
  let r=T.filter(m);this.o.slice().reverse().forEach(([k,a])=>{r=r.slice().sort((x,y)=>a?cmp(x[k],y[k]):cmp(y[k],x[k]))});if(this.n)r=r.slice(0,this.n);
  if(this.head)return{data:null,count:r.length,error:null};if(this.one)return r[0]?{data:JSON.parse(JSON.stringify(r[0])),error:null}:{data:null,error:{message:'No encontrado'}};
  return{data:JSON.parse(JSON.stringify(r)),count:r.length,error:null}},
 then(res,rej){return new Promise(ok=>setTimeout(()=>ok(this.run()),40)).then(res,rej)}};
const today=()=>new Date().toLocaleDateString('en-CA',{timeZone:'America/Bogota'});
function award(u,reason,ref,xp){if(DB.xp_ledger.some(x=>x.user_id===u&&x.reason===reason&&x.ref===String(ref)))return 0;DB.xp_ledger.push({user_id:u,reason,ref:String(ref),xp,created_at:iso(Date.now())});return xp}
const pts=u=>DB.xp_ledger.filter(x=>x.user_id===u).reduce((a,x)=>a+x.xp,0);
const pname=u=>{const p=DB.profiles.find(x=>x.id===u);return p?(p.name||p.email.split('@')[0]):'Equipo'};
function board(){return DB.profiles.filter(p=>p.role!=='admin'||p.id===UID).map(p=>({user_id:p.id,name:p.name||p.email.split('@')[0],points:pts(p.id),avatar_url:p.avatar_url})).filter(r=>r.points>0).sort((a,b)=>b.points-a.points).map((r,i)=>({...r,rank:i+1}))}
const cnt=(t,u)=>DB[t].filter(x=>x.user_id===u).length;
const RPC={
 my_stats:()=>{const t=pts(UID),b=board(),me=b.find(r=>r.user_id===UID);return{total:t,week:t,month:t,week_rank:me?me.rank:null,streak:3,racha:(DB.racha||[]).length,racha_days:(DB.racha||[]).slice()}},
 checkin:()=>{DB.racha=DB.racha||(()=>{const o=[];for(let i=3;i>=1;i--)o.push(new Intl.DateTimeFormat('en-CA',{timeZone:'America/Bogota'}).format(new Date(Date.now()-i*864e5)));return o})();const d=new Intl.DateTimeFormat('en-CA',{timeZone:'America/Bogota'}).format(new Date());if(DB.racha.includes(d))return{racha:DB.racha.length,pts:0};DB.racha.push(d);const n=award(UID,'racha',d,10);return{racha:DB.racha.length,pts:n}},
 open_chest:()=>{const n=award(UID,'chest',today(),25);DB.profiles[0].last_chest=today();return n},
 mark_class_viewed:a=>{if(!DB.class_views.some(x=>x.class_id===a.p_class))DB.class_views.push({user_id:UID,class_id:a.p_class});return award(UID,'class',a.p_class,50)>0},
 mark_attendance:a=>{if(!DB.attendance.some(x=>x.session_id===a.p_session))DB.attendance.push({user_id:UID,session_id:a.p_session});return award(UID,'live',a.p_session,100)},
 ask_question:a=>{const id=++seq;DB.questions.push({id,user_id:UID,class_id:a.p_class,body:a.p_body});return award(UID,'question',id,20)>0},
 complete_route_step:a=>{const st=(DB.route_steps||[]).find(x=>x.id===a.p_step);if(st&&(st.auto||st.class_id))throw new Error('Este paso se marca solo cuando lo completes');if(DB.route_progress.some(x=>x.step_id===a.p_step))return false;DB.route_progress.push({user_id:UID,step_id:a.p_step});return award(UID,'route',a.p_step,30)>0},
 sync_route:()=>{const pr=DB.profiles[0];let n=0;(DB.route_steps||[]).filter(s=>s.auto||s.class_id).forEach(s=>{const ok=s.auto==='video'?pr.welcome_video_seen:s.auto==='tutorial'?pr.tutorial_video_seen:s.auto==='avatar'?!!pr.avatar_url:s.auto==='class'?DB.class_views.some(v=>v.user_id===UID):s.auto==='question'?DB.messages.some(m=>m.sender_id===UID)||DB.questions.some(q=>q.user_id===UID):s.class_id?DB.class_views.some(v=>v.user_id===UID&&v.class_id===s.class_id):false;if(ok&&!DB.route_progress.some(x=>x.step_id===s.id)){DB.route_progress.push({user_id:UID,step_id:s.id});if(award(UID,'route',s.id,30)>0)n+=30}});return n},
 report_dropi:a=>{DB.dropi_signups=DB.dropi_signups||[];DB.dropi_signups=DB.dropi_signups.filter(x=>x.country!==a.p_country);DB.dropi_signups.push({id:Date.now(),user_id:UID,country:a.p_country,email:a.p_email,status:'pending'});return null},
 admin_pending_dropi:()=>(DB.dropi_signups||[]).filter(x=>x.status==='pending').map(x=>({...x,name:DB.profiles[0].name,member_email:DB.profiles[0].email})),
 admin_review_dropi:a=>{const x=(DB.dropi_signups||[]).find(y=>y.id===a.p_id);if(x){x.status=a.p_ok?'approved':'rejected';if(a.p_ok)award(x.user_id,'dropi',x.country,20)}return null},
 admin_set_revenue:a=>{let n=0;const miss=[];(a.p_rows||[]).forEach(r=>{const pr=DB.profiles.find(x=>(x.email||'').toLowerCase()===r.email);if(pr){pr.revenue=r.amount;n++}else miss.push(r.email)});return{updated:n,missing:miss}},
 admin_remove_members:a=>{let n=0;const miss=[],skip=[];(a.p_emails||[]).forEach(e=>{const i=DB.profiles.findIndex(x=>(x.email||'').toLowerCase()===e);if(i<0){miss.push(e);return}if(DB.profiles[i].role!=='member'||i===0){skip.push(e);return}DB.profiles.splice(i,1);n++});return{removed:n,missing:miss,skipped:skip}},
 mark_welcome_video:()=>{DB.profiles[0].welcome_video_seen=true;return award(UID,'welcome','1',50)},
 mark_tutorial_video:()=>{DB.profiles[0].tutorial_video_seen=true;return award(UID,'tutorial','1',30)},
 my_challenges:()=>DB.challenges.filter(c=>c.active!==false).map(c=>{const p={watched:cnt('class_views',UID),attend:cnt('attendance',UID),questions:cnt('questions',UID),route:cnt('route_progress',UID),follows:DB.social_follows.filter(x=>x.user_id===UID&&x.status==='approved').length,messages:DB.messages.filter(m=>m.sender_id===UID).length,manual:DB.manual_done.includes(c.id)?1:0}[c.kind]||0;return{...c,progress:Math.min(p,c.goal),claimed:DB.challenge_claims.includes(c.id)}}),
 mark_challenge_done:a=>{DB.manual_done.push(a.p_id);return true},
 claim_challenge:a=>{const c=DB.challenges.find(x=>x.id===a.p_id);DB.challenge_claims.push(a.p_id);return award(UID,'challenge',a.p_id,c.xp)},
 leaderboard:()=>board(),
 approved_achievements:()=>DB.achievements.filter(a=>a.status==='approved'||a.user_id===UID).sort((a,b)=>b.created_at.localeCompare(a.created_at)).map(a=>{const p=DB.profiles.find(x=>x.id===a.user_id);return{...a,avatar_url:p&&p.avatar_url,author:pname(a.user_id),country:p&&p.country,mine:a.user_id===UID,fires:DB.achievement_fires.filter(f=>f.achievement_id===a.id).length,fired:DB.achievement_fires.some(f=>f.achievement_id===a.id&&f.user_id===UID)}}),
 message_authors:a=>DB.messages.filter(m=>m.member_id===a.p_member).sort((x,y)=>x.created_at.localeCompare(y.created_at)).map(m=>({...m,avatar_url:(DB.profiles.find(x=>x.id===m.sender_id)||{}).avatar_url,mine:m.sender_id===UID,author:m.sender_id===m.member_id?pname(m.sender_id):'Equipo Leyendas'})),
 admin_dashboard:()=>({allowed:512,members:347,active7:214,inactive14:41,sessions:[38,52,47,61,55,70].map((n,i)=>({starts_at:iso(now-(6-i)*3.5*day),attendees:n})),inactive:[{name:'Pedro Ramírez',email:'pedro@ejemplo.com',country:'Perú',last_seen:iso(now-20*day)},{name:'Ana Morales',email:'ana@ejemplo.com',country:'Chile',last_seen:iso(now-17*day)}]}),
 admin_pending:()=>({achievements:DB.achievements.filter(a=>a.status==='pending').map(a=>({...a,name:pname(a.user_id)})),follows:DB.social_follows.filter(f=>f.status==='pending').map(f=>({...f,name:pname(f.user_id)})),revenue:DB.revenue_reports.filter(r=>r.status==='pending').map(r=>({...r,name:pname(r.user_id)}))}),
 admin_inbox:()=>{const by={};DB.messages.forEach(m=>{const c=by[m.member_id];if(!c||c.created_at<m.created_at)by[m.member_id]=m});return Object.values(by).map(m=>{const p=DB.profiles.find(x=>x.id===m.member_id);return{member_id:m.member_id,name:p&&p.name,email:p&&p.email,last_body:m.body,last_at:m.created_at,last_from_member:m.sender_id===m.member_id}})},
 admin_review_achievement:a=>{const x=DB.achievements.find(r=>r.id===a.p_id);x.status=a.p_ok?'approved':'rejected';return true},
 admin_review_follow:a=>{const x=DB.social_follows.find(r=>r.id===a.p_id);x.status=a.p_ok?'approved':'rejected';return true},
 admin_review_revenue:a=>{const x=DB.revenue_reports.find(r=>r.id===a.p_id);x.status=a.p_ok?'approved':'rejected';return true},
 admin_add_emails:a=>a.p_emails.length};
const FILES={};
window.DEMO_SB={
 from:t=>new Q(t),
 rpc:(fn,a)=>({then(res,rej){return new Promise(ok=>setTimeout(()=>{try{ok({data:RPC[fn]?RPC[fn](a||{}):null,error:RPC[fn]?null:{message:'No disponible en la muestra'}})}catch(e){ok({data:null,error:{message:String(e.message||e)}})}},60)).then(res,rej)}}),
 auth:{getSession:async()=>({data:{session:ls.get('session',null)?{user:{id:UID}}:null}}),onAuthStateChange:()=>({data:{subscription:{unsubscribe(){}}}}),signInWithPassword:async({email})=>{ls.set('session',true);ls.set('email',email);setTimeout(()=>location.reload(),300);return{data:{session:true},error:null}},signUp:async({email})=>{ls.set('session',true);ls.set('email',email);setTimeout(()=>location.reload(),300);return{data:{session:true,user:{identities:[1]}},error:null}},resetPasswordForEmail:async()=>({error:null}),updateUser:async()=>({error:null}),signOut:async()=>{['session','onb','name','goal','role'].forEach(k=>ls.set(k,null));return{error:null}}},
 storage:{from:()=>({upload:async(p,f)=>{FILES[p]=URL.createObjectURL(f);return{error:null}},getPublicUrl:p=>({data:{publicUrl:FILES[p]}})})},
 channel:()=>{const c={on(){return c},subscribe(){return c}};return c},removeChannel(){}};
document.addEventListener('DOMContentLoaded',()=>{const n=document.querySelector('#login .demo-note');if(n)n.innerHTML='<b>Versión de muestra:</b> escribe cualquier correo y entras en 2 segundos. En la app real te llega un enlace a tu correo para entrar, sin contraseña.';if(!ls.get('session',null))return;const b=document.createElement('div');b.className='demo-bar';b.innerHTML=`<span>Muestra · ver como</span><button data-r="member" class="${ROLE==='member'?'on':''}">Miembro</button><button data-r="admin" class="${ROLE==='admin'?'on':''}">Admin</button>`;document.body.appendChild(b);b.onclick=e=>{const r=e.target.dataset&&e.target.dataset.r;if(r&&r!==ROLE){ls.set('role',r);ls.set('onb',true);location.hash='';location.reload()}}});
})();
