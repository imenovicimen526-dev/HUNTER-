// HUNTER ULTRA — один Worker: сайт + сервер. База: D1, привязка называется DB.
const HTML = `<!doctype html>
<html lang="ru"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<meta name="theme-color" content="#0b0b0f">
<meta name="apple-mobile-web-app-capable" content="yes">
<title>HUNTER ULTRA</title>
<style>
:root{--m:#9aa0ad;--b:rgba(255,255,255,.14);--g:rgba(255,255,255,.07)}
*{box-sizing:border-box}
body{margin:0;color:#f2f3f7;font:15px system-ui,sans-serif;background:radial-gradient(1000px 600px at 50% -10%,#2c3040,#0b0b0f 62%) fixed;padding:0 14px 96px;max-width:520px;margin:auto;-webkit-tap-highlight-color:transparent}
h1{font-size:19px;letter-spacing:2px;margin:0;background:linear-gradient(135deg,#fff,#8e97a8);-webkit-background-clip:text;color:transparent}
h2{font-size:22px;margin:14px 0 4px;letter-spacing:1px}h3{font-size:13px;color:var(--m);margin:16px 0 8px;letter-spacing:1px}
.top{display:flex;justify-content:space-between;align-items:center;padding:14px 0}
.card{background:var(--g);border:1px solid var(--b);border-radius:18px;padding:14px;margin:10px 0;backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px)}
.row{display:flex;gap:10px}.row>*{flex:1}
.tile b{font-size:26px;display:block}.tile span{color:var(--m);font-size:12px}
.bal{display:flex;gap:8px;flex-wrap:wrap}.pill{background:var(--g);border:1px solid var(--b);border-radius:20px;padding:5px 12px;font-weight:600}
button,input,select{font:inherit;color:inherit}
button{border:1px solid var(--b);background:linear-gradient(180deg,rgba(255,255,255,.16),rgba(255,255,255,.05));border-radius:14px;padding:11px 14px;cursor:pointer;width:100%}
button:disabled{opacity:.45}
button.go{background:linear-gradient(135deg,#f5f7fa,#9aa3b2);color:#111;font-weight:700}
input,select{width:100%;padding:11px 12px;border-radius:12px;border:1px solid var(--b);background:rgba(0,0,0,.35);margin:4px 0}
.chips{display:flex;gap:6px;overflow-x:auto;margin:8px 0}.chips button{width:auto;padding:6px 12px;white-space:nowrap;font-size:13px}
.chips .on{background:#e8ebf2;color:#111}
.grid{display:grid;grid-template-columns:1fr 1fr;gap:10px}
.cs{border-radius:18px;padding:14px;border:1px solid var(--b);background:linear-gradient(160deg,rgba(255,255,255,.1),rgba(255,255,255,.02));text-align:center}
.cs .ic{font-size:44px}.cs small{color:var(--m);display:block;margin:4px 0 8px;min-height:30px}
.bars{display:flex;gap:6px;align-items:flex-end;height:90px}.bars div{flex:1;text-align:center;font-size:11px;color:var(--m)}
.bars i{display:block;background:linear-gradient(#fff,#6b7280);border-radius:5px 5px 0 0;min-height:2px}
.ev{padding:8px 0;border-bottom:1px solid var(--b);font-size:13px}.ev em{color:var(--m);font-style:normal;font-size:11px;display:block}
nav{position:fixed;left:50%;transform:translateX(-50%);bottom:max(10px,env(safe-area-inset-bottom));width:calc(100% - 24px);max-width:496px;display:flex;background:rgba(20,22,30,.82);border:1px solid var(--b);border-radius:24px;backdrop-filter:blur(18px);-webkit-backdrop-filter:blur(18px);padding:5px}
nav button{border:0;background:none;padding:7px 2px;font-size:11px;border-radius:18px}nav button i{display:block;font-style:normal;font-size:19px}nav .on{background:rgba(255,255,255,.16)}
.wheelw{position:relative;width:290px;height:290px;margin:14px auto}
.wheel{position:absolute;inset:0;border-radius:50%;border:4px solid #c9ced8;transition:transform 4.2s cubic-bezier(.12,.7,.1,1)}
.wheel span{position:absolute;left:50%;top:50%;font-weight:700;font-size:14px;margin:-9px 0 0 -26px;width:52px;text-align:center}
.ptr{position:absolute;left:50%;top:-14px;margin-left:-12px;border:12px solid transparent;border-top:20px solid #fff;z-index:2}
.rar{display:inline-block;font-size:11px;font-weight:700;padding:2px 8px;border-radius:10px;border:1px solid}
.pb{height:5px;background:rgba(255,255,255,.1);border-radius:4px;overflow:hidden;margin-top:3px}.pb i{display:block;height:100%;background:#cfd4de}
.md{position:fixed;inset:0;background:rgba(0,0,0,.7);display:flex;align-items:center;justify-content:center;padding:20px;z-index:9}
.md .card{background:#161820;width:100%;max-width:400px;text-align:center}
#msg{position:fixed;left:12px;right:12px;top:10px;background:#ffd166;color:#111;border-radius:12px;padding:10px 14px;z-index:20;display:none;font-weight:600}
.rl{cursor:grab;touch-action:pan-y;user-select:none;-webkit-user-select:none}.rl.lk{cursor:default}
.rb{position:relative;border-radius:32px;border:1px solid rgba(255,255,255,.26);background:linear-gradient(160deg,rgba(255,255,255,.14),rgba(255,255,255,.03));backdrop-filter:blur(16px) saturate(170%);-webkit-backdrop-filter:blur(16px) saturate(170%);box-shadow:inset 0 1px 0 rgba(255,255,255,.42),inset 0 -1px 0 rgba(255,255,255,.06),0 10px 30px rgba(0,0,0,.35);padding:12px 0;margin:14px 0 12px}
.vw{overflow:hidden;border-radius:26px;-webkit-mask-image:linear-gradient(90deg,transparent,#000 12%,#000 88%,transparent);mask-image:linear-gradient(90deg,transparent,#000 12%,#000 88%,transparent)}
.mk{position:absolute;left:50%;top:6px;bottom:6px;width:3px;margin-left:-1px;border-radius:3px;background:linear-gradient(180deg,rgba(255,255,255,0),#fff 14%,#fff 86%,rgba(255,255,255,0));box-shadow:0 0 14px rgba(255,255,255,.85),0 0 30px rgba(255,255,255,.35);z-index:2;pointer-events:none}
.mk::before,.mk::after{content:'';position:absolute;left:50%;width:9px;height:9px;margin-left:-4px;border-radius:50%;background:#fff;box-shadow:0 0 12px #fff}.mk::before{top:-2px}.mk::after{bottom:-2px}
.pr{font-size:6px;line-height:1;color:var(--m);opacity:.4;margin:3px 0 7px;letter-spacing:.2px}
.tl{flex:0 0 104px;height:132px;margin-right:8px;padding:6px 4px 0;box-sizing:border-box;display:flex;flex-direction:column;align-items:center;justify-content:flex-end;text-align:center;font-size:11px;line-height:1.15;color:#f2f3f7;border:1px solid rgba(255,255,255,.22);border-radius:22px;box-shadow:inset 0 1px 0 rgba(255,255,255,.45),inset 0 -1px 0 rgba(255,255,255,.06);overflow:hidden;transition:opacity .6s,transform .6s}
.tl.dm{opacity:.3;transform:scale(.94)}.tl.wn{transform:scale(1.05)}
.em2{font-size:40px;line-height:1;margin-bottom:auto;margin-top:10px;filter:drop-shadow(0 4px 8px rgba(0,0,0,.35))}.st{color:rgba(255,255,255,.62);font-size:10px;letter-spacing:.5px;margin-bottom:2px}
.gr{background:linear-gradient(180deg,rgba(255,255,255,.4),rgba(255,255,255,.12));border:1px solid rgba(255,255,255,.45);border-radius:999px;color:#fff;font-weight:700;letter-spacing:1px;text-shadow:0 1px 2px rgba(0,0,0,.35);backdrop-filter:blur(12px) saturate(170%);-webkit-backdrop-filter:blur(12px) saturate(170%);box-shadow:inset 0 1px 0 rgba(255,255,255,.65),inset 0 -1px 0 rgba(255,255,255,.1),0 6px 18px rgba(0,0,0,.3)}
.md{background:rgba(0,0,0,.45);backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px)}
.md .card{background:linear-gradient(160deg,rgba(255,255,255,.18),rgba(255,255,255,.05)),rgba(24,26,36,.55);backdrop-filter:blur(28px) saturate(180%);-webkit-backdrop-filter:blur(28px) saturate(180%);border:1px solid rgba(255,255,255,.26);border-radius:32px;box-shadow:inset 0 1px 0 rgba(255,255,255,.45),0 20px 60px rgba(0,0,0,.55)}
.an{animation:pop .38s cubic-bezier(.2,.8,.2,1) both}@keyframes pop{from{opacity:0;transform:translateY(10px) scale(.94)}to{opacity:1;transform:none}}
.gp{display:inline-block;font-weight:800;font-size:12px;padding:2px 9px;border-radius:12px;animation:gl 2s ease-in-out infinite}
.g1{color:#7dd3fc;box-shadow:0 0 8px #38bdf8,0 0 18px #38bdf877;text-shadow:0 0 6px #38bdf8}
.g2{color:#c4b5fd;box-shadow:0 0 9px #8b5cf6,0 0 20px #8b5cf688;text-shadow:0 0 6px #8b5cf6}
.g3{color:#fde68a;box-shadow:0 0 10px #fbbf24,0 0 24px #fbbf2488;text-shadow:0 0 7px #fbbf24}
.g4{color:#fecaca;box-shadow:0 0 12px #ef4444,0 0 30px #ef4444aa;text-shadow:0 0 8px #ef4444}
.g5{color:#fff;box-shadow:0 0 14px #f0abfc,0 0 34px #22d3ee,0 0 50px #f0abfc88;text-shadow:0 0 9px #f0abfc}
@keyframes gl{50%{filter:brightness(1.6)}}
.ig{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}
.cl{position:relative;aspect-ratio:1;border-radius:16px;border:2px solid;background:linear-gradient(160deg,rgba(255,255,255,.1),rgba(255,255,255,.02));display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;padding:4px;text-align:center;cursor:pointer;font-size:11px}
.em{font-size:34px;line-height:1}.qt{position:absolute;top:5px;right:7px;font-style:normal;font-size:11px;font-weight:700;color:var(--m)}
.cg{display:grid;grid-template-columns:repeat(5,1fr);gap:6px}.cc{aspect-ratio:1;border-radius:12px;border:1px solid var(--b);display:flex;align-items:center;justify-content:center;opacity:.28;font-size:24px}.cc.on{opacity:1;background:var(--g)}
.odds{font-size:11px;color:var(--m)}.md .card{max-height:88vh;overflow:auto}
.e{color:var(--m);text-align:center;padding:20px}
</style></head><body>
<div id="msg"></div>
<div id="root"></div>
<script>
var $=function(s){return document.querySelector(s)};
var R={COMMON:'#9CA3AF',UNCOMMON:'#22C55E',RARE:'#38BDF8',EPIC:'#8B5CF6',LEGENDARY:'#FFC53D'},RO=['COMMON','UNCOMMON','RARE','EPIC','LEGENDARY'];
var VN=['none','bronze','silver','gold','lifetime'],DAY=864e5;
var ERR={bad_credentials:'Неверный ник или пароль',username_taken:'Этот ник уже занят'};
var S={tab:'home',m:null,inv:[],cat:null,probs:{},free:'all',q:'',rf:'ALL',sort:'new',off:0,rot:0,spin:false,modal:null};
function h(t,a){var e=document.createElement(t);if(a)for(var k in a){if(a[k]==null)continue;if(k==='on'){for(var v in a.on)e.addEventListener(v,a.on[v])}else if(k==='class')e.className=a[k];else if(k==='style')e.style.cssText=a[k];else if(k==='disabled'){if(a[k])e.disabled=true}else e.setAttribute(k,a[k])}
 for(var i=2;i<arguments.length;i++){var c=arguments[i];(Array.isArray(c)?c:[c]).forEach(function(x){if(x!=null&&x!==false)e.append(x)})}return e}
function toast(t){var m=$('#msg');m.textContent=t;m.style.display='block';clearTimeout(toast.t);toast.t=setTimeout(function(){m.style.display='none'},3200)}
function api(p,b){return fetch('/api/'+p,{method:b?'POST':'GET',headers:hdr(b),body:b?JSON.stringify(b):undefined}).then(function(r){return r.json().catch(function(){return{}}).then(function(j){if(!r.ok){var e=new Error(j.error||'Ошибка');e.code=r.status;throw e}return j})})}
function hdr(b){var o=b?{'content-type':'application/json'}:{};if(S.tok)o.authorization='Bearer '+S.tok;return o}
function now(){return Date.now()+S.off}
function hms(ms){var s=Math.max(0,Math.floor(ms/1000));return[Math.floor(s/3600),Math.floor(s%3600/60),s%60].map(function(x){return String(x).padStart(2,'0')}).join(':')}
function vr(){return VN.indexOf(S.m.player.vip)}
function gp(s){if(!s)return null;return h('span',{class:'gp '+(s<=15?'g1':s<=25?'g2':s<=50?'g3':s<=100?'g4':'g5')},'★ '+s)}
function gifts(){return Object.keys(S.cat.items).map(function(k){return S.cat.items[k]}).filter(function(i){return i.stars}).sort(function(a,b){return a.stars-b.stars||a.name.localeCompare(b.name,'ru')})}
function pickE(p){var t=p.reduce(function(a,e){return a+(e.prob||0)},0),r=Math.random()*t;for(var i=0;i<p.length;i++){r-=p[i].prob||0;if(r<=0)return p[i]}return p[p.length-1]}
function rar(r){return h('span',{class:'rar',style:'color:'+R[r]+';border-color:'+R[r]},r)}
function load(){return Promise.all([api('me'),api('inventory'),S.cat?0:api('catalog'),S.cat?0:api('cases')]).then(function(a){
 S.m=a[0];S.inv=a[1].items;S.off=a[0].now-Date.now();if(a[2])S.cat=a[2];if(a[3])a[3].cases.forEach(function(c){S.probs[c.id]=c.entries});render()}).catch(function(){S.m=null;render()})}
function act(p,b){return api(p,b).catch(function(e){toast(e.message);if(e.code===401)load();throw e})}
function modal(c){S.modal=c;var o=$('#mdl');if(o)o.remove();if(!c)return;var d=h('div',{class:'md',id:'mdl',on:{click:function(e){if(e.target===d&&!S.reel)modal(null)}}},h('div',{class:'card'},c));document.body.append(d)}

function authView(){var u=h('input',{placeholder:'Ник (латиница, цифры, _) — уникальный',autocomplete:'username'}),p=h('input',{type:'password',placeholder:'Пароль (от 8 символов)',autocomplete:'current-password'});
 function go(path){act(path,{username:u.value,password:p.value}).then(load).catch(function(e){if(ERR[e.message])toast(ERR[e.message])})}
 return h('div',null,h('div',{class:'top'},h('h1',null,'HUNTER ULTRA')),h('div',{class:'card'},h('h2',null,'Вход'),h('p',{style:'color:var(--m)'},'Твой ник уникален: второго такого не будет.'),u,p,h('div',{class:'row',style:'margin-top:8px'},h('button',{on:{click:function(){go('login')}}},'Войти'),h('button',{class:'go',on:{click:function(){go('register')}}},'Создать аккаунт'))))}

function home(){var p=S.m.player,n=now(),d0=new Date(n);d0.setHours(0,0,0,0);
 var today=S.m.opens.filter(function(t){return t>=d0.getTime()}).length,cnt=S.inv.reduce(function(a,i){return a+i.count},0),tot=S.cat?gifts().length:1,pc=Math.round(S.m.collection.length/tot*100);
 var days=[],D=['Вс','Пн','Вт','Ср','Чт','Пт','Сб'];for(var i=6;i>=0;i--){var s=new Date(d0.getTime()-i*DAY),c=S.m.opens.filter(function(t){return t>=s.getTime()&&t<s.getTime()+DAY}).length;days.push({l:D[s.getDay()],c:c})}
 var mx=Math.max.apply(null,days.map(function(x){return x.c}).concat([1]));
 return h('div',null,h('div',{class:'card'},h('h2',null,'Добро пожаловать, '+p.name+'!'),h('span',{style:'color:var(--m)'},'VIP: '+(vr()?p.vip.toUpperCase():'нет')+' · Предметов: '+cnt)),
 h('div',{class:'row'},h('div',{class:'card tile'},h('b',null,today),h('span',null,'Открытий сегодня')),h('div',{class:'card tile'},h('b',null,p.crystals+' 💎'),h('span',null,'Баланс'))),
 h('div',{class:'row'},h('div',{class:'card tile'},h('b',null,cnt),h('span',null,'Предметов всего')),h('div',{class:'card tile'},h('b',null,pc+'%'),h('span',null,'Коллекция'))),
 h('div',{class:'card'},h('h3',{style:'margin-top:0'},'АКТИВНОСТЬ ЗА 7 ДНЕЙ'),h('div',{class:'bars'},days.map(function(x){return h('div',null,x.c,h('i',{style:'height:'+Math.round(x.c/mx*60)+'px'}),x.l)}))),
 h('div',{class:'card'},h('h3',{style:'margin-top:0'},'ПОСЛЕДНИЕ СОБЫТИЯ'),S.m.events.length?S.m.events.slice(0,6).map(function(e){return h('div',{class:'ev'},e.text,h('em',null,new Date(e.created_at).toLocaleString('ru')))}):h('div',{class:'e'},'Пока пусто')))}

function ac(i){return S.anim?{class:'cs an',style:'animation-delay:'+Math.min(i,10)*40+'ms'}:{class:'cs'}}
function freeLeft(){var l=S.m.free_opens.filter(function(t){return now()-t<DAY}),lim=vr()>0?2:1;return l.length<lim?0:Math.min.apply(null,l)+DAY-now()}
var CI={nahodka:'🎁',tainik:'🧰',sokrovishche:'💼',elita:'👑',sokrovishchnitsa:'🏆'},TIER=['FREE','VIP BRONZE','VIP SILVER','VIP GOLD','LIFETIME'];
function cases(){var list=S.cat.cases.filter(function(c){return S.free==='all'||c.price===0});
 return h('div',null,h('h2',null,'КОЛЛЕКЦИЯ КЕЙСОВ'),h('div',{class:'chips'},[['all','ВСЕ'],['free','БЕСПЛАТНЫЕ']].map(function(f){return h('button',{class:S.free===f[0]?'on':'',on:{click:function(){S.free=f[0];S.anim=true;render()}}},f[1])})),
 h('div',{class:'grid'},list.map(function(c,ix){var need=c.vipReq>vr(),wait=c.price===0&&freeLeft()>0,low=S.m.player.crystals<c.price,btn;
  var label=need?'🔒 '+TIER[c.vipReq]:wait?'ЧЕРЕЗ '+hms(freeLeft()):c.price?'ОТКРЫТЬ · '+c.price+' 💎':'ОТКРЫТЬ';
  btn=h('button',{class:need||wait||low?'':'go',disabled:need||wait||low,on:{click:function(){openCase(c)}}},low&&!need&&!wait?'Не хватает 💎':label);
  return h('div',ac(ix),h('div',{class:'ic'},CI[c.id]),h('b',null,c.name.toUpperCase()),h('small',null,c.price?c.price+' 💎 · '+TIER[c.vipReq]:'Бесплатно · '+(vr()?2:1)+' в сутки'),btn,
   h('button',{style:'margin-top:6px;padding:6px;font-size:12px',on:{click:function(){showProbs(c)}}},'Шансы'))})))}
function showProbs(c){var L=(S.probs[c.id]||[]).slice().sort(function(a,b){return b.prob-a.prob});
 modal([h('h2',null,c.name),h('div',{class:'odds',style:'text-align:left'},'Шансы выпадения'),h('div',{style:'text-align:left;margin:6px 0'},L.map(function(e){return h('div',{class:'odds',style:'display:flex;gap:6px;align-items:center;padding:2px 0'},h('span',null,e.emoji||'◆'),h('span',{style:'flex:1'},e.name),gp(e.stars),h('span',{style:'width:56px;text-align:right'},e.prob==null?'—':e.prob.toFixed(3)+'%'))})),h('button',{on:{click:function(){modal(null)}}},'Закрыть')])}
function tileEl(t){var c=R[t.rarity]||'#9CA3AF';return h('div',{class:'tl',style:'border-color:'+c+'77;background:radial-gradient(130% 75% at 50% 112%,'+c+'77,transparent 68%),linear-gradient(160deg,rgba(255,255,255,.22),rgba(255,255,255,.05))'},h('div',{class:'em2'},t.emoji||'◆'),t.stars?h('div',{class:'st'},'★ '+t.stars):null,h('div',{style:'font-weight:600'},t.name),h('div',{class:'pr'},t.prob==null?'':t.prob.toFixed(3)+'%'))}
function got(it){var c=R[it.rarity]||'#9CA3AF';return[h('div',{style:'font-size:11px;color:var(--m);letter-spacing:3px'},'ВЫ ПОЛУЧИЛИ'),h('div',{style:'width:124px;height:124px;margin:14px auto;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:66px;background:radial-gradient(circle,'+c+'77,transparent 70%),linear-gradient(160deg,rgba(255,255,255,.2),rgba(255,255,255,.04));border:1px solid rgba(255,255,255,.28);box-shadow:inset 0 1px 0 rgba(255,255,255,.5),0 0 34px '+c+'55'},it.emoji||'◆'),h('div',{style:'font-size:20px;font-weight:700;margin-bottom:8px'},it.name),rar(it.rarity),it.stars?h('div',{style:'color:var(--m);font-size:13px;margin-top:8px'},'★ '+it.stars):null,h('div',{style:'color:var(--m);font-size:12px;margin-top:10px'},'Подарок в инвентаре'),h('button',{class:'go gr',style:'margin-top:16px',on:{click:function(){modal(null)}}},'ОК')]}
function reel(c){var pool=(S.probs[c.id]||[]).map(function(e){return{name:e.name,rarity:e.rarity,stars:e.stars,emoji:e.emoji,prob:e.prob}});if(!pool.length)return;
 var base=pool.slice().sort(function(a,b){return a.stars-b.stars||a.name.localeCompare(b.name,'ru')}),W=112,TW=104,N=base.length,x=0,maxX=0,locked=false,drag=false,sx=0,bx=0,lab=c.price?'ОТКРЫТЬ КЕЙС · '+c.price+' 💎':'ОТКРЫТЬ КЕЙС';
 var strip=h('div',{style:'display:flex;will-change:transform'},base.map(tileEl));
 var vw=h('div',{class:'vw'},strip);
 var box=h('div',{class:'rl rb'},vw,h('div',{class:'mk'}));
 var lbl=h('div',{style:'color:var(--m);font-size:12px;min-height:18px;margin-bottom:14px;letter-spacing:.5px'},'В кейсе один из этих подарков. Можно полистать.'),
  ob=h('button',{class:'go gr',on:{click:go}},lab),cb=h('button',{style:'margin-top:8px;border-radius:999px',on:{click:function(){modal(null)}}},'Закрыть'),box2=h('div',null,ob,cb);
 modal([h('div',{style:'font-size:11px;color:var(--m);letter-spacing:3px'},'КЕЙС'),h('h2',{style:'margin:2px 0 0;letter-spacing:2px'},c.name.toUpperCase()),box,lbl,box2]);
 maxX=Math.max(0,N*W-box.clientWidth);
 box.addEventListener('pointerdown',function(e){if(locked)return;drag=true;sx=e.clientX;bx=x;box.style.cursor='grabbing';try{box.setPointerCapture(e.pointerId)}catch(z){}});
 box.addEventListener('pointermove',function(e){if(!drag)return;x=Math.max(-maxX,Math.min(0,bx+e.clientX-sx));strip.style.transform='translateX('+x+'px)'});
 function up(){drag=false;box.style.cursor=''}
 box.addEventListener('pointerup',up);box.addEventListener('pointercancel',up);
 function go(){drag=false;locked=true;box.classList.add('lk');ob.disabled=true;cb.disabled=true;ob.textContent='ОТКРЫВАЕМ...';S.reel=true;
  act('open',{case:c.id}).then(function(r){spin(r.item)}).catch(function(){S.reel=false;locked=false;box.classList.remove('lk');ob.disabled=false;cb.disabled=false;ob.textContent=lab})}
 function spin(item){var w=pool.filter(function(e){return e.name===item.name})[0];if(w)item.prob=w.prob;
  var tl=base.slice(),win=N+40;for(var i=0;i<46;i++)tl.push(i+N===win?item:pickE(pool));
  strip.style.transition='none';strip.style.transform='translateX('+x+'px)';strip.textContent='';tl.forEach(function(t){strip.append(tileEl(t))});strip.getBoundingClientRect();
  var off=win*W+TW/2-box.clientWidth/2+(Math.random()-.5)*TW*.6;
  strip.style.transition='transform 7s cubic-bezier(.08,.78,.1,1)';strip.style.transform='translateX('+(-off)+'px)';lbl.textContent='';
  setTimeout(function(){var wc=R[item.rarity];lbl.textContent=item.name;lbl.style.color=wc;lbl.style.fontWeight='700';
   Array.prototype.forEach.call(strip.children,function(el,i){if(i!==win)el.classList.add('dm')});var we=strip.children[win];we.classList.add('wn');we.style.borderColor=wc;we.style.boxShadow='inset 0 1px 0 rgba(255,255,255,.6),0 0 28px '+wc+'aa';
   setTimeout(function(){box2.textContent='';box2.append(h('button',{class:'go gr',on:{click:function(){S.reel=false;load().then(function(){modal(got(item))})}}},'ЗАБРАТЬ'))},700)},7300)}}
function openCase(c){reel(c)}

function roulette(){var W=S.cat.wheel,left=Math.max(0,(S.m.player.last_roulette||0)+DAY-now()),cols=['#2b2f3b','#3a3f4e'],g=[];
 W.forEach(function(w,i){g.push(cols[i%2]+' '+i*45+'deg '+(i+1)*45+'deg')});
 var wh=h('div',{class:'wheel',id:'wh',style:'background:conic-gradient('+g.join(',')+');transform:rotate('+S.rot+'deg)'},W.map(function(w,i){return h('span',{style:'transform:rotate('+(i*45+22.5)+'deg) translateY(-108px)'},w.label)}));
 return h('div',null,h('h2',null,'РУЛЕТКА'),h('div',{style:'color:var(--m)'},'Бесплатный бонус дня. Платных розыгрышей нет.'),h('div',{class:'wheelw'},h('div',{class:'ptr'}),wh),
 h('button',{class:left||S.spin?'':'go',disabled:left>0||S.spin,on:{click:doSpin}},left>0?'Следующий бонус через '+hms(left):'КРУТИТЬ БЕСПЛАТНО'),
 h('div',{class:'card',style:'margin-top:14px'},h('h3',{style:'margin-top:0'},'НАГРАДЫ И ВЕРОЯТНОСТИ'),W.map(function(w){return h('div',{class:'ev'},w.label,h('span',{style:'float:right'},w.p.toFixed(2)+'%'))})))}
function doSpin(){S.spin=true;render();act('spin',{}).then(function(r){var base=Math.ceil(S.rot/360)*360;S.rot=base+1800+(360-(r.sector*45+22.5));var w=$('#wh');w.getBoundingClientRect();w.style.transform='rotate('+S.rot+'deg)';
 setTimeout(function(){S.spin=false;load().then(function(){modal([h('div',{style:'color:var(--m)'},'Бонус дня'),h('h2',null,r.label),h('button',{class:'go',on:{click:function(){modal(null)}}},'ОК')])})},4400)}).catch(function(){S.spin=false;render()})}

function itemModal(i){var inC=S.m.collection.indexOf(i.id)>=0,price=i.stars?i.stars*S.cat.sell_rate:0;
 modal([h('div',{style:'font-size:64px'},i.emoji||'◆'),h('h2',{style:'color:'+R[i.rarity]},i.name),rar(i.rarity),i.stars?gp(i.stars):null,h('p',{style:'color:var(--m);font-size:13px'},'Количество: '+i.count+' · Источник: '+(i.source||'—')),
  i.stars?h('button',{class:'go',on:{click:function(){modal(null);act('sell',{id:i.id}).then(function(r){toast('Продано: +'+r.coins+' 🪙');load()}).catch(function(){})}}},'Продать за '+price+' 🪙'):null,
  i.stars?h('button',{style:'margin-top:8px',disabled:inC,on:{click:function(){modal(null);act('collect',{id:i.id}).then(function(){toast('Добавлено в коллекцию');load()}).catch(function(){})}}},inC?'Уже в коллекции':'В коллекцию'):null,
  h('button',{style:'margin-top:8px',on:{click:function(){modal(null)}}},'Закрыть')])}
function inventory(){var q=S.q.toLowerCase(),L=S.inv.filter(function(i){return(S.rf==='ALL'||i.rarity===S.rf)&&i.name.toLowerCase().indexOf(q)>=0});
 var so={new:function(a,b){return b.obtained-a.obtained},old:function(a,b){return a.obtained-b.obtained},rar:function(a,b){return RO.indexOf(b.rarity)-RO.indexOf(a.rarity)||b.stars-a.stars},name:function(a,b){return a.name.localeCompare(b.name,'ru')},cnt:function(a,b){return b.count-a.count}};L.sort(so[S.sort]);
 var cn={};RO.forEach(function(r){cn[r]=S.inv.filter(function(i){return i.rarity===r}).length});
 var inp=h('input',{placeholder:'Поиск по названию',value:S.q,on:{input:function(e){S.q=e.target.value;S.anim=true;render();var n=$('#qi');if(n){n.focus();n.setSelectionRange(S.q.length,S.q.length)}}},id:'qi'});
 return h('div',null,h('h2',null,'ИНВЕНТАРЬ'),h('div',{style:'color:var(--m)'},'Всего: '+S.inv.reduce(function(a,i){return a+i.count},0)+' · Уникальных: '+S.inv.length+' · Нажми на клетку, чтобы продать или забрать в коллекцию'),inp,
 h('div',{class:'chips'},['ALL'].concat(RO).map(function(r){return h('button',{class:S.rf===r?'on':'',on:{click:function(){S.rf=r;S.anim=true;render()}}},r==='ALL'?'Все':r+' '+cn[r])})),
 h('select',{on:{change:function(e){S.sort=e.target.value;S.anim=true;render()}}},[['new','Сначала новые'],['old','Сначала старые'],['rar','По редкости'],['name','По названию'],['cnt','По количеству']].map(function(o){return h('option',{value:o[0],selected:S.sort===o[0]?'selected':null},o[1])})),
 L.length?h('div',{class:'ig'},L.map(function(i,ix){return h('div',{class:'cl'+(S.anim?' an':''),style:'border-color:'+R[i.rarity]+(S.anim?';animation-delay:'+Math.min(ix,12)*30+'ms':''),on:{click:function(){itemModal(i)}}},i.count>1?h('i',{class:'qt'},'×'+i.count):null,h('div',{class:'em'},i.emoji||'◆'),h('b',null,i.name),gp(i.stars)||rar(i.rarity))})):h('div',{class:'e'},'Инвентарь пуст. Открой кейс!'))}

function shop(){var CU={coins:'🪙',stars:'⭐',gems:'💎'};
 return h('div',null,h('h2',null,'МАГАЗИН'),h('div',{style:'color:var(--m)'},'Каталог товаров с заранее известным составом.'),
 S.cat.shop.map(function(s){var have=s.cur==='coins'?S.m.player.coins:s.cur==='stars'?S.m.player.stars:S.m.player.crystals,own=s.vip&&vr()>=s.vip;
  return h('div',{class:'card row',style:'align-items:center'},h('div',{style:'flex:2'},h('b',null,s.title),h('div',{style:'color:var(--m);font-size:12px'},s.desc||'')),
   h('button',{disabled:own||have<s.price,class:own||have<s.price?'':'go',style:'flex:1',on:{click:function(){modal([h('h2',null,'Подтвердить покупку?'),h('p',null,s.title+' — '+s.price+' '+CU[s.cur]),h('div',{class:'row'},h('button',{on:{click:function(){modal(null)}}},'Отмена'),h('button',{class:'go',on:{click:function(){modal(null);act('buy',{id:s.id}).then(function(){toast('Куплено: '+s.title);load()}).catch(function(){})}}},'Купить'))])}}},own?'Есть':s.price+' '+CU[s.cur]))})) }

function profile(){var p=S.m.player,best=S.inv.reduce(function(a,i){return Math.max(a,RO.indexOf(i.rarity))},-1),all=gifts(),have=S.m.collection;
 return h('div',null,h('div',{class:'card'},h('h2',{style:'margin-top:0'},p.name),h('div',{style:'color:var(--m)'},'ID: '+p.public_id+' · VIP: '+(vr()?p.vip.toUpperCase():'нет')),h('div',{class:'bal',style:'margin-top:10px'},h('span',{class:'pill'},p.crystals+' 💎'),h('span',{class:'pill'},p.stars+' ⭐'),h('span',{class:'pill'},p.coins+' 🪙'))),
 h('div',{class:'card'},h('h3',{style:'margin-top:0'},'КОЛЛЕКЦИЯ · '+have.length+' / '+all.length),h('div',{class:'pb',style:'margin-bottom:10px'},h('i',{style:'width:'+Math.round(have.length/Math.max(all.length,1)*100)+'%'})),
  h('div',{class:'cg'},all.map(function(g){var on=have.indexOf(g.id)>=0;return h('div',{class:'cc'+(on?' on':''),on:{click:function(){toast(on?g.name+' · ★ '+g.stars:'Ещё не собран')}}},on?g.emoji:'?')}))),
 h('div',{class:'card'},h('h3',{style:'margin-top:0'},'СТАТИСТИКА'),[['Открыто кейсов',S.m.total_opens],['Предметов в инвентаре',S.inv.reduce(function(a,i){return a+i.count},0)],['В коллекции',have.length],['Лучшая редкость',best<0?'—':RO[best]]].map(function(r){return h('div',{class:'ev'},r[0],h('span',{style:'float:right'},r[1]))})),
 h('div',{class:'card',style:'color:var(--m);font-size:13px'},'Все данные хранятся на сервере. Баланс и награды считает только сервер.'),
 h('button',{on:{click:function(){api('logout',{}).then(function(){S.m=null;render()})}}},'Выйти'))}

var TABS=[['home','🏠','Главная',home],['cases','🎁','Кейсы',cases],['roulette','🎡','Рулетка',roulette],['inv','🎒','Инвентарь',inventory],['shop','🛒','Магазин',shop],['profile','👤','Профиль',profile]];
function render(){var r=$('#root');r.textContent='';if(!S.m){r.append(authView());return}
 var t=TABS.filter(function(x){return x[0]===S.tab})[0],v=h('div',null);
 r.append(h('div',{class:'top'},h('h1',null,'HUNTER ULTRA'),h('div',{class:'bal'},h('span',{class:'pill'},S.m.player.crystals+' 💎'),h('span',{class:'pill'},S.m.player.stars+' ⭐'),h('span',{class:'pill'},S.m.player.coins+' 🪙'))),t[3](),
  h('nav',null,TABS.map(function(x){return h('button',{class:S.tab===x[0]?'on':'',on:{click:function(){S.tab=x[0];S.anim=true;render();scrollTo(0,0)}}},h('i',null,x[1]),x[2])})));S.anim=false}
setInterval(function(){if(S.m&&!S.spin&&!S.modal&&(S.tab==='cases'||S.tab==='roulette'))render()},1000);
var td=new URLSearchParams(location.hash.slice(1)).get('tgWebAppData')||'';
(td?api('tg',{initData:td}).then(function(r){S.tok=r.token}).catch(function(e){toast(e.message)}):Promise.resolve()).then(load);
</script></body></html>
`;
const GIFTS = [
{"id":"bear","name":"Мишка","emoji":"🧸","value":15},{"id":"heart","name":"Сердце","emoji":"❤️","value":15},
{"id":"balloon","name":"Шарик","emoji":"🎈","value":15},{"id":"candy","name":"Конфета","emoji":"🍬","value":15},
{"id":"clover","name":"Клевер","emoji":"🍀","value":15},{"id":"cookie","name":"Печенье","emoji":"🍪","value":15},
{"id":"icecream","name":"Мороженое","emoji":"🍦","value":15},{"id":"lollipop","name":"Леденец","emoji":"🍭","value":15},
{"id":"kite","name":"Воздушный змей","emoji":"🪁","value":15},{"id":"mitten","name":"Варежка","emoji":"🧤","value":15},
{"id":"snowman","name":"Снеговик","emoji":"⛄","value":15},{"id":"sunflower","name":"Подсолнух","emoji":"🌻","value":15},
{"id":"rose","name":"Роза","emoji":"🌹","value":25},{"id":"tulip","name":"Тюльпан","emoji":"🌷","value":25},
{"id":"gift","name":"Подарок","emoji":"🎁","value":25},{"id":"cupcake","name":"Кекс","emoji":"🧁","value":25},
{"id":"pizza","name":"Пицца","emoji":"🍕","value":25},{"id":"ball","name":"Мяч","emoji":"⚽","value":25},
{"id":"guitar","name":"Гитара","emoji":"🎸","value":25},{"id":"camera","name":"Камера","emoji":"📷","value":25},
{"id":"cake","name":"Торт","emoji":"🎂","value":50},{"id":"bouquet","name":"Букет","emoji":"💐","value":50},
{"id":"rocket","name":"Ракета","emoji":"🚀","value":50},{"id":"champagne","name":"Шампанское","emoji":"🍾","value":50},
{"id":"crown","name":"Корона","emoji":"👑","value":50},
{"id":"trophy","name":"Кубок","emoji":"🏆","value":100},{"id":"ring","name":"Кольцо","emoji":"💍","value":100},
{"id":"hat","name":"Цилиндр","emoji":"🎩","value":100},
{"id":"unicorn","name":"Единорог","emoji":"🦄","value":250},{"id":"dragon","name":"Дракон","emoji":"🐉","value":250},
{"id":"planet","name":"Планета","emoji":"🪐","value":500}
]
;

