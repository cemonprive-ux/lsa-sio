/* Vœux du Nouvel An 2027 : animation plein écran sur l'accueil (feux d'artifice, confettis, Union Jack).
   Du 1er janvier 2027 à 0 h 01 au 10 janvier au soir (heure de Paris), une seule fois par appareil.
   Fichier identique dans les cinq web apps. Aperçu enseignant : index.html?voeux=apercu (n'est pas compté comme vu).
   Après le 10 janvier, ce fichier ne fait plus rien : il peut être supprimé avec sa balise <script> dans index.html. */
(()=>{
const START=Date.UTC(2026,11,31,23,1), END=Date.UTC(2027,0,10,23,0), KEY='lsa-voeux-2027';
const preview=/[?&]voeux=apercu(&|$)/.test(location.search), de=document.documentElement;
const seen=()=>{try{return localStorage.getItem(KEY)==='1'}catch(e){return false}};
const setSeen=()=>{if(!preview)try{localStorage.setItem(KEY,'1')}catch(e){}};
if(!preview&&(Date.now()>=END||seen()))return;
try{if(self!==top)return}catch(e){return}

const R=(a,b)=>a+Math.random()*(b-a), pick=a=>a[Math.random()*a.length|0];
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches, DURATION=14;
let ny,msg,go,timer,done=false;
let cb,cf;
const COL=['#ff3b4e','#ffffff','#5b8cff','#ffd34d','#ff8ad1','#6fe3ff'];
let W,H,rockets,sparks,paper,ribbons,stars,t,last,nextR,run=0,raf,fr=0;

/* Union Jack aux proportions officielles (60 x 30) */
const flag=document.createElement('canvas');flag.width=1200;flag.height=600;
{const c=flag.getContext('2d');c.scale(20,20);
 const L=(d,w,s)=>{c.lineWidth=w;c.strokeStyle=s;c.stroke(new Path2D(d))},X='M0,0L60,30M60,0L0,30',P='M30,0V30M0,15H60';
 c.fillStyle='#012169';c.fillRect(0,0,60,30);L(X,6,'#fff');
 c.save();c.clip(new Path2D('M30,15h30v15zv15h-30zh-30v-15zv-15h30z'));L(X,4,'#c8102e');c.restore();
 L(P,10,'#fff');L(P,6,'#c8102e');}

function size(){const d=Math.min(devicePixelRatio||1,2);W=ny.clientWidth;H=ny.clientHeight;
 for(const c of[cb,cf]){c.canvas.width=W*d;c.canvas.height=H*d;c.setTransform(d,0,0,d,0,0)}
 stars=Array.from({length:70},()=>[R(0,W),R(0,H*.7),R(.4,1.3),R(0,6)])}

function piece(x,y,vx,vy){return{x,y,vx,vy,w:R(6,11),h:R(9,16),a:R(0,6),va:R(-5,5),f:R(0,6),vf:R(4,10),c:pick(COL),r:Math.random()<.25}}
function cannon(n){const k=Math.sqrt(H/800);for(let i=0;i<n;i++){const l=i%2;paper.push(piece(l?-5:W+5,H*.86,(l?1:-1)*R(60,Math.max(330,W*.75)),-R(380,1000)*k))}
 for(let i=0;i<6;i++){const l=i%2;ribbons.push({x:l?0:W,y:H*.82,vx:(l?1:-1)*R(60,W*.5),vy:-R(500,850)*k,c:pick(COL),p:R(0,6),n:R(9,15)})}}
function burst(x,y){const c=pick(COL),c2=pick(COL),n=74,s=Math.min(W,H)*R(.36,.6),ring=Math.random()<.35;
 for(let i=0;i<n&&sparks.length<900;i++){const a=i/n*6.283+R(-.05,.05),v=s*(ring?R(.93,1):Math.sqrt(R(.05,1)));sparks.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,l:0,m:R(1.4,2.4),c:i%3?c:c2})}}

