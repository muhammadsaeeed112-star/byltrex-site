/* Byltrex guided chat: asks a few questions and emails the answers via Web3Forms. No AI, no server. */
(function(){
  if(window.__bxChat)return;window.__bxChat=1;
  var KEY='f97648e5-378b-4b47-81a2-e4a6f8205142';
  var css=''+
  '.bxc-btn{position:fixed;right:24px;bottom:24px;z-index:90;height:56px;padding:0 22px 0 18px;border-radius:999px;border:0;background:#B6F23C;color:#0A0C0F;font:600 15px/1 Inter,system-ui,sans-serif;display:flex;align-items:center;gap:10px;cursor:pointer;box-shadow:0 10px 30px rgba(0,0,0,.45),0 0 0 1px rgba(182,242,60,.4);transition:transform .2s}'+
  '.bxc-btn:hover{transform:translateY(-2px)}.bxc-btn:focus-visible{outline:2px solid #fff;outline-offset:3px}'+
  '.bxc-btn svg{width:22px;height:22px;flex-shrink:0}'+
  '.bxc-btn.hide{display:none}'+
  '.bxc{position:fixed;right:24px;bottom:24px;z-index:91;width:380px;max-width:calc(100vw - 32px);height:560px;max-height:calc(100vh - 48px);background:#0D1014;border:1px solid #2A313B;border-radius:20px;box-shadow:0 24px 60px rgba(0,0,0,.6);display:none;flex-direction:column;overflow:hidden;font:400 15px/1.5 Inter,system-ui,sans-serif;color:#E8ECF1}'+
  '.bxc.open{display:flex;animation:bxcIn .22s ease-out}@keyframes bxcIn{from{opacity:0;transform:translateY(12px)}to{opacity:1;transform:none}}'+
  '.bxc-h{display:flex;align-items:center;gap:12px;padding:16px 16px 14px 18px;border-bottom:1px solid #1C2128;background:#11151A}'+
  '.bxc-h .lg{width:36px;height:36px;border-radius:10px;flex-shrink:0;display:block}'+
  '.bxc-h b{display:block;font:600 15px/1.2 "Space Grotesk",Inter,sans-serif;color:#fff}'+
  '.bxc-h small{display:flex;align-items:center;gap:6px;font-size:12px;color:#8C95A1;margin-top:3px}'+
  '.bxc-h small i{width:7px;height:7px;border-radius:50%;background:#B6F23C;display:inline-block}'+
  '.bxc-x{margin-left:auto;width:36px;height:36px;border-radius:10px;border:1px solid #2A313B;background:transparent;color:#B3BBC5;cursor:pointer;font-size:20px;line-height:1}'+
  '.bxc-x:hover{color:#fff;border-color:#636C79}.bxc-x:focus-visible{outline:2px solid #B6F23C;outline-offset:2px}'+
  '.bxc-b{flex:1;overflow-y:auto;padding:18px 16px 8px;display:flex;flex-direction:column;gap:10px;scroll-behavior:smooth}'+
  '.bxc-m{position:static;width:auto;height:auto;animation:none;max-width:86%;padding:10px 14px;border-radius:16px;white-space:pre-line;word-wrap:break-word}'+
  '.bxc-m.bxc-a{align-self:flex-start;background:#161B21;border:1px solid #1F252D;border-bottom-left-radius:6px}'+
  '.bxc-m.bxc-u{align-self:flex-end;background:rgba(182,242,60,.12);border:1px solid rgba(182,242,60,.3);color:#fff;border-bottom-right-radius:6px}'+
  '.bxc-m a{color:#B6F23C}'+
  '.bxc-dots{align-self:flex-start;padding:12px 14px;background:#161B21;border:1px solid #1F252D;border-radius:16px;border-bottom-left-radius:6px;display:flex;gap:4px}'+
  '.bxc-dots i{width:6px;height:6px;border-radius:50%;background:#8C95A1;animation:bxcD 1s infinite}.bxc-dots i:nth-child(2){animation-delay:.15s}.bxc-dots i:nth-child(3){animation-delay:.3s}'+
  '@keyframes bxcD{0%,80%,100%{opacity:.3}40%{opacity:1}}'+
  '.bxc-o{display:flex;flex-wrap:wrap;gap:8px;padding:2px 0 6px}'+
  '.bxc-o button{min-height:40px;padding:8px 14px;border-radius:999px;border:1px solid rgba(182,242,60,.45);background:transparent;color:#E8ECF1;font:500 14px/1.2 Inter,system-ui,sans-serif;cursor:pointer;text-align:left}'+
  '.bxc-o button:hover{background:rgba(182,242,60,.1);color:#fff}.bxc-o button:focus-visible{outline:2px solid #B6F23C;outline-offset:2px}'+
  '.bxc-o button.sk{border-color:#2A313B;color:#B3BBC5}'+
  '.bxc-f{border-top:1px solid #1C2128;padding:12px;background:#11151A}'+
  '.bxc-f form{display:flex;flex-direction:row;align-items:stretch;gap:8px;margin:0}'+
  '.bxc-f input,.bxc-f textarea{flex:1;min-width:0;min-height:46px;padding:11px 14px;border-radius:12px;border:1px solid #636C79;background:#0A0C0F;color:#fff;font:400 16px/1.4 Inter,system-ui,sans-serif;resize:none}'+
  '.bxc-f input:focus,.bxc-f textarea:focus{outline:none;border-color:#B6F23C}'+
  '.bxc-f input:disabled,.bxc-f textarea:disabled{opacity:.45}'+
  '.bxc-f .bxc-go{width:46px;height:46px;flex-shrink:0;border-radius:12px;border:0;background:#B6F23C;color:#0A0C0F;cursor:pointer;display:flex;align-items:center;justify-content:center}'+
  '.bxc-f .bxc-go:disabled{opacity:.35;cursor:default}.bxc-f .bxc-go svg{width:20px;height:20px}'+
  '.bxc-f .bxc-go:focus-visible{outline:2px solid #fff;outline-offset:2px}'+
  '.bxc-err{color:#FF8A8A;font-size:13px;margin:6px 2px 0;display:none}.bxc-err.show{display:block}'+
  '.bxc-p{font-size:12px;color:#8C95A1;margin:8px 2px 0}.bxc-p a{color:#B3BBC5}'+
  '.bxc .bxc-hpl{position:absolute;left:-9999px}'+
  '@media(max-width:560px){.bxc-btn{right:16px;bottom:16px;height:52px;padding:0 18px 0 16px}'+
  '.bxc{right:0;bottom:0;width:100%;max-width:100%;height:100%;max-height:100%;border-radius:0;border:0}}'+
  '@media(prefers-reduced-motion:reduce){.bxc.open{animation:none}.bxc-dots i{animation:none;opacity:.7}.bxc-b{scroll-behavior:auto}}';
  var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);

  var btn=document.createElement('button');btn.type='button';btn.className='bxc-btn';btn.setAttribute('aria-label','Chat with Byltrex');
  btn.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg><span>Chat with us</span>';
  var box=document.createElement('div');box.className='bxc';box.setAttribute('role','dialog');box.setAttribute('aria-label','Chat with Byltrex');
  box.innerHTML='<div class="bxc-h"><img class="lg" src="/favicon.svg" alt="" width="36" height="36"><div><b>Byltrex</b><small><i></i>Usually replies within one business day</small></div><button type="button" class="bxc-x" aria-label="Close chat">&times;</button></div>'+
    '<div class="bxc-b" aria-live="polite"></div>'+
    '<div class="bxc-f"><form novalidate><label class="bxc-hpl">Leave empty<input type="checkbox" tabindex="-1" autocomplete="off" class="bxc-hp"></label><input type="text" maxlength="1000" aria-label="Type your answer" placeholder="Choose an option above" disabled><button class="bxc-go" type="submit" aria-label="Send" disabled><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg></button></form>'+
    '<p class="bxc-err" role="alert"></p><p class="bxc-p">Your answers go only to us, through Web3Forms. <a href="/privacy/">Privacy Policy</a></p></div>';
  document.body.appendChild(btn);document.body.appendChild(box);

  var body=box.querySelector('.bxc-b'),form=box.querySelector('form'),inp=form.querySelector('input[type=text]'),go=form.querySelector('.bxc-go'),err=box.querySelector('.bxc-err'),hp=form.querySelector('.bxc-hp');
  var A={},started=false,step=null,pending=null;
  var reduce=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;

  function scroll(){body.scrollTop=body.scrollHeight;}
  function add(cls,html){var d=document.createElement('div');d.className='bxc-m '+cls;if(cls==='bxc-u')d.textContent=html;else d.innerHTML=html;body.appendChild(d);scroll();return d;}
  function say(text,cb){
    var t=document.createElement('div');t.className='bxc-dots';t.innerHTML='<i></i><i></i><i></i>';body.appendChild(t);scroll();
    setTimeout(function(){t.remove();add('bxc-a',text);if(cb)cb();},reduce?0:Math.min(900,350+text.length*6));
  }
  function lock(ph){inp.value='';inp.disabled=true;go.disabled=true;inp.placeholder=ph||'Choose an option above';inp.type='text';err.classList.remove('show');}
  function options(list,cb){
    var w=document.createElement('div');w.className='bxc-o';
    list.forEach(function(o){var b=document.createElement('button');b.type='button';b.textContent=o;if(o==='Skip')b.className='sk';
      b.addEventListener('click',function(){w.remove();add('bxc-u',o);cb(o);});w.appendChild(b);});
    body.appendChild(w);scroll();lock();var f=w.querySelector('button');if(f&&matchMedia('(pointer:fine)').matches)f.focus();
  }
  function ask(ph,type,cb,opt){
    inp.disabled=false;go.disabled=false;inp.type=type||'text';inp.placeholder=ph;inp.value='';
    if(type==='email'){inp.setAttribute('autocomplete','email');inp.setAttribute('inputmode','email');}else{inp.setAttribute('autocomplete',type==='name'?'name':'off');inp.removeAttribute('inputmode');}
    if(type==='name')inp.type='text';
    inp.maxLength=type==='email'?200:(type==='name'?100:1000);pending={cb:cb,type:type,opt:opt};
    if(opt){var w=document.createElement('div');w.className='bxc-o';var s=document.createElement('button');s.type='button';s.className='sk';s.textContent='Skip';
      s.addEventListener('click',function(){w.remove();add('bxc-u','Skip');var p=pending;pending=null;lock();p.cb('');});w.appendChild(s);body.appendChild(w);scroll();pending.skip=w;}
    inp.focus();
  }
  form.addEventListener('submit',function(e){
    e.preventDefault();if(!pending)return;var v=inp.value.trim();
    if(!v){err.textContent=pending.opt?'Type an answer or tap Skip.':'Please type an answer.';err.classList.add('show');return;}
    if(pending.type==='email'&&!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)){err.textContent='That email doesn\u2019t look right. Please check it.';err.classList.add('show');return;}
    if(v.length>1000)v=v.slice(0,1000);
    var p=pending;pending=null;if(p.skip)p.skip.remove();add('bxc-u',v);lock();p.cb(v);
  });
  inp.addEventListener('input',function(){err.classList.remove('show');});

  var CC=['AI fronter bots','Hosted VICIdial dialer'];
  function start(){
    say('Hi, this is Byltrex. A few quick questions and we\u2019ll get back to you by email.\n\nWhat are you looking for?',function(){
      options(['AI fronter bots','Hosted VICIdial dialer','AI voice agents','SaaS & automation','Something else'],function(v){A.service=v;
        if(CC.indexOf(v)>-1)dialer();else need();});
    });
  }
  function dialer(){say('Which dialer do you use now?',function(){options(['VICIdial','Another dialer','No dialer yet'],function(v){A.dialer=v;seats();});});}
  function seats(){say('How many agent seats?',function(){options(['1\u201310','11\u201330','31\u2013100','100+'],function(v){A.seats=v;
    if(A.service==='AI fronter bots')campaign();else name();});});}
  function campaign(){say('Which campaign?',function(){options(['Medicare','ACA','Other'],function(v){A.campaign=v;name();});});}
  function need(){say('In a sentence or two, what do you need?',function(){ask('Type here\u2026','text',function(v){A.need=v;name();});});}
  function name(){say('Got it. What\u2019s your name?',function(){ask('Your name','name',function(v){A.name=v;email();});});}
  function email(){say('Thanks, '+esc(first())+'. What email should we reply to?',function(){ask('you@company.com','email',function(v){A.email=v;extra();});});}
  function extra(){say('Anything else we should know? Company name, timeline, questions. You can skip this.',function(){ask('Optional','text',function(v){A.extra=v;send();},true);});}
  function first(){return (A.name||'there').split(' ')[0];}
  function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];});}

  function lines(){
    var L=[['Service',A.service],['Dialer',A.dialer],['Agent seats',A.seats],['Campaign',A.campaign],['What they need',A.need],['Name',A.name],['Email',A.email],['Anything else',A.extra],['Page',location.pathname]];
    return L.filter(function(l){return l[1];});
  }
  function send(){
    var t=document.createElement('div');t.className='bxc-dots';t.innerHTML='<i></i><i></i><i></i>';body.appendChild(t);scroll();
    var subj='New chat lead: '+A.service+' \u2013 '+A.name+(A.seats?' ('+A.seats+' seats)':'');
    var fd=new FormData();fd.append('access_key',KEY);fd.append('subject',subj);fd.append('from_name','Byltrex website chat');fd.append('replyto',A.email);
    if(hp.checked)fd.append('botcheck','on');
    lines().forEach(function(l){fd.append(l[0],l[1]);});
    var ctrl=('AbortController' in window)?new AbortController():null;var tm=ctrl?setTimeout(function(){ctrl.abort();},15000):null;
    fetch('https://api.web3forms.com/submit',{method:'POST',body:fd,headers:{Accept:'application/json'},signal:ctrl?ctrl.signal:undefined})
      .then(function(r){return r.json();})
      .then(function(r){if(!r.success)throw 0;t.remove();
        add('bxc-a','Thanks, '+esc(first())+'. Muhammad will reply to '+esc(A.email)+' within one business day. Check your spam folder for muhammad@byltrex.com.');
        lock('Chat sent');})
      .catch(function(){t.remove();
        var href='mailto:muhammad@byltrex.com?subject='+encodeURIComponent(subj)+'&body='+encodeURIComponent(lines().map(function(l){return l[0]+': '+l[1];}).join('\n'));
        add('bxc-a','Sorry, that didn\u2019t send. <a href="'+href+'">Send it by email instead</a> (your answers are filled in).');
        lock('');})
      .finally(function(){if(tm)clearTimeout(tm);});
  }

  var last=null;
  function openChat(){last=document.activeElement;box.classList.add('open');btn.classList.add('hide');
    if(!started){started=true;start();}else{var f=box.querySelector('.bxc-o button')||(!inp.disabled&&inp);if(f)f.focus();else box.querySelector('.bxc-x').focus();}}
  function closeChat(){box.classList.remove('open');btn.classList.remove('hide');btn.focus();}
  btn.addEventListener('click',openChat);
  box.querySelector('.bxc-x').addEventListener('click',closeChat);
  box.addEventListener('keydown',function(e){if(e.key==='Escape'){e.stopPropagation();closeChat();}});
  /* hide the chat button while the Get a Quote popup is open */
  var modal=document.querySelector('.modal');
  if(modal&&'MutationObserver' in window){new MutationObserver(function(){var on=getComputedStyle(modal).display!=='none';btn.style.visibility=on?'hidden':'';}).observe(modal,{attributes:true,attributeFilter:['class','style']});}
})();
