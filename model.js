// 평화의전당 모델 v2. 단위 m. X=정문→무대, Y=위, Z=+가 A구역 쪽. 원점=정면 기둥열(1열) 중심.
function buildHall(T,tex){
const px=v=>(v-62)/24.36, pz=v=>(v-938)/24.36;      // 공식 평면도 좌표 → m
const PROS=62.4, CX=94, STAGE=1.0, WALL=22.9, CH=31; // 무대 입구선, 객석 호의 중심, 무대높이(추정), 객석 옆벽, 천장(추정)
const LV=k=>1.3+5*(k-1);                             // 층 바닥 높이(추정)
const M={},TX=tex||{},P2=Math.PI/2;
const mat=(n,c,tx,o={})=>{const t=TX[tx],m=M[n]=new T.MeshStandardMaterial(Object.assign({color:t&&!o.tint?0xffffff:c,roughness:.85,metalness:0,side:T.DoubleSide,vertexColors:true},o.p||{}));m.name=n;if(t){m.map=t.map;m.normalMap=t.normalMap;if(o.ns)m.normalScale.set(o.ns,o.ns)}m.userData.m=t?t.m:1;m.color.convertSRGBToLinear();m.emissive.convertSRGBToLinear()};
mat('stone',0xc4b8a7,'stone');mat('smooth',0xd6ccbd,'smooth');mat('rubble',0xb9ab98,'rubble');
mat('glass',0x2f6f8f,'glass',{p:{roughness:.18,metalness:.1,emissive:0x16202a}});mat('lead',0x2b2c2e,0,{p:{roughness:.6}});
mat('copper',0x7d9484,'copper');mat('roof',0x8b8a86,'plaster',{tint:1});mat('door',0x9a4f26,'redwood');mat('bronze',0x5a3b22,0,{p:{roughness:.45,metalness:.5}});
mat('cork',0xb56e2c,'cork',{p:{roughness:.55}});mat('carpet',0x9c1b2a,'carpet',{p:{roughness:1}});mat('nose',0xb9b2a4,0,{p:{roughness:.4,metalness:.5}});
mat('wood',0xb87a35,'wood',{p:{roughness:.45}});mat('redwood',0x7c3d22,'redwood',{p:{roughness:.5}});mat('gold',0xc89545,'gold',{p:{roughness:.42,metalness:.15}});mat('brass',0xd8a94e,0,{p:{roughness:.25,metalness:.85}});
mat('panel',0x74534a,'panel');mat('band',0x2a201c,'plaster',{tint:1});mat('grille',0x33363a,0);mat('plank',0xd3ad77,'plank',{p:{roughness:.38}});mat('stageback',0x5a6570,'stageback');
mat('ceil',0xa8714e,'plaster',{tint:1});mat('ivory',0xe9dcc0,'plaster',{tint:1});mat('lamp',0xfff0d0,0,{p:{emissive:0xffdfa6,emissiveIntensity:1.25}});mat('dark',0x120e0d,0);
mat('marble',0xcfc3ab,'marble',{p:{roughness:.4}});mat('tile',0xe6ddcc,'tile',{p:{roughness:.12}});mat('valance',0x5a0f18,'carpet',{tint:1});mat('screen',0xb9bcc0,'plaster',{tint:1});mat('soffit',0xd9cdb6,'plaster',{tint:1});mat('paving',0xc2bbb0,'paving');
for(const k of['medal','sign']){const m=M[k]=new T.MeshStandardMaterial({color:TX[k]?0xffffff:0xb08a60,map:TX[k]||null,roughness:k==='medal'?.12:.6,side:T.DoubleSide});m.name=k}
const root=new T.Group();root.name='평화의전당';
let shade=null;                                       // (x,y,z)→밝기. 발코니 밑처럼 빛이 덜 드는 곳을 어둡게
function G(name,parent=root){const g=new T.Group();g.name=name;g.b={};parent.add(g);return g}
function put(g,m,geo,mx,uv){geo=geo.index?geo.toNonIndexed():geo;if(mx)geo.applyMatrix4(mx);if(!geo.attributes.normal)geo.computeVertexNormals();
  const p=geo.attributes.position,n=p.count,s=1/(M[m].userData.m||1),c=new Float32Array(n*3);let U=uv&&geo.attributes.uv?geo.attributes.uv.array:null;
  if(!U){U=new Float32Array(n*2);const a=new T.Vector3(),b=new T.Vector3(),d=new T.Vector3();for(let i=0;i<n;i+=3){a.fromBufferAttribute(p,i);b.fromBufferAttribute(p,i+1).sub(a);d.fromBufferAttribute(p,i+2).sub(a);b.cross(d);const X=Math.abs(b.x),Y=Math.abs(b.y),Z=Math.abs(b.z);
    for(let k=i;k<i+3;k++){const x=p.getX(k),y=p.getY(k),z=p.getZ(k);U[k*2]=(X>=Y&&X>=Z?z:x)*s;U[k*2+1]=(Y>X&&Y>Z?z:y)*s}}}
  for(let i=0;i<n;i++){const k=shade?shade(p.getX(i),p.getY(i),p.getZ(i)):1;c[i*3]=c[i*3+1]=c[i*3+2]=k}
  (g.b[m]=g.b[m]||[]).push([p.array,geo.attributes.normal.array,U,c])}
function flush(g){for(const m in g.b){const a=g.b[m],e=new T.BufferGeometry();['position','normal','uv','color'].forEach((k,j)=>{let n=0;for(const q of a)n+=q[j].length;const f=new Float32Array(n);let o=0;for(const q of a){f.set(q[j],o);o+=q[j].length}e.setAttribute(k,new T.BufferAttribute(f,j===2?2:3))});
  const s=new T.Mesh(e,M[m]);s.name=g.name+'_'+m;s.castShadow=m!=='lamp';s.receiveShadow=true;g.add(s)}g.b={}}
const both=f=>{f(1);f(-1)},mv=(x,y,z)=>new T.Matrix4().makeTranslation(x,y,z);
function box(g,m,x0,x1,y0,y1,z0,z1,mx){const b=new T.BoxGeometry(Math.abs(x1-x0),Math.abs(y1-y0),Math.abs(z1-z0));b.translate((x0+x1)/2,(y0+y1)/2,(z0+z1)/2);put(g,m,b,mx)}
function tris(g,m,a,mx){const e=new T.BufferGeometry();e.setAttribute('position',new T.Float32BufferAttribute(a,3));put(g,m,e,mx)}
const quad=(a,A,B,C,D)=>a.push(...A,...B,...C,...A,...C,...D);
function wall(g,m,pts,y0,y1,closed){const a=[];for(let i=0;i<pts.length-(closed?0:1);i++){const p=pts[i],q=pts[(i+1)%pts.length];quad(a,[p[0],y0,p[1]],[q[0],y0,q[1]],[q[0],y1,q[1]],[p[0],y1,p[1]])}tris(g,m,a)}
function flat(g,m,pts,y,th=0,holes=[]){const s=new T.Shape(pts.map(p=>new T.Vector2(p[0],p[1])));for(const h of holes)s.holes.push(new T.Path(h.map(p=>new T.Vector2(p[0],p[1]))));
  const e=th?new T.ExtrudeGeometry(s,{depth:th,bevelEnabled:false}):new T.ShapeGeometry(s);e.rotateX(P2);e.translate(0,y,0);put(g,m,e)}
const cyl=(g,m,r0,r1,h,x,y,z,n=10,mx)=>{const c=new T.CylinderGeometry(r0,r1,h,n);c.translate(x,y+h/2,z);put(g,m,c,mx)};
const lathe=(g,m,pts,x,y,z,n=14,mx)=>{const c=new T.LatheGeometry(pts.map(p=>new T.Vector2(p[0],p[1])),n);c.translate(x,y,z);put(g,m,c,mx)};
const torus=(g,m,R,r,mx,n=20,arc=Math.PI*2)=>put(g,m,new T.TorusGeometry(R,r,5,n,arc),mx);
function tube(g,m,pts,r,n=5){put(g,m,new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(p=>new T.Vector3(...p)),false,'catmullrom',.1),Math.max(2,(pts.length-1)*3),r,n))}
// 벽면 좌표계: u=가로, v=위, w=벽 바깥쪽
function frame(p,u){const L=Math.hypot(u[0],u[1]),a=u[0]/L,b=u[1]/L;return new T.Matrix4().makeBasis(new T.Vector3(a,0,b),new T.Vector3(0,1,0),new T.Vector3(-b,0,a)).setPosition(p[0],p[2]||0,p[1])}
const FX=(z,y=0,x=0)=>frame([x,z,y],[0,1]),FZ=(x,y,z)=>frame([x,z,y],[Math.sign(z),0]);
function lp(w,h,n=6){const k=Math.max(h*.35,h-w*.95),a=[[-w/2,0],[-w/2,k]];const q=(A,B,C,t)=>(1-t)*(1-t)*A+2*t*(1-t)*B+t*t*C;for(let i=1;i<=n;i++){const t=i/n;a.push([q(-w/2,-w/2,0,t),q(k,k+(h-k)*.62,h,t)])}for(let i=1;i<=n;i++){const t=i/n;a.push([q(0,w/2,w/2,t),q(h,k+(h-k)*.62,k,t)])}a.push([w/2,0]);return a}
const V2=a=>a.map(p=>new T.Vector2(p[0],p[1]));
function solid(g,m,pts,d0,d1,mx,holes=[]){const s=new T.Shape(V2(pts));for(const h of holes)s.holes.push(new T.Path(V2(h)));const e=new T.ExtrudeGeometry(s,{depth:d1-d0,bevelEnabled:false});e.translate(0,0,d0);put(g,m,e,mx)}
function arch(g,m,w,h,t,d0,d1,mx,n=6){solid(g,m,[...lp(w+2*t,h+t*1.25,n),...lp(w,h,n).reverse()],d0,d1,mx)}
// 고딕 창: 겹 창틀 + 색유리 + 살 + 꽃잎무늬
function win(g,w,h,mx,o={}){const c=o.c||Math.max(2,Math.round(w/.8)),k=Math.max(h*.35,h-w*.95),n=o.n||3;
  for(let i=0;i<n;i++)arch(g,i%2?'stone':'smooth',w+i*.34,h+i*.22,.17,0,.16+i*.14,mx,o.q||5);
  box(g,'smooth',-w/2-.17*n,w/2+.17*n,-.28,0,0,.16+n*.14,mx);
  {const s=new T.ShapeGeometry(new T.Shape(V2(lp(w,h,5))));s.translate(0,0,.07);put(g,'glass',s,mx)}
  const cw=w/c;for(let i=1;i<c;i++)box(g,'smooth',-w/2+i*cw-.05,-w/2+i*cw+.05,0,k+(o.rose?-1.2:.1),.07,.2,mx);
  for(let y=.9;y<k;y+=.95)box(g,'lead',-w/2,w/2,y-.022,y+.022,.07,.12,mx);
  if(!o.rose){for(let i=0;i<c;i++)arch(g,'smooth',cw-.12,Math.min(cw*1.25,h-k),.06,.07,.2,mx.clone().multiply(mv(-w/2+(i+.5)*cw,k-.35,0)),3);const r=w*.13;for(let i=0;i<4;i++){const a=i*P2;torus(g,'smooth',r*.72,.045,mx.clone().multiply(mv(Math.cos(a)*r,k+(h-k)*.42+Math.sin(a)*r,.14)),8)}}}