// ================= НАСТРОЙКИ ИГРЫ =================
// CFG = demo_config.json из приложения (предметы, вероятности, колесо, магазин). Меняй там и пересобирай.
const CFG = {
 "items": [
  {
   "id": "gray_token",
   "name": "Серый жетон",
   "rarity": "COMMON",
   "category": "Находка"
  },
  {
   "id": "ore_shard",
   "name": "Осколок руды",
   "rarity": "COMMON",
   "category": "Находка"
  },
  {
   "id": "green_stone",
   "name": "Зелёный камень",
   "rarity": "UNCOMMON",
   "category": "Находка"
  },
  {
   "id": "jade_seal",
   "name": "Нефритовая печать",
   "rarity": "UNCOMMON",
   "category": "Тайник"
  },
  {
   "id": "blue_crystal",
   "name": "Синий кристалл",
   "rarity": "RARE",
   "category": "Тайник"
  },
  {
   "id": "sapphire_key",
   "name": "Сапфировый ключ",
   "rarity": "RARE",
   "category": "Сокровище"
  },
  {
   "id": "violet_artifact",
   "name": "Фиолетовый артефакт",
   "rarity": "EPIC",
   "category": "Сокровище"
  },
  {
   "id": "amethyst_relic",
   "name": "Аметистовая реликвия",
   "rarity": "EPIC",
   "category": "Сокровищница"
  },
  {
   "id": "gold_find",
   "name": "Золотая находка",
   "rarity": "LEGENDARY",
   "category": "Элита"
  },
  {
   "id": "hunter_crown",
   "name": "Корона охотника",
   "rarity": "LEGENDARY",
   "category": "Сокровищница"
  }
 ],
 "cases": {
  "nahodka": [
   {
    "item": "gray_token",
    "p": 38
   },
   {
    "item": "ore_shard",
    "p": 30
   },
   {
    "item": "green_stone",
    "p": 17
   },
   {
    "item": "jade_seal",
    "p": 8
   },
   {
    "item": "blue_crystal",
    "p": 4.5
   },
   {
    "item": "sapphire_key",
    "p": 1.8
   },
   {
    "item": "violet_artifact",
    "p": 0.6
   },
   {
    "item": "amethyst_relic",
    "p": 0.09
   },
   {
    "item": "gold_find",
    "p": 0.01
   }
  ],
  "tainik": [
   {
    "item": "gray_token",
    "p": 25
   },
   {
    "item": "ore_shard",
    "p": 22
   },
   {
    "item": "green_stone",
    "p": 20
   },
   {
    "item": "jade_seal",
    "p": 14
   },
   {
    "item": "blue_crystal",
    "p": 9
   },
   {
    "item": "sapphire_key",
    "p": 5
   },
   {
    "item": "violet_artifact",
    "p": 3.5
   },
   {
    "item": "amethyst_relic",
    "p": 1.2
   },
   {
    "item": "gold_find",
    "p": 0.3
   }
  ],
  "sokrovishche": [
   {
    "item": "ore_shard",
    "p": 15
   },
   {
    "item": "green_stone",
    "p": 20
   },
   {
    "item": "jade_seal",
    "p": 20
   },
   {
    "item": "blue_crystal",
    "p": 18
   },
   {
    "item": "sapphire_key",
    "p": 12
   },
   {
    "item": "violet_artifact",
    "p": 8
   },
   {
    "item": "amethyst_relic",
    "p": 4.5
   },
   {
    "item": "gold_find",
    "p": 2
   },
   {
    "item": "hunter_crown",
    "p": 0.5
   }
  ],
  "elita": [
   {
    "item": "green_stone",
    "p": 12
   },
   {
    "item": "jade_seal",
    "p": 18
   },
   {
    "item": "blue_crystal",
    "p": 24
   },
   {
    "item": "sapphire_key",
    "p": 20
   },
   {
    "item": "violet_artifact",
    "p": 13
   },
   {
    "item": "amethyst_relic",
    "p": 7
   },
   {
    "item": "gold_find",
    "p": 4
   },
   {
    "item": "hunter_crown",
    "p": 2
   }
  ],
  "sokrovishchnitsa": [
   {
    "item": "jade_seal",
    "p": 8
   },
   {
    "item": "blue_crystal",
    "p": 20
   },
   {
    "item": "sapphire_key",
    "p": 24
   },
   {
    "item": "violet_artifact",
    "p": 22
   },
   {
    "item": "amethyst_relic",
    "p": 14
   },
   {
    "item": "gold_find",
    "p": 8
   },
   {
    "item": "hunter_crown",
    "p": 4
   }
  ]
 },
 "roulette": [
  {
   "label": "💎 5",
   "gems": 5,
   "stars": 0,
   "coins": 0,
   "p": 24
  },
  {
   "label": "🪙 100",
   "gems": 0,
   "stars": 0,
   "coins": 100,
   "p": 24
  },
  {
   "label": "💎 10",
   "gems": 10,
   "stars": 0,
   "coins": 0,
   "p": 16
  },
  {
   "label": "⭐ 1",
   "gems": 0,
   "stars": 1,
   "coins": 0,
   "p": 12
  },
  {
   "label": "🪙 250",
   "gems": 0,
   "stars": 0,
   "coins": 250,
   "p": 10
  },
  {
   "label": "💎 25",
   "gems": 25,
   "stars": 0,
   "coins": 0,
   "p": 8
  },
  {
   "label": "⭐ 2",
   "gems": 0,
   "stars": 2,
   "coins": 0,
   "p": 5
  },
  {
   "label": "💎 100",
   "gems": 100,
   "stars": 0,
   "coins": 0,
   "p": 1
  }
 ],
 "shop": [
  {
   "id": "gems_100",
   "title": "💎 ×100",
   "desc": "Фиксированный набор: 100 💎",
   "cur": "coins",
   "price": 400,
   "gems": 100
  },
  {
   "id": "gems_300",
   "title": "💎 ×300",
   "desc": "Фиксированный набор: 300 💎",
   "cur": "coins",
   "price": 1100,
   "gems": 300
  },
  {
   "id": "stars_5",
   "title": "⭐ ×5",
   "desc": "Фиксированный набор: 5 ⭐",
   "cur": "coins",
   "price": 600,
   "stars": 5
  },
  {
   "id": "tokens_5",
   "title": "Жетоны ×5",
   "desc": "5 × Серый жетон (COMMON)",
   "cur": "coins",
   "price": 50,
   "item": "gray_token",
   "count": 5
  },
  {
   "id": "vip_bronze",
   "title": "VIP BRONZE",
   "desc": "Доступ к кейсу ТАЙНИК, 2 бесплатных открытия в сутки",
   "cur": "stars",
   "price": 10,
   "vip": 1
  },
  {
   "id": "vip_silver",
   "title": "VIP SILVER",
   "desc": "Доступ к кейсу СОКРОВИЩЕ",
   "cur": "stars",
   "price": 25,
   "vip": 2
  },
  {
   "id": "vip_gold",
   "title": "VIP GOLD",
   "desc": "Доступ к кейсу ЭЛИТА",
   "cur": "stars",
   "price": 50,
   "vip": 3
  },
  {
   "id": "vip_lifetime",
   "title": "VIP LIFETIME",
   "desc": "Доступ ко всем кейсам, включая СОКРОВИЩНИЦУ",
   "cur": "stars",
   "price": 150,
   "vip": 4
  }
 ]
};
const VIP = ['none', 'bronze', 'silver', 'gold', 'lifetime'];
const COL = { gems: 'crystals', stars: 'stars', coins: 'coins' };
const ITEMS = Object.fromEntries(CFG.items.map((i) => [i.id, i]));

