/* Final navigation owner: always four destinations, including legacy screens. */
const fix641Render=render;
render=function(){
 fix641Render();
 const nav=document.getElementById('nav'),main=document.getElementById('main');
 const group=cleanGroups.find(g=>g[1]===tab||g[2].includes(tab));
 const active=tab==='mlworld'||['marvel','more'].includes(group?.[1]||tab)?'mlworld':group?.[1]||tab;
 nav.innerHTML=[['day','Vandaag','day'],['adaptive','Planning','adaptive'],['energy','Balans','energy'],['mlworld','Mijn wereld','more']].map(([k,label,icon])=>`<button onclick="go('${k}')" class="${active===k?'active':''}" ${active===k?'aria-current="page"':''}>${cleanIcon(icon)}<span>${label}</span></button>`).join('');
 document.querySelector('header small').textContent='PERSONAL BALANCE / 6.4.1';
 if(tab==='day'){
  const extra=main.querySelector('.cleanextra');if(extra)extra.remove();
  for(const el of [...main.children]){if(el.id==='rpCard')continue;const text=el.textContent; if(/INTELLIGENCE NETWORK|MULTIVERSE PROTOCOL|STARK NETWORK \/ OFFLINE TERMINAL/.test(text))el.remove();}
  const next=[...main.children].find(e=>e.querySelector('h2')?.textContent==='Volgende stap');const routine=main.querySelector('#rpCard');if(next)main.prepend(next);if(routine)main.insertBefore(routine,next?.nextSibling||main.firstChild);
 }
};
render();