// 소첨탑(핀나클)
function pinn(g,x,y,z,h,r=.32){box(g,'smooth',x-r,x+r,y,y+h*.42,z-r,z+r);box(g,'smooth',x-r*1.25,x+r*1.25,y+h*.4,y+h*.44,z-r*1.25,z+r*1.25);
  for(const[a,b]of[[1,0],[-1,0],[0,1],[0,-1]]){const c=new T.ConeGeometry(r*.62,h*.16,4);c.rotateY(Math.PI/4);c.translate(x+a*r*.72,y+h*.52,z+b*r*.72);put(g,'smooth',c)}
  const c=new T.ConeGeometry(r*1.05,h*.52,8);c.translate(x,y+h*.7,z);put(g,'smooth',c);for(let i=0;i<3;i++){const q=r*(.95-i*.25),yy=y+h*(.55+i*.12);for(const[a,b]of[[1,1],[-1,1],[1,-1],[-1,-1]])box(g,'smooth',x+a*q*.6-.05,x+a*q*.6+.05,yy,yy+.12,z+b*q*.6-.05,z+b*q*.6+.05)}
  const s=new T.OctahedronGeometry(r*.38);s.translate(x,y+h*.97,z);put(g,'smooth',s)}
// 붙임기둥 다발: 단마다 띠를 두르고 위로 갈수록 가늘어짐
function pier(g,x,z,w,y1,cs,y0=0){let y=y0,r=w/2+.12;for(const c of[...cs.filter(c=>c<y1&&c>y0),y1]){box(g,'smooth',x-r,x+r,y,c,z-r,z+r);box(g,'smooth',x-r*.62-.12,x+r*.62+.12,y,c,z-r-.12,z+r+.12);box(g,'smooth',x-r-.12,x+r+.12,y,c,z-r*.62-.12,z+r*.62+.12);box(g,'smooth',x-r-.24,x+r+.24,c-.28,c,z-r-.24,z+r+.24);y=c;r=Math.max(w/2-.1,r-.05)}
  if(!y0)box(g,'smooth',x-w/2-.4,x+w/2+.4,0,.9,z-w/2-.4,z+w/2+.4)}
function corbel(g,x0,x1,y,mx){box(g,'smooth',x0,x1,y,y+.45,0,.5,mx);for(let u=x0+.3;u<x1-.1;u+=.62){box(g,'smooth',u-.1,u+.1,y-.45,y,0,.34,mx);const s=new T.TorusGeometry(.21,.07,4,6,Math.PI);s.translate(u+.31,y-.32,.26);put(g,'smooth',s,mx)}}
function balus(g,u0,u1,y,h,mx,band){const n=Math.round((u1-u0)/.42);for(let i=0;i<=n;i++){const u=u0+(u1-u0)*i/n;box(g,'smooth',u-.07,u+.07,y,y+h,-.07,.07,mx)}box(g,'smooth',u0,u1,y+h,y+h+.22,-.18,.18,mx);box(g,'smooth',u0,u1,y-.2,y,-.18,.18,mx);
  if(band){for(let i=0;i<n;i++){const u=u0+(u1-u0)*(i+.5)/n;torus(g,'smooth',.17,.045,mx.clone().multiply(mv(u,y+h+.52,0)),8)}box(g,'smooth',u0,u1,y+h+.82,y+h+1.05,-.2,.2,mx)}
  else for(let i=0;i<n;i++)arch(g,'smooth',(u1-u0)/n-.14,.3,.06,-.05,.05,mx.clone().multiply(mv(u0+(u1-u0)*(i+.5)/n,y+h-.38,0)),2)}
// 뚫린 난간 성가퀴
function crown(g,L,y,mx){for(const u of[-L/2,-L/6,L/6,L/2]){box(g,'smooth',u-.42,u+.42,y,y+2.9,-.4,.4,mx);box(g,'smooth',u-.58,u+.58,y+2.9,y+3.2,-.55,.55,mx)}
  for(let k=0;k<3;k++){const a=-L/2+k*L/3+.42,b=a+L/3-.84,w=b-a,c=(a+b)/2;box(g,'smooth',a,b,y,y+.3,-.2,.2,mx);box(g,'smooth',a,b,y+1.25,y+1.5,-.2,.2,mx);const q=Math.max(2,Math.round(w/.6));for(let i=0;i<q;i++)torus(g,'smooth',w/q*.4,.07,mx.clone().multiply(mv(a+w*(i+.5)/q,y+.78,0)),8);
    box(g,'smooth',c-w*.32,c+w*.32,y+1.5,y+1.95,-.2,.2,mx);box(g,'smooth',c-w*.14,c+w*.14,y+1.95,y+2.7,-.2,.2,mx)}}
function gable(g,w,h,d,mx,m='smooth'){solid(g,m,[[-w/2,0],[0,h],[w/2,0]],0,d,mx);both(s=>{const L=Math.hypot(w/2,h),a=Math.atan2(h,w/2);const q=mx.clone().multiply(mv(s*w/4,h/2,d)).multiply(new T.Matrix4().makeRotationZ(-s*a));box(g,'smooth',-L/2-.1,L/2+.1,-.16,.16,-.12,.2,q);for(let i=1;i<6;i++)box(g,'smooth',-L/2+i*L/6-.12,-L/2+i*L/6+.12,s*0+.12,.42,-.02,.16,q)})}