// ---- Подарки (виртуальные, бесконечные). Каталог GIFTS: id, name, emoji, value (цена в ⭐ для свечения) ----
const ALPHA = 1.3;     // чем больше, тем реже выпадают дорогие подарки
const SELL_RATE = 6;   // монет за 1 ⭐ стоимости при продаже (так выгоднее, чем фармить, ниже 100% возврата)
const rarityFor = (v) => (v <= 15 ? 'COMMON' : v <= 25 ? 'UNCOMMON' : v <= 50 ? 'RARE' : v <= 100 ? 'EPIC' : 'LEGENDARY');
for (const g of GIFTS) ITEMS['g_' + g.id] = { id: 'g_' + g.id, name: g.name, rarity: rarityFor(g.value), category: 'Подарки', stars: g.value, emoji: g.emoji || '' };
// В каждом кейсе падают подарки из своего диапазона цен; шанс подарка ~ 1 / цена^ALPHA
const CASE_RANGE = { nahodka: [0, 25], tainik: [15, 50], sokrovishche: [25, 100], elita: [50, 250], sokrovishchnitsa: [100, 500] };
const CASE_META = {
  nahodka:          { name: 'Находка',      price: 0,   vip: 0, daily: 1, vipDaily: 2 },
  tainik:           { name: 'Тайник',       price: 50,  vip: 1 },
  sokrovishche:     { name: 'Сокровище',    price: 100, vip: 2 },
  elita:            { name: 'Элита',        price: 200, vip: 3 },
  sokrovishchnitsa: { name: 'Сокровищница', price: 300, vip: 4 },
};
const CASES = {};
for (const id in CASE_META) {
  const [lo, hi] = CASE_RANGE[id];
  const list = GIFTS.filter((g) => g.value >= lo && g.value <= hi);
  const ws = list.map((g) => Math.pow(g.value, -ALPHA));
  const sum = ws.reduce((a, b) => a + b, 0);
  CASES[id] = { ...CASE_META[id], drops: list.map((g, i) => ['g_' + g.id, (ws[i] / sum) * 100]) };
}
const WHEEL = CFG.roulette;
const SHOP = Object.fromEntries(CFG.shop.map((s) => [s.id, s]));

