// Parti comuni a tutte le pagine: testata, barra delle voci, richiesta d'offerta, moduli, disegno dei canvas.
(()=>{
const root=document.documentElement;
const $=(s,d=document)=>d.querySelector(s),$$=(s,d=document)=>[...d.querySelectorAll(s)];
const el=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e};
const icona=n=>{const s=document.createElementNS('http://www.w3.org/2000/svg','svg'),u=document.createElementNS('http://www.w3.org/2000/svg','use');s.setAttribute('class','i');s.setAttribute('aria-hidden','true');u.setAttribute('href','#i-'+n);s.append(u);return s};
const calmo=matchMedia('(prefers-reduced-motion: reduce)').matches,stretto=matchMedia('(max-width:1099px)');
const testa=$('#testa'),voci=$('#voci'),R=$('.marchio').getAttribute('href').replace(/(index\.html)?(#.*)?$/,'');
root.classList.add('js');
// un passaggio animato interrotto da un clic veloce non e' un errore
addEventListener('unhandledrejection',e=>{if(/transition/i.test(e.reason&&e.reason.message||''))e.preventDefault()});

// ---- testata: colore secondo la sezione che ha sotto; su telefono si ritira scendendo e torna risalendo
let prima=scrollY,verso=0;
const zone=()=>$$('[data-t]');
function tono(){const h=testa.offsetHeight/2+Math.max(0,testa.getBoundingClientRect().top);const z=zone().find(s=>{const r=s.getBoundingClientRect();return r.top<=h&&r.bottom>h});if(z&&root.dataset.tono!==z.dataset.t)root.dataset.tono=z.dataset.t}
function scorre(){const y=scrollY,d=y-prima;testa.classList.toggle('piena',y>50);
 if(Math.abs(d)>4){verso=d>0?Math.min(verso<0?0:verso+d,200):Math.max(verso>0?0:verso+d,-200);prima=y}
 if(!stretto.matches||y<240||verso<-30||testa.classList.contains('incontro'))testa.classList.remove('su');else if(verso>40&&!testa.contains(document.activeElement))testa.classList.add('su');
 tono();if(casa)barra()}
// ---- pagina iniziale: i sei riquadri diventano la barra appena si scende
const casa='casa' in root.dataset;let aperta=casa;
function barra(){const v=casa&&innerHeight>540&&scrollY<innerHeight*.12;if(v===aperta)return;aperta=v;const L=[...voci.children],da=stretto.matches&&!calmo&&voci.animate?L.map(a=>a.getBoundingClientRect()):null;
 voci.classList.toggle('aperta',v);if(!da)return;
 L.forEach((a,i)=>{const b=a.getBoundingClientRect(),q=da[i];a.animate([{transform:`translate(${q.left-b.left+(q.width-b.width)/2}px,${q.top-b.top+(q.height-b.height)/2}px) scale(${q.width/b.width},${q.height/b.height})`,opacity:.25},{opacity:1,offset:.55},{transform:'none',opacity:1}],{duration:430,delay:i*14,easing:'cubic-bezier(.2,.75,.2,1)',fill:'backwards'})})}
if(casa&&(innerHeight<=540||scrollY>=innerHeight*.12)){aperta=false;voci.classList.remove('aperta')}
let atteso=0;addEventListener('scroll',()=>{if(!atteso)atteso=requestAnimationFrame(()=>{atteso=0;scorre()})},{passive:true});addEventListener('resize',scorre);scorre();

// ---- richiesta d'offerta: resta nel browser mentre si passa da una pagina all'altra
const K='sitie-richiesta';let rich=[];const rilegge=()=>{try{rich=JSON.parse(localStorage.getItem(K))||[]}catch(e){}};rilegge();
const salva=()=>{try{localStorage.setItem(K,JSON.stringify(rich))}catch(e){}};
function mostra(){const c=$('#cta');if(c)c.textContent=rich.length?`La tua richiesta (${rich.length})`:'Richiedi un’offerta';
 const b=$('#c-rich');if(!b)return;b.hidden=!rich.length;$('#c-lista').replaceChildren(...rich.map((r,i)=>{const l=el('li'),t=el('button','','Togli');t.type='button';t.setAttribute('aria-label','Togli: '+r);t.onclick=()=>{rich.splice(i,1);salva();mostra()};l.append(el('span','',r),t);return l}))}
const aggiungi=t=>{if(!rich.includes(t))rich.push(t);salva();mostra()};
// messaggio di conferma in basso, con il passo successivo
let tolto=0;function avvisa(testo,dove,cosa){let b=$('.toast');if(!b){b=el('div','toast via');b.setAttribute('role','status');document.body.append(b);b.offsetWidth}
 b.replaceChildren(icona('fatto'),el('span','',testo));if(dove){const a=el('a','',cosa);a.href=dove;b.append(a)}requestAnimationFrame(()=>b.classList.remove('via'));clearTimeout(tolto);tolto=setTimeout(()=>b.classList.add('via'),5200)}
const verso_richiesta=()=>$('#contatti')?'#contatti':R+'contatti.html';
document.addEventListener('click',e=>{const b=e.target.closest('[data-aggiungi]');if(!b)return;aggiungi(b.dataset.aggiungi);b.classList.add('fatto');avvisa('Aggiunto alla richiesta',verso_richiesta(),'Vedi')});
addEventListener('pageshow',e=>{if(e.persisted){rilegge();mostra()}});

// ---- moduli: controllo in italiano accanto al campo, poi si apre il programma di posta
const DICE={nome:'Scrivi il tuo nome',email:'Scrivi un indirizzo email valido, ci serve per risponderti'};
function controlla(f){let primo=null;for(const c of f.querySelectorAll('[required]')){const ok=c.value.trim()&&c.validity.valid,l=c.closest('.campo');$('.manca',l)?.remove();if(ok)c.removeAttribute('aria-invalid');else{const m=el('span','manca',DICE[c.name]||'Compila questo campo');m.id='manca-'+c.name;c.setAttribute('aria-invalid','true');c.setAttribute('aria-describedby',m.id);l.append(m);primo=primo||c}}if(primo)primo.focus();return !primo}
function posta(ogg,righe,esito){const testo=righe.filter(Boolean).join('\n\n');location.href='mailto:info@sitie.it?subject='+encodeURIComponent(ogg)+'&body='+encodeURIComponent(testo);
 esito.textContent='Email pronta. Non si è aperta? ';const c=el('button','copia','Copia il testo');c.type='button';c.onclick=()=>navigator.clipboard.writeText(testo).then(()=>c.textContent='Copiato: incollalo in una email a info@sitie.it',()=>c.textContent='Copia non riuscita: scrivi a info@sitie.it');esito.append(c)}
const modulo=(f,fai)=>{if(!f)return;f.noValidate=true;f.addEventListener('input',e=>{const c=e.target;if(c.getAttribute&&c.getAttribute('aria-invalid')&&c.value.trim()&&c.validity.valid){c.removeAttribute('aria-invalid');$('.manca',c.closest('.campo'))?.remove()}});f.onsubmit=e=>{e.preventDefault();if(controlla(f))fai()}};
const F=$('#c-form');modulo(F,()=>posta('Richiesta di offerta dal sito',[rich.length?'Richiesta:\n'+rich.map(r=>'- '+r).join('\n'):'',F.msg.value,`${F.nome.value}${F.azienda.value?'\n'+F.azienda.value:''}\n${F.email.value}`],$('#c-esito')));
const L=$('#l-form');modulo(L,()=>posta('Candidatura: '+L.ruolo.value,['Ruolo: '+L.ruolo.value,L.msg.value,`${L.nome.value}\n${L.tel.value}\n${L.email.value}`,'Allego il mio CV in PDF.'],$('#l-esito')));

// ---- cio' che si anima una volta sola, quando si vede: il filo del logo e i numeri
const conta=e=>{const fine=+e.dataset.conta,t0=performance.now(),d=1300;const f=t=>{const k=Math.min(1,(t-t0)/d);e.textContent=Math.round(fine*(1-(1-k)**4));if(k<1)requestAnimationFrame(f)};requestAnimationFrame(f)};
const guarda=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;guarda.unobserve(e.target);e.target.classList.add('vista');if(e.target.dataset.conta&&!calmo)conta(e.target)}),{threshold:.35});
$$('.filo,[data-conta]').forEach(e=>guarda.observe(e));