/* ───────── 외관 ───────── */
const ext=G('외관');shade=(x,y,z)=>.8+.2*Math.min(1,Math.max(0,y)/9);
const CS=[7.8,13.4,18.6,28.2,32.8,44.7,57];
const TC=11.6;
both(s=>{ // 쌍탑
  const a=s>0?7.4:-19.7,b=s>0?19.7:-7.4,top=57.2,zc=s*TC,pts=[[0,a],[0,b],[10.3,b],[10.3,a]];
  wall(ext,'stone',pts,0,top,true);flat(ext,'roof',[[0,a],[10.3,a],[10.3,b],[0,b]],top-.4);
  for(const z of[7.6,15.4,17.5,19.6])pier(ext,.05,s*z,z===7.6||z===19.6?1.35:1.1,top,CS);
  for(const x of[5.15,10.2])for(const z of[a,b])pier(ext,x,z,x>10?1.35:.9,top,CS);
  for(const y of[7.8,13.4,18.6,44.7,56.7]){wall(ext,'smooth',[[-.3,a-.3],[-.3,b+.3],[10.6,b+.3],[10.6,a-.3]],y-.32,y,true);flat(ext,'smooth',[[-.3,a-.3],[10.6,a-.3],[10.6,b+.3],[-.3,b+.3]],y,0,y<56?[[[0,a],[10.3,a],[10.3,b],[0,b]]]:[])}
  crown(ext,12.3,top,FX((a+b)/2,0,0));crown(ext,12.3,top,frame([10.3,(a+b)/2,0],[0,-1]));for(const z of[a,b])crown(ext,10.3,top,frame([5.15,z,0],[Math.sign(z-(a+b)/2),0]));
  for(const d of[-1.75,1.75]){win(ext,1.55,8.5,FX(zc+d,45.7),{c:2,n:2});win(ext,1.55,8.6,FX(zc+d,33.9),{c:2,n:2});gable(ext,2.3,1.9,.35,FX(zc+d,54.6))}
  pier(ext,-.02,zc,.5,56,[44.7],32.8);for(const z of[7.6,15.4,17.5])for(const[y,h]of[[33.4,10.6],[45.2,10.4]])pinn(ext,-.95,y,s*z,h,.28);
  const oz=s>0?b:a,iz=s>0?a:b;for(const d of[2.6,7.7]){win(ext,1.5,8.5,frame([d,oz,45.7],[s,0]),{c:2,n:2});win(ext,1.5,8.6,frame([d,oz,33.9],[s,0]),{c:2,n:2});win(ext,1.5,8.5,frame([d,iz,45.7],[-s,0]),{c:2,n:2});win(ext,1.5,8.2,frame([d,iz,34.4],[-s,0]),{c:2,n:2})}
  for(const d of[-3,3])win(ext,1.6,8.5,frame([10.3,(a+b)/2+d,45.7],[0,-1]),{c:2,n:2});
  corbel(ext,-2.9,2.9,31.9,FX(zc));solid(ext,'rubble',[[-2.95,18.6],[2.95,18.6],[2.95,31.4],[-2.95,31.4]],0,.02,FX(zc));solid(ext,'rubble',[[-2.95,13.4],[2.95,13.4],[2.95,18.2],[-2.95,18.2]],0,.02,FX(zc));
  win(ext,3.3,9.6,FX(zc,19.8),{c:4,n:4});torus(ext,'smooth',.62,.1,FX(zc,27.3).multiply(mv(0,0,.14)),14);
  win(ext,3.6,6.1,FX(zc,9.4),{c:4,n:2});balus(ext,-3,3,8.9,3.6,FX(zc,0,-1.2),0);box(ext,'smooth',-1.4,0,8.3,8.7,zc-3.1,zc+3.1);
  portal(zc,4.5,11.8,[[0,3]],8.4);
});
function portal(z,w,h,doors,ah){const m=FX(z),y0=h*.42;
  for(let i=0;i<4;i++)arch(ext,i%2?'stone':'smooth',w-2.1+i*.44,ah-.6+i*.3,.22,-.1,.7+i*.42,m,7);
  {const s=new T.ShapeGeometry(new T.Shape(V2(lp(w-2.1,ah-.6,7))));s.translate(0,0,.12);put(ext,'smooth',s,m)}
  both(s=>{box(ext,'smooth',s*w/2-.35,s*w/2+.35,0,y0,0,2.1,m);pinn(ext,-1.8,y0,z+s*w/2,3.4,.26)});
  // 박공: 아치 구멍을 낸 삼각형
  const ga=lp(w-.7,ah+.35,7),hk=[[-w/2-.1,y0]];solid(ext,'smooth',[[-w/2-.15,y0],[0,h],[w/2+.15,y0],...ga.filter(p=>p[1]>y0).reverse().map(p=>[p[0],p[1]])],1.5,2.05,m);
  both(s=>{const L=Math.hypot(w/2,h-y0),a=Math.atan2(h-y0,w/2),q=m.clone().multiply(mv(s*w/4,(h+y0)/2,1.8)).multiply(new T.Matrix4().makeRotationZ(-s*a));box(ext,'smooth',-L/2-.1,L/2+.1,-.05,.24,-.45,.45,q);for(let i=1;i<9;i++)box(ext,'smooth',-L/2+i*L/9-.1,-L/2+i*L/9+.1,.2,.48,-.1,.1,q)});
  pinn(ext,-1.8,h-.4,z,2.8,.22);
  // 부조(단순화): 겹친 원형 덩어리
  let sd=z*10|0;const R=()=>{sd=(sd*9301+49297)%233280;return Math.abs(sd)/233280};const fg=(u,v,k)=>{const a=new T.SphereGeometry(.2*k,8,8);a.scale(1,2.5,.7);a.translate(u,v+.5*k,.16);put(ext,'smooth',a,m);const b=new T.SphereGeometry(.13*k,8,6);b.translate(u,v+1.12*k,.22);put(ext,'smooth',b,m);for(const q of[-1,1]){const c=new T.CylinderGeometry(.05*k,.05*k,.6*k,5);c.rotateZ(q*(.5+R()*.8));c.translate(u+q*.2*k,v+.62*k,.26);put(ext,'smooth',c,m)}};
  {const W=(w-2.4)/2,n=Math.round(W/.36);for(let i=-n;i<=n;i++){const e=1-Math.abs(i)/(n+1);fg(i*W/(n+.6),5.2,.75+e*.35)}for(let i=-Math.floor(n*.6);i<=Math.floor(n*.6);i++)fg(i*W/(n+.6),6.3+(.6-Math.abs(i)/n*.6),.62+R()*.15);fg(0,ah>9?7.2:6.3,ah>9?1.5:.9);box(ext,'smooth',-W-.2,W+.2,5.02,5.2,.1,.4,m)}
  for(const[c,dw]of doors){box(ext,'bronze',c-dw/2-.12,c+dw/2+.12,0,5,.12,.2,m);box(ext,'glass',c-dw/2,c+dw/2,3.7,4.9,.2,.24,m);both(s=>{box(ext,'door',c+s*.03,c+s*(dw/2-.04),.1,3.6,.2,.28,m);for(const[a,b]of[[.4,1.7],[1.9,3.3]])box(ext,'door',c+s*.2,c+s*(dw/2-.2),a,b,.28,.33,m);box(ext,'brass',c+s*.1,c+s*.14,1.4,2.2,.3,.4,m)});for(let u=-dw/2;u<=dw/2;u+=dw/4)box(ext,'lead',c+u-.03,c+u+.03,3.7,4.9,.2,.28,m)}}
wall(ext,'stone',[[.6,-7.4],[.6,7.4]],0,33);portal(0,8.3,15,[[-1.9,2.3],[1.9,2.3]],11);box(ext,'smooth',-.9,.3,0,5.2,-.35,.35);
{const m=FX(0,0,.6);win(ext,7.7,14.6,FX(0,15.2,.6),{c:6,n:5,rose:1,q:9});const c=m.clone().multiply(mv(0,26.4,.14));torus(ext,'smooth',2.3,.17,c,36);torus(ext,'smooth',.95,.1,c,24);torus(ext,'smooth',.3,.08,c,12);for(let i=0;i<24;i++){const a=i*Math.PI/12;box(ext,'smooth',.95,2.25,-.045,.045,-.06,.06,c.clone().multiply(new T.Matrix4().makeRotationZ(a)));torus(ext,'smooth',.2,.04,c.clone().multiply(new T.Matrix4().makeRotationZ(a+.13)).multiply(mv(1.95,0,0)),6)}
 for(let i=0;i<6;i++)arch(ext,'smooth',1.1,1.5,.08,.03,.2,m.clone().multiply(mv(-3.2+i*1.283,22.4,0)),4);box(ext,'smooth',-3.8,3.8,23.9,24.1,.03,.22,m);
 solid(ext,'rubble',[[-6.4,18],[6.4,18],[6.4,31.4],[-6.4,31.4]],0,.02,m);corbel(ext,-6.6,6.6,31.9,m);both(s=>{box(ext,'smooth',s*5.1-.12,s*5.1+.12,15,31.5,0,.3,m);box(ext,'smooth',s*5.9-.12,s*5.9+.12,15,31.5,0,.3,m)});
 balus(ext,-6.7,6.7,8.2,4.6,FX(0,0,-.7),1);box(ext,'smooth',-1,.6,7.4,8,-6.8,6.8);box(ext,'smooth',-1,.6,14.4,14.8,-6.8,6.8);
 // 중앙 박공
 const g=FX(0,33,.4);box(ext,'stone',.4,1.5,33,37,-7,7);for(const u of[-5.4,-3.7,-.85,.85,3.7,5.4])win(ext,1.25,3.1,FX(u,33.5,.4),{c:2,n:1});box(ext,'smooth',-.1,1.5,36.8,37.2,-7,7);
 gable(ext,13.6,9.2,1.1,frame([1.5,0,37.2],[0,1]),'stone');win(ext,1.6,4.3,FX(0,37.7,.4),{c:2,n:2});both(s=>{win(ext,1.5,3.6,FX(s*2.9,37.5,.4),{c:2,n:1});torus(ext,'smooth',.6,.12,FX(s*5,38.3,.34),12);pier(ext,.3,s*1.35,.4,45,[37],33);pinn(ext,.2,45,s*1.35,4,.26);for(const[z,y]of[[6.8,37.4],[4.7,40.2],[3,42.4]])pinn(ext,.5,y,s*z,4.4,.24)});pinn(ext,.5,45.4,0,5.8,.55)}
