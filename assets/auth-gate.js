/* LSA SIO : écran de connexion devant la webapp.
   Vérifie la session auprès du Worker avant d'afficher la page. C'est un frein, pas un coffre-fort. */
(function(){
var API="https://lsa-sio-acces.cemonprive.workers.dev";
var KEY="lsa-sio-session",OKKEY="lsa-sio-ok",de=document.documentElement;
var file=decodeURIComponent(location.pathname.split("/").pop()||"index.html");
/* rubrique de la page (temps par rubrique dans la console enseignant) */
var RK="lsa-rub",RUB=(function(){if(file==="index.html")return"Accueil";try{var o=JSON.parse(sessionStorage.getItem(RK)||"null");if(o&&o.f===file)return o.r}catch(e){}return""})();
document.addEventListener("click",function(e){
  var a=e.target&&e.target.closest?e.target.closest("a[href]"):null;if(!a)return;
  var h=a.getAttribute("href")||"";if(/^(?:[a-z]+:|\/\/|#)/i.test(h))return;
  var f=decodeURIComponent(h.split("#")[0].split("?")[0].split("/").pop()||"");if(!/\.html?$/i.test(f)||f===file)return;
  var r="";
  if(file==="index.html"){try{var L=typeof ALL!=="undefined"?ALL:[];for(var i=0;i<L.length;i++){var x=L[i];if(x&&x.h&&decodeURIComponent(String(x.h).split("#")[0].split("?")[0].split("/").pop())===f){r=x.ct||"";break}}}catch(_){}}
  else r=RUB;
  try{if(r)sessionStorage.setItem(RK,JSON.stringify({f:f,r:r}));else sessionStorage.removeItem(RK)}catch(_){}
},true);
if(!/\.html$/.test(file))file="index.html";

/* Accès enseignant : jeton transmis dans le fragment par la console */
try{var pm=/[#&]prof=([a-f0-9]{64})/.exec(location.hash);
if(pm){localStorage.setItem(KEY,pm[1]);history.replaceState(null,"",location.pathname+location.search)}}catch(e){}

/* Page masquée tant que la session n'est pas vérifiée */
de.classList.add("lsa-lock");
var css=document.createElement("style");
css.textContent="html.lsa-lock body{visibility:hidden!important}html.lsa-lock{overflow:hidden}"+
/* Style en relief : même matière bleue partout, ombre bleu nuit en bas à droite, lumière en haut à gauche */
"#lg{--up:-7px -7px 16px rgba(122,170,235,.34),8px 10px 22px rgba(15,26,51,.42);--up-s:-3px -3px 8px rgba(122,170,235,.36),4px 5px 11px rgba(15,26,51,.42);--in:inset 5px 6px 12px rgba(15,26,51,.42),inset -4px -4px 10px rgba(122,170,235,.3);position:fixed;inset:0;z-index:2147483647;visibility:visible!important;overflow:auto;-webkit-overflow-scrolling:touch;background:linear-gradient(150deg,#3a6fb8 0%,#2d5fa6 60%,#28569a 100%);font:16px/1.45 -apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;color:#fff;display:flex;align-items:flex-start;justify-content:center;padding:calc(20px + env(safe-area-inset-top)) 18px calc(28px + env(safe-area-inset-bottom));-webkit-tap-highlight-color:transparent}"+
"#lg *{box-sizing:border-box}#lg button,#lg input,#lg select{-webkit-appearance:none;appearance:none;font:inherit;color:inherit;border:0;margin:0}"+
"#lg .box{width:100%;max-width:390px;margin:auto 0;padding:24px 22px 26px;border-radius:44px;background:linear-gradient(150deg,#386db6,#2d5fa6 70%);box-shadow:-10px -10px 26px rgba(122,170,235,.32),14px 18px 38px rgba(15,26,51,.48)}"+
"#lg :focus-visible{outline:3px solid #f5b60f;outline-offset:3px}"+
"#lg .lg-seg{display:flex;width:100%;max-width:270px;margin:0 auto 22px;padding:4px;border-radius:999px;box-shadow:var(--in)}"+
"#lg .lg-seg button{flex:1;min-height:44px;padding:0 8px;border-radius:999px;background:none;font-size:15px;font-weight:500;color:rgba(255,255,255,.86);cursor:pointer}#lg .lg-seg button[disabled]{cursor:default}"+
"#lg .lg-seg .lg-on{background:#3a6fb8;color:#fff;font-weight:700;box-shadow:var(--up-s)}"+
"#lg .lg-ring{position:relative;width:164px;height:164px;margin:0 auto 18px;border-radius:50%;box-shadow:var(--in);display:flex;align-items:center;justify-content:center}"+
"#lg .lg-knob{width:108px;height:108px;border-radius:50%;background:linear-gradient(145deg,#3f75bf,#2d5fa6);box-shadow:var(--up);display:flex;align-items:center;justify-content:center}"+
"#lg .lg-knob img{display:block;width:62px;height:62px;border-radius:15px}"+
"#lg svg{display:block;flex:none}#lg .lg-arc{position:absolute;inset:0;width:100%;height:100%;transform:rotate(90deg);pointer-events:none}#lg .lg-arc circle{fill:none;stroke:#f5b60f;stroke-linecap:round;transition:stroke-dashoffset .35s ease}"+
"#lg h1{color:#fff;text-align:center;font-size:32px;line-height:1.15;font-weight:800;letter-spacing:-.025em;margin:0 0 4px}"+
"#lg .sub{color:rgba(255,255,255,.9);text-align:center;margin:0 0 20px;font-size:16px}"+
"#lg h2{font-size:21px;line-height:1.25;letter-spacing:-.01em;margin:0 0 14px;color:#fff;text-align:center}"+
"#lg .tile{display:block;width:100%;min-height:64px;text-align:center;font-size:20px;font-weight:700;color:#fff;background:linear-gradient(145deg,#3f75bf,#2d5fa6);border-radius:999px;padding:14px 20px;margin:0 0 16px;cursor:pointer;box-shadow:var(--up)}"+
"#lg .tile:active{box-shadow:var(--in)}"+
"#lg .lg-fld{position:relative;display:flex;align-items:center;margin:0 0 16px;border-radius:999px;box-shadow:var(--in)}#lg .lg-fld:focus-within{outline:2px solid #f5b60f;outline-offset:1px}"+
"#lg .lg-fld>svg{position:absolute;pointer-events:none}#lg .lg-fld .lg-ic{left:22px}#lg .lg-fld .lg-ch{right:20px}"+
"#lg .lg-fld label{position:absolute;left:58px;top:10px;font-size:13px;line-height:1.2;color:rgba(255,255,255,.9);pointer-events:none}"+
"#lg .lg-fld select,#lg .lg-fld input{width:100%;height:68px;padding:24px 44px 6px 58px;border-radius:999px;background:transparent;font-size:17px;font-weight:600;color:#fff;outline:0;text-overflow:ellipsis}"+
"#lg .lg-fld select{cursor:pointer}#lg .lg-fld option{color:#2a2520;background:#fff}"+
"#lg .lg-fld input.code{font-size:24px;letter-spacing:.42em;-webkit-text-security:disc}"+
"#lg .btn{display:block;width:100%;min-height:56px;font-weight:700;font-size:17px;color:#fff;background:linear-gradient(145deg,#22335a,#1a2744);border-radius:999px;padding:14px 20px;cursor:pointer;box-shadow:var(--up)}"+
"#lg .btn:active{box-shadow:inset 4px 5px 12px rgba(0,0,0,.5)}#lg .btn[disabled]{background:none;box-shadow:var(--in);color:rgba(255,255,255,.72);cursor:not-allowed}"+
"#lg .lg-go{display:block;margin:2px auto 0;padding:0 10px;background:none;font-weight:700;font-size:16px;cursor:pointer;border-radius:26px}"+
"#lg .lg-go .lg-rd{position:relative;display:flex;align-items:center;justify-content:center;width:96px;height:96px;margin:0 auto 4px}"+
"#lg .lg-go .lg-kn{display:flex;align-items:center;justify-content:center;width:72px;height:72px;border-radius:50%;background:linear-gradient(145deg,#22335a,#1a2744);box-shadow:var(--up)}"+
"#lg .lg-go:active .lg-kn{box-shadow:inset 4px 5px 12px rgba(0,0,0,.5)}#lg .lg-go[disabled]{cursor:not-allowed;color:rgba(255,255,255,.8)}#lg .lg-go[disabled] .lg-kn{background:linear-gradient(145deg,#3f75bf,#2d5fa6)}"+
"#lg .lnk{display:block;width:100%;min-height:44px;background:none;font-size:15px;color:rgba(255,255,255,.92);margin-top:10px;padding:6px;cursor:pointer;text-decoration:underline}"+
"#lg .msg{margin:0 0 16px;padding:12px 18px;border-radius:22px;font-size:15px}"+
"#lg .msg.err{background:#fbe4e1;color:#8c2019}#lg .msg.info{background:#e6eef9;color:#1a3d73}"+
"#lg .hint{font-size:14.5px;color:rgba(255,255,255,.9);margin:0 0 16px;text-align:center}"+
"#lg .warn p{margin:0 0 12px;font-size:16px}#lg .warn .chk{display:flex;gap:14px;align-items:center;margin:18px 0;padding:14px 18px;border-radius:26px;box-shadow:var(--in);font-size:15px;cursor:pointer}"+
"#lg .warn .chk input{position:relative;width:30px;height:30px;flex:none;border-radius:10px;border:2px solid rgba(255,255,255,.85);background:#3a6fb8;box-shadow:var(--up-s);cursor:pointer}#lg .warn .chk input:checked{background:#f5b60f;border-color:#f5b60f}"+
"#lg .warn .chk input:checked:after{content:'';position:absolute;left:9px;top:3px;width:6px;height:13px;border:solid #0f1a33;border-width:0 3px 3px 0;transform:rotate(45deg)}"+
"@media(max-height:760px){#lg .box{padding:18px 20px 20px}#lg .lg-seg{margin-bottom:14px}#lg .lg-ring{width:124px;height:124px;margin-bottom:12px}#lg .lg-knob{width:82px;height:82px}#lg .lg-knob img{width:48px;height:48px;border-radius:12px}#lg h1{font-size:27px}#lg .sub{margin-bottom:14px;font-size:15px}#lg .lg-fld{margin-bottom:12px}#lg .lg-fld select,#lg .lg-fld input{height:62px;padding-top:22px}}"+
"@media(prefers-reduced-motion:reduce){#lg .lg-arc circle{transition:none}}"+
"#lsa-logout{text-align:center;margin:26px 0 96px;font-size:13px}#lsa-logout button{background:none;border:0;color:#6f6555;text-decoration:underline;font:inherit;cursor:pointer;padding:8px}";
(document.head||de).appendChild(css);

function tok(){try{return localStorage.getItem(KEY)||""}catch(e){return""}}
function setTok(t){try{localStorage.setItem(KEY,t)}catch(e){}}
function clearTok(){try{localStorage.removeItem(KEY)}catch(e){}}
function post(path,body){
  return fetch(API+path,{method:"POST",headers:{"Content-Type":"text/plain"},body:JSON.stringify(body)})
    .then(function(r){return r.json().then(function(j){j._s=r.status;return j})})
    .catch(function(){return{error:"reseau"}});
}
function get(path){return fetch(API+path).then(function(r){return r.json()}).catch(function(){return{error:"reseau"}})}
function esc(s){return String(s==null?"":s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}

/* ---------- vérification de la session ---------- */
function unlock(){de.classList.remove("lsa-lock");var o=document.getElementById("lg");if(o)o.remove()}
function check(){
  var t=tok();
  if(!t){return login()}
  post("/api/session",{token:t,page:file,titre:document.title,rubrique:RUB}).then(function(j){
    if(j.error==="reseau"){
      var ok=0;try{ok=+localStorage.getItem(OKKEY)||0}catch(e){}
      if(Date.now()-ok<7*864e5){unlock();return}
      return login({msg:"Connexion au serveur impossible. Vérifie ta connexion Internet puis réessaie.",retry:true});
    }
    if(j.ok){
      try{localStorage.setItem(OKKEY,String(Date.now()))}catch(e){}
      unlock();
      if(j.role==="eleve"){track(t,j.vue);addLogout(j.nom)}
      return;
    }
    clearTok();
    var m=j.reason==="replaced"?"Ton compte a été ouvert sur un autre appareil. Si ce n'est pas toi, préviens ton professeur.":
          (j.reason==="revoked"||j.reason==="expired")?"Ta session n'est plus valide. Connecte-toi à nouveau.":"";
    login(m?{msg:m,kind:j.reason==="replaced"?"err":"info"}:null);
  });
}
function track(t,vue){
  if(!vue)return;
  var t0=Date.now(),acc=0,vis=!document.hidden;
  function tick(){if(vis)acc+=Date.now()-t0;t0=Date.now()}
  function send(){tick();try{navigator.sendBeacon(API+"/api/fin",new Blob([JSON.stringify({token:t,vue:vue,sec:Math.round(acc/1000)})],{type:"text/plain"}))}catch(e){}}
  document.addEventListener("visibilitychange",function(){tick();vis=!document.hidden;if(document.hidden)send()});
  addEventListener("pagehide",send);
}
function addLogout(nom){
  if(file!=="index.html"||document.getElementById("lsa-logout"))return;
  var d=document.createElement("div");d.id="lsa-logout";
  d.innerHTML='<button type="button">Se déconnecter ('+esc(nom)+')</button>';
  d.firstChild.onclick=function(){post("/api/deconnexion",{token:tok()}).then(function(){clearTok();location.reload()})};
  document.body.appendChild(d);
}

/* ---------- écran de connexion ---------- */
var S={};
function arc(r,w,pct,id){return'<svg class="lg-arc" viewBox="0 0 100 100" aria-hidden="true"><circle'+(id?' id="'+id+'"':'')+' cx="50" cy="50" r="'+r+'" stroke-width="'+w+'" pathLength="100" stroke-dasharray="100 200" stroke-dashoffset="'+(100-pct)+'"'+(pct?'':' style="opacity:0"')+'/></svg>'}
function setArc(id,pct){var c=document.getElementById(id);if(c){c.style.strokeDashoffset=100-pct;c.style.opacity=pct?1:0}}
var LOCK='<svg class="lg-ic" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4.5" y="10.5" width="15" height="10.5" rx="3.2"/><path d="M8 10.5V7.4a4 4 0 0 1 8 0v3.1M12 15v2"/></svg>',
USER='<svg class="lg-ic" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="8" r="4"/><path d="M4.5 20.5c.8-4 3.700-6 7.500-6s6.700 2 7.500 6"/></svg>',
CHEV='<svg class="lg-ch" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>',
ARROW='<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
function codeFld(id,lab){return'<div class="lg-fld">'+LOCK+'<label for="'+id+'">'+lab+'</label><input class="code" id="'+id+'" type="text" inputmode="numeric" pattern="[0-9]*" maxlength="4" autocomplete="off" autocapitalize="off"></div>'}
/* step : 1 = choix de la classe, 2 = nom et code, 0 = écran de texte (sans anneau) */
function shell(inner,step){
  var o=document.getElementById("lg");
  if(!o){o=document.createElement("div");o.id="lg";(document.body||de).appendChild(o)}
  o.innerHTML='<div class="box">'+(step?
    '<div class="lg-seg"><button type="button" id="sg1"'+(step===1?' class="lg-on" aria-current="step"':'')+'>Ma classe</button><button type="button"'+(step===2?' class="lg-on" aria-current="step"':' disabled')+'>Mon compte</button></div>'+
    '<div class="lg-ring">'+arc(41.500,3,step===1?22:45,"ra")+'<div class="lg-knob"><img src="assets/sio-icon-192.png" alt=""></div></div><h1>LSA SIO</h1><p class="sub">Accès réservé aux étudiants</p>':'')+inner+'</div>';
  if(step===2)o.querySelector("#sg1").onclick=function(){login(null)};
  o.scrollTop=0;
  return o;
}
function login(opt){
  S.opt=opt||null;
  if(!document.body){document.addEventListener("DOMContentLoaded",function(){login(opt)});return}
  var banner=opt&&opt.msg?'<p class="msg '+(opt.kind==="info"?"info":"err")+'">'+esc(opt.msg)+'</p>':"";
  if(opt&&opt.retry){var o=shell('<div class="card">'+banner+'<button class="btn" id="rt">Réessayer</button></div>',1);o.querySelector("#rt").onclick=function(){check()};return}
  var o=shell('<div class="card">'+banner+'<h2>Choisis ta classe</h2><div id="tiles"><p class="hint">Chargement…</p></div></div>',1);
  get("/api/classes").then(function(j){
    var box=o.querySelector("#tiles");
    if(!j.classes){box.innerHTML='<p class="msg err">Connexion au serveur impossible.</p><button class="btn" id="rt2">Réessayer</button>';box.querySelector("#rt2").onclick=function(){login(S.opt)};return}
    box.innerHTML=j.classes.map(function(c){return'<button type="button" class="tile" data-c="'+esc(c)+'">'+esc(c)+'</button>'}).join("")||'<p class="hint">Aucune classe disponible.</p>';
    box.querySelectorAll(".tile").forEach(function(b){b.onclick=function(){classe(b.dataset.c)}});
  });
}
function classe(c){
  S.classe=c;
  var o=shell('<div class="card"><h2>'+esc(c)+'</h2><p class="hint">Chargement…</p></div>',2);
  get("/api/eleves?classe="+encodeURIComponent(c)).then(function(j){
    if(!j.eleves){login({msg:"Connexion au serveur impossible.",kind:"err"});return}
    S.eleves=j.eleves;
    var opts='<option value="">Choisis ton nom</option>'+j.eleves.map(function(e){return'<option value="'+e.id+'">'+esc(e.nom)+'</option>'}).join("");
    o=shell('<div class="card"><h2>'+esc(c)+'</h2><div class="lg-fld">'+USER+'<label for="lgs">Ton nom</label><select id="lgs">'+opts+'</select>'+CHEV+'</div><div id="lgp"></div></div>',2);
    o.querySelector("#lgs").onchange=function(){pick(+this.value)};
  });
}
function pick(id){
  var o=document.getElementById("lg"),p=o.querySelector("#lgp");
  var e=(S.eleves||[]).filter(function(x){return x.id===id})[0];
  if(!e){p.innerHTML="";setArc("ra",45);return}
  S.id=id;S.nom=e.nom;setArc("ra",70);
  if(e.actif){
    p.innerHTML=codeFld("lgc","Ton code (4 chiffres)")+'<p class="msg err" id="lge" role="alert" style="display:none"></p><button type="button" class="lg-go" id="lgo" disabled><span class="lg-rd">'+arc(46,3.500,0,"ga")+'<span class="lg-kn">'+ARROW+'</span></span>Se connecter</button>';
    var c=p.querySelector("#lgc"),b=p.querySelector("#lgo");
    c.oninput=function(){c.value=c.value.replace(/\D/g,"").slice(0,4);b.disabled=c.value.length!==4;setArc("ga",c.value.length*25);if(!b.disabled&&b.scrollIntoView)b.scrollIntoView({block:"nearest"})};
    c.onkeydown=function(ev){if(ev.key==="Enter"&&!b.disabled)b.click()};
    b.onclick=function(){
      b.disabled=true;
      post("/api/connexion",{classe:S.classe,eleve_id:S.id,code:c.value}).then(function(j){
        if(j.token){setTok(j.token);location.reload();return}
        var m=j.error==="verrouille"?"Trop d'erreurs. Ce compte est bloqué pendant "+(j.minutes||15)+" minutes.":
              j.error==="code_incorrect"?"Code incorrect. Il te reste "+j.restants+" essai"+(j.restants>1?"s":"")+".":
              j.error==="reseau"?"Connexion au serveur impossible.":"Connexion impossible.";
        var er=p.querySelector("#lge");er.textContent=m;er.style.display="block";c.value="";b.disabled=true;setArc("ga",0);c.focus();
      });
    };
  }else{
    p.innerHTML='<p class="msg info">Ton compte n\'est pas encore activé. Tu vas créer ton code personnel.</p><button class="btn" id="mk">Créer mon code</button>';
    p.querySelector("#mk").onclick=warning;
  }
}
function warning(){
  var o=shell('<div class="card warn"><h2>🔐 Ton code est personnel</h2>'+
  '<p>🤫 Ne le donne à personne.</p>'+
  '<p>⚠️ Si quelqu\'un se connecte avec ton code, tu seras déconnecté et tu ne pourras plus accéder à l\'application.</p>'+
  '<p>🙋 Si tu perds ton code ou si tu penses qu\'on l\'a utilisé, préviens ton professeur : il pourra le réinitialiser.</p>'+
  '<label class="chk"><input type="checkbox" id="ck"><span>☑️ J\'ai compris que mon code est strictement personnel.</span></label>'+
  '<button class="btn" id="go" disabled>✅ J\'ai compris, créer mon code</button><button class="lnk" id="bk">← Retour</button></div>');
  var ck=o.querySelector("#ck"),go=o.querySelector("#go");
  ck.onchange=function(){go.disabled=!ck.checked};
  go.onclick=creation;
  o.querySelector("#bk").onclick=function(){classe(S.classe)};
}
function creation(){
  var o=shell('<div class="card"><h2>Crée ton code</h2><p class="hint">4 chiffres exactement. Les codes trop faciles sont refusés : 0000, 1234, 1111, suites et répétitions.</p>'+
  codeFld("c1","Ton code")+
  codeFld("c2","Confirme ton code")+
  '<p class="msg err" id="er" style="display:none"></p><button class="btn" id="ok" disabled>Valider</button></div>');
  var c1=o.querySelector("#c1"),c2=o.querySelector("#c2"),b=o.querySelector("#ok"),er=o.querySelector("#er");
  function upd(){c1.value=c1.value.replace(/\D/g,"").slice(0,4);c2.value=c2.value.replace(/\D/g,"").slice(0,4);b.disabled=!(c1.value.length===4&&c2.value.length===4)}
  c1.oninput=c2.oninput=upd;
  function show(m){er.textContent=m;er.style.display="block"}
  b.onclick=function(){
    er.style.display="none";
    if(c1.value!==c2.value){show("Les deux codes ne sont pas identiques.");return}
    b.disabled=true;
    post("/api/activation",{classe:S.classe,eleve_id:S.id,code:c1.value,confirmation:c2.value}).then(function(j){
      if(j.token){setTok(j.token);location.reload();return}
      if(j.error==="evident")show("Ce code est trop évident, choisis-en un autre.");
      else if(j.error==="format")show("Le code doit comporter exactement 4 chiffres.");
      else if(j.error==="deja_actif"){login({msg:"Ce compte est déjà activé. Si ce n'est pas toi, préviens ton professeur.",kind:"err"});return}
      else show("Connexion au serveur impossible.");
      b.disabled=false;
    });
  };
}

if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",check);else check();
})();
