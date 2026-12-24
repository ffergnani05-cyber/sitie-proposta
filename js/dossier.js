// Dossier referenze: raccoglie i lavori scelti in un documento da stampare o salvare in PDF.
(()=>{
const {$,el}=SITIE,{legge,salva}=SITIE.dossier,{num,euro}=SITIE,F=$('#d-form');
const diretti=()=>{const h=new URLSearchParams(location.hash.slice(1)).get('lavori');return h?h.split(',').map(Number):null};
let ids=(diretti()||legge()).filter(i=>CANTIERI.some(c=>c.i===i));
const cambia=l=>{ids=l;salva(l);if(location.hash)history.replaceState(null,'',location.pathname);mostra()};
const grandi=f=>CANTIERI.filter(f).sort((a,b)=>b.v-a.v).slice(0,8).map(c=>c.i);
const PRONTI=[['Gli otto lavori più grandi',()=>grandi(()=>true)],['Transizione energetica',()=>[469,450,467,422]],['Paesi Bassi',()=>grandi(c=>c.l.endsWith('Paesi Bassi'))],['Sistemi portacavi',()=>grandi(c=>c.s==='Sistemi portacavi')]];
PRONTI.forEach(([t,f])=>{const b=el('button','',t);b.type='button';b.onclick=()=>cambia([...new Set([...ids,...f()])]);$('#d-pronti').append(b)});
function mostra(){const L=ids.map(i=>CANTIERI.find(c=>c.i===i)),per=F.per.value.trim();$('#foglio').hidden=!L.length;$('#d-vuoto').hidden=!!L.length;$('#d-stampa').disabled=$('#d-svuota').disabled=!L.length;
 $('#f-per').textContent=per?'Preparato per '+per:'';const ore=L.reduce((s,c)=>s+c.o,0);
 $('#f-sintesi').textContent=[L.length===1?'1 lavoro':L.length+' lavori',ore?`almeno ${num(ore)} ore di cantiere`:''].filter(Boolean).join(', ');
 $('#f-lista').replaceChildren(...L.map(c=>{const r=OPERE[c.i]||{},li=el('li'),im=el('img');im.src=`img/g/${c.i}.webp`;im.alt='';const d=el('div'),h=el('h3'),a=el('a','',c.t);a.href=c.u;h.append(a);d.append(h,el('p','',[c.l,c.y].filter(Boolean).join(', ')));const dl=el('dl');
  [['Committente',r.c],['Utilizzatore finale',c.e],['Attività',r.a||c.s],['Ore lavorate',c.o&&num(c.o)],['Persone al picco',c.p&&num(c.p)],['Valore',F.importi.checked&&c.v&&euro(c.v)],['Stato',c.k?'In corso':'Completato']].filter(x=>x[1]).forEach(([t,v])=>{const x=el('div');x.append(el('dt','',t),el('dd','',v));dl.append(x)});
  const b=el('button','togli','Togli');b.type='button';b.setAttribute('aria-label','Togli '+c.t);b.onclick=()=>cambia(ids.filter(x=>x!==c.i));d.append(dl,b);li.append(im,d);return li}))}
F.oninput=mostra;F.onsubmit=e=>{e.preventDefault();const t=document.title;document.title='Referenze SITIE'+(F.per.value.trim()?' per '+F.per.value.trim():'');let via=false;addEventListener('beforeprint',()=>via=true,{once:true});print();document.title=t;setTimeout(()=>{if(!via)SITIE.avvisa('In questa anteprima la stampa è bloccata: sul sito online funziona')},700)};
$('#d-svuota').onclick=()=>cambia([]);$('#f-data').textContent=new Date().toLocaleDateString('it-IT',{day:'numeric',month:'long',year:'numeric'});mostra();
addEventListener('hashchange',()=>{const d=diretti();if(d){ids=d;mostra()}});
})();