flat(ext,'roof',[[.6,-7.4],[10.3,-7.4],[10.3,7.4],[.6,7.4]],33);
// 본체
const cols=[10,16.5,21.9,26.9,31.9,36.9,41.9,46.9,51.9,56.9];
both(s=>{const z=28*s;
  wall(ext,'stone',[[10,19.7*s],[10,z],[PROS-.6,z]],0,28.6);flat(ext,'roof',[[10,23.5*s],[62,23.5*s],[62,z],[10,z]],26.3,.4);
  box(ext,'stone',10,13,26,31.4,19.7*s,z);{const c=s*23.8;for(const q of[-3.5,0,3.5])pinn(ext,10,31.2,c+q,4.4,.3);balus(ext,-3.3,3.3,31.5,1,FX(c,0,10),0)}
  for(const q of[20.9,27.2])pier(ext,9.9,s*q,.9,31.2,[7.8,13.4,18.6,28.2]);win(ext,1.9,6.2,FX(23.9*s,19.4,10),{c:3});win(ext,1.9,8,FX(23.9*s,9,10),{c:3});box(ext,'smooth',9.6,10,2,6.6,s*23.9-1.5,s*23.9+1.5);
  for(const x of cols){pier(ext,x,z+s*.45,1.25,20,[7.8,13.4]);pier(ext,x,z+s*.2,.95,28.4,[24]);pinn(ext,x,28.4,z+s*.3,4.6,.38);const f=[];quad(f,[x-.25,27.2,z],[x+.25,27.2,z],[x+.25,31.6,23.5*s],[x-.25,31.6,23.5*s]);quad(f,[x-.25,26.2,z],[x-.25,27.2,z],[x-.25,31.6,23.5*s],[x-.25,30,23.5*s]);quad(f,[x+.25,26.2,z],[x+.25,27.2,z],[x+.25,31.6,23.5*s],[x+.25,30,23.5*s]);tris(ext,'smooth',f)}
  for(let i=0;i<cols.length;i++){const x=(cols[i]+(cols[i+1]||62))/2,L=(cols[i+1]||62)-cols[i]-1.5;for(const[y,h]of[[1.9,5],[9,6],[19.2,6.2]])win(ext,1.9,h,FZ(x,y,z),{c:2,n:2,q:4});balus(ext,-L/2,L/2,28.8,.9,FZ(x,0,z),0);corbel(ext,-L/2,L/2,27.4,FZ(x,0,z))}
  for(const y of[7.8,13.4,18.2,26.2])box(ext,'smooth',10,62,y-.3,y,z-s*.05,z+s*.35);
  wall(ext,'stone',[[10,23.5*s],[62,23.5*s]],26.3,33.4);for(let i=1;i<cols.length;i++){win(ext,2,4.4,FZ((cols[i]+(cols[i+1]||62))/2,27.5,23.5*s),{c:2,n:1,q:4});box(ext,'smooth',cols[i]-.35,cols[i]+.35,26.3,33.6,23.5*s,24.1*s)}corbel(ext,-26,26,32.8,FZ(36,0,23.5*s));
});
wall(ext,'stone',[[10.2,-23.5],[10.2,23.5]],26.3,33.4);
{const a=[];quad(a,[10,33.2,-24.1],[62.4,33.2,-24.1],[62.4,37,0],[10,37,0]);quad(a,[10,37,0],[62.4,37,0],[62.4,33.2,24.1],[10,33.2,24.1]);a.push(10,33.2,-24.1,10,33.2,24.1,10,37,0);tris(ext,'copper',a)}
const SH=[[1569,152],[1890,152],[1890,257],[1840,257],[1950,700],[1950,1470],[1870,1470],[1835,1610],[1835,1725],[1569,1725]].map(p=>[px(p[0]),pz(p[1])]);
wall(ext,'stone',SH,0,37,true);flat(ext,'copper',SH,36.4);for(const p of SH){pier(ext,p[0],p[1],1.2,37.4,[13.4,24]);pinn(ext,p[0],37.4,p[1],4,.4)}
for(const v of[860,1010,1160,1310]){pier(ext,px(1950)+.2,pz(v),1.2,35,[13.4,24]);}for(const v of[780,935,1085,1235,1390])win(ext,2,9,frame([px(1950),pz(v),20],[0,-1]),{c:2,n:2});
for(const y of[8,16,26,34])wall(ext,'smooth',SH.map(p=>[p[0]+(p[0]>70?.25:-.1),p[1]*1.008]),y,y+.35,true);
for(const z of[-32.27,32.31])for(const x of[64.8,69.3,73])win(ext,1.6,8,FZ(x,20,z),{c:2,n:2,q:4});
flush(ext);

/* ───────── 객석 ───────── */
const E={1:{A:[9,19,30,41,53,66,79,93,107,121,136,151,166,180,194,207,220,232,244,255,266,276,286,295,304,312],
B:[10,21,32,43,55,67,79,92,105,118,132,146,160,175,190,206,222,238,254,271,288,306,324,342,359,378],
C:[12,25,38,51,65,79,93,108,123,138,154,170,186,203,220,238,256,274,293,312,331,351,371,391,411,432]},
2:{A:[14,29,44,56,68,80,93,106,119,131,142,153,163,173,183,192,201,209,217,225],
B:[14,29,44,59,75,91,107,124,141,158,170,182,195,208,227,246,265,285,305],
C:[13,27,42,57,67,77,87,99,116,133,150,168,186,204,222,241]},
3:{A:[15,30,44,58,71,84,97,109,120,131,142,152,162,171,180,189],
B:[15,30,46,62,78,94,111,128,140,152,164,177,195,214,233,252],
C:[15,30,45,61,77,93,109,126,143,155,167,179,191,203,217,236,255]}};
for(const f in E){E[f].D=E[f].B;E[f].E=E[f].A}
const lin=(a,b,n)=>Array.from({length:n},(_,i)=>a+(b-a)*i/(n-1));
const ext2=(a,n,p)=>{while(a.length<n)a.push(a[a.length-1]+p);return a};
const dist={1:[...lin(1184,832,13),...lin(767,412,13)].map(y=>(1472-y)/30.8+.8),
 2:ext2([946,918,894,870,...lin(822,681,7),...lin(635,540,5)].map(x=>(1582-x)/24.36),21,.97),
 3:[757,...lin(728,563,8),...lin(515,353,8)].map(x=>(1582-x)/24.36)};
const base={2:3.6,3:15.4},rise={2:.44,3:.69};
const lev=(f,i)=>f===1?Math.max(0,i-6)*.066:base[f]+rise[f]*LN[f]*(dist[f][i]-dist[f][0])/(dist[f][LN[f]]-dist[f][0]);   // i=C구역 기준 행 번호(0부터). 2·3층은 도면의 행 간격에 비례해 일정한 경사로 올라간다
const LN={2:20,3:16};
const R=(f,i)=>CX-PROS+dist[f][i],D2=Math.PI/180;
const span={1:{C:4.6,B:[5.8,13.6],A:14.8},2:{C:3.75,B:[4.6,11.9],A:13},3:{C:3.35,B:[4.25,10.95],A:11.9}};
// 발코니 밑은 어둡게
const dim=(f,x)=>f===1?(x>38?1:Math.max(.42,1-(38-x)*.075)):f===2?(x>27?1:Math.max(.45,1-(27-x)*.07)):1;
const seats=[];
for(const f of[1,2,3])for(const bl of'ABCDE'){let prev=0;E[f][bl].forEach((e,i)=>{
  const n=e-prev,lvI=f===1||bl==='C'?i:i+1,r=R(f,lvI),y=lev(f,lvI),row=i+1,sg=bl<'C'?1:-1,hs=.26/r;let th=[];
  if(bl==='C'){const w=span[f].C*D2-hs,sp=f===2?row>=5&&row<=8:f===3?row>=10&&row<=15:0;th=lin(w,-w,n);
    if(sp){const L=Math.ceil(n/2),g=1.35/r+hs,o=Math.max(w,g+(L-1)*.5/r);th=[...lin(o,g,L),...lin(-g,-o,n-L)]}}
  else if(bl==='B'||bl==='D'){let[a,b]=span[f].B.map(v=>v*D2);a+=hs;b-=hs;const sp=f===2?row>=11&&row<=14:f===3?row>=9&&row<=12:0;
    if(sp){const m=(f===2?8.4:7.75)*D2,g=1.35/r+hs,inner=n-6;th=[...lin(b,m+g,6),...lin(m-g,a,inner)]}else th=lin(b,a,n);if(sg<0)th=th.map(v=>-v).reverse()}
  else{const a=span[f].A*D2+hs;let w=Math.min(.53,(WALL-1.2-r*Math.sin(a))/n);th=lin(a+(n-1)*w/r,a,n);if(sg<0)th=th.map(v=>-v).reverse()}
  th.forEach((t,k)=>{const x=CX-r*Math.cos(t);seats.push({f,b:bl,row,n:row%2?prev+1+k:e-k,x,y,z:r*Math.sin(t),t,d:dim(f,x)})});prev=e})}
for(const f of[2,3])for(const s of[1,-1])for(let k=0;k<3;k++)for(let j=0;j<4;j++)seats.push({f,b:'발코니',row:k+1,n:(s>0?0:12)+k*4+j+1,x:45.5-k*4.98-j*.75,y:f===2?6.6:11.6,z:s*(22.55+(j%2)*.6),t:s*.75,d:.6});

const zlim=(r,w)=>Math.asin(Math.min(1,w/r));
// 호 모양 단. cuts=[[각도0,각도1,재질],…] 이면 통로와 좌석 바닥을 나눠 칠함
function ring(g,m,r0,r1,y,yb,o={}){const w=o.w||WALL,A0=zlim(r0,w),A1=zlim(r1,w),mx=Math.max(A0,A1),list=o.cuts||[[-mx,mx,m]];for(const[ta,tb,mm]of list){const a=[],n=Math.max(1,Math.ceil((tb-ta)/.022));const p=(r,A,t,yy)=>{const q=Math.max(-A,Math.min(A,t));return[CX-r*Math.cos(q),yy,r*Math.sin(q)]};
  for(let i=0;i<n;i++){const t=ta+(tb-ta)*i/n,u=ta+(tb-ta)*(i+1)/n;quad(a,p(r0,A0,t,y),p(r1,A1,t,y),p(r1,A1,u,y),p(r0,A0,u,y));if(yb!==y)quad(a,p(r0,A0,t,yb),p(r0,A0,t,y),p(r0,A0,u,y),p(r0,A0,u,yb))}tris(g,mm,a)}}
