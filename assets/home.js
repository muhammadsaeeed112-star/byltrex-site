/* homepage: quote form, call animation, small page behaviour */
(function(){
  var modal=document.getElementById('formModal');
  var form=document.getElementById('contactForm');
  var formView=document.getElementById('formView');
  var thanks=document.getElementById('thanksView');
  var btn=document.getElementById('btnSubmit');
  var msg=document.getElementById('formMsg');
  var lastFocus=null,lastPre=null;
  document.getElementById('yr').textContent=new Date().getFullYear();

  /* pause the call animation when it is off screen */
  var gate=document.getElementById('gate');
  if('IntersectionObserver' in window){
    var io=new IntersectionObserver(function(es){es.forEach(function(e){e.target.classList.toggle('paused',!e.isIntersecting);});});
    [gate,document.getElementById('wave')].forEach(function(el){if(el)io.observe(el);});
    /* chat button turns dark while it sits on the lime section */
    var cta=document.getElementById('get-started-cta');
    if(cta)new IntersectionObserver(function(es){es.forEach(function(e){document.body.classList.toggle('on-lime',e.isIntersecting);});},{rootMargin:'-88% 0px 0px 0px'}).observe(cta);
  }
  /* steps light up from 01 to 04 while scrolling */
  var steps=document.querySelector('.steps');
  if(steps&&!(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches)){
    var st=steps.querySelectorAll('.step'),tick=false;
    var draw=function(){
      tick=false;var r=steps.getBoundingClientRect(),vh=window.innerHeight,tall=window.innerWidth<=900;
      var end=st[st.length-1].offsetTop;steps.style.setProperty('--b',Math.max(0,r.height-end-24)+'px');
      var p=tall?(vh*.62-r.top)/end:(vh*.86-r.top)/(vh*.42);
      p=Math.max(0,Math.min(1,p));steps.style.setProperty('--p',p.toFixed(3));
      st.forEach(function(el,i){
        var at=tall?(el.offsetTop/Math.max(1,end)):(i/(st.length-1));
        el.classList.toggle('on',p>0&&p>=Math.min(1,at)-.01);
      });
    };
    steps.classList.add('live');draw();
    var ask=function(){if(!tick){tick=true;requestAnimationFrame(draw);}};
    window.addEventListener('scroll',ask,{passive:true});window.addEventListener('resize',ask);
  }
  var pz=document.getElementById('pz');
  if(pz){pz.addEventListener('click',function(){var on=!gate.classList.contains('held');gate.classList.toggle('held',on);pz.setAttribute('aria-pressed',on);pz.textContent=on?'PLAY':'PAUSE';});}

  /* link each error message to its field for screen readers */
  form.querySelectorAll('.f').forEach(function(w){
    var el=w.querySelector('input,select,textarea'),err=w.querySelector('.err');
    if(el&&err){err.id='e-'+el.id;el.setAttribute('aria-describedby',err.id);}
  });

  function open(e){
    lastFocus=document.activeElement;
    formView.style.display='';thanks.classList.remove('show');msg.classList.remove('show');
    form.querySelectorAll('.f.bad').forEach(function(w){w.classList.remove('bad');});
    var pre=e&&e.currentTarget&&e.currentTarget.getAttribute&&e.currentTarget.getAttribute('data-service');
    var sel=document.getElementById('f-service');
    if(pre){sel.value=pre;lastPre=pre;}
    else if(lastPre&&sel.value===lastPre){sel.value='';lastPre=null;}
    modal.classList.add('open');modal.setAttribute('aria-hidden','false');
    document.body.classList.add('modal-open');
    if(window.matchMedia('(pointer:fine)').matches){setTimeout(function(){document.getElementById('f-name').focus();},50);}
    else{setTimeout(function(){modal.querySelector('.x').focus();},50);}
  }
  function close(){
    modal.classList.remove('open');modal.setAttribute('aria-hidden','true');
    document.body.classList.remove('modal-open');
    if(location.hash==='#get-started')history.replaceState(null,'',location.pathname);
    if(lastFocus)lastFocus.focus();
  }
  document.querySelectorAll('[data-open-form]').forEach(function(b){b.addEventListener('click',open);});
  if(location.hash==='#get-started')open();
  modal.addEventListener('click',function(e){
    if(e.target===modal||e.target.closest('[data-close]'))close();
  });
  document.addEventListener('keydown',function(e){
    if(!modal.classList.contains('open'))return;
    if(e.key==='Escape')close();
    if(e.key==='Tab'){
      var f=modal.querySelectorAll('button,a[href],input:not([type=hidden]):not([tabindex="-1"]),select,textarea');
      f=Array.prototype.filter.call(f,function(el){return el.offsetParent!==null;});
      if(!f.length)return;
      var first=f[0],last=f[f.length-1];
      if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus();}
      else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus();}
    }
  });

  function validate(){
    var ok=true;
    form.querySelectorAll('[required]').forEach(function(el){
      var wrap=el.closest('.f');var v=el.value.trim();
      var bad=!v||(el.type==='email'&&!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v));
      wrap.classList.toggle('bad',bad);el.setAttribute('aria-invalid',bad?'true':'false');if(bad)ok=false;
    });
    return ok;
  }
  form.addEventListener('input',function(e){var w=e.target.closest('.f');if(w&&w.classList.contains('bad')){w.classList.remove('bad');e.target.setAttribute('aria-invalid','false');}});
  form.addEventListener('change',function(e){var w=e.target.closest('.f');if(w&&w.classList.contains('bad')){w.classList.remove('bad');e.target.setAttribute('aria-invalid','false');}});

  form.addEventListener('submit',function(e){
    e.preventDefault();
    msg.classList.remove('show');
    if(!validate()){var b=form.querySelector('.f.bad input,.f.bad select,.f.bad textarea');if(b)b.focus();return;}
    document.getElementById('f-subject').value='New lead: '+form.service.value+' – '+form.company.value.trim()+' ('+form.agents_or_bots.value+')';
    btn.disabled=true;btn.textContent='Sending…';
    var data=new FormData(form);
    var first=(data.get('name')||'there').trim().split(' ')[0];
    var ctrl=('AbortController' in window)?new AbortController():null;
    var timer=ctrl?setTimeout(function(){ctrl.abort();},15000):null;
    fetch('https://api.web3forms.com/submit',{method:'POST',body:data,headers:{Accept:'application/json'},signal:ctrl?ctrl.signal:undefined})
      .then(function(r){return r.json();})
      .then(function(res){
        if(!res.success)throw new Error(res.message||'Submission failed');
        document.getElementById('thanksName').textContent=first;
        form.reset();formView.style.display='none';thanks.classList.add('show');document.getElementById('thanksTitle').focus();
      })
      .catch(function(){
        var labels=[['name','Name'],['company','Company'],['email','Email'],['phone','Phone / WhatsApp'],['service','Service'],['agents_or_bots','Agent seats'],['timeline','Timeline'],['message','Message']];
        var body=labels.map(function(l){return l[1]+': '+(data.get(l[0])||'');}).join('\n');
        var href='mailto:muhammad@byltrex.com?subject='+encodeURIComponent(document.getElementById('f-subject').value)+'&body='+encodeURIComponent(body);
        msg.innerHTML='Something went wrong. Please try again, or <a href="'+href+'">send it by email instead</a> (your details are filled in).';
        msg.classList.add('show');
      })
      .finally(function(){if(timer)clearTimeout(timer);btn.disabled=false;btn.textContent='Send request';});
  });
})();
