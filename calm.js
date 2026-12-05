/* 6.4: calm presentation, without replacing existing storage */
const calm=()=>db.calm64 ||= {simple:true};
const calmOpen=new Map();let calmLast='';
function calmToggle(){calm().simple=!calm().simple;save();render()}
const calmRender=render;
render=function(){
 if(calmLast===tab)document.querySelectorAll('#main details[data-calm-key]').forEach(d=>calmOpen.set(tab+'|'+d.dataset.calmKey,d.open));
 calmRender();calmLast=tab;
 document.documentElement.classList.toggle('calm64',calm().simple);
 const m=$('#main');let head=document.querySelector('header');head.querySelector('small').textContent='PERSONAL BALANCE / 6.4';head.querySelector('h1').textContent='Personal Balance';
 let bar=$('#calmBar');if(!bar){bar=document.createElement('div');bar.id='calmBar';head.append(bar)}
 bar.innerHTML=`<button onclick="calmToggle()" aria-pressed="${calm().simple}">${calm().simple?'Rustige weergave: aan':'Rustige weergave: uit'}</button><button onclick="go('mlhelp')">Directe hulp</button><button onclick="go('mlsettings')">Instellingen</button>`;
 let group=cleanGroups.find(g=>g[2].includes(tab));let active=group?.[1]||tab;if(['marvel','more','mlworld'].includes(active))active='mlworld';
 document.querySelectorAll('#nav button').forEach(b=>{let k=b.getAttribute('onclick')?.match(/go\('([^']+)'\)/)?.[1];b.classList.toggle('active',k===active);if(k===active)b.setAttribute('aria-current','page');else b.removeAttribute('aria-current')});
 if(tab==='day'&&calm().simple){for(const e of [...m.children]){if(e.tagName==='DETAILS'||e.id==='rpCard'||e.querySelector('select[onchange="nMode(this.value)"]')||e.querySelector('h2')?.textContent==='Volgende stap')continue;let d=document.createElement('details'),s=document.createElement('summary');s.textContent=e.querySelector('h2')?.textContent||'Snel naar';d.append(s);m.insertBefore(d,e);d.append(e)}}
 let counts={};m.querySelectorAll('details').forEach(d=>{let title=d.querySelector(':scope > summary')?.textContent.trim()||'Menu';let key=title+'-'+(counts[title]=(counts[title]||0)+1);d.dataset.calmKey=key;if(calmOpen.has(tab+'|'+key))d.open=calmOpen.get(tab+'|'+key)});
};
// Date-based shift selection respects manual overrides, including old routines.
sMatch=function(x,d){let p=sProfile(d);return (x.days||[0,1,2,3,4,5,6]).includes(d.getDay())&&(x.profiles?x.profiles.includes(p):(!x.shift||x.shift==='all'||(x.shift==='early'?(p==='early'||p==='sat'):p==='late')))};
// Keep roulette immediate in calm mode and read unsaved text before choosing.
sSpin=function(){let input=$('#sChoices');if(input&&input.value!==s62().choices){s62().choices=input.value;save();$('#sWheel').innerHTML=sWheel()}if(input)$('#sWheel').innerHTML=sWheel();let a=sOptions(),r=$('#sResult'),g=$('#sDisc');if(!r||!g)return;if(!a.length){r.textContent='Voeg eerst een optie toe.';return}let i=Math.floor(Math.random()*a.length),angle=1440-(i+.5)*360/a.length;g.style.transform=`rotate(${angle}deg)`;r.textContent=a[i];if(!calm().simple&&!n6().quiet&&n6().mode!=='Overprikkeld'&&!matchMedia('(prefers-reduced-motion: reduce)').matches)g.animate?.([{transform:'rotate(0deg)'},{transform:`rotate(${angle}deg)`}],{duration:900,easing:'ease-out'})};
// Persist timer deadline, not interval ticks. No background alarm promised.
const calmTimerKey='pb64.timer';
function calmTimerSave(){try{localStorage.setItem(calmTimerKey,JSON.stringify({total:nTotal,left:nLeft,end:nEnd,running:nRunning,finished:nFinished}))}catch{}}
for(const name of ['nTimer','nResume','nPause','nStop','nPreset']){let old=window[name];window[name]=function(...args){let result=old(...args);calmTimerSave();return result}}
try{let t=JSON.parse(localStorage.getItem(calmTimerKey));if(t&&Number.isFinite(t.total)&&t.total>=60000&&t.total<=10800000&&Number.isFinite(t.left)&&t.left>=0&&t.left<=t.total){nTotal=t.total;nLeft=t.left;nEnd=t.end;nRunning=!!t.running&&Number.isFinite(t.end);nFinished=!!t.finished;if(nRunning){nClock();if(nRunning)nTick=setInterval(nClock,200)}}}catch{}
window.addEventListener('pagehide',calmTimerSave);document.addEventListener('visibilitychange',()=>{if(!document.hidden){nClock();calmTimerSave()}});
render();