const aisles=(f,r)=>{const s=span[f],c=s.C*D2,b0=s.B[0]*D2,b1=s.B[1]*D2,a=s.A*D2,o=Math.asin(Math.min(1,(WALL-1.1)/r)),L=zlim(r,WALL)+.01;const h=[[c,b0],[b1,a],[o,L]];return[...h.map(q=>[-q[1],-q[0]]).reverse(),...h]};
const cuts=(f,r)=>{const L=zlim(r,WALL)+.01,o=[];let t=-L;for(const[a,b]of aisles(f,r)){if(a>t)o.push([t,a,'cork']);o.push([a,b,'carpet']);t=b}if(t<L)o.push([t,L,'cork']);return o};
const poly=a=>a.map(p=>[px(p[0]),pz(p[1])]);
const tiers={1:G('객석1층'),2:G('객석2층'),3:G('객석3층')},t1=tiers[1],t2=tiers[2],t3=tiers[3];
function row(g,f,i,y,yb,r0,r1,next){ring(g,'cork',r0,r1,y,yb,{cuts:cuts(f,(r0+r1)/2)});ring(g,'nose',r0-.015,r0+.05,y+.006,y-.03);
  const h=next-y;if(h>.2){const n=Math.round(h/.2);for(let j=1;j<n;j++)for(const[a,b]of aisles(f,r1))ring(g,'carpet',r1-(n-j)*Math.min(.29,(r1-r0-.1)/n),r1,y+h*j/n,y+h*(j-1)/n,{cuts:[[a,b,'carpet']]})}
  if(h>.2&&i%2===0)for(const[a,b]of aisles(f,r1).slice(1,5)){const t=(a+b)/2,q=r=>[CX-r*Math.cos(t),r*Math.sin(t)],A=q(r0+.15),B=q(r1+.3);tube(g,'brass',[[A[0],y,A[1]],[A[0],y+.72,A[1]],[(A[0]*.8+B[0]*.2),y+.92,(A[1]*.8+B[1]*.2)],[(A[0]*.2+B[0]*.8),y+.92+h*.8,(A[1]*.2+B[1]*.8)],[B[0],y+.72+h,B[1]],[B[0],y+h,B[1]]],.024,5)}}
shade=x=>dim(1,x);
ring(t1,'carpet',30.4,R(1,0)-.45,0,-.4);for(let i=0;i<26;i++)row(t1,1,i,lev(1,i),i?lev(1,i-1):-.02,i?R(1,i-1)+.45:R(1,0)-.45,R(1,i)+.45,lev(1,Math.min(25,i+1)));ring(t1,'carpet',R(1,25)+.45,R(1,25)+4.6,1.3,lev(1,25));
wall(t1,'panel',poly([[700,381],[640,545],[600,750],[600,1120],[640,1330],[700,1497]]),1.3,6);
for(const v of[640,690,1190,1240]){const x=px(v>900?612:612)+.1;box(t1,'redwood',x,x+.12,1.3,4,pz(v)-.95,pz(v)+.95);box(t1,'brass',x+.12,x+.18,2.1,2.7,pz(v)-.06,pz(v)+.06)}
function tier(g,f,n){const r0=R(f,0),rf=r0-1.25,y0=lev(f,0);shade=x=>dim(f,x);
  ring(g,'carpet',rf,r0-.45,y0,y0-1);for(let i=0;i<n;i++)row(g,f,i,lev(f,i),i?lev(f,i-1):y0-.02,i?R(f,i-1)+.45:r0-.45,R(f,i)+.45,lev(f,Math.min(n-1,i+1)));
  const e=R(f,n-1)+.45,yb=lev(f,n-1);ring(g,'carpet',e,e+2.6,yb,yb-.1);
  shade=null;ring(g,'gold',rf-.42,rf,y0+.36,y0-1.15);ring(g,'redwood',rf-.05,rf-.04,y0+.36,y0);ring(g,'wood',rf-.46,rf+.06,y0+.42,y0+.28);ring(g,'redwood',rf-.46,rf-.4,y0+.1,y0-.25);ring(g,'brass',rf-.45,rf-.4,y0-.55,y0-.62);
  {const L=zlim(rf,WALL-.3),pt=[];for(let i=0;i<=40;i++){const t=-L+2*L*i/40;pt.push([CX-(rf-.1)*Math.cos(t),y0+.7,(rf-.1)*Math.sin(t)]);if(i%4===2)cyl(g,'brass',.015,.015,.3,pt[i][0],y0+.41,pt[i][2],5)}tube(g,'brass',pt,.022,6)}
  shade=x=>f===2?dim(1,x)*.8:dim(2,x)*.8;
  const a=[],A0=zlim(rf-.42,WALL),A1=zlim(e+2.6,WALL),ya=y0-1.15,y1=yb-1.6;for(let i=0;i<40;i++){const p=(r,A,j,y)=>{const t=-A+2*A*j/40;return[CX-r*Math.cos(t),y,r*Math.sin(t)]};quad(a,p(rf-.42,A0,i,ya),p(rf-.42,A0,i+1,ya),p(e+2.6,A1,i+1,y1),p(e+2.6,A1,i,y1))}tris(g,'ceil',a);
  // 밑면 매입등
  for(let q=0;q<4;q++)for(let i=-6;i<=6;i++){const r=rf+2+q*4,t=i*.052,k=(r-rf+.42)/(e+2.6-rf+.42);cyl(g,'lamp',.11,.11,.05,CX-r*Math.cos(t),ya+(y1-ya)*k-.07,r*Math.sin(t),8)}shade=null}
tier(t2,2,21);tier(t3,3,17);
function vom(g,f,deg,i0,i1){const a1=R(f,i1)+.45,q=new T.Matrix4().makeTranslation(CX,0,0).multiply(new T.Matrix4().makeRotationY(deg*D2));
  for(let i=i0;i<=i1;i++){const a=-R(f,i)-.45,b=-R(f,i)+.5,u=lev(f,i);both(s=>{box(g,'gold',a,b,u,u+.72,s*1.12-.08,s*1.12+.08,q);box(g,'wood',a,b,u+.72,u+.8,s*1.12-.13,s*1.12+.13,q)})}
  const u=lev(f,i1);box(g,'gold',-a1-.1,-a1+.1,u,u+.72,-1.2,1.2,q);box(g,'wood',-a1-.14,-a1+.14,u+.72,u+.8,-1.25,1.25,q);box(g,'dark',-a1+.1,-a1+.16,u-1.2,u+.45,-.95,.95,q)}
vom(t2,2,0,4,7);vom(t2,2,8.4,11,14);vom(t2,2,-8.4,11,14);vom(t3,3,0,9,14);vom(t3,3,7.75,9,12);vom(t3,3,-7.75,9,12);
both(s=>box(t2,'panel',14.4,18.7,lev(2,16),14.6,s*4.8,s*5));box(t2,'dark',18.5,18.6,11.6,13.6,-4.8,4.8);box(t2,'panel',18.45,18.7,lev(2,15),11.6,-5,5);box(t2,'panel',18.45,18.7,13.6,14.6,-5,5);box(t2,'panel',14.4,18.7,14.5,14.7,-5,5);for(let z=-4.8;z<5;z+=1.6)box(t2,'gold',18.55,18.72,11.6,13.6,z-.05,z+.05);
wall(t2,'panel',poly([[462,381],[362,590],[362,1290],[462,1497]]),11.3,16.5);
wall(t3,'panel',poly([[378,381],[330,530],[312,750],[312,1130],[330,1330],[378,1497]]),26,31.2);
for(const g of[t1,t2,t3])flush(g);

/* ───────── 객석 벽·천장 ───────── */
const hall=G('객석벽체'),ceil=G('천장');shade=(x,y,z)=>.62+.38*Math.min(1,Math.max(0,y)/20);
// 코린트식 기둥(벽면 좌표계 mx 원점에 세움)
function column(g,h,mx,r=.36){box(g,'gold',-r-.12,r+.12,0,.9,0,r+.2,mx);box(g,'gold',-r,-r*.72,.9,h,0,r,mx);box(g,'gold',r*.72,r,.9,h,0,r,mx);box(g,'wood',-r*.72,r*.72,.9,h,0,r*.86,mx);
  const c=mx.clone().multiply(mv(0,h,r*.45));lathe(g,'ivory',[[r*.95,0],[r*1.1,.1],[r*.9,.2],[r*.95,.8],[r*1.5,1.35],[r*1.7,1.4],[r*1.7,1.6],[0,1.6]],0,0,0,10,c);
  for(let k=0;k<3;k++)for(let i=0;i<7;i++){const a=(i+(k%2)*.5)/6*Math.PI-.0,q=r*(1.12+k*.16);const e=new T.ConeGeometry(.15,.5,4);e.rotateX(.55);e.rotateY(P2-a);e.translate(Math.cos(a)*q,.32+k*.38,Math.sin(a)*q);put(g,'ivory',e,c)}}
// 기둥 사이 한 칸: 위 각진 스팬드럴(아치 구멍), 줄무늬 음향패널, 각진 확산판
function bay(g,w,y0,mx,o={}){const y1=23.4;solid(g,'panel',[[-w/2,y0],[w/2,y0],[w/2,29.6],[-w/2,29.6]],0,.04,mx);
  const top=29.2,hh=5.1;{const a=[],arcs=lp(w-.5,hh,8).slice(1,-1).map(p=>[p[0],p[1]+y1-1.2]),ap=[0,top-1.5,1.15],O=[[-w/2+.12,y1+1.2],[-w/2+.12,top],[w/2-.12,top],[w/2-.12,y1+1.2]];
    // 피라미드형 면: 꼭짓점에서 바깥 사각형과 아치 테두리로
    for(let i=0;i<3;i++)a.push(...O[i],.16,...O[i+1],.16,...ap);const L=[[-w/2+.12,y1+1.2],...arcs.filter(p=>p[1]>y1+1.2),[w/2-.12,y1+1.2]];for(let i=0;i<L.length-1;i++)a.push(...L[i],.3,...L[i+1],.3,...ap);tris(g,'gold',a,mx)}
  box(g,'gold',-w/2,w/2,y0-.12,y0+.12,0,.22,mx);
  if(o.mid){const y=o.mid,a=[],q=[[-w/2,y,.1],[w/2,y,.1],[w/2,y+2,.1],[-w/2,y+2,.1]],c=[[-w*.12,y+.9,1],[w*.12,y+1.1,1]];quad(a,q[0],q[1],c[1],c[0]);quad(a,q[3],q[2],c[1],c[0]);a.push(...q[0],...q[3],...c[0],...q[1],...q[2],...c[1]);tris(g,'gold',a,mx);box(g,'gold',-w/2,w/2,y+2,y+2.16,0,.2,mx);box(g,'gold',-w/2,w/2,y-.16,y,0,.2,mx)}}
