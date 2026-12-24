// Scheda di un lavoro (#p108) o di una notizia (#n-...): si compone dai dati, passando dall'una all'altra senza ricaricare.
(()=>{
const {$,$$,el,icona,disegna,num,calmo,mem,scrive,vesti}=SITIE,R=$('#scheda');
const e=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c])),ic=n=>`<svg class="i" aria-hidden="true"><use href="#i-${n}"/></svg>`;
const im=(k,s,x='loading="lazy"')=>`<img src="img/${k}-s.webp" srcset="img/${k}-s.webp ${k[0]==='g'?480:560}w, img/${k}.webp ${k[0]==='g'?800:1200}w" sizes="${s}" alt="" ${x}>`;
const dove=c=>[c.l,c.l.endsWith(c.y)?'':c.y].filter(Boolean).join(', '),fine=$('#fine')?$('#fine').innerHTML:'';
const tess=i=>{const c=CANTIERI.find(x=>x.i===i);return `<a class="tessera" href="${c.u}"><span class="t-foto">${im('g/'+i,'(max-width:760px) 78vw, 31vw')}${c.k?'<em>In corso</em>':''}</span><b>${e(c.t)}</b><span>${e(dove(c))}</span></a>`};
R.innerHTML='<section class="opera" data-t="notte" hidden><canvas id="c-opera" tabindex="0" aria-label="Ricostruzione 3D del lavoro. Trascina per ruotare."></canvas><div class="opera-t"></div><div class="opera-fondo"><div class="fasi" id="o-fasi"></div><p class="nota">In azzurro il lavoro di SITIE. Ricostruzione illustrativa, non in scala</p></div></section><div id="resto"></div>';
const O=$('.opera'),tela=$('#c-opera');let C=null,F=null;
function modello(c){if(!window.CANTIERE)return;if(!C){C=CANTIERE.Cantiere(tela);if(!C){tela.remove();$('.opera-fondo').remove();return}C.shift=-.26;C.rate=.13;F=CANTIERE.fasi($('#o-fasi'),C);disegna(tela,(t,dt)=>C.draw(t,dt))}
 C.set(CANTIERE.tipoDi(c.i),c.v>8e6?3:c.v>2e6?2:1,c.i);if(C.play)C.b=.2;F.noi(c.s==='Sistemi portacavi'?[1]:[1,2,3,4])}
// il titolo si stringe quanto basta per non toccare mai la linea delle fasi, in qualunque finestra
function misura(){const t=$('.opera-t'),h=$('.opera-t h1'),b=$('.opera-fondo');if(O.hidden||!h||!b)return;h.style.fontSize='';if(getComputedStyle(t).position!=='absolute')return;
 for(let k=0,f=parseFloat(getComputedStyle(h).fontSize);k<18&&f>25&&t.getBoundingClientRect().bottom>b.getBoundingClientRect().top-26;k++)h.style.fontSize=(f*=.94)+'px'}