const MSG = {
  bad_username: 'Логин: 3–20 символов, латиница, цифры, _', bad_password: 'Пароль: от 8 до 64 символов',
  bad_name: 'Имя: от 2 до 20 символов', username_taken: 'Логин занят', bad_credentials: 'Неверный логин или пароль',
  unauthorized: 'Нужно войти. Укажите токен в Профиле', vip_required: 'Нужен VIP', daily_limit: 'Бесплатный кейс будет доступен позже',
  not_enough_crystals: 'Недостаточно 💎', not_enough_coins: 'Недостаточно 🪙', not_enough_stars: 'Недостаточно ⭐', not_enough_gems: 'Недостаточно 💎',
  too_early: 'Бонус дня уже получен, приходи позже', already_have_vip: 'У вас уже есть этот или более высокий VIP',
  cannot_buy: 'Не получилось купить', case_not_found: 'Кейс не найден', product_not_found: 'Товар не найден',
  no_player: 'Игрок не найден', not_found: 'Не найдено', bad_origin: 'Запрещённый источник', too_big: 'Слишком большой запрос',
  bad_json: 'Неверный запрос', not_sellable: 'Этот предмет нельзя продать', not_in_inventory: 'Нет такого предмета в инвентаре', already_collected: 'Этот подарок уже в коллекции', tg_disabled: 'Вход через Telegram не настроен', tg_bad: 'Не удалось проверить Telegram', tg_old: 'Сессия Telegram устарела, открой игру заново', server_error: 'Ошибка сервера',
};

