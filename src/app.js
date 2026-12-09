(function(){
'use strict';
const SB_URL='https://wpuwvjjvbmuqeoqntwdl.supabase.co';
const SB_KEY='sb_publishable_KqNlLym55EFuIzb0-Xf5ng_ide_wLwU';
const DEMO=!!window.DEMO_SB;
const sb=DEMO?window.DEMO_SB:window.supabase.createClient(SB_URL,SB_KEY,{auth:{persistSession:true,detectSessionInUrl:true,flowType:'pkce'}});
const LOGO=document.querySelector('#logoSrc').getAttribute('src');
const $=s=>document.querySelector(s);
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const safeUrl=u=>{u=String(u||'').trim();return /^https?:\/\//i.test(u)?u:''};
const local={get(k,d){try{const v=localStorage.getItem('le_'+k);return v?JSON.parse(v):d}catch(e){return d}},set(k,v){try{localStorage.setItem('le_'+k,JSON.stringify(v))}catch(e){}}};
const TZ='America/Bogota';
const todayKey=()=>new Date().toLocaleDateString('en-CA',{timeZone:TZ});

const STAFF=()=>ME&&(ME.role==='admin'||ME.role==='support'),OWNER=()=>ME&&ME.role==='admin';
const ICO={compass:'<circle cx="12" cy="12" r="10"/><path d="M16.2 7.8l-2.1 6.3-6.3 2.1 2.1-6.3z"/>',book:'<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20V3H6.5A2.5 2.5 0 0 0 4 5.5z"/><path d="M4 19.5A2.5 2.5 0 0 0 6.5 22H20v-5"/>',
briefcase:'<rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2"/>',trophy:'<path d="M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0zM17 5h3v2a3 3 0 0 1-3 3M7 5H4v2a3 3 0 0 0 3 3"/>',
users:'<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8"/>',shield:'<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>',
lock:'<rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',camera:'<path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/>',
flame:'<path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.4-.5-2-1-3-1.1-2.1-.2-4 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.2.4-2.3 1-3a2.5 2.5 0 0 0 2.5 2.5z"/>',
video:'<rect x="2" y="5" width="15" height="14" rx="2"/><path d="M17 10l5-3v10l-5-3z"/>',calendar:'<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>',
help:'<circle cx="12" cy="12" r="10"/><path d="M9.1 9a3 3 0 0 1 5.8 1c0 2-3 3-3 3M12 17h.01"/>',phone:'<rect x="5" y="2" width="14" height="20" rx="2"/><path d="M12 18h.01"/>',
dollar:'<path d="M12 1v22M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/>',pkg:'<path d="M21 16V8a2 2 0 0 0-1-1.7l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.7l7 4a2 2 0 0 0 2 0l7-4a2 2 0 0 0 1-1.7z"/><path d="M3.3 7L12 12l8.7-5M12 22V12"/>',
star:'<path d="M12 2l3.1 6.3 6.9 1-5 4.8 1.2 6.9L12 17.8 5.8 21 7 14.1 2 9.3l6.9-1z"/>',gift:'<rect x="3" y="8" width="18" height="4" rx="1"/><path d="M12 8v13M19 12v9H5v-9M7.5 8a2.5 2.5 0 0 1 0-5C11 3 12 8 12 8s1-5 4.5-5a2.5 2.5 0 0 1 0 5"/>',
folder:'<path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"/>',msg:'<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>',
mail:'<rect x="2" y="4" width="20" height="16" rx="2"/><path d="M22 6l-10 7L2 6"/>',chart:'<path d="M3 3v18h18M8 17V9M13 17V5M18 17v-6"/>',ok:'<circle cx="12" cy="12" r="10"/><path d="M8 12l3 3 5-6"/>',
plus:'<path d="M12 5v14M5 12h14"/>',gear:'<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M2 12h3M19 12h3M4.9 19.1L7 17M17 7l2.1-2.1"/>',
image:'<rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><path d="M21 15l-5-5L5 21"/>',bell:'<path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9M13.7 21a2 2 0 0 1-3.4 0"/>',
building:'<rect x="4" y="2" width="16" height="20" rx="2"/><path d="M9 22v-4h6v4M8 6h.01M12 6h.01M16 6h.01M8 10h.01M12 10h.01M16 10h.01M8 14h.01M12 14h.01M16 14h.01"/>',
download:'<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3"/>',megaphone:'<path d="M3 11l18-5v12L3 14v-3zM11.6 16.8a3 3 0 1 1-5.8-1.6"/>',pin:'<path d="M12 17v5M9 3h6l-1 7 3 4H7l3-4z"/>',
alert:'<path d="M10.3 3.9L1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0zM12 9v4M12 17h.01"/>',no:'<circle cx="12" cy="12" r="10"/><path d="M15 9l-6 6M9 9l6 6"/>',
shirt:'<path d="M20.4 3.5L16 2a4 4 0 0 1-8 0L3.6 3.5a2 2 0 0 0-1.3 2.2l.6 3.5a1 1 0 0 0 1 .8H6v10a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2V10h2.1a1 1 0 0 0 1-.8l.6-3.5a2 2 0 0 0-1.3-2.2z"/>',
cup:'<path d="M17 8h1a4 4 0 0 1 0 8h-1M3 8h14v9a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4zM6 2v2M10 2v2M14 2v2"/>',cap:'<path d="M3 15a9 9 0 0 1 18 0zM12 6V4M2 15h20"/>'};
const icon=(k,sz)=>`<svg class="ei" width="${sz||18}" height="${sz||18}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICO[k]||ICO.star}</svg>`;
const EMO={'🧭':'compass','📚':'book','🧰':'briefcase','🏆':'trophy','🤝':'users','👥':'users','🛡':'shield','🔒':'lock','📷':'camera','🔥':'flame','🎬':'video','📅':'calendar','🗓':'calendar','🙋':'help','📲':'phone','💰':'dollar','💵':'dollar','📦':'pkg','⭐':'star','🎁':'gift','📁':'folder','🗂':'folder','💬':'msg','✉':'mail','📊':'chart','📈':'chart','✅':'ok','➕':'plus','⚙':'gear','🖼':'image','🔔':'bell','🏭':'building','📥':'download','📣':'megaphone','📌':'pin','⚠':'alert','❌':'no','👕':'shirt','🥤':'cup','🧢':'cap','🎯':'compass','🚀':'star','💡':'help','📝':'book','🛒':'pkg','🎓':'book','📹':'video','📞':'phone','🏅':'trophy','🥇':'trophy','👑':'trophy','💎':'star','🧠':'help','📱':'phone'};
const EMO_RE=/(?:[\u{1F300}-\u{1FAFF}\u{1F000}-\u{1F2FF}☀-⛿✀-➿⭐⭕])️?/gu;
const KEEP=new Set(['✓','✔','↗','↺','●','→','←','⌄','·','▶']);
function deEmoji(root){if(!root)return;const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT),hits=[];let n;
 while(n=w.nextNode()){const v=n.nodeValue;if(!v||(n.parentNode&&n.parentNode.classList&&n.parentNode.classList.contains('eiw')))continue;const ms=v.match(EMO_RE);if(ms&&ms.some(m=>!KEEP.has(m.replace('️',''))))hits.push(n)}
 hits.forEach(t=>{const par=t.parentNode;if(!par)return;const tag=par.nodeName;const txt=t.nodeValue;
  if(tag==='OPTION'||tag==='TEXTAREA'||tag==='TITLE'||tag==='SCRIPT'||tag==='STYLE'){t.nodeValue=txt.replace(EMO_RE,m=>KEEP.has(m[0])?m:'').replace(/^\s+/,'');return}
  const span=document.createElement('span');span.className='eiw';
  span.innerHTML=esc(txt).replace(EMO_RE,m=>{const c=m.replace('️','');if(KEEP.has(c))return m;const k=EMO[c];return k?icon(k,'1.05em'):''});
  par.replaceChild(span,t)})}
new MutationObserver(ms=>{for(const m of ms){m.addedNodes.forEach(x=>{if(x.nodeType===1)deEmoji(x);else if(x.nodeType===3&&x.parentNode)deEmoji(x.parentNode)})}}).observe(document.documentElement,{childList:true,subtree:true});
document.addEventListener('DOMContentLoaded',()=>deEmoji(document.body));
const LEAVE_NOTE='Tu acceso, tus puntos y todo tu progreso son parte de tu membresía. Si te sales de la comunidad pierdes el acceso a la herramienta y se borra todo tu progreso.';
const leaveNote=()=>`<div class="leavenote">${icon('alert',16)}<span>${LEAVE_NOTE}</span></div>`;
let ME=null,STATS={total:0,week:0,month:0,week_rank:null,streak:0,racha:0,racha_days:[]},SET={},CUR='inicio';

/* ---------- utilidades ---------- */
async function q(p){const {data,error}=await p;if(error){console.error(error);throw error}return data}
async function rpc(fn,args){return q(sb.rpc(fn,args||{}))}
let tt;function toast(t){const el=$('#toast');el.textContent=t;el.hidden=false;el.classList.remove('xpfly');void el.offsetWidth;el.classList.add('xpfly');clearTimeout(tt);tt=setTimeout(()=>el.hidden=true,2600)}
function errMsg(e){const m=(e&&e.message)||String(e);return m.replace(/^.*?:\s*/,'')}
function modal(html,closable=true){const m=$('#modal');m.innerHTML=html;m.hidden=false;m.onclick=closable?e=>{if(e.target===m)closeModal()}:null}
function closeModal(){$('#modal').hidden=true;$('#modal').innerHTML='';if(CUR==='inicio'&&ME)maybeTour()}
async function upload(file,folder){if(!file)return null;const ext=(file.name.split('.').pop()||'jpg').toLowerCase().replace(/[^a-z0-9]/g,'');const path=`${folder}/${Date.now()}_${Math.random().toString(36).slice(2,8)}.${ext}`;
 const {error}=await sb.storage.from('media').upload(path,file,{upsert:false,contentType:file.type});if(error)throw error;return sb.storage.from('media').getPublicUrl(path).data.publicUrl}
function fmtMoney(n,c){return new Intl.NumberFormat(c.locale,{style:'currency',currency:c.currency,maximumFractionDigits:c.decimals}).format(n||0)}
const usd=n=>'$'+Number(n||0).toLocaleString('es-CO');
const short=n=>n>=1e6?(n/1e6)+'M':(n/1e3)+'K';
function nick(){return ME.name||ME.email.split('@')[0]}
function initials(s){const p=String(s).replace(/[^a-zA-ZÀ-ÿ ]/g,' ').trim().split(/\s+/);return((p[0]||'L')[0]+(p[1]?p[1][0]:(p[0]||'L')[1]||'')).toUpperCase()}
function av(name,url,cls){const u=safeUrl(url)||(/^blob:/.test(url||"")?url:"");return `<span class="avatar ${cls||''}">${esc(initials(name))}${u?`<img src="${esc(u)}" alt="" data-fb>`:''}</span>`}
const NIVELES=[['Aprendiz',0],['Explorador',300],['Vendedor',800],['Escalador',1600],['Maestro',3000],['Leyenda',5000]];
function level(xp){let i=0;NIVELES.forEach((n,k)=>{if(xp>=n[1])i=k});const nx=NIVELES[i+1];return{i,name:NIVELES[i][0],pct:nx?Math.round((xp-NIVELES[i][1])/(nx[1]-NIVELES[i][1])*100):100,next:nx?nx[1]:NIVELES[i][1],nextName:nx?nx[0]:'Máximo'}}
function ytId(u){u=String(u||'').trim();const m=u.match(/(?:youtu\.be\/|[?&]v=|embed\/|shorts\/|live\/)([\w-]{11})/);return m?m[1]:(/^[\w-]{11}$/.test(u)?u:'')}
function ytEmbed(u,auto){u=String(u||'').trim();const id=ytId(u);if(id)return'https://www.youtube-nocookie.com/embed/'+id+'?rel=0&modestbranding=1&playsinline=1&enablejsapi=1&origin='+encodeURIComponent(location.origin)+(auto?'&autoplay=1':'');u=safeUrl(u);const m=u.match(/vimeo\.com\/(?:video\/)?(\d+)/);if(m)return'https://player.vimeo.com/video/'+m[1]+(auto?'?autoplay=1':'');return''}
const ytThumb=(u,hq)=>{const id=ytId(u);return id?'https://i.ytimg.com/vi/'+id+'/'+(hq?'maxresdefault':'hqdefault')+'.jpg':''};
function coverOf(c){return safeUrl(c.cover_url)||ytThumb(c.video_url)}
function domainOf(u){try{return new URL(safeUrl(u)).hostname.replace(/^www\./,'')}catch(e){return''}}
const favicon=u=>{const d=domainOf(u);return d?'https://www.google.com/s2/favicons?domain='+d+'&sz=128':''};
function player(u,title,auto){const emb=ytEmbed(u,auto);return emb?`<div class="player"><iframe src="${esc(emb)}" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen" allowfullscreen referrerpolicy="strict-origin-when-cross-origin" title="${esc(title||'Video')}"></iframe></div>`:''}
/* detecta cuando el video de YouTube se vio de verdad (80% del tiempo reproducido) */
const WATCH={};let WID=0;
function ytWatch(fr,onDone,onProg){if(!fr)return;const id='yt'+(++WID);fr.id=id;let fired=false,dur=0,prev=null,seen=0,far=0;
 WATCH[id]=info=>{if(fired)return;if(info.duration)dur=info.duration;const t=info.currentTime;
  if(typeof t==='number'){if(prev!==null&&t>prev&&t-prev<3)seen+=t-prev;prev=t;if(t>far)far=t}
  const pos=Math.max(seen,far);const end=info.playerState===0;
  if(onProg&&dur>0)onProg(end?100:Math.min(100,Math.round(pos/dur*100)));
  if(dur>0&&(end||pos>=dur*0.8)){fired=true;delete WATCH[id];onDone()}};
 const hello=()=>{try{fr.contentWindow.postMessage(JSON.stringify({event:'listening',id,channel:'widget'}),'*')}catch(e){}};
 fr.addEventListener('load',()=>{hello();let k=0;const iv=setInterval(()=>{if(fired||!document.body.contains(fr)||++k>15){clearInterval(iv);return}hello()},1000)})}
window.addEventListener('message',e=>{let h='';try{h=new URL(e.origin).hostname}catch(_){return}if(!/(^|\.)youtube(-nocookie)?\.com$/.test(h))return;let d;try{d=typeof e.data==='string'?JSON.parse(e.data):e.data}catch(_){return}if(d&&d.id&&WATCH[d.id]&&d.info)WATCH[d.id](d.info)});
async function afterAuto(msg){let p=0;try{p=await rpc('sync_route')||0}catch(e){}await refreshStats();const t=[msg,p?'+'+p+' pts de tu ruta':''].filter(Boolean).join(' · ');if(t)toast(t)}
const isAuto=s=>!!(s.auto||s.class_id);
const stepPts=s=>30+(s.auto==='video'?50:s.auto==='tutorial'?30:0);
const AUTO_I='<svg class="autoi" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><path d="M20 6L9 17l-5-5"/></svg>';
const autoHint=s=>s.auto==='video'||s.auto==='tutorial'?'Se marca solo cuando llegas al final del video':s.auto==='avatar'?'Se marca solo cuando subes tu foto':s.auto==='class'?'Se marca solo cuando terminas una clase':s.auto==='question'?'Se marca solo cuando le escribes al equipo':s.auto==='attend'?'Se marca solo cuando asistes a una clase en vivo':'Se marca solo cuando terminas la clase';
const TZL=Intl.DateTimeFormat().resolvedOptions().timeZone||TZ;
const fdate=(d,o)=>new Date(d).toLocaleString('es',{...o,timeZone:TZL});

/* ---------- login ---------- */
async function loadCountries(){try{return await q(sb.from('countries').select('*').order('position'))}catch(e){return[]}}
let LMODE='in';
const lmsg=(h)=>{$('#loginMsg').innerHTML=h;$('#loginMsg').hidden=!h};
function setLMode(m){LMODE=m;document.querySelectorAll('#loginMode button').forEach(x=>x.classList.toggle('on',x.dataset.m===m));$('#loginBtn').textContent=m==='new'?'Crear mi contraseña y entrar':'Entrar';$('#passLbl').textContent=m==='new'?'Crea tu contraseña':'Tu contraseña';$('#pass').autocomplete=m==='new'?'new-password':'current-password';lmsg('')}
document.querySelectorAll('#loginMode button').forEach(x=>x.addEventListener('click',()=>setLMode(x.dataset.m)));
const NOAUTH='⚠️ Este correo no está autorizado. Pídele al equipo de Leyendas Ecom que lo agregue.';
$('#loginForm').addEventListener('submit',async e=>{e.preventDefault();const em=$('#email').value.trim().toLowerCase(),pw=$('#pass').value;if(!em||!pw)return;
 if(pw.length<6){lmsg('⚠️ La contraseña debe tener mínimo 6 caracteres.');return}
 const b=$('#loginBtn'),t=b.textContent;b.disabled=true;b.textContent='Un momento...';lmsg('');
 let r;
 if(LMODE==='new'){r=await sb.auth.signUp({email:em,password:pw,options:{emailRedirectTo:location.origin+location.pathname}});
  if(!r.error&&r.data&&r.data.user&&Array.isArray(r.data.user.identities)&&r.data.user.identities.length===0)r={error:{message:'already'}};
  if(!r.error&&!r.data.session){r=await sb.auth.signInWithPassword({email:em,password:pw})}}
 else r=await sb.auth.signInWithPassword({email:em,password:pw});
 b.disabled=false;b.textContent=t;
 const er=r.error&&r.error.message||'';
 if(!er)return;
 if(/database|autorizado|saving/i.test(er))lmsg(NOAUTH);
 else if(/already|registered|exists/i.test(er))lmsg('Este correo ya tiene cuenta. Toca <b>Entrar</b> y usa tu contraseña. Si no la recuerdas o nunca creaste una, toca <b>Olvidé mi contraseña</b>.');
 else if(/invalid login|credentials/i.test(er))lmsg('⚠️ Correo o contraseña incorrectos. Si es tu primera vez, toca <b>Primera vez</b>. Si no recuerdas la contraseña, toca <b>Olvidé mi contraseña</b>.');
 else if(/confirm/i.test(er))lmsg('⚠️ Tu correo aún no está confirmado. Escríbele al equipo de Leyendas Ecom.');
 else if(/rate|limit/i.test(er))lmsg('⚠️ Demasiados intentos seguidos. Espera unos minutos y vuelve a intentar.');
 else lmsg('⚠️ '+esc(er))});
$('#forgot').addEventListener('click',async e=>{e.preventDefault();const em=$('#email').value.trim().toLowerCase();if(!em){lmsg('Escribe primero tu correo arriba y vuelve a tocar <b>Olvidé mi contraseña</b>.');$('#email').focus();return}
 try{localStorage.setItem('le_recov','1')}catch(e){}
 const {error}=await sb.auth.resetPasswordForEmail(em,{redirectTo:location.origin+location.pathname});
 if(error){lmsg(/rate|limit/i.test(error.message)?'⚠️ Ya se enviaron muchos correos en esta hora. Intenta más tarde o pídele al equipo que te ayude.':'⚠️ '+esc(error.message));return}
 lmsg(`✅ Te enviamos un correo a <b>${esc(em)}</b> para crear una contraseña nueva. Revisa también spam.`)});
function askNewPassword(){modal(`<div class="box" role="dialog" aria-label="Nueva contraseña"><div class="body" style="display:grid;gap:14px"><h2 style="margin:0">Crea tu nueva contraseña</h2><div class="field"><label for="np">Contraseña nueva</label><input id="np" type="password" minlength="6" autocomplete="new-password" placeholder="Mínimo 6 caracteres"></div><button class="btn" id="npSave">Guardar contraseña</button></div></div>`,false);
 $('#npSave').addEventListener('click',async()=>{const bt=$('#npSave'),pw=$('#np').value;if(pw.length<6){toast('La contraseña debe tener mínimo 6 caracteres');return}bt.disabled=true;bt.textContent='Guardando...';let error;try{({error}=await sb.auth.updateUser({password:pw}))}catch(e){error=e}bt.disabled=false;bt.textContent='Guardar contraseña';if(error){const m=String(error.message||error);toast(/different|same/i.test(m)?'Usa una contraseña distinta a la anterior':/weak|short|least/i.test(m)?'Contraseña muy débil: usa mínimo 6 caracteres':'No se pudo guardar: '+m);return}RECOV=false;try{localStorage.removeItem('le_recov')}catch(e){}closeModal();toast('Contraseña guardada ✅');if(!ME.onboarded)onboarding(0);else if(!ME.whatsapp)askWhatsapp()})}
let RECOV=/type=recovery/.test(location.hash+location.search);try{if(localStorage.getItem('le_recov')&&/[?&]code=|access_token/.test(location.search+location.hash))RECOV=true}catch(e){}
sb.auth.onAuthStateChange((ev,session)=>{if(ev==='PASSWORD_RECOVERY'){RECOV=true;if(ME)askNewPassword()}if(session&&!ME)boot(session);if(!session&&ev==='SIGNED_OUT'){ME=null;$('#app').hidden=true;$('#login').hidden=false}});
(async()=>{const {data}=await sb.auth.getSession();if(data.session)boot(data.session);else{$('#login').hidden=false}})();

async function boot(session){
 try{ME=(await q(sb.from('profiles').select('*').eq('id',session.user.id).single()))}catch(e){toast('No pudimos cargar tu perfil');return}
 $('#login').hidden=true;$('#app').hidden=false;
 sb.from('profiles').update({last_seen:new Date().toISOString()}).eq('id',ME.id).then(()=>{});
 await Promise.all([q(sb.from('settings').select('*')).then(rs=>rs.forEach(r=>SET[r.key]=r.value),()=>{}),refreshStats()]);
 (async()=>{try{const ck='ci_'+todayKey();if(!local.get(ck,false)){const r=await rpc('checkin');local.set(ck,true);if(r&&r.pts){await refreshStats();setTimeout(()=>toast(`Racha de ${r.racha} ${r.racha===1?'día':'días'} · +${r.pts} pts`),1200)}}}catch(e){}})();
 window.addEventListener('hashchange',route);
 await route();
 if(RECOV){askNewPassword();return}
 if(!ME.onboarded)onboarding(0);else if(!ME.whatsapp)askWhatsapp();else if(!(await askAttendance()))await showEvents(false);
}
async function refreshStats(){try{STATS=await rpc('my_stats')}catch(e){}}

/* ---------- navegación ---------- */
const VIEWS=[['inicio','Inicio'],['ruta','Mi ruta'],['clases','Clases'],['productos','Productos ganadores'],['calculadoras','Calculadora'],['herramientas','Herramientas'],['bodegas','Bodegas aliadas'],['retos','Retos'],['ranking','Ranking'],['logros','Logros'],['reconocimientos','Reconocimientos'],['mensajes','Mensajes'],['comunidad','Grupo y redes'],['admin','Panel de admins']];
const L=Object.fromEntries(VIEWS);
const GROUPS=[
 {n:'Empieza aquí',e:'🧭',d:'Tu camino paso a paso dentro de la herramienta, hasta escalar.',v:['ruta']},
 {n:'Aprende',e:'📚',d:'Clases grabadas y en vivo, y productos que ya se venden.',v:['clases','productos']},
 {n:'Para vender',e:'🧰',d:'Calcula tu ganancia, usa herramientas con descuento y bodegas aliadas.',v:['calculadoras','herramientas','bodegas']},
 {n:'Compite',e:'🏆',d:'Gana puntos, cumple retos, sube en el ranking y recibe premios.',v:['retos','ranking','logros','reconocimientos']},
 {n:'Comunidad',e:'🤝',d:'Habla con el equipo, únete al grupo de tu país y sigue las redes.',v:['mensajes','comunidad']}];
const KEYS={ruta:'empezar pasos ruta guia principiante cero primera venta',clases:'clases videos vivo meet zoom martes jueves grabadas aprender',productos:'productos ganadores semana vender dropi',calculadoras:'calculadora ganancia rentabilidad margen flete precio costo cuanto gano contra entrega',herramientas:'herramientas descuentos codigos bots ia shopify releasit chatea',bodegas:'bodegas aliadas envios despacho logistica pais',retos:'retos puntos premios',ranking:'ranking tabla puntos semanal mensual',logros:'logros ventas muro compartir instagram whatsapp',reconocimientos:'reconocimientos premios placa camiseta termo gorra facturacion',mensajes:'mensajes preguntas equipo ayuda soporte sergio',comunidad:'grupo whatsapp redes instagram youtube dropi pais registro'};
const ICON={
 inicio:'<path d="M3 11l9-7 9 7v9a1 1 0 01-1 1h-5v-6H9v6H4a1 1 0 01-1-1z"/>',
 ruta:'<path d="M5 20c0-6 14-4 14-10a4 4 0 00-8 0"/><circle cx="5" cy="20" r="1.5"/><circle cx="15" cy="5" r="1.5"/>',
 clases:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M10 9l5 3-5 3z" fill="currentColor"/>',
 productos:'<path d="M3 7l9-4 9 4-9 4z"/><path d="M3 7v10l9 4 9-4V7M12 11v10"/>',
 calculadoras:'<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M8 7h8M8 12h2M14 12h2M8 16h2M14 16h2"/>',
 retos:'<path d="M12 3l2.6 5.6 6 .7-4.5 4.1 1.2 6L12 16.5 6.7 19.4l1.2-6L3.4 9.3l6-.7z"/>',
 ranking:'<path d="M8 21V11M16 21V7M12 21V3M4 21h16"/>',
 logros:'<path d="M8 21h8M12 17v4M7 4h10v5a5 5 0 01-10 0zM7 6H4a3 3 0 003 4M17 6h3a3 3 0 01-3 4"/>',
 reconocimientos:'<circle cx="12" cy="9" r="6"/><path d="M8.5 14l-1.5 7 5-3 5 3-1.5-7"/>',
 herramientas:'<rect x="3" y="8" width="18" height="13" rx="2"/><path d="M12 8v13M3 12h18M12 8c-2-4-6-4-6-1s6 1 6 1 6 2 6-1-4-3-6 1z"/>',
 bodegas:'<path d="M3 10l9-6 9 6v10H3z"/><path d="M7 20v-6h10v6M7 17h10"/>',
 mensajes:'<path d="M4 5h16v11H9l-5 4z"/>',
 comunidad:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3.5 3 14.5 0 18M12 3c-3 3.5-3 14.5 0 18"/>',
 admin:'<path d="M12 3l8 3v6c0 5-4 8-8 9-4-1-8-4-8-9V6z"/>',
 menu:'<path d="M4 6h16M4 12h16M4 18h16"/>',
 search:'<circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/>',
 logout:'<path d="M15 4h3a2 2 0 012 2v12a2 2 0 01-2 2h-3M10 17l-5-5 5-5M5 12h11"/>',
 bell:'<path d="M6 16V11a6 6 0 0112 0v5l2 2H4z"/><path d="M10 20a2 2 0 004 0"/>'};
const svg=k=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" stroke-linecap="round">${ICON[k]}</svg>`;
let UNREAD=0;
const NAV=[['inicio'],['ruta'],['clases'],['productos'],['calculadoras'],['herramientas','Beneficios',['herramientas','bodegas']],['ranking','Ranking y premios',['ranking','retos','logros','reconocimientos']],['mensajes'],['comunidad','Comunidad']];
const SUBL={herramientas:'Herramientas',bodegas:'Bodegas aliadas',ranking:'Ranking',retos:'Retos',logros:'Muro de logros',reconocimientos:'Reconocimientos'};
const PARENT={};NAV.forEach(n=>(n[2]||[n[0]]).forEach(k=>PARENT[k]=n));
function renderNav(){const MOB=['inicio','ruta','clases','mensajes'],items=[...NAV];if(STAFF())items.push(['admin','Panel de admins']);
 const link=n=>{const k=n[0],on=(n[2]||[k]).includes(CUR);return `<a class="navlink ${on?'on':''} ${MOB.includes(k)?'mob':''} ${k==='admin'?'sep':''}" href="#${k}">${svg(k)}<span>${esc(n[1]||L[k])}</span>${k==='mensajes'&&UNREAD?`<span class="dot">${UNREAD}</span>`:''}</a>`};
 $('#navLinks').innerHTML=items.map(link).join('')+`<a class="navlink menu" href="#" id="menuBtn">${svg('menu')}<span>Más</span></a><div class="spacer"></div><button class="navlink logout navprof" data-act="profile">${av(nick(),ME.avatar_url,'xs')}<span>Mi perfil y foto</span></button><button class="navlink logout" data-act="logout">${svg('logout')}<span>Cerrar sesión</span></button>`;
 $('#menuBtn').onclick=e=>{e.preventDefault();modal(`<div class="box" role="dialog" aria-label="Menú"><div class="body sheet"><div class="items">${items.map(n=>`<a href="#${n[0]}" data-close>${svg(n[0])}${esc(n[1]||L[n[0]])}</a>`).join('')}</div><div class="row"><button class="btn ghost" data-close>Cerrar</button><button class="btn ghost" data-act="profile">Mi perfil y foto</button><button class="btn ghost" data-act="logout" style="margin-left:auto">Cerrar sesión</button></div></div></div>`);document.querySelectorAll('[data-close]').forEach(a=>a.addEventListener('click',closeModal))}}
async function route(){let v=(location.hash||'#inicio').slice(1);if(!L[v]||(v==='admin'&&!STAFF()))v='inicio';CUR=v;
 try{const r=await sb.from('messages').select('id',{count:'exact',head:true}).eq('member_id',ME.id).eq('read_by_member',false).neq('sender_id',ME.id);UNREAD=r.count||0}catch(e){}
 renderNav();$('#view').innerHTML='<div class="meta" style="padding:40px 0">Cargando…</div>';
 try{await R[v]()}catch(e){console.error(e);$('#view').innerHTML=await top(L[v],'')+`<div class="social"><div class="info"><b>No pudimos cargar esta sección</b><div class="meta">${esc(errMsg(e))}</div></div><button class="btn" onclick="location.reload()">Reintentar</button></div>`}
 window.scrollTo(0,0)}

/* ---------- encabezado + cómo funciona ---------- */
const HOW={
 inicio:['Mira cuál es tu siguiente paso','Toca lo que quieras hacer hoy','Entra cada día y sube tu racha'],
 ruta:['Abre el módulo que está en rojo','Toca el botón de cada paso para hacerlo','Los puntos se suman solos cuando haces cada paso'],
 clases:['Toca una clase y mírala aquí mismo','Martes y jueves entra a la clase en vivo','Cada clase vista te da +50 pts'],
 productos:['El equipo sube productos que ya funcionan','Mira por qué es ganador y cuánto deja','Toca "Calcular" para ver cuánto ganarías'],
 calculadoras:['Elige tu país','Escribe a cuánto vendes y cuánto te cuesta','Mira abajo si ganas o pierdes dinero'],
 retos:['Elige un reto','Cúmplelo','Toca "Cobrar" y recibe tus puntos'],
 logros:['Cuenta tu venta o tu logro','El equipo lo revisa y lo aprueba','Compártelo en WhatsApp o Instagram'],
 ranking:['Ganas puntos cuando participas','Los que más puntos tienen suben en la tabla','Cada semana y cada mes hay premios'],
 reconocimientos:['Reporta cuánto has vendido','El equipo lo revisa','Al llegar a cada meta recibes tu premio'],
 herramientas:['Busca la herramienta que necesitas','Copia el código de descuento','Toca el botón y regístrate con el descuento'],
 bodegas:['Elige tu país','Mira las bodegas aliadas y lo que te regalan','Escríbeles y di que eres de Leyendas'],
 mensajes:['Escribe tu pregunta','Alguien del equipo te responde','Verás quién te respondió'],
 comunidad:['Únete al grupo de WhatsApp','Regístrate en Dropi de tu país','Sigue las redes y gana puntos'],
 admin:['Publica clases, productos, eventos y más','Aprueba logros, redes y facturación','Revisa quién está activo y responde mensajes']};
const zoneOf=k=>{const g=GROUPS.find(g=>g.v.includes(k));return g?g.e+' '+g.n:(k==='admin'?'🛡️ Equipo':'')};
let NEXT_LIVE=null,EVENTS_UNSEEN=0;
async function top(title,sub){
 try{NEXT_LIVE=(await q(sb.from('live_sessions').select('*').gte('starts_at',new Date(Date.now()-3*3600e3).toISOString()).order('starts_at').limit(1)))[0]||null}catch(e){}
 try{const ev=await q(sb.from('events').select('id'));const seen=await q(sb.from('event_seen').select('event_id').eq('user_id',ME.id));const s=new Set(seen.map(x=>x.event_id));EVENTS_UNSEEN=ev.filter(e=>!s.has(e.id)).length}catch(e){}
 const how=HOW[CUR],P=PARENT[CUR],grouped=P&&P[2]&&P[2].length>1,T=grouped?P[1]:title;
 const today=NEXT_LIVE&&new Date(NEXT_LIVE.starts_at).toLocaleDateString('en-CA',{timeZone:TZL})===new Date().toLocaleDateString('en-CA',{timeZone:TZL});
 return `<div class="mbrand"><img class="logo-h" src="logos/leyendas-h.png" alt="Leyendas Ecom" width="132"><div><small>Disciplina, motivación y obsesión construyen una leyenda. Aquí nadie camina solo.</small></div></div><header class="topbar"><div class="ttlbox"><h2>${esc(T)}</h2>${sub?`<p class="sub">${esc(sub)}</p>`:''}</div>
 <div class="tbtools"><button class="iconbtn" data-act="search" aria-label="Buscar" title="Buscar">${svg('search')}</button><button class="iconbtn bell" data-act="events" aria-label="Eventos" title="Eventos">${svg('bell')}${EVENTS_UNSEEN?`<span>${EVENTS_UNSEEN}</span>`:''}</button>
 <button class="me" data-act="profile" aria-label="Mi perfil" title="Mi perfil">${av(nick(),ME.avatar_url)}</button></div></header>
 ${grouped&&P[0]==='ranking'&&(CUR==='ranking'||CUR==='reconocimientos')?leaveNote():''}${grouped?`<nav class="subtabs" aria-label="${esc(P[1])}">${P[2].map(k=>`<a class="${k===CUR?'on':''}" href="#${k}">${SUBL[k]}</a>`).join('')}</nav>`:''}
 ${how&&CUR!=='inicio'?`<details class="how"><summary>¿Cómo funciona esta sección?</summary><ol>${how.map(t=>`<li>${esc(t)}</li>`).join('')}</ol></details>`:''}
 ${CUR!=='inicio'&&CUR!=='clases'&&today?classNotice(NEXT_LIVE):''}`}
function stepAction(s,cls){const a=String(s.action_url||''),lb=esc(s.action_label||'Ir');cls=cls||'btn';
 if(s.class_id)return `<button class="${cls}" data-act="openClass" data-id="${s.class_id}">▶ Ver la clase</button>`;
 if(a==='video')return `<button class="${cls}" data-act="video">${lb}</button>`;
 if(a==='tutorial')return `<button class="${cls}" data-act="tutorial">${lb}</button>`;
 if(a==='profile')return `<button class="${cls}" data-act="profile">${lb}</button>`;
 if(a.startsWith('setting:')){const u=safeUrl(SET[a.slice(8)]);return u?`<a class="${cls}" href="${esc(u)}" target="_blank" rel="noopener">${lb} ↗</a>`:''}
 if(a.startsWith('#'))return `<a class="${cls}" href="${esc(a)}">${lb}</a>`;
 const u=safeUrl(a);return u?`<a class="${cls}" href="${esc(u)}" target="_blank" rel="noopener">${lb} ↗</a>`:''}
function modStep(rd,nx){const ms=rd.steps.filter(x=>x.module_id===nx.module_id);return `paso ${ms.indexOf(nx)+1} de ${ms.length} del módulo`}
async function routeData(){const syncP=rpc('sync_route').catch(()=>0);
 let [mods,steps,prog,nc,sp]=await Promise.all([q(sb.from('route_modules').select('*').order('position')),q(sb.from('route_steps').select('*').order('position')),q(sb.from('route_progress').select('step_id').eq('user_id',ME.id)),sb.from('classes').select('id',{count:'exact',head:true}).then(r=>r.count??1,()=>1),syncP]);
 if(sp){prog=await q(sb.from('route_progress').select('step_id').eq('user_id',ME.id));await refreshStats();toast('+'+sp+' pts · Pasos de tu ruta completados')}
 const noVid=!safeUrl(SET.welcome_video_url),noTut=!safeUrl(SET.tutorial_video_url),done=new Set(prog.map(p=>p.step_id)),ordered=[];mods.forEach(m=>steps.filter(s=>s.module_id===m.id&&!(noVid&&s.auto==='video')&&!(noTut&&s.auto==='tutorial')&&!(nc===0&&s.auto==='class')).sort((a,b)=>a.position-b.position).forEach(s=>ordered.push(s)));
 const next=ordered.find(s=>!done.has(s.id))||null,pct=ordered.length?Math.round(done.size/ordered.length*100):0;return{mods,steps:ordered,done,next,pct}}
function liveOpen(L){return Date.now()>new Date(L.starts_at).getTime()-15*60e3}
function classNotice(L){const d=new Date(L.starts_at),today=d.toLocaleDateString('en-CA',{timeZone:TZL})===todayKey(),open=liveOpen(L)&&safeUrl(L.meet_url);
 return `<div class="live" style="padding:12px 16px"><span class="pill hot">● ${today?'HOY HAY CLASE':'PRÓXIMA CLASE'}</span><div class="info"><b>${esc(L.title)}</b><div class="meta">${today?'Hoy':d.toLocaleDateString('es',{weekday:'long',timeZone:TZL})} a las ${d.toLocaleTimeString('es',{hour:'numeric',minute:'2-digit',timeZone:TZL})} · ${esc(L.platform||'')}</div></div>${open?`<a class="btn" style="text-decoration:none" href="${esc(L.meet_url)}" target="_blank" rel="noopener">Entrar a la clase</a>`:'<a class="btn ghost" style="text-decoration:none" href="#clases">Ver detalles</a>'}</div>`}
function liveBanner(L,attended){const d=new Date(L.starts_at),open=liveOpen(L),url=safeUrl(L.meet_url);
 return `<div class="live"><span class="pill hot">● ${d.toLocaleDateString('es',{weekday:'long',timeZone:TZL}).toUpperCase()} EN VIVO</span><div class="info"><b style="font-size:17px">${esc(L.title)}</b><div class="meta">${esc(L.host||'')} · ${esc(L.platform||'')} · ${d.toLocaleString('es',{weekday:'long',day:'numeric',month:'short',hour:'numeric',minute:'2-digit',timeZone:TZL})}</div></div>
 <div class="countdown" data-when="${d.getTime()}"></div><div style="display:flex;gap:8px;flex-wrap:wrap">${open&&url?`<a class="btn" style="text-decoration:none" href="${esc(url)}" target="_blank" rel="noopener">Entrar a la clase</a>`:`<span class="btn ghost" style="cursor:default">🔒 El link se abre 15 min antes</span>`}${attended?'<span class="watched">✓ Asistencia marcada</span>':open?`<button class="btn teal" data-act="attend" data-id="${L.id}">Marcar asistencia · +100</button>`:''}</div></div>`}
let timer;function tick(){clearInterval(timer);const f=()=>document.querySelectorAll('.countdown').forEach(el=>{let s=Math.max(0,(+el.dataset.when-Date.now())/1000|0);const d=s/86400|0,h=s%86400/3600|0,m=s%3600/60|0;s%=60;el.innerHTML=[[d,'d'],[h,'h'],[m,'min'],[s,'s']].map(([v,l])=>`<div><b>${String(v).padStart(2,'0')}</b><small>${l}</small></div>`).join('')});f();timer=setInterval(f,1000)}
const empty=(t,d,btn)=>`<div class="social"><div class="info"><b>${t}</b><div class="meta">${d}</div></div>${btn||''}</div>`;

/* ---------- vistas ---------- */
const R={};
async function counts(){const c=async(t,extra)=>{let x=sb.from(t).select('*',{count:'exact',head:true}).eq('user_id',ME.id);if(extra)x=extra(x);const r=await x;return r.count||0};
 const [views,att,qs,route,follows,ach,classes]=await Promise.all([c('class_views'),c('attendance'),c('questions'),c('route_progress'),c('social_follows',x=>x.eq('status','approved')),c('achievements',x=>x.eq('status','approved')),sb.from('classes').select('*',{count:'exact',head:true}).eq('published',true).then(r=>r.count||0)]);
 return{views,att,qs,route,follows,ach,classes}}

function liveCard(L,attended){const d=new Date(L.starts_at),open=liveOpen(L),url=safeUrl(L.meet_url);
 return `<div class="panel livecard"><div class="eyebrow"><span class="livedot"></span>Próxima clase en vivo</div><h3>${esc(L.title)}</h3><div class="meta">${esc(fdate(d,{weekday:'long',day:'numeric',month:'long'}))} · ${esc(fdate(d,{hour:'numeric',minute:'2-digit'}))} · ${esc(L.platform||'')}</div>
 <div class="countdown" data-when="${d.getTime()}"></div><div class="row">${open&&url?`<a class="btn" href="${esc(url)}" target="_blank" rel="noopener">Entrar a la clase</a>`:'<span class="meta">El link se abre 15 minutos antes</span>'}${attended?'<span class="watched">✓ Asistencia marcada</span>':open?`<button class="btn ghost" data-act="attend" data-id="${L.id}">Marcar asistencia · +100</button>`:''}</div></div>`}
R.inicio=async()=>{const lv=level(STATS.total);const [classes,ch,rd,views]=await Promise.all([q(sb.from('classes').select('*').eq('published',true).order('created_at',{ascending:false}).limit(3)),rpc('my_challenges'),routeData(),q(sb.from('class_views').select('class_id').eq('user_id',ME.id))]);
 const viewed=new Set(views.map(x=>x.class_id));classes.forEach(c=>CLASS_CACHE[c.id]=c);
 const opened=ME.last_chest===todayKey(),nx=rd.next,mi=nx?rd.mods.findIndex(m=>m.id===nx.module_id):-1,stepN=nx?rd.steps.indexOf(nx)+1:rd.steps.length;
 const head=await top(`Hola, ${nick()}`,'Esto es lo que te toca hoy');
 let attended=false;if(NEXT_LIVE)attended=!!(await q(sb.from('attendance').select('session_id').eq('user_id',ME.id).eq('session_id',NEXT_LIVE.id))).length;
 $('#view').innerHTML=head+`
 <div class="statrow"><div><small>Tus puntos</small><b class="num">${STATS.total.toLocaleString('es')}</b></div><div><small>Nivel ${lv.i+1}</small><b>${lv.name}</b><div class="bar thin"><i style="width:${lv.pct}%"></i></div>${lv.nextName!=='Máximo'?`<small class="lvnext">Te faltan ${(lv.next-STATS.total).toLocaleString('es')} pts para ${lv.nextName}</small>`:''}</div><div><small>Puesto esta semana</small><b class="num">${STATS.week_rank?'#'+STATS.week_rank:'—'}</b></div><div><small>Racha</small><b class="num">${STATS.racha||0} ${(STATS.racha||0)===1?'día':'días'}</b>${weekDots()}</div></div>
${ME.avatar_url||rd.steps.some(x=>x.auto==='avatar'&&!rd.done.has(x.id))?'':`<button class="panel welcome" data-act="profile"><span class="avatar" style="width:42px;height:42px">${icon('camera',20)}</span><span><b>Sube tu foto de perfil</b><small>Así la comunidad te reconoce en el ranking, los logros y los mensajes. Toma 10 segundos.</small></span></button>`}
 <div class="two">
 <section class="panel nextstep" aria-label="Tu siguiente paso">${nx?`<div class="eyebrow">Tu siguiente paso · ${modStep(rd,nx)}</div>
  <h3>${esc(nx.title)}</h3>${nx.description?`<p>${esc(nx.description)}</p>`:''}
  <div class="row">${stepAction(nx)}${isAuto(nx)?`<span class="meta autoh">${AUTO_I}${autoHint(nx)} · +${stepPts(nx)} pts</span>`:`<button class="btn ghost" data-act="step" data-id="${nx.id}">Marcar como hecho</button>`}</div>
  <div class="progress"><div class="bar thin"><i style="width:${rd.pct}%"></i></div><a href="#ruta">Módulo ${mi+1}: ${esc(rd.mods[mi].title)} · ver ruta →</a></div>`
  :`<div class="eyebrow">Ruta completa</div><h3>¡Terminaste la ruta!</h3><p>Ahora a escalar: busca tu próximo producto ganador y calcula tu ganancia.</p><div class="row"><a class="btn" href="#productos">Ver productos</a><a class="btn ghost" href="#calculadoras">Abrir calculadora</a></div>`}</section>
 ${NEXT_LIVE?liveCard(NEXT_LIVE,attended):`<div class="panel livecard"><div class="eyebrow">Clases en vivo</div><h3>Martes y jueves</h3><p class="meta">Pronto el equipo publica la próxima clase.</p></div>`}
 </div>
 ${startVideos(nx)}
 <div class="section-title"><h3>Continúa aprendiendo</h3><a href="#clases">Ver todas</a></div>
 ${classes.length?`<div class="grid">${classes.map(c=>classCard(c,viewed.has(c.id))).join('')}</div>`:empty('Pronto subimos las primeras clases','Mientras tanto, empieza tu ruta.')}`;tick();maybeTour()};
function weekDots(){const days=new Set(STATS.racha_days||[]),out=[];for(let i=6;i>=0;i--){const d=new Date(Date.now()-i*864e5);const k=new Intl.DateTimeFormat('en-CA',{timeZone:TZ}).format(d);const l=new Intl.DateTimeFormat('es',{weekday:'narrow',timeZone:TZ}).format(d);out.push(`<span class="wd ${days.has(k)?'on':''} ${i===0?'today':''}" title="${k}">${l.toUpperCase()}</span>`)}return `<div class="wdots" aria-label="Días que entraste esta semana">${out.join('')}</div>`}
function videoCard(){return `<div class="video" role="button" tabindex="0" data-act="video" aria-label="Ver video de bienvenida"><span class="play"><svg width="24" height="24" viewBox="0 0 24 24" fill="#fff"><path d="M7 4l14 8-14 8z"/></svg></span><div><span class="pill hot">MENSAJE DE SERGIO</span><div style="font-family:var(--display);font-weight:800;font-size:20px;margin-top:6px">Por qué creé Leyendas Ecom</div></div></div>`}
function badgesWon(c){return [true,c.route>=4,c.views>=1,c.classes>0&&c.views>=c.classes,c.att>=2,c.qs>=3,c.follows>=2,c.ach>=1].filter(Boolean).length}
function badges(c){const B=[['🔥','Leyenda nueva','Entraste a la comunidad',true],['🧭','Primeros pasos','4 pasos de la ruta',c.route>=4],['🎬','Primera clase','Viste tu primera clase',c.views>=1],['📚','Clases completas','Viste todas las clases',c.classes>0&&c.views>=c.classes],['📅','Asistencia seguida','2 clases en vivo',c.att>=2],['🙋','Preguntón','Hiciste 3 preguntas',c.qs>=3],['📲','Seguidor','Sigues 2 redes',c.follows>=2],['💰','Primera venta','Logro aprobado',c.ach>=1]];
 return `<div class="badges">${B.map(([e,n,d,ok])=>`<div class="badge-i ${ok?'':'off'}"><div class="em">${e}</div><b>${n}</b><small>${d}</small></div>`).join('')}</div>`}

function camino(mods,ss,done,cur,mdone){return `<div class="camino" role="list" aria-label="Tu camino">${mods.map((m,mi)=>{const st=ss(m),n=st.filter(s=>done.has(s.id)).length,dn=mdone(m),pc=st.length?Math.round(n/st.length*100):0,st2=dn?'done':mi===cur?'cur':mi<cur?'done':'lock';
 return `<button type="button" role="listitem" class="cnode ${st2}" data-act="gomod" data-id="${mi}" style="--pc:${pc}"><span class="cring"><span class="cdot">${dn?'✓':st2==='lock'?icon('lock',16):mi+1}</span></span><b>${esc(m.title)}</b><small class="num">${dn?'Completo':st2==='cur'?'Estás aquí · '+pc+'%':pc+'%'}</small></button>`}).join('<span class="clink" aria-hidden="true"></span>')}</div>`}
const LEVELS={1:['Arranque','Prepara todo para vender: comunidad, producto y tienda'],2:['Primera venta','Lanza tus anuncios, vende y entrega'],3:['Escalar','Vende más, cuida tus números y arma tu operación']};
const lvOf=m=>+m.level||(m.position<=3?1:m.position<=5?2:3);
R.ruta=async()=>{const rd=await routeData(),{mods,steps,done,next}=rd;const ss=m=>steps.filter(s=>s.module_id===m.id),mdone=m=>ss(m).every(s=>done.has(s.id));
 let cur=mods.findIndex(m=>!mdone(m));if(cur<0)cur=mods.length;const curLv=cur<mods.length?lvOf(mods[cur]):4;
 const lvls=[...new Set(mods.map(lvOf))].sort();
 $('#view').innerHTML=await top('Mi ruta','De cero a escalar tu tienda, en 3 niveles')+`
 ${camino(mods,ss,done,cur,mdone)}
 <div class="lvlbar">${lvls.map(l=>{const ms=mods.filter(m=>lvOf(m)===l),st=ms.flatMap(ss),n=st.filter(s=>done.has(s.id)).length,ok=st.length&&n===st.length;return `<a href="#lv${l}" class="lvl ${ok?'ok':''} ${l===curLv?'on':''}"><small>Nivel ${l}${ok?' ✓':l===curLv?' · estás aquí':''}</small><b>${esc((LEVELS[l]||['Nivel '+l])[0])}</b><div class="bar thin"><i style="width:${st.length?n/st.length*100:0}%"></i></div><small class="num">${n} de ${st.length} pasos</small></a>`}).join('')}</div>
 ${lvls.map(l=>`<section class="lvsec" id="lv${l}"><div class="section-title"><h3>Nivel ${l} · ${esc((LEVELS[l]||['',''])[0])}</h3><span class="meta">${esc((LEVELS[l]||['',''])[1])}</span></div><div class="timeline">${mods.map((m,mi)=>lvOf(m)!==l?'':modHtml(m,mi)).join('')}</div></section>`).join('')}`;
 function modHtml(m,mi){const st=ss(m),dn=mdone(m),locked=mi>cur&&!st.some(s=>done.has(s.id)),n=st.filter(s=>done.has(s.id)).length;
  return `<details id="mod${mi}" class="tmod ${dn?'complete':''} ${locked?'locked':''} ${mi===cur?'current':''}" ${mi===cur?'open':''}><summary><div class="mnum">${dn?'✓':mi+1}</div><div class="mt"><div class="eyebrow">Módulo ${mi+1}${mi===cur?' · estás aquí':''}</div><h3>${esc(m.title)}</h3><div class="meta">${esc(m.description||'')}</div><div class="bar thin mbar"><i style="width:${st.length?n/st.length*100:0}%"></i></div></div><span class="mpct"><b class="num">${st.length?Math.round(n/st.length*100):0}%</b><small class="num">${n}/${st.length}</small></span><span class="chev" aria-hidden="true">⌄</span></summary>
  ${locked?'<div class="meta lockmsg">'+icon('lock',14)+' Se abre al terminar el módulo anterior. Puedes mirar los pasos, pero hazlos en orden.</div>':''}
  <div class="tsteps">${st.map((s,i)=>{const d=done.has(s.id),isN=next&&s.id===next.id;return `<div class="tstep ${d?'done':''} ${isN?'next':''}"><button class="chk" ${d||isAuto(s)?'disabled':''} data-act="step" data-id="${s.id}" aria-label="Marcar hecho: ${esc(s.title)}">${d?'✓':i+1}</button><div class="txt"><b>${esc(s.title)}</b>${isN?' <span class="pill hot">SIGUIENTE</span>':''}${s.description?`<p>${esc(s.description)}</p>`:''}
   <div class="row">${locked?'':stepAction(s,isN?'btn sm':'btn ghost sm')}${d?'<span class="watched">✓ Hecho</span>':locked?'':isAuto(s)?`<span class="meta autoh">${AUTO_I}${autoHint(s)} · +${stepPts(s)} pts</span>`:`<button class="btn ghost sm" data-act="step" data-id="${s.id}">Marcar como hecho</button>`}</div></div></div>`}).join('')}</div></details>`}};

function classCard(c,w){const img=coverOf(c);return `<article class="card" data-q="${esc((c.title+' '+(c.category||'')+' '+(c.description||'')).toLowerCase())}"><button class="cover c${1+c.id%6}" data-act="openClass" data-id="${c.id}" aria-label="Ver ${esc(c.title)}">${img?`<img class="cimg" src="${esc(img)}" alt="" loading="lazy" data-fb>`:''}<span class="badge pill">${esc(c.category||'Clase')}</span>${img?'':`<img class="cph" src="${LOGO}" alt="">`}<span class="play"><svg width="16" height="16" viewBox="0 0 24 24" fill="#fff"><path d="M7 4l14 8-14 8z"/></svg></span></button>
 ${(()=>{const pc=w?100:getProg(c.id);return pc?`<span class="cprog" title="${pc}% visto"><i style="width:${pc}%"></i></span>`:''})()}<div class="body"><h4>${esc(c.title)}</h4><div class="meta"><span>${esc(c.duration||'')}</span>${w?'<span class="watched">✓ Vista</span>':getProg(c.id)?`<span class="meta num">${getProg(c.id)}% visto</span><span class="pill gold">+50 pts</span>`:'<span class="pill gold">+50 pts</span>'}</div></div></article>`}
let CLASS_CACHE={};
R.clases=async()=>{const tab=local.get('ctab','grabadas'),cat=local.get('ccat','Todas');
 const [classes,lives,views,att]=await Promise.all([q(sb.from('classes').select('*').eq('published',true).order('created_at',{ascending:false})),q(sb.from('live_sessions').select('*').gte('starts_at',new Date(Date.now()-3*3600e3).toISOString()).order('starts_at').limit(6)),q(sb.from('class_views').select('class_id').eq('user_id',ME.id)),q(sb.from('attendance').select('session_id').eq('user_id',ME.id))]);
 classes.forEach(c=>CLASS_CACHE[c.id]=c);const v=new Set(views.map(x=>x.class_id)),a=new Set(att.map(x=>x.session_id));
 const cats=['Todas',...new Set(classes.map(c=>c.category).filter(Boolean))],list=classes.filter(c=>cat==='Todas'||c.category===cat).sort((x,y)=>(x.position||0)-(y.position||0));
 $('#view').innerHTML=await top('Clases','Academia Leyendas · gratis para miembros')+`
 <div class="tabs"><button class="${tab==='grabadas'?'on':''}" data-act="ctab" data-id="grabadas">Grabadas <span class="num">${classes.length}</span></button><button class="${tab==='vivo'?'on':''}" data-act="ctab" data-id="vivo">● En vivo <span class="num">${lives.length}</span></button></div>
 ${tab==='grabadas'?(classes.length?`<div class="filterbar"><input id="cSearch" type="search" placeholder="Buscar una clase…" aria-label="Buscar clase"><div class="chips">${cats.map(c=>`<button class="${c===cat?'on':''}" data-act="ccat" data-id="${esc(c)}">${esc(c)}</button>`).join('')}</div></div>
  <div class="meta">Vistas: <b class="num">${classes.filter(c=>v.has(c.id)).length}/${classes.length}</b> · Toca una clase para verla aquí mismo.</div>
  ${cat==='Todas'?`<div id="cRows">${cats.slice(1).concat(classes.some(c=>!c.category)?['']:[]).map(k=>{const items=list.filter(c=>(c.category||'')===k);if(!items.length)return'';return `<section class="crow"><div class="section-title"><h3>${esc(k||'Otras clases')}</h3><span class="meta num">${items.filter(c=>v.has(c.id)).length} de ${items.length} vistas</span></div><div class="rail">${items.map(c=>classCard(c,v.has(c.id))).join('')}</div></section>`}).join('')}</div>`:''}
  <div class="grid" id="cGrid" ${cat==='Todas'?'hidden':''}>${list.map(c=>classCard(c,v.has(c.id))).join('')}</div><div id="cNone" hidden>${empty('No encontramos esa clase','Prueba con otra palabra.')}</div>`:empty('Aún no hay clases grabadas','El equipo las sube desde el panel de admins.'))
 :(lives.length?`<div class="list">${lives.map(l=>liveBanner(l,a.has(l.id))).join('')}</div>`:empty('No hay clases en vivo programadas','El equipo las programa desde el panel de admins.'))}`;tick();
 const s=$('#cSearch');if(s)s.oninput=()=>{const t=s.value.trim().toLowerCase();let n=0;const rows=$('#cRows');if(rows){rows.hidden=!!t;$('#cGrid').hidden=!t}document.querySelectorAll('#cGrid .card').forEach(c=>{const ok=!t||c.dataset.q.includes(t);c.hidden=!ok;if(ok)n++});$('#cNone').hidden=n>0}};
async function openClass(id){const c=CLASS_CACHE[id]||(await q(sb.from('classes').select('*').eq('id',id).single()));CLASS_CACHE[id]=c;const w=(await q(sb.from('class_views').select('class_id').eq('user_id',ME.id).eq('class_id',id))).length>0;const pl=player(c.video_url,c.title,true),url=safeUrl(c.video_url);
 const all=Object.values(CLASS_CACHE).filter(x=>x.published!==false).sort((x,y)=>new Date(y.created_at)-new Date(x.created_at)),ix=all.findIndex(x=>x.id===id),nxt=all[ix+1];
 modal(`<div class="box wide" role="dialog" aria-label="${esc(c.title)}">${pl||`<div class="cover c${1+c.id%6}"><span class="ttl">${esc(c.title)}</span></div>`}
 <div class="body"><div class="meta"><span class="pill">${esc(c.category||'Clase')}</span><span>${esc(c.duration||'')}</span></div><h3 style="font-size:20px">${esc(c.title)}</h3>${c.description?`<p class="meta" style="margin:0">${esc(c.description)}</p>`:''}
 ${!pl&&url?`<a class="btn ghost" href="${esc(url)}" target="_blank" rel="noopener">Abrir el video ↗</a>`:''}${!url?'<p class="meta" style="margin:0">El equipo aún no ha subido el video de esta clase.</p>':''}
 <div style="display:flex;gap:8px;flex-wrap:wrap">${w?'<span class="watched">✓ Ya viste esta clase</span>':ytId(c.video_url)?'<span class="meta" id="watchHint">▶ Mira la clase completa y ganas +50 pts automáticamente</span>':url?`<button class="btn" data-act="watch" data-id="${id}">✓ Terminé la clase · +50 pts</button>`:''}${nxt?`<button class="btn ghost" data-act="openClass" data-id="${nxt.id}">Siguiente clase →</button>`:''}<button class="btn ghost" data-act="close">Cerrar</button></div>
 <form class="composer" style="padding:0;border:0" id="askForm"><input id="askIn" placeholder="¿Te quedó una duda? Pregúntale al equipo (+20 pts)" autocomplete="off" maxlength="2000"><button class="btn ghost">Preguntar</button></form></div></div>`);
 $('#askForm').onsubmit=async e=>{e.preventDefault();const v=$('#askIn').value.trim();if(v.length<3)return;try{const ok=await rpc('ask_question',{p_class:id,p_body:v});$('#askIn').value='';$('#askIn').value='';await afterAuto(ok?'+20 pts · Pregunta enviada al equipo':'Pregunta enviada al equipo')}catch(er){toast(errMsg(er))}};
 if(!w&&ytId(c.video_url))ytWatch(document.querySelector('#modal iframe'),async()=>{setProg(id,100);try{const ok=await rpc('mark_class_viewed',{p_class:id});const h=$('#watchHint');if(h)h.outerHTML='<span class="watched">✓ Clase completa</span>';await afterAuto(ok?'+50 pts · Clase completa':'')}catch(e){}},pc=>setProg(id,pc))}
const getProg=id=>+local.get('cp_'+id,0)||0;
function setProg(id,pc){if(pc>getProg(id))local.set('cp_'+id,pc)}

let CALC=null;
async function calcDefaults(){if(!CALC)CALC=await q(sb.from('calc_defaults').select('*').order('country'));return CALC}
function calcRun(v){const N=100,ent=N*v.effectiveness/100,devs=N-ent,ingreso=ent*v.price,prod=ent*v.cost,flete=N*v.shipping+devs*v.return_shipping,ads=N*v.cpa,rec=ingreso*v.collection_fee/100,extra=N*(v.extra||0),gan=ingreso-prod-flete-ads-rec-extra;
 return{ent,devs,ingreso,prod,flete,ads,rec,extra,gan,perEnt:ent?gan/ent:0,margen:ingreso?gan/ingreso*100:0,pe:ent?(prod+flete+ads+extra)/(ent*(1-v.collection_fee/100)):0,cpaMax:(ingreso-prod-flete-rec-extra)/N}}
R.productos=async()=>{const [cd,pcs]=await Promise.all([calcDefaults(),loadCountries()]),byC=Object.fromEntries(cd.map(c=>[c.country,c]));const f=local.get('pp','Todos');let qy=sb.from('products').select('*').order('published_at',{ascending:false}).limit(60);if(f!=='Todos')qy=qy.eq('country',f);const list=await q(qy);
 $('#view').innerHTML=await top('Productos de la semana','Productos ganadores verificados por el equipo')+`
 <div class="chips">${['Todos',...pcs.map(c=>c.name)].map(n=>`<button class="${n===f?'on':''}" data-act="pp" data-id="${esc(n)}">${n==='Todos'?'Todos':flagImg(n)+esc(n)}</button>`).join('')}</div>
 ${list.length?`<div class="grid">${list.map(p=>{const hasC=!!byC[p.country],c=byC[p.country]||moneyOf(p.country),r=hasC?calcRun({...c,price:+p.price,cost:+p.cost}):null,img=safeUrl(p.image_url),dl=safeUrl(p.dropi_url),cr=safeUrl(p.creatives_url);
 return `<div class="prod"><div class="img"><span class="tag pill hot">✓ VERIFICADO</span>${img?`<img src="${esc(img)}" alt="" style="width:100%;height:100%;object-fit:cover">`:'📦'}</div><div class="body">
 <div class="meta"><span class="pill">${flagImg(p.country)}${esc(p.country)}</span>${p.category?`<span class="pill">${esc(p.category)}</span>`:''}<span>${esc(p.week_label||'')}</span></div><h4 style="margin:0;font-family:var(--display);font-size:18px">${esc(p.name)}</h4>
 <div class="nums3"><div><b>${fmtMoney(p.price,c)}</b><small>venta</small></div><div><b>${fmtMoney(p.cost,c)}</b><small>costo</small></div><div>${r?`<b style="color:${r.margen>=0?'var(--teal)':'var(--coral)'}">${r.margen.toFixed(0)}%</b>`:'<b>—</b>'}<small>margen est.</small></div></div>
 ${p.why?`<p class="meta" style="margin:0"><b style="color:var(--fg)">Por qué es ganador:</b> ${esc(p.why)}</p>`:''}
 <div style="display:flex;gap:8px;flex-wrap:wrap"><button class="btn" data-act="toCalc" data-id="${p.id}">Calcular rentabilidad</button>${dl?`<a class="btn ghost" style="text-decoration:none" href="${esc(dl)}" target="_blank" rel="noopener">Ver en Dropi</a>`:''}${cr?`<a class="btn ghost" style="text-decoration:none" href="${esc(cr)}" target="_blank" rel="noopener">Creativos</a>`:''}</div></div></div>`}).join('')}</div>`:empty('Todavía no hay productos de la semana','El equipo los publica desde el panel de admins.')}`};
const CG=[['Tu producto',[['price','¿A cuánto lo vendes?','El precio que paga tu cliente'],['cost','¿Cuánto te cuesta?','Lo que le pagas al proveedor en Dropi']]],
 ['El envío',[['shipping','Flete de envío','Lo que cobra la transportadora por llevarlo'],['return_shipping','Flete de devolución','Lo que pagas si el cliente no lo recibe'],['effectiveness','Efectividad de entrega (%)','De cada 100 pedidos, cuántos se entregan']]],
 ['Publicidad y otros',[['cpa','Publicidad por pedido (CPA)','Lo que gastas en anuncios para conseguir 1 pedido'],['collection_fee','Comisión de recaudo (%)','Lo que cobra la transportadora por recibir el dinero'],['extra','Otros costos por pedido','Empaque, llamadas de confirmación, etc.']]]];
const CF=CG.flatMap(g=>g[1].map(([k,l])=>[k,l]));
function verdict(r){return r.margen>=20?['ok','✅ ¡Producto rentable! Tiene margen sano para escalar.']:r.margen>=8?['mid','⚠️ Ganas poco. Baja la publicidad por pedido o mejora la efectividad antes de escalar.']:['bad','❌ Así pierdes dinero. Sube el precio, baja costos o mejora la efectividad.']}
function calcOut(r,c){const fm=n=>fmtMoney(n,c),ver=verdict(r);return `<div class="verdict ${ver[0]}">${ver[1]}</div>
 <div><div class="eyebrow">Ganas por cada pedido entregado</div><div class="bigres ${r.gan>=0?'pos':'neg'}">${fm(r.perEnt)}</div></div>
 <p class="calcstory">De cada <b>100 pedidos</b> que envías, <b class="num">${Math.round(r.ent)}</b> llegan y <b class="num">${Math.round(r.devs)}</b> se devuelven. Al final te quedan <b class="${r.gan>=0?'pos':'neg'}">${fm(r.gan)}</b>.</p>
 <div class="nums3"><div><b>${fm(r.gan)}</b><small>por 100 pedidos</small></div><div><b>${r.margen.toFixed(1)}%</b><small>margen</small></div><div><b>${Math.round(r.ent)}</b><small>entregados</small></div></div>
 <details class="calcdet"><summary>Ver de dónde sale la cuenta</summary><div class="breakdown"><div><span>Te pagan (${Math.round(r.ent)} entregados)</span><b>${fm(r.ingreso)}</b></div><div><span>Costo de producto</span><b>−${fm(r.prod)}</b></div><div><span>Fletes (ida + ${Math.round(r.devs)} devoluciones)</span><b>−${fm(r.flete)}</b></div><div><span>Publicidad</span><b>−${fm(r.ads)}</b></div><div><span>Comisión de recaudo</span><b>−${fm(r.rec)}</b></div>${r.extra?`<div><span>Otros costos</span><b>−${fm(r.extra)}</b></div>`:''}</div></details>
 <div class="breakdown limits"><div><span>Precio mínimo para no perder</span><b>${fm(r.pe)}</b></div><div><span>Máximo que puedes pagar en publicidad por pedido</span><b>${fm(r.cpaMax)}</b></div></div>`}
R.calculadoras=async()=>{const cd=await calcDefaults();const pais=local.get('cp',ME.country&&cd.some(x=>x.country===ME.country)?ME.country:cd[0]?.country||'Colombia'),c=cd.find(x=>x.country===pais)||cd[0];const saved=local.get('calc_'+c.country,null),from=local.get('calcFrom',null);const v={};CF.forEach(([k])=>v[k]=+(saved&&saved[k]!=null?saved[k]:c[k]||0));
 $('#view').innerHTML=await top('Calculadora de ganancia','¿Gano o pierdo con este producto? Contra entrega, por país')+`
  <div class="chips">${cd.map(x=>`<button class="${x.country===c.country?'on':''}" data-act="cp" data-id="${esc(x.country)}">${flagImg(x.country)}${esc(x.country)}</button>`).join('')}</div>
 ${from&&saved?`<div class="demo-banner">📦 Cargado desde Productos ganadores: <b>${esc(from)}</b></div>`:''}
 <div class="calc"><form class="inputs" id="calcForm" onsubmit="return false">
 ${CG.map(([g,fs],gi)=>`<fieldset class="cgroup"><legend><i>${gi+1}</i>${g}${gi===0?` <span class="pill num">${esc(c.currency)}</span>`:''}</legend>${fs.map(([k,l,h])=>`<div class="field"><label for="c_${k}">${l}</label><input id="c_${k}" name="${k}" type="number" inputmode="decimal" step="any" min="0" value="${v[k]}"><small>${h}</small></div>`).join('')}</fieldset>`).join('')}
 <div><button type="button" class="btn ghost" data-act="calcReset">↺ Volver a los valores de ${esc(c.country)}</button></div></form>
 <div class="out" id="calcOut">${calcOut(calcRun(v),c)}</div></div>
 <p class="meta" style="margin:0">La cuenta se hace sobre 100 pedidos despachados: los devueltos pagan flete de ida y de vuelta, y la publicidad se paga por todos los pedidos. Los valores iniciales de cada país los define el equipo.</p>`;
 $('#calcForm').oninput=()=>{const f=$('#calcForm');CF.forEach(([k])=>{const x=parseFloat(f.elements[k].value);v[k]=isNaN(x)?0:x});local.set('calc_'+c.country,v);$('#calcOut').innerHTML=calcOut(calcRun(v),c)}};

function retoRow(r){const done=r.claimed,ready=r.progress>=r.goal;return `<div class="reto ${done?'done':''}"><div class="ico">${esc(r.icon||'⭐')}</div><div style="min-width:0"><b>${esc(r.title)}</b><div class="meta"><span class="num">${r.progress}/${r.goal}</span><span class="pill gold num">+${r.xp} pts</span></div><div class="bar"><i style="width:${r.progress/r.goal*100}%"></i></div></div>
 ${done?'<span class="watched">✓ Cobrado</span>':ready?`<button class="btn teal" data-act="claim" data-id="${r.id}">Cobrar</button>`:r.kind==='manual'?`<button class="btn ghost" data-act="markDone" data-id="${r.id}">Ya lo hice</button>`:'<span class="meta">En progreso</span>'}</div>`}
R.retos=async()=>{const [ch,cn]=await Promise.all([rpc('my_challenges'),counts()]);$('#view').innerHTML=await top('Retos','Cumple retos y gana puntos')+`<div class="list">${ch.map(retoRow).join('')||empty('No hay retos activos','Pronto llegan nuevos.')}</div><div class="section-title"><h3>Tus insignias</h3><span class="meta">${badgesWon(cn)} de 8 ganadas</span></div>${badges(cn)}`};

R.ranking=async()=>{const kind=local.get('rk','semanal');const b=await rpc('leaderboard',{p_period:kind});const [a,bb,c]=b;
 const pod=(r,p)=>r?`<div class="pod p${p}"><div class="pos">${p}</div>${av(r.name,r.avatar_url)}<div class="name">${esc(r.name)}</div><div class="num" style="color:var(--gold)">${Number(r.points).toLocaleString('es')} pts</div></div>`:`<div class="pod p${p}"><div class="pos">${p}</div><div class="meta">Libre</div></div>`;
 $('#view').innerHTML=await top('Ranking','Los que más participan en la comunidad')+`
 <div class="section-title"><div class="tabs"><button class="${kind==='semanal'?'on':''}" data-act="rk" data-id="semanal">Semanal</button><button class="${kind==='mensual'?'on':''}" data-act="rk" data-id="mensual">Mensual</button></div><span class="meta">${kind==='semanal'?'Se reinicia cada lunes':'Se reinicia el día 1 de cada mes'} · Premios: los define el equipo</span></div>
 ${b.length?`<div class="podium">${pod(bb,2)}${pod(a,1)}${pod(c,3)}</div><div class="rank-table">${b.slice(3).map(r=>`<div class="rrow ${r.user_id===ME.id?'you':''}"><span class="num">#${r.rank}</span><div class="who">${av(r.name,r.avatar_url,'sm')}<span>${esc(r.name)}${r.user_id===ME.id?' (tú)':''}</span></div><span class="num">${Number(r.points).toLocaleString('es')} pts</span><span></span></div>`).join('')}</div>`:empty('Todavía nadie tiene puntos en este periodo','Mira una clase o abre el cofre y serás el primero.')}
 <p class="meta">Cómo se ganan puntos (todos se dan solos o los valida el equipo): ver una clase completa +50 · asistir a la clase en vivo +100 · cada pregunta +20 · pasos de la ruta +30 · retos +60 a +200 · logro aprobado +150 · Dropi por país +20 · racha diaria +10 por día que entras y +50 cada 7 días seguidos.</p>`};

R.logros=async()=>{const list=await rpc('approved_achievements');
 $('#view').innerHTML=await top('Muro de logros','Celebra cada venta con la comunidad')+`
 <form class="post" id="postForm"><b>Comparte tu logro</b><div class="form-grid"><div class="field"><label for="lgT">Tipo</label><select id="lgT"><option>Primera venta</option><option>Récord del mes</option><option>Tienda publicada</option><option>Primera campaña</option></select></div><div class="field" style="grid-column:1/-1"><label for="lgX">Cuéntanos</label><textarea id="lgX" rows="2" maxlength="1000" placeholder="Ej: ¡Hoy hice mi primera venta contra entrega!"></textarea></div></div><div><button class="btn">Publicar logro · +150 pts</button> <span class="meta">El equipo lo aprueba antes de que sume puntos.</span></div></form>
 <div class="list">${list.map(p=>{const txt=(p.mine?'Logré: ':p.author+' logró: ')+p.type+' 🔥 '+p.body+' — Comunidad Leyendas Ecom';return `<div class="post"><div class="who">${av(p.author,p.avatar_url)}<div style="flex:1;min-width:0"><b>${esc(p.author)}${p.mine?' (tú)':''}</b> <span class="meta">${esc(p.country||'')}</span><div class="meta">${new Date(p.created_at).toLocaleDateString('es',{day:'numeric',month:'short'})} · <span class="pill gold">${esc(p.type)}</span>${p.status==='pending'?' <span class="pill">Pendiente de aprobación</span>':p.status==='rejected'?' <span class="pill">No aprobado</span>':''}</div></div></div><p style="margin:0">${esc(p.body)}</p>
 ${p.status==='approved'?`<div class="actions"><button data-act="fire" data-id="${p.id}" ${p.fired?'disabled style="border-color:var(--gold)"':''}>🔥 <span class="num">${p.fires}</span></button><a href="https://wa.me/?text=${encodeURIComponent(txt)}" target="_blank" rel="noopener">Compartir en WhatsApp</a><button data-act="story" data-id="${p.id}">Historia de Instagram</button></div>`:''}</div>`}).join('')||empty('Aún no hay logros publicados','Sé el primero en contar tu venta.')}</div>`;
 window.__ACH=Object.fromEntries(list.map(p=>[p.id,p]));
 $('#postForm').onsubmit=async e=>{e.preventDefault();const x=$('#lgX').value.trim();if(x.length<3){toast('Cuéntanos tu logro');return}try{await q(sb.from('achievements').insert({user_id:ME.id,type:$('#lgT').value,body:x}));toast('Enviado al equipo para aprobar');route()}catch(er){toast(errMsg(er))}}};
function story(p){const txt=(p.mine?'Logré: ':p.author+' logró: ')+p.type+' 🔥 Comunidad Leyendas Ecom @leyendas_ecom';
 modal(`<div class="box" role="dialog" aria-label="Historia"><div class="body"><div class="story" id="storyCard"><img src="${LOGO}" alt="" width="90" height="90" style="border-radius:16px"><span class="pill hot">${esc(p.type.toUpperCase())}</span><div class="big">${esc(p.body.slice(0,90))}</div><div class="meta">${esc(p.author)} · @leyendas_ecom</div></div>
 <p class="meta" style="margin:0">Toca "Compartir" en tu celular para enviarlo a Instagram, o toma captura de la tarjeta y súbela a tu historia mencionando a @leyendas_ecom.</p><div style="display:flex;gap:8px;flex-wrap:wrap"><button class="btn" id="shareBtn">Compartir</button><button class="btn ghost" id="copyBtn">Copiar texto</button><button class="btn ghost" data-act="close">Cerrar</button></div></div></div>`);
 $('#copyBtn').onclick=()=>copy(txt);$('#shareBtn').onclick=async()=>{if(navigator.share){try{await navigator.share({text:txt})}catch(e){}}else{copy(txt);toast('Texto copiado. Pégalo en tu historia.')}}}
function copy(t){try{navigator.clipboard.writeText(t).then(()=>toast('Copiado'),()=>toast(t))}catch(e){toast(t)}}

R.reconocimientos=async()=>{const tiers=await q(sb.from('recognition_tiers').select('*').order('amount'));
 const f=+ME.revenue||0,nx=tiers.find(r=>r.amount>f&&r.kind!=='soon');
 $('#view').innerHTML=await top('Reconocimientos','Merch y placas por facturación')+`
 <div class="levelcard"><div class="eyebrow">Tu facturación validada</div><h3 class="num">${usd(f)}</h3>${nx?`<div class="bar"><i style="width:${Math.min(100,f/nx.amount*100)}%"></i></div><div class="meta">Te faltan <b class="num" style="color:var(--fg)">${usd(nx.amount-f)}</b> para ${esc(nx.name)}</div>`:''}

 <div class="meta">Tu facturación la actualiza el equipo de Leyendas con tus datos de Dropi. Si crees que falta algo, escríbenos en Mensajes.</div></div>
 <div class="list" style="gap:16px">${tiers.map(r=>{const got=f>=r.amount&&r.kind!=='soon',img=safeUrl(r.image_url);return `<div class="tier ${got?'got':''} ${r.kind==='soon'?'soon':''}"><div class="merch">${img?`<img src="${esc(img)}" alt="${esc(r.name)}" style="width:100%;height:100%;object-fit:cover">`:r.kind==='merch'?'<div class="items">👕🥤🧢</div>':r.kind==='plaque'?`<div class="plaque"><div><small>LEYENDAS ECOM</small><b>${short(+r.amount)}</b><small>FACTURADOS</small></div></div>`:'<div class="items" style="font-size:54px">🎁</div>'}</div>
 <div style="display:grid;gap:8px;min-width:0"><div class="amount">${usd(r.amount)}</div><h3 style="font-size:22px">${esc(r.name)}</h3><div class="meta"><span class="pill gold">${esc(r.caption||'')}</span>${got?'<span class="pill teal">✓ Lo conseguiste</span>':''}</div><p class="story-txt">${esc(r.story||'')}</p></div></div>`}).join('')}</div>`;
};

function logoTile(name,color,url,link,big){const bg=/^#[0-9a-f]{3,8}$/i.test(color||'')?color:'#E63A3A',own=safeUrl(url),src=own||favicon(link);
 return `<div class="logo-tile ${big?'big':''} ${own?'own':src?'fav':''}" style="background:${bg}"><span>${esc(initials(name))}</span>${src?`<img src="${esc(src)}" alt="Logo de ${esc(name)}" loading="lazy" data-fb>`:''}</div>`}
R.herramientas=async()=>{const all=await q(sb.from('tools').select('*').order('position'));const cat=local.get('tc','Todas'),cats=['Todas',...new Set(all.map(t=>t.category).filter(Boolean))],list=all.filter(t=>cat==='Todas'||t.category===cat),n=c=>c==='Todas'?all.length:all.filter(t=>t.category===c).length;
 $('#view').innerHTML=await top('Herramientas','Bots, IA y apps con precio especial para miembros')+`
 <div class="chips">${cats.map(c=>`<button class="${c===cat?'on':''}" data-act="tc" data-id="${esc(c)}">${esc(c)} <span class="num">${n(c)}</span></button>`).join('')}</div>
 <div class="grid">${list.map(t=>{const u=safeUrl(t.link);return `<article class="tool"><header>${logoTile(t.name,t.color,t.logo_url,t.website||t.link,true)}<div style="min-width:0"><h4>${esc(t.name)}</h4>${t.category?`<span class="pill">${esc(t.category)}</span>`:''}</div></header>
 <div><div class="eyebrow">Para qué sirve</div><p>${esc(t.description||'')}</p></div>
 ${t.code?`<div class="code"><div><small>Tu código</small><code>${esc(t.code)}</code></div><button class="btn ghost sm" data-act="copy" data-id="${esc(t.code)}">Copiar</button></div>`:'<div class="code"><div><small>Descuento</small><b style="color:var(--teal)">Se aplica solo con el botón</b></div></div>'}
 ${u?`<a class="btn ghost" href="${esc(u)}" target="_blank" rel="noopener">Ir a ${esc(t.name)} ↗</a>`:''}</article>`}).join('')||empty('No hay herramientas en esta categoría','Prueba con otra.')}</div>
 ${safeUrl(SET.drive_url)?`<div class="section-title"><h3>Material de la comunidad</h3></div><div class="social"><div class="info"><b>📁 Clases, logística y proveedores</b><div class="meta">Se pide acceso con el correo registrado en Dropi.</div></div><a class="btn ghost" href="${esc(SET.drive_url)}" target="_blank" rel="noopener">Abrir carpeta ↗</a></div>`:''}`};
const HOWTO_WH=['Escríbele a la bodega por WhatsApp con el botón de abajo','Diles que eres miembro de Leyendas Ecom','Pide los beneficios de la alianza y empieza a despachar'];
R.bodegas=async()=>{const [countries,all]=await Promise.all([loadCountries(),q(sb.from('warehouses').select('*').order('name'))]);const cur=local.get('bp',ME.country||'Colombia'),list=all.filter(b=>b.country===cur),cnt=p=>all.filter(b=>b.country===p).length;const cf=countries.find(c=>c.name===cur);
 $('#view').innerHTML=await top('Bodegas aliadas','Bodegas con beneficios para miembros en cada país')+`
 <div class="eyebrow">1 · Elige tu país</div>
 <div class="chips">${countries.map(p=>`<button class="${p.name===cur?'on':''} ${cnt(p.name)?'':'dim'}" data-act="bp" data-id="${esc(p.name)}">${flagImg(p.name)}${esc(p.name)}${cnt(p.name)?` <span class="num">${cnt(p.name)}</span>`:''}</button>`).join('')}</div>
 <div class="eyebrow">2 · Escoge tu bodega ${cf?'en '+flagImg(cur)+esc(cur):''}</div>
 ${list.length?`<div class="grid">${list.map(b=>{const wa=String(b.whatsapp||'').replace(/\D/g,''),steps=String(b.how_to||'').split('\n').map(s=>s.trim()).filter(Boolean);return `<article class="tool wh2"><header>${logoTile(b.name,b.color,b.logo_url,b.website,true)}<div style="min-width:0"><h4>${esc(b.name)}</h4><div class="meta">${flagImg(b.country)}${esc([b.city,b.country].filter(Boolean).join(', '))}</div></div></header>
 ${(b.benefits||[]).length?`<div><div class="eyebrow">Lo que te dan por ser miembro</div><ul class="ticks">${b.benefits.map(x=>`<li>${esc(x)}</li>`).join('')}</ul></div>`:''}
 <div class="howto"><div class="eyebrow">Cómo pedir tu beneficio</div><ol>${(steps.length?steps:HOWTO_WH).map(x=>`<li>${esc(x)}</li>`).join('')}</ol></div>
 <div class="row">${wa?`<a class="btn teal" href="https://wa.me/${wa}?text=${encodeURIComponent('Hola, soy de la comunidad Leyendas Ecom y quiero solicitar los beneficios de la alianza.')}" target="_blank" rel="noopener">💬 Escribir por WhatsApp</a>`:''}${b.email?`<a class="btn ghost" href="mailto:${esc(b.email)}">✉️ Correo</a>`:''}</div>
 ${b.whatsapp||b.email?`<div class="meta contactline">${b.whatsapp?`<span class="num">${esc(b.whatsapp)}</span>`:''}${b.email?`<span>${esc(b.email)}</span>`:''}</div>`:''}</article>`}).join('')}</div>`
 :empty(`Aún no hay bodegas aliadas en ${esc(cur)}`,'Estamos cerrando alianzas. Si conoces una bodega, recomiéndala al equipo.','<a class="btn ghost" href="#mensajes">Recomendar una bodega</a>')}`};

R.mensajes=async()=>{const msgs=await rpc('message_authors',{p_member:ME.id});await sb.from('messages').update({read_by_member:true}).eq('member_id',ME.id).eq('read_by_member',false);UNREAD=0;renderNav();
 $('#view').innerHTML=await top('Mensajes','Escríbele directo al equipo')+chatBox(msgs,'Equipo Leyendas Ecom','Sergio y los administradores · responden en el día',true);
 bindChat(ME.id)};
function chatBox(msgs,title,sub,quick){return `<div class="chat"><header><img src="${LOGO}" alt="" width="40" height="40" style="border-radius:50%"><div><b>${esc(title)}</b><div class="meta"><span class="online"></span> ${esc(sub)}</div></div></header>
 <div class="msgs" id="msgs">${msgs.length?msgs.map(m=>`<div class="msg ${m.mine?'mine':'theirs'}">${m.mine?'':`<span class="mwho">${av(m.author,m.avatar_url,'xs')}<b>${esc(m.author)}</b></span>`}${esc(m.body)}<time>${new Date(m.created_at).toLocaleString('es',{day:'numeric',month:'short',hour:'numeric',minute:'2-digit'})}</time></div>`).join(''):'<div class="meta" style="text-align:center;padding:30px">Escribe tu primer mensaje. El equipo te responde aquí.</div>'}</div>
 <div>${quick?`<div class="quick">${['Mi meta del mes es...','¿Me revisan mi tienda?','Tengo una duda con mis anuncios'].map(t=>`<button type="button" data-act="fill" data-id="${t}">${t}</button>`).join('')}</div>`:''}<form class="composer" id="composer"><input id="msgIn" placeholder="Escribe tu mensaje..." autocomplete="off" maxlength="4000"><button class="btn">Enviar</button></form></div></div>`}
let chatSub=null;
function bindChat(member){const box=$('#msgs');box.scrollTop=box.scrollHeight;
 $('#composer').onsubmit=async e=>{e.preventDefault();const v=$('#msgIn').value.trim();if(!v)return;$('#msgIn').value='';try{await q(sb.from('messages').insert({member_id:member,sender_id:ME.id,body:v}));await refreshChat(member);if(member===ME.id)afterAuto('')}catch(er){toast(errMsg(er))}};
 if(chatSub)sb.removeChannel(chatSub);chatSub=sb.channel('chat_'+member).on('postgres_changes',{event:'INSERT',schema:'public',table:'messages',filter:'member_id=eq.'+member},()=>refreshChat(member)).subscribe()}
async function refreshChat(member){const msgs=await rpc('message_authors',{p_member:member});const box=$('#msgs');if(!box)return;const tmp=document.createElement('div');tmp.innerHTML=chatBox(msgs,'','',false);box.innerHTML=tmp.querySelector('#msgs').innerHTML;box.scrollTop=box.scrollHeight}

R.comunidad=async()=>{const [countries,nets,mine,dro]=await Promise.all([loadCountries(),q(sb.from('social_networks').select('*').order('position')),q(sb.from('social_follows').select('*').eq('user_id',ME.id)),q(sb.from('dropi_signups').select('country,status').eq('user_id',ME.id)).catch(()=>[])]);const dst=Object.fromEntries(dro.map(d=>[d.country,d.status]));const st=Object.fromEntries(mine.map(m=>[m.network,m.status]));
 $('#view').innerHTML=await top('Comunidad','Grupo, Dropi por país y redes')+`
 <div class="live" style="background:rgba(61,214,140,.08);border-color:rgba(61,214,140,.4)"><div class="info"><b style="font-size:17px">Grupo de WhatsApp de Leyendas Ecom</b><div class="meta">Te ayudamos gratis${ME.country?' · Tu país: '+flagImg(ME.country)+esc(ME.country):''}</div></div>${safeUrl(SET.whatsapp_url)?`<a class="btn teal" style="text-decoration:none" href="${esc(SET.whatsapp_url)}" target="_blank" rel="noopener">Unirme al grupo</a>`:''}</div>
 <div class="section-title"><h3>Dropi en tu país</h3><span class="meta">Regístrate y vende gratis</span></div>
 <div class="panel dropinfo"><b>Gana +20 pts por cada país donde abras tu Dropi con la comunidad</b><ol><li>Toca <b>Registrarme</b> en el país donde aún no tienes cuenta.</li><li>Crea tu cuenta desde ese link.</li><li>Vuelve aquí, toca <b>Ya me registré</b> y escribe el correo que usaste. El equipo lo valida y te da los puntos.</li></ol></div>
 <div class="grid">${countries.map(p=>{const st=dst[p.name];return `<div class="country dropi"><span class="flag">${flagImg(p.name,'lg')||esc(p.flag)}</span><div class="info"><b>${esc(p.name)}</b><span class="meta">${st==='approved'?'<span class="watched">✓ Validado · +20 pts</span>':st==='pending'?'En revisión del equipo':st==='rejected'?'No lo encontramos, revisa el correo':'Dropi '+esc(p.name)}</span></div><div class="dbtns">${st==='approved'||st==='pending'?'':`${safeUrl(p.dropi_url)?`<a class="btn sm" style="text-decoration:none" href="${esc(p.dropi_url)}" target="_blank" rel="noopener">Registrarme</a>`:''}<button class="btn ghost sm" data-act="dropiClaim" data-id="${esc(p.name)}">Ya me registré · +20</button>`}</div></div>`}).join('')}</div>
 <div class="section-title"><h3>Síguenos y gana puntos</h3></div>
 <div class="list">${nets.map(r=>{const s=st[r.key];return `<div class="social"><div class="info"><b>${esc(r.name)}</b><div class="meta">${esc(r.description||'')}</div></div>${s==='approved'?`<span class="watched">✓ Validado · +${r.xp} pts</span>`:s==='pending'?'<span class="pill">En revisión del equipo</span>':`${safeUrl(r.link)?`<a class="btn ghost" style="text-decoration:none" href="${esc(r.link)}" target="_blank" rel="noopener">Seguir</a>`:''}<input id="u_${esc(r.key)}" placeholder="Tu usuario" style="background:var(--ink);border:1px solid var(--line);border-radius:10px;padding:9px 12px;width:150px"><button class="btn" data-act="follow" data-id="${esc(r.key)}">Ya lo sigo · +${r.xp}</button>`}</div>`}).join('')}</div>
 <p class="meta" style="margin:0">Instagram y YouTube no dejan comprobar seguidores automáticamente. Escribes tu usuario y un admin lo revisa antes de dar los puntos.</p>`};

/* ---------- admin ---------- */
const field=(id,label,attrs='',full)=>`<div class="field" ${full?'style="grid-column:1/-1"':''}><label for="${id}">${label}</label><input id="${id}" ${attrs}></div>`;
const val=id=>($('#'+id)?.value||'').trim();
R.admin=async()=>{if(!STAFF()){location.hash='inicio';return}
 const [d,p,inbox,cd,countries,pdro]=await Promise.all([rpc('admin_dashboard'),rpc('admin_pending'),rpc('admin_inbox'),calcDefaults(),loadCountries(),rpc('admin_pending_dropi').catch(()=>[])]);const tab=local.get('atab','resumen');
 const T=[['resumen','📊 Resumen'],['aprobar','✅ Por aprobar'],['mensajes','💬 Mensajes'],['contenido','➕ Publicar'],['miembros','👥 Correos'],['ajustes','⚙️ Ajustes']];
 const pc=p.achievements.length+p.follows.length+p.revenue.length+(pdro||[]).length;
 let body='';
 if(tab==='resumen'){const mx=Math.max(1,...d.sessions.map(s=>s.attendees));body=`<div class="kpis"><div class="kpi"><span class="eyebrow">Correos autorizados</span><b>${d.allowed}</b></div><div class="kpi"><span class="eyebrow">Miembros que ya entraron</span><b>${d.members}</b></div><div class="kpi"><span class="eyebrow">Activos 7 días</span><b style="color:var(--teal)">${d.active7}</b></div><div class="kpi"><span class="eyebrow">Inactivos +14 días</span><b style="color:var(--coral)">${d.inactive14}</b></div></div>
  <div class="leader"><div class="section-title"><h3>Asistencia a las clases en vivo</h3></div>${d.sessions.length?`<div class="bars">${d.sessions.slice().reverse().map(s=>`<div><span class="num">${s.attendees}</span><i style="height:${s.attendees/mx*100}%"></i>${new Date(s.starts_at).toLocaleDateString('es',{day:'numeric',month:'short'})}</div>`).join('')}</div>`:'<p class="meta">Aún no hay clases pasadas.</p>'}</div>
  <div class="leader"><div class="section-title"><h3>Inactivos hace más de 14 días</h3></div>${d.inactive.length?`<div class="rank-table">${d.inactive.map(r=>`<div class="rrow" style="grid-template-columns:1fr auto"><div style="min-width:0"><b>${esc(r.name||r.email)}</b><div class="meta">${esc(r.email)} ${esc(r.country||'')}</div></div><span class="meta">${new Date(r.last_seen).toLocaleDateString('es')}</span></div>`).join('')}</div>`:'<p class="meta">Nadie está inactivo. 🎉</p>'}</div>`}
 if(tab==='aprobar'){const row=(t,s,kind,id)=>`<div class="rrow" style="grid-template-columns:1fr auto auto"><div style="min-width:0"><b>${esc(t)}</b><div class="meta">${s}</div></div><button class="btn teal" style="padding:6px 12px" data-act="review" data-kind="${kind}" data-id="${id}" data-ok="1">Aprobar</button><button class="btn ghost" style="padding:6px 12px" data-act="review" data-kind="${kind}" data-id="${id}" data-ok="0">Rechazar</button></div>`;
  body=`<div class="leader"><div class="section-title"><h3>Logros</h3><span class="meta">+150 pts al aprobar</span></div><div class="rank-table">${p.achievements.map(a=>row(a.name||a.email,esc(a.type+': '+a.body),'achievement',a.id)).join('')||'<p class="meta" style="padding:10px">Nada pendiente.</p>'}</div></div>
  <div class="leader"><div class="section-title"><h3>Cuentas de Dropi por país</h3><span class="meta">Busca el correo en Dropi de ese país · +20 pts al aprobar</span></div><div class="rank-table">${(pdro||[]).map(x=>row(x.name||x.member_email,flagImg(x.country)+esc(x.country+' · correo en Dropi: '+x.email),'dropi',x.id)).join('')||'<p class="meta" style="padding:10px">Nada pendiente.</p>'}</div></div>
  <div class="leader"><div class="section-title"><h3>Seguidores en redes</h3><span class="meta">Revisa que el usuario siga la cuenta</span></div><div class="rank-table">${p.follows.map(f=>row(f.name||f.email,esc(f.network+' · usuario: '+f.username),'follow',f.id)).join('')||'<p class="meta" style="padding:10px">Nada pendiente.</p>'}</div></div>
  <div class="leader"><div class="section-title"><h3>Facturación reportada</h3><span class="meta">Al aprobar se actualizan sus reconocimientos</span></div><div class="rank-table">${p.revenue.map(r=>row(r.name||r.email,usd(r.amount)+(safeUrl(r.proof_url)?` · <a href="${esc(r.proof_url)}" target="_blank" rel="noopener">ver captura</a>`:''),'revenue',r.id)).join('')||'<p class="meta" style="padding:10px">Nada pendiente.</p>'}</div></div>`}
 if(tab==='mensajes'){body=`<div class="leader"><div class="section-title"><h3>Bandeja compartida</h3><span class="meta">Todos los admins la ven</span></div><div class="rank-table">${inbox.sort((a,b)=>new Date(b.last_at)-new Date(a.last_at)).map(m=>`<div class="rrow" style="grid-template-columns:1fr auto;cursor:pointer" data-act="openConv" data-id="${m.member_id}" data-name="${esc(m.name||m.email)}"><div style="min-width:0"><b>${esc(m.name||m.email)}</b><div class="meta" style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${esc(m.last_body)}</div></div><span class="pill ${m.last_from_member?'hot':'teal'}">${m.last_from_member?'Por responder':'Respondido'}</span></div>`).join('')||'<p class="meta" style="padding:10px">Aún no hay mensajes.</p>'}</div></div><div id="convBox"></div>`}
 if(tab==='contenido'){var mods=await q(sb.from('route_modules').select('*').order('position')),CLO=await classOpts();const sessions=await q(sb.from('live_sessions').select('*').gte('starts_at',new Date(Date.now()-3*3600e3).toISOString()).order('starts_at').limit(8));
  body=`<div class="leader"><div class="section-title"><h3>📅 Clases en vivo (martes y jueves)</h3><span class="meta">Pon el link de Meet o Zoom de cada clase</span></div><div class="list">${sessions.map(s=>`<div class="social"><div class="info"><b>${esc(s.title)}</b><div class="meta">${new Date(s.starts_at).toLocaleString('es',{weekday:'long',day:'numeric',month:'short',hour:'numeric',minute:'2-digit',timeZone:TZ})}</div></div><input id="meet_${s.id}" value="${esc(s.meet_url||'')}" placeholder="https://meet.google.com/..." style="background:var(--ink);border:1px solid var(--line);border-radius:10px;padding:9px 12px;flex:1;min-width:200px"><button class="btn" data-act="saveMeet" data-id="${s.id}">Guardar</button></div>`).join('')}</div>
   <div class="form-grid">${field('lsT','Nueva clase en vivo','placeholder="Título"')}${field('lsD','Fecha y hora (Colombia)','type="datetime-local"')}${field('lsU','Link','placeholder="https://"')}</div><div><button class="btn ghost" data-act="addLive">Programar clase</button></div></div>
  <div class="leader"><div class="section-title"><h3>🎬 Publicar clase grabada</h3><span class="meta">Se reproduce dentro de la herramienta, sin descargar nada</span></div>
   <div class="drop" id="ytDrop"><div class="em">▶️</div><b>Arrastra aquí el video de YouTube o pega el link</b><small>En YouTube toca Compartir → Copiar y pégalo aquí. También puedes arrastrar la miniatura del video desde otra pestaña. Súbelo a YouTube como <b>No listado</b> para que solo lo vean los miembros.</small><input id="clV" placeholder="https://youtu.be/..." aria-label="Link del video"></div>
   <div id="ytPrev"></div>
   <div class="form-grid">${field('clT','Título de la clase')}${field('clC','Categoría','placeholder="Publicidad, Tienda, Producto…" list="catList"')}<datalist id="catList">${['Empieza aquí','Producto','Tienda','Publicidad','Logística','Mentalidad'].map(c=>`<option>${c}</option>`).join('')}</datalist>${field('clD','Duración','placeholder="45 min"')}<div class="field" style="grid-column:1/-1"><label for="clX">Descripción corta (opcional)</label><textarea id="clX" rows="2" placeholder="Qué va a aprender el miembro en esta clase"></textarea></div></div>
   <div class="field"><label>Portada de la clase</label><div class="covopts"><label class="covopt"><input type="radio" name="cv" value="yt" checked><img id="cvYt" alt="" data-fb><span><b>Usar la miniatura de YouTube</b><small>Sale sola. Si le pusiste portada personalizada en YouTube, se usa esa.</small></span></label><label class="covopt"><input type="radio" name="cv" value="own"><span class="em">🖼️</span><span><b>Subir mi propia portada</b><small>1280 × 720 px (16:9), JPG o PNG, menos de 2 MB.</small></span></label></div>
   <div id="cvOwn" hidden>${imgPicker('clI','','Tu portada','Tip: en Canva busca la plantilla “Miniatura de YouTube”, que ya viene en 1280 × 720.')}</div></div>
   <div><button class="btn" data-act="addClass">Publicar clase</button></div>
   <details class="calcdet" style="border-top:1px solid var(--line);padding-top:12px"><summary>¿Tienes varios videos? Súbelos todos de una vez</summary><div class="form-grid"><div class="field" style="grid-column:1/-1"><label for="clM">Pega los links de YouTube, uno por línea</label><textarea id="clM" rows="5" placeholder="https://youtu.be/...&#10;https://youtu.be/..."></textarea></div>${field('clMC','Categoría para todos','placeholder="Publicidad" list="catList"')}</div><p class="meta" style="margin:0">El título se toma de YouTube y la portada es la miniatura del video. Después puedes cambiar cualquier cosa en “Editar”.</p><div><button class="btn ghost" data-act="addMany">Publicar todos</button></div></details></div>
  <div class="leader"><div class="section-title"><h3>📦 Producto de la semana</h3></div><div class="form-grid">${field('pN','Producto')}<div class="field"><label for="pP">País</label><select id="pP">${countries.map(c=>`<option>${esc(c.name)}</option>`).join('')}</select></div>${field('pV','Precio de venta','type="number" step="any"')}${field('pC','Costo proveedor','type="number" step="any"')}${field('pK','Categoría')}${field('pW','Semana','placeholder="Semana 49"')}${field('pL','Link en Dropi','placeholder="https://"')}${field('pR','Link de creativos','placeholder="https://"')}${imgPicker('pI','','Foto del producto','Cuadrada o 4:3, JPG o PNG.')}${field('pY','Por qué es ganador','',true)}</div><div><button class="btn" data-act="addProd">Publicar producto</button></div></div>
  <div class="leader"><div class="section-title"><h3>🔔 Evento</h3><span class="meta">Le aparece a todos como notificación al entrar</span></div><div class="form-grid">${field('evT','Evento','placeholder="Encuentro presencial en Cali"')}<div class="field"><label for="evK">Tipo</label><select id="evK"><option>Presencial</option><option>Reto</option><option>Virtual</option><option>Anuncio</option></select></div>${field('evL','Lugar')}${field('evF','Fecha','type="date"')}${field('evD','Descripción','',true)}</div><div><button class="btn" data-act="addEvent">Publicar evento</button></div></div>
  <div class="leader"><div class="section-title"><h3>🏭 Bodega aliada</h3></div><div class="form-grid">${field('bN','Nombre')}<div class="field"><label for="bP">País</label><select id="bP">${countries.map(c=>`<option>${esc(c.name)}</option>`).join('')}</select></div>${field('bC','Ciudad')}${field('bW','WhatsApp','placeholder="+57 ..."')}${field('bM','Correo')}${imgPicker('bL','','Logo de la bodega','Cuadrado, 512 × 512 px, PNG o JPG.')}<div class="field" style="grid-column:1/-1"><label for="bB">Beneficios (uno por línea)</label><textarea id="bB" rows="3" placeholder="Primer mes de almacenamiento gratis&#10;Despacho el mismo día"></textarea></div><div class="field" style="grid-column:1/-1"><label for="bH">Cómo pedir el beneficio (opcional, un paso por línea)</label><textarea id="bH" rows="2" placeholder="Si lo dejas vacío, mostramos 3 pasos generales"></textarea></div></div><div><button class="btn" data-act="addWh">Agregar bodega</button></div></div>
  <div class="leader"><div class="section-title"><h3>🧰 Herramienta</h3></div><div class="form-grid">${field('tN','Nombre')}<div class="field"><label for="tC">Categoría</label><select id="tC"><option>Bots</option><option>IA</option><option>Productos</option><option>Tienda</option></select></div>${field('tK','Código de descuento')}${field('tL','Link','placeholder="https://"')}${field('tW','Página web (opcional)','placeholder="https://"')}${field('tD','Para qué sirve','',true)}${imgPicker('tI','','Logo de la herramienta','Cuadrado, 512 × 512 px. Si no subes logo, usamos el ícono de su página web.')}</div><div><button class="btn" data-act="addTool">Agregar herramienta</button></div></div>
  <div class="leader"><div class="section-title"><h3>📥 Cargar varias bodegas o herramientas a la vez</h3><span class="meta">Desde Excel o Google Sheets</span></div>
   <ol class="meta" style="margin:0;padding-left:20px;display:grid;gap:2px"><li>Descarga la plantilla y ábrela en Excel o Google Sheets.</li><li>Llena una fila por cada bodega o herramienta. El logo puede ser el link de una imagen o dejarlo vacío.</li><li>Selecciona toda la tabla (con los títulos), cópiala y pégala aquí abajo. También puedes subir el archivo CSV.</li></ol>
   <div class="row"><select id="imK" class="sel"><option value="warehouses">Bodegas</option><option value="tools">Herramientas</option></select><button class="btn ghost sm" data-act="tpl">⬇ Descargar plantilla</button><label class="btn ghost sm" for="imF" style="cursor:pointer">Subir CSV</label><input id="imF" type="file" accept=".csv,.txt,.tsv" hidden></div>
   <div class="field"><label for="imT">Pega aquí la tabla</label><textarea id="imT" rows="5" placeholder="Nombre	País	Ciudad	WhatsApp ..."></textarea></div><div id="imPrev" class="meta"></div><div><button class="btn" data-act="import">Cargar</button></div></div>
  <div class="leader"><div class="section-title"><h3>🧭 Ruta</h3><span class="meta">Agrega módulos y pasos. Cada paso puede llevar el video de una clase.</span></div>
   <div class="form-grid">${field('rmT','Nuevo módulo')}<div class="field"><label for="rmL">Nivel</label><select id="rmL"><option value="1">1 · Arranque</option><option value="2">2 · Primera venta</option><option value="3">3 · Escalar</option></select></div>${field('rmD','Descripción corta','',true)}</div><div><button class="btn ghost" data-act="addMod">Agregar módulo</button></div>
   <div class="form-grid" style="border-top:1px solid var(--line);padding-top:12px"><div class="field"><label for="rsM">Módulo</label><select id="rsM">${mods.map(m=>`<option value="${m.id}">${lvOf(m)} · ${esc(m.title)}</option>`).join('')}</select></div>${field('rsT','Título del paso')}<div class="field"><label for="rsC">Video de la clase (opcional)</label><select id="rsC">${CLO}</select></div>${field('rsD','Qué debe hacer el miembro','',true)}${field('rsB','Texto del botón (si no hay video)','placeholder="Ver herramientas"')}${field('rsU','A dónde lleva el botón','placeholder="#herramientas o https://..."')}</div><div><button class="btn ghost" data-act="addStep">Agregar paso</button></div></div>
  <div class="leader"><div class="section-title"><h3>🗂️ Editar o borrar contenido</h3><span class="meta">Cambia logos, portadas, links y textos</span></div><div id="manage" class="list"><button class="btn ghost" data-act="loadManage">Ver contenido publicado</button></div></div>`}
 if(tab==='miembros')body=`<div class="leader"><div class="section-title"><h3>Autorizar correos</h3><span class="meta">${d.allowed} autorizados</span></div><p class="meta" style="margin:0">Pega los correos (uno por línea o separados por coma) o sube un archivo CSV. Solo esos correos podrán entrar.</p><div class="field"><label for="bulk">Correos</label><textarea id="bulk" rows="6" placeholder="ana@gmail.com&#10;pedro@hotmail.com"></textarea></div><div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center"><button class="btn" data-act="bulk">Autorizar correos</button><label class="btn ghost" for="csv" style="cursor:pointer">Subir CSV</label><input id="csv" type="file" accept=".csv,.txt" hidden></div></div>
 <div class="leader"><div class="section-title"><h3>Registro de miembros</h3></div><p class="meta" style="margin:0">Descarga nombre, correo, país y WhatsApp de todos los que ya entraron. Se abre en Excel o Google Sheets.</p><div><button class="btn ghost" data-act="csvMembers">Descargar registro (CSV)</button></div></div>
 <div class="leader"><div class="section-title"><h3>Facturación de miembros</h3><span class="meta">La carga el equipo</span></div><p class="meta" style="margin:0">Escribe un miembro por línea: correo y facturación total en dólares, separados por coma. Ejemplo: ana@gmail.com, 52000. Reemplaza el valor que tenía.</p><div class="field"><label for="revBulk">Correo, facturación</label><textarea id="revBulk" rows="5" placeholder="ana@gmail.com, 52000&#10;pedro@hotmail.com, 120000"></textarea></div><div><button class="btn" data-act="setRevenue">Actualizar facturación</button></div></div>
 ${OWNER()?`<div class="leader danger"><div class="section-title"><h3>Quitar miembros</h3><span class="meta">Para quien se sale de la comunidad</span></div><p class="meta" style="margin:0">Pierden el acceso a la herramienta y se borra todo su progreso: puntos, ruta, clases vistas y mensajes. No se puede deshacer. Un correo por línea.</p><div class="field"><label for="rmBulk">Correos a quitar</label><textarea id="rmBulk" rows="4" placeholder="correo@gmail.com"></textarea></div><div><button class="btn ghost" data-act="removeMembers">Quitar acceso y borrar progreso</button></div></div>`:''}`;
 if(tab==='ajustes')body=`<div class="leader"><div class="section-title"><h3>Ajustes generales</h3></div><div class="form-grid">${field('sV','Video 1 · Bienvenida y motivación (YouTube no listado)',`value="${esc(SET.welcome_video_url||'')}"`,true)}${field('sT','Video 2 · Tutorial de cómo usar la herramienta (YouTube no listado)',`value="${esc(SET.tutorial_video_url||'')}"`,true)}${field('sW','Grupo de WhatsApp',`value="${esc(SET.whatsapp_url||'')}"`,true)}${field('sC','Cambio a la comunidad',`value="${esc(SET.cambio_url||'')}"`,true)}${field('sD','Carpeta de material (Drive)',`value="${esc(SET.drive_url||'')}"`,true)}</div><div><button class="btn" data-act="saveSettings">Guardar ajustes</button></div></div>
  <div class="leader"><div class="section-title"><h3>Valores de las calculadoras</h3><span class="meta">Fletes, efectividad y comisión reales por país</span></div>${cd.map(c=>`<div class="form-grid" style="border-top:1px solid var(--line);padding-top:10px"><div class="field"><label>${esc(c.flag+' '+c.country)}</label><span class="pill">${esc(c.currency)}</span></div>${CF.map(([k,l])=>`<div class="field"><label for="cd_${esc(c.country)}_${k}">${l}</label><input id="cd_${esc(c.country)}_${k}" type="number" step="any" value="${c[k]??0}"></div>`).join('')}<div class="field"><label>&nbsp;</label><button class="btn ghost" data-act="saveCalc" data-id="${esc(c.country)}">Guardar ${esc(c.country)}</button></div></div>`).join('')}</div>`;
 $('#view').innerHTML=await top('Panel de admins','Todo lo que el equipo maneja, en un solo lugar')+`<div class="chips">${T.map(([k,l])=>`<button class="${k===tab?'on':''}" data-act="atab" data-id="${k}">${l}${k==='aprobar'&&pc?` (${pc})`:''}</button>`).join('')}</div>${body}`;
 bindClassForm();bindImport();bindPicker('bL');bindPicker('tI');bindPicker('pI');const csv=$('#csv');if(csv)csv.onchange=()=>{const f=csv.files[0];if(!f)return;const r=new FileReader();r.onload=()=>{$('#bulk').value=r.result};r.readAsText(f)}};
async function openConv(member,name){const msgs=await rpc('message_authors',{p_member:member});$('#convBox').innerHTML=chatBox(msgs,name,'Conversación con el miembro',false);bindChat(member);$('#convBox').scrollIntoView({behavior:'smooth'})}

/* ---------- país (todos los del mundo) + WhatsApp ---------- */
function countryFields(px,country,wa){return `<div class="field"><label for="${px}C">Tu país</label><input id="${px}C" list="worldList" value="${esc(country||'')}" placeholder="Escribe tu país y elígelo de la lista" autocomplete="off"><datalist id="worldList">${WORLD.map(c=>`<option value="${esc(c.name)}"></option>`).join('')}</datalist></div><div class="field"><label for="${px}W">Tu WhatsApp (con el + y el indicativo de tu país)</label><input id="${px}W" type="tel" inputmode="tel" value="${esc(wa||(dialOf(country)?dialOf(country)+' ':''))}" placeholder="+57 300 123 4567" autocomplete="tel"></div>`}
function bindCountry(px){const c=$('#'+px+'C'),w=$('#'+px+'W');if(!c||!w)return;const f=()=>{const d=dialOf(c.value);if(d&&(!w.value.trim()||/^\+\d{0,4}$/.test(w.value.trim())))w.value=d+' '};c.addEventListener('input',f);c.addEventListener('change',f)}
function readCountry(px){const c=WORLD_BY[normC(val(px+'C'))],w=val(px+'W').replace(/[^\d+]/g,'');if(!c){toast('Escribe tu país y elígelo de la lista');return null}if(!/^\+\d{8,15}$/.test(w)){toast('Escribe tu WhatsApp completo, con el + y el indicativo');return null}return{country:c.name,whatsapp:w}}
function askWhatsapp(){modal(`<div class="box" role="dialog" aria-label="Completa tus datos"><div class="body" style="display:grid;gap:14px;padding:24px"><h3 style="font-size:22px;margin:0">Completa tus datos</h3><p class="meta" style="margin:0">Necesitamos tu país y tu WhatsApp para tener el registro de la comunidad.</p>${countryFields('aw',ME.country,ME.whatsapp)}<div><button class="btn" id="awSave">Guardar</button></div></div></div>`,false);bindCountry('aw');
 $('#awSave').onclick=async()=>{const r=readCountry('aw');if(!r)return;try{await q(sb.from('profiles').update(r).eq('id',ME.id));Object.assign(ME,r);closeModal();toast('Datos guardados ✓');route()}catch(e){toast(errMsg(e))}}}

/* ---------- onboarding, asistencia, eventos, video ---------- */
async function onboarding(step,data){data=data||{};
 const dots=`<div class="steps">${[0,1,2,3].map(i=>`<i class="${i<=step?'on':''}"></i>`).join('')}</div>`;
 const body=[
 `<img src="${LOGO}" alt="" width="72" height="72" style="border-radius:16px"><h3 style="font-size:26px">Bienvenido a Leyendas Ecom</h3>${videoCard()}<p style="margin:0;color:var(--muted)">Mira el mensaje de Sergio: la historia de la comunidad, su misión y lo que viene. Aquí tienes todo en un solo lugar: ruta paso a paso, clases en vivo martes y jueves, retos, ranking, beneficios y el equipo para tus dudas.</p><div><button class="btn" data-ob="1">Empezar</button></div>`,
 `<h3 style="font-size:22px">Arma tu perfil</h3><div class="pfhead"><label class="pfphoto" for="obF"><span id="obPv">${data.photoUrl?`<span class="avatar xl"><img src="${data.photoUrl}" alt=""></span>`:av(data.name||ME.name||'L',ME.avatar_url,'xl')}</span><span class="pfcam">Subir foto</span></label><input type="file" id="obF" accept="image/*" hidden><div class="meta">Sube una foto tuya (opcional). Así la comunidad te reconoce en el ranking y en los logros.</div></div><div class="field"><label for="obN">Nombre de tu perfil</label><input id="obN" value="${esc(data.name||ME.name||'')}" maxlength="40"></div><h3 style="font-size:20px">¿Cuál es tu meta ahora?</h3><div class="choice">${['Hacer mi primera venta','Escalar mi tienda','Aprender desde cero'].map(o=>`<button type="button" class="${data.goal===o?'on':''}" data-goal="${o}">${o}</button>`).join('')}</div><div><button class="btn" data-ob="2">Siguiente</button></div>`,
 `<h3 style="font-size:24px">¿De qué país eres?</h3>${countryFields('ob',data.country||ME.country,data.whatsapp||ME.whatsapp)}<div><button class="btn" data-ob="3">Siguiente</button></div>`,
 `<span class="pill hot">RETO INICIAL</span><h3 style="font-size:24px">Completa "Empieza aquí"</h3><p style="margin:0;color:var(--muted)">Son 5 pasos para sacarle todo el provecho a la herramienta: mira el video de bienvenida, el tutorial, arma tu perfil, mira tu primera clase y hazle tu primera pregunta al equipo. Los puntos se suman solos cuando completas cada paso.</p>${leaveNote()}<div><button class="btn" data-ob="done">Aceptar el reto</button></div>`][step];
 modal(`<div class="box" role="dialog" aria-label="Bienvenida"><div class="body" style="padding:24px">${dots}${body}</div></div>`,false);
 if(step===2)bindCountry('ob');
 if(step===1){const f=$('#obF');f.onchange=async()=>{const x=f.files[0];if(!x)return;try{data.photo=await squareJpeg(x,400);data.photoUrl=URL.createObjectURL(data.photo);$('#obPv').innerHTML=`<span class="avatar xl"><img src="${data.photoUrl}" alt=""></span>`}catch(e){toast('No pudimos leer esa imagen')}}}
 document.querySelectorAll('[data-goal]').forEach(b=>b.onclick=()=>{data.goal=b.dataset.goal;data.name=val('obN');onboarding(1,data)});
 document.querySelectorAll('[data-ob]').forEach(b=>b.onclick=async()=>{const n=b.dataset.ob;
  if(n==='2'){data.name=val('obN');if(!data.name){toast('Escribe tu nombre');return}if(!data.goal){toast('Elige tu meta');return}}
  if(n==='3'){const r=readCountry('ob');if(!r)return;data.country=r.country;data.whatsapp=r.whatsapp}
  if(n==='done'){try{const row={name:data.name,goal:data.goal,country:data.country,whatsapp:data.whatsapp,onboarded:true};if(data.photo){try{row.avatar_url=await upload(data.photo,'avatars/'+ME.id)}catch(e){}}await q(sb.from('profiles').update(row).eq('id',ME.id));Object.assign(ME,row)}catch(e){toast(errMsg(e));return}closeModal();if(location.hash==='#inicio'||!location.hash)route();else location.hash='inicio';toast('¡Bienvenido a la familia!');return}
  onboarding(+n,data)});
 const v=document.querySelector('.box [data-act="video"]');if(v)v.onclick=()=>playVideo(()=>onboarding(step,data))}
const VIDS={welcome:{set:'welcome_video_url',seen:'welcome_video_seen',rpc:'mark_welcome_video',pts:50,tag:'BIENVENIDA',title:'Bienvenido a Leyendas Ecom',sub:'Cómo nació la comunidad, cuál es el objetivo y hacia dónde vamos juntos.'},
 tutorial:{set:'tutorial_video_url',seen:'tutorial_video_seen',rpc:'mark_tutorial_video',pts:30,tag:'TUTORIAL',title:'Cómo usar la herramienta',sub:'Un recorrido corto: dónde está cada cosa y cómo ganar puntos.'}};
function startVideos(nx){const list=['welcome','tutorial'].filter(k=>{const v=VIDS[k];return safeUrl(SET[v.set])&&!ME[v.seen]&&!(nx&&nx.auto===(k==='welcome'?'video':'tutorial'))});
 if(!list.length)return '';
 return `<div class="section-title"><h3>Empieza por aquí</h3></div><div class="vids">${list.map(k=>{const v=VIDS[k],id=ytId(SET[v.set]);return `<button class="vidcard" data-act="${k==='welcome'?'video':'tutorial'}"><span class="vthumb"${id?` style="background-image:url(https://i.ytimg.com/vi/${esc(id)}/hqdefault.jpg)"`:''}><span class="wplay"><svg width="18" height="18" viewBox="0 0 24 24" fill="#fff"><path d="M7 4l14 8-14 8z"/></svg></span></span><span class="vtxt"><span class="eyebrow">${v.tag}</span><b>${v.title}</b><small>${v.sub} · +${v.pts} pts</small></span></button>`}).join('')}</div>`}
function playVideo(after,kind){const v=VIDS[kind||'welcome'],emb=ytEmbed(SET[v.set]),seen=!!ME[v.seen];
 modal(`<div class="box" role="dialog" aria-label="${v.title}">${emb?`<div style="aspect-ratio:16/9;max-width:100%"><iframe src="${esc(emb)}" style="width:100%;height:100%;border:0" allow="autoplay; fullscreen" allowfullscreen title="${v.title}"></iframe></div>`:`<div class="video" style="border-radius:0;border:0"><span class="pill hot">${v.tag}</span></div>`}<div class="body"><h3 style="font-size:22px">${v.title}</h3><p class="meta" style="margin:0">${v.sub}</p>${emb?'':'<p class="meta" style="margin:0">El video estará disponible muy pronto.</p>'}${emb&&!seen?`<p class="meta" id="vidHint" style="margin:0">▶ Míralo completo y ganas +${v.pts} pts automáticamente.</p>`:''}<div style="display:flex;gap:8px"><button class="btn" id="vidDone">${seen||!emb?'Continuar':'Cerrar'}</button></div></div></div>`,false);
 if(emb&&!seen)ytWatch(document.querySelector('#modal iframe'),async()=>{try{await rpc(v.rpc);ME[v.seen]=true;const h=$('#vidHint');if(h)h.outerHTML='<span class="watched">✓ Video completo</span>';$('#vidDone').textContent='Continuar';await afterAuto(`+${v.pts} pts · ${v.title}`)}catch(e){}});
 $('#vidDone').onclick=()=>{closeModal();if(after)after();else route()}}
const TOUR=[['.nextstep','Tu siguiente paso','Aquí siempre ves lo que te toca hacer hoy. Haz un paso a la vez.'],
 ['a.navlink[href="#ruta"]','Tu ruta','El camino completo en 3 niveles: arranque, primera venta y escalar.'],
 ['a.navlink[href="#clases"]','Clases','Clases grabadas y las clases en vivo de martes y jueves. Cada clase completa suma puntos.'],
 ['a.navlink[href="#mensajes"]','Escríbele al equipo','¿Dudas? Escríbenos aquí. Te respondemos dentro de la herramienta.']];
function maybeTour(){try{if(local.get('tour1',false)||!ME.onboarded||!ME.whatsapp||!$('#modal').hidden)return}catch(e){return}setTimeout(()=>{if($('#modal').hidden&&CUR==='inicio')startTour(0)},600)}
function startTour(i){document.querySelectorAll('.tourbox,.tourhole').forEach(e=>e.remove());if(i>=TOUR.length){local.set('tour1',true);return}
 const [sel,t,d]=TOUR[i],el=[...document.querySelectorAll(sel)].find(e=>e.offsetParent!==null);if(!el){startTour(i+1);return}
 el.scrollIntoView({block:'center',behavior:'instant'});const r=el.getBoundingClientRect(),hole=document.createElement('div');hole.className='tourhole';Object.assign(hole.style,{left:r.left-6+'px',top:r.top-6+'px',width:r.width+12+'px',height:r.height+12+'px'});
 const box=document.createElement('div');box.className='tourbox';box.setAttribute('role','dialog');box.innerHTML=`<small class="num">${i+1} de ${TOUR.length}</small><b>${t}</b><p>${d}</p><div class="row"><button class="btn ghost sm" data-t="skip">Saltar</button><button class="btn sm" data-t="next">${i===TOUR.length-1?'Listo':'Siguiente'}</button></div>`;
 document.body.append(hole,box);const bw=Math.min(320,innerWidth-32),bh=box.offsetHeight;let x=r.right+16,y=r.top;
 if(x+bw>innerWidth-16){x=Math.min(Math.max(16,r.left),innerWidth-bw-16);y=r.bottom+14;if(y+bh>innerHeight-16)y=r.top-bh-14}
 Object.assign(box.style,{left:x+'px',top:Math.max(16,y)+'px',width:bw+'px'});
 box.querySelector('[data-t="next"]').onclick=()=>startTour(i+1);box.querySelector('[data-t="skip"]').onclick=()=>startTour(TOUR.length)}
async function askAttendance(){const wd=new Intl.DateTimeFormat('en-US',{weekday:'short',timeZone:TZ}).format(new Date()),dow=wd==='Tue'||wd==='Thu';
 if(!dow)return false;const k='asked_'+todayKey();if(local.get(k,false))return false;
 const start=new Date(todayKey()+'T00:00:00-05:00').toISOString(),end=new Date(todayKey()+'T23:59:59-05:00').toISOString();
 const s=(await q(sb.from('live_sessions').select('*').gte('starts_at',start).lte('starts_at',end).limit(1)))[0];if(!s||!liveOpen(s))return false;
 const done=(await q(sb.from('attendance').select('session_id').eq('user_id',ME.id).eq('session_id',s.id))).length;if(done)return false;
 modal(`<div class="box" role="dialog" aria-label="Asistencia"><div class="body" style="padding:24px"><span class="pill hot">● CLASE DE HOY</span><h3 style="font-size:24px">¿Entraste a la clase en vivo de hoy?</h3><p class="meta" style="margin:0">Confirmar tu asistencia suma +100 pts al ranking.</p><div style="display:flex;gap:8px;flex-wrap:wrap"><button class="btn" id="attY">Sí, estuve en la clase</button><button class="btn ghost" id="attN">Hoy no pude</button></div></div></div>`,false);
 $('#attY').onclick=async()=>{local.set(k,true);try{await rpc('mark_attendance',{p_session:s.id});await refreshStats();toast('+100 pts · Asistencia confirmada')}catch(e){toast(errMsg(e))}closeModal();route()};
 $('#attN').onclick=()=>{local.set(k,true);closeModal()};return true}
async function showEvents(all){const ev=await q(sb.from('events').select('*').order('starts_at',{ascending:true,nullsFirst:false}));const seen=new Set((await q(sb.from('event_seen').select('event_id').eq('user_id',ME.id))).map(x=>x.event_id));
 const list=all?ev:ev.filter(e=>!seen.has(e.id));if(!list.length){if(all)toast('No hay eventos por ahora');return false}
 modal(`<div class="box" role="dialog" aria-label="Eventos"><div class="body" style="padding:22px"><div class="eyebrow">🔔 ${all?'Eventos de la comunidad':'Nuevo evento'}</div><div class="list">${list.map(e=>{const d=e.starts_at?new Date(e.starts_at):null;return `<div class="event"><div class="date">${d?`<b>${d.getUTCDate()}</b><small>${d.toLocaleDateString('es',{month:'short',timeZone:'UTC'})}</small>`:'<b>📣</b>'}</div><div style="min-width:0"><span class="pill hot">${esc(String(e.kind).toUpperCase())}</span><b style="display:block;margin-top:4px">${esc(e.title)}</b><div class="meta">${esc(e.place||'')}</div>${e.description?`<p class="meta" style="margin:4px 0 0">${esc(e.description)}</p>`:''}</div></div>`}).join('')}</div><div><button class="btn" id="evOk">Entendido</button></div></div></div>`,false);
 $('#evOk').onclick=async()=>{const rows=list.filter(e=>!seen.has(e.id)).map(e=>({user_id:ME.id,event_id:e.id}));if(rows.length)await sb.from('event_seen').insert(rows);closeModal();route()};return true}

/* ---------- buscador, perfil y edición ---------- */
const norm=s=>String(s||'').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'');
let SIDX=null;
async function searchIndex(){if(SIDX)return SIDX;const [cl,tl,wh,pr]=await Promise.all(['classes','tools','warehouses','products'].map(t=>q(sb.from(t).select('*')).catch(()=>[])));
 SIDX=[...VIEWS.filter(([k])=>k!=='inicio'&&(k!=='admin'||STAFF())).map(([k,l])=>({ic:'📌',t:l,s:zoneOf(k),k:norm(l+' '+(KEYS[k]||'')),go:'#'+k})),
  ...cl.filter(c=>c.published!==false).map(c=>{CLASS_CACHE[c.id]=c;return{ic:'🎬',t:c.title,s:'Clase'+(c.category?' · '+c.category:''),k:norm(c.title+' '+c.category+' '+c.description),cls:c.id}}),
  ...tl.map(t=>({ic:'🎁',t:t.name,s:'Herramienta · '+(t.category||''),k:norm(t.name+' '+t.category+' '+t.description),go:'#herramientas',set:['tc','Todas']})),
  ...wh.map(b=>({ic:'🏭',t:b.name,s:'Bodega · '+b.country,k:norm(b.name+' '+b.country+' '+b.city),go:'#bodegas',set:['bp',b.country]})),
  ...pr.map(p=>({ic:'📦',t:p.name,s:'Producto · '+p.country,k:norm(p.name+' '+p.category+' '+p.country),go:'#productos',set:['pp','Todos']}))];return SIDX}
async function openSearch(){modal(`<div class="box" role="dialog" aria-label="Buscar"><div class="body"><div class="field"><label for="sIn">¿Qué estás buscando?</label><input id="sIn" type="search" placeholder="Ej: calculadora, Shopify, bodega, anuncios…" autocomplete="off"></div><div id="sRes" class="sres"></div><button class="btn ghost" data-act="close">Cerrar</button></div></div>`);
 const ix=await searchIndex(),inp=$('#sIn'),out=$('#sRes');inp.focus();
 const draw=()=>{const t=norm(inp.value.trim()),words=t.split(/\s+/).filter(Boolean);const r=(words.length?ix.filter(x=>words.every(w=>x.k.includes(w)||norm(x.t).includes(w))):ix.filter(x=>x.ic==='📌')).slice(0,12);
  out.innerHTML=r.length?r.map((x,i)=>`<button class="sitem" data-si="${i}"><span class="em">${x.ic}</span><span><b>${esc(x.t)}</b><small>${esc(x.s)}</small></span></button>`).join(''):'<p class="meta" style="margin:0">No encontramos nada con esa palabra. Prueba con otra o pregúntale al equipo en Mensajes.</p>';
  out.querySelectorAll('[data-si]').forEach(b=>b.onclick=()=>{const x=r[+b.dataset.si];closeModal();if(x.set)local.set(x.set[0],x.set[1]);if(x.cls){openClass(x.cls);return}if(location.hash===x.go)route();else location.hash=x.go})};
 inp.oninput=draw;draw()}
async function openProfile(){const lv=level(STATS.total);
 modal(`<div class="box" role="dialog" aria-label="Mi perfil"><div class="body"><div class="eyebrow">Mi perfil</div>
 <div class="pfhead"><label class="pfphoto" for="pfF" title="Cambiar foto"><span id="pfPv">${av(nick(),ME.avatar_url,'xl')}</span><span class="pfcam">Cambiar foto</span></label><input type="file" id="pfF" accept="image/*" hidden><div><b style="font-size:18px">${esc(nick())}</b><div class="meta">${esc(ME.email)}</div><div class="meta">${STATS.total} pts · ${esc(lv.name)}${STATS.week_rank?' · #'+STATS.week_rank+' esta semana':''}</div></div></div>
 <div class="form-grid">${field('pfN','Nombre de tu perfil (así te ven en el ranking)',`value="${esc(ME.name||'')}" maxlength="40"`)}${countryFields('pf',ME.country,ME.whatsapp)}
 <div class="field" style="grid-column:1/-1"><label for="pfG">Tu meta</label><select id="pfG">${['Hacer mi primera venta','Escalar mi tienda','Aprender desde cero'].map(o=>`<option ${ME.goal===o?'selected':''}>${o}</option>`).join('')}</select></div></div>
 ${leaveNote()}<div class="row"><button class="btn" data-act="saveProfile">Guardar</button><button class="btn ghost" data-act="close">Cancelar</button><button class="btn ghost" data-act="chpw">Cambiar contraseña</button><button class="btn ghost" data-act="theme">${document.documentElement.dataset.theme==='light'?'Tema oscuro':'Tema claro'}</button><button class="btn ghost" data-act="tour">Ver recorrido</button><button class="btn ghost" data-act="newpw">Crear o cambiar contraseña</button><button class="btn ghost" data-act="logout" style="margin-left:auto">Cerrar sesión</button></div></div></div>`);
 bindPhoto('pfF','pfPv');bindCountry('pf')}
let PHOTO=null;
function bindPhoto(inp,pv){PHOTO=null;const f=$('#'+inp);f.onchange=async()=>{const x=f.files[0];if(!x)return;try{PHOTO=await squareJpeg(x,400);$('#'+pv).innerHTML=`<span class="avatar xl"><img src="${URL.createObjectURL(PHOTO)}" alt=""></span>`}catch(e){toast('No pudimos leer esa imagen. Prueba con una foto JPG o PNG.')}}}
function squareJpeg(file,size){return new Promise((ok,ko)=>{const img=new Image();img.onload=()=>{const c=document.createElement('canvas');c.width=c.height=size;const s=Math.min(img.width,img.height);c.getContext('2d').drawImage(img,(img.width-s)/2,(img.height-s)/2,s,s,0,0,size,size);c.toBlob(b=>b?ok(new File([b],'foto.jpg',{type:'image/jpeg'})):ko(),'image/jpeg',.85)};img.onerror=ko;img.src=URL.createObjectURL(file)})}
async function savePhoto(){if(!PHOTO)return null;const u=await upload(PHOTO,'avatars/'+ME.id);PHOTO=null;return u}
const EDIT={
 classes:['Clase','title',[['title','Título'],['category','Categoría'],['duration','Duración'],['video_url','Link del video de YouTube'],['description','Descripción','area'],['cover_url','Portada (1280×720)','img']]],
 tools:['Herramienta','name',[['name','Nombre'],['category','Categoría'],['description','Para qué sirve','area'],['code','Código de descuento'],['link','Link con descuento'],['website','Página web (para el logo automático)'],['logo_url','Logo (cuadrado, 512×512)','img']]],
 warehouses:['Bodega','name',[['name','Nombre'],['country','País'],['city','Ciudad'],['whatsapp','WhatsApp'],['email','Correo'],['benefits','Beneficios (uno por línea)','list'],['how_to','Cómo pedir el beneficio (un paso por línea)','area'],['logo_url','Logo (cuadrado, 512×512)','img']]],
 products:['Producto','name',[['name','Producto'],['price','Precio de venta','num'],['cost','Costo proveedor','num'],['category','Categoría'],['week_label','Semana'],['why','Por qué es ganador','area'],['dropi_url','Link en Dropi'],['creatives_url','Link de creativos'],['image_url','Foto','img']]],
 route_modules:['Módulo de la ruta','title',[['title','Título'],['description','Descripción corta','area'],['level','Nivel (1 Arranque, 2 Primera venta, 3 Escalar)','num'],['position','Orden','num']]],
 route_steps:['Paso de la ruta','title',[['title','Título del paso'],['description','Qué debe hacer el miembro','area'],['class_id','Video de la clase para este paso','class'],['action_label','Texto del botón (si no hay video)'],['action_url','A dónde lleva el botón (#herramientas, #bodegas o un link https)'],['position','Orden dentro del módulo','num']]],
 events:['Evento','title',[['title','Evento'],['kind','Tipo'],['place','Lugar'],['description','Descripción','area']]]};
function imgPicker(id,cur,label,help){return `<div class="field imgpick" style="grid-column:1/-1"><label>${label}</label><div class="ipk"><div class="ipv" id="${id}_pv">${safeUrl(cur)?`<img src="${esc(cur)}" alt="">`:'<span class="meta">Sin imagen</span>'}</div><div class="ipb"><label class="btn ghost sm" for="${id}">${safeUrl(cur)?'Cambiar imagen':'Subir imagen'}</label><input type="file" id="${id}" accept="image/png,image/jpeg,image/webp" hidden>${safeUrl(cur)?`<label class="meta"><input type="checkbox" id="${id}_rm"> Quitar la imagen</label>`:''}${help?`<small class="meta">${help}</small>`:''}</div></div></div>`}
function bindPicker(id){const f=$('#'+id);if(!f)return;f.onchange=()=>{const x=f.files[0];if(!x)return;if(x.size>5e6){toast('La imagen pesa más de 5 MB. Usa una más liviana.');f.value='';return}$('#'+id+'_pv').innerHTML=`<img src="${URL.createObjectURL(x)}" alt="">`}}
async function classOpts(sel){const cl=await q(sb.from('classes').select('id,title').order('title'));return `<option value="">— Sin video —</option>`+cl.map(c=>`<option value="${c.id}" ${+sel===c.id?'selected':''}>${esc(c.title)}</option>`).join('')}
async function openEdit(t,id){const [label,,F]=EDIT[t],r=await q(sb.from(t).select('*').eq('id',id).single());const CO=F.some(f=>f[2]==='class')?await classOpts(r.class_id):'';
 modal(`<div class="box" role="dialog" aria-label="Editar"><div class="body"><div class="eyebrow">Editar ${label.toLowerCase()}</div><div class="form-grid">${F.map(([k,l,ty])=>ty==='img'?imgPicker('ed_'+k,r[k],l,k==='logo_url'?'PNG o JPG cuadrado. Si no subes logo, usamos el ícono de su página web.':''):ty==='class'?`<div class="field" style="grid-column:1/-1"><label for="ed_${k}">${l}</label><select id="ed_${k}">${CO}</select></div>`:ty==='area'||ty==='list'?`<div class="field" style="grid-column:1/-1"><label for="ed_${k}">${l}</label><textarea id="ed_${k}" rows="3">${esc(ty==='list'?(r[k]||[]).join('\n'):r[k]||'')}</textarea></div>`:field('ed_'+k,l,`value="${esc(r[k]??'')}" ${ty==='num'?'type="number" step="any"':''}`)).join('')}</div>
 <div class="row"><button class="btn" data-act="saveEdit" data-t="${t}" data-id="${id}">Guardar cambios</button><button class="btn ghost" data-act="close">Cancelar</button></div></div></div>`);
 F.filter(f=>f[2]==='img').forEach(f=>bindPicker('ed_'+f[0]))}
async function saveEdit(t,id){const F=EDIT[t][2],row={};
 for(const [k,,ty] of F){if(ty==='img'){const f=$('#ed_'+k);if(f.files[0])row[k]=await upload(f.files[0],t);else if($('#ed_'+k+'_rm')?.checked)row[k]=null;continue}
  const v=val('ed_'+k);if(ty==='class'){row[k]=+v||null;continue}if(k==='action_url'){row[k]=v||null;continue}row[k]=ty==='list'?v.split('\n').map(s=>s.trim()).filter(Boolean):ty==='num'?(+v||0):(/url|link|website/.test(k)?(safeUrl(v)||null):(v||null))}
 if(t==='classes'&&row.video_url&&!ytEmbed(row.video_url)){toast('Ese link no es de YouTube ni Vimeo');return}
 await q(sb.from(t).update(row).eq('id',id));SIDX=null;CALC=null;closeModal();toast('Cambios guardados');route()}
function bindClassForm(){const inp=$('#clV'),drop=$('#ytDrop');if(!inp)return;
 const show=async()=>{const u=inp.value.trim(),id=ytId(u),pv=$('#ytPrev');if(!u){pv.innerHTML='';drop.classList.remove('ok');return}
  if(!ytEmbed(u)){pv.innerHTML='<div class="verdict bad">Ese link no parece de YouTube. Cópialo desde YouTube con el botón Compartir.</div>';drop.classList.remove('ok');return}
  drop.classList.add('ok');pv.innerHTML=`<div class="ytprev">${player(u,'Vista previa')}<div class="meta">✅ Video listo. Así lo verán los miembros dentro de la herramienta.</div></div>`;
  if(id){$('#cvYt').src=ytThumb(u);if(!val('clT')){try{const r=await fetch('https://www.youtube.com/oembed?format=json&url='+encodeURIComponent('https://www.youtube.com/watch?v='+id));if(r.ok){const j=await r.json();if(j.title&&!val('clT'))$('#clT').value=j.title}}catch(e){}}}};
 inp.oninput=show;inp.onpaste=()=>setTimeout(show,0);
 ['dragenter','dragover'].forEach(ev=>drop.addEventListener(ev,e=>{e.preventDefault();drop.classList.add('over')}));
 ['dragleave','drop'].forEach(ev=>drop.addEventListener(ev,()=>drop.classList.remove('over')));
 drop.addEventListener('drop',e=>{e.preventDefault();const d=e.dataTransfer;const t=(d.getData('text/uri-list')||d.getData('text/plain')||'').split('\n').find(x=>x&&!x.startsWith('#'))||'';const h=d.getData('text/html');const m=t||((h.match(/href="([^"]+)"/)||[])[1]||'');if(m){inp.value=m.trim();show()}else toast('Arrastra el video desde YouTube o pega el link')});
 document.querySelectorAll('[name="cv"]').forEach(r=>r.onchange=()=>{$('#cvOwn').hidden=r.value!=='own'||!r.checked});
 bindPicker('clI')}

/* ---------- carga masiva ---------- */
const IMP={warehouses:{h:['Nombre','País','Ciudad','WhatsApp','Correo','Página web','Logo (link de imagen)','Beneficio 1','Beneficio 2','Beneficio 3','Beneficio 4','Paso 1','Paso 2','Paso 3'],ex:['Bodega Ejemplo','Colombia','Bogotá','+57 300 000 0000','alianzas@ejemplo.com','https://ejemplo.com','','Primer mes gratis','Despacho el mismo día','','','Escríbeles por WhatsApp','Di que eres de Leyendas Ecom',''],
  map:{nombre:'name',pais:'country',ciudad:'city',whatsapp:'whatsapp',correo:'email',paginaweb:'website',logo:'logo_url'}},
 tools:{h:['Nombre','Categoría','Para qué sirve','Código de descuento','Link con descuento','Página web','Logo (link de imagen)'],ex:['Herramienta Ejemplo','Bots','Confirma pedidos por WhatsApp','LEYENDASECOM','https://ejemplo.com/ref','https://ejemplo.com',''],
  map:{nombre:'name',categoria:'category',paraquesirve:'description',codigo:'code',link:'link',paginaweb:'website',logo:'logo_url'}}};
function parseTable(txt){const lines=String(txt||'').replace(/^﻿/,'').replace(/\r/g,'').split('\n').filter(l=>l.trim());if(lines.length<2)return[];const f=lines[0],d=f.includes('\t')?'\t':(f.split(';').length>f.split(',').length?';':',');
 const split=l=>{const o=[];let c='',qq=false;for(let i=0;i<l.length;i++){const ch=l[i];if(qq){if(ch==='"'){if(l[i+1]==='"'){c+='"';i++}else qq=false}else c+=ch}else if(ch==='"')qq=true;else if(ch===d){o.push(c);c=''}else c+=ch}o.push(c);return o.map(x=>x.trim())};
 const head=split(f).map(h=>norm(h).replace(/[^a-z0-9]/g,''));return lines.slice(1).map(l=>{const v=split(l),o={};head.forEach((h,i)=>o[h]=v[i]||'');return o})}
async function importRows(kind,txt){const cfg=IMP[kind],rows=parseTable(txt),countries=kind==='warehouses'?await loadCountries():[];
 return rows.map(r=>{const o={};Object.entries(cfg.map).forEach(([h,k])=>{const key=Object.keys(r).find(x=>x.startsWith(h));const v=key?r[key]:'';o[k]=/url|link|website/.test(k)?(safeUrl(v)||null):(v||null)});
  if(kind==='warehouses'){o.benefits=Object.keys(r).filter(x=>x.startsWith('beneficio')).map(x=>r[x]).filter(Boolean);o.how_to=Object.keys(r).filter(x=>x.startsWith('paso')).map(x=>r[x]).filter(Boolean).join('\n')||null;const c=countries.find(c=>norm(c.name)===norm(o.country));if(c)o.country=c.name}
  else o.position=99;return o}).filter(o=>o.name)}
function bindImport(){const t=$('#imT');if(!t)return;const draw=async()=>{const k=val('imK'),r=await importRows(k,t.value);$('#imPrev').innerHTML=t.value.trim()?(r.length?`✅ Encontré <b>${r.length}</b> ${k==='tools'?'herramientas':'bodegas'}: ${r.slice(0,6).map(x=>esc(x.name)).join(', ')}${r.length>6?'…':''}`:'⚠️ No encontré filas. Copia la tabla con la fila de títulos incluida.'):''};
 t.oninput=draw;$('#imK').onchange=draw;const f=$('#imF');f.onchange=()=>{const x=f.files[0];if(!x)return;const rd=new FileReader();rd.onload=()=>{t.value=rd.result;draw()};rd.readAsText(x)}}
async function ytTitle(u){const id=ytId(u);if(!id)return'';try{const r=await fetch('https://www.youtube.com/oembed?format=json&url='+encodeURIComponent('https://www.youtube.com/watch?v='+id));if(r.ok){const j=await r.json();return j.title||''}}catch(e){}return''}

/* ---------- acciones (delegación) ---------- */
document.addEventListener('click',async e=>{const el=e.target.closest('[data-act]');if(!el)return;const a=el.dataset.act,id=el.dataset.id;
 const busy=async fn=>{if(el.tagName==='BUTTON')el.disabled=true;try{await fn()}catch(er){toast(errMsg(er))}finally{if(el.tagName==='BUTTON')el.disabled=false}};
 switch(a){
 case 'close':closeModal();break;
 case 'newpw':askNewPassword();break;
  case 'logout':closeModal();await sb.auth.signOut();location.hash='';location.reload();break;
 case 'howOpen':{const b=document.querySelector('details.how');if(b)b.open=true;break}
 case 'howClose':break;
 case 'events':showEvents(true);break;
 case 'search':openSearch();break;
 case 'profile':openProfile();break;
  case 'setRevenue':busy(async()=>{const rows=String(val('revBulk')).split(/\n+/).map(l=>l.trim()).filter(Boolean).map(l=>{const m=l.match(/([^\s,;]+@[^\s,;]+)[\s,;]+\$?\s*([\d.,]+)/);if(!m)return null;let n=m[2].replace(/[.,](?=\d{3}(\D|$))/g,'').replace(',','.');return{email:m[1].toLowerCase(),amount:+n}}).filter(r=>r&&isFinite(r.amount));if(!rows.length){toast('Escribe correo y facturación, uno por línea');return}const r=await rpc('admin_set_revenue',{p_rows:rows});toast(`Facturación actualizada: ${r.updated}`+(r.missing&&r.missing.length?` · No encontrados: ${r.missing.join(', ')}`:''));if(!(r.missing&&r.missing.length))$('#revBulk').value=''});break;
  case 'removeMembers':{const list=[...new Set(String(val('rmBulk')).toLowerCase().split(/[\s,;]+/).filter(x=>/@/.test(x)))];if(!list.length){toast('Escribe al menos un correo');break}
   modal(`<div class="box" role="dialog" aria-label="Confirmar"><div class="body"><h3 style="font-size:20px">¿Quitar ${list.length} ${list.length===1?'miembro':'miembros'}?</h3><p class="meta" style="margin:0">${list.map(esc).join('<br>')}</p><p style="margin:0">Pierden el acceso y se borra todo su progreso. <b>No se puede deshacer.</b></p><div class="row"><button class="btn ghost" data-act="close">Cancelar</button><button class="btn" id="rmGo">Sí, quitar y borrar</button></div></div></div>`);
   $('#rmGo').onclick=async()=>{$('#rmGo').disabled=true;try{const r=await rpc('admin_remove_members',{p_emails:list});closeModal();toast(`Quitados: ${r.removed}`+(r.skipped&&r.skipped.length?` · Admins no se pueden quitar: ${r.skipped.join(', ')}`:'')+(r.missing&&r.missing.length?` · No encontrados: ${r.missing.join(', ')}`:''));route()}catch(er){toast(errMsg(er));$('#rmGo').disabled=false}}}break;
  case 'theme':{const t=document.documentElement.dataset.theme==='light'?'dark':'light';document.documentElement.dataset.theme=t;try{localStorage.setItem('le_theme',t)}catch(e){}el.textContent=t==='light'?'Tema oscuro':'Tema claro';break}
  case 'chpw':askNewPassword();break;
  case 'tour':closeModal();local.set('tour1',false);if(CUR!=='inicio'){location.hash='inicio'}else{route()}break;
  case 'gomod':{const d=document.getElementById('mod'+el.dataset.id);if(d){d.open=true;d.scrollIntoView({block:'start',behavior:'smooth'})}}break;
 case 'saveProfile':busy(async()=>{const n=val('pfN');if(!n){toast('Escribe tu nombre');return}const rc=readCountry('pf');if(!rc)return;const row={name:n,...rc,goal:val('pfG')};const ph=await savePhoto();if(ph)row.avatar_url=ph;await q(sb.from('profiles').update(row).eq('id',ME.id));Object.assign(ME,row);closeModal();toast('Perfil guardado');route()});break;
 case 'ccat':local.set('ccat',id);route();break;
 case 'edit':openEdit(el.dataset.t,+id);break;
 case 'tpl':{const c=IMP[val('imK')],csv='﻿'+[c.h,c.ex].map(r=>r.map(x=>/[",;\n]/.test(x)?'"'+x.replace(/"/g,'""')+'"':x).join(',')).join('\n');const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([csv],{type:'text/csv'}));a.download='plantilla-'+(val('imK')==='tools'?'herramientas':'bodegas')+'.csv';document.body.appendChild(a);a.click();a.remove();break}
 case 'import':busy(async()=>{const k=val('imK'),rows=await importRows(k,val('imT'));if(!rows.length){toast('Pega la tabla con la fila de títulos');return}await q(sb.from(k).insert(rows));SIDX=null;toast(`${rows.length} ${k==='tools'?'herramientas':'bodegas'} cargadas`);route()});break;
 case 'addMany':busy(async()=>{const links=val('clM').split(/\s+/).filter(u=>ytId(u));if(!links.length){toast('Pega al menos un link de YouTube');return}const rows=[];for(const u of links){rows.push({title:(await ytTitle(u))||'Clase nueva (cambia el título)',category:val('clMC')||null,video_url:u})}await q(sb.from('classes').insert(rows));SIDX=null;toast(`${rows.length} clases publicadas`);route()});break;
 case 'addMod':busy(async()=>{const t=val('rmT');if(!t){toast('Escribe el nombre del módulo');return}const ms=await q(sb.from('route_modules').select('position'));await q(sb.from('route_modules').insert({title:t,description:val('rmD')||null,level:+val('rmL')||1,position:Math.max(0,...ms.map(m=>m.position||0))+1}));toast('Módulo agregado');route()});break;
 case 'addStep':busy(async()=>{const t=val('rsT'),m=+val('rsM');if(!t||!m){toast('Elige el módulo y escribe el título');return}const st=await q(sb.from('route_steps').select('position').eq('module_id',m));await q(sb.from('route_steps').insert({module_id:m,title:t,description:val('rsD')||null,class_id:+val('rsC')||null,action_label:val('rsB')||null,action_url:val('rsU')||null,position:Math.max(0,...st.map(x=>x.position||0))+1}));toast('Paso agregado');route()});break;
 case 'saveEdit':busy(()=>saveEdit(el.dataset.t,+id));break;
 case 'video':playVideo();break;
  case 'tutorial':playVideo(null,'tutorial');break;
 case 'chest':busy(async()=>{const n=await rpc('open_chest');ME.last_chest=todayKey();await refreshStats();toast(n?`+${n} pts · Cofre del día`:'Ya abriste el cofre de hoy');route()});break;
 case 'attend':busy(async()=>{await rpc('mark_attendance',{p_session:+id});await refreshStats();toast('+100 pts · Asistencia marcada');route()});break;
 case 'step':busy(async()=>{try{const ok=await rpc('complete_route_step',{p_step:+id});await refreshStats();toast(ok?'+30 pts · Paso de la ruta':'Paso marcado ✓')}catch(e){toast(errMsg(e))}route()});break;
 case 'openClass':openClass(+id);break;
 case 'watch':busy(async()=>{const ok=await rpc('mark_class_viewed',{p_class:+id});await refreshStats();if(ok)toast('+50 pts · Clase vista');closeModal();route()});break;
 case 'ctab':local.set('ctab',id);route();break;
 case 'pp':local.set('pp',id);route();break;
  case 'dropiClaim':modal(`<div class="box" role="dialog" aria-label="Dropi ${esc(id)}"><div class="body" style="display:grid;gap:14px;padding:24px"><h3 style="margin:0;font-size:20px">${flagImg(id)}Dropi ${esc(id)}</h3><p class="meta" style="margin:0">Escribe el correo con el que creaste tu cuenta de Dropi en ${esc(id)}. El equipo lo valida y te da <b>+20 pts</b>.</p><div class="field"><label for="drE">Correo de tu cuenta Dropi</label><input id="drE" type="email" value="${esc(ME.email||'')}" autocomplete="email"></div><div class="row"><button class="btn" id="drSend">Enviar al equipo</button><button class="btn ghost" data-act="close">Cancelar</button></div></div></div>`);
   $('#drSend').onclick=()=>busy(async()=>{const e=val('drE').trim();if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(e)){toast('Escribe un correo válido');return}try{await rpc('report_dropi',{p_country:id,p_email:e});closeModal();toast('Enviado ✓ El equipo lo valida pronto');route()}catch(er){toast(errMsg(er))}});break;
  case 'csvMembers':busy(async()=>{const rows=await q(sb.from('profiles').select('name,email,country,whatsapp,created_at').order('created_at'));const cell=v=>'"'+String(v??'').replace(/"/g,'""')+'"';const csv='\ufeff'+[['Nombre','Correo','País','WhatsApp','Fecha de ingreso'],...rows.map(r=>[r.name,r.email,r.country,r.whatsapp,r.created_at?new Date(r.created_at).toLocaleDateString('es'):''])].map(r=>r.map(cell).join(';')).join('\r\n');const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([csv],{type:'text/csv;charset=utf-8'}));a.download='miembros-leyendas-ecom.csv';document.body.appendChild(a);a.click();a.remove();toast(rows.length+' miembros descargados')});break;
 case 'cp':local.set('cp',id);local.set('calcFrom',null);route();break;
 case 'calcReset':local.set('calc_'+local.get('cp','Colombia'),null);local.set('calcFrom',null);route();break;
 case 'toCalc':{const p=(await q(sb.from('products').select('*').eq('id',+id).single())),c=(await calcDefaults()).find(x=>x.country===p.country);if(c){local.set('calc_'+c.country,{...Object.fromEntries(CF.map(([k])=>[k,+c[k]||0])),price:+p.price,cost:+p.cost});local.set('cp',c.country);local.set('calcFrom',p.name)}location.hash='calculadoras';break}
 case 'claim':busy(async()=>{const n=await rpc('claim_challenge',{p_id:+id});await refreshStats();toast(n?`+${n} pts · Reto cobrado`:'Reto cobrado');route()});break;
 case 'markDone':busy(async()=>{await rpc('mark_challenge_done',{p_id:+id});route()});break;
 case 'rk':local.set('rk',id);route();break;
 case 'fire':busy(async()=>{await q(sb.from('achievement_fires').insert({user_id:ME.id,achievement_id:+id}));route()});break;
 case 'story':story(window.__ACH[+id]);break;
 case 'copy':copy(id);break;
 case 'tc':local.set('tc',id);route();break;
 case 'bp':local.set('bp',id);route();break;
 case 'fill':{const i=$('#msgIn');i.value=id;i.focus();break}
 case 'follow':busy(async()=>{const u=val('u_'+id);if(!u){toast('Escribe tu usuario para que el equipo lo revise');return}await q(sb.from('social_follows').insert({user_id:ME.id,network:id,username:u}));toast('Enviado al equipo para validar');route()});break;
 // admin
 case 'atab':local.set('atab',id);route();break;
 case 'review':busy(async()=>{const fn={achievement:'admin_review_achievement',follow:'admin_review_follow',revenue:'admin_review_revenue',dropi:'admin_review_dropi'}[el.dataset.kind];await rpc(fn,{p_id:+id,p_ok:el.dataset.ok==='1'});toast(el.dataset.ok==='1'?'Aprobado':'Rechazado');route()});break;
 case 'openConv':openConv(id,el.dataset.name);break;
 case 'bulk':busy(async()=>{const em=(val('bulk').match(/[^\s,;"']+@[^\s,;"']+\.[^\s,;"']+/g)||[]);if(!em.length){toast('No encontré correos válidos');return}let n=0;for(let i=0;i<em.length;i+=500)n+=await rpc('admin_add_emails',{p_emails:em.slice(i,i+500)});toast(`${n} correos nuevos autorizados`);route()});break;
 case 'saveMeet':busy(async()=>{const u=val('meet_'+id);if(u&&!safeUrl(u)){toast('El link debe empezar por https://');return}await q(sb.from('live_sessions').update({meet_url:u}).eq('id',+id));toast('Link guardado')});break;
 case 'addLive':busy(async()=>{const t=val('lsT'),d=val('lsD');if(!t||!d){toast('Escribe título, fecha y hora');return}await q(sb.from('live_sessions').insert({title:t,starts_at:new Date(d+':00-05:00').toISOString(),meet_url:safeUrl(val('lsU')),host:'Sergio y equipo'}));toast('Clase programada');route()});break;
 case 'addClass':busy(async()=>{const t=val('clT'),u=val('clV');if(!t){toast('Escribe el título');return}if(!u||!ytEmbed(u)){toast('Pega o arrastra el link del video de YouTube');return}const own=document.querySelector('[name="cv"]:checked')?.value==='own';const img=own?await upload($('#clI').files[0],'classes'):null;if(own&&!img){toast('Elige la imagen de portada o usa la de YouTube');return}await q(sb.from('classes').insert({title:t,category:val('clC')||null,duration:val('clD')||null,description:val('clX')||null,video_url:u,cover_url:img}));SIDX=null;toast('Clase publicada');route()});break;
 case 'addProd':busy(async()=>{const n=val('pN'),v=+val('pV'),c=+val('pC');if(!n||!v||!c){toast('Completa producto, precio y costo');return}const img=await upload($('#pI').files[0],'products');await q(sb.from('products').insert({name:n,country:val('pP'),price:v,cost:c,category:val('pK')||null,week_label:val('pW')||null,dropi_url:safeUrl(val('pL'))||null,creatives_url:safeUrl(val('pR'))||null,why:val('pY')||null,image_url:img}));toast('Producto publicado');route()});break;
 case 'addEvent':busy(async()=>{const t=val('evT');if(!t){toast('Escribe el nombre del evento');return}const f=val('evF');await q(sb.from('events').insert({title:t,kind:val('evK'),place:val('evL')||null,description:val('evD')||null,starts_at:f?new Date(f+'T12:00:00Z').toISOString():null}));toast('Evento publicado. Les aparece a todos al entrar');route()});break;
 case 'addWh':busy(async()=>{const n=val('bN');if(!n){toast('Escribe el nombre de la bodega');return}const img=await upload($('#bL').files[0],'warehouses');await q(sb.from('warehouses').insert({name:n,country:val('bP'),city:val('bC')||null,whatsapp:val('bW')||null,email:val('bM')||null,benefits:val('bB').split('\n').map(s=>s.trim()).filter(Boolean),how_to:val('bH')||null,logo_url:img}));toast('Bodega agregada');route()});break;
 case 'addTool':busy(async()=>{const n=val('tN');if(!n){toast('Escribe el nombre');return}const img=await upload($('#tI').files[0],'tools');await q(sb.from('tools').insert({name:n,category:val('tC'),code:val('tK')||null,link:safeUrl(val('tL'))||null,description:val('tD')||null,website:safeUrl(val('tW'))||null,logo_url:img,position:99}));toast('Herramienta agregada');route()});break;
 case 'saveSettings':busy(async()=>{const rows=[['welcome_video_url','sV'],['tutorial_video_url','sT'],['whatsapp_url','sW'],['cambio_url','sC'],['drive_url','sD']].map(([k,i])=>({key:k,value:val(i)}));await q(sb.from('settings').upsert(rows));rows.forEach(r=>SET[r.key]=r.value);toast('Ajustes guardados')});break;
 case 'saveCalc':busy(async()=>{const row={};CF.forEach(([k])=>row[k]=+val(`cd_${id}_${k}`)||0);await q(sb.from('calc_defaults').update(row).eq('country',id));CALC=null;toast('Valores de '+id+' guardados')});break;
 case 'loadManage':busy(async()=>{const T=[['classes','Clases','title'],['products','Productos','name'],['events','Eventos','title'],['warehouses','Bodegas','name'],['tools','Herramientas','name'],['route_modules','Módulos de la ruta','title'],['route_steps','Pasos de la ruta','title']];const res=await Promise.all(T.map(([t])=>q(sb.from(t).select('*').order('id',{ascending:false}).limit(50))));
  $('#manage').innerHTML=T.map(([t,l,f],i)=>`<div><div class="eyebrow" style="margin:8px 0">${l}</div><div class="rank-table">${res[i].map(r=>`<div class="rrow" style="grid-template-columns:1fr auto"><span>${esc(r[f])}</span><span class="row"><button class="btn ghost sm" data-act="edit" data-t="${t}" data-id="${r.id}">Editar</button>${OWNER()?`<button class="btn ghost sm" data-act="del" data-t="${t}" data-id="${r.id}">Borrar</button>`:''}</span></div>`).join('')||'<p class="meta" style="padding:10px">Vacío</p>'}</div></div>`).join('')});break;
 case 'del':if(!OWNER()){toast('Solo el dueño puede borrar');break}if(el.dataset.confirm!=='1'){el.dataset.confirm='1';el.textContent='¿Seguro? Toca otra vez';el.style.borderColor='var(--gold)';return}busy(async()=>{await q(sb.from(el.dataset.t).delete().eq('id',+id));el.closest('.rrow').remove();toast('Borrado')});break;
 }});
document.addEventListener('error',e=>{const t=e.target;if(t&&t.tagName==='IMG'&&t.hasAttribute('data-fb'))t.remove()},true);
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&$('#modal').onclick)closeModal()});
})();