// ---- i canvas si disegnano solo quando si vedono
const vis=new Map(),io=new IntersectionObserver(es=>es.forEach(e=>vis.set(e.target,e.isIntersecting)),{rootMargin:'60px'}),att=[],t0=performance.now();let ultimo=t0;
const giro=n=>{const t=(n-t0)/1000,dt=Math.min(.05,Math.max(0,(n-ultimo)/1000));ultimo=n;if(!document.hidden)for(const[c,f]of att)if(vis.get(c))f(t,dt);requestAnimationFrame(giro)};
const disegna=(c,f)=>{io.observe(c);att.push([c,f]);if(att.length===1)requestAnimationFrame(giro)};

// ---- ricerca: ogni parola deve aprire una parola del testo; da cinque lettere in su basta che sia contenuta
const norma=s=>' '+s.toLowerCase().normalize('NFD').replace(/\p{M}/gu,'').replace(/₂/g,'2').replace(/[^a-z0-9]+/g,' ').trim(),trova=(testo,q)=>q.every(w=>testo.includes(' '+w)||(w.length>4&&testo.includes(w))),parole=s=>norma(s).trim().split(' ').filter(Boolean);
const num=n=>n.toLocaleString('it-IT'),euro=v=>v>=1e6?`oltre ${num(v/1e6)} mln €`:`oltre ${num(v)} €`;
window.SITIE={$,$$,el,icona,norma,trova,parole,num,euro,calmo,stretto,radice:R,aggiungi,avvisa,mostra,disegna,tono,verso_richiesta};
mostra();
})();
