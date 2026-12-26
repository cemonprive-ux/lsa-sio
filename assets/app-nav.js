/* LSA Toolbox : navigation en mode "application" (site ajouté à l'écran d'accueil iPhone / Android) */
(function(){
var file=decodeURIComponent(location.pathname.split("/").pop()||"index.html");
if(!/\.html$/.test(file))file="index.html";
var isIndex=file==="index.html";
var standalone=(window.matchMedia&&matchMedia("(display-mode: standalone)").matches)||window.navigator.standalone===true||/[?&]app=1/.test(location.search);

/* Page parente explicite (sinon : accueil) */
var H={"digital-currency.html":"1-Finance","accounting-auditing.html":"2-Accounting","governance-csr.html":"3-Governance","information-systems.html":"4-Information Systems","management-hr.html":"5-Management","production.html":"6-Production","marketing.html":"7-Marketing","green-revolution.html":"Green Revolution","general-knowledge.html":"General Knowledge","general-knowledge-dcg.html":"General Knowledge","general-knowledge-sio.html":"General Knowledge","general-knowledge-mco.html":"General Knowledge","general-knowledge-terminale.html":"General Knowledge","phonologie-ia-terminale.html":"Phonologie IA","phonologie-ia-mco.html":"Phonologie IA","index.html#culture":"General Knowledge"};
var P={
"midterms-2026.html":"index.html#culture",
"finance-fil-rouge.html":"digital-currency.html","cryptocurrencies.html":"digital-currency.html","Digital-currency-summary-trainer.html":"digital-currency.html","Digital-currency-essay-trainer.html":"digital-currency.html",
"accounting-auditing-fil-rouge.html":"accounting-auditing.html","Accounting-auditing-summary-trainer.html":"accounting-auditing.html","Accounting-auditing-essay-trainer.html":"accounting-auditing.html",
"governance-csr-fil-rouge.html":"governance-csr.html","green-revolution.html":"governance-csr.html",
"Green-revolution-summary-trainer.html":"green-revolution.html","Green-revolution-essay-trainer.html":"green-revolution.html",
"information-systems-fil-rouge.html":"information-systems.html","Information-systems-summary-trainer.html":"information-systems.html","Information-systems-essay-trainer.html":"information-systems.html",
"management-hr-fil-rouge.html":"management-hr.html","Management-hr-summary-trainer.html":"management-hr.html","Management-hr-essay-trainer.html":"management-hr.html",
"production-fil-rouge.html":"production.html","Production-summary-trainer.html":"production.html","Production-essay-trainer.html":"production.html",
"marketing-fil-rouge.html":"marketing.html","Marketing-summary-trainer.html":"marketing.html","Marketing-essay-trainer.html":"marketing.html",
"brexit.html":"general-knowledge.html","financial-crises.html":"general-knowledge.html",
"phono-ia.html":"phonologie-ia-terminale.html","phono-ia-mco.html":"phonologie-ia-mco.html"
};

/* Accueil : mémoriser / restaurer les rubriques ouvertes */
function indexState(){
var cats=[].slice.call(document.querySelectorAll(".cat")),subs=[].slice.call(document.querySelectorAll(".subcat"));
if(!cats.length)return;
try{var s=JSON.parse(sessionStorage.getItem("lsa-open")||"null");
if(s){(s.c||[]).forEach(function(i){var c=cats[i];if(c){c.classList.add("open");var h=c.querySelector(".cat-head");h&&h.setAttribute("aria-expanded","true")}});
(s.s||[]).forEach(function(i){var c=subs[i];if(c){c.classList.add("open");var h=c.querySelector(".sub-head");h&&h.setAttribute("aria-expanded","true")}});
if(s.y)setTimeout(function(){window.scrollTo(0,s.y)},60)}}catch(e){}
function save(){try{sessionStorage.setItem("lsa-open",JSON.stringify({c:cats.map(function(c,i){return c.classList.contains("open")?i:-1}).filter(function(i){return i>=0}),s:subs.map(function(c,i){return c.classList.contains("open")?i:-1}).filter(function(i){return i>=0}),y:window.scrollY}))}catch(e){}}
document.addEventListener("click",function(){setTimeout(save,0)});
window.addEventListener("pagehide",save);
}

var CSS=".lsa-appnav{position:fixed;left:0;right:0;bottom:0;z-index:2147483000;display:flex;gap:8px;justify-content:space-between;align-items:center;padding:8px 12px calc(8px + env(safe-area-inset-bottom));background:#0f1a33;border-top:3px solid #f5b60f;font-family:'Quicksand',sans-serif;box-shadow:0 -4px 18px rgba(15,26,51,.25)}"+
".lsa-appnav a{display:flex;align-items:center;gap:7px;min-height:44px;padding:0 14px;border-radius:10px;color:#fff;font-size:15px;font-weight:600;text-decoration:none;-webkit-tap-highlight-color:transparent;min-width:0}"+
".lsa-appnav a span{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}"+
".lsa-appnav a:active{background:rgba(255,255,255,.12)}"+
".lsa-appnav .lsa-home{background:#f5b60f;color:#0f1a33;flex-shrink:0}"+
".lsa-appnav svg{flex-shrink:0}.lsa-appnav .lsa-grp{display:flex;gap:8px;min-width:0}"+
"html.lsa-app body{padding-bottom:calc(72px + env(safe-area-inset-bottom))!important}"+
"@media print{.lsa-appnav{display:none!important}html.lsa-app body{padding-bottom:0!important}}";

function build(){
var parent=P[file]||"index.html";
if(/[?&]from=dcg/.test(location.search)&&parent==="general-knowledge.html")parent="general-knowledge-dcg.html";
if(/[?&]from=tle/.test(location.search)&&file==="prononciation-ia.html")parent="phonologie-ia-terminale.html";
if(/[?&]from=mco/.test(location.search)&&file==="prononciation-ia.html")parent="phonologie-ia-mco.html";
var label=parent==="index.html"?"Accueil":(H[parent]||"Retour");
var bar=document.createElement("nav");
bar.className="lsa-appnav";bar.setAttribute("aria-label","Navigation de l'application");
var back='<a class="lsa-back" href="'+parent+'"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M15 18l-6-6 6-6"/></svg><span>'+(parent==="index.html"?"Retour":label)+'</span></a>';
var home='<a class="lsa-home" href="index.html"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M3 11l9-8 9 8"/><path d="M5 10v10h14V10"/></svg><span>Accueil</span></a>';
var top='<a class="lsa-top" href="#" aria-label="Haut de page"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M18 15l-6-6-6 6"/></svg><span>Haut</span></a>';
bar.innerHTML=(parent==="index.html"?home:'<div class="lsa-grp">'+back+home+'</div>')+top;
bar.querySelector(".lsa-top").addEventListener("click",function(e){e.preventDefault();window.scrollTo({top:0,behavior:"smooth"})});
return bar;
}
function ensure(){
document.documentElement.classList.add("lsa-app");
if(!document.getElementById("lsa-appnav-css")){var st=document.createElement("style");st.id="lsa-appnav-css";st.textContent=CSS;(document.head||document.documentElement).appendChild(st)}
if(document.body&&!document.querySelector(".lsa-appnav"))document.body.appendChild(build());
}

/* Mode appli : écran de mise à jour OBLIGATOIRE (plein écran, bloquant, sans bouton de report)
   Compare version.json à la version mémorisée ; tant que l'élève n'a pas touché « Mettre à jour », rien d'autre n'est accessible. */
var UCSS="html.lsa-upd-lock,html.lsa-upd-lock body{overflow:hidden!important;height:100%!important;overscroll-behavior:none}"+
".lsa-update{--in:inset 6px 7px 14px rgba(3,7,16,.75),inset -4px -4px 11px rgba(74,104,166,.3);--up:-7px -7px 17px rgba(74,104,166,.3),9px 11px 24px rgba(3,7,16,.75);position:fixed;top:0;left:0;right:0;bottom:0;width:100vw;height:100vh;height:100dvh;z-index:2147483647;box-sizing:border-box;display:flex;margin:0;padding:calc(22px + env(safe-area-inset-top)) 20px calc(26px + env(safe-area-inset-bottom));background:#0f1a33;color:#fff;visibility:visible!important;text-align:center;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;overflow-y:auto;overscroll-behavior:contain;-webkit-tap-highlight-color:transparent;animation:lsaUpdIn .25s ease both}"+
".lsa-update *{box-sizing:border-box}"+
".lsa-update .lsa-u-box{width:100%;max-width:440px;margin:auto;padding:38px 26px 34px;border-radius:44px;background:linear-gradient(150deg,#16233f,#0f1a33 70%);box-shadow:-10px -10px 28px rgba(74,104,166,.26),14px 18px 40px rgba(3,7,16,.8)}"+
".lsa-update .lsa-u-ring{position:relative;width:188px;height:188px;margin:0 auto 30px;border-radius:50%;box-shadow:var(--in);display:flex;align-items:center;justify-content:center}"+
".lsa-update .lsa-u-ic{width:122px;height:122px;border-radius:50%;background:linear-gradient(145deg,#1a2744,#0f1a33);box-shadow:var(--up);color:#fff;display:flex;align-items:center;justify-content:center}"+
".lsa-update .lsa-u-arc{position:absolute;inset:0;width:100%;height:100%;transform:rotate(118deg)}.lsa-update .lsa-u-arc circle{fill:none;stroke:#f5b60f;stroke-width:3;stroke-linecap:round}"+
".lsa-update.busy .lsa-u-arc{animation:lsaUpdSpin 1s linear infinite}"+
".lsa-update strong{display:block;color:#f5b60f;font-size:31px;font-weight:800;letter-spacing:-.025em;line-height:1.15;margin:0 0 12px}"+
".lsa-update .lsa-u-txt{font-size:17px;line-height:1.5;color:rgba(255,255,255,.92);margin:0 0 24px;padding:16px 20px;border-radius:28px;box-shadow:var(--in)}"+
".lsa-update .lsa-u-sub{font-size:15px;line-height:1.45;color:rgba(255,255,255,.75);margin:0 0 20px}"+
".lsa-update .lsa-u-go{display:block;width:100%;min-height:62px;margin:0;font-family:inherit;font-weight:700;font-size:19px;border:none;border-radius:999px;background:linear-gradient(145deg,#f9c63c,#f5b60f);color:#0f1a33;cursor:pointer;box-shadow:var(--up)}"+
".lsa-update .lsa-u-go:focus-visible{outline:2px solid rgba(255,255,255,.55);outline-offset:3px}.lsa-update .lsa-u-go:active{background:#c98f00;box-shadow:inset 4px 5px 12px rgba(0,0,0,.35)}.lsa-update .lsa-u-go:disabled{opacity:.8;cursor:default}"+
"@media(max-height:700px){.lsa-update .lsa-u-box{padding:24px 22px 24px}.lsa-update .lsa-u-ring{width:140px;height:140px;margin-bottom:20px}.lsa-update .lsa-u-ic{width:92px;height:92px}.lsa-update strong{font-size:27px}.lsa-update .lsa-u-txt{font-size:16px;margin-bottom:16px}}"+
"@keyframes lsaUpdSpin{to{transform:rotate(478deg)}}@keyframes lsaUpdIn{from{opacity:0}to{opacity:1}}@media(prefers-reduced-motion:reduce){.lsa-update,.lsa-update.busy .lsa-u-arc{animation:none}}";
var KEY="sio-version",shown=false;
function showUpdate(v,note){
if(shown||document.querySelector(".lsa-update"))return;shown=true;
if(!document.getElementById("lsa-update-css")){var st=document.createElement("style");st.id="lsa-update-css";st.textContent=UCSS;(document.head||document.documentElement).appendChild(st)}
var d=document.createElement("div");d.className="lsa-update";d.setAttribute("role","alertdialog");d.setAttribute("aria-modal","true");d.setAttribute("aria-labelledby","lsa-u-t");d.setAttribute("aria-describedby","lsa-u-d");
d.innerHTML='<div class="lsa-u-box"><div class="lsa-u-ring"><svg class="lsa-u-arc" viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="41.5" pathLength="100" stroke-dasharray="20 80"/></svg><div class="lsa-u-ic"><svg width="44" height="44" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12a9 9 0 1 1-2.64-6.36"/><path d="M21 3v6h-6"/></svg></div></div><strong id="lsa-u-t">Nouvelle version disponible</strong><div class="lsa-u-txt" id="lsa-u-d">'+(note?note.replace(/</g,"&lt;"):"Le site a été mis à jour.")+'</div><div class="lsa-u-sub">Touchez « Mettre à jour » pour continuer.</div><button class="lsa-u-go" type="button">Mettre à jour</button></div>';
var go=d.querySelector(".lsa-u-go");
go.addEventListener("click",function(){go.disabled=true;d.classList.add("busy");go.textContent="Mise à jour…";try{localStorage.setItem(KEY,v)}catch(e){}var u=location.pathname+(location.search?location.search.replace(/([?&])_v=[^&]*&?/,"$1").replace(/[?&]$/,""):"");u+=(u.indexOf("?")>-1?"&":"?")+"_v="+encodeURIComponent(v)+location.hash;location.replace(u)});
/* Rien d'autre n'est atteignable : défilement bloqué, reste de la page inerte, écran remis en place s'il disparaît */
document.documentElement.classList.add("lsa-upd-lock");
function lock(){[].forEach.call(document.body.children,function(c){if(c!==d&&c.tagName!=="SCRIPT"&&c.tagName!=="STYLE"){c.setAttribute("inert","");c.setAttribute("aria-hidden","true")}})}
document.body.appendChild(d);lock();try{go.focus()}catch(e){}
document.addEventListener("keydown",function(e){if(e.key==="Escape"){e.preventDefault();e.stopPropagation()}if(e.key==="Tab"){e.preventDefault();go.focus()}},true);
try{new MutationObserver(function(){if(!document.body)return;if(!d.isConnected||d!==document.body.lastElementChild)document.body.appendChild(d);document.documentElement.classList.add("lsa-upd-lock");lock()}).observe(document.documentElement,{childList:true,subtree:true})}catch(e){}
}
function checkUpdate(){
if(shown||!standalone||!window.fetch)return;
fetch("version.json?t="+Date.now(),{cache:"no-store"}).then(function(r){return r.ok?r.json():null}).then(function(j){
if(!j||!j.version)return;var v=String(j.version),cur=null;
try{cur=localStorage.getItem(KEY)}catch(e){}
if(!cur){try{localStorage.setItem(KEY,v)}catch(e){}return}
if(cur===v)return;
showUpdate(v,j.note||"");
}).catch(function(){});
}
function init(){
checkUpdate();
document.addEventListener("visibilitychange",function(){if(document.visibilityState==="visible")checkUpdate()});
if(isIndex){indexState();return}
if(!standalone)return;
ensure();
/* pages reconstruites dynamiquement : réinsérer la barre si elle disparaît */
try{new MutationObserver(function(){if(!document.querySelector(".lsa-appnav")||!document.getElementById("lsa-appnav-css"))ensure()}).observe(document,{childList:true,subtree:true})}catch(e){}
}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init);else init();
})();
