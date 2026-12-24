// Configuratore delle passerelle: misure, materiale e quantita' diventano un modello 3D e una riga della richiesta.
(()=>{
const {$,$$,num,aggiungi,avvisa,disegna,verso_richiesta}=SITIE,F=$('#p-form');
// serie: descrizione, altezza min e max, larghezza min e max, spessore min e max, lunghezza min e max
const SER={PTR:['A traversini. La nostra più robusta: grande portata e aria intorno ai cavi grossi.',100,200,100,1000,1.2,3,500,6000],PFLR:['Fondo forato e bordo rinforzato. Solida anche a pieno carico.',50,150,50,1000,1,2,500,5000],PFL:['Fondo forato e bordo semplice. Leggera e facile da adattare in opera.',50,150,50,1000,1,2,500,5000]},EL={retto:'Elemento rettilineo',piana:'Curva piana 90°',salita:'Curva salita 90°'};
function conf(){const t=F.t.value,s=SER[t];$('#p-serie').textContent=s[0];
 const lim=(i,a,b)=>{i.min=a;i.max=b;if(+i.value<a)i.value=a;if(+i.value>b)i.value=b};lim(F.h,s[1],s[2]);lim(F.w,s[3],s[4]);lim(F.s,s[5],s[6]);lim(F.l,s[7],s[8]);
 $$('[data-solo]',F).forEach(l=>l.hidden=l.dataset.solo==='PTR'?t!=='PTR':F.f.value!==l.dataset.solo);
 const o={t,f:F.f.value,h:+F.h.value,w:+F.w.value,l:+F.l.value,s:+F.s.value,i:+F.i.value,m:+F.m.value,cop:F.cop.checked,cavi:F.cavi.checked};
 for(const k of['h','w','l','s','i']){F[k].previousElementSibling.textContent=num(o[k])+' mm';F[k].style.setProperty('--v',((o[k]-F[k].min)/(F[k].max-F[k].min)*100).toFixed(1)+'%');F[k].setAttribute('aria-valuetext',num(o[k])+' millimetri')}
 const mat=F.m.selectedOptions[0].textContent.toLowerCase().replace('aisi','AISI').replace('316l','316L');
 const b=document.createElement('b');b.textContent=`${t} ${o.h} × ${o.w} mm`;$('#p-codice').replaceChildren(b,`${EL[o.f]}, ${mat}`);window.PASSERELLA&&PASSERELLA.set(o);
 return `${t}, ${EL[o.f].toLowerCase()}, ${o.h} × ${o.w}${o.f==='retto'?' × '+num(o.l):''} mm, spessore ${num(o.s)} mm${t==='PTR'?`, interasse ${o.i} mm`:''}, ${mat}${o.cop?', con coperchio':''}`}
const quanti=()=>Math.min(9999,Math.max(1,Math.round(+F.q.value||1)));
$$('[data-q]',F).forEach(b=>b.onclick=()=>{const v=quanti(),p=v>=100?10:v>=10&&+b.dataset.q>0||v>10?5:1;F.q.value=Math.min(9999,Math.max(1,v+p*b.dataset.q))});F.q.onchange=()=>F.q.value=quanti();
F.oninput=conf;F.onsubmit=e=>{e.preventDefault();aggiungi(`${quanti()} pz. ${conf()}`);avvisa('Aggiunta alla richiesta',verso_richiesta(),'Vedi')};conf();
if(window.PASSERELLA)disegna($('#passerella'),(t,dt)=>PASSERELLA.draw(t,dt));
})();
