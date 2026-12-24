/* Byltrex guided chat: answers common questions from written answers and emails leads via Web3Forms. No AI, no server. */
(function(){
  if(window.__bxChat)return;window.__bxChat=1;
  var KEY='f97648e5-378b-4b47-81a2-e4a6f8205142',MAIL='muhammad@byltrex.com',SK='bxc2';
  var F='Inter,system-ui,sans-serif',FD='"Space Grotesk",Inter,sans-serif';
  var css=''+
  '.bxc-btn{position:fixed;right:24px;bottom:24px;z-index:90;height:56px;padding:0 22px 0 18px;border-radius:999px;border:0;background:#B6F23C;color:#0A0C0F;font:600 15px/1 '+F+';display:flex;align-items:center;gap:10px;cursor:pointer;box-shadow:0 10px 30px rgba(0,0,0,.45),0 0 0 1px rgba(182,242,60,.4);transition:transform .2s,padding .25s,gap .25s}'+
  '.bxc-btn:hover{transform:translateY(-2px)}.bxc-btn:focus-visible{outline:2px solid #fff;outline-offset:3px}'+
  '.bxc-btn svg{width:22px;height:22px;flex-shrink:0}.bxc-btn span{overflow:hidden;white-space:nowrap;max-width:120px;transition:max-width .25s,opacity .2s}'+
  '.bxc-btn.hide{display:none}'+
  '.bxc{position:fixed;right:24px;bottom:24px;z-index:91;width:404px;max-width:calc(100vw - 32px);height:640px;max-height:calc(100vh - 48px);background:#0A0C0F;border:1px solid #2A313B;border-radius:24px;box-shadow:0 30px 80px rgba(0,0,0,.7);display:none;flex-direction:column;overflow:hidden;font:400 15px/1.55 '+F+';color:#E8ECF1;text-align:left}'+
  '.bxc.open{display:flex;animation:bxcIn .28s cubic-bezier(.2,.8,.2,1)}@keyframes bxcIn{from{opacity:0;transform:translateY(18px) scale(.98)}to{opacity:1;transform:none}}'+
  '.bxc-h{display:flex;align-items:center;gap:12px;padding:16px 14px 16px 18px;background:#11151A}'+
  '.bxc-h .bxc-lg{width:42px;height:42px;border-radius:12px;flex-shrink:0;display:block;}'+
  '.bxc-h>div{flex:1;min-width:0}.bxc-h b{display:block;font:600 17px/1.2 '+FD+';color:#fff}'+
  '.bxc-h small{display:block;font-size:12.5px;line-height:1.35;color:#8C95A1;margin-top:3px}'+
  '.bxc-ib{width:40px;height:40px;flex-shrink:0;border-radius:12px;border:0;background:transparent;color:#B3BBC5;cursor:pointer;display:flex;align-items:center;justify-content:center;padding:0}'+
  '.bxc-ib svg{width:19px;height:19px}.bxc-ib:hover{color:#fff;background:#1C2128}.bxc-ib:focus-visible{outline:2px solid #B6F23C;outline-offset:-2px}'+
  '.bxc-pg{height:3px;background:#1C2128;flex-shrink:0}.bxc-pg i{display:block;height:100%;width:100%;background:#B6F23C;transform:scaleX(0);transform-origin:0 0;transition:transform .5s cubic-bezier(.2,.7,.2,1)}'+
  '.bxc-b{flex:1;min-height:0;overflow-y:auto;overscroll-behavior:contain;padding:20px 16px 12px;display:flex;flex-direction:column;gap:10px;scrollbar-width:thin;scrollbar-color:#2A313B transparent}'+
  '.bxc-m{position:static;width:auto;height:auto;max-width:88%;margin:0;padding:11px 15px;border-radius:18px;white-space:pre-line;overflow-wrap:anywhere;animation:bxcM .25s ease-out}'+
  '@keyframes bxcM{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:none}}'+
  '.bxc-m.bxc-a{align-self:flex-start;background:#11151A;border:1px solid #1F252D;border-bottom-left-radius:6px}'+
  '.bxc-m.bxc-u{align-self:flex-end;background:#B6F23C;color:#0A0C0F;font-weight:500;border-bottom-right-radius:6px}'+
  '.bxc-m.bxc-a a{color:#B6F23C;text-decoration:underline;text-underline-offset:2px}'+
  '.bxc-w{align-self:flex-start;height:44px;padding:0 16px;background:#11151A;border:1px solid #1F252D;border-radius:18px;border-bottom-left-radius:6px;display:flex;align-items:center;gap:4px}'+
  '.bxc-w i{width:4px;height:18px;border-radius:3px;background:#B6F23C;transform:scaleY(.3);animation:bxcW .9s ease-in-out infinite}'+
  '.bxc-w i:nth-child(2){animation-delay:.12s}.bxc-w i:nth-child(3){animation-delay:.24s}.bxc-w i:nth-child(4){animation-delay:.36s}.bxc-w i:nth-child(5){animation-delay:.48s}'+
  '@keyframes bxcW{0%,100%{transform:scaleY(.3)}50%{transform:scaleY(1)}}'+
  '.bxc-o{display:flex;flex-wrap:wrap;gap:8px;padding:4px 0 6px;animation:bxcM .3s ease-out}'+
  '.bxc-o button{min-height:44px;padding:9px 16px;border-radius:999px;border:1px solid rgba(182,242,60,.45);background:transparent;color:#E8ECF1;font:500 14.5px/1.25 '+F+';cursor:pointer;text-align:left;transition:background .15s,color .15s,border-color .15s}'+
  '@media(hover:hover){.bxc-o button:hover{background:#B6F23C;border-color:#B6F23C;color:#0A0C0F}.bxc-r button:hover::after{color:#0A0C0F!important}.bxc-o button.bxc-sk:hover{background:#1C2128;border-color:#2A313B;color:#fff}}.bxc-o button:focus-visible{outline:2px solid #fff;outline-offset:2px}'+
  '.bxc-o button.bxc-sk{border-color:#2A313B;color:#B3BBC5}'+
  '.bxc-o.bxc-r{flex-direction:column;gap:8px}.bxc-r button{width:100%;border-radius:14px;padding:12px 16px;display:flex;align-items:center;justify-content:space-between;gap:12px;border-color:#2A313B;background:#11151A}'+
  '.bxc-r button::after{content:"\\2192";color:#B6F23C}'+
  '.bxc-f{padding:12px 14px 14px;background:#11151A;border-top:1px solid #1C2128}'+
  '.bxc-f form{display:flex;flex-direction:row;align-items:stretch;gap:8px;margin:0}'+
  '.bxc-f input[type=text],.bxc-f input[type=email]{flex:1;width:auto;min-width:0;height:48px;margin:0;padding:0 15px;border-radius:14px;border:1px solid #636C79;background:#0A0C0F;color:#fff;font:400 16px/1.4 '+F+'}'+
  '.bxc-f input::placeholder{color:#8C95A1;opacity:1}.bxc-f input:focus{outline:none;border-color:#B6F23C}.bxc-f input:disabled{opacity:.5}'+
  '.bxc-f .bxc-go{width:48px;height:48px;flex-shrink:0;padding:0;border-radius:14px;border:0;background:#B6F23C;color:#0A0C0F;cursor:pointer;display:flex;align-items:center;justify-content:center}'+
  '.bxc-f .bxc-go:disabled{opacity:.35;cursor:default}.bxc-f .bxc-go svg{width:20px;height:20px}.bxc-f .bxc-go:focus-visible{outline:2px solid #fff;outline-offset:2px}'+
  '.bxc-p{font-size:12px;line-height:1.45;color:#8C95A1;margin:9px 2px 0;max-width:none;text-align:left}.bxc-p a{color:#B3BBC5;text-decoration:underline}'+
  '.bxc .bxc-hpl{position:absolute;left:-9999px}'+
  '@media(max-width:560px){.bxc-btn{right:16px;bottom:16px;height:52px;padding:0 18px 0 16px}'+
  '.bxc-btn.mini{padding:0 15px;gap:0}.bxc-btn.mini span{max-width:0;opacity:0}'+
  '.bxc{right:0;bottom:0;width:100%;max-width:100%;height:100%;height:100dvh;max-height:none;border-radius:0;border:0}.bxc-lock{overflow:hidden!important}}'+
  '@media(prefers-reduced-motion:reduce){.bxc.open,.bxc-m,.bxc-o{animation:none}.bxc-w i{animation:none;transform:scaleY(.7)}.bxc-pg i,.bxc-btn,.bxc-btn span{transition:none}}';
  var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);

  var ic=function(d){return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+d+'</svg>';};
  var btn=document.createElement('button');btn.type='button';btn.className='bxc-btn';btn.setAttribute('aria-label','Chat with us');
  btn.innerHTML=ic('<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>')+'<span>Chat with us</span>';
  var box=document.createElement('div');box.className='bxc';box.setAttribute('role','dialog');box.setAttribute('aria-label','Chat with Byltrex');
  box.innerHTML='<div class="bxc-h"><img class="bxc-lg" src="/favicon.svg?v=2" alt="" width="42" height="42"><div><b>Byltrex</b><small>Replies within one business day</small></div>'+
    '<button type="button" class="bxc-ib bxc-re" aria-label="Start over" title="Start over">'+ic('<path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/>')+'</button>'+
    '<button type="button" class="bxc-ib bxc-x" aria-label="Close chat" title="Close">'+ic('<path d="M6 6l12 12M18 6L6 18"/>')+'</button></div>'+
    '<div class="bxc-pg" aria-hidden="true"><i></i></div><div class="bxc-b" role="log" aria-live="polite"></div>'+
    '<div class="bxc-f"><form novalidate><label class="bxc-hpl">Leave empty<input type="checkbox" tabindex="-1" autocomplete="off" class="bxc-hp"></label><input type="text" class="bxc-i" maxlength="600" aria-label="Type your message"><button class="bxc-go" type="submit" aria-label="Send">'+ic('<path d="M5 12h14M13 6l6 6-6 6"/>')+'</button></form>'+
    '<p class="bxc-p">Your answers go only to us, through Web3Forms. <a href="/privacy/">Privacy Policy</a></p></div>';
  document.body.appendChild(btn);document.body.appendChild(box);
  var $=function(s){return box.querySelector(s);};
  var body=$('.bxc-b'),form=$('form'),inp=$('.bxc-i'),go=$('.bxc-go'),bar=$('.bxc-pg i'),hp=$('.bxc-hp');
  var mm=function(q){return !!(window.matchMedia&&matchMedia(q).matches);},reduce=mm('(prefers-reduced-motion: reduce)'),fine=mm('(pointer:fine)');

  /* ---- answers: taken word for word from the website ---- */
  var ANS={"bot": "An AI fronter bot is software that does a fronter's job on an outbound call: it opens the call, asks a few qualifying questions and transfers only live, qualified customers to your verifiers. Ours log into your VICIdial as remote agents, so they work inside the campaigns you already run.", "dialers": "Our fronter bots are built for VICIdial and log in as remote agents, so your campaigns, lists and in-groups stay as they are. Running something else? Tell us in the form and we'll let you know honestly whether it fits.", "setup": "As little as a day, if your script, rules and logins are ready. It takes longer if those still need work or you need a new dialer. You'll get a clear timeline with your quote, and we run live test calls with your team before going live.", "owner": "You do. Your leads stay in your dialer, and the recordings and call outcomes belong to you.", "tcpa": "Byltrex provides the technology. Consent for your lists and compliance with TCPA and state rules stay your responsibility. The FCC treats AI-generated voices as \"artificial voice\" under the TCPA. We build the script to the rules and disclosures you give us, and every transfer is recorded. This is not legal advice; check with your compliance counsel.", "hours": "Whatever your VICIdial campaign is set to. Calling hours stay under your control in your own dialer.", "hosted": "Your own dialer server, sized to your agent count, on your own domain. Webphones and call recordings, ready for your team to log in.", "voice": "Agents that answer inbound calls around the clock, qualify leads and book appointments for clinics, med spas, dental offices and service businesses.", "saas": "Custom software products and workflow automation, from backend to launch, built around how your business actually runs.", "price": "There is no fixed price, because no two setups are the same. It depends on how many bots or agents you need, the hours they run, what you already have and how much you want us to look after. Tell us your setup and you get a quote made for it.", "rec": "Every transfer is recorded. Pull the recording when a buyer disputes one.", "bad": "We know what a bad transfer costs: a verifier's time, a buyer's rejection and a lead you already paid for. Everything we build starts there."},FAQ=[["bot", "What is an AI fronter bot?"], ["dialers", "Which dialers do you work with?"], ["setup", "How long does setup take?"], ["owner", "Who owns the leads and recordings?"], ["tcpa", "Is an AI fronter TCPA-safe?"], ["hours", "What hours do the bots call?"]];
  var dec=function(s){return new RegExp(atob(s),'i');},STRONG=dec('XGIoZit1KmMqaysoaW5nKT8gKih5b3V8dXx1cnx5b3VyfG9mZnx1cnNlbGZ8eW91cnNlbGYpXGJ8KG1vdGhlcnxtdXRoYSkgKmZcdyp8XHcqYml0Y2hcdyp8Y3VudHM/fHdob3Jlcz98c2x1dHM/fGFzcyAqaG9sZXM/fGRpY2sgKmhlYWRzP3x3YW5rXHcqfHByaWNrfHR3YXR8bmlnZ1x3K3xmYWdnP1x3KnxyZXRhcmRcdyp8cGFraXxraWtlfHNwaWN8Y2hpbmt8dHJhbm55fHBpZWNlIG9mIHNoW2lhXXR8c3VjayAobXl8YXxpdCl8YmxvdyAqam9ifHNlbmQgbnVkZXM/fChraWxsfHJhcGV8c2hvb3R8c3RhYikgKHlvdXx1fHVyfHlvdXIpfGdvIHRvIGhlbGx8KGJoP2VufGJlaGVufGJhaGFufGJobikgKmNoP1tvdV1kXHcqfChtYWRhcnxtYWRlcikgKmNoP1tvdV1kXHcqfGNoW291XXRbaXldK2E/XHcqfGdhYT9uZHU/fGdhYW5kXHcqfGhhcmFtaVx3KnxoYXJhbXpcdyp8a3V0dFthaWV5XSt8a3V0dGl5YXxrYW1pblthZXldK3xiaG9zZFx3Knxic2RrfGx1bmR8bGF1ZGF8bG9kYXxyYW5kaSBrZVx3KilcYg=='),MILD=dec('XGIoZit1KmMqaytcdyp8c2hbaTFddCtcdyp8YnVsbCAqc2hcdyp8aWRpb3RzP3xzdHVwaWR8ZHVtYlx3Knxtb3JvbnM/fGJhc3RhcmRzP3xsb3NlcnM/fGdhcmJhZ2V8dHJhc2h8c2V4XHcqfHBvcm5cdyp8bnVkZXM/fGhvcm55KVxi');
  var DOMAIN=/\b(dial\w*|vici\w*|calls?|calling|leads?|bots?|transfer\w*|xfer\w*|agents?|servers?|sip|trunk\w*|record\w*|campaigns?|api|crm|integrat\w*|langu\w*|spanish|voices?|software|apps?|website|automat\w*|support|contract|trial|refund|pay\w*|medicare|aca|insurance|fronter\w*|closer\w*|verifier\w*|script\w*|amd|dnc|company|byltrex|service\w*|business|clinic\w*|receptionist|appointment\w*|number\w*|did|carrier|telnyx|twilio|scam\w*|legit|offices?|located|location|accent|data|secur\w*|hosting|install\w*|test\w*|minimum|seats?)\b/i;
  var QWORD=/^(what|who|when|where|why|how|which|can|could|do|does|did|is|are|will|would|should)\b/i;
  var INT=[
    ['care',/\b(kill myself|suicid\w*|want to die|end my life|hurt myself|self harm)\b/i],
    ['stop',/\b(stop|quit|don'?t|do not|never) (call|calling|contacting) (me|us|my)\b|\b(take|remove) (me|my number|us)\b|\bwhy (are|do|did|is) .{0,24}call(ing|ed)? me\b|\bwho called me\b/i],
    ['self',/\b(are you|r u|is this) (a |an )?(real|human|bot|robot|ai|person|live)\b/i],
    ['price',/\b(price\w*|pricing|cost\w*|how much|rates?|charges?|fees?|quotation|packages?|cheap\w*|expensive|budget|kitn[ae]|paisa)\b/i],
    ['demo',/\b(demo|sample|hear (the|a|your) (bot|call)|listen to|example call|try (it|the bot))\b/i],
    ['tcpa',/\b(tcpa|legal\w*|complian\w*|fcc|consent|law\w*|fine[ds]?)\b/i],
    ['owner',/\b(own|owns|owner|ownership|steal|resell|privacy|my (data|leads)|data safe)\b/i],
    ['hours',/\b(hours?|timing|what time|time ?zone|weekends?|24\/7|schedule)\b/i],
    ['setup',/\b(how long|how (fast|soon|quick)|set ?up|turnaround|how many days|install\w*|onboard\w*|go live)\b/i],
    ['bad',/\b((bad|junk|bogus|fake) transfers?|transfers? (are|is) \w+|too many (machines|voicemails)|unqualified)\b/i],
    ['rec',/\b(recording\w*|recorded)\b/i],
    ['bot',/\b(what('?s| is| are) .{0,20}(fronter|bot)|fronter bots?\?|how (do|does) (it|the bot|your bots?|bots?) work|explain|what do you (do|offer))\b/i],
    ['dialers',/\b(which dialers?|what dialers?|(works?|compatible|integrate) with (my |our |any |other )?(dialers?|vici\w*|five9|convoso|readymode|gohighlevel|ringcentral|genesys)|support (my |our |other )?(dialers?|vici\w*)|other dialers?|five9|convoso|readymode|gohighlevel|ringcentral|genesys)\b/i],
    ['voice',/\b(receptionist|inbound|answer(ing)? (my |our )?(calls|phone)|voice agents?|book(ing)? appointments?)\b/i],
    ['hosted',/\b(host\w*|own dialer|dialer server|need a dialer|vicidial server)\b/i],
    ['saas',/\b(saas|automation|custom software|build (me |us )?(a|an) (app|website|software))\b/i],
    ['human',/\b(human|real person|someone|representative|talk to|speak (to|with)|contact|e-?mail address|your (email|number|phone)|call me|whats ?app)\b/i],
    ['hi',/^(hi+|hey+|hello+|helo|salam|assalam\w*( o)? ?\w*|aoa|good (morning|evening|afternoon)|yo|sup|hola)\b[\s!.?]*(there|bro|mate|sir|team)?[\s!.?]*$/i],
    ['thanks',/^(thanks?|thank (you|u)|thx|ty|great|cool|nice|perfect|awesome|shukriya)\b[\s\w!.]{0,14}$/i],
    ['bye',/^(bye+|goodbye|good night|see (you|ya)|later|exit|quit|close)[\s!.]*$/i]
  ];
  var EXTRA={
    care:'I\u2019m sorry you\u2019re going through this. I\u2019m only a website chat, so I can\u2019t give you the help you deserve. Please call your local emergency number, or reach out to someone you trust right now.',
    stop:'Sorry about that. Email '+MAIL+' with the phone number that was called and ask to be taken off the list, so the team can look into it.',
    human:'The team replies by email within one business day. You can write to '+MAIL+', or leave your details here.',
    self:'I\u2019m a guided chat, not a live person. I can answer common questions and pass your message to the Byltrex team.',
    hi:'Hello! Good to have you here.',thanks:'You\u2019re welcome.',bye:'Thanks for stopping by. You can come back to this chat any time.'
  };

  /* ---- steps ---- */
  var CC=['AI fronter bots','Hosted VICIdial dialer'],QUOTE='Get a quote',DEMO='Hear a demo call',ASKQ='Ask a question',MORE='Ask another question',PASS='Send my question',ANY='Use it anyway';
  var RANGE=['1\u201310','11\u201330','31\u2013100','100+'];
  var S={
    home:{say:'Ask me a question, or tell us what you need and we\u2019ll reply by email.',opts:[QUOTE,DEMO,ASKQ],rows:1,ph:'Type your question\u2026',hint:'You can ask about our bots, dialers or setup.'},
    topics:{say:'What would you like to know?',opts:FAQ.map(function(f){return f[1];}),rows:1,ph:'Or type your question\u2026',hint:'Pick a question, or type one about our bots or dialers.'},
    next:{say:'',opts:[QUOTE,DEMO,MORE],ph:'Type your question\u2026',hint:'You can ask about our bots, dialers or setup.'},
    pass:{say:'',opts:[PASS,MORE],ph:'Type your question\u2026',hint:'Pick an option, or ask something else.'},
    service:{say:'What are you looking for?',opts:['AI fronter bots','Hosted VICIdial dialer','AI voice agents','SaaS & automation','Something else'],ph:'Or type it\u2026',hint:'Please pick the service that fits best.'},
    dialer:{say:'Which dialer do you use now?',opts:['VICIdial','Another dialer','No dialer yet'],ph:'Or type its name\u2026',hint:'Please tell me which dialer you use.'},
    seats:{say:'How many agent seats?',opts:RANGE,ph:'Or type a number\u2026',hint:'Please pick a range or type a number, like 25.'},
    campaign:{say:'Which campaign?',opts:['Medicare','ACA','Other'],ph:'Or type your campaign\u2026',hint:'Please tell me your campaign, like Medicare or ACA.'},
    need:{say:'In a sentence or two, what do you need?',type:'text',ph:'Type here\u2026',hint:'Please describe what you need in a few words, like \u201cAI to answer calls for my clinic\u201d.'},
    name:{say:'Got it. What\u2019s your name?',type:'name',ph:'Your name',hint:'Please type your name so we know who to reply to.'},
    email:{type:'email',ph:'you@company.com',hint:'Please type your email, like you@company.com.',say:function(){return 'Thanks, '+first()+'. What email should we reply to?';}},
    fix:{type:'email',ph:'you@company.com',hint:'Please pick one, or type the right email.',say:function(){return 'Did you mean '+A.fix+'?';},opts:function(){return ['Yes, '+A.fix,'No, '+A.typed];}},
    extra:{say:'Anything else we should know? Company name, timeline, questions. You can skip this.',type:'text',opts:['Skip'],ph:'Optional',hint:'Please add a short note, or tap Skip.'},
    failed:{say:'',opts:['Try again'],ph:'Tap Try again',hint:'Tap Try again to send it.'},
    done:{say:'',opts:[MORE],ph:'Type your question\u2026',hint:'You can ask about our bots, dialers or setup.'},
    ended:{say:'',opts:['Start a new chat'],lock:1,ph:'This chat is closed'},
    blocked:{say:'',opts:[],lock:1,ph:'This chat is closed'}
  };
  var A={},H=[],cur=null,bad=0,strikes=0,sent=0,busy=false,seq=0,mode='',greeted=false;

  function save(){try{sessionStorage.setItem(SK,JSON.stringify({A:A,H:H.slice(-60),c:cur,k:strikes,s:sent,m:mode,o:box.classList.contains('open')}));}catch(e){}}
  function load(){try{return JSON.parse(sessionStorage.getItem(SK)||'null');}catch(e){return null;}}
  function first(){return String(A.name||'there').split(/\s+/)[0];}
  function down(){body.scrollTop=body.scrollHeight;}
  function bubble(r,t){
    var d=document.createElement('div');d.className='bxc-m '+(r==='u'?'bxc-u':'bxc-a');
    if(r==='u'||t.indexOf(MAIL)<0)d.textContent=t;
    else t.split(MAIL).forEach(function(p,i){if(i){var a=document.createElement('a');a.href='mailto:'+MAIL;a.textContent=MAIL;d.appendChild(a);}d.appendChild(document.createTextNode(p));});
    body.appendChild(d);down();return d;
  }
  function put(r,t){H.push([r,t]);save();return bubble(r,t);}
  function clearOpts(){var o=body.querySelectorAll('.bxc-o');for(var i=0;i<o.length;i++)o[i].remove();}
  function setBusy(b){busy=b;go.disabled=b||(S[cur]&&S[cur].lock);}
  function say(list,cb){
    list=[].concat(list).filter(Boolean);var id=seq;
    if(!list.length){if(cb)cb();return;}
    setBusy(true);var w=document.createElement('div');w.className='bxc-w';w.innerHTML='<i></i><i></i><i></i><i></i><i></i>';body.appendChild(w);down();
    setTimeout(function(){if(id!==seq)return;w.remove();put('a',list.shift());if(list.length)say(list,cb);else{setBusy(false);if(cb)cb();}},reduce?0:Math.min(1000,380+list[0].length*5));
  }
  function path(){
    if(mode==='demo')return ['dialer','name','email','extra'];if(mode==='ask')return ['name','email'];
    if(A.service&&CC.indexOf(A.service)<0)return ['service','need','name','email','extra'];
    return A.service===CC[1]?['service','dialer','seats','name','email','extra']:['service','dialer','seats','campaign','name','email','extra'];
  }
  function controls(){
    var s=S[cur],o=typeof s.opts==='function'?s.opts():s.opts||[];clearOpts();
    var p=path(),i=p.indexOf(cur==='fix'?'email':cur);bar.style.transform='scaleX('+(cur==='done'?1:i<0?0:(i+.35)/p.length)+')';
    inp.type=s.type==='email'?'email':'text';inp.placeholder=s.ph||'';inp.value='';inp.disabled=!!s.lock;go.disabled=!!s.lock;
    inp.setAttribute('autocomplete',s.type==='email'?'email':s.type==='name'?'name':'off');
    if(cur==='name'&&bad>1&&A.maybe)o=o.concat(ANY);
    if(o.length){var w=document.createElement('div');w.className='bxc-o'+(s.rows?' bxc-r':'');
      o.forEach(function(t){var b=document.createElement('button');b.type='button';b.textContent=t;if(t==='Skip')b.className='bxc-sk';
        b.addEventListener('click',function(){if(busy)return;w.remove();put('u',t);bad=0;pick(t);});w.appendChild(b);});
      body.appendChild(w);}
    down();save();
    if(box.classList.contains('open')&&fine&&!s.lock)inp.focus();
  }
  function enter(n,pre){cur=n;var s=S[n],t=typeof s.say==='function'?s.say():s.say;save();say([].concat(pre||[],t||[]),controls);}
  function again(msg){say(msg,controls);}

  /* ---- moving through the flow ---- */
  function begin(m){mode=m;bad=0;
    if(m==='quote'){A.service=A.dialer=A.seats=A.campaign=A.need='';enter('service');}
    else if(m==='demo'){A.service='Hear a demo call first';A.seats=A.campaign=A.need='';enter('dialer','Good choice.');}
    else{A.service='';if(A.name&&A.email)send();else enter('name','I\u2019ll pass that to the team.');}
  }
  function details(){if(A.name&&A.email)enter('extra');else enter('name');}
  function pick(t){
    if(t===QUOTE)return begin('quote');if(t===DEMO)return begin('demo');if(t===PASS)return begin('ask');
    if(t===ASKQ||t===MORE)return enter('topics');if(t==='Start a new chat')return restart();
    for(var i=0;i<FAQ.length;i++)if(FAQ[i][1]===t)return answer(FAQ[i][0]);
    if(cur==='service'){A.service=t;return CC.indexOf(t)>-1?enter('dialer'):enter('need');}
    if(cur==='dialer'){A.dialer=t;return mode==='demo'?details():enter('seats');}
    if(cur==='seats'){A.seats=t;return A.service===CC[0]?enter('campaign'):details();}
    if(cur==='campaign'){A.campaign=t;return details();}
    if(cur==='name'&&t===ANY){A.name=A.maybe;return enter('email');}
    if(cur==='fix'){A.email=t.indexOf('Yes')===0?A.fix:A.typed;return gotMail();}
    if(cur==='extra'){A.extra='';return send();}
    if(cur==='failed')return send();
  }
  function gotMail(){delete A.fix;delete A.typed;if(mode==='ask')send();else enter('extra');}
  function answer(k){
    var t=ANS[k]||EXTRA[k];bad=0;
    if(k==='care'){cur='home';return say(t,function(){clearOpts();inp.value='';save();});}
    if(k==='demo')return inFlow()?enter(cur,'Sure. Finish these questions and ask for the demo call at the end.'):begin('demo');
    if(inFlow())return enter(cur,k==='hi'?EXTRA.hi:t);
    if(k==='hi')return enter('home',t);
    if(k==='bye'||k==='thanks')return enter(cur==='done'?'done':'next',t);
    enter('next',t);
  }
  function inFlow(){return ['service','dialer','seats','campaign','need','name','email','fix','extra'].indexOf(cur)>-1;}

  /* ---- reading what people type ---- */
  function norm(v){return v.toLowerCase().replace(/@/g,'a').replace(/\$/g,'s').replace(/0/g,'o').replace(/1|!(?=\w)/g,'i').replace(/3/g,'e').replace(/(\w)[*._-]+(?=\w)/g,'$1').replace(/(.)\1{2,}/g,'$1');}
  var YOU=dec('XGIoeW91fHV8dXJ8eW91Jz9yZSkoIChhcmV8cnxhfGFufHN1Y2h8c298YWxsfGlzfGZ1Y2tpbmc/fGJsb29keSkpKiAoZit1KmMqa1x3KnxzaFtpMV10XHcqfGlkaW90cz98c3R1cGlkfGR1bWJcdyp8bW9yb25zP3xiYXN0YXJkcz98bG9zZXJzP3xnYXJiYWdlfHRyYXNofHVzZWxlc3MpXGI=');
  function abusive(v){
    if(cur==='email'&&mailOk(v))return false;
    var n=norm(v),w=n.split(/\s+/).filter(Boolean).length;
    if(STRONG.test(n)||STRONG.test(v))return true;
    if(/^\W*(just )?shut ?up\b/.test(n)&&w<7)return true;
    if(!MILD.test(n)||cur==='need'||cur==='extra')return false;
    if(YOU.test(n))return true;
    if(DOMAIN.test(v))return false;                       /* "our transfers are ..." is a complaint, not abuse */
    return w<=3||/\b(you|your|ur|u|r)\b/.test(n);
  }
  function junkWord(w){
    if(/[^\x00-\x7F]/.test(w))return false;w=w.toLowerCase().replace(/[^a-z]/g,'');if(w.length<4)return false;
    if(/^(vici\w*|https?|xfers?|tcpa|hvac|crms|mypbx)$/.test(w))return false;
    if(/(asd[bcdfghjklmnpqrstvwxz]|sdfg|dfgh|fghj|ghjk|hjkl|qwer|wert[^aeiouyhz]|rtyu|tyui|yuio|zxcv|xcvb|cvbn|vbnm)/.test(w)||/(.)\1{3,}/.test(w)||/^(\w{1,3})\1{2,}$/.test(w))return true;
    var v=(w.match(/[aeiouy]/g)||[]).length;return !v||(/[bcdfghjklmnpqrstvwxz]{5,}/.test(w)&&!/sch|ght|tch|ngth/.test(w))||(w.length>7&&v/w.length<.16);
  }
  function junk(v){
    var t=v.split(/\s+/).filter(function(x){return /[a-z\u0080-\uffff]/i.test(x);});if(!t.length)return true;
    var b=t.filter(junkWord).length;return b>0&&b/t.length>=.5;
  }
  function mailOk(v){return /^[^\s@,;<>()"]+@[a-z0-9-]+(\.[a-z0-9-]+)*\.[a-z]{2,}$/i.test(v)&&v.indexOf('..')<0;}
  function mailFix(v){
    var p=v.toLowerCase().split('@'),d=p[1].replace(/\.(con|cmo|ocm|comm|cm|vom)$/,'.com').replace(/^(gmial|gamil|gmal|gmai|gnail|gmaill|gmsil)\./,'gmail.').replace(/^(yaho|yhoo|yahooo)\./,'yahoo.').replace(/^(hotmial|hotmal|hotmai)\./,'hotmail.').replace(/^(outlok|outloo|otlook)\./,'outlook.');
    return d===p[1]?'':v.split('@')[0]+'@'+d;
  }
  function intent(v){for(var i=0;i<INT.length;i++)if(INT[i][1].test(v))return INT[i][0];return '';}
  function match(v){
    var l=v.toLowerCase(),o=S[cur].opts;o=typeof o==='function'?o():o||[];
    for(var i=0;i<o.length;i++)if(o[i].toLowerCase()===l)return o[i];
    if(cur==='service'){
      if(/front|remote agent|outbound|qualif/.test(l))return o[0];if(/host|dialer|vici|server/.test(l))return o[1];
      if(/voice|recept|inbound|appoint/.test(l))return o[2];if(/saas|automat|software|app\b|website/.test(l))return o[3];if(/other|else|not sure|don'?t know/.test(l))return o[4];
    }
    if(cur==='dialer'){
      if(/vici/.test(l))return o[0];if(/^(no|none|nope|nothing)\b|don'?t have|not yet|no dialer/.test(l))return o[2];
      if(!QWORD.test(v)&&!junk(v)&&v.split(/\s+/).length<=3&&!intentStrict(v))return '='+o[1]+' ('+v+')';
    }
    if(cur==='seats'){var n=l.replace(/,/g,'').match(/\d+/);if(n&&!/@/.test(l)){n=+n[0];if(n>0&&n<5000)return RANGE[n<=10?0:n<=30?1:n<=100?2:3];}}
    if(cur==='campaign'){
      if(/medicare|med ?adv/.test(l))return o[0];if(/\baca\b|obama|marketplace|affordable/.test(l))return o[1];
      if(!QWORD.test(v)&&!junk(v)&&v.split(/\s+/).length<=4&&!/^(yes|no|ok|okay|yeah|nope|hi|hello|idk)$/.test(l)&&!intentStrict(v))return '='+o[2]+' ('+v+')';
    }
    if(cur==='home'||cur==='next'||cur==='done'||cur==='topics'){if(/\b(get|need|want).{0,12}quote\b|^quote$/.test(l))return QUOTE;}
    if(cur==='extra'&&/^(no|nope|none|nothing|skip|n\/a|na|that'?s (all|it))[\s.!]*$/.test(l))return 'Skip';
    if((cur==='pass'||cur==='failed'||cur==='fix')&&/^(yes|yeah|yep|ok|okay|sure|send)\b/.test(l))return o[0];
    return '';
  }
  function intentStrict(v){var k=intent(v);return k==='dialers'?'':k;}
  function nameFrom(v){
    var n=v.replace(/^(hi|hey|hello)[,!\s]+/i,'').replace(/^(my name is|my name'?s|name is|i am|i'?m|im|this is|it'?s|its|call me|mera naam)\s+/i,'').replace(/[.!,]+$/,'').trim();
    var no=/^(yes|no|ok|okay|yeah|nope|yep|hi|hey|hello|test|testing|abc|xyz|none|nothing|nobody|name|my name|idk|why|what|who|sir|mate|bro|user|admin|guest|anonymous|medicare|aca|good|fine|nice|thanks|thank you)$/i;
    var shape=/^[^\d@#$%^&*()_+=\[\]{}<>\/\\|~?!:;"]{2,50}$/.test(n)&&n.split(/\s+/).length<=5;
    return {n:n,ok:shape&&!no.test(n)&&!junk(n),maybe:shape};
  }
  function miss(v){
    bad++;
    if(bad>=4)return end('Looks like now isn\u2019t a good time, so I\u2019ll close this chat. If you need us, email '+MAIL+' and the team will reply within one business day.',false);
    var q=!junk(v)&&v.split(/\s+/).length>1&&cur!=='name';
    again((q?'I can only help with Byltrex and our services. ':bad>1?'Sorry, I still didn\u2019t get that. ':'I didn\u2019t catch that. ')+S[cur].hint);
  }
  function end(msg,rude){
    if(rude)strikes++;clearOpts();cur=strikes>1?'blocked':'ended';A={};mode='';inp.disabled=true;
    say(msg,function(){controls();var id=seq;setTimeout(function(){if(id===seq&&box.classList.contains('open')&&(cur==='ended'||cur==='blocked'))closeChat();},7000);});
  }
  function handle(v){
    if(abusive(v))return end('I\u2019m here to help, but I can\u2019t continue with that kind of language, so I\u2019m closing this chat. If you have a genuine question about Byltrex, you\u2019re welcome to email '+MAIL+'.',true);
    var k=intent(v);if(k==='care'||k==='stop')return answer(k);
    var m=match(v);if(m){bad=0;
      if(m.charAt(0)==='='){m=m.slice(1);if(cur==='dialer'){A.dialer=m;return mode==='demo'?details():enter('seats');}A.campaign=m;return details();}
      return pick(m);}
    var asks=/\?\s*$/.test(v)||QWORD.test(v);
    if(cur==='email'||cur==='fix'){
      if(mailOk(v)){
        if(/@(test|example|asdf|abc|email|domain)\.|^(asdf|qwer|abc|test)\w*@/i.test(v)){bad++;return bad>=4?miss(v):again('That looks like a test email. Please type the one you check, so our reply reaches you.');}
        bad=0;var f=mailFix(v);if(f&&cur==='email'){A.fix=f;A.typed=v;return enter('fix');}A.email=v;return gotMail();}
      if(asks&&k)return answer(k);
      if(/@/.test(v)){bad++;return bad>=4?miss(v):again('That email doesn\u2019t look right. '+S.email.hint);}
      return miss(v);
    }
    if(cur==='name'){
      if((asks||k==='price'||k==='human')&&k&&k!=='hi')return answer(k);
      var n=nameFrom(v);if(n.ok){bad=0;delete A.maybe;A.name=n.n;return enter('email');}
      A.maybe=n.maybe&&!junk(n.n)?n.n:'';bad++;if(bad>=4)return miss(v);
      return again('That doesn\u2019t look like a name. '+S.name.hint);
    }
    if(cur==='need'||cur==='extra'){
      if(junk(v)||(cur==='need'&&(v.length<4||/^(yes|no|ok|okay|hi|hello|test|idk|nothing)$/i.test(v))))return miss(v);
      bad=0;if(cur==='need'){A.need=v;return details();}A.extra=v;return send();
    }
    if(k&&(k!=='thanks'||!inFlow()))return answer(k);
    if(!inFlow()&&!junk(v)&&DOMAIN.test(v)&&v.split(/\s+/).length>1){bad=0;A.question=v;return enter('pass','I don\u2019t have an answer for that here, but the team will. Want me to send it to them?');}
    miss(v);
  }
  form.addEventListener('submit',function(e){
    e.preventDefault();if(busy||!cur||S[cur].lock)return;var v=inp.value.replace(/\s+/g,' ').trim().slice(0,600);if(!v){inp.focus();return;}
    inp.value='';clearOpts();put('u',v);handle(v);
  });

  /* ---- sending ---- */
  function lines(){
    return [['Service',A.service],['Question',mode==='ask'?A.question:''],['Dialer',A.dialer],['Agent seats',A.seats],['Campaign',A.campaign],['What they need',A.need],['Name',A.name],['Email',A.email],['Anything else',A.extra],['Page',location.pathname]].filter(function(l){return l[1];});
  }
  function send(){
    if(sent>=4){cur='done';return say('We already have your messages. The team will reply by email.',controls);}
    var subj=mode==='ask'?'New chat question \u2013 '+A.name:'New chat lead: '+A.service+' \u2013 '+A.name+(A.seats?' ('+A.seats+' seats)':'');
    var L=lines(),fd=new FormData(),id=seq;fd.append('access_key',KEY);fd.append('subject',subj);fd.append('from_name','Byltrex website chat');fd.append('replyto',A.email);
    if(hp.checked)fd.append('botcheck','on');L.forEach(function(l){fd.append(l[0],l[1]);});
    setBusy(true);clearOpts();var w=document.createElement('div');w.className='bxc-w';w.innerHTML='<i></i><i></i><i></i><i></i><i></i>';body.appendChild(w);down();
    var ctrl=('AbortController' in window)?new AbortController():null,tm=ctrl?setTimeout(function(){ctrl.abort();},15000):null;
    fetch('https://api.web3forms.com/submit',{method:'POST',body:fd,headers:{Accept:'application/json'},signal:ctrl?ctrl.signal:undefined})
      .then(function(r){return r.json();}).then(function(r){if(!r.success)throw 0;sent++;if(id!==seq){save();return;}w.remove();cur='done';
        put('a','Thanks, '+first()+'. We\u2019ll reply to '+A.email+' within one business day. Check your spam folder for '+MAIL+'.');setBusy(false);controls();})
      .catch(function(){if(id!==seq)return;w.remove();cur='failed';var d=put('a','Sorry, that didn\u2019t send.');setBusy(false);
        var a=document.createElement('a');a.href='mailto:'+MAIL+'?subject='+encodeURIComponent(subj)+'&body='+encodeURIComponent(L.map(function(l){return l[0]+': '+l[1];}).join('\n'));a.textContent='Send it by email instead';
        d.appendChild(document.createTextNode(' '));d.appendChild(a);d.appendChild(document.createTextNode(' (your answers are filled in).'));controls();})
      .finally(function(){if(tm)clearTimeout(tm);});
  }

  /* ---- open, close, restart ---- */
  function hello(){greeted=true;enter('home','Hi, this is the Byltrex chat assistant.');}
  function restart(){seq++;A={};H=[];bad=0;mode='';cur='home';busy=false;body.textContent='';hello();}
  function openChat(){
    box.classList.add('open');btn.classList.add('hide');document.documentElement.classList.add('bxc-lock');
    if(!greeted)hello();else{save();down();if(fine&&!inp.disabled)inp.focus();else $('.bxc-x').focus();}
  }
  function closeChat(){box.classList.remove('open');btn.classList.remove('hide');document.documentElement.classList.remove('bxc-lock');save();btn.focus({preventScroll:true});}
  btn.addEventListener('click',openChat);
  $('.bxc-x').addEventListener('click',closeChat);
  $('.bxc-re').addEventListener('click',function(){if(cur!=='blocked')restart();});
  box.addEventListener('keydown',function(e){if(e.key==='Escape'){e.stopPropagation();closeChat();}});
  /* on phones the button shrinks to a round icon once people scroll */
  var mini=function(){btn.classList.toggle('mini',window.pageYOffset>140);};window.addEventListener('scroll',mini,{passive:true});mini();
  /* pick up where they left off when they change page */
  var old=load();
  if(old&&old.c&&S[old.c]&&old.H&&old.H.length){
    A=old.A||{};H=old.H;cur=old.c;strikes=old.k||0;sent=old.s||0;mode=old.m||'';greeted=true;
    H.forEach(function(h){bubble(h[0],String(h[1]));});controls();
    if(old.o&&!mm('(max-width:560px)')&&location.hash!=='#get-started'){box.classList.add('open');btn.classList.add('hide');down();}
  }
  /* hide the chat button while the Get a Quote popup is open */
  var modal=document.querySelector('.modal');
  if(modal&&'MutationObserver' in window){new MutationObserver(function(){var on=getComputedStyle(modal).display!=='none';btn.style.visibility=on?'hidden':'';}).observe(modal,{attributes:true,attributeFilter:['class','style']});}
})();
