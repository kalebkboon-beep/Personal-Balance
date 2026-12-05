// Navigation is independent of legacy dashboard rendering.
(function(){
 const bar=document.getElementById('primaryNav');
 function sync(){let g=typeof cleanGroups!=='undefined'?cleanGroups.find(x=>x[1]===tab||x[2].includes(tab)):null;let k=g?.[1]||tab;if(['marvel','more','mlworld'].includes(k))k='mlworld';for(const b of bar.children){let active=b.dataset.dest===k;b.classList.toggle('active',active);if(active)b.setAttribute('aria-current','page');else b.removeAttribute('aria-current')}document.querySelector('header small').textContent='PERSONAL BALANCE / 6.4.2'}
 for(const b of bar.children){if(typeof cleanIcon==='function')b.firstElementChild.outerHTML=cleanIcon(b.dataset.dest==='mlworld'?'more':b.dataset.dest)}
 const old=render;render=function(){try{return old.apply(this,arguments)}finally{sync()}};
 new MutationObserver(sync).observe(document.getElementById('nav'),{childList:true});sync();
})();