function skyline(c){const g=H*.94,u=Math.min(W/400,1.7)*(H<560?.6:1);c.fillStyle='#02040f';c.strokeStyle='#02040f';
 c.fillRect(0,g,W,H);
 for(let i=0,x=0;x<W;i++){const w=(26+i*37%34)*u,h=(18+i*53%38)*u;c.fillRect(x,g-h,w+1,h+2);x+=w}
 const b=W*.17;                                  /* tour de l'horloge */
 c.fillRect(b-13*u,g-150*u,26*u,152*u);c.fillRect(b-17*u,g-152*u,34*u,36*u);
 c.beginPath();c.moveTo(b-16*u,g-151*u);c.lineTo(b-8*u,g-174*u);c.lineTo(b-8*u,g-182*u);c.lineTo(b,g-214*u);c.lineTo(b+8*u,g-182*u);c.lineTo(b+8*u,g-174*u);c.lineTo(b+16*u,g-151*u);c.fill();
 c.fillStyle='#ffe9a8';c.beginPath();c.arc(b,g-134*u,11*u,0,7);c.fill();
 c.strokeStyle='#02040f';c.lineWidth=1.8*u;c.beginPath();c.moveTo(b,g-143*u);c.lineTo(b,g-134*u);c.lineTo(b+1*u,g-141*u);c.stroke();
 const e=W*.83,r=56*u,y=g-72*u;                  /* grande roue */
 c.lineWidth=3*u;c.beginPath();c.arc(e,y,r,0,7);c.stroke();c.lineWidth=.8*u;c.beginPath();
 for(let i=0;i<16;i++){const a=i*.3927+t*.05;c.moveTo(e,y);c.lineTo(e+Math.cos(a)*r,y+Math.sin(a)*r)}c.stroke();
 c.lineWidth=4*u;c.beginPath();c.moveTo(e-24*u,g);c.lineTo(e,y);c.lineTo(e+24*u,g);c.stroke();
 for(let i=0;i<16;i++){const a=i*.3927+t*.05;c.fillStyle=i%2?'#ff5a6b':'#8fb0ff';c.beginPath();c.arc(e+Math.cos(a)*r,y+Math.sin(a)*r,2.6*u,0,7);c.fill()}}

/* place du drapeau ; téléphone à l'horizontale : drapeau à gauche, texte à droite */
function geo(){const side=W>H&&H<560,w=side?Math.min(W*.42,H*1.1):Math.min(W*.8,H*.56,720),h=w/2;
 return{side,w,h,x0:side?W*.27-w/2:(W-w)/2,top:side?H*.42-h/2:Math.max(H*.25-h/2,40)}}
/* le texte se mesure lui-même : il tient quelle que soit la taille de texte réglée sur l'appareil */
function fit(){const m=msg,g=geo(),x=g.side?W*.52:W*.07,w=g.side?W*.44:W*.86,y=g.side?H*.06:g.top+g.h+g.w*.05+14,h=go.offsetTop-14-y;
 m.style.left=x+'px';m.style.width=w+'px';
 for(let i=0;i<3;i++){const f=parseFloat(m.style.fontSize)||40,k=Math.min(w/Math.max(...[...m.children].map(e=>e.offsetWidth)),h/m.offsetHeight);m.style.fontSize=Math.min(f*k*.985,150)+'px'}
 m.style.top=y+(h-m.offsetHeight)/2+'px'}
function drawFlag(c){const{w,h,x0,top}=geo(),s=2,k=Math.min(1,t/.9),o=1-(1-k)**3,A=w*.022;
 c.save();c.globalAlpha=o;c.translate(0,(1-o)*-60);
 for(let x=0;x<w;x+=s){const p=x/w*8.5-t*3.1,y=top+Math.sin(p)*A+Math.sin(p*.47+1)*A*.6,l=Math.cos(p);
  c.drawImage(flag,x/w*1200,0,s/w*1200,600,x0+x,y,s+.6,h);
  c.fillStyle=l>0?`rgba(0,0,20,${l*.3})`:`rgba(255,255,255,${-l*.16})`;c.fillRect(x0+x,y,s,h)}
 c.restore()}

