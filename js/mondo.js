// Mappamondo dei lavori. Si apre con l'Italia al centro, si allontana mentre le linee partono da Ferrara, poi gira e visita i paesi.
(()=>{
const {$,$$,el,icona,disegna,num,euro,calmo}=SITIE,Z=$('#mondo'),cv=$('#m-globo');if(!Z)return;
const RAD=Math.PI/180,DUEPI=Math.PI*2,cl=G.clamp,dolce=k=>k<.5?4*k*k*k:1-(-2*k+2)**3/2;
// Stesso ordine della mappa img/mondo/paesi.webp: [paese, quanti lavori, lavoro mostrato, latitudine, longitudine, distanza, altri luoghi]
const PAESI=[
['Arabia Saudita',2,158,24.72,46.65,3.4,[]],['Belgio',2,91,51.16,4.99,3,[50.74,5.73]],['Bulgaria',1,90,42.55,27.32,3,[]],['Canada',1,115,57.33,-111.75,3.9,[]],['Emirati Arabi Uniti',1,156,25.06,55.12,3,[]],['Estonia',1,246,59.35,28,3,[]],
['Finlandia',3,124,60.31,25.55,3.2,[]],['Francia',2,108,51.03,2.2,3.1,[45.14,6.68]],['Germania',1,251,48.4,9.95,3,[]],['Grecia',1,111,38.04,23.51,3,[]],['Israele',1,258,31.73,34.73,3,[]],
['Italia',64,233,45.43,12.34,2.75,[44.1,9.86,40.79,17.13,45.48,9.16,45.11,8.87,44.86,11.58,41.78,15.44,45.16,10.79,44.45,12.23,44.05,10.06,43.13,13.65,43.77,11.25,44.57,8.95,44.48,12.28,45.02,7.47,44.72,10.65,44.99,9.01,44.4,11.59,40.15,18.2,45.57,9.46,45.41,11.88,44.62,11.49,45.82,13.28,45.53,9.52,45.28,8.75,40.38,16.04,44.96,11.6,45.52,9.1,45.19,8.3,45.62,13.79,43.84,13.02,44.52,12.26,41.48,14.83,40.84,8.3,44.22,12.04,44.92,10.81,42.93,10.55,44.78,10.53,45.46,9.19,45.49,10.22,44.59,11.37,39.09,9.02,37.05,14.27,37.98,13.75,44.07,9.83,40.32,15.9,44.6,12.9]],
['Norvegia',1,20,59.12,9.62,3.2,[]],['Paesi Bassi',6,422,51.95,4.05,3,[51.28,3.85,52.47,4.6]],['Polonia',2,109,53.91,14.29,3.1,[54.35,18.72]],['Portogallo',1,469,37.95,-8.82,3,[]],['Qatar',3,157,25.29,51.53,3,[]],['Regno Unito',1,110,51.75,-1.26,3.1,[]],
['Repubblica Ceca',1,126,50.6,13.61,3,[]],['Russia',2,231,51.6,128.1,4,[55.64,37.8]],['Slovacchia',2,127,48.15,17.88,3,[48.26,18.45]],['Suriname',1,114,5.77,-55.13,3.6,[]],['Svezia',3,467,58.67,17.1,3.2,[59.51,16,58.91,17.95]],['Svizzera',1,230,47.46,8.55,3,[]]];
const IT=11,FE=[44.84,11.62];
// Il giro: un viaggio continuo, verso ovest e ritorno
const GIRO=['Italia','Canada','Suriname','Portogallo','Regno Unito','Norvegia','Svezia','Finlandia','Estonia','Russia','Polonia','Repubblica Ceca','Slovacchia','Germania','Paesi Bassi','Belgio','Francia','Svizzera','Bulgaria','Grecia','Israele','Arabia Saudita','Qatar','Emirati Arabi Uniti'].map(n=>PAESI.findIndex(p=>p[0]===n));
const xyz=(a,o,r=1)=>[Math.cos(a*RAD)*Math.sin(o*RAD)*r,Math.sin(a*RAD)*r,Math.cos(a*RAD)*Math.cos(o*RAD)*r];

// ==== scheda del paese e barra dei paesi
const carta=$('#m-scheda'),barra=$('#m-paesi'),pausa=$('#m-pausa'),N1=$('#m-n1'),N2=$('#m-n2'),NP=$('#m-np'),nome=$('#m-nome'),ferrara=$('#m-ferrara'),indica=$('#m-sotto');
const bottoni=GIRO.map(i=>{const b=el('button','',PAESI[i][0]);b.type='button';if(PAESI[i][1]>1)b.append(el('small','',PAESI[i][1]));b.onclick=()=>{auto=false;segna();vai(i)};barra.append(b);return b});
let sel=-1,auto=!calmo,sosta=0;
function mostra(i){if(i===sel)return;sel=i;const[n,q,id]=PAESI[i],c=CANTIERI.find(x=>x.i===id),k=GIRO.indexOf(i);
 bottoni.forEach((b,j)=>b.setAttribute('aria-pressed',j===k));const b=bottoni[k];barra.scrollTo({left:b.offsetLeft-(barra.clientWidth-b.offsetWidth)/2,behavior:calmo?'instant':'smooth'});
 const a=el('a','m-carta');a.href=q>1?'#paese='+encodeURIComponent(n):c.u;const f=el('span','m-foto'),im=el('img');im.sizes='(max-width:1099px) 120px, 330px';im.srcset=`img/g/${id}-s.webp 480w, img/g/${id}.webp 800w`;im.src=`img/g/${id}-s.webp`;im.alt='';f.append(im);const t=el('span','m-dati'),dv=c.l.split(', ').filter(x=>x!==n).join(', ');
 t.append(el('small','',`${n}, ${q===1?'1 lavoro':q+' lavori'}`),el('b','',c.t),el('span','',[dv,c.y].filter(Boolean).join(', ')),el('span','m-valore',c.v>=1e6?euro(c.v).replace(/^o/,'O'):''),el('span','m-vai',q>1?`Vedi i ${q} lavori`:'Apri la scheda'));a.append(f,t);carta.replaceChildren(a);nome.textContent=n}
const segna=()=>{pausa.classList.toggle('fermo',!auto);pausa.setAttribute('aria-label',auto?'Ferma il giro':'Riprendi il giro');carta.setAttribute('aria-live',auto?'off':'polite')};
pausa.onclick=()=>{auto=!auto;sosta=auto?.6:0;segna()};segna();

// ==== scena
const gl=cv.getContext('webgl2',{antialias:true,alpha:false,powerPreference:'high-performance'});
if(!gl){Z.classList.add('senza');mostra(IT);Z.classList.add('pronto');return}
const V='#version 300 es\nprecision highp float;\n',programma=(vs,fs)=>{const p=gl.createProgram();for(const[t,s]of[[gl.VERTEX_SHADER,V+vs],[gl.FRAGMENT_SHADER,V+'precision highp sampler2D;out vec4 o;\n'+fs]]){const h=gl.createShader(t);gl.shaderSource(h,s);gl.compileShader(h);if(!gl.getShaderParameter(h,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(h));gl.attachShader(p,h)}gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(p));const u={};let n=gl.getProgramParameter(p,gl.ACTIVE_UNIFORMS);while(n--){const k=gl.getActiveUniform(p,n).name.replace('[0]','');u[k]=gl.getUniformLocation(p,k)}return{p,u}};
// la sfera e' calcolata punto per punto: bordo sempre netto, a qualunque ingrandimento
const Sfera=programma(`void main(){vec2 p=vec2(gl_VertexID==1?3.:-1.,gl_VertexID==2?3.:-1.);gl_Position=vec4(p,0.,1.);}`,`
uniform sampler2D uT,uP;uniform vec2 uC;uniform float uF,uD,uLuce,uSel,uSk,uPrec,uPk,uHov;uniform mat3 uM;uniform float uA[24];
float caso(vec3 p){p=fract(p*.3183099+vec3(.71,.113,.419));p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
void main(){
 vec2 q=(gl_FragCoord.xy-uC)/uF;float l=length(q),rs=1./sqrt(uD*uD-1.),px=(l-rs)*uF;
 // spazio: alone azzurro e poche stelle, che girano con il mappamondo
 vec3 dir=uM*normalize(vec3(q,-1.));vec3 g=dir*62.,id=floor(g);float h=caso(id);
 vec3 c=vec3(.0196,.0588,.1333)*(.62+.38*exp(-l*l*3.));
 if(h>.988){float d=length(fract(g)-.5);c+=vec3(.55,.72,1.)*smoothstep(.16,.02,d)*(h-.988)*46.;}
 float e=max(0.,(l-rs)/rs),lato=.45+.55*clamp(dot(q/max(l,1e-4),normalize(vec2(-.55,.6)))*.5+.62,0.,1.);
 c+=vec3(.12,.42,.86)*(.62*exp(-e*15.)+.20*exp(-e*4.2))*lato*uLuce;
 float dentro=clamp(.5-px,0.,1.);
 if(dentro>0.){
  float a=dot(q,q)+1.,s=(uD-sqrt(max(0.,uD*uD-a*(uD*uD-1.))))/a;vec3 n=normalize(vec3(s*q,uD-s)),w=uM*n;
  vec2 uv=vec2(atan(w.x,w.z)/6.2831853+.5,.5-asin(clamp(w.y,-1.,1.))/3.14159265);
  vec2 gx=dFdx(uv),gy=dFdy(uv);gx.x=fract(gx.x+.5)-.5;gy.x=fract(gy.x+.5)-.5;vec2 m=vec2(1.,.5);
  float su=textureGrad(uT,vec2(uv.x,clamp(uv.y*.5,.0003,.4997)),gx*m,gy*m).r;vec2 ul=vec2(uv.x,.5+clamp(uv.y*.5,.0003,.4997));
  float luci=(textureGrad(uT,ul,gx*m,gy*m).r*1.5+textureGrad(uT,ul,gx*m*5.,gy*m*5.).r*1.5)*smoothstep(.055,.10,uv.y)*smoothstep(.055,.10,1.-uv.y);
  // quale paese c'e' in questo punto: quattro letture, sfumate a mano
  ivec2 sz=textureSize(uP,0);vec2 t=uv*vec2(sz)-.5;ivec2 i=ivec2(floor(t));vec2 f=t-floor(t);float terra=0.,lav=0.,sel=0.,prec=0.,hov=0.;
  for(int k=0;k<4;k++){ivec2 j=ivec2(k&1,k>>1);float v=texelFetch(uP,ivec2((i.x+j.x+sz.x)%sz.x,clamp(i.y+j.y,0,sz.y-1)),0).r*255.;float p=(j.x==1?f.x:1.-f.x)*(j.y==1?f.y:1.-f.y);
   if(v>5.)terra+=p;if(v>15.){int z=int((v-20.)/8.+.5);lav+=p*uA[z];if(z==int(uSel))sel+=p;if(z==int(uPrec))prec+=p;if(z==int(uHov))hov+=p;}}
  float tx=max(length(gx),length(gy))*float(sz.x),bw=clamp(tx*.5,.06,.5);
  terra=smoothstep(.5-bw,.5+bw,terra);sel=smoothstep(.5-bw,.5+bw,sel)*uSk;prec=smoothstep(.5-bw,.5+bw,prec)*uPk;hov=smoothstep(.5-bw,.5+bw,hov);
  vec3 T=vec3(.04,.095,.2)+vec3(.17,.33,.42)*su,S=vec3(.016,.05,.115)+vec3(.02,.07,.13)*su,k=mix(S,T,terra);
  k+=luci*vec3(1.,.80,.50);
  float d=max(dot(n,normalize(vec3(-.5,.55,.68))),0.),r=1.-max(dot(n,normalize(vec3(-q,1.))),0.);
  k*=.60+.78*d;k=mix(k,k*1.16+vec3(.03,.14,.24),lav*.8);float acc=max(max(sel,prec),hov*.62);k=mix(k,k*1.1+vec3(.07,.28,.46),acc);
  k+=vec3(.16,.5,.95)*pow(r,3.2)*(.35+.9*d);
  c=mix(c,k*uLuce+c*(1.-uLuce),dentro);
 }
 c+=(caso(vec3(gl_FragCoord.xy,1.))-.5)/255.;o=vec4(c,1.);
}`);
// linee con spessore in pixel: confini dei paesi e collegamenti da Ferrara
const Linea=programma(`layout(location=0)in vec3 a;layout(location=1)in vec3 b;layout(location=2)in vec3 k;uniform mat3 uV;uniform vec2 uC,uR;uniform float uF,uD,uW;out float vL,vT,vK,vV;
float vede(vec3 v){vec3 d=v-vec3(0.,0.,uD);float L=length(d);vec3 u=d/L;float t=uD*-u.z,q=uD*uD-t*t;return max(smoothstep(-.03,.03,t-L),smoothstep(.985,1.012,q));}
void main(){int i=gl_VertexID;float e=(i==1||i==2||i==4)?1.:0.,s=(i==2||i==4||i==5)?1.:-1.;vec3 A=uV*a,B=uV*b;vec2 p=A.xy/(uD-A.z)*uF,q=B.xy/(uD-B.z)*uF,d=q-p;float l=length(d);d=l>1e-4?d/l:vec2(1.,0.);
 vec2 r=mix(p,q,e)+d*(e*2.-1.)*.5+vec2(-d.y,d.x)*s*(uW*.5+1.);gl_Position=vec4((r+uC)/uR*2.-1.,0.,1.);vL=s*(uW*.5+1.);vT=mix(k.x,k.y,e);vK=k.z;vV=vede(e>.5?B:A);}`,`
in float vL,vT,vK,vV;uniform float uW,uTempo,uArco,uSel,uAlfa;uniform vec3 uCol;uniform float uA[24];
void main(){float a=smoothstep(uW*.5+1.,uW*.5-.2,abs(vL))*vV;vec3 c=uCol;
 if(uArco>.5){int k=int(vK+.5);float p=uA[k];if(vT>p)discard;float mio=abs(vK-uSel)<.5?1.:0.;float s=fract(uTempo*.2+vK*.377)*1.5-.1,d=s-vT,coda=d>0.?exp(-d*13.):exp(d*90.);float punta=exp(-abs(p-vT)*46.)*step(p,.999);
  a*=(.26+.5*mio+.95*coda*step(.999,p)+1.2*punta)*smoothstep(0.,.05,vT+.02);c=mix(c,vec3(1.),clamp(coda*.75+punta,0.,1.));}
 else a*=uAlfa;
 o=vec4(c*a,a);}`);
const Punto=programma(`layout(location=0)in vec4 a;uniform mat3 uV;uniform vec2 uC,uR;uniform float uF,uD,uDpr,uSel;uniform float uA[24];out float vA,vK;
void main(){vec3 v=uV*a.xyz;float z=uD-v.z;vec2 p=v.xy/z*uF+uC;gl_Position=vec4(p/uR*2.-1.,0.,1.);float vis=smoothstep(1./uD-.01,1./uD+.05,v.z/length(v));int k=int(a.w);float mio=k<24&&float(k)==uSel?1.:0.;vK=k<24?0.:1.;vA=vis*(k<24?smoothstep(.9,1.,uA[k]):1.);
 gl_PointSize=(k<24?mix(k==11?7.:11.,k==11?9.:20.,mio):92.)*uDpr;}`,`
in float vA,vK;uniform float uTempo;void main(){float d=length(gl_PointCoord-.5)*2.;float a;if(vK<.5)a=pow(max(0.,1.-d),2.2)*.8+smoothstep(.36,.2,d);else{float f=fract(uTempo*.42),g=fract(uTempo*.42+.5);a=smoothstep(.05,0.,abs(d-f*.94))*(1.-f)*.9+smoothstep(.05,0.,abs(d-g*.94))*(1.-g)*.9+smoothstep(.13,.07,d)+pow(max(0.,1.-d*2.4),2.)*.7;}
 a=min(1.,a)*vA;o=vec4(mix(vec3(.41,.78,1.),vec3(1.),a*.75)*a,a);}`);
const rettangolo=(D,n)=>{const v=gl.createVertexArray(),b=gl.createBuffer();gl.bindVertexArray(v);gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(D),gl.STATIC_DRAW);let o=0;const T=n.reduce((x,y)=>x+y)*4;n.forEach((s,i)=>{gl.enableVertexAttribArray(i);gl.vertexAttribPointer(i,s,gl.FLOAT,false,T,o);o+=s*4});return{v,b,T,n}};
// archi: dal centro di Ferrara a ogni paese, piu' alti quanto piu' lontani
const A0=xyz(...FE),AR=[];PAESI.forEach((p,k)=>{if(k===IT)return;const B=xyz(p[3],p[4]),w=Math.acos(G.dot(A0,B)),h=.05+w*.16,n=Math.max(18,Math.round(w*44)),P=t=>{const s=Math.sin(w),x=Math.sin((1-t)*w)/s,y=Math.sin(t*w)/s,r=1.002+h*Math.sin(Math.PI*t)**.9;return A0.map((c,i)=>(c*x+B[i]*y)*r)};for(let i=0;i<n;i++)AR.push(...P(i/n),...P((i+1)/n),i/n,(i+1)/n,k)});
const archi=rettangolo(AR,[3,3,3]);gl.vertexAttribDivisor(0,1);gl.vertexAttribDivisor(1,1);gl.vertexAttribDivisor(2,1);
const PU=[];PAESI.forEach((p,k)=>{PU.push(...xyz(p[3],p[4],1.002),k);for(let i=0;i<p[6].length;i+=2)PU.push(...xyz(p[6][i],p[6][i+1],1.002),k)});PU.push(...xyz(...FE,1.003),30);
const punti=rettangolo(PU,[4]),vuoto=gl.createVertexArray();let conf=null,intervalli=[];
// aperto con un doppio clic, senza server, il browser non lascia leggere le mappe: arrivano da js/mondo-locale.js, che sta solo nella versione da scaricare
const LOC=location.protocol==='file:'?new Promise((ok,no)=>{const s=el('script');s.src='js/mondo-locale.js';s.onload=()=>ok(window.MONDO_LOCALE);s.onerror=no;document.head.append(s)}):null;
(LOC?LOC.then(m=>m.confini):fetch('img/mondo/confini.json').then(r=>r.json())).then(J=>{const D=[];let n=0;J.forEach((R,k)=>{const da=n;for(const r of R){let x=0,y=0,p=null;for(let i=0;i<r.length;i+=2){x+=r[i];y+=r[i+1];const q=xyz(y/100,x/100,1.0006);if(p){D.push(...p,...q,0,0,k);n++}p=q}}intervalli.push([da,n-da])});conf=rettangolo(D,[3,3,3]);for(const i of[0,1,2])gl.vertexAttribDivisor(i,1);conf.tot=n}).catch(()=>{});

// ==== mappe: prima una piccola, subito; poi quella nitida
const Mx=gl.getParameter(gl.MAX_TEXTURE_SIZE),an=gl.getExtension('EXT_texture_filter_anisotropic'),leggera=navigator.connection&&navigator.connection.saveData;
const immagine=u=>(LOC?LOC.then(m=>m[u]):Promise.resolve(u)).then(v=>new Promise((ok,no)=>{const i=new Image;i.decoding='async';i.onload=()=>(i.decode?i.decode().catch(()=>{}):Promise.resolve()).then(()=>ok(i));i.onerror=no;i.src=v}));
const tex=(i,mip)=>{const t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);gl.pixelStorei(gl.UNPACK_COLORSPACE_CONVERSION_WEBGL,gl.NONE);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,false);gl.texImage2D(gl.TEXTURE_2D,0,gl.R8,gl.RED,gl.UNSIGNED_BYTE,i);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.REPEAT);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
 if(mip){gl.generateMipmap(gl.TEXTURE_2D);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);an&&gl.texParameterf(gl.TEXTURE_2D,an.TEXTURE_MAX_ANISOTROPY_EXT,4)}else for(const f of[gl.TEXTURE_MIN_FILTER,gl.TEXTURE_MAG_FILTER])gl.texParameteri(gl.TEXTURE_2D,f,gl.NEAREST);return t};