// ================= ИНСТРУМЕНТЫ =================
const DAY = 86400000;
const SESSION_MS = 30 * DAY;
const enc = new TextEncoder();
const rank = (v) => VIP.indexOf(v);
const hex = (buf) => [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, '0')).join('');
const unhex = (h) => Uint8Array.from(h.match(/../g).map((x) => parseInt(x, 16)));
const rnd = () => { const a = new Uint32Array(1); crypto.getRandomValues(a); return a[0] / 4294967296; };

function pickW(entries) {
  const total = entries.reduce((s, e) => s + e[1], 0);
  let r = rnd() * total;
  for (const [k, w] of entries) { if (r < w) return k; r -= w; }
  return entries[entries.length - 1][0];
}

const json = (d, s = 200, h = {}) => new Response(JSON.stringify(d), {
  status: s,
  headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store', 'x-content-type-options': 'nosniff', ...h },
});
const E = (code, s = 400) => json({ error: MSG[code] || code, code }, s);

async function hashPw(pw, saltHex) {
  const key = await crypto.subtle.importKey('raw', enc.encode(pw), 'PBKDF2', false, ['deriveBits']);
  const bits = await crypto.subtle.deriveBits({ name: 'PBKDF2', hash: 'SHA-256', salt: unhex(saltHex), iterations: 100000 }, key, 256);
  return hex(bits);
}
async function sha256(s) { return hex(await crypto.subtle.digest('SHA-256', enc.encode(s))); }
function safeEq(a, b) {
  if (a.length !== b.length) return false;
  let d = 0;
  for (let i = 0; i < a.length; i++) d |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return d === 0;
}