function step(dt){t+=dt;
 if(t>nextR&&t<DURATION-1.2){rockets.push({x:R(W*.1,W*.9),y:H*.9,vy:-H*R(.75,1),ty:Math.random()<.65?R(H*.06,H*.24):R(H*.4,H*.68)});nextR=t+R(.18,.45)}
 rockets=rockets.filter(r=>{r.y+=r.vy*dt;if(r.y<=r.ty){burst(r.x,r.y);return 0}return 1});
 const d=Math.exp(-1.9*dt);
 sparks=sparks.filter(p=>{p.vx*=d;p.vy=p.vy*d+70*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;return(p.l+=dt)<p.m});
 if(paper.length<150&&t<DURATION-2&&Math.random()<dt*26)paper.push(piece(R(0,W),-20,R(-30,30),R(60,140)));
 const q=Math.exp(-1.3*dt);
 paper=paper.filter(p=>{p.vx*=q;p.vy=p.vy*q+190*dt;p.x+=(p.vx+Math.sin(t*2+p.f)*22)*dt;p.y+=p.vy*dt;p.a+=p.va*dt;p.f+=p.vf*dt;return p.y<H+30});
 ribbons=ribbons.filter(p=>{p.vx*=q;p.vy=p.vy*q+170*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;return p.y<H+200})}

function draw(){const c=cb,g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,'#060b26');g.addColorStop(.65,'#14246b');g.addColorStop(1,'#5a2a6e');
 c.fillStyle=g;c.fillRect(0,0,W,H);
 c.fillStyle='#fff';for(const[x,y,r,p]of stars){c.globalAlpha=.35+.35*Math.sin(t*2+p);c.fillRect(x,y,r*1.6,r*1.6)}c.globalAlpha=1;
 c.globalCompositeOperation='lighter';c.lineCap='round';
 for(const r of rockets){c.strokeStyle='#ffdf9a';c.lineWidth=2.4;c.beginPath();c.moveTo(r.x,r.y);c.lineTo(r.x,r.y+26);c.stroke()}
 for(const p of sparks){const k=1-p.l/p.m;c.globalAlpha=k;c.strokeStyle=p.c;c.lineWidth=1.4+2.4*k;c.beginPath();c.moveTo(p.x,p.y);c.lineTo(p.x-p.vx*.12,p.y-p.vy*.12);c.stroke()}
 c.globalAlpha=1;c.globalCompositeOperation='source-over';
 skyline(c);drawFlag(c);
 const f=cf;f.clearRect(0,0,W,H);
 for(const p of paper){f.save();f.translate(p.x,p.y);f.rotate(p.a);f.scale(1,Math.cos(p.f));f.fillStyle=p.c;if(p.r){f.beginPath();f.arc(0,0,p.w*.55,0,7);f.fill()}else f.fillRect(-p.w/2,-p.h/2,p.w,p.h);f.restore()}
 f.lineWidth=4;f.lineCap='round';for(const p of ribbons){f.strokeStyle=p.c;f.beginPath();for(let i=0;i<=44;i++){const a=i*.5+p.p+t*4,x=p.x+Math.cos(a)*p.n-p.vx*i*.004,y=p.y+i*2.6+Math.sin(a)*p.n*.5;i?f.lineTo(x,y):f.moveTo(x,y)}f.stroke()}}


function loop(n){if(!run)return;const dt=Math.min((n-last)/1000,.04);last=n;
 if(blocked()){stop(true);return}
 step(dt);draw();if(++fr%15==0)fit();if(t>DURATION)return finish();raf=requestAnimationFrame(loop)}

/* L'écran de connexion et l'écran « Nouvelle version disponible » passent toujours avant l'animation */
const blocked=()=>de.classList.contains('lsa-lock')||de.classList.contains('lsa-upd-lock')||!!document.querySelector('#lg,.lsa-update');
const home=()=>(location.hash.slice(1)||'home').split('/')[0]==='home';

