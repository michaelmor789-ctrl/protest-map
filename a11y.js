/* תפריט נגישות – קוד עצמי של האתר, ללא תוסף חיצוני */
(()=>{
const KEY='pm.a11y',root=document.documentElement;
let s={z:1,hc:0,ln:0,nm:0};
try{s={...s,...JSON.parse(localStorage.getItem(KEY)||'{}')}}catch(e){}
if(![1,1.15,1.3,1.5].includes(s.z))s.z=1;
const apply=()=>{root.style.setProperty('--az',s.z);root.classList.toggle('a-z',s.z!==1);root.classList.toggle('a-hc',!!s.hc);root.classList.toggle('a-ln',!!s.ln);root.classList.toggle('a-nm',!!s.nm)};
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(s))}catch(e){}apply()};
const st=document.createElement('style');st.textContent=`
html.a-z .sh,html.a-z .chips,html.a-z #list,html.a-z .legal,html.a-z #feat>*,html.a-z #results,html.a-z #locPill,html.a-z #toast,html.a-z .maplibregl-popup-content,html.a-z main,html.a-z footer{zoom:var(--az)}
html.a-z .panel{zoom:var(--az);max-height:calc(92vh / var(--az))}
html.a-z #results{max-height:calc(45vh / var(--az))}
html.a-hc{color-scheme:light!important;--bg:#fff!important;--card:#fff!important;--soft:#fff!important;--ink:#000!important;--mute:#1c1c1c!important;--line:#000!important;--red:#a30f0a!important;--redt:#a30f0a!important;--red2:#fff!important;--me:#003eb3!important;--link:#003eb3!important;--dock:#000!important}
html.a-hc .round,html.a-hc #feat,html.a-hc .panel{border:2px solid #000}
html.a-hc #q::placeholder{color:#fff}
html.a-ln a,html.a-ln .link{background:#ffe94d!important;color:#000!important;text-decoration:underline!important;text-decoration-thickness:2px!important;outline:2px solid #000;outline-offset:1px}
html.a-nm *,html.a-nm *::before,html.a-nm *::after{animation:none!important;transition:none!important;scroll-behavior:auto!important}
.a11y{display:grid;gap:10px;margin-top:12px}
.a11y fieldset{border:1px solid var(--line);border-radius:14px;margin:0;padding:8px 12px 12px;display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px}
.a11y legend{font-weight:700;padding:0 6px}
.a11y button{border:1px solid var(--line);background:var(--bg);color:var(--ink);border-radius:12px;min-height:48px;padding:6px 12px;font:inherit}
.a11y fieldset button{padding:6px 0;font-size:15px}
.a11y .tg{display:flex;justify-content:space-between;align-items:center;gap:10px;text-align:start;font-weight:500}
.a11y .tg i{font-style:normal;font-weight:700}
.a11y button[aria-pressed=true]{background:var(--ink);color:var(--card);border-color:var(--ink)}
.a11y-links{display:grid;gap:2px;margin-top:12px}
.a11y-links a{color:var(--ink);min-height:44px;display:flex;align-items:center;font-weight:500}`;
document.head.append(st);apply();
const SZ=[[1,'רגיל'],[1.15,'115%'],[1.3,'130%'],[1.5,'150%']],TG=[['hc','ניגודיות גבוהה'],['ln','הדגשת קישורים'],['nm','עצירת אנימציות']];
window.A11Y={get:()=>s,html:()=>`<h2>נגישות</h2><p class="sub">ההגדרות נשמרות במכשיר הזה.</p>
<div class="a11y"><fieldset><legend>גודל טקסט</legend>${SZ.map(([v,n])=>`<button type="button" data-az="${v}" aria-pressed="${s.z===v}">${n}</button>`).join('')}</fieldset>
${TG.map(([k,n])=>`<button type="button" class="tg" data-at="${k}" aria-pressed="${!!s[k]}">${n}<i aria-hidden="true">${s[k]?'פועל':'כבוי'}</i></button>`).join('')}
<button type="button" data-ar>איפוס ההגדרות</button></div>
<div class="a11y-links"><a href="legal.html#accessibility">הצהרת נגישות</a><a href="mailto:mapathafganot@gmail.com?subject=%D7%A0%D7%92%D7%99%D7%A9%D7%95%D7%AA">דיווח על בעיית נגישות במייל</a></div>`};
const sync=()=>{document.querySelectorAll('[data-az]').forEach(b=>b.setAttribute('aria-pressed',s.z===+b.dataset.az));document.querySelectorAll('[data-at]').forEach(b=>{const on=!!s[b.dataset.at];b.setAttribute('aria-pressed',on);b.querySelector('i').textContent=on?'פועל':'כבוי'})};
document.addEventListener('click',e=>{const b=e.target.closest?.('[data-az],[data-at],[data-ar]');if(!b)return;
 if(b.dataset.az)s.z=+b.dataset.az;else if(b.dataset.at)s[b.dataset.at]=s[b.dataset.at]?0:1;else s={z:1,hc:0,ln:0,nm:0};save();sync()});
})();