function lavoro(id){
 const c=CANTIERI.find(x=>x.i===id),o=OPERE[id],g=mem('sitie-giro'),dentro=g&&g.ids.includes(id),lista=dentro?g.ids:CANTIERI.map(x=>x.i),k=lista.indexOf(id),n=lista.length,qui=j=>CANTIERI.find(x=>x.i===lista[(j+n)%n]),pr=qui(k-1),su=qui(k+1);
 const v=c.v>=1e6?`${num(c.v/1e6)} <small>mln €</small>`:c.v?`${num(c.v)} <small>€</small>`:'',dati=[['persone al picco',c.p&&num(c.p)],['ore lavorate',c.o&&num(c.o)],['valore',v&&'<small>oltre</small> '+v]].filter(x=>x[1]);
 $('.opera-t').innerHTML=`<nav class="giro" aria-label="Passa a un altro lavoro"><a class="torna" href="progetti.html${dentro?e(g.da):'#elenco'}">${ic('prima')}${dentro&&g.nome?e(g.nome):'Tutti i lavori'}</a><span id="giro-n">${k+1} di ${n}</span><a rel="prev" href="${pr.u}" aria-label="Lavoro precedente: ${e(pr.t)}">${ic('prima')}</a><a rel="next" href="${su.u}" aria-label="Lavoro successivo: ${e(su.t)}">${ic('dopo')}</a></nav><h1${c.t.length>46?' class="lungo"':''}>${e(c.t)}</h1><p>${e(dove(c))}${c.k?'<span class="corso">In corso</span>':''}</p>${dati.length?`<dl>${dati.map(([a,b])=>`<div><dt>${a}</dt><dd>${b}</dd></div>`).join('')}</dl>`:''}`;
 const fatti=[['Committente',o.c],['Utilizzatore finale',c.e!==o.c?c.e:''],['Luogo',c.l],['Periodo',c.y],['Attività',o.a||c.s],['Stato',c.k?'In corso':'Completato']].filter(x=>x[1]),luogo=c.t+(c.l?` (${c.l})`:'');
 $('#resto').innerHTML=`<section class="racconto" data-t="giorno"><div><p class="grande">${e(o.g)}</p>${o.d?`<p>${e(o.d)}</p>`:''}${o.li?`<ul>${o.li.map(x=>`<li>${e(x)}</li>`).join('')}</ul>`:''}<div class="prosa-azioni"><button class="btn pieno" type="button" data-aggiungi="Un lavoro simile a ${e(luogo)}">Voglio un lavoro così</button><button class="btn bordo" type="button" data-dossier="${id}">Aggiungi al dossier referenze</button></div><a class="vai" id="al-dossier" href="dossier.html" hidden>Apri il dossier</a>
 <figure class="accensione"><div class="accendi">${im('g/'+id,'(max-width:760px) 100vw, 58vw','')}${im('g/'+id,'(max-width:760px) 100vw, 58vw','class="spenta"')}<span>Spento</span><span>Acceso</span><b></b><input type="range" min="0" max="100" value="50" aria-label="Confronto tra spento e acceso"></div><figcaption>Trascina per accendere l’impianto. Effetto grafico sulla foto del lavoro.${o.cr?' '+e(o.cr)+'.':''}</figcaption></figure></div>
 <dl class="fatti">${fatti.map(([a,b])=>`<div><dt>${a}</dt><dd>${e(b)}</dd></div>`).join('')}</dl></section>
 <section class="simili" data-t="giorno"><h2>Lavori simili</h2><div class="tre">${o.sim.map(tess).join('')}</div><nav class="scorrimento" aria-label="Altri lavori"><a href="${pr.u}" rel="prev"><span>Precedente</span>${e(pr.t)}</a><a href="${su.u}" rel="next"><span>Successivo</span>${e(su.t)}</a></nav></section>`;
 O.hidden=false;modello(c);misura();return c.t}
function notizia(k){const j=NOTIZIE.findIndex(x=>x.k===k),n=NOTIZIE[j],vicine=NOTIZIE.filter(x=>x!==n).slice(0,3);O.hidden=true;
 $('#resto').innerHTML=`<article class="articolo" data-t="giorno"><a class="torna" href="notizie.html">${ic('prima')}Tutte le notizie</a><time datetime="${n.g}">${e(n.gg)}</time><h1>${e(n.t)}</h1><figure><img src="img/n/${n.i}.webp" width="${n.m[0]}" height="${n.m[1]}" alt="" fetchpriority="high">${n.c?`<figcaption>${e(n.c)}</figcaption>`:''}</figure><div class="prosa">${n.x}</div></article>
 <section class="simili" data-t="giorno"><h2>Altre notizie</h2><div class="tre">${vicine.map(x=>`<a class="tessera" href="scheda.html#${x.k}"><span class="t-foto">${im('n/'+x.i,'(max-width:760px) 78vw, 31vw')}</span><b>${e(x.t)}</b><span>${e(x.gg)}</span></a>`).join('')}</div></section>`;return n.t}
function apri(){const h=decodeURIComponent(location.hash.slice(1)),p=/^p(\d+)$/.exec(h);let t;
 if(p&&OPERE[+p[1]])t=lavoro(+p[1]);else if(NOTIZIE.some(x=>x.k===h))t=notizia(h);else t=lavoro(CANTIERI[0].i);
 document.title=`Proposta: ${t} | SITIE Impianti`;vesti($('#resto'));scrollTo({top:0,behavior:'instant'});SITIE.tono()}
apri();addEventListener('resize',misura);document.fonts&&document.fonts.ready.then(misura);
addEventListener('hashchange',()=>{if(!/^#(p\d|n-)/.test(location.hash))return;document.startViewTransition&&!calmo?document.startViewTransition(apri):apri()});
addEventListener('keydown',x=>{if(O.hidden||x.metaKey||x.ctrlKey||x.altKey||scrive(x)||$('dialog[open]')||mem('sitie-incontro')!=null||x.target===tela)return;const r={ArrowLeft:'prev',ArrowRight:'next'}[x.key];if(r)$(`a[rel=${r}]`).click();else if(x.key==='Escape')$('.giro .torna').click()});
})();
