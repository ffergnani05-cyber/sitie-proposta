// La tua idea: si sceglie un tipo di impianto e lo si vede costruire. Vive nella pagina Impianti.
(()=>{
const {$,el,aggiungi,disegna}=SITIE,cI=$('#c-idea');if(!cI||!window.CANTIERE)return;const {TIPI,tipoDi,Cantiere,fasi}=CANTIERE;
const FR={gnl:['Il tuo terminale GNL','Serbatoi criogenici, pontile e nave in scarico, collegati da un unico sistema di cavi.'],piattaforma:['La tua piattaforma','Ogni ponte ha le sue passerelle, i suoi quadri e i suoi strumenti.'],processo:['Il tuo impianto di processo','Colonne, strutture e serbatoi che dialogano con la sala controllo.'],centrale:['La tua centrale elettrica','Dalla sala macchine ai trasformatori, fino alla linea.'],acciaieria:['La tua acciaieria','Il forno elettrico al centro, l’alimentazione tutto intorno.'],edificio:['La tua infrastruttura','Torri, gallerie e reparti: potenza e segnale a ogni piano.'],solare:['Il tuo impianto solare','Pannelli, quadri di campo e illuminazione in una sola rete.']};
const idea={tipo:'gnl'},CI=Cantiere(cI);if(CI)fasi($('#idea-fasi'),CI);if(CI)CI.shift=-.06;let nata=false;
const mini=c=>{const a=el('a','mini');a.href=c.u;const i=el('img');i.src=`img/g/${c.i}-s.webp`;i.alt='';i.loading='lazy';const d=el('div');d.append(el('b','',c.t),el('span','',c.l));a.append(i,d);return a};
function setIdea(){document.querySelectorAll('#idea-tipi button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.t===idea.tipo));$('#idea-nome').textContent=FR[idea.tipo][0];$('#idea-frase').textContent=FR[idea.tipo][1];$('#idea-simili').replaceChildren(...CANTIERI.filter(c=>tipoDi(c.i)===idea.tipo).sort((a,b)=>b.v-a.v).slice(0,3).map(mini));if(CI){CI.set(idea.tipo,2,11);if(!nata)CI.play=false}}
for(const[k,n]of Object.entries(TIPI)){const b=el('button','',n);b.type='button';b.dataset.t=k;b.onclick=()=>{idea.tipo=k;nata=true;setIdea();b.scrollIntoView({block:'nearest',inline:'center',behavior:G.calm?'instant':'smooth'})};$('#idea-tipi').append(b)}
new IntersectionObserver((es,o)=>{if(es[0].isIntersecting){o.disconnect();if(!nata&&CI&&!G.calm){nata=true;CI.b=0;CI.play=true}}},{threshold:.35}).observe($('#idea'));
$('#idea-form').onsubmit=e=>{e.preventDefault();aggiungi('Un progetto nuovo: '+TIPI[idea.tipo]);location.href='contatti.html'};
setIdea();if(CI)disegna(cI,(t,dt)=>CI.draw(t,dt));
})();