const glow=[];
both(s=>{const w=WALL*s,iw=x=>frame([x,w,0],[-s,0]);
  wall(hall,'panel',[[10.5,w],[32,w]],-.4,CH);wall(hall,'panel',[[32,w],[46.9,w]],-.4,5.6);wall(hall,'panel',[[32,w],[46.9,w]],17.2,CH);wall(hall,'dark',[[32,w],[32,w+s*2.6],[46.9,w+s*2.6],[46.9,w]],5.6,17.2);
  wall(hall,'band',[[21.5,w-s*.06],[46.9,w-s*.06]],24.4,CH);
  for(let k=0;k<3;k++)for(const y of[6.6,11.6]){const x0=32+k*4.97,x1=x0+4.97,m=(x0+x1)/2,L=[[x0,w-s*.1],[m,w-s*1.2],[x1,w-s*.1]];flat(hall,'carpet',[[x0,w+s*2.6],L[0],L[1],L[2],[x1,w+s*2.6]],y,.3);
    wall(hall,'redwood',L,y-.5,y+.72);tube(hall,'wood',L.map(p=>[p[0],y+.72,p[1]]),.13,7);tube(hall,'wood',L.map(p=>[p[0],y-.5,p[1]]),.2,7);for(const q of[.3,.7]){const sp=new T.SphereGeometry(.13,10,8);sp.translate(x0+(x1-x0)*q,y+.15,w-s*(.1+1.1*(1-Math.abs(q-.5)*2)+.14));put(hall,'lamp',sp)}
    // 칸 위 각진 확산판
    if(y>10){const yy=14.6,a=[],B=[[x0+.35,w-s*.1],[m,w-s*1.35],[x1-.35,w-s*.1]];quad(a,[B[0][0],yy,B[0][1]],[B[1][0],yy,B[1][1]],[B[1][0],yy+1.9,B[1][1]],[B[0][0],yy+1.9,B[0][1]]);tris(hall,'gold',a);const b=[];quad(b,[B[1][0],yy,B[1][1]],[B[2][0],yy,B[2][1]],[B[2][0],yy+1.9,B[2][1]],[B[1][0],yy+1.9,B[1][1]]);tris(hall,'band',b);const c=[...[B[0][0],yy+1.9,B[0][1]],...[B[1][0],yy+1.9,B[1][1]],...[m,yy+2.9,w],...[B[1][0],yy+1.9,B[1][1]],...[B[2][0],yy+1.9,B[2][1]],...[m,yy+2.9,w]];tris(hall,'gold',c);tube(hall,'wood',B.map(p=>[p[0],yy,p[1]]),.2,7)}}
  for(const x of[21.9,26.9,32,36.95,41.9,46.9])column(hall,22.8,iw(x));
  for(const x of[24.4,29.45,34.47,39.42,44.4]){bay(hall,4.25,17.4,iw(x));glow.push([x,27,w-s*1.5,3.4])}
  box(hall,'redwood',46.7,47.9,0,CH,w-s*1.1,w);
  // 벌어진 벽과 보조무대
  const P=[47.9,w],Q=[60.9,14.3*s],at=k=>[P[0]+(Q[0]-P[0])*k,P[1]+(Q[1]-P[1])*k],dir=[Q[0]-P[0],Q[1]-P[1]],W=Math.hypot(...dir),f=k=>frame([...at(k),0],s>0?[-dir[0],-dir[1]]:dir),K=.12,K2=.88;
  wall(hall,'panel',[at(0),at(K)],0,CH);wall(hall,'panel',[at(K),at(K2)],10.2,CH);wall(hall,'panel',[at(K2),at(1),[PROS,12.6*s]],0,CH);{const o=f(.5);solid(hall,'band',[[-W*.4,24.4],[W*.4,24.4],[W*.4,CH],[-W*.4,CH]],0,.05,o)}
  wall(hall,'screen',[at(K),[52.4,w],[59.6,w],at(K2)],STAGE,10.2);{const b=[53.2,w-s*1.4],c=[56.4,w-s*3.2];wall(hall,'stageback',[b,c],STAGE,10)}
  for(const k of[K,K2])box(hall,'gold',-.42,.42,STAGE,10.6,-.1,.6,f(k));box(hall,'gold',-W*.38-.42,W*.38+.42,9.6,11,-.1,.8,f(.5));for(let i=0;i<5;i++)box(hall,'dark',-W*.3+i*W*.15-.16,-W*.3+i*W*.15+.16,9.9,10.7,.8,.95,f(.5));
  {const n=7,ww=W*.76/n;for(let i=0;i<n;i++){const e=new T.CircleGeometry(ww*.56,10,Math.PI,Math.PI);e.scale(1,1.15,1);e.translate(-W*.38+ww*(i+.5),8.9,.05);put(hall,'valance',e,f(.5))}box(hall,'valance',-W*.38,W*.38,8.8,9.8,0,.1,f(.5))}
  for(const k of[K,.5,K2])column(hall,k===.5?12.4:12.4,f(k).multiply(mv(0,11,0)));for(const k of[.31,.69]){bay(hall,W*.38-.75,11.1,f(k),{mid:15.6});const c=at(k);glow.push([c[0]-.8,27,c[1]-s*1.2,3.4])}
  // 무대 입구 옆 그릴
  for(let i=0;i<4;i++){const m=frame([61.75,s*13.75,0],s>0?[-1.5,1.7]:[1.5,1.7]);box(hall,'grille',-.95,.95,1.7+i*1.15,2.7+i*1.15,.05,.14,m);for(let j=0;j<6;j++)box(hall,'nose',-.9,.9,1.78+i*1.15+j*.15,1.8+i*1.15+j*.15,.14,.17,m)}
});
{const y1=STAGE+12;for(let i=0;i<5;i++){const m=['gold','wood','redwood','wood','gold'][i],x=PROS-i*.34,q=i*.36;both(s=>box(hall,m,x-.4,x,STAGE,y1+q+.36,s*(12+q),s*(12.36+q)));box(hall,m,x-.4,x,y1+q,y1+q+.36,-12-q,12+q)}
wall(hall,'panel',[[PROS,-14.4],[PROS,14.4]],y1,CH);both(s=>wall(hall,'panel',[[PROS,12*s],[PROS,14.4*s]],0,y1));
// 조명 브리지
{const a=[],z0=14.2;const S=[[PROS-1.2,15.3],[PROS-3.3,15.7],[PROS-3.8,17.1],[PROS-1.2,17.3]];for(let i=0;i<4;i++){const p=S[i],q=S[(i+1)%4];quad(a,[p[0],p[1],-z0],[q[0],q[1],-z0],[q[0],q[1],z0],[p[0],p[1],z0])}tris(hall,'gold',a);for(let i=-4;i<=4;i++)box(hall,'dark',PROS-3.72,PROS-3.45,15.8,17,i*3.1-.14,i*3.1+.14);box(hall,'wood',PROS-3.95,PROS-3.6,17.05,17.25,-z0,z0)}
// 음향 반사판 2단 × 3장
for(let j=0;j<2;j++)for(let i=0;i<3;i++){const f=v=>12.2+v*1.75,yA=18.2+j*3.3,yB=yA+3.2,x=y=>PROS-1.4-(y-18.2)*.38,k=y=>f((y-18.2)/6.5),u0=-1+i*2/3,u1=u0+2/3-.006,a=[];quad(a,[x(yA),yA,u0*k(yA)],[x(yA),yA,u1*k(yA)],[x(yB),yB,u1*k(yB)],[x(yB),yB,u0*k(yB)]);tris(hall,'redwood',a);glow.push([x(yB)-.5,yA+1.7,(u0+u1)/2*k(yA),2.6])}
for(let i=0;i<5;i++)box(hall,'grille',PROS-6.2,PROS-5.1,20.5+i*.95,21.4+i*.95,-1.2,1.2);both(s=>cyl(hall,'nose',.02,.02,6,PROS-5.6,25,s*.9,4))}
shade=null;
const cp=[];for(let i=0;i<64;i++){const a=i/64*Math.PI*2;cp.push([42+10.9*Math.cos(a),10.9*Math.sin(a)])}
flat(ceil,'ceil',poly([[378,381],[330,530],[312,750],[312,1130],[330,1330],[378,1497]]).concat([[46.9,WALL],[60.9,14.3],[PROS,14.3],[PROS,-14.3],[60.9,-14.3],[46.9,-WALL]]),CH,0,[cp]);
{const dm=(r)=>CH+Math.sqrt(Math.max(0,16.6*16.6-r*r))-Math.sqrt(16.6*16.6-10.9*10.9);
 lathe(ceil,'ivory',[10.9,9.6,8,6.4,4.8,3.2,0].map(r=>[r,dm(r)]),42,0,0,48);const up=new T.Matrix4().makeRotationX(P2);
 for(const[r,q]of[[11.3,.6],[10.3,.2],[8.2,.16],[6.1,.14],[4.1,.14]])torus(ceil,r>11?'ceil':'ivory',r,q,mv(42,r>11?CH:dm(r)-.05,0).multiply(up),56);
 for(let i=0;i<24;i++){const a=i*Math.PI/12,c=Math.cos(a),s=Math.sin(a),pt=[10.3,8.2,6.1,4.1].map(r=>[42+c*r,dm(r)-.1,s*r]);tube(ceil,'ivory',pt,.13,4);const b=(a+Math.PI/24);for(const r of[9.3,7.2])box(ceil,'soffit',42+Math.cos(b)*r-.45,42+Math.cos(b)*r+.45,dm(r)-.12,dm(r)-.04,Math.sin(b)*r-.3,Math.sin(b)*r+.3)}
 // 상하 유동식 대형 조명
 const y=CH-1.1;lathe(ceil,'lamp',[[0,-2.35],[.8,-2.3],[2,-1.95],[3.2,-1.25],[4.1,-.35],[4.35,.2]],42,y,0,36);lathe(ceil,'lamp',[[0,-2.8],[.7,-2.65],[1,-2.35],[1.1,-2.25]],42,y,0,20);
 for(const[r,h]of[[4.4,.22],[2.05,-1.95],[1.15,-2.3]])torus(ceil,'brass',r,.06,mv(42,y+h,0).multiply(up),40);torus(ceil,'brass',5.9,.09,mv(42,y+1.5,0).multiply(up),48);for(let i=0;i<18;i++){const a=i*Math.PI/9,p=(r,h,q=a)=>[42+Math.cos(q)*r,y+h,Math.sin(q)*r];tube(ceil,'brass',[p(1.15,-2.3),p(2.05,-1.98),p(3.25,-1.25),p(4.2,-.32),p(4.4,.22)],.035,4);tube(ceil,'brass',[p(4.4,.22),p(5.9,1.5,a+.17),p(4.4,.22,a+.35)],.03,4)}
 for(let i=0;i<8;i++){const a=i*Math.PI/4;cyl(ceil,'brass',.03,.03,5,42+Math.cos(a)*2.4,y+.2,Math.sin(a)*2.4,4)}
 for(const x of[14,18.5,23,27.5,53.5,57.5])for(let z=-19;z<=19;z+=5.4)if(x<50||Math.abs(z)<13)both(s=>cyl(ceil,'lamp',.13,.13,.05,x+s*.25,CH-.06,z,10))}