let tT=null,tP=null,mappa=null,arrivata=0;const terra=w=>immagine(`img/mondo/terra-${w}.webp`).then(i=>{if(w<arrivata)return;arrivata=w;const v=tT;tT=tex(i,true);v&&gl.deleteTexture(v)});
Promise.all([terra(512),immagine('img/mondo/paesi.webp').then(i=>{tP=tex(i,false);
 // copia ridotta per sapere quale paese si tocca
 const w=2048,h=1024,c=el('canvas');c.width=w;c.height=h;const x=c.getContext('2d',{willReadFrequently:true});x.imageSmoothingEnabled=false;x.drawImage(i,0,0,w,h);const d=x.getImageData(0,0,w,h).data;mappa=new Uint8Array(w*h);for(let k=0;k<mappa.length;k++)mappa[k]=d[k*4];c.width=0})]).then(()=>{avvio=0;Z.classList.add('pronto');terra(Math.min(2048,Mx)).catch(()=>{}).then(()=>{if(Mx>=4096&&!leggera)setTimeout(()=>terra(4096).catch(()=>{}),innerWidth<760?5200:600)})}).catch(()=>{Z.classList.add('senza','pronto')});

// ==== regia dell'apertura: 1,3 s fermi sull'Italia, 2,6 s di allontanamento, poi si gira
const FERMO=1.3,VIA=2.8,BASE=4.4;let avvio=-1,t=0,volo=null,S={lon:12.4,lat:42.2,d:2.36},vl=0,dito=null,punte=new Map,sopra=-1,prec=-1,pk=0,sk=1,zoom=1,W=1,H=1,F=1,cx=0,cy=0,dpr=1,meta=2,lenti=0;
const accesi=new Float32Array(24),ordine=PAESI.map((p,k)=>({k,w:Math.acos(G.dot(A0,xyz(p[3],p[4])))})).sort((a,b)=>a.w-b.w);
function vai(i,durata){if(i===sel&&volo===null&&Math.abs(S.lat-PAESI[i][3])<3)return;const p=PAESI[i],lat=i===IT?42.3:p[3]*.93,lon=i===IT?12.4:p[4],D=p[5]*(W<H?1.06:1);let dl=((lon-S.lon)%360+540)%360-180;const arco=Math.hypot(dl*Math.cos((lat+S.lat)/2*RAD),lat-S.lat);
 volo={da:{...S},dl,lat,d:D,t:0,dur:durata||cl(1.5+arco/70,1.6,2.9),su:cl(arco/55,0,1.5)};prec=sel;pk=1;sk=0;mostra(i);Z.classList.add('visto');vl=0;sosta=5.4;if(avvio>=0&&avvio<FERMO+VIA)avvio=FERMO+VIA+1}
