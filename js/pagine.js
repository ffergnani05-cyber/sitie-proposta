// Comportamenti delle pagine interne: archivio dei lavori, documenti, notizie, impianto guidato, mestieri, modello della serie.
(()=>{
const {$,$$,disegna,norma,trova,parole,num,calmo,mem}=SITIE,stretto=innerWidth<761;
// ---- archivio dei lavori: filtri nell'indirizzo, cosi' una selezione si puo' condividere
const M=$('#mosaico');if(M){
 const f=$('#filtri'),T=[...M.children],B=$$('[data-tipo]',f),altri=$('#altri'),PASSO=stretto?14:22;T.forEach(t=>t._q=norma(t.dataset.q));let tipo='',quanti=PASSO;
 const leggi=()=>{const h=new URLSearchParams(location.hash.slice(1));tipo=h.get('tipo')||'';if(!B.some(b=>b.dataset.tipo===tipo))tipo='';f.paese.value=h.get('paese')||'';if(f.paese.selectedIndex<0)f.paese.value='';f.q.value=h.get('q')||'';return!!(tipo||f.paese.value||f.q.value)};
 const giu=()=>$('#elenco').scrollIntoView({behavior:'instant'}),filtrato=leggi();
 const vai=()=>{const q=parole(f.q.value);let n=0,ore=0;for(const t of T){const ok=(!tipo||t.dataset.tipo.split(' ').includes(tipo))&&(!f.paese.value||t.dataset.paese===f.paese.value)&&trova(t._q,q);t._ok=ok;t.hidden=!ok||n>=quanti;const g=ok&&n<2;if(g!==t.classList.contains('larga')){t.classList.toggle('larga',g);const i=$('img',t);i.dataset.s=i.dataset.s||i.sizes;i.sizes=g?'(max-width:760px) 92vw, 48vw':i.dataset.s}n+=ok;if(ok)ore+=+t.dataset.ore}
  altri.hidden=n<=quanti;altri.textContent=`Mostra altri ${Math.min(PASSO,n-quanti)}`;
  B.forEach(b=>b.setAttribute('aria-pressed',b.dataset.tipo===tipo));$('#conta').textContent=(n===1?'1 lavoro':n+' lavori')+(ore?`, almeno ${ore>=1e6?(Math.floor(ore/1e5)/10).toLocaleString('it-IT')+(ore<1.1e6?' milione di':' milioni di'):num(ore)} ore di cantiere`:'');
  const dt=$('#dossier-tutti');dt.hidden=!n||n>30;dt.textContent=n===1?'Aggiungi questo lavoro al dossier':`Aggiungi questi ${n} al dossier`;$('#vuoto').hidden=n>0;
  const p=new URLSearchParams();tipo&&p.set('tipo',tipo);f.paese.value&&p.set('paese',f.paese.value);f.q.value&&p.set('q',f.q.value);if(p.toString())history.replaceState(null,'','#'+p);else if(location.hash.includes('='))history.replaceState(null,'',location.pathname)};
 const daCapo=()=>{quanti=PASSO;vai()};
 B.forEach(b=>b.onclick=()=>{tipo=b.dataset.tipo;daCapo();b.scrollIntoView({block:'nearest',inline:'center',behavior:calmo?'instant':'smooth'})});f.oninput=daCapo;f.onsubmit=e=>{e.preventDefault();f.q.blur()};
 altri.onclick=()=>{const p=T.filter(t=>t._ok)[quanti];quanti+=PASSO;vai();p&&p.focus({preventScroll:true})};
 $('#azzera').onclick=()=>{tipo='';f.reset();daCapo();f.q.focus()};vai();
 if(filtrato)requestAnimationFrame(giu);addEventListener('hashchange',()=>{if(location.hash.includes('=')&&leggi()){daCapo();giu()}});
 // precedente e successivo, nelle schede, restano dentro i filtri scelti qui
 M.addEventListener('click',e=>{const a=e.target.closest('a');if(!a)return;const v=T.filter(t=>t._ok),n=[$('[data-tipo][aria-pressed=true]',f),f.paese.selectedOptions[0]].filter(x=>x&&(x.dataset.tipo||x.value)).map(x=>x.value||x.firstChild.textContent.trim());if(f.q.value.trim())n.push(`“${f.q.value.trim()}”`);mem('sitie-giro',v.length<T.length&&v.length>1?{ids:v.map(t=>+t.dataset.id),da:location.hash,nome:n.join(', ')}:null)});
 $('#dossier-tutti').onclick=()=>{const{legge,salva}=SITIE.dossier;salva([...new Set([...legge(),...T.filter(t=>t._ok).map(t=>+t.dataset.id)])]);location.href='dossier.html'}}
// ---- documenti
const D=$('#documenti');if(D){const f=$('#filtri-doc'),R=[...D.children],B=$$('[data-g]',f),altri=$('#altri-doc'),PASSO=stretto?18:30;let quanti=PASSO,g=new URLSearchParams(location.hash.slice(1)).get('g')||'';if(!B.some(b=>b.dataset.g===g))g='';R.forEach(t=>t._q=norma(t.dataset.q));
 const vai=()=>{const q=parole(f.q.value);let n=0;for(const t of R){const ok=(!g||t.dataset.g===g)&&trova(t._q,q);t.hidden=!ok||n>=quanti;n+=ok}altri.hidden=n<=quanti;altri.textContent=`Mostra gli altri ${n-quanti}`;B.forEach(b=>b.setAttribute('aria-pressed',b.dataset.g===g));$('#conta').textContent=n===1?'1 documento':n?n+' documenti':'Nessun documento. Prova con meno parole.'};
 B.forEach(b=>b.onclick=()=>{g=b.dataset.g;quanti=PASSO;vai();b.scrollIntoView({block:'nearest',inline:'center',behavior:calmo?'instant':'smooth'})});f.oninput=()=>{quanti=PASSO;vai()};f.onsubmit=e=>{e.preventDefault();f.q.blur()};altri.onclick=()=>{quanti=999;vai()};vai()}
// ---- notizie: prima le piu' recenti
const Q=$('#nt');if(Q){const L=[...Q.children],b=$('#altre-n'),n=stretto?9:10;L.forEach((a,i)=>a.hidden=i>=n);b.hidden=L.length<=n;b.onclick=()=>{L.forEach(a=>a.hidden=false);b.hidden=true;L[n].focus({preventScroll:true})}}
// ---- impianto che si costruisce mentre si scorre
const g=$('#c-guida');if(g&&window.CANTIERE){const C=CANTIERE.Cantiere(g),P=$$('#g-passi li'),A=$$('.g-testi article');if(C){C.set('processo',3,11);C.play=false;C.b=.16;C.shift=-.3;C.alza=-.4;let meta=.16;
 const leggi=()=>{const m=innerHeight*(innerWidth<1100?.78:.55);let k=-1;A.forEach((a,i)=>{const r=a.getBoundingClientRect(),in_=r.top<m;if(in_)k=i;a.classList.toggle('ora',in_&&r.bottom>m);P[i]&&P[i].style.setProperty('--b',G.clamp((m-r.top)/r.height).toFixed(3))});P.forEach((p,i)=>p.classList.toggle('ora',i===k));if(k<0){meta=.16;return}const r=A[k].getBoundingClientRect(),da=k?+A[k-1].dataset.b:.16;meta=da+(+A[k].dataset.b-da)*G.clamp((m-r.top)/(r.height*.7))};
 addEventListener('scroll',leggi,{passive:true});addEventListener('resize',leggi);leggi();disegna(g,(t,dt)=>{C.b+=(meta-C.b)*(calmo?1:Math.min(1,dt*5));if(meta===1&&C.b>.998)C.b=1;C.draw(t,dt)})}}
// ---- mestieri: un tocco e il ruolo e' gia' nel modulo
$$('[data-ruolo]').forEach(b=>b.onclick=()=>{const f=$('#l-form');f.ruolo.value=b.dataset.ruolo;$$('[data-ruolo]').forEach(x=>x.setAttribute('aria-pressed',x===b));$('#candidati').scrollIntoView();setTimeout(()=>f.nome.focus({preventScroll:true}),calmo?0:700)});
// ---- modello della serie
const p=$('#passerella[data-conf]');if(p&&window.PASSERELLA){PASSERELLA.set(JSON.parse(p.dataset.conf));disegna(p,(t,dt)=>PASSERELLA.draw(t,dt))}
})();