flush(hall);flush(ceil);

/* ───────── 무대 ───────── */
const st=G('무대');
const half=[[1434,938],[1436,890],[1440,830],[1448,770],[1458,730],[1470,695],[1481,660],[1485,630],[1480,598],[1455,570],[1330,495],[1204,425],[1204,385]].map(p=>[px(p[0]),-pz(p[1])]);
const edge=[...half.slice(1).reverse().map(p=>[p[0],-p[1]]),...half],front=[...edge,[PROS,WALL],[PROS,-WALL]];
flat(st,'plank',front,STAGE);wall(st,'redwood',edge,-.1,STAGE);tube(st,'wood',edge.map(p=>[p[0]-.03,STAGE-.06,p[1]]),.09,6);
const pit=[[1485,-256],[1562,-256],[1562,256],[1485,256]].map(p=>[px(p[0]),p[1]/24.36]);for(let i=0;i<4;i++){const p=pit[i],q=pit[(i+1)%4];box(st,'dark',Math.min(p[0],q[0])-.02,Math.max(p[0],q[0])+.02,STAGE,STAGE+.008,Math.min(p[1],q[1])-.02,Math.max(p[1],q[1])+.02)}
const SI=[[1586,265],[1808,265],[1922,714],[1922,1452],[1850,1452],[1806,1610],[1586,1610]].map(p=>[px(p[0]),pz(p[1])]);
flat(st,'plank',SI,STAGE);wall(st,'stageback',SI,STAGE,34);both(s=>wall(st,'stageback',[[PROS+.3,12*s],[PROS+.3,27.6*s]],STAGE,34));wall(st,'stageback',[[PROS+.3,-12],[PROS+.3,12]],13.2,34);
{const r=new T.RingGeometry(4.55,4.62,72);r.rotateX(P2);r.translate(px(1719),STAGE+.012,0);put(st,'dark',r)}
for(const x of[64.5,66.5,68.5,70.5,72.5,74.5]){tube(st,'grille',[[x,14.2,-13],[x,14.2,13]],.06,6);if(x<74)for(let z=-11;z<=11;z+=2.2){cyl(st,'dark',.16,.22,.5,x,13.55,z,8);cyl(st,'lamp',.15,.15,.03,x,13.52,z,8)}}
{const bx=px(1922);tube(st,'nose',[[bx-.5,5.4,-8.5],[bx-.5,5.4,13]],.14,7);tube(st,'nose',[[bx-.4,6.1,-8.5],[bx-.4,6.1,13]],.06,6);for(let i=0;i<7;i++)box(st,'nose',bx-.7,bx-.15,6.6,7.5,-8+i*2.9,-6+i*2.9)}
both(s=>{for(let i=0;i<4;i++){cyl(st,'carpet',2.2-i*.45,2.2-i*.45,.25,px(1441),i*.25,s*5.4,28);const t=new T.TorusGeometry(2.2-i*.45,.025,4,28);t.rotateX(P2);t.translate(px(1441),(i+1)*.25,s*5.4);put(st,'nose',t)}});
flush(st);

/* ───────── 로비 ───────── */
const lob=G('로비');shade=(x,y)=>1;
box(lob,'tile',.9,10,.9,1.3,-19.4,19.4);box(lob,'tile',10,22,.9,1.3,-27.6,27.6);
{const d=new T.CircleGeometry(4.7,64);d.rotateX(-P2);d.rotateY(-P2);d.translate(7.4,1.315,0);const m=new T.Mesh(d,M.medal);m.name='로비_바닥문양';m.receiveShadow=true;lob.add(m)}
const OP=[[2.6,-7.4],[12.6,-7.4],[12.6,7.4],[2.6,7.4]];
flat(lob,'marble',[[.9,-19.4],[16,-19.4],[16,19.4],[.9,19.4]],LV(2),1.5,[OP]);for(let k=3;k<=6;k++)box(lob,'soffit',.9,k===3?13.8:10.4,LV(k)-.5,LV(k),-19.4,19.4);
for(let x=3.4;x<13;x+=1.15)box(lob,'ivory',x,x+.35,LV(3)-.95,LV(3)-.5,-7.4,7.4);both(s=>box(lob,'ivory',2.6,12.6,LV(3)-1.1,LV(3)-.5,s*7.4,s*7.9));
function balu(x0,z0,x1,z1,y){const L=Math.hypot(x1-x0,z1-z0),n=Math.round(L/.42);for(let i=0;i<=n;i++){const k=i/n;lathe(lob,'ivory',[[.07,0],[.07,.08],[.11,.25],[.05,.5],[.08,.7]],x0+(x1-x0)*k,y,z0+(z1-z0)*k,6)}const a=[x0,y+.78,z0],b=[x1,y+.78,z1];tube(lob,'ivory',[a,b],.1,6)}
balu(2.6,-7.4,12.6,-7.4,LV(2));balu(2.6,7.4,12.6,7.4,LV(2));balu(12.6,-7.4,12.6,7.4,LV(2));balu(2.6,-7.4,2.6,7.4,LV(2));
const lcol=(x,z,h,r)=>{cyl(lob,'marble',r,r*1.04,h,x,1.3,z,24);lathe(lob,'ivory',[[r*1.5,0],[r*1.5,.25],[r*1.25,.4],[r*1.05,.55]],x,1.3,z,20);const y=1.3+h;lathe(lob,'ivory',[[r,-1.3],[r*1.12,-1.2],[r,-1.1],[r*1.1,-.5],[r*1.6,-.1],[r*1.7,0]],x,y,z,16);for(let k=0;k<2;k++)for(let i=0;i<12;i++){const a=(i+k*.5)*Math.PI/6,e=new T.ConeGeometry(.17,.55,4);e.rotateX(.5);e.rotateY(P2-a);e.translate(x+Math.cos(a)*r*(1.12+k*.2),y-.95+k*.42,z+Math.sin(a)*r*(1.12+k*.2));put(lob,'ivory',e)}
  for(const q of[-1,1]){tube(lob,'brass',[[x-r-.02,4.1,z+q*.12],[x-r-.25,4.05,z+q*.2],[x-r-.28,4.3,z+q*.24]],.025,4);const b=new T.SphereGeometry(.07,8,6);b.scale(1,1.5,1);b.translate(x-r-.28,4.42,z+q*.24);put(lob,'lamp',b)}};
