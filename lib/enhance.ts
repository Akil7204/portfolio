import { profile, tech } from "./content";

// One small vanilla script runs every interaction on the page, so the site needs no
// client-side React and works as plain static HTML.
const body = String.raw`
const d=document,root=d.documentElement,EMAIL=__EMAIL__,TECH=__TECH__;
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const fine=matchMedia('(pointer: fine)').matches;
const $=(s,c)=>(c||d).querySelector(s),$$=(s,c)=>[...(c||d).querySelectorAll(s)];
const IO='IntersectionObserver' in window;

/* reveal on scroll */
const rev=$$('[data-reveal]');
if(reduce||!IO){rev.forEach(e=>e.classList.add('is-in'))}
else{const io=new IntersectionObserver(es=>{for(const e of es)if(e.isIntersecting){e.target.classList.add('is-in');io.unobserve(e.target)}},{rootMargin:'0px 0px -8% 0px',threshold:0.06});rev.forEach(e=>io.observe(e))}

/* nav state and reading progress */
const prog=$('#progress');
const onScroll=()=>{root.classList.toggle('scrolled',scrollY>12);const h=root.scrollHeight-innerHeight;if(prog)prog.style.setProperty('--p',h>0?String(Math.min(1,scrollY/h)):'0')};
onScroll();addEventListener('scroll',onScroll,{passive:true});
const navs=$$('[data-nav]');
if(IO){const so=new IntersectionObserver(es=>{for(const e of es)if(e.isIntersecting)navs.forEach(a=>a.setAttribute('aria-current',a.getAttribute('href')==='#'+e.target.id?'true':'false'))},{rootMargin:'-45% 0px -50% 0px'});navs.map(a=>$(a.getAttribute('href'))).filter(Boolean).forEach(s=>so.observe(s))}

/* keyboard hint matches the platform */
if(/Mac|iPhone|iPad/.test(navigator.platform||navigator.userAgent))$$('[data-kbd]').forEach(k=>k.textContent='⌘K');

/* light that follows the pointer, and magnetic buttons */
d.addEventListener('pointermove',e=>{const c=e.target.closest&&e.target.closest('.spot');if(!c)return;const r=c.getBoundingClientRect();c.style.setProperty('--mx',(e.clientX-r.left)+'px');c.style.setProperty('--my',(e.clientY-r.top)+'px')},{passive:true});
if(fine&&!reduce)$$('[data-magnet]').forEach(b=>{b.style.transition='transform .25s cubic-bezier(.2,.7,.2,1), background-color .2s';b.addEventListener('pointermove',e=>{const r=b.getBoundingClientRect();b.style.transform='translate('+((e.clientX-r.left-r.width/2)*0.18)+'px,'+((e.clientY-r.top-r.height/2)*0.28)+'px)'});b.addEventListener('pointerleave',()=>{b.style.transform=''})});

/* live clock */
const clocks=$$('[data-clock]');
const tick=()=>clocks.forEach(c=>{try{c.textContent=new Intl.DateTimeFormat('en-IN',{hour:'numeric',minute:'2-digit',hour12:true,timeZone:c.dataset.tz}).format(new Date()).replace('am','AM').replace('pm','PM')}catch(e){}});
tick();setInterval(tick,20000);

/* numbers count up once */
const counts=$$('[data-count]');
if(!reduce&&IO){counts.forEach(c=>c.textContent='0');const co=new IntersectionObserver(es=>{for(const e of es)if(e.isIntersecting){co.unobserve(e.target);const el=e.target,to=+el.dataset.count,t0=performance.now();const step=t=>{const k=Math.min(1,(t-t0)/900);el.textContent=String(Math.round(to*(1-Math.pow(1-k,3))));if(k<1)requestAnimationFrame(step)};requestAnimationFrame(step)}},{threshold:0.6});counts.forEach(c=>co.observe(c))}

/* toast */
const toast=$('#toast');let tt;
const say=m=>{if(!toast)return;toast.textContent=m;toast.hidden=false;clearTimeout(tt);tt=setTimeout(()=>toast.hidden=true,2200)};

/* copy email */
const copy=async()=>{try{await navigator.clipboard.writeText(EMAIL);say('Email copied: '+EMAIL)}catch(e){say(EMAIL)}};
$$('[data-copy-email]').forEach(b=>b.addEventListener('click',copy));

/* stack explorer */
const layerBtns=$$('[data-layer]');
layerBtns.forEach(b=>b.addEventListener('click',()=>{layerBtns.forEach(x=>x.setAttribute('aria-pressed',String(x===b)));$$('[data-layer-panel]').forEach(p=>p.hidden=p.dataset.layerPanel!==b.dataset.layer)}));

/* tabs, with arrow keys */
const groups={};$$('[role=tab][data-tabs]').forEach(t=>(groups[t.dataset.tabs]=groups[t.dataset.tabs]||[]).push(t));
Object.values(groups).forEach(tabs=>{const pick=(t,focus)=>{tabs.forEach(x=>{const on=x===t;x.setAttribute('aria-selected',String(on));x.tabIndex=on?0:-1;const p=d.getElementById(x.getAttribute('aria-controls'));if(p)p.hidden=!on});if(focus)t.focus()};
tabs.forEach((t,i)=>{t.addEventListener('click',()=>pick(t));t.addEventListener('keydown',e=>{const k=e.key;let j=-1;if(k==='ArrowRight'||k==='ArrowDown')j=(i+1)%tabs.length;else if(k==='ArrowLeft'||k==='ArrowUp')j=(i-1+tabs.length)%tabs.length;else if(k==='Home')j=0;else if(k==='End')j=tabs.length-1;if(j>-1){e.preventDefault();pick(tabs[j],true)}})})});

/* loan lifecycle */
const steps=$$('[data-step]');
steps.forEach(b=>b.addEventListener('click',()=>{steps.forEach(x=>x.setAttribute('aria-pressed',String(x===b)));$$('[data-step-panel]').forEach(p=>p.hidden=p.dataset.stepPanel!==b.dataset.step)}));

/* CI/CD log runs while visible */
const log=$('[data-log]');
if(log){const lines=$$('li',log);let i=0,timer=null;const run=()=>{if(i<lines.length){lines[i].classList.add('done');i++}else{lines.forEach(l=>l.classList.remove('done'));i=0}};
if(reduce||!IO)lines.forEach(l=>l.classList.add('done'));else new IntersectionObserver(es=>{for(const e of es){if(e.isIntersecting&&!timer)timer=setInterval(run,650);if(!e.isIntersecting&&timer){clearInterval(timer);timer=null}}}).observe(log)}

/* filter all work by tech */
const pill=$('#filter-pill'),pillName=$('[data-filter-name]');let active=null;
const setFilter=tag=>{active=tag&&active!==tag?tag:null;root.classList.toggle('filtering',!!active);$$('[data-tech]').forEach(el=>el.classList.toggle('match',!!active&&el.dataset.tech.split(' ').includes(active)));$$('[data-filter]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.filter===active)));if(pill){pill.hidden=!active;if(pillName)pillName.textContent=active?TECH[active]:''}};
$$('[data-filter]').forEach(b=>b.addEventListener('click',()=>setFilter(b.dataset.filter)));
$$('[data-skill]').forEach(b=>b.addEventListener('click',()=>{active=null;setFilter(b.dataset.skill);const w=$('#work');if(w)w.scrollIntoView({behavior:reduce?'auto':'smooth'})}));
$$('[data-clear-filter]').forEach(b=>b.addEventListener('click',()=>setFilter(null)));

/* command menu */
const pal=$('#palette'),inp=$('#palette-input'),opts=$$('[data-cmd]');let sel=0,back=null;
const visible=()=>opts.filter(o=>!o.hidden);
const mark=()=>{const v=visible();v.forEach((o,i)=>o.setAttribute('aria-selected',String(i===sel)));const s=v[sel];if(s){s.scrollIntoView({block:'nearest'});inp.setAttribute('aria-activedescendant',s.id)}};
opts.forEach((o,i)=>o.id='cmd-'+i);
const filterOpts=()=>{const q=inp.value.trim().toLowerCase();opts.forEach(o=>o.hidden=!!q&&!o.textContent.toLowerCase().includes(q));$$('[data-group]',pal).forEach(g=>{const list=g.nextElementSibling;g.hidden=!$$('[data-cmd]',list).some(o=>!o.hidden)});sel=0;mark()};
const openPal=()=>{if(!pal)return;back=d.activeElement;pal.hidden=false;inp.value='';filterOpts();inp.focus()};
const closePal=()=>{if(!pal||pal.hidden)return;pal.hidden=true;if(back&&back.focus)back.focus()};
const runCmd=o=>{if(!o)return;const a=o.dataset.cmd;closePal();if(a==='copy-email')copy();else if(a.startsWith('#')){const t=$(a);if(t)t.scrollIntoView({behavior:reduce?'auto':'smooth'})}else{const l=d.createElement('a');l.href=a;l.target='_blank';l.rel='noreferrer';d.body.appendChild(l);l.click();l.remove()}};
$$('[data-open-palette]').forEach(b=>b.addEventListener('click',openPal));
if(pal){pal.addEventListener('click',e=>{if(e.target===pal)closePal()});inp.addEventListener('input',filterOpts);
opts.forEach(o=>{o.addEventListener('click',()=>runCmd(o));o.addEventListener('pointermove',()=>{const v=visible();const i=v.indexOf(o);if(i>-1&&i!==sel){sel=i;mark()}})});
pal.addEventListener('keydown',e=>{const v=visible();if(e.key==='ArrowDown'){e.preventDefault();sel=(sel+1)%Math.max(1,v.length);mark()}else if(e.key==='ArrowUp'){e.preventDefault();sel=(sel-1+v.length)%Math.max(1,v.length);mark()}else if(e.key==='Enter'){e.preventDefault();runCmd(v[sel])}else if(e.key==='Escape'){e.preventDefault();closePal()}else if(e.key==='Tab'){e.preventDefault();inp.focus()}})}
d.addEventListener('keydown',e=>{const typing=/INPUT|TEXTAREA|SELECT/.test((e.target&&e.target.tagName)||'');if((e.key==='k'||e.key==='K')&&(e.metaKey||e.ctrlKey)){e.preventDefault();pal&&pal.hidden?openPal():closePal()}else if(e.key==='/'&&!typing&&pal&&pal.hidden){e.preventDefault();openPal()}else if(e.key==='Escape'&&active){setFilter(null)}});
`;

export const enhanceScript =
  "{" + body.replace("__EMAIL__", JSON.stringify(profile.email)).replace("__TECH__", JSON.stringify(tech)) + "}";