function prossimo(){vai(GIRO[(GIRO.indexOf(sel)+1)%GIRO.length])}
mostra(IT);

// su telefono e tablet il paese scelto sta a meta' tra il testo in alto e la scheda in basso, qualunque sia lo schermo
let nota='',quota=.51,cima=0,fianco=0;const T1=$('.m-titolo'),T2=$('.m-testo');document.fonts&&document.fonts.ready.then(()=>nota='');
function centro(w,h){if(nota===w+'x'+h)return;nota=w+'x'+h;cima=T1.offsetTop+T1.offsetHeight;fianco=T1.offsetLeft+T1.offsetWidth;const e=getComputedStyle(T2).display==='none'?T1:T2;quota=w<1100?cl((e.offsetTop+e.offsetHeight+h-258)/2/h-.012,.39,.5):.51}
function misura(){const r=cv.getBoundingClientRect();dpr=Math.min(devicePixelRatio||1,meta);W=Math.max(1,Math.round(r.width*dpr));H=Math.max(1,Math.round(r.height*dpr));if(cv.width!==W||cv.height!==H){cv.width=W;cv.height=H}const w=r.width,h=r.height,R0=Math.min(h*.425,w*(w<760?.575:.45));F=R0*dpr*Math.sqrt(BASE*BASE-1);cx=W/2;centro(w,h);cy=H*(1-quota)}
const assi=()=>{const b=xyz(S.lat,S.lon),r=G.norm(G.cross([0,1,0],b)),u=G.cross(b,r);return[r,u,b]};
const mat=(gl,u,m,A,tras)=>gl.uniformMatrix3fv(u,false,tras?[A[0][0],A[1][0],A[2][0],A[0][1],A[1][1],A[2][1],A[0][2],A[1][2],A[2][2]]:[...A[0],...A[1],...A[2]]);
// da un punto dello schermo al paese che c'e' sotto
function sotto(x,y){if(!mappa)return -1;const r=cv.getBoundingClientRect(),q=[((x-r.left)*dpr-cx)/F,((r.height-(y-r.top))*dpr-cy)/F],a=q[0]*q[0]+q[1]*q[1]+1,D=S.d,e=D*D-a*(D*D-1);if(e<0)return -1;const s=(D-Math.sqrt(e))/a,n=[s*q[0],s*q[1],D-s],A=assi(),w=[0,1,2].map(i=>A[0][i]*n[0]+A[1][i]*n[1]+A[2][i]*n[2]);
 const X=(Math.atan2(w[0],w[2])/DUEPI+.5)*2048,Y=(.5-Math.asin(cl(w[1],-1,1))/Math.PI)*1024;for(const g of[0,2,4,7])for(let k=0;k<(g?8:1);k++){const i=(Math.floor(X+Math.cos(k*.785)*g)+2048)%2048,j=cl(Math.floor(Y+Math.sin(k*.785)*g),0,1023),v=mappa[j*2048+i];if(v>15)return Math.round((v-20)/8)}return -1}