for(const z of[-7.9,7.9]){lcol(2.2,z,9.4,.6);lcol(12.9,z,9.4,.6)}for(const z of[-15.3,15.3])for(const x of[2.2,7.4,13])lcol(x,z,3.5,.5);for(const z of[-2.9,2.9])lcol(15,z,9.4,.55);
wall(lob,'marble',[[22,-27.6],[17.2,-12],[17.2,12],[22,27.6]],1.3,LV(3)-.5);
// 중앙 단과 곡선 계단
box(lob,'marble',15.4,17.2,1.3,4.9,-3.2,3.2);box(lob,'carpet',13.2,17.2,1.3,1.6,-4.3,4.3);balu(15.4,-3,15.4,3,4.9);box(lob,'carpet',15.4,17.2,4.88,4.92,-3.2,3.2);
both(s=>{const n=20,L=[],K=[],at=k=>[11.9+Math.sin(k*P2)*3.6,s*(8.6-k*5+Math.sin(k*Math.PI)*.9)];for(let i=0;i<n;i++){const k=i/(n-1),[x,z]=at(k),A=at(k-.01),B=at(k+.01),h=1.3+(i+1)*.18,q=mv(x,0,z).multiply(new T.Matrix4().makeRotationY(Math.atan2(A[1]-B[1],B[0]-A[0])));box(lob,'marble',-.24,.24,1.3,h,-1.25,1.25,q);box(lob,'carpet',-.27,.25,h-.18,h+.02,-1,1,q);
   for(const e of[-1.25,1.25]){const v=new T.Vector3(0,h,e).applyMatrix4(q);(e<0?L:K).push([v.x,v.y+.85,v.z]);lathe(lob,'ivory',[[.07,0],[.1,.25],[.05,.5],[.08,.8]],v.x,v.y,v.z,6)}}tube(lob,'ivory',L,.1,6);tube(lob,'ivory',K,.1,6)});
{const d=new T.PlaneGeometry(4.4,1.65);d.rotateY(-P2);d.translate(13.55,8.6,0);const m=new T.Mesh(d,M.sign);m.name='로비_현판';lob.add(m);box(lob,'marble',13.6,14,6.3,10.8,-7.4,7.4)}
both(s=>{for(const z of[9.2,11.2]){const m=frame([16.95+Math.max(0,z-12)*.3,s*z,1.3],[0,1]);arch(lob,'ivory',1.5,3.6,.2,0,.25,m,6);solid(lob,'ivory',lp(1.5,3.6),.02,.06,m);box(lob,'dark',-.7,.7,0,2.3,.06,.12,m);box(lob,'bronze',-.03,.03,0,2.3,.12,.16,m)}});
// 샹들리에
for(const z of[-5,0,5]){const x=7.4,y=LV(3)-1;cyl(lob,'brass',.02,.02,1,x,y-1,z,5);for(const[r,h,n]of[[1.05,-2.3,16],[.72,-1.75,12],[.4,-1.3,8]])for(let i=0;i<n;i++){const a=i/n*Math.PI*2,c=Math.cos(a),s=Math.sin(a);tube(lob,'brass',[[x,y+h+.25,z],[x+c*r*.6,y+h-.08,z+s*r*.6],[x+c*r,y+h+.1,z+s*r]],.012,3);const b=new T.SphereGeometry(.055,6,5);b.scale(1,1.7,1);b.translate(x+c*r,y+h+.22,z+s*r);put(lob,'lamp',b);const o=new T.OctahedronGeometry(.045);o.scale(1,2,1);o.translate(x+c*r,y+h-.12,z+s*r);put(lob,'ivory',o)}glow.push([x,y-1.9,z,3])}
for(let x=1.6;x<16;x+=2.4)for(let z=-18;z<=18;z+=2.4)if(!(x>2.2&&x<13&&Math.abs(z)<8))cyl(lob,'lamp',.09,.09,.04,x,LV(2)-1.55,z,8);
flush(lob);

/* 좌석: 천(접힌 방석+등받이)과 검은 틀 */
function merge(L){const p=[],n=[],c=[],u=[];for(let g of L){g=g.index?g.toNonIndexed():g;if(!g.attributes.normal)g.computeVertexNormals();const a=g.attributes.position;for(let i=0;i<a.count;i++){p.push(a.getX(i),a.getY(i),a.getZ(i));n.push(...[0,1,2].map(k=>g.attributes.normal.array[i*3+k]));const v=.35+.65*Math.min(1,Math.max(0,a.getY(i)-.1)/.7);c.push(v,v,v);u.push(a.getZ(i)*5,a.getY(i)*5)}}const g=new T.BufferGeometry();[['position',p,3],['normal',n,3],['color',c,3],['uv',u,2]].forEach(([k,a,s])=>g.setAttribute(k,new T.Float32BufferAttribute(a,s)));return g}
function pad(w,h,d,r,top=1){const s=new T.Shape(),W=w/2;s.moveTo(-W,0);s.lineTo(W,0);s.lineTo(W*top,h-r);s.quadraticCurveTo(W*top,h,W*top-r,h);s.lineTo(-W*top+r,h);s.quadraticCurveTo(-W*top,h,-W*top,h-r);s.closePath();const g=new T.ExtrudeGeometry(s,{depth:d,bevelEnabled:true,bevelThickness:.025,bevelSize:.02,bevelSegments:1,curveSegments:2});g.translate(0,0,-d/2);g.rotateY(P2);return g}
const back=pad(.45,.58,.07,.1,.94);back.rotateZ(.2);back.translate(-.17,.4,0);
const mkSeat=open=>{const c=pad(.42,.42,.08,.09);if(open){c.rotateZ(-P2+.08);c.translate(-.16,.44,0)}else{c.rotateZ(-.12);c.translate(-.02,.36,0)}return merge([back.clone(),c])};
const bx=(x0,x1,y0,y1,z0,z1,r=0)=>{const b=new T.BoxGeometry(x1-x0,y1-y0,z1-z0);b.translate((x0+x1)/2,(y0+y1)/2,(z0+z1)/2);return b};
const shell=pad(.44,.46,.012,.06,.9);shell.rotateZ(.2);shell.translate(-.245,.36,0);const seatFrame=merge([shell,bx(-.2,.18,.6,.645,-.285,-.235),bx(-.12,.02,0,.6,-.275,-.245),bx(-.2,.18,.6,.645,.235,.285)]);
/* 관객: 앉은 사람 (단순 모형) */
function person(lo){const L=[],H=[],q=lo?4:8,cap=(r,h,x,y,z,rz=0)=>{const g=new T.CylinderGeometry(r*.92,r,h,q,1,!!lo);g.rotateZ(rz);g.translate(x,y,z);return g};
 const b=new T.LatheGeometry([[.15,.42],[.15,.68],[.185,.9],[.165,1],[.055,1.08]].map(p=>new T.Vector2(...p)),lo?6:14);b.scale(.66,1,1.12);b.rotateZ(.06);b.translate(-.02,0,0);L.push(b);
 both(s=>{L.push(cap(.056,.32,-.02,.84,s*.215,.3));if(!lo){L.push(cap(.045,.3,.12,.68,s*.17,1.25));const d=new T.SphereGeometry(.06,8,6);d.translate(-.07,.965,s*.2);L.push(d)}L.push(cap(.075,.44,.17,.52,s*.1,P2),cap(.055,.44,.38,.26,s*.1))});
 const f=new T.SphereGeometry(.098,lo?6:12,lo?4:9);f.scale(.95,1.2,.85);f.translate(-.01,1.2,0);H.push(f,cap(.045,.12,-.03,1.07,0));if(!lo)both(s=>{const h=new T.SphereGeometry(.045,6,5);h.translate(.27,.63,s*.13);H.push(h)});
 const k=new T.SphereGeometry(.112,lo?6:12,lo?3:8,0,Math.PI*2,0,1.75);k.scale(1,1.15,.95);k.rotateZ(.55);k.translate(-.03,1.225,0);return{body:merge(L),skin:merge(H),hair:merge([k])}}
/* 무대 위 사람 크기 모형(특정인을 닮게 만들지 않음). 키 1.65 m */
function figure(){const L=[],S=[],K=[];const lt=new T.LatheGeometry([[.0,.86],[.15,.86],[.155,.98],[.115,1.12],[.15,1.3],[.13,1.4],[.045,1.44]].map(p=>new T.Vector2(...p)),14);lt.scale(.72,1,1.12);L.push(lt);const sk=new T.LatheGeometry([[.235,.62],[.165,.86],[.12,1.0]].map(p=>new T.Vector2(...p)),16);sk.scale(.8,1,1);L.push(sk);
 const cap=(r0,r1,a,b)=>{const A=new T.Vector3(...a),B=new T.Vector3(...b),d=B.clone().sub(A),g=new T.CylinderGeometry(r1,r0,d.length(),9);g.applyMatrix4(new T.Matrix4().makeRotationFromQuaternion(new T.Quaternion().setFromUnitVectors(new T.Vector3(0,1,0),d.normalize())));g.translate((A.x+B.x)/2,(A.y+B.y)/2,(A.z+B.z)/2);return g};
 both(s=>{S.push(cap(.045,.07,[0,.1,s*.1],[0,.8,s*.085]));K.push(cap(.05,.058,[0,.02,s*.1],[0,.36,s*.1]));const b=new T.BoxGeometry(.2,.06,.08);b.translate(-.04,.03,s*.1);K.push(b)});
 S.push(cap(.032,.042,[-.04,1.08,-.3],[0,1.35,-.155]),cap(.026,.03,[-.18,1.3,-.14],[-.04,1.08,-.3]),cap(.03,.042,[-.02,1.1,.27],[0,1.35,.155]),cap(.025,.03,[-.06,.86,.31],[-.02,1.1,.27]),cap(.04,.04,[0,1.4,0],[0,1.5,0]));both(s=>{const d=new T.SphereGeometry(.05,10,8);d.translate(0,1.355,s*.155);L.push(d)});K.push(cap(.018,.024,[-.17,1.27,-.13],[-.13,1.42,-.09]));
 const f=new T.SphereGeometry(.09,14,12);f.scale(.95,1.22,.86);f.translate(-.01,1.54,0);S.push(f);const h=new T.SphereGeometry(.105,14,10,0,Math.PI*2,0,1.7);h.scale(1,1.16,.98);h.rotateZ(-.5);h.translate(.015,1.555,0);K.push(h);const l=new T.SphereGeometry(.1,10,8);l.scale(.5,1.9,.95);l.translate(.06,1.4,0);K.push(l);
 const w=q=>{const g=merge(q);g.deleteAttribute('color');return g};return{cloth:w(L),skin:w(S),dark:w(K)}}
return{root,ext,lob,hall,ceil,stage:st,tiers,seats,seatClosed:mkSeat(0),seatOpen:mkSeat(1),seatFrame,person,figure,glow,M,PROS,STAGE,CX}}
if(typeof module!=='undefined')module.exports=buildHall;
