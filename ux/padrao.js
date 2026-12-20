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
  var go=function(){var p=new URLSearchParams(location.search).get('loja')||'';var sl=p.replace(/^(usina|mesh)-/,'');
   var sel=document.getElementById('s-loja');
   if(!sl&&sel&&sel.value)sl=String(sel.value).replace(/^(usina|mesh)-/,'');
   var mk=(document.body.classList.contains('mesh')||/^mesh-/.test(p))?'mesh':'usina';
   return sl&&/^[a-z0-9-]+$/.test(sl)?'/operacao/'+sl+'/#marca='+mk:'/operacao/pracas/'};
  b.href=go();b.addEventListener('click',function(){b.href=go()});
  if(!new URLSearchParams(location.search).get('loja')&&!document.getElementById('s-loja'))b.textContent='‹ Todas as praças';
  w.insertBefore(b,top);
 }
})();