let orologio=0;
function quadro(){if(!tT||!tP)return;const adesso=performance.now(),dt=orologio?Math.min(.12,(adesso-orologio)/1000):.016;orologio=adesso;t+=dt;avvio+=dt;misura();
 // schermi lenti: si abbassa la definizione, non la fluidita'
 if(avvio>1&&dt>.045){if(++lenti>24&&meta>1){meta=Math.max(1,meta-.5);lenti=0}}else lenti=Math.max(0,lenti-.5);
 const f=calmo?1:cl((avvio-FERMO)/VIA),aperto=f>=1;
 if(calmo&&avvio<=dt*2){S.d=BASE;volo=null}
 if(!aperto&&!volo){const e=dolce(f);S.d=2.36-.06*cl(avvio/FERMO)+(BASE-2.3)*e;S.lat=42.2-2*e;S.lon=12.4}
 ordine.forEach(({k},j)=>accesi[k]=k===IT?1:calmo||avvio>FERMO+VIA+1?1:cl((avvio-FERMO-.15-j*.075)/.95));
 const quanti=ordine.filter(({k})=>accesi[k]>=1);N2.textContent=quanti.length;NP.textContent=quanti.length===1?'paese':'paesi';N1.textContent=quanti.reduce((s,{k})=>s+PAESI[k][1],0);if(avvio>FERMO+1.2)Z.classList.add('aperto');
 if(volo){volo.t+=dt;const k=Math.min(1,volo.t/volo.dur),e=dolce(k);S.lon=volo.da.lon+volo.dl*e;S.lat=volo.da.lat+(volo.lat-volo.da.lat)*e;S.d=volo.da.d+(volo.d-volo.da.d)*e+volo.su*Math.sin(Math.PI*e);if(k>=1)volo=null}
 else if(!dito&&aperto){if(Math.abs(vl)>.4){S.lon+=vl*dt;vl*=Math.exp(-dt*2.2)}else if(!calmo)S.lon+=(auto&&sel===IT&&avvio<FERMO+VIA+4.4?-7.5*cl((avvio-FERMO-VIA)/1.2):auto?-.9:-1.6)*dt;
  if(auto&&!document.hidden){if(avvio<FERMO+VIA+3.4&&sel===IT)sosta=.0001;else if((sosta-=dt)<=0)prossimo()}}
 sk=Math.min(1,sk+dt*1.6);pk=Math.max(0,pk-dt*1.6);
 const A=assi(),R=[W,H];gl.viewport(0,0,W,H);gl.disable(gl.DEPTH_TEST);gl.disable(gl.BLEND);
 gl.useProgram(Sfera.p);let u=Sfera.u;gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,tT);gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,tP);gl.uniform1i(u.uT,0);gl.uniform1i(u.uP,1);gl.uniform2f(u.uC,cx,cy);gl.uniform1f(u.uF,F);gl.uniform1f(u.uD,S.d);gl.uniform1f(u.uLuce,calmo?1:cl(avvio/.7));gl.uniform1f(u.uSel,sel);gl.uniform1f(u.uSk,sk);gl.uniform1f(u.uPrec,prec);gl.uniform1f(u.uPk,pk);gl.uniform1f(u.uHov,sopra);mat(gl,u.uM,0,A,false);gl.uniform1fv(u.uA,accesi);gl.bindVertexArray(vuoto);gl.drawArrays(gl.TRIANGLES,0,3);
 gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);
 gl.useProgram(Linea.p);u=Linea.u;mat(gl,u.uV,0,A,true);gl.uniform2f(u.uC,cx,cy);gl.uniform2f(u.uR,...R);gl.uniform1f(u.uF,F);gl.uniform1f(u.uD,S.d);gl.uniform1f(u.uTempo,t);gl.uniform1f(u.uSel,sel);gl.uniform1fv(u.uA,accesi);
 if(conf){const riga=(da,n,w,c,a)=>{if(!n)return;gl.bindVertexArray(conf.v);gl.bindBuffer(gl.ARRAY_BUFFER,conf.b);for(let i=0;i<3;i++)gl.vertexAttribPointer(i,3,gl.FLOAT,false,36,da*36+i*12);gl.uniform1f(u.uArco,0);gl.uniform1f(u.uW,w*dpr);gl.uniform3f(u.uCol,...c);gl.uniform1f(u.uAlfa,a);gl.drawArraysInstanced(gl.TRIANGLES,0,6,n)};
  riga(0,conf.tot,.8,[.41,.78,1],.40);if(prec>=0&&pk>0)riga(...intervalli[prec],1.5,[1,1,1],pk*.9);riga(...intervalli[sel],1.5,[1,1,1],sk*.95)}
 gl.bindVertexArray(archi.v);gl.uniform1f(u.uArco,1);gl.uniform1f(u.uW,1.5*dpr);gl.uniform3f(u.uCol,.41,.78,1);gl.drawArraysInstanced(gl.TRIANGLES,0,6,AR.length/9);
 gl.useProgram(Punto.p);u=Punto.u;mat(gl,u.uV,0,A,true);gl.uniform2f(u.uC,cx,cy);gl.uniform2f(u.uR,...R);gl.uniform1f(u.uF,F);gl.uniform1f(u.uD,S.d);gl.uniform1f(u.uDpr,dpr);gl.uniform1f(u.uSel,sel);gl.uniform1f(u.uTempo,t);gl.uniform1fv(u.uA,accesi);gl.bindVertexArray(punti.v);gl.drawArrays(gl.POINTS,0,PU.length/4);gl.bindVertexArray(null);
 // nomi
 const dove=(la,lo)=>{const w=xyz(la,lo),v=[G.dot(A[0],w),G.dot(A[1],w),G.dot(A[2],w)],z=S.d-v[2];return[(v[0]/z*F+cx)/dpr,(H-(v[1]/z*F+cy))/dpr,v[2]>1/S.d+.05]},metti=(e,p,si)=>{e.style.opacity=si&&p[2]?1:0;if(si&&p[2])e.style.transform=`translate(${p[0].toFixed(1)}px,${p[1].toFixed(1)}px)`};
 const libero=p=>W/dpr>=1100||p[1]-52>cima||p[0]+12>fianco,a=dove(...FE),b=dove(PAESI[sel][3],PAESI[sel][4]);metti(nome,b,sel!==IT&&sk>.35&&libero(b));metti(ferrara,a,libero(a)&&(sel===IT||(a[1]>(W/dpr<760?270:150)&&(Math.abs(a[1]-b[1])>40||Math.abs(a[0]-b[0])>130))))}
