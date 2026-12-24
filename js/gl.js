// Mini motore WebGL condiviso: matrici, geometrie, programmi.
(()=>{
const sub=(a,b)=>[a[0]-b[0],a[1]-b[1],a[2]-b[2]],cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2],norm=a=>{const l=Math.hypot(...a)||1;return[a[0]/l,a[1]/l,a[2]/l]},mix=(a,b,t)=>a.map((v,i)=>v+(b[i]-v)*t);
const persp=(fov,asp,n,f,sx=0,sy=0)=>{const t=1/Math.tan(fov/2);return[t/asp,0,0,0,0,t,0,0,sx,sy,(f+n)/(n-f),-1,0,0,2*f*n/(n-f),0]};
const look=(e,c,u=[0,1,0])=>{const z=norm(sub(e,c)),x=norm(cross(u,z)),y=cross(z,x);return[x[0],y[0],z[0],0,x[1],y[1],z[1],0,x[2],y[2],z[2],0,-dot(x,e),-dot(y,e),-dot(z,e),1]};
const mul=(a,b)=>{const o=Array(16).fill(0);for(let c=0;c<4;c++)for(let r=0;r<4;r++)for(let k=0;k<4;k++)o[c*4+r]+=a[k*4+r]*b[c*4+k];return o};
const project=(m,p)=>{const w=m[3]*p[0]+m[7]*p[1]+m[11]*p[2]+m[15];return[(m[0]*p[0]+m[4]*p[1]+m[8]*p[2]+m[12])/w,(m[1]*p[0]+m[5]*p[1]+m[9]*p[2]+m[13])/w,w]};
function ctx(canvas,opt){return canvas.getContext('webgl',{antialias:true,alpha:true,premultipliedAlpha:true,...opt})}
function prog(gl,vs,fs){const p=gl.createProgram();for(const[t,s]of[[gl.VERTEX_SHADER,vs],[gl.FRAGMENT_SHADER,fs]]){const h=gl.createShader(t);gl.shaderSource(h,'precision highp float;\n'+s);gl.compileShader(h);if(!gl.getShaderParameter(h,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(h));gl.attachShader(p,h)}
 gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(p));const u={},a={};let n=gl.getProgramParameter(p,gl.ACTIVE_UNIFORMS);while(n--){const i=gl.getActiveUniform(p,n);u[i.name]=gl.getUniformLocation(p,i.name)}n=gl.getProgramParameter(p,gl.ACTIVE_ATTRIBUTES);while(n--){const i=gl.getActiveAttrib(p,n);a[i.name]=gl.getAttribLocation(p,i.name)}return{p,u,a}}
function buffer(gl,data){const b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(data),gl.STATIC_DRAW);return b}
// layout: {nome:dimensione,...} interlacciato
function draw(gl,P,buf,layout,count,mode,set){gl.useProgram(P.p);gl.bindBuffer(gl.ARRAY_BUFFER,buf);const st=Object.values(layout).reduce((a,b)=>a+b)*4;let o=0;const on=[];for(const k in layout){const l=P.a[k];if(l!=null&&l>=0){gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,layout[k],gl.FLOAT,false,st,o);on.push(l)}o+=layout[k]*4}set(P.u);gl.drawArrays(mode,0,count);on.forEach(l=>gl.disableVertexAttribArray(l))}
function size(canvas,gl,max=2){const d=Math.min(devicePixelRatio||1,max),w=Math.round(canvas.clientWidth*d),h=Math.round(canvas.clientHeight*d);if(canvas.width!==w||canvas.height!==h){canvas.width=w;canvas.height=h}gl.viewport(0,0,w,h);return[w,h,d]}
window.G={sub,cross,dot,norm,mix,persp,look,mul,project,ctx,prog,buffer,draw,size,calm:matchMedia('(prefers-reduced-motion: reduce)').matches,
 clamp:(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),ss:(a,b,x)=>{x=Math.min(1,Math.max(0,(x-a)/(b-a)));return x*x*(3-2*x)}};
})();
