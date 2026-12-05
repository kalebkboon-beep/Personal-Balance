// Navigation is independent of legacy dashboard rendering.
(function(){
 const bar=document.getElementById('primaryNav');
 function sync(){let g=typeof cleanGroups!=='undefined'?cleanGroups.find(x=>x[1]===tab||x[2].includes(tab)):null;let k=g?.[1]||tab;if(['marvel','more','mlworld'].includes(k))k='mlworld';for(const b of bar.children){let active=b.dataset.dest===k;b.classList.toggle('active',active);if(active)b.setAttribute('aria-current','page');else b.removeAttribute('aria-current')}document.querySelector('header small').textContent='PERSONAL BALANCE / 6.4.4'}
 for(const b of bar.children){if(typeof cleanIcon==='function')b.firstElementChild.outerHTML=cleanIcon(b.dataset.dest==='mlworld'?'more':b.dataset.dest)}
 function world(){
 const main=document.getElementById('main');
 const groups=[['Marvel & Intelligence', ['marvel','connected','utva','ushield','uroom','udoom','uquiz','uvoice']],['Persoonlijke interesses',['books','scout','work','study','garmin','mlread']],['Ontspanning',['mlroom','mlplant','mlfidget','mllab','nsound','nsandbox','ndopamine']],['Instellingen & Dot',['dot','mldot','mlsettings','profile','privacy','settings','more']]];
 const used=new Set(groups.flatMap(g=>g[1]));
 groups.push(['Alle overige hulpmiddelen', [...new Set(cleanGroups.flatMap(g=>g[2]))].filter(k=>!used.has(k)&&k!=='mlworld')]);
 const hidden=typeof n6==='function'?(n6().hidden||[]):[];
 main.innerHTML='<section><h2>Mijn wereld</h2>'+groups.map(([label,keys])=>'<details><summary>'+esc(label)+'</summary><div class="cleanlinks">'+keys.filter(k=>!hidden.includes(k)).map(k=>mlLink(k)).join('')+'</div></details>').join('')+'</section>';
 }
 const old=render;render=function(){try{if(tab==='mlworld'){try{old.apply(this,arguments)}catch(e){console.error(e)}world();}else return old.apply(this,arguments)}finally{sync()}};
 // Explicit navigation avoids legacy render callbacks replacing the destination.
 for(const b of bar.children){b.onclick=()=>{go(b.dataset.dest);if(tab==='mlworld'&&!document.querySelector('#main h2'))world();};}

 new MutationObserver(sync).observe(document.getElementById('nav'),{childList:true});sync();
})();