disegna(cv,quadro);

// ==== mano: si trascina, si pizzica per ingrandire, si tocca un paese
cv.addEventListener('pointerdown',e=>{punte.set(e.pointerId,[e.clientX,e.clientY]);if(punte.size===2){const[a,b]=[...punte.values()];zoom={l:Math.hypot(a[0]-b[0],a[1]-b[1]),d:S.d};return}dito={x:e.clientX,y:e.clientY,x0:e.clientX,y0:e.clientY,t:performance.now(),mosso:false};vl=0});
cv.addEventListener('pointermove',e=>{if(punte.has(e.pointerId))punte.set(e.pointerId,[e.clientX,e.clientY]);
 if(punte.size===2){const[a,b]=[...punte.values()],l=Math.hypot(a[0]-b[0],a[1]-b[1]);volo=null;S.d=cl(1+(zoom.d-1)*zoom.l/Math.max(20,l),1.9,5.4);return}
 if(!dito){if(e.pointerType==='mouse'){const k=sotto(e.clientX,e.clientY),r=cv.getBoundingClientRect();if(k!==sopra){sopra=k;cv.style.cursor=k>=0?'pointer':'grab';if(k>=0)indica.textContent=`${PAESI[k][0]}, ${PAESI[k][1]===1?'1 lavoro':PAESI[k][1]+' lavori'}`}indica.style.opacity=k>=0&&k!==sel?1:0;indica.style.transform=`translate(${e.clientX-r.left}px,${e.clientY-r.top}px)`}return}
 const dx=e.clientX-dito.x,dy=e.clientY-dito.y;if(!dito.mosso&&Math.hypot(e.clientX-dito.x0,e.clientY-dito.y0)>6){dito.mosso=true;volo=null;cv.setPointerCapture(e.pointerId);cv.style.cursor='grabbing';indica.style.opacity=0;if(avvio<FERMO+VIA)avvio=FERMO+VIA+1}
 if(!dito.mosso)return;const g=dpr*(S.d-1)/F/RAD,o=performance.now();S.lon-=dx*g/Math.max(.4,Math.cos(S.lat*RAD));S.lat=cl(S.lat+dy*g,-60,78);vl=.5*vl-.5*dx*g/Math.max(.008,(o-dito.t)/1000);dito.x=e.clientX;dito.y=e.clientY;dito.t=o});
const lascia=e=>{punte.delete(e.pointerId);if(!dito)return;const d=dito;dito=null;cv.style.cursor='grab';if(d.mosso){vl=performance.now()-d.t>90?0:cl(vl,-140,140);sosta=Math.max(sosta,5);return}if(e.type==='pointerup'){const k=sotto(e.clientX,e.clientY);if(k>=0){auto=false;segna();vai(k)}}};
cv.addEventListener('pointerup',lascia);cv.addEventListener('pointercancel',lascia);cv.addEventListener('pointerleave',()=>{sopra=-1;indica.style.opacity=0});
$$('[data-zoom]').forEach(b=>b.onclick=()=>{const d=cl(S.d*(b.dataset.zoom==='piu'?.8:1.25),1.9,5.6);volo={da:{...S},dl:0,lat:S.lat,d,t:0,dur:.5,su:0};sosta=Math.max(sosta,6)});
cv.addEventListener('webglcontextlost',e=>{e.preventDefault();Z.classList.add('senza')});
window.MONDO={vai:n=>vai(PAESI.findIndex(p=>p[0]===n)),stato:S};
})();