const CSS=`@font-face{font-family:"LSA Voeux";src:url(data:font/woff2;base64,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) format("woff2")}
#lsa-ny{position:fixed;top:0;left:0;right:0;bottom:0;margin:0;padding:0;z-index:2147483600;overflow:hidden;background:#060b26;color:#fff;touch-action:none;transition:opacity .6s;-webkit-text-size-adjust:100%;text-size-adjust:100%}
#lsa-ny.out{opacity:0}
#lsa-ny canvas{position:absolute;top:0;left:0;width:100%;height:100%;max-width:none;margin:0;pointer-events:none}
#lsa-ny .m{position:absolute;margin:0;text-align:center;white-space:nowrap;font:400 40px/1.08 "LSA Voeux","Snell Roundhand","Segoe Script",cursive;letter-spacing:normal;text-shadow:0 3px 18px #060b26,0 0 4px #060b26}
#lsa-ny .m div{width:max-content;margin:0 auto;padding:0 .16em 0 .04em}
#lsa-ny .m div:last-child{font-size:1.3em;line-height:1.02}
#lsa-ny .m span{display:inline-block;animation:lsaNyPop .7s cubic-bezier(.2,1.7,.4,1) both}
#lsa-ny button{position:absolute;left:50%;transform:translateX(-50%);bottom:calc(26px + env(safe-area-inset-bottom,0px));margin:0;min-height:50px;padding:0 30px;border:0;border-radius:25px;background:#fff;color:#012169;font:600 17px/1.2 -apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,sans-serif;cursor:pointer;touch-action:manipulation}
#lsa-ny button:focus-visible{outline:3px solid #fff;outline-offset:3px}
@keyframes lsaNyPop{from{transform:translateY(40px) scale(.2);opacity:0}}
@media (prefers-reduced-motion:reduce){#lsa-ny,#lsa-ny *{animation:none!important;transition:none!important}}`;

const onKey=e=>{if(e.key==='Escape')finish();else if(e.key==='Tab'){e.preventDefault();go.focus()}};
const onSize=()=>{if(run){size();fit();draw()}};
function build(){
 const st=document.createElement('style');st.id='lsa-ny-css';st.textContent=CSS;document.head.appendChild(st);
 ny=document.createElement('div');ny.id='lsa-ny';ny.lang='en';ny.setAttribute('role','dialog');ny.setAttribute('aria-modal','true');ny.setAttribute('aria-label','Happy New Year 2027!');
 ny.innerHTML='<canvas></canvas><div class="m" aria-hidden="true"></div><canvas></canvas><button type="button">Continue</button>';
 const c=ny.querySelectorAll('canvas');cb=c[0].getContext('2d');cf=c[1].getContext('2d');msg=ny.querySelector('.m');go=ny.querySelector('button');
 let i=0;const sp=s=>`<span style="animation-delay:${.6+i++*.3}s">${s}</span>`;
 msg.innerHTML=['Happy','New Year','2027!'].map(l=>'<div>'+l.split(' ').map(sp).join(' ')+'</div>').join('');
 go.onclick=finish;document.body.appendChild(ny)}
function open(){
 build();rockets=[];sparks=[];paper=[];ribbons=[];t=0;nextR=.2;run=1;size();fit();cannon(90);go.focus({preventScroll:true});
 document.addEventListener('keydown',onKey,true);addEventListener('resize',onSize);
 if(document.fonts&&document.fonts.load)document.fonts.load('40px "LSA Voeux"').then(()=>{if(run){fit();if(calm)draw()}},()=>{});
 if(calm){for(let k=0;k<70;k++)step(.03);t=2;draw();return}     /* image fixe si « Réduire les animations » */
 last=performance.now();raf=requestAnimationFrame(loop)}
/* later = interrompue par l'écran de mise à jour : elle sera rejouée ensuite */
function stop(later){run=0;cancelAnimationFrame(raf);document.removeEventListener('keydown',onKey,true);removeEventListener('resize',onSize);
 const o=ny,s=document.getElementById('lsa-ny-css'),end=()=>{o.remove();if(s)s.remove()};
 if(later)end();else{o.classList.add('out');setTimeout(end,calm?0:600)}}
function finish(){if(!run)return;setSeen();done=true;clearInterval(timer);stop(false)}

let ready=0;
function tick(){
 if(done||run)return;
 const n=Date.now();
 if(!preview&&(n>=END||seen())){clearInterval(timer);return}
 if((!preview&&n<START)||document.hidden||blocked()||!home()){ready=0;return}
 if(++ready<2)return;          /* laisse à la vérification de version le temps de répondre */
 open()}
function init(){timer=setInterval(tick,1000)}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
