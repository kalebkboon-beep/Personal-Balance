/* One navigation owner. World is rendered directly, without legacy renderers. */
(function(){
 const bar=document.getElementById('primaryNav'), main=document.getElementById('main');
 const groups=[['Marvel & Intelligence',['marvel','connected','utva','ushield','uroom','udoom','uquiz','uvoice','ciadmin','cidatabase','cifav']],['Persoonlijke interesses',['books','scout','work','study','garmin','mlread']],['Ontspanning',['mlroom','mlplant','mlfidget','mllab','nsound','nsandbox','ndopamine']],['Instellingen & Dot',['dot','mldot','mlsettings','profile','privacy','settings','more']]];
 const names={mlroom:'Personal Sanctuary',mlplant:'Digital Terrarium',mlfidget:'Fidget Studio',mllab:'Stark Industries Lab',mlread:'Reading Retreat',mldot:'Dot-overdracht',mlsettings:'Snelkoppelingen & back-up',marvel:'Marvel',utva:'TVA Archives',ushield:'S.H.I.E.L.D. Database',uroom:'Stark Lab / Sanctum',udoom:'Doom Intelligence',uquiz:'Expert Mode',uvoice:'Voice Protocol',more:'Overige instellingen',books:'Boeken',scout:'Scouting',work:'Werk',study:'Studie',garmin:'Garmin',dot:'Dot Companion',profile:'Profiel',privacy:'Privacy & back-up',settings:'Instellingen'};
 function sync(){let g=typeof cleanGroups!=='undefined'?cleanGroups.find(x=>x[1]===tab||x[2].includes(tab)):null;let k=g?.[1]||tab;if(['marvel','more','mlworld'].includes(k))k='mlworld';for(const b of bar.children){let active=b.dataset.dest===k;b.classList.toggle('active',active);if(active)b.setAttribute('aria-current','page');else b.removeAttribute('aria-current')}document.querySelector('header small').textContent='PERSONAL BALANCE / 6.4.6'}
 function world(){
 const opened=new Set([...main.querySelectorAll('details[open] > summary')].map(e=>e.textContent));
 const used=new Set(groups.flatMap(g=>g[1]));const all=typeof cleanGroups!=='undefined'?cleanGroups.flatMap(g=>g[2]):[];
 const hidden=typeof n6==='function'&&Array.isArray(n6().hidden)?n6().hidden:[];
 const section=document.createElement('section');section.id='world645';const h=document.createElement('h2');h.textContent='Mijn wereld';section.append(h);
 for(const [label,keys] of [...groups,['Alle overige hulpmiddelen',[...new Set(all)].filter(k=>!used.has(k)&&k!=='mlworld')]]){
 const d=document.createElement('details'),s=document.createElement('summary');s.textContent=label;d.append(s);d.open=opened.has(label);
 const links=document.createElement('div');links.className='cleanlinks';for(const k of keys){if(hidden.includes(k)&&k!=='mlsettings')continue;const b=document.createElement('button');b.type='button';b.textContent=names[k]||(typeof cleanLabels!=='undefined'?cleanLabels[k]:null)||(typeof tabs!=='undefined'?tabs[k]:null)||k;b.addEventListener('click',()=>go(k));links.append(b)}if(!links.children.length)links.textContent='Geen zichtbare hulpmiddelen.';d.append(links);section.append(d)}
 main.replaceChildren(section);document.documentElement.classList.toggle('calm64',typeof calm==='function'&&calm().simple);const toggle=document.querySelector('#calmBar button');if(toggle&&typeof calm==='function'){toggle.textContent='Rustige weergave: '+(calm().simple?'aan':'uit');toggle.setAttribute('aria-pressed',String(calm().simple))}
 }
 for(const b of bar.children){if(typeof cleanIcon==='function')b.firstElementChild.outerHTML=cleanIcon(b.dataset.dest==='mlworld'?'more':b.dataset.dest);b.onclick=()=>go(b.dataset.dest)}
 function kMental(k){return k!=='mlworld'&&typeof mlScreen==='function'&&typeof mlLabels!=='undefined'&&Object.hasOwn(mlLabels,k)}
 const old=render;render=function(){try{if(tab==='mlworld')world();else if(kMental(tab)){main.innerHTML=mlScreen(tab)}else return old.apply(this,arguments)}finally{sync()}};
 const oldGo=go;go=function(k){if(k==='mlworld'){tab=k;world();sync();window.scrollTo(0,0)}else if(kMental(k)){tab=k;render();window.scrollTo(0,0)}else if(k.startsWith('ml')){main.textContent='Deze module is niet geladen. Open de app opnieuw nadat alle updatebestanden zijn gepubliceerd.'}else oldGo(k)};
 // Recover the world view if a legacy callback replaces the content.
 new MutationObserver(()=>{if(tab==='mlworld'&&!main.querySelector('#world645'))world()}).observe(main,{childList:true});
 sync();
})();
