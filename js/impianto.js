// L'impianto che si accende: tutta la geometria è generata qui, nessun modello esterno.
(()=>{
const cv=document.getElementById('impianto');if(!cv)return;const gl=G.ctx(cv,{alpha:false});if(!gl){document.documentElement.classList.add('no-gl');return}
const C=[];const X0=-24,X1=172;
const ph=(x,z)=>G.clamp((x-X0)/(X1-X0))*.94+Math.min(.05,Math.abs(z)*.0009);
const {T,L,P,rnd,tri,quad,ln,lamp,box,cyl,dome,pipe,lattice,platform,frame}=Kit(p=>[ph(p[0],p[2])]);
// terreno
for(let i=-6;i<=26;i++)ln([i*10,0,-110],[i*10,0,80]);for(let j=-11;j<=8;j++)for(let i=-6;i<26;i++)ln([i*10,0,j*10],[i*10+10,0,j*10]);
quad([-1600,-.12,-1600],[-1600,-.12,1600],[1700,-.12,1600],[1700,-.12,-1600]);
// rack con passerelle
for(let x=-4;x<=156;x+=8){for(const z of[-4,4]){box(x-.25,0,z-.25,.5,11.4,.5)}for(const y of[5,7.4,11])box(x-.2,y,-4,.4,.4,8);ln([x,5,-4],[x,11,4]);if((x+4)%16==0){lamp(x,12.3,4,1.1);lamp(x,12.3,-4,.9)}}
[[-3,.42],[-1.9,.3],[-.9,.3],[.4,.5],[1.9,.35],[3,.3]].forEach(([z,r])=>{pipe(-8,160,5.4+r,z,r)});[[-2.6,.5],[-.6,.36],[1,.36],[2.7,.5]].forEach(([z,r])=>pipe(-8,160,11.4+r,z,r));
for(const zc of[-2.2,1.6]){for(const e of[-.9,.9]){for(let x=-20;x<158;x+=8){quad([x,7.8,zc+e],[x,8.3,zc+e],[x+8,8.3,zc+e],[x+8,7.8,zc+e]);ln([x,8.3,zc+e],[x+8,8.3,zc+e]);ln([x,7.8,zc+e],[x+8,7.8,zc+e])}}for(let x=-20;x<158;x+=1)ln([x,7.85,zc-.9],[x,7.85,zc+.9])}
// sottostazione
for(const x of[-34,-24]){box(x,0,-16,6,4.4,5);box(x+.8,4.4,-15,4.4,1.2,3);for(let i=0;i<3;i++){cyl(x+1.3+i*1.7,5.6,-13.5,.26,2.6,8,[0,.2,.4,.6,.8,1],0);cyl(x+1.3+i*1.7,8.2,-13.5,.1,.5,6,[1],0)}for(let i=0;i<7;i++)box(x+6,0.6,-15.6+i*.65,1.1,3.2,.25);lamp(x+3,7,-10,1)}
for(const x of[-38,-14])for(const z of[-22,-6])lattice(x,z,2.4,17,7,.5);for(const z of[-22,-6]){for(let i=0;i<8;i++){const a=-38+i*3,b=a+3;ln([a,17,z],[b,17,z]);ln([a,15.6,z],[b,15.6,z]);ln([a,15.6,z],[b,17,z])}for(let i=0;i<3;i++)cyl(-34+i*8,13,z,.25,2.6,8,[0,.25,.5,.75,1],0)}
for(let i=0;i<3;i++)for(let k=0;k<10;k++){const a=k/10,b=(k+1)/10,y=t=>13-3*4*t*(1-t)*.6;ln([-34+i*8,y(a),-22+16*a],[-34+i*8,y(b),-22+16*b])}
box(-20,0,8,14,5,9);for(let i=0;i<5;i++)lamp(-18.5+i*2.8,3.2,17.2,.6);
// serbatoi
[[14,-38,9,12],[38,-42,11,13],[64,-46,9,12],[20,-68,12,13],[50,-74,12,13],[82,-72,12,14]].forEach(([x,z,r,h])=>{cyl(x,0,z,r,h,32,[0,.33,.66,1],8);dome(x,h,z,r,1.8,32,2);for(let i=0;i<18;i++){const a=i/18*2.4+.4,b=(i+1)/18*2.4+.4;ln([x+Math.cos(a)*r*1.03,h*i/18,z+Math.sin(a)*r*1.03],[x+Math.cos(b)*r*1.03,h*(i+1)/18,z+Math.sin(b)*r*1.03])}lamp(x,h+3,z+r*.8,1.3);lamp(x+r*.7,h+2,z+r*.7,.8)});
[[22,28,7],[42,30,7],[62,28,7]].forEach(([x,z,r])=>{dome(x,r+3,z,r,r,24,6,-Math.PI/2);for(let i=0;i<8;i++){const a=i/8*6.2832;box(x+Math.cos(a)*r*.92-.2,0,z+Math.sin(a)*r*.92-.2,.4,r+3,.4)}cyl(x,2*r+3,z,1.6,.4,12,[1],0);lamp(x,2*r+5,z,1.2);lamp(x+r,4,z,.9)});
// colonne di processo
[[72,-15,2.4,34],[81,-18,1.7,44],[89,-14,2.8,28],[97,-19,1.5,38]].forEach(([x,z,r,h])=>{cyl(x,0,z,r*1.25,2,20,[0,1],0);cyl(x,2,z,r,h,20,[0,.12,.3,.5,.68,.86,1],4);dome(x,h+2,z,r,r*.7,20,3);for(let y=9;y<h;y+=8.5)platform(x,y,z,r+1.7);for(let y=2;y<h;y+=.9)ln([x+r+.3,y,z-.4],[x+r+.3,y,z+.4]);ln([x+r+.3,0,z-.4],[x+r+.3,h,z-.4]);ln([x+r+.3,0,z+.4],[x+r+.3,h,z+.4]);cyl(x-r-1,4,z+1,.35,h-3,8,[1],2);lamp(x,h+4,z,1.5,1)});
cyl(110,0,-30,3.4,64,24,[0,.2,.4,.6,.72,.8,.88,.96,1],6,2);lamp(110,65,-30,2.2,1);lamp(112.6,44,-28,1.4,1);
box(102,0,-38,14,14,12);for(let i=0;i<6;i++)cyl(104+i*2,14,-32,.5,5,8,[0,1],0);
// struttura aperta
frame(80,12,28,14,4,6.2,5);cyl(88,24.8,19,2.4,10,16,[0,.3,.6,1],4);dome(88,34.8,19,2.4,1.6,16,2);cyl(99,24.8,19,1.8,7,16,[0,.5,1],4);
frame(116,-22,18,13,3,6,3);
// GNL
[[136,-62,17],[176,-66,17]].forEach(([x,z,r])=>{cyl(x,0,z,r,20,40,[0,.25,.5,.75,1],16);dome(x,20,z,r,7,40,5);box(x-3,27,z-3,6,3,6);lamp(x,32,z,1.8);lamp(x+r*.8,21,z+r*.6,1.1);lamp(x-r*.8,21,z+r*.6,1.1)});
lattice(196,-24,7,66,16,.25);cyl(196,0,-24,.7,70,8,[1],2);lamp(196,72,-24,5,2);
for(let i=0;i<4;i++)cyl(122+i*7,0,24,2.1,9,16,[0,.5,1],4),dome(122+i*7,9,24,2.1,1.2,16,2),lamp(122+i*7,11,26,.8);
// sala controllo
box(158,0,-9,24,7,18);box(162,7,-6,15,4,12);for(let i=0;i<7;i++){box(159.6+i*3.2,2,9,2.2,3.2,.12);lamp(160.7+i*3.2,3.6,9.4,.9)}for(let i=0;i<4;i++)lamp(157.7,3.6,-6+i*4,.8);cyl(170,11,0,.2,12,6,[1],0);lamp(170,23.5,0,1.2,1);
for(let i=0;i<46;i++){const x=-40+rnd()*230,z=(rnd()>.5?1:-1)*(46+rnd()*46);if(z<0&&x<190||z>0&&x>40)continue;const w=5+rnd()*12,h=3+rnd()*7;box(x,0,z,w,h,5+rnd()*9);lamp(x+w/2,h+1,z,.6)}
// il cavo
const path=[[-31,8.5,-13.5],[-22,8.6,-13.5],[-20,8.4,-2.2],[158,8.4,-2.2],[166,8.2,-2.2],[166,11,-2.2]],R=[];for(const[dz,r]of[[0,.17],[.36,.12],[-.36,.12]]){const pts=[];for(let i=0;i<path.length-1;i++){const n=Math.ceil(Math.hypot(...G.sub(path[i+1],path[i]))/3);for(let j=0;j<n;j++)pts.push(G.mix(path[i],path[i+1],j/n))}pts.push(path.at(-1));const f=i=>{const d=G.norm(G.sub(pts[Math.min(i+1,pts.length-1)],pts[Math.max(i-1,0)])),a=G.norm(G.cross([0,1,0],d).map((v,k)=>v+(k==0?1e-4:0))),b=G.cross(d,a);return[a,b]};
 for(let i=0;i<pts.length-1;i++){const[a0,b0]=f(i),[a1,b1]=f(i+1);for(let k=0;k<6;k++){const g=(p,a,b,t)=>{const n=a.map((v,q)=>v*Math.cos(t)+b[q]*Math.sin(t));return[...p.map((v,q)=>v+n[q]*r+(a[q]*dz)),...n,i/(pts.length-1)]};const t=k/6*6.2832,u=(k+1)/6*6.2832,A=g(pts[i],a0,b0,t),B=g(pts[i],a0,b0,u),D=g(pts[i+1],a1,b1,u),E=g(pts[i+1],a1,b1,t);E[6]=D[6]=(i+1)/(pts.length-1);C.push(...A,...B,...D,...A,...D,...E)}}if(!dz)R.push(...pts)}
const tint=`uniform float uE,uD,uFog;varying float vP,vZ;vec3 sky(){return mix(vec3(.022,.036,.075),vec3(.925,.945,.965),uD);}float lit(){return smoothstep(vP-.004,vP+.045,uE);}float fog(){return max(1.-exp(-vZ*uFog),smoothstep(230.,640.,vZ));}`;
const vs=`attribute vec3 p;attribute vec3 n;attribute float f;uniform mat4 M;varying vec3 vN;varying float vP,vZ;void main(){gl_Position=M*vec4(p,1.);vN=n;vP=f;vZ=gl_Position.w;}`;
const Ps=G.prog(gl,vs,tint+`varying vec3 vN;void main(){vec3 n=normalize(vN);float d=max(0.,dot(n,normalize(vec3(-.45,.75,.6))));float s=max(0.,dot(n,normalize(vec3(.8,.1,.5))));vec3 off=vec3(.03,.052,.11)+d*vec3(.03,.05,.095);vec3 on=vec3(.045,.085,.17)+d*vec3(.09,.15,.26)+s*vec3(.16,.09,.04);vec3 day=vec3(.70,.755,.82)+d*vec3(.29,.245,.18);vec3 c=mix(mix(off,on,lit()),day,uD);gl_FragColor=vec4(mix(c,sky(),fog()),1.);}`);
const Pl=G.prog(gl,vs.replace('attribute vec3 n;','').replace('vN=n;','vN=vec3(0.);'),tint+`void main(){float h=exp(-pow((uE-vP-.012)*38.,2.))*(1.-uD);vec3 c=mix(vec3(.20,.33,.58),vec3(.36,.56,.84),lit());c+=h*vec3(.45,.8,1.);c=mix(c,vec3(.11,.23,.47),uD);gl_FragColor=vec4(mix(c,sky(),min(.94,fog()*1.05)),1.);}`);
const Pc=G.prog(gl,vs,tint+`varying vec3 vN;void main(){if(vP>uE)discard;float d=.6+.4*max(0.,normalize(vN).y);float h=smoothstep(uE-.05,uE,vP);vec3 c=mix(vec3(.30,.76,1.),vec3(.06,.42,.80),uD)*d+h*(1.-uD)*vec3(.4,.5,.4);gl_FragColor=vec4(mix(c,sky(),fog()*.5),1.);}`);
const Pp=G.prog(gl,`attribute vec3 p;attribute float r;attribute float k;attribute float f;uniform mat4 M;uniform float uS,uE,uD,uT;varying float vA;varying float vK;void main(){gl_Position=M*vec4(p,1.);float on=smoothstep(f,f+.02,uE);float fl=k>1.5?.8+.2*sin(uT*9.):1.;gl_PointSize=min(260.,uS*r*fl/gl_Position.w);vA=on*(1.-uD)*exp(-gl_Position.w*.0035);vK=k;}`,`varying float vA;varying float vK;void main(){float d=length(gl_PointCoord-.5)*2.;float a=pow(max(0.,1.-d),2.6)+.9*smoothstep(.16,.04,d);vec3 c=vK<.5?vec3(1.,.82,.56):vK<1.5?vec3(1.,.2,.2):vK<2.5?vec3(1.,.55,.22):vec3(.35,.78,1.);gl_FragColor=vec4(c*a*vA,0.);}`);
const Pb=G.prog(gl,`attribute vec2 p;varying vec2 v;void main(){v=p;gl_Position=vec4(p,.9999,1.);}`,`varying vec2 v;uniform float uD,uE,uH;void main(){float h=v.y*.5+.5;vec3 n=mix(vec3(.022,.036,.075)+uE*vec3(.02,.03,.06),vec3(.008,.014,.034),smoothstep(.35,1.,h))+vec3(.035,.10,.27)*exp(-max(0.,h-uH)*4.2)*smoothstep(uH-.03,uH+.01,h);vec3 d=mix(vec3(.925,.945,.965),vec3(.74,.84,.94),smoothstep(uH-.01,uH+.3,h));gl_FragColor=vec4(mix(n,d,uD),1.);}`);
const bT=G.buffer(gl,T),bL=G.buffer(gl,L),bP=G.buffer(gl,P),bC=G.buffer(gl,C),bB=G.buffer(gl,[-1,-1,3,-1,-1,3]),bH=G.buffer(gl,[0,0,0]);
const K=[[0,[-58,15,62],[34,15,-8]],[.14,[-46,13,24],[-18,7,-10]],[.3,[2,13.5,17],[40,7,-6]],[.46,[50,12.5,13],[92,13,-10]],[.6,[82,31,46],[98,12,-4]],[.74,[134,16,34],[172,8,-6]],[.86,[214,44,70],[118,8,-18]],[1,[250,78,118],[86,4,-22]]];
const cam=(t,w)=>{let i=0;while(i<K.length-2&&t>K[i+1][0])i++;const a=K[i],b=K[i+1],f=G.ss(0,1,(t-a[0])/(b[0]-a[0]));return G.mix(a[w],b[w],f)};
const S={p:0,e:0,d:0,mx:0,my:0};let cur=0,sx=0,sy=0;window.IMPIANTO=S;S.vai=v=>cur=v;
S.draw=(t,target,dt=.016)=>{cur+=(target-cur)*(G.calm?1:1-Math.exp(-dt*5.6));if(Math.abs(target-cur)<1e-4)cur=target;sx+=(S.mx-sx)*.05;sy+=(S.my-sy)*.05;const intro=G.calm?1:G.ss(0,2.2,t);S.p=cur;S.e=G.clamp(cur/.8)*1.02+(cur<.02?.0:0)+.05*intro*(1-G.clamp(cur*8));S.e=Math.max(S.e,.05*intro);S.d=G.ss(.8,.93,cur);
 const[w,h,dpr]=G.size(cv,gl,innerWidth<760?1.75:2),asp=w/h,port=asp<1;const e=cam(cur,1),c=cam(cur,2);const drift=G.calm?0:Math.sin(t*.22)*1.1;e[0]+=sx*3+drift;e[1]+=sy*-2;
 if(port){const q=1-G.ss(.03,.13,cur);[-52,11,40].forEach((x,i)=>e[i]+=(x-e[i])*q);[-14,-7,-10].forEach((x,i)=>c[i]+=(x-c[i])*q);const v=G.sub(e,c);const z=1.1-.36*G.ss(.62,1,cur);for(let i=0;i<3;i++)e[i]=c[i]+v[i]*z}
 const M=G.mul(G.persp(port?1.08:.78,asp,.5,2600,port?0:-.22*(1-G.ss(.05,.12,cur)),port?.26-.5*G.ss(.6,1,cur):0),G.look(e,c));
 gl.disable(gl.DEPTH_TEST);gl.depthMask(false);gl.disable(gl.BLEND);G.draw(gl,Pb,bB,{p:2},3,gl.TRIANGLES,u=>{gl.uniform1f(u.uD,S.d);gl.uniform1f(u.uE,S.e);gl.uniform1f(u.uH,G.project(M,[e[0]+(c[0]-e[0])*50,e[1]-(e[1]*.05),e[2]+(c[2]-e[2])*50])[1]*.5+.5)});gl.enable(gl.DEPTH_TEST);gl.depthMask(true);gl.clear(gl.DEPTH_BUFFER_BIT);
 const set=u=>{gl.uniformMatrix4fv(u.M,false,M);gl.uniform1f(u.uE,S.e);gl.uniform1f(u.uD,S.d);if(u.uFog)gl.uniform1f(u.uFog,.0034-.0004*S.d);if(u.uS)gl.uniform1f(u.uS,h*1.9);if(u.uT)gl.uniform1f(u.uT,t)};
 gl.enable(gl.POLYGON_OFFSET_FILL);gl.polygonOffset(1.5,2);G.draw(gl,Ps,bT,{p:3,n:3,f:1},T.length/7,gl.TRIANGLES,set);gl.disable(gl.POLYGON_OFFSET_FILL);
 G.draw(gl,Pl,bL,{p:3,f:1},L.length/4,gl.LINES,set);G.draw(gl,Pc,bC,{p:3,n:3,f:1},C.length/7,gl.TRIANGLES,set);
 gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE);gl.depthMask(false);G.draw(gl,Pp,bP,{p:3,r:1,k:1,f:1},P.length/6,gl.POINTS,set);
 if(S.e<1&&S.d<1){const q=R[Math.round(G.clamp(S.e)*(R.length-1))];gl.bindBuffer(gl.ARRAY_BUFFER,bH);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([q[0],q[1]+.2,q[2],3.2,3,-1]),gl.DYNAMIC_DRAW);G.draw(gl,Pp,bH,{p:3,r:1,k:1,f:1},1,gl.POINTS,set)}
 gl.depthMask(true);gl.disable(gl.BLEND)};
addEventListener('pointermove',v=>{if(v.pointerType==='mouse'){S.mx=v.clientX/innerWidth*2-1;S.my=v.clientY/innerHeight*2-1}},{passive:true});
})();