const COOKIE = 'sid';
const cookie = (v, age) => `${COOKIE}=${v}; HttpOnly; Secure; SameSite=Lax; Path=/; Max-Age=${age}`;

async function makeSession(env, uid, ms) {
  const token = hex(crypto.getRandomValues(new Uint8Array(32)));
  const now = Date.now();
  await env.DB.batch([
    env.DB.prepare('DELETE FROM sessions WHERE expires_at < ?').bind(now),
    env.DB.prepare('INSERT INTO sessions (token_hash, user_id, expires_at) VALUES (?, ?, ?)').bind(await sha256(token), uid, now + ms),
  ]);
  return token;
}
async function startSession(env, uid) {
  const token = await makeSession(env, uid, SESSION_MS);
  return json({ ok: true, token }, 200, { 'set-cookie': cookie(token, SESSION_MS / 1000) });
}
function tokenFrom(req) {
  const a = (req.headers.get('authorization') || '').match(/^Bearer\s+([a-f0-9]{64})$/i);
  if (a) return a[1].toLowerCase();
  const m = (req.headers.get('cookie') || '').match(/(?:^|;\s*)sid=([a-f0-9]{64})/);
  return m ? m[1] : null;
}
async function getUid(req, env) {
  const t = tokenFrom(req);
  if (!t) return null;
  const row = await env.DB.prepare('SELECT user_id FROM sessions WHERE token_hash = ? AND expires_at > ?').bind(await sha256(t), Date.now()).first();
  return row ? row.user_id : null;
}
async function appToken(env, uid) {
  return json({ token: await makeSession(env, uid, 365 * DAY) });
}

// ================= ДЕЙСТВИЯ =================
async function register(env, b) {
  const u = String(b.username || '').trim().toLowerCase();
  const pw = String(b.password || '');
  const name = u;
  if (!/^[a-z0-9_]{3,20}$/.test(u)) return E('bad_username');
  if (pw.length < 8 || pw.length > 64) return E('bad_password');
  if (name.length < 2 || name.length > 20) return E('bad_name');
  const id = crypto.randomUUID();
  const salt = hex(crypto.getRandomValues(new Uint8Array(16)));
  const hash = await hashPw(pw, salt);
  for (let i = 0; i < 5; i++) {
    const pub = 'HU-' + (100000 + Math.floor(rnd() * 900000));
    try {
      await env.DB.prepare('INSERT INTO players (id, username, name, public_id, pass_hash, salt, created_at) VALUES (?, ?, ?, ?, ?, ?, ?)')
        .bind(id, u, name, pub, hash, salt, Date.now()).run();
      return await startSession(env, id);
    } catch (e) {
      if (/players\.username/.test(String(e.message))) return E('username_taken', 409);
      if (i === 4) throw e;
    }
  }
}

