// Spostarsi nel sito: ricerca unica, foto spenta e accesa, dossier, presentazione guidata.
(()=>{
const {$,$$,el,icona,radice:R,calmo,norma,trova,parole}=SITIE,scrive=e=>e.target.closest&&e.target.closest('input,select,textarea,[role=slider],[contenteditable]');
const mem=(k,v)=>{try{if(v===undefined)return JSON.parse(sessionStorage.getItem(k));v===null?sessionStorage.removeItem(k):sessionStorage.setItem(k,JSON.stringify(v))}catch(e){return null}};

// ---- ricerca unica: si apre con la lente, / oppure Cmd+K. L'indice si scarica alla prima apertura
const D=$('#cerca'),I=$('#cerca-q'),E=$('#cerca-esiti');let chiesto=null;
const carica=()=>chiesto||(chiesto=new Promise((ok,no)=>{const s=el('script');s.src=R+'js/indice.js';s.onload=ok;s.onerror=()=>{chiesto=null;no()};document.head.append(s)}).then(()=>INDICE.forEach(x=>{x.n=norma(x.t);x.w=norma([x.t,x.s,x.g==='Cantieri'?'':x.g,x.k||''].join(' '))})));
const PRONTI=[['Costruisci la tua idea in 3D','Scegli l’impianto e guardalo crescere','impianti.html#idea'],['Configura una passerella','Misure, materiale, quantità','portacavi.html#portacavi'],['Gira il mappamondo','I lavori, paese per paese','progetti.html'],['Prepara un dossier referenze','Scegli i lavori e stampalo','dossier.html'],['Lavori in corso','I cantieri aperti adesso','progetti.html#tipo=corso'],['Presentazione guidata','Il sito in otto tappe','index.html#incontro']];
const riga=(t,s,u,f)=>{const a=el('a');a.href=/^https?:/.test(u)?u:R+u;if(/\.pdf$/.test(u)){a.target='_blank';a.rel='noopener'}if(f){const i=el('img');i.src=R+f;i.alt='';i.loading='lazy';a.append(i)}const d=el('span');d.append(el('b','',t),el('small','',s));a.append(d);return a};
function cerca(){const q=parole(I.value);
 if(!q.length||!window.INDICE){E.replaceChildren(el('h2','fermo-h','Da qui puoi partire'),...PRONTI.map(p=>riga(...p)));$('#cerca-n').textContent='';return}
 const punti=x=>{if(!trova(x.w,q))return 0;let p=0;for(const w of q)p+=x.n.startsWith(' '+w)?6:x.n.includes(' '+w)?4:x.n.includes(w)?2:1;return p+(x.p||0)};
 const T=INDICE.map(x=>[punti(x),x]).filter(x=>x[0]).sort((a,b)=>b[0]-a[0]),M=new Map();for(const[,x]of T){if(!M.has(x.g))M.set(x.g,[]);M.get(x.g).push(x)}
 E.replaceChildren(...[...M].flatMap(([g,l])=>[el('h2','fermo-h',`${g} (${l.length})`),...l.slice(0,6).map(x=>riga(x.t,x.s,x.u,x.f)),...(g==='Cantieri'&&l.length>6?[riga(`Vedi tutti i ${l.length} lavori`,'Nell’archivio, già filtrati','progetti.html#q='+encodeURIComponent(I.value.trim()))]:[])]));
 $('#cerca-n').textContent=T.length===1?'1 risultato':T.length?T.length+' risultati':'Nessun risultato. Prova con un cliente, un luogo o un prodotto.';E.scrollTop=0}
const apri=()=>{if(D.open)return;D.showModal();I.select();cerca();carica().then(cerca,()=>{$('#cerca-n').textContent='Ricerca non disponibile: ricarica la pagina.'})};
$$('[data-cerca]').forEach(b=>b.onclick=apri);I.oninput=cerca;$('#cerca-x').onclick=()=>D.close();
D.onclick=e=>{if(e.target===D||e.target.closest('a'))D.close()};
D.onkeydown=e=>{const L=$$('a',E),k=L.indexOf(document.activeElement);if(e.key==='ArrowDown'){e.preventDefault();(L[k+1]||L[0])?.focus()}else if(e.key==='ArrowUp'){e.preventDefault();k>0?L[k-1].focus():I.focus()}else if(e.key==='Enter'&&document.activeElement===I){e.preventDefault();I.value.trim()&&L[0]?.click()}};
addEventListener('keydown',e=>{if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='k'){e.preventDefault();apri()}else if(e.key==='/'&&!scrive(e)&&!$('dialog[open]')){e.preventDefault();apri()}});

// ---- la pagina si scarica gia' quando il puntatore si ferma sul collegamento, o appena il dito lo tocca
const visti=new Set(),anticipa=e=>{const a=e.target.closest&&e.target.closest('a[href]');if(!a||a.origin!==location.origin||!/\.html$/.test(a.pathname)||a.pathname===location.pathname||visti.has(a.pathname))return;visti.add(a.pathname);const l=el('link');l.rel='prefetch';l.href=a.pathname;document.head.append(l)};
document.addEventListener('pointerover',anticipa,{passive:true});document.addEventListener('touchstart',anticipa,{passive:true});

// ---- dossier referenze
const K='sitie-dossier',legge=()=>{try{return JSON.parse(localStorage.getItem(K))||[]}catch(e){return[]}},salva=l=>{try{localStorage.setItem(K,JSON.stringify(l))}catch(e){}};
SITIE.dossier={legge,salva};SITIE.mem=mem;SITIE.scrive=scrive;

// ---- parti che possono arrivare anche dopo, quando si apre una scheda
SITIE.vesti=d=>{
 $$('.accendi',d).forEach(b=>{const r=$('input',b),v=x=>b.style.setProperty('--x',x+'%');r.oninput=()=>{b.dataset.t='1';v(r.value)};v(r.value=50);
  if(!calmo)new IntersectionObserver((es,o)=>{if(!es[0].isIntersecting)return;o.disconnect();const t0=performance.now(),f=t=>{if(b.dataset.t)return;const k=Math.min(1,(t-t0)/1700),x=96-46*(1-(1-k)**3);r.value=x;v(x);k<1&&requestAnimationFrame(f)};requestAnimationFrame(f)},{threshold:.4}).observe(b)});
 const bd=$('[data-dossier]',d),ld=$('#al-dossier',d);if(bd){const id=+bd.dataset.dossier,m=()=>{const l=legge(),c=l.includes(id);bd.textContent=c?'Togli dal dossier':'Aggiungi al dossier referenze';bd.setAttribute('aria-pressed',c);ld.hidden=!l.length;ld.textContent=l.length===1?'Apri il dossier (1 lavoro)':`Apri il dossier (${l.length} lavori)`};bd.onclick=()=>{const l=legge(),c=l.includes(id);salva(c?l.filter(x=>x!==id):[...l,id]);m();if(!c)SITIE.avvisa('Aggiunto al dossier',R+'dossier.html','Apri')};m()}
};
SITIE.vesti(document);

// ---- presentazione guidata: otto tappe, con frecce o telecomando. Si avvia da index.html#incontro
const TAPPE=[['index.html','#inizio','Un impianto che si accende'],['impianti.html#idea','#idea','La tua idea, già costruita'],['progetti.html','#mondo','I lavori nel mondo'],['progetti.html#elenco','#elenco','L’archivio dei lavori'],['scheda.html#p108','','Un lavoro, fase per fase'],['dossier.html#lavori=469,450,467,422','','Il dossier per la gara'],['portacavi.html#portacavi','#portacavi','La passerella su misura'],['azienda.html','','Ottant’anni di lavoro']];
const pagina=u=>new URL(u,location.href).pathname.replace(/\/$/,'/index.html');
function tappa(i){i=Math.max(0,Math.min(TAPPE.length-1,i));mem('sitie-incontro',i);const u=R+TAPPE[i][0];if(pagina(u)===pagina(location.href)&&!u.includes('=')&&!u.includes('#p1')){barra(i);porta(TAPPE[i][1])}else location.href=u}
let fermi=[];function porta(s){fermi.forEach(clearTimeout);const v=()=>s&&s!=='#inizio'?$(s)&&$(s).scrollIntoView({behavior:'instant'}):scrollTo({top:0,behavior:'instant'});fermi=[0,150,400,800,1400].map(t=>setTimeout(v,t))}
for(const n of['wheel','touchstart','pointerdown'])addEventListener(n,()=>fermi.forEach(clearTimeout),{passive:true});
function esci(){mem('sitie-incontro',null);$('#passi')?.remove();$('#testa').classList.remove('incontro')}
function barra(i){$('#passi')?.remove();const b=el('div','passi');b.id='passi';b.setAttribute('role','group');b.setAttribute('aria-label','Presentazione guidata');const q=(t,f,no)=>{const x=el('button','',t);x.type='button';x.onclick=f;x.disabled=no;return x};b.append(el('span','',`${i+1} di ${TAPPE.length}`),el('b','',TAPPE[i][2]),q('Indietro',()=>tappa(i-1),i===0),q('Avanti',()=>tappa(i+1),i===TAPPE.length-1),q('Esci',esci,false));$('#testa').append(b);$('#testa').classList.add('incontro')}
addEventListener('keydown',e=>{const i=mem('sitie-incontro');if(i==null||scrive(e)||e.metaKey||e.ctrlKey||e.altKey||$('dialog[open]'))return;if(e.key==='ArrowRight'||e.key==='PageDown'){e.preventDefault();tappa(i+1)}else if(e.key==='ArrowLeft'||e.key==='PageUp'){e.preventDefault();tappa(i-1)}else if(e.key==='Escape')esci()});
const avvia=()=>{if(location.hash==='#incontro'){history.replaceState(null,'',location.pathname);tappa(0)}};addEventListener('hashchange',avvia);
if(location.hash==='#incontro')avvia();else{const i=mem('sitie-incontro');if(i!=null&&TAPPE[i]){barra(i);if(pagina(R+TAPPE[i][0])===pagina(location.href))porta(TAPPE[i][1])}}
})();
