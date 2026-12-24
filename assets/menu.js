/* phone menu: built from the links already in the header, so there is one list to maintain */
(function(){
  var h=document.querySelector('header'),n=h&&h.querySelector('.nav-links');if(!n)return;
  var b=document.createElement('button');b.type='button';b.className='mb';b.setAttribute('aria-expanded','false');b.setAttribute('aria-controls','mobileMenu');b.setAttribute('aria-label','Open menu');
  b.innerHTML='<svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path class="l1" d="M4 7h16"/><path class="l2" d="M4 12h16"/><path class="l3" d="M4 17h16"/></svg>';
  var p=document.createElement('nav');p.id='mobileMenu';p.className='mm';p.hidden=true;p.setAttribute('aria-label','Menu');
  n.querySelectorAll('a:not(.btn)').forEach(function(a){p.appendChild(a.cloneNode(true))});
  n.appendChild(b);h.appendChild(p);
  function set(o,f){p.hidden=!o;b.setAttribute('aria-expanded',o);b.setAttribute('aria-label',o?'Close menu':'Open menu');h.classList.toggle('mo',o);if(f)b.focus()}
  b.addEventListener('click',function(){set(p.hidden)});
  p.addEventListener('click',function(e){if(e.target.closest('a'))set(false)});
  document.addEventListener('keydown',function(e){if(e.key==='Escape'&&!p.hidden)set(false,true)});
  document.addEventListener('click',function(e){if(!p.hidden&&!h.contains(e.target))set(false)});
  window.matchMedia('(min-width:901px)').addEventListener('change',function(m){if(m.matches)set(false)});
})();
