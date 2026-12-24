// Pagina iniziale: apertura che si scrive e si accende, pannelli, ruota dei progetti, indice laterale.
(()=>{
const {$,$$,el,disegna,calmo,tono}=SITIE,cl=G.clamp;
const anni=new Date().getFullYear()-1945;$$('.anni').forEach(e=>{e.textContent=anni;if(e.dataset.conta)e.dataset.conta=anni});

// ==== apertura. Ogni frase resta ferma almeno due secondi dopo essere stata scritta
const V=$('.viaggio'),S=$('#scritta'),B=$('#regia'),P=$$('#passi-casa li');
const FRASI=[[.4,'È solo acciaio, finché non lo colleghiamo.'],[4.7,'L’energia entra.'],[7.7,'Corre sulle nostre passerelle.'],[11.3,'Raggiunge ogni strumento.'],[14.7,'E l’impianto si accende.']]; // [secondo di inizio, frase]
const TAPPE=[[0,0],[4.3,0],[7.3,.2],[10.8,.37],[14.2,.55],[15.5,.72],[17.1,1]]; // [secondo, avanzamento della scena da 0 a 1]
const FINE=17.3,LETTERE=24,PAUSA=5,BUIO=.7; // letture: 24 caratteri al secondo; alla fine 5 secondi di pausa, dissolvenza e si riparte
let T=calmo?FINE:0,fermo=calmo,prima=null,quale=-1,quante=-1;
const vivo=document.createTextNode(''),punta=el('u','','\u2060'),resto=el('i');S.append(vivo,punta,resto);
const avanza=t=>{let i=0;while(i<TAPPE.length-2&&t>TAPPE[i+1][0])i++;const[a,x]=TAPPE[i],[b,y]=TAPPE[i+1];return x+(y-x)*cl((t-a)/(b-a))};
const fino=i=>i+1<FRASI.length?FRASI[i+1][0]:FINE;
function scena(){
 let k=0;while(k<FRASI.length-1&&T>=FRASI[k+1][0])k++;
 const[t0,x]=FRASI[k],n=Math.min(x.length,Math.max(0,Math.floor((T-t0)*LETTERE)));
 if(k!==quale||n!==quante){quale=k;quante=n;vivo.data=x.slice(0,n);resto.textContent=x.slice(n)}
 S.classList.toggle('ferma',n===x.length);S.classList.toggle('via',k<FRASI.length-1&&T>fino(k)-.36);
 P.forEach((l,i)=>{const da=i?FRASI[i][0]:0;l.style.setProperty('--b',cl((T-da)/(fino(i)-da)).toFixed(3));l.classList.toggle('ora',i===k)});
 V.classList.toggle('cambio',T>=FINE+PAUSA);
 const alba=T>15.9&&T<FINE+PAUSA&&!!window.IMPIANTO;if(alba!==V.classList.contains('alba')){V.classList.toggle('alba',alba);V.dataset.t=alba?'giorno':'notte';tono()}
}
const etichetta=()=>{B.classList.toggle('fermo',fermo);B.setAttribute('aria-label',fermo?'Riprendi l’animazione':'Ferma l’animazione')};
let salto=0;function vaiA(t){V.classList.add('cambio');clearTimeout(salto);salto=setTimeout(()=>{T=t;window.IMPIANTO&&IMPIANTO.vai(avanza(t));scena()},260)}
B.onclick=()=>{fermo=!fermo;etichetta();if(!fermo&&T>=FINE)vaiA(0)};
P.forEach((l,i)=>l.firstElementChild.onclick=()=>{fermo=false;etichetta();vaiA(i?FRASI[i][0]:0)});
disegna($('#impianto'),(t,dt)=>{const ora=performance.now(),d=prima===null?0:Math.min(.25,(ora-prima)/1000);prima=ora;
 if(!fermo){T+=d;if(T>=FINE+PAUSA+BUIO){T=0;window.IMPIANTO&&IMPIANTO.vai(0)}scena()}
 window.IMPIANTO&&IMPIANTO.draw&&IMPIANTO.draw(t,avanza(T),dt)});
etichetta();scena();

// ==== pannelli: su computer si apre quello indicato, su telefono si impilano scorrendo
const Q=$$('.pannello'),apri=q=>Q.forEach(x=>x.classList.toggle('attivo',x===q));Q.forEach(q=>{q.addEventListener('pointerenter',e=>e.pointerType==='mouse'&&apri(q));q.addEventListener('focus',()=>apri(q))});

// ==== ruota dei progetti
const A=$('#r-arco');if(A){
 const C=$$('.r-carta',A),N=C.length,PG=14.5,[f0,f1]=$$('.r-sfondo'),b=$('#r-nome b'),s=$('#r-nome span'),vai=$('#r-apri'),pz=$('#r-pausa');
 let ora=6,a=-ora*PG,v=0,meta=a,preso=null,corre=false,ult=0,mostrata=-1,auto=!calmo,sopra=false,faccia=f0;
 const posa=()=>C.forEach((c,i)=>{const g=a+i*PG,q=Math.abs(g),x=q>68;c.style.visibility=x?'hidden':'visible';if(x)return;c.style.transform=`rotate(${g.toFixed(2)}deg)`;c.style.opacity=cl(1.55-q/45).toFixed(3);c.style.zIndex=100-Math.round(q)});
 function scrivi(i){if(i===mostrata)return;mostrata=i;const c=C[i];b.textContent=c.dataset.n;s.textContent=c.dataset.d;vai.href=c.href;C.forEach((x,k)=>x.setAttribute('aria-hidden',k!==i));
  const nuova=faccia===f0?f1:f0;nuova.style.backgroundImage=`url(${c.dataset.f})`;nuova.classList.add('on');faccia.classList.remove('on');faccia=nuova;
  $('#r-prima').disabled=i===0;$('#r-dopo').disabled=i===N-1}
 function passo(t){const dt=Math.min(.02,(t-ult)/1000||.016);ult=t;if(!preso){v+=(-95*(a-meta)-19*v)*dt;a+=v*dt}posa();scrivi(cl(Math.round(-a/PG),0,N-1));
  if(preso||Math.abs(a-meta)>.02||Math.abs(v)>.05)requestAnimationFrame(passo);else{a=meta;v=0;posa();corre=false}}
 const muovi=()=>{if(!corre){corre=true;ult=performance.now();requestAnimationFrame(passo)}};
 const verso=i=>{ora=cl(i,0,N-1);meta=-ora*PG;if(calmo){a=meta;posa();scrivi(ora)}else muovi()};
 A.addEventListener('pointerdown',e=>{if(e.button)return;preso={x:e.clientX,a,mosso:false,t:performance.now(),u:a}});
 addEventListener('pointermove',e=>{if(!preso)return;const d=e.clientX-preso.x;if(!preso.mosso&&Math.abs(d)>5){preso.mosso=true;A.setPointerCapture&&A.setPointerCapture(e.pointerId);muovi()}if(!preso.mosso)return;const t=performance.now(),n=Math.max(-(N-1)*PG-7,Math.min(7,preso.a+d*.058));v=.6*v+.4*(n-preso.u)/Math.max(.008,(t-preso.t)/1000);preso.u=n;preso.t=t;a=n});
 let trascinato=false;const lascia=()=>{if(!preso)return;trascinato=preso.mosso;preso=null;if(trascinato){v=cl(v,-160,160);verso(Math.round(-(a+v*.12)/PG));setTimeout(()=>trascinato=false,60)}};
 addEventListener('pointerup',lascia);addEventListener('pointercancel',lascia);
 C.forEach((c,i)=>{c.addEventListener('dragstart',e=>e.preventDefault());c.addEventListener('click',e=>{if(trascinato||i!==ora){e.preventDefault();if(!trascinato)verso(i)}})});
 let ruotato=0;A.addEventListener('wheel',e=>{if(Math.abs(e.deltaX)<=Math.abs(e.deltaY))return;e.preventDefault();ruotato+=e.deltaX;if(Math.abs(ruotato)>60){verso(ora+Math.sign(ruotato));ruotato=0}},{passive:false});
 A.addEventListener('keydown',e=>{const d={ArrowRight:1,ArrowLeft:-1}[e.key];if(d){e.preventDefault();verso(ora+d)}else if(e.key==='Enter'){e.preventDefault();location.href=C[ora].href}});
 $('#r-prima').onclick=()=>{auto=false;segna();verso(ora-1)};$('#r-dopo').onclick=()=>{auto=false;segna();verso(ora+1)};
 const segna=()=>{pz.classList.toggle('fermo',!auto);pz.setAttribute('aria-label',auto?'Ferma lo scorrimento':'Riprendi lo scorrimento')};pz.onclick=()=>{auto=!auto;segna()};segna();
 const Z=$('.ruota');Z.addEventListener('pointerenter',e=>sopra=e.pointerType==='mouse');Z.addEventListener('pointerleave',()=>sopra=false);
 let vista=false;new IntersectionObserver(([e])=>vista=e.isIntersecting,{threshold:.35}).observe(A);
 setInterval(()=>{if(auto&&vista&&!sopra&&!preso&&!document.hidden&&!A.contains(document.activeElement))verso(ora>=N-1?0:ora+1)},3800);
 posa();scrivi(ora);
}

// ==== indice laterale
const SEZ=[['#inizio','Inizio'],['#numeri','I numeri'],['#cosa-facciamo','Cosa facciamo'],['#progetti','Cantieri'],['#storia','La storia'],['#contatti','Contatti']],n=el('nav','indice');n.setAttribute('aria-label','Sezioni della pagina');
SEZ.forEach(([q,t])=>{const x=el('button');x.type='button';x.append(el('span','',t));x.onclick=()=>$(q).scrollIntoView();n.append(x)});document.body.append(n);
const segue=()=>{let k=0;SEZ.forEach(([q],i)=>{if($(q).getBoundingClientRect().top<innerHeight*.5)k=i});[...n.children].forEach((x,i)=>i===k?x.setAttribute('aria-current','true'):x.removeAttribute('aria-current'))};addEventListener('scroll',segue,{passive:true});segue();
})();
