// Mattoni geometrici: scatole, cilindri, cupole, tralicci, strutture. ph(punto) restituisce gli attributi extra del vertice.
window.Kit=(ph,seed=7)=>{
const T=[],L=[],P=[];let s=seed*7919%2147483646+1;const rnd=()=>(s=(s*16807)%2147483647)/2147483647;
const tri=(a,b,c)=>{const n=G.norm(G.cross(G.sub(b,a),G.sub(c,a)));for(const p of[a,b,c])T.push(...p,...n,...ph(p))};
const quad=(a,b,c,d)=>{tri(a,b,c);tri(a,c,d)};
const ln=(a,b)=>{L.push(...a,...ph(a),...b,...ph(b))};
const lamp=(x,y,z,r=1,k=0)=>P.push(x,y,z,r,k,...ph([x,y,z]));
function box(x,y,z,w,h,d,edges=true){const a=[x,y,z],b=[x+w,y,z],c=[x+w,y,z+d],e=[x,y,z+d],u=p=>[p[0],y+h,p[2]];quad(u(a),u(e),u(c),u(b));quad(a,u(a),u(b),b);quad(b,u(b),u(c),c);quad(c,u(c),u(e),e);quad(e,u(e),u(a),a);
 if(edges)for(const[p,q]of[[a,b],[b,c],[c,e],[e,a]]){ln(p,q);ln(u(p),u(q));ln(p,u(p))}}
function cyl(x,y,z,r,h,n=20,rings=[0,1],ribs=4,r2=r){const at=(i,yy,rr)=>{const a=i/n*Math.PI*2;return[x+Math.cos(a)*rr,yy,z+Math.sin(a)*rr]};
 for(let i=0;i<n;i++){const a=at(i,y,r),b=at(i+1,y,r),c=at(i+1,y+h,r2),d=at(i,y+h,r2);quad(a,d,c,b);if(r2>.01)tri([x,y+h,z],c,d);for(const k of rings){const rr=r+(r2-r)*k;ln(at(i,y+h*k,rr*1.004),at(i+1,y+h*k,rr*1.004))}}
 for(let i=0;i<ribs;i++)ln(at(i*n/ribs,y,r*1.004),at(i*n/ribs,y+h,r2*1.004))}
function dome(x,y,z,r,hh,n=24,m=5,from=0){const at=(i,j)=>{const a=i/n*Math.PI*2,b=from+(Math.PI/2-from)*j/m;return[x+Math.cos(a)*Math.cos(b)*r,y+Math.sin(b)*hh,z+Math.sin(a)*Math.cos(b)*r]};
 for(let j=0;j<m;j++)for(let i=0;i<n;i++){const a=at(i,j),b=at(i+1,j),c=at(i+1,j+1),d=at(i,j+1);quad(a,d,c,b);ln(a,b);if(i%4==0)ln(a,d)}}
function pipe(x0,x1,y,z,r,n=6){for(let i=0;i<n;i++){const a=i/n*6.2832,b=(i+1)/n*6.2832,p=(x,t)=>[x,y+Math.sin(t)*r,z+Math.cos(t)*r];const k=8;for(let j=0;j<k;j++){const u=x0+(x1-x0)*j/k,v=x0+(x1-x0)*(j+1)/k;quad(p(u,a),p(u,b),p(v,b),p(v,a))}if(i%3==0)for(let j=0;j<k;j++)ln(p(x0+(x1-x0)*j/k,a),p(x0+(x1-x0)*(j+1)/k,a))}}
function lattice(x,z,w,h,k,top=.35){for(let i=0;i<k;i++){const f=j=>w*(1-(1-top)*j/k)/2,a=f(i),b=f(i+1),y=h*i/k,v=h*(i+1)/k;const c=[[-1,-1],[1,-1],[1,1],[-1,1]];for(let q=0;q<4;q++){const[p,r]=[c[q],c[(q+1)%4]];ln([x+p[0]*a,y,z+p[1]*a],[x+p[0]*b,v,z+p[1]*b]);ln([x+p[0]*a,y,z+p[1]*a],[x+r[0]*b,v,z+r[1]*b]);ln([x+p[0]*b,v,z+p[1]*b],[x+r[0]*b,v,z+r[1]*b])}}}
function platform(x,y,z,r){cyl(x,y,z,r,.25,16,[1],0);for(let i=0;i<16;i++){const a=i/16*6.2832,b=(i+1)/16*6.2832;ln([x+Math.cos(a)*r,y+1.3,z+Math.sin(a)*r],[x+Math.cos(b)*r,y+1.3,z+Math.sin(b)*r]);if(i%2==0)ln([x+Math.cos(a)*r,y,z+Math.sin(a)*r],[x+Math.cos(a)*r,y+1.3,z+Math.sin(a)*r])}lamp(x+r,y+1.6,z+r*.3,.9);lamp(x-r*.6,y+1.6,z+r*.8,.7)}
function frame(x,z,w,d,lv,lh,nx){for(let l=0;l<=lv;l++){const y=l*lh;for(let i=0;i<=nx;i++){const u=x+w*i/nx;if(l<lv){box(u-.2,y,z-.2,.4,lh,.4,false);box(u-.2,y,z+d-.2,.4,lh,.4,false);ln([u,y,z],[u,y+lh,z]);ln([u,y,z+d],[u,y+lh,z+d]);if(i<nx&&(i+l)%2==0){ln([u,y,z+d],[u+w/nx,y+lh,z+d]);ln([u+w/nx,y,z+d],[u,y+lh,z+d])}}if(l)ln([u,y,z],[u,y,z+d])}
 if(l){box(x,y-.3,z,w,.3,d);ln([x,y+1.2,z+d],[x+w,y+1.2,z+d]);ln([x,y+1.2,z],[x+w,y+1.2,z]);for(let i=0;i<nx;i++){lamp(x+w*(i+.5)/nx,y+2.4,z+d,.8);if(rnd()>.35){const e=1.5+rnd()*2;box(x+w*(i+.2)/nx,y,z+d*.25,e,e*.9,e)}}}}}
return{T,L,P,rnd,tri,quad,ln,lamp,box,cyl,dome,pipe,lattice,platform,frame};
};