// ---- Вход через Telegram (Mini App) ----
async function hmac(keyBytes, msg) {
  const k = await crypto.subtle.importKey('raw', keyBytes, { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
  return new Uint8Array(await crypto.subtle.sign('HMAC', k, enc.encode(msg)));
}
async function tgAuth(env, b) {
  if (!env.BOT_TOKEN) return E('tg_disabled');
  const raw = String(b.initData || '');
  if (!raw || raw.length > 4000) return E('tg_bad');
  const p = new URLSearchParams(raw);
  const hash = p.get('hash');
  if (!hash) return E('tg_bad');
  p.delete('hash');
  const dcs = [...p.entries()].sort((x, y) => (x[0] < y[0] ? -1 : 1)).map(([k, v]) => k + '=' + v).join('\n');
  const secret = await hmac(enc.encode('WebAppData'), env.BOT_TOKEN);
  if (!safeEq(hex(await hmac(secret, dcs)), hash)) return E('tg_bad', 401);
  if (!(Date.now() / 1000 - Number(p.get('auth_date') || 0) < 86400)) return E('tg_old', 401);
  let u;
  try { u = JSON.parse(p.get('user') || ''); } catch { return E('tg_bad'); }
  const tid = String(u.id || '');
  if (!/^\d{1,15}$/.test(tid)) return E('tg_bad');
  const find = () => env.DB.prepare('SELECT id FROM players WHERE tg_id = ?').bind(tid).first();
  const row = await find();
  if (row) return startSession(env, row.id);

  const base = String(u.username || '').toLowerCase().replace(/[^a-z0-9_]/g, '').slice(0, 20);
  const names = base.length >= 3 ? [base, ('tg' + tid).slice(0, 20)] : [('tg' + tid).slice(0, 20)];
  const id = crypto.randomUUID();
  for (const uname of names) {
    for (let i = 0; i < 3; i++) {
      const pub = 'HU-' + (100000 + Math.floor(rnd() * 900000));
      try {
        await env.DB.prepare('INSERT INTO players (id, username, name, public_id, pass_hash, salt, tg_id, created_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?)')
          .bind(id, uname, uname, pub, 'tg', '00'.repeat(16), tid, Date.now()).run();
        return startSession(env, id);
      } catch (e) {
        const m = String(e.message);
        if (/players\.tg_id/.test(m)) { const r2 = await find(); if (r2) return startSession(env, r2.id); }
        if (/players\.username/.test(m)) break;
        if (/players\.public_id/.test(m)) continue;
        throw e;
      }
    }
  }
  return E('server_error', 500);
}

async function login(env, b) {
  const u = String(b.username || '').trim().toLowerCase();
  const pw = String(b.password || '');
  if (pw.length > 64) return E('bad_credentials', 401);
  const row = await env.DB.prepare('SELECT id, pass_hash, salt FROM players WHERE username = ?').bind(u).first();
  const hash = await hashPw(pw, row ? row.salt : '00'.repeat(16));
  if (!row || !safeEq(hash, row.pass_hash)) return E('bad_credentials', 401);
  return startSession(env, row.id);
}

async function logout(req, env) {
  const tk = tokenFrom(req);
  if (tk) await env.DB.prepare('DELETE FROM sessions WHERE token_hash = ?').bind(await sha256(tk)).run();
  return json({ ok: true }, 200, { 'set-cookie': cookie('', 0) });
}

async function me(env, uid) {
  const d = env.DB;
  const [p, inv, ev, op, tot, fr, col] = await d.batch([
    d.prepare('SELECT name, public_id, crystals, stars, coins, vip, last_roulette FROM players WHERE id = ?').bind(uid),
    d.prepare('SELECT item_id, qty FROM inventory WHERE user_id = ? AND qty > 0').bind(uid),
    d.prepare('SELECT text, created_at FROM events WHERE user_id = ? ORDER BY id DESC LIMIT 20').bind(uid),
    d.prepare('SELECT opened_at FROM case_opens WHERE user_id = ? AND opened_at > ? ORDER BY opened_at DESC LIMIT 500').bind(uid, Date.now() - 7 * DAY),
    d.prepare('SELECT COUNT(*) AS c FROM case_opens WHERE user_id = ?').bind(uid),
    d.prepare("SELECT opened_at FROM case_opens WHERE user_id = ? AND case_id = 'nahodka' AND opened_at > ?").bind(uid, Date.now() - DAY),
    d.prepare('SELECT item_id FROM collection WHERE user_id = ?').bind(uid),
  ]);
  if (!p.results[0]) return E('no_player', 401);
  return json({
    player: p.results[0],
    inventory: inv.results,
    events: ev.results,
    opens: op.results.map((r) => r.opened_at),
    total_opens: tot.results[0].c,
    free_opens: fr.results.map((r) => r.opened_at),
    collection: col.results.map((r) => r.item_id),
    now: Date.now(),
  });
}

async function setName(env, uid, b) {
  const n = String(b.name || '').trim();
  if (n.length < 2 || n.length > 20) return E('bad_name');
  await env.DB.prepare('UPDATE players SET name = ? WHERE id = ?').bind(n, uid).run();
  return json({ ok: true });
}

async function balance(env, uid) {
  const p = await env.DB.prepare('SELECT crystals, stars, coins, vip FROM players WHERE id = ?').bind(uid).first();
  return p ? { gems: p.crystals, stars: p.stars, coins: p.coins, vip: rank(p.vip) } : null;
}

async function openCase(env, uid, b) {
  const caseId = String(b.case || '');
  const c = CASES[caseId];
  if (!c) return E('case_not_found');
  const p = await env.DB.prepare('SELECT crystals, vip FROM players WHERE id = ?').bind(uid).first();
  if (!p) return E('no_player', 401);
  if (rank(p.vip) < c.vip) return E('vip_required');
  if (p.crystals < c.price) return E('not_enough_crystals');

  const now = Date.now();
  let lim = 1000000000;
  if (c.daily) lim = rank(p.vip) >= 1 ? c.vipDaily : c.daily;
  const item = pickW(c.drops);
  const it = ITEMS[item];
  const op = crypto.randomUUID();
  const d = env.DB;
  const res = await d.batch([
    d.prepare(`INSERT INTO case_opens (id, user_id, case_id, item_id, opened_at)
      SELECT ?1, p.id, ?2, ?3, ?4 FROM players p
      WHERE p.id = ?5 AND p.crystals >= ?6
        AND (SELECT COUNT(*) FROM case_opens WHERE user_id = ?5 AND case_id = ?2 AND opened_at > ?7) < ?8`)
      .bind(op, caseId, item, now, uid, c.price, now - DAY, lim),
    d.prepare('UPDATE players SET crystals = crystals - ?1 WHERE id = ?2 AND EXISTS (SELECT 1 FROM case_opens WHERE id = ?3)').bind(c.price, uid, op),
    d.prepare(`INSERT INTO inventory (user_id, item_id, qty, obtained, source) SELECT ?1, ?2, 1, ?4, ?5
      WHERE EXISTS (SELECT 1 FROM case_opens WHERE id = ?3)
      ON CONFLICT (user_id, item_id) DO UPDATE SET qty = qty + 1, obtained = ?4, source = ?5`)
      .bind(uid, item, op, now, c.name.toUpperCase()),
    d.prepare('INSERT INTO events (user_id, text, created_at) SELECT ?1, ?2, ?3 WHERE EXISTS (SELECT 1 FROM case_opens WHERE id = ?4)')
      .bind(uid, `Кейс «${c.name}»: ${it.name}`, now, op),
  ]);
  if (res[0].meta.changes !== 1) return E(c.daily ? 'daily_limit' : 'not_enough_crystals');
  return json({
    item: { id: it.id, name: it.name, rarity: it.rarity, category: it.category, stars: it.stars || 0, emoji: it.emoji || '' },
    item_id: it.id, name: it.name, rarity: it.rarity,
    balance: await balance(env, uid),
  });
}

async function spin(env, uid) {
  const now = Date.now();
  const idx = pickW(WHEEL.map((s, i) => [i, s.p]));
  const s = WHEEL[idx];
  const d = env.DB;
  const res = await d.batch([
    d.prepare(`UPDATE players SET last_roulette = ?1, crystals = crystals + ?2, stars = stars + ?3, coins = coins + ?4
      WHERE id = ?5 AND (last_roulette IS NULL OR last_roulette <= ?6)`)
      .bind(now, s.gems || 0, s.stars || 0, s.coins || 0, uid, now - DAY),
    d.prepare('INSERT INTO events (user_id, text, created_at) SELECT ?1, ?2, ?3 WHERE EXISTS (SELECT 1 FROM players WHERE id = ?1 AND last_roulette = ?3)')
      .bind(uid, 'Бонус дня: ' + s.label, now),
  ]);
  if (res[0].meta.changes !== 1) return E('too_early');
  return json({ sector: idx, label: s.label, balance: await balance(env, uid) });
}

async function buy(env, uid, b) {
  const id = String(b.id || b.product || '');
  const pr = SHOP[id];
  if (!pr) return E('product_not_found');
  const col = COL[pr.cur];
  const p = await env.DB.prepare('SELECT crystals, stars, coins, vip FROM players WHERE id = ?').bind(uid).first();
  if (!p) return E('no_player', 401);
  if (pr.vip && rank(p.vip) >= pr.vip) return E('already_have_vip');
  if (p[col] < pr.price) return E('not_enough_' + (pr.cur === 'gems' ? 'crystals' : pr.cur));

  const lower = pr.vip ? ` AND p.vip IN ('${VIP.slice(0, pr.vip).join("','")}')` : '';
  const op = crypto.randomUUID();
  const now = Date.now();
  const d = env.DB;
  const ok = 'EXISTS (SELECT 1 FROM purchases WHERE id = ?3)';
  const stmts = [
    d.prepare(`INSERT INTO purchases (id, user_id, product_id, created_at)
      SELECT ?1, p.id, ?2, ?3 FROM players p WHERE p.id = ?4 AND p.${col} >= ?5${lower}`).bind(op, id, now, uid, pr.price),
    d.prepare(`UPDATE players SET ${col} = ${col} - ?1 WHERE id = ?2 AND ${ok}`).bind(pr.price, uid, op),
    d.prepare(`UPDATE players SET crystals = crystals + ?1, stars = stars + ?2, coins = coins + ?4 WHERE id = ?5 AND ${ok}`)
      .bind(pr.gems || 0, pr.stars || 0, op, pr.coins || 0, uid),
  ];
  if (pr.vip) stmts.push(d.prepare(`UPDATE players SET vip = ?1 WHERE id = ?2 AND ${ok}`).bind(VIP[pr.vip], uid, op));
  if (pr.item) stmts.push(d.prepare(`INSERT INTO inventory (user_id, item_id, qty, obtained, source) SELECT ?1, ?2, ?3, ?5, 'Магазин'
      WHERE EXISTS (SELECT 1 FROM purchases WHERE id = ?4)
      ON CONFLICT (user_id, item_id) DO UPDATE SET qty = qty + ?3, obtained = ?5, source = 'Магазин'`).bind(uid, pr.item, pr.count || 1, op, now));
  stmts.push(d.prepare('INSERT INTO events (user_id, text, created_at) SELECT ?1, ?2, ?3 WHERE EXISTS (SELECT 1 FROM purchases WHERE id = ?4)')
    .bind(uid, 'Покупка: ' + pr.title, now, op));
  const res = await d.batch(stmts);
  if (res[0].meta.changes !== 1) return E('cannot_buy');
  return json({ ok: true, balance: await balance(env, uid) });
}

// ---- Контракт API приложения (API.md) ----
async function apiUser(env, uid) {
  const p = await env.DB.prepare('SELECT public_id, name, crystals, stars, coins, vip FROM players WHERE id = ?').bind(uid).first();
  if (!p) return E('no_player', 401);
  return json({ id: p.public_id, name: p.name, gems: p.crystals, stars: p.stars, coins: p.coins, vip: rank(p.vip) });
}
async function apiInventory(env, uid) {
  const rows = await env.DB.prepare('SELECT item_id, qty, obtained, source FROM inventory WHERE user_id = ? AND qty > 0 ORDER BY obtained DESC').bind(uid).all();
  const items = rows.results.filter((r) => ITEMS[r.item_id]).map((r) => {
    const it = ITEMS[r.item_id];
    return { id: it.id, name: it.name, rarity: it.rarity, count: r.qty, obtained: r.obtained || Date.now(), source: r.source || '', category: it.category, stars: it.stars || 0, emoji: it.emoji || '' };
  });
  return json({ items });
}
function apiCases() {
  return json({ cases: Object.entries(CASES).map(([id, c]) => ({ id, entries: c.drops.map(([iid, p]) => ({
    name: ITEMS[iid].name, rarity: ITEMS[iid].rarity, prob: Math.round(p * 1000) / 1000, stars: ITEMS[iid].stars || 0, emoji: ITEMS[iid].emoji || '' })) })) });
}

async function sellItem(env, uid, b) {
  const id = String(b.id || ''), it = ITEMS[id];
  if (!it || !it.stars) return E('not_sellable');
  const coins = it.stars * SELL_RATE, op = crypto.randomUUID(), d = env.DB;
  const res = await d.batch([
    d.prepare('INSERT INTO sales (id, user_id, item_id, coins, created_at) SELECT ?1, ?2, ?3, ?4, ?5 WHERE EXISTS (SELECT 1 FROM inventory WHERE user_id = ?2 AND item_id = ?3 AND qty >= 1)').bind(op, uid, id, coins, Date.now()),
    d.prepare('UPDATE inventory SET qty = qty - 1 WHERE user_id = ?1 AND item_id = ?2 AND EXISTS (SELECT 1 FROM sales WHERE id = ?3)').bind(uid, id, op),
    d.prepare('UPDATE players SET coins = coins + ?1 WHERE id = ?2 AND EXISTS (SELECT 1 FROM sales WHERE id = ?3)').bind(coins, uid, op),
  ]);
  if (res[0].meta.changes !== 1) return E('not_in_inventory');
  return json({ ok: true, coins, balance: await balance(env, uid) });
}

async function collectItem(env, uid, b) {
  const id = String(b.id || ''), it = ITEMS[id];
  if (!it || !it.stars) return E('not_sellable');
  const now = Date.now(), d = env.DB;
  const res = await d.batch([
    d.prepare('INSERT INTO collection (user_id, item_id, added_at) SELECT ?1, ?2, ?3 WHERE EXISTS (SELECT 1 FROM inventory WHERE user_id = ?1 AND item_id = ?2 AND qty >= 1) ON CONFLICT (user_id, item_id) DO NOTHING').bind(uid, id, now),
    d.prepare('UPDATE inventory SET qty = qty - 1 WHERE user_id = ?1 AND item_id = ?2 AND EXISTS (SELECT 1 FROM collection WHERE user_id = ?1 AND item_id = ?2 AND added_at = ?3)').bind(uid, id, now),
  ]);
  if (res[0].meta.changes !== 1) {
    const have = await d.prepare('SELECT 1 AS x FROM collection WHERE user_id = ? AND item_id = ?').bind(uid, id).first();
    return E(have ? 'already_collected' : 'not_in_inventory');
  }
  return json({ ok: true });
}

function catalog() {
  return {
    items: ITEMS,
    cases: Object.entries(CASES).map(([id, c]) => ({ id, name: c.name, price: c.price, vipReq: c.vip })),
    wheel: CFG.roulette.map((s) => ({ label: s.label, p: s.p })),
    shop: CFG.shop.map((s) => ({ id: s.id, title: s.title, desc: s.desc || '', cur: s.cur, price: s.price, vip: s.vip || 0 })),
    sell_rate: SELL_RATE,
  };
}

// ================= МАРШРУТЫ =================
const PAGE_HEADERS = {
  'content-type': 'text/html; charset=utf-8',
  'content-security-policy': "default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; connect-src 'self'; base-uri 'none'; frame-ancestors 'none'",
  'x-content-type-options': 'nosniff',
  'cache-control': 'no-store',
};

async function route(req, env) {
  const url = new URL(req.url);
  const path = url.pathname;
  if (req.method === 'GET' && path === '/') return new Response(HTML, { headers: PAGE_HEADERS });
  if (!path.startsWith('/api/')) return new Response('Not found', { status: 404 });
  if (req.method === 'GET' && path === '/api/catalog') return json(catalog());

  if (req.method === 'GET') {
    const uid = await getUid(req, env);
    if (!uid) return E('unauthorized', 401);
    if (path === '/api/me') return me(env, uid);
    if (path === '/api/user') return apiUser(env, uid);
    if (path === '/api/inventory') return apiInventory(env, uid);
    if (path === '/api/cases') return apiCases();
    return E('not_found', 404);
  }
  if (req.method !== 'POST') return E('not_found', 404);

  const origin = req.headers.get('origin');
  if (origin && new URL(origin).host !== url.host) return E('bad_origin', 403);
  const raw = await req.text();
  if (raw.length > 2000) return E('too_big', 413);
  let b = {};
  try { b = raw ? JSON.parse(raw) : {}; } catch { return E('bad_json'); }
  if (!b || typeof b !== 'object') b = {};

  if (path === '/api/register') return register(env, b);
  if (path === '/api/login') return login(env, b);
  if (path === '/api/tg') return tgAuth(env, b);
  if (path === '/api/logout') return logout(req, env);

  const uid = await getUid(req, env);
  if (!uid) return E('unauthorized', 401);
  if (path === '/api/open' || path === '/api/cases/open') return openCase(env, uid, b);
  if (path === '/api/spin' || path === '/api/roulette/spin') return spin(env, uid);
  if (path === '/api/buy' || path === '/api/shop/buy') return buy(env, uid, b);
  if (path === '/api/name') return setName(env, uid, b);
  if (path === '/api/sell') return sellItem(env, uid, b);
  if (path === '/api/collect') return collectItem(env, uid, b);
  if (path === '/api/apptoken') return appToken(env, uid);
  return E('not_found', 404);
}

export default {
  async fetch(req, env) {
    try { return await route(req, env); }
    catch (e) { console.error(e); return json({ error: 'server_error' }, 500); }
  },
};
