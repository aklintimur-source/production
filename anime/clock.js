/* credits clock: one widget for /ai/ and for the entrance of /anime/.
   creditsClock({cfg,auth}) returns {el,login}; auth(true|false) tells the page whether this browser is signed in to the clock */
window.creditsClock=(opts={})=>{
const FONT='https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@500;600&family=IBM+Plex+Sans+Hebrew:wght@400;500;600&display=swap';
const font=()=>{const l=document.createElement('link');l.rel='stylesheet';l.href=FONT;return l};
document.head.append(font());
const CSS=`:host{display:block;direction:rtl;text-align:start;color:var(--ink);font:16px/1.35 "IBM Plex Sans Hebrew",system-ui,sans-serif;color-scheme:dark;--ink:#fff;--soft:#c9c8e6;--time:#c9b0ff;--warn:#ffc64d;--line:#8c8cff52;--panel:linear-gradient(165deg,#34368af0,#17173ff5 45%,#12122ff5);--field:#0d0d2b;--act:#8ff0f5;--num:'IBM Plex Mono',ui-monospace,monospace}
:host([data-look=black]){--soft:#c3c7cc;--time:#7df5c4;--line:#ffffff30;--panel:linear-gradient(170deg,#1a1d23,#0c0e12 30%);--field:#050608;--act:#7df5c4;--num:'IBM Plex Sans Hebrew',system-ui,sans-serif}
*{box-sizing:border-box;min-width:0}
button,input,select{font:inherit;color:inherit}
button{cursor:pointer;border:0;background:none}
:focus-visible{outline:2px solid var(--act);outline-offset:2px}
[hidden]{display:none!important}
@media (prefers-reduced-motion:reduce){*,*::before,*::after{animation:none!important;transition:none!important}}
main{border:1px solid var(--line);border-radius:18px;background:var(--panel);box-shadow:0 24px 70px #000a,inset 0 1px #ffffff2e;overflow:hidden}
header{display:flex;align-items:center;direction:ltr;padding:6px 8px 6px 18px;border-bottom:1px solid var(--line)}
h1{flex:1;margin:0;font-size:16px;font-weight:600;letter-spacing:.09em}
header button{width:44px;height:44px;display:grid;place-items:center;border-radius:10px;color:var(--soft)}
header button:hover{color:var(--ink);background:#ffffff14}
svg{width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:1.7;stroke-linecap:round;stroke-linejoin:round;flex:none}
#list{padding:4px 12px 14px}
h2{display:flex;align-items:center;gap:8px;margin:0;padding:12px 8px 8px;font-size:15px;font-weight:600}
h2::after{content:'';flex:1;height:1px;background:var(--line)}
h2 svg{width:18px;height:18px}
.item{display:flex;align-items:center;margin-bottom:8px;border:1px solid var(--line);border-radius:12px;background:linear-gradient(100deg,#ffffff0a,#a8a8ff24);transition:border-color .2s}
.item:hover{border-color:var(--act)}
.row{flex:1;display:grid;grid-template-columns:minmax(0,1fr) auto;gap:4px 10px;align-items:center;padding:10px 14px 10px 0;text-align:start;border-radius:12px}
.ref{flex:none;width:38px;height:44px;display:grid;place-items:center;color:var(--soft);border-radius:10px}
.ref:hover{color:var(--act)}
.warn{display:none;width:28px;height:26px;stroke:none}
.alarm{--time:#fff;--soft:#ffe3e3;--act:#fff;border-color:#ff5a5a;background:#c40d1c;box-shadow:0 0 22px #ff1f35aa;animation:alarm 1s steps(1) infinite}
.alarm.seen{animation:none}
.alarm .left{color:#fff;font-weight:600}
.alarm .stale{color:#fff}
.alarm .warn{display:block}
@keyframes alarm{50%{background:#5c0410;box-shadow:none}}
.name{font-weight:600;font-size:17px;direction:ltr;text-align:right;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.when{display:flex;align-items:center;gap:10px;direction:ltr}
.left{font:500 15px/1.3 var(--num);font-variant-numeric:tabular-nums;color:color-mix(in srgb,var(--time) 70%,var(--soft));white-space:nowrap}
.date{font-size:14px;color:var(--soft)}
.when .clock{width:16px;height:16px;color:var(--soft);display:none}
.soon:not(.alarm) :is(.left,.clock){color:var(--warn)}
.cred{white-space:nowrap;font-size:15px;color:var(--soft);display:flex;gap:6px;align-items:center}
.cred svg{display:none;width:17px;height:17px;color:var(--time)}
.stale{color:var(--warn)}
.bar{direction:ltr;width:164px;height:6px;border-radius:6px;background:#ffffff24;overflow:hidden}
.bar i{display:block;height:100%;border-radius:6px;background:linear-gradient(90deg,#a56bff,#83eef7)}
:host([data-look=black]) .item{border:0;border-bottom:1px solid var(--line);border-radius:0;margin:0}
:host([data-look=black]) .item:not(.alarm){background:none}
:host([data-look=black]) .item:not(.alarm):hover{background:#ffffff0d}
:host([data-look=black]) :is(.item:not(.alarm) .clock,.cred svg){display:block}
:host([data-look=black]) .bar{display:none}
:host([data-look=black]) .when{gap:8px}
:host([data-look=black]) .when{grid-row:span 2}
header .cash{width:auto;padding:0 10px;font-size:15px;font-weight:600}
.cash[aria-pressed=true]{color:var(--act)}
.cashing{display:grid;grid-template:auto 1fr/minmax(0,1fr)}
.cashing :is(#list,#money){grid-area:2/1}
.cashing #list{filter:blur(8px);opacity:.55}
.cashing .item{animation:none}
#money{z-index:1;display:grid;place-items:center;padding:16px}
.card{position:relative;display:flex;flex-direction:column;justify-content:center;gap:4px;width:100%;padding:20px 16px;text-align:center;border:1px solid var(--act);border-radius:18px;background:var(--panel),var(--field);box-shadow:0 18px 50px #000c,0 0 34px color-mix(in srgb,var(--act) 28%,#0000)}
.card.total{width:230px;height:230px;align-items:center;font-size:16px;color:var(--soft)}
.card.total:hover{filter:brightness(1.15)}
.card.total b{font:600 46px/1.2 var(--num);color:var(--time)}
.card h2{justify-content:center;padding:0}
.card h2::after{display:none}
.card .x{position:absolute;top:4px;left:4px;width:44px;height:44px;font-size:22px;color:var(--soft)}
.card .x:hover{color:var(--ink)}
#money p{margin:0;color:var(--soft);font-size:15px}
#money .sum{color:var(--ink);font-size:17px}
#money .sum b{font:600 38px/1.25 var(--num);color:var(--time);display:block}
#money ul{list-style:none;margin:10px 0 0;padding:0}
#money li button,#money .split{display:flex;justify-content:space-between;align-items:center;gap:12px;width:100%;min-height:44px;padding:4px 8px;border-top:1px solid var(--line);text-align:start}
#money li button:hover{background:#ffffff0d}
#money .split{font-weight:600}
#money small{font-size:14px;color:var(--soft)}
#money .none{color:var(--warn)}
.three{display:grid;grid-template-columns:1.2fr .8fr 1.2fr;gap:12px}
#msg{margin:0;padding:28px 16px;text-align:center;color:var(--soft)}
#pin[aria-pressed=true]{color:var(--act)}
:host(.app) main{width:100%;min-height:100vh;border:0;border-radius:0;box-shadow:none}
:host(.app) header{app-region:drag;-webkit-app-region:drag}
:host(.app) header button{app-region:no-drag;-webkit-app-region:no-drag}
@media(max-width:359px){.bar{width:130px}.ref{width:36px}}
#gate{grid-template-columns:minmax(0,1fr);padding:28px 18px}
#code{text-align:center;letter-spacing:.4em}
#gerr{margin:0;min-height:1.4em;text-align:center;color:#ff9c9c;font-size:15px}
form{padding:12px 18px 14px;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:9px 12px}
form h2{grid-column:1/-1;padding:0}
label{display:grid;gap:4px;font-size:14px;color:var(--soft)}
.wide{grid-column:1/-1}
input:not([type=checkbox]),select{width:100%;height:44px;padding:0 12px;border:1px solid var(--line);border-radius:10px;background:var(--field);color:var(--ink);font-size:16px}
.check{display:flex;align-items:center;gap:10px;min-height:44px;font-size:15px}
.check input{width:20px;height:20px;accent-color:var(--act)}
.acts{display:flex;gap:8px}
.acts button{height:44px;padding:0 16px;border-radius:10px;border:1px solid var(--line)}
.acts button:hover{border-color:var(--act)}
.acts [type=submit]{flex:1;border:0;background:var(--act);color:#07121a;font-weight:600}
#del{color:#ff9c9c}
#toast{position:fixed;bottom:16px;left:16px;right:16px;margin:auto;width:fit-content;max-width:calc(100% - 32px);display:flex;gap:14px;align-items:center;padding:6px 16px;min-height:44px;border-radius:12px;background:#fff;color:#14122e;font-size:15px}
#toast button{height:36px;font-weight:600;text-decoration:underline}
#upd p{grid-column:1/-1;margin:0;font-size:15px;color:var(--soft)}
#upd a{grid-column:1/-1;display:flex;align-items:center;justify-content:center;min-height:44px;padding:4px 12px;border:1px solid var(--line);border-radius:10px;color:var(--ink);text-decoration:none;text-align:center}
#upd a:hover{border-color:var(--act)}
`;
const BODY=`<main id="main">
<header>
<h1 aria-label="שעון קרדיטים"></h1>
<button id="cash" class="cash" aria-pressed="false" title="עלות המנויים">כסף</button>
<button id="look" aria-label="החלפת עיצוב" title="החלפת עיצוב"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="8.5"/><path d="M12 3.5v17M12 8l7-1M12 12h8.500M12 16l7 1"/></svg></button>
<button id="add" aria-label="הוספת משתמש" title="הוספת משתמש"><svg viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></svg></button>
<button id="pin" hidden aria-pressed="false" aria-label="חלון קטן צף" title="חלון קטן צף"><svg viewBox="0 0 24 24"><path d="M9 4h6l-1 6 3 3v2H7v-2l3-3zM12 15v6"/></svg></button>
<button id="lock" hidden aria-label="יציאה" title="יציאה"><svg viewBox="0 0 24 24"><rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg></button>
</header>
<form id="gate" hidden><label>קוד העורך<input id="code" type="password" dir="ltr" autocomplete="current-password" required></label>
<div class="acts"><button type="submit">כניסה</button></div><p id="gerr" role="alert"></p></form>
<p id="msg">טוען…</p>
<section id="money" hidden aria-label="עלות המנויים"></section>
<section id="list" aria-label="משתמשים"></section>
<form id="form" hidden autocomplete="off">
<h2 id="ftitle"></h2>
<label>שם המשתמש<input id="name" dir="ltr" required maxlength="40"></label>
<label>משלמים מאז<input id="since" type="month" dir="ltr" max="2099-12" required></label>
<label>קרדיטים שנותרו<input id="credits" type="number" inputmode="numeric" min="0" step="any" dir="ltr" required></label>
<label>מתוך (מכסה מלאה)<input id="quota" type="number" inputmode="numeric" min="0" step="any" dir="ltr"></label>
<label class="wide">מועד האיפוס<input id="reset" type="datetime-local" dir="ltr" required></label>
<div class="wide three"><label>מחיר המנוי<input id="price" type="number" inputmode="decimal" min="0" step="any" dir="ltr"></label><label>מטבע<select id="cur"><option>$</option><option>₪</option><option>€</option></select></label><label>חיוב<select id="cycle"><option value="month">חודשי</option><option value="year">שנתי</option></select></label></div>
<label>שיוך<select id="group"><option value="me">אישי</option><option value="work">עבודה</option></select></label>
<label>התראה אדומה<select id="alertH"><option value="1">שעה לפני</option><option value="3">3 שעות לפני</option><option value="6">6 שעות לפני</option><option value="12">12 שעות לפני</option><option value="24">יממה לפני</option></select></label>
<label class="wide check"><input id="monthly" type="checkbox">מתאפס כל חודש באותו תאריך</label>
<div class="acts wide"><button type="submit">שמירה</button><button type="button" id="cancel">ביטול</button><button type="button" id="del">מחיקה</button></div>
</form>
<form id="upd" hidden autocomplete="off">
<h2>עדכון קרדיטים · <span id="utitle" dir="ltr"></span></h2>
<p>לראות את המספר באתר, לחזור ולהקליד אותו:</p>
<a href="https://higgsfield.ai" target="_blank" rel="noopener">פתיחת האתר</a>
<label class="wide">קרדיטים שנותרו<input id="ucred" type="number" inputmode="numeric" min="0" step="any" dir="ltr" required></label>
<div class="acts wide"><button type="submit">שמירה</button><button type="button" id="ucancel">ביטול</button></div>
</form>
</main>
<div id="toast" role="status" hidden><span></span><button id="undo">ביטול המחיקה</button></div>
`;
const host=document.createElement('div'),sh=host.attachShadow({mode:'open'}),api={el:host};
sh.innerHTML='<style>'+CSS+'</style>'+BODY;
// typing here must not reach the page's own keyboard shortcuts
host.addEventListener('keydown',e=>e.stopPropagation());
// elements are looked up once: the panel can move into the floating window
const EL={};sh.querySelectorAll('[id]').forEach(e=>EL[e.id]=e);
const $=i=>EL[i],root=host;
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const p2=n=>String(n).padStart(2,'0');
// account names are shown shortened; the full name appears only in the edit form
const cut=n=>{const c=[...String(n??'').split('@')[0].trim()];return c.slice(0,2).join('')+'•••'+(c.length>6?c.slice(-2).join(''):'')};
const mask=a=>{const m=cut(a.name),same=rows.filter(r=>cut(r.name)===m).map(r=>r.id).sort();return same.length>1?m+' ('+(same.indexOf(a.id)+1)+')':m};
const store={get(k){try{return localStorage.getItem('ai:'+k)}catch{return null}},set(k,v){try{localStorage.setItem('ai:'+k,v)}catch{}}};
const F=['name','credits','quota','reset','group','alertH','price','cur','cycle','since'];
const CLOCK='<svg class="clock" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>';
const WARN='<svg class="warn" viewBox="0 0 28 26" role="img" aria-label="מתקרב לאיפוס"><path d="M14 2.500 26 23.500H2z" fill="#ffd400" stroke="#111" stroke-width="2.500" stroke-linejoin="round"/><path d="M14 9v7" stroke="#e0001b" stroke-width="3.200"/><circle cx="14" cy="20" r="1.800" fill="#e0001b"/></svg>';
const REF='<svg viewBox="0 0 24 24"><path d="M20 11a8 8 0 1 0-.7 4.500M20 4v7h-7"/></svg>';
const COINS='<svg viewBox="0 0 24 24"><ellipse cx="12" cy="6" rx="7.5" ry="3"/><path d="M4.500 6v12c0 1.700 3.400 3 7.500 3s7.500-1.300 7.500-3V6M4.500 12c0 1.700 3.400 3 7.500 3s7.500-1.300 7.500-3"/></svg>';
const CASE='<svg role="img" aria-label="עבודה" viewBox="0 0 24 24"><rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V4h6v3M3 13h18"/></svg>';
let money=false,more=false,upd=null,rows=[],sb=null,loaded=false,editing=null,undo=null,timer,shown='';

let pip=null;
const setLook=l=>{root.dataset.look=l;store.set('look',l)};
setLook(store.get('look')==='black'?'black':'glass');
$('look').onclick=()=>setLook(root.dataset.look==='black'?'glass':'black');

// next reset: monthly accounts roll forward, clamped to the month's last day
const next=a=>{
  const at=+a.resetAt,now=Date.now();
  if(!a.monthly||at>now)return at;
  const d=new Date(at);
  for(let m=1;m<1200;m++){
    const last=new Date(d.getFullYear(),d.getMonth()+m+1,0).getDate();
    const t=+new Date(d.getFullYear(),d.getMonth()+m,Math.min(d.getDate(),last),d.getHours(),d.getMinutes());
    if(t>now)return t;
  }
  return at;
};
const span=ms=>{
  if(ms<=0)return 'התאפס';
  // whole hours only; minutes take over in the last hour
  return ms>=36e5?Math.floor(ms/36e5)+'h':Math.ceil(ms/6e4)+'m';
};
const row=a=>{
  const n=next(a),d=new Date(n),stale=+a.resetAt<=Date.now(),c=+a.credits||0,q=+a.quota||0;
  return `<div class="item" data-n="${n}" data-k="${esc(a.id)}" data-w="${(+a.alertH||6)*36e5}"><button class="row" data-id="${esc(a.id)}" title="לחיצה לעריכה"><span class="name">${esc(mask(a))}</span>
<span class="when">${CLOCK}${WARN}<span class="left" data-at="${n}"></span><span class="date">${p2(d.getDate())}/${p2(d.getMonth()+1)}</span></span>
<span class="cred">${COINS}${stale?'<span class="stale">התאפס, לעדכן קרדיטים</span>':`<span>${c.toLocaleString('en-US')} קרדיטים</span>`}</span>
${q&&!stale?`<span class="bar"><i style="width:${Math.min(100,c/q*100)}%"></i></span>`:''}</button><button class="ref" data-id="${esc(a.id)}" aria-label="עדכון קרדיטים: ${esc(mask(a))}" title="עדכון קרדיטים">${REF}</button></div>`;
};
const sig=()=>rows.map(a=>a.id+next(a)+(+a.resetAt<=Date.now())).join();
function draw(){
  shown=sig();
  const part=(g,t)=>{const r=rows.filter(a=>(a.group==='work')===(g==='work')).sort((a,b)=>next(a)-next(b));return r.length?`<h2>${t}</h2>`+r.map(row).join(''):''};
  $('list').innerHTML=part('me','אישי')+part('work',CASE);
  view();tick();
}
function view(){
  const open=editing!==null||upd!==null;
  if(!loaded)return;$('form').hidden=editing===null;$('upd').hidden=upd===null;$('money').hidden=open||!money||!rows.length;$('list').hidden=open||!rows.length;$('msg').hidden=open||rows.length>0;
  $('cash').setAttribute('aria-pressed',money);
  const cover=!$('money').hidden;$('list').inert=cover;$('list').parentElement.classList.toggle('cashing',cover);if(cover){drawMoney();const o=sh.activeElement,d=host.ownerDocument;if(o?o.closest('[hidden]'):d.activeElement===d.body)$('money').querySelector('button').focus()}
  if(loaded&&!rows.length)$('msg').textContent='אין עדיין משתמשים. לחיצה על + תוסיף את הראשון.';
}
// subscription cost in shekels; yearly plans count as a twelfth per month
let fx={d:'2026-12-23','$':3.3086,'€':3.5329};
try{fx=JSON.parse(store.get('fx'))||fx}catch{}
async function rates(){
  if(Date.now()-(+store.get('fxAt')||0)<432e5)return;
  try{
    const j=await(await fetch('https://api.frankfurter.dev/v1/latest?base=ILS&symbols=USD,EUR')).json(),u=1/j.rates.USD,e=1/j.rates.EUR;
    if(!(u>0&&e>0&&isFinite(u+e)))return;
    fx={d:String(j.date),'$':u,'€':e};store.set('fx',JSON.stringify(fx));store.set('fxAt',Date.now());
    if(!$('money').hidden)drawMoney();
  }catch{}
}
// charges so far: monthly plans on the reset day of each month, yearly plans once a year
const start=a=>/^[0-9]{4}-[0-9]{2}$/.test(a.since)?a.since:'2026-08';
const charges=a=>{
  const[y,m]=start(a).split('-').map(Number),n=new Date(),gone=(n.getFullYear()-y)*12+n.getMonth()+1-m;
  if(gone<0)return 0;
  if(a.cycle==='year')return Math.floor(gone/12)+1;
  const last=new Date(n.getFullYear(),n.getMonth()+1,0).getDate();
  return Math.max(1,gone+(n.getDate()>=Math.min(new Date(+a.resetAt).getDate(),last)?1:0));
};
function drawMoney(){
  const num=(c,n,d)=>'<bdi dir="ltr">'+esc(c)+n.toLocaleString('en-US',{maximumFractionDigits:d})+'</bdi>',nis=n=>num('₪',n,0);
  const paid=rows.filter(a=>+a.price>0),miss=rows.length-paid.length,cur=a=>a.cur||'$';
  const sum=l=>l.reduce((s,a)=>s+(+a.price||0)*(fx[cur(a)]||1)/(a.cycle==='year'?12:1),0),all=sum(paid);
  const spent=paid.reduce((s,a)=>s+a.price*(fx[cur(a)]||1)*charges(a),0),first=paid.map(start).sort()[0]||'2026-08';
  const since='שולם מאז '+new Date(+first.slice(0,4),first.slice(5)-1,1).toLocaleDateString('he-IL',{month:'long',year:'numeric'});
  if(!more){
    $('money').innerHTML='<button class="card total" data-do="more" title="לחיצה לפירוט">'+(paid.length?'<b>'+nis(all*12)+'</b>עלות לשנה'+(miss?'<small>סכום חלקי</small>':''):'להזין מחירים')+'</button>';
    return;
  }
  const used=['$','€'].filter(c=>paid.some(a=>cur(a)===c));
  $('money').innerHTML='<div class="card" role="dialog" aria-label="עלות המנויים"><button class="x" data-do="x" aria-label="סגירה">×</button><h2>עלות המנויים</h2>'
  +(paid.length?'<p class="sum"><b>'+nis(all*12)+'</b>עלות לשנה</p><p>'+nis(all)+' לחודש בממוצע</p><p>'+since+': '+nis(spent)+'</p>':'<p>לחיצה על משתמש מוסיפה מחיר.</p>')
  +'<ul>'+[['me','אישי'],['work',CASE]].map(([g,t])=>{
    const l=rows.filter(a=>(a.group==='work')===(g==='work')).sort((a,b)=>a.name.localeCompare(b.name)),n=sum(l);
    return l.length?'<li class="split"><span>'+t+'</span><span>'+(n?nis(n)+' <small>לחודש</small>':'')+'</span></li>'+l.map(a=>'<li><button data-id="'+esc(a.id)+'"><bdi dir="ltr">'+esc(mask(a))+'</bdi>'+(+a.price>0?'<span>'+num(cur(a),+a.price,2)+' <small>'+(a.cycle==='year'?'לשנה':'לחודש')+'</small></span>':'<span class="none">להוסיף מחיר</span>')+'</button></li>').join(''):'';
  }).join('')+'</ul>'
  +(miss&&paid.length?'<p class="none">'+(miss===1?'משתמש אחד בלי מחיר לא נכלל בסכום':miss+' משתמשים בלי מחיר לא נכללים בסכום')+'</p>':'')
  +(used.length?'<p>'+used.map(c=>'<bdi dir="ltr">'+c+'1 = ₪'+fx[c].toFixed(2)+'</bdi>').join(' · ')+' · שער מ-'+esc(fx.d.split('-').reverse().join('/'))+'</p>':'')+'</div>';
}
$('cash').onclick=()=>{if(!loaded)return;money=editing!==null||upd!==null||!money;more=false;editing=upd=null;view();if(money){rates();$('money').querySelector('button')?.focus()}};
const shut=()=>{money=false;view();$('cash').focus()};
$('money').onkeydown=e=>{if(e.key==='Escape')shut()};
$('money').onclick=e=>{const b=e.target.closest('button');
  if(e.target===e.currentTarget||b?.dataset.do==='x')shut();
  else if(b?.dataset.do){more=true;drawMoney();$('money').querySelector('.x').focus()}
  else if(b){open(b.dataset.id);$('price').focus()}
};
function tick(){
  for(const e of $('list').querySelectorAll('.left')){
    const ms=e.dataset.at-Date.now(),t=span(ms);
    if(e.textContent!==t)e.textContent=t;
    const c=e.closest('.item'),al=ms>0&&ms<=+c.dataset.w;
    c.classList.toggle('soon',ms<864e5);c.classList.toggle('alarm',al);
    c.classList.toggle('seen',al&&store.get('seen-'+c.dataset.k)===c.dataset.n);
  }
}
const beat=()=>{if(sig()!==shown)draw();else tick()};
setInterval(beat,1000);

function open(id,vals){
  const a=rows.find(r=>r.id===id);editing=id;
  const d=new Date(a?next(a):Date.now()+30*864e5),local=`${d.getFullYear()}-${p2(d.getMonth()+1)}-${p2(d.getDate())}T${p2(d.getHours())}:${p2(d.getMinutes())}`;
  const v=vals||{name:a?.name??'',credits:a?.credits??'',quota:a?.quota||'',reset:local,group:a?.group??'me',alertH:a?.alertH||6,price:a?.price||'',cur:a?.cur||'$',cycle:a?.cycle||'month',since:a?.since||'2026-08',monthly:a?.monthly??true};
  F.forEach(k=>$(k).value=v[k]);$('monthly').checked=v.monthly;
  $('ftitle').textContent=id?'עריכת משתמש':'משתמש חדש';$('del').hidden=!id;
  view();const f=$(id?'credits':'name');f.focus();f.select?.();
}
const close=()=>{editing=upd=null;view()};
$('add').onclick=()=>{upd=null;open('')};
$('cancel').onclick=close;
$('form').onkeydown=e=>{if(e.key==='Escape')close()};
$('list').onclick=e=>{
  const b=e.target.closest('.row,.ref');if(!b)return;
  const c=b.closest('.item');if(c.classList.contains('alarm'))store.set('seen-'+c.dataset.k,c.dataset.n);
  b.matches('.ref')?openUpd(b.dataset.id):open(b.dataset.id);
};
function openUpd(id){
  const a=rows.find(x=>x.id===id);if(!a)return;
  upd=id;$('utitle').textContent=mask(a);
  $('ucred').value='';
  view();$('ucred').focus();
}
$('ucancel').onclick=close;
$('upd').onkeydown=e=>{if(e.key==='Escape')close()};
$('upd').onsubmit=async e=>{
  e.preventDefault();
  const a=rows.find(x=>x.id===upd);if(!a)return close();
  const {id,...d}=a,v=+$('ucred').value;
  close();
  if(!await put(id,{...d,credits:v,resetAt:next(a)}))return;
  toast('הקרדיטים עודכנו');
};

function toast(t,u){
  undo=u||null;$('toast').firstElementChild.textContent=t;$('undo').hidden=!u;$('toast').hidden=false;
  clearTimeout(timer);timer=setTimeout(()=>$('toast').hidden=true,u?8000:4000);
}
// the list lives on the editor's own user record, so only that signed-in user can read it
async function pullRows(){
  const{data,error}=await sb.auth.getUser();if(error)throw error;
  const l=data.user?.user_metadata?.ai_credits;return Array.isArray(l)?l:[];
}
async function put(id,data){
  const old=rows;rows=rows.filter(r=>r.id!==id);if(data)rows=[...rows,{...data,id}];draw();
  try{
    const fresh=(await pullRows()).filter(r=>r.id!==id);if(data)fresh.push({...data,id});
    const{error}=await sb.auth.updateUser({data:{ai_credits:fresh}});if(error)throw error;
    rows=fresh;draw();
    return true;
  }catch{rows=old;draw();toast('השמירה נכשלה, נסו שוב');return false}
}
$('form').onsubmit=async e=>{
  e.preventDefault();
  if(!loaded)return toast('הנתונים עדיין נטענים, עוד רגע');
  const id=editing||'a'+Date.now().toString(36),data={name:$('name').value.trim(),credits:+$('credits').value,quota:+$('quota').value||0,resetAt:+new Date($('reset').value),group:$('group').value,alertH:+$('alertH').value,price:+$('price').value||0,cur:$('cur').value,cycle:$('cycle').value,since:$('since').value,monthly:$('monthly').checked};
  if(!data.name)return $('name').focus();
  const vals=form();close();
  if(!await put(id,data)){if(editing===null)open(rows.some(r=>r.id===id)?id:'',vals);return}
};
$('del').onclick=async()=>{
  const id=editing,{id:_,...data}=rows.find(r=>r.id===id)||{};close();
  if(data.name&&await put(id,null))toast('המשתמש נמחק',()=>put(id,data));
};
$('undo').onclick=()=>{const u=undo;$('toast').hidden=true;u?.()};
const form=()=>({...Object.fromEntries(F.map(k=>[k,$(k).value])),monthly:$('monthly').checked});

const EMAIL='timor@production.local';
function gate(m){
  loaded=false;rows=[];editing=upd=null;money=more=false;$('list').innerHTML=$('money').innerHTML='';$('list').parentElement.classList.remove('cashing');
  for(const k of['list','money','form','upd','msg','add','lock'])$(k).hidden=true;
  $('gate').hidden=false;$('gerr').textContent=m||'';$('code').value='';opts.auth?.(false);$('code').focus();
}
async function load(first){
  try{
    const l=await pullRows();
    if(first){loaded=true;opts.auth?.(true);$('gate').hidden=true;$('add').hidden=$('lock').hidden=false;if(want){want=false;money=true;rates()}}
    if(!loaded)return;
    if(first||JSON.stringify(l)!==JSON.stringify(rows)){rows=l;draw()}
  }catch(e){
    if(e?.status===401||e?.status===403||e?.name==='AuthSessionMissingError')gate();
    else if(first){$('gate').hidden=true;$('msg').hidden=false;$('msg').textContent='אין חיבור לשרת. אפשר לרענן את הדף.'}
  }
}
// the page can open the cost view directly; before signing in it opens right after the code
let want=false;
api.money=on=>{if(!loaded){want=!!on;$('code').focus();return}editing=upd=null;money=!!on;more=false;view();if(money)rates()};
api.isMoney=()=>money&&!$('money').hidden;
let busy=false,bad=+store.get('bad')||0;
$('gate').onsubmit=async e=>{
  e.preventDefault();if(busy)return;
  const wait=Math.ceil(((+store.get('until')||0)-Date.now())/1000);
  if(wait>0)return $('gerr').textContent=`יותר מדי ניסיונות. לנסות שוב בעוד ${wait} שניות`;
  busy=true;$('gerr').textContent='בודק…';
  let err=null;
  try{err=(await sb.auth.signInWithPassword({email:EMAIL,password:$('code').value})).error}catch(x){err=x}
  busy=false;
  if(!err){bad=0;store.set('bad',0);$('gerr').textContent='';return load(true)}
  if(err.status===400){
    store.set('bad',++bad);if(bad>=5)store.set('until',Date.now()+Math.min(300,15*2**(bad-5))*1000);
    gate('הקוד לא נכון');
  }else $('gerr').textContent=err.status===429?'יותר מדי ניסיונות. לחכות רגע ולנסות שוב':'אין חיבור לשרת. לנסות שוב בעוד רגע';
};
$('lock').onclick=async()=>{try{await sb.auth.signOut({scope:'local'})}catch{}gate()};
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&loaded&&editing===null&&upd===null)load()});
setInterval(()=>{if(loaded&&editing===null&&upd===null)load()},300000);

