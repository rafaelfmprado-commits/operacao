/* Padrão único de cabeçalho (20/12/2026). Só reorganiza o que já existe: os botões continuam os mesmos. */
(function(){
 var h=document.querySelector('header.band');if(!h||h.classList.contains('ux'))return;
 var w=h.querySelector('.wrap')||h,top=w.querySelector('.top');if(!top)return;
 h.classList.add('ux');
 // Ranking de lojas (Rafael, 20/12): o franqueado vê só a própria loja. A lista com todas fica só no link da franqueadora (?rede=1).
 if(!new URLSearchParams(location.search).has('rede')){var rs=document.createElement('style');rs.textContent='nav.menu:has(#list){display:none!important}.wrap.grid:has(nav.menu #list){grid-template-columns:minmax(0,1fr)!important}';document.head.appendChild(rs)}
 var emb=false;try{emb=window.self!==window.top}catch(e){emb=true}
 if(emb)document.documentElement.classList.add('ux-emb');
 var r2=document.createElement('div');r2.className='ux-r2';top.after(r2);
 var app=null,a=h.querySelector('#a-99');
 if(a)app=a.closest('.sel')||a.closest('.seg');else app=h.querySelector('nav.app,div.app');
 if(app)r2.appendChild(app);
 var mes=h.querySelector('#s-mes');if(mes)r2.appendChild(mes.closest('.sel')||mes);
 var tg=w.querySelector(':scope>p.tg');if(tg){tg.classList.add('ux-chip');r2.appendChild(tg)}
 var m=document.querySelector('meta[name="ux-selo"]');
 if(m&&m.content){var s=document.createElement('span');s.className='ux-chip ux-selo';s.textContent=m.content;r2.appendChild(s)}
 if(!h.querySelector('#s-loja')){
  var bu=h.querySelector('#b-usina'),mk=bu&&(bu.closest('.sel')||bu.closest('.seg'));
  var c=document.createElement('span');c.className='ux-rede';c.textContent='Rede toda';
  if(mk&&mk.parentNode)mk.parentNode.insertBefore(c,mk);else top.appendChild(c);
 }
 if(!emb){
  var b=document.createElement('a');b.className='ux-back';b.textContent='‹ Página da praça';
  var PR=['botafogo','campo-grande','freguesia','meier','nilopolis','nova-iguacu','recreio','rio-2','tijuca','vila-valqueire'];
  var nm=function(x){return String(x||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/^(usina|mesh)[ -]+(burger[ -]+)?/,'').trim().replace(/\s+/g,'-')};
  var go=function(){var p=new URLSearchParams(location.search).get('loja')||'';var sl=nm(p);
   var sel=document.getElementById('s-loja');
   if(PR.indexOf(sl)<0&&sel&&sel.value){sl=nm(sel.value);if(PR.indexOf(sl)<0&&sel.selectedIndex>=0)sl=nm(sel.options[sel.selectedIndex].text)}
   var mk=(document.body.classList.contains('mesh')||/^mesh-/.test(p))?'mesh':'usina';
   return PR.indexOf(sl)>=0?(window.__sala?'/operacao/rede/':'/operacao/')+sl+'/'+((window.__cod||{})[sl]&&!window.__sala?'?c='+window.__cod[sl]:'')+'#marca='+mk:(window.__sala?'/operacao/projeto/':'')};
  b.href=go();b.addEventListener('click',function(){b.href=go()});
  if(!new URLSearchParams(location.search).get('loja')&&!document.getElementById('s-loja'))b.textContent='‹ Sala do projeto';
  var rf='';try{rf=document.referrer?new URL(document.referrer):''}catch(e){}
  if(rf&&rf.host===location.host&&/\/operacao\/projeto\//.test(rf.pathname)){b.textContent='‹ Sala do projeto';go=function(){return rf.pathname+rf.hash};b.href=go()}
  var NP={'botafogo':'Botafogo','campo-grande':'Campo Grande','freguesia':'Freguesia','meier':'Méier','nilopolis':'Nilópolis','nova-iguacu':'Nova Iguaçu','recreio':'Recreio','rio-2':'Rio 2','tijuca':'Tijuca','vila-valqueire':'Vila Valqueire'};
  var rot=function(){var m=/\/operacao\/(?:rede\/)?([a-z0-9-]+)\//.exec(go()||'');b.textContent=m&&NP[m[1]]?'‹ Página da praça: '+NP[m[1]]:'‹ Sala do projeto'};
  rot();document.addEventListener('change',function(){setTimeout(rot,0)});document.addEventListener('click',function(){setTimeout(rot,0)});
  if(go())w.insertBefore(b,top); // página aberta sem praça definida não leva a lugar nenhum
 }
})();