// floating window: small, always on top, no address bar and no maximize button
if('documentPictureInPicture'in window){
  const b=$('pin');b.hidden=false;
  b.onclick=async()=>{
    if(pip)return pip.close();
    let w;try{w=pip=await documentPictureInPicture.requestWindow({width:400,height:Math.max(560,Math.min($('main').offsetHeight,820))})}
    catch{return toast('הדפדפן לא פתח חלון צף')}
    // the whole widget moves with its own styles, so it looks the same in any state
    const d=w.document,slot=document.createElement('p'),was=host.className;
    d.documentElement.lang='he';d.documentElement.dir='rtl';d.title='שעון קרדיטים';d.head.append(font());
    d.body.style.cssText='margin:0;background:#0c0e12;overflow-x:hidden';
    slot.className='clock-away';slot.textContent='השעון פתוח בחלון הצף. סגירת החלון תחזיר אותו לכאן.';
    host.replaceWith(slot);host.className='app';d.body.append(host);b.setAttribute('aria-pressed','true');
    const t=w.setInterval(beat,1000);
    w.addEventListener('pagehide',()=>{w.clearInterval(t);pip=null;host.className=was;slot.replaceWith(host);b.setAttribute('aria-pressed','false')});
  };
}
// opened as an app window
if(matchMedia('(display-mode: standalone)').matches){root.classList.add('app');try{resizeTo(416,740)}catch{}}

(async()=>{
  const C=opts.cfg||window.PRODUCTION_CONFIG;$('add').hidden=true;
  if(!window.supabase||!C?.url)return $('msg').textContent='הדף לא נטען במלואו. אפשר לרענן.';
  sb=window.supabase.createClient(C.url,C.key,{auth:{storageKey:'ai:sb-auth-token',persistSession:true,autoRefreshToken:true,detectSessionInUrl:false}});
  let ses=null;try{ses=(await sb.auth.getSession()).data.session}catch{}
  ses?load(true):gate();
})();
api.login=async code=>{
  if(!sb||loaded)return;
  try{const{error}=await sb.auth.signInWithPassword({email:EMAIL,password:code});if(!error)load(true)}catch{}
};
return api;
};
