/* Cel-shaded 3D models of the salvage lots, drawn after assets/items/*.webp */
(()=>{
const T=window.THREE,PI=Math.PI,$=s=>document.querySelector(s);
const slug=n=>n.toLowerCase().replace(/[^a-z0-9]+/g,'-');
const art=n=>'assets/items/'+slug(n)+'.webp';

/* ---------- shared light: every material reads these, so turning re-colours all ---------- */
const L={uKey:{value:new T.Color()},uShade:{value:new T.Color()},uRim:{value:new T.Color()},uBounce:{value:new T.Color()},uDir:{value:new T.Vector3(-.45,.75,.6)}};
/* mood per turn angle: front, right side, back, left side */
const MOOD=[
 {key:'#fff0d8',shade:'#4a2c2a',rim:'#ff8a14',bounce:'#c9551c',dir:[-.45,.75,.6]},
 {key:'#ffc078',shade:'#3d1c26',rim:'#ff4a1c',bounce:'#8d2a20',dir:[-.75,.5,.45]},
 {key:'#bfe6e0',shade:'#14252e',rim:'#35c6bd',bounce:'#1d6a70',dir:[.3,.65,.7]},
 {key:'#ffdc8a',shade:'#35231a',rim:'#f0bb2e',bounce:'#a8701c',dir:[.7,.55,.5]}
].map(m=>({key:new T.Color(m.key),shade:new T.Color(m.shade),rim:new T.Color(m.rim),bounce:new T.Color(m.bounce),dir:new T.Vector3(...m.dir)}));
function mood(yaw){const a=((yaw/(PI/2))%4+4)%4,i=Math.floor(a),f=a-i,s=f*f*(3-2*f),p=MOOD[i],q=MOOD[(i+1)%4];
 for(const[u,k]of[['uKey','key'],['uShade','shade'],['uRim','rim'],['uBounce','bounce']])L[u].value.copy(p[k]).lerp(q[k],s);
 L.uDir.value.copy(p.dir).lerp(q.dir,s).normalize()}

const VS=`varying vec3 vN,vP;varying vec2 vU;void main(){vU=uv;vP=(modelMatrix*vec4(position,1.)).xyz;
 vP=position+vec3(modelMatrix[3].xyz)*0.;vN=normalize(normalMatrix*normal);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`;
const FS=`uniform vec3 uBase,uKey,uShade,uRim,uBounce,uDir;uniform float uRust,uKind,uSeed,uUseMap;uniform sampler2D uMap;
varying vec3 vN,vP;varying vec2 vU;
float h(vec3 p){return fract(sin(dot(p,vec3(127.1,311.7,74.7)))*43758.5453);}
float n(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
 return mix(mix(mix(h(i),h(i+vec3(1,0,0)),f.x),mix(h(i+vec3(0,1,0)),h(i+vec3(1,1,0)),f.x),f.y),
 mix(mix(h(i+vec3(0,0,1)),h(i+vec3(1,0,1)),f.x),mix(h(i+vec3(0,1,1)),h(i+vec3(1,1,1)),f.x),f.y),f.z);}
void main(){
 vec3 N=normalize(vN);if(!gl_FrontFacing)N=-N;vec3 p=vP+uSeed;vec3 c=uBase;
 float big=n(p*.055)*.65+n(p*.17)*.35;
 if(uKind==1.){float g=n(vec3(p.x*.035,p.y*.55,p.z*.55));c*=mix(.72,1.16,smoothstep(.38,.62,g));c*=1.-.45*step(.74,n(vec3(p.x*.05,p.y*1.4,p.z*1.4)));}
 if(uKind==2.){c*=.82+.36*step(.52,n(p*.22));c*=1.-.35*step(.72,n(p*.6));c+=.12*step(.8,n(p*.9+7.));}
 if(uKind==3.){vec3 q=p*.17;float a=n(q),b=n(q*1.3+11.),d=n(q*1.1+23.);if(a>.67)c=vec3(.86,.8,.68);if(b>.68)c=vec3(.56,.24,.12);if(d>.69)c=vec3(.13,.12,.13);}
 if(uKind==4.){float s=fract((vP.x+vP.y*.8)*.022);c=mix(c,vec3(.72,.9,.88),step(.55,s)*step(s,.72)*.75);}
 if(uKind==5.){c*=.86+.28*step(.5,n(p*.12));c*=1.-.3*step(.76,n(p*.5));}
 if(uUseMap>.5)c=texture2D(uMap,vU).rgb;
 if(uRust>0.){float r=big+n(p*.6)*.14;float e=1.-uRust*.5;
  c=mix(c,vec3(.36,.15,.07),smoothstep(e-.015,e+.015,r));c=mix(c,vec3(.72,.33,.07),smoothstep(e+.085,e+.11,r));}
 float d=dot(N,uDir);
 vec3 lit=c*uKey*1.3+.025, mid=c*mix(uKey,uShade*1.6,.35), dark=mix(c*.42,uShade,.3);
 vec3 col=mix(dark,mid,smoothstep(-.08,.06,d));col=mix(col,lit,smoothstep(.34,.46,d));
 float back=smoothstep(.15,.75,dot(N,normalize(vec3(.95,-.15,.1))));col=mix(col,uBounce*(.35+c),back*.55);
 if(uKind==6.||uKind==4.){float s=pow(max(dot(reflect(-uDir,N),vec3(0,0,1)),0.),14.);col=mix(col,uKey*vec3(1.,.9,.58),smoothstep(.4,.55,s)*.85);}
 if(uUseMap>.5)col=c*mix(vec3(.72),uKey*1.05,smoothstep(-.1,.4,d));
 col*=.95+.1*h(floor(vP*1.6));
 gl_FragColor=vec4(col,1.);}`;

const blank=new T.Texture();
function mat(hex,rust=0,kind=0,map){return new T.ShaderMaterial({vertexShader:VS,fragmentShader:FS,side:T.DoubleSide,
 uniforms:{...L,uBase:{value:new T.Color(hex)},uRust:{value:rust},uKind:{value:kind},uSeed:{value:Math.random()*90},uUseMap:{value:map?1:0},uMap:{value:map||blank}}})}
const IRON=()=>mat('#5b5c62',.72),DARK=()=>mat('#2b2426',.45),RUSTY=()=>mat('#8a4318',.9),BRASS=()=>mat('#c58a22',.28,6),GOLD=()=>mat('#dba62c',.12,6),BLACK=()=>mat('#140d0c');

/* ---------- geometry helpers ---------- */
const rnd=(a,b)=>a+Math.random()*(b-a);
function add(g,geo,m,x=0,y=0,z=0,rx=0,ry=0,rz=0){const o=new T.Mesh(geo,m);o.position.set(x,y,z);o.rotation.set(rx,ry,rz);g.add(o);return o}
const grp=(g,x=0,y=0,z=0,rx=0,ry=0,rz=0)=>{const o=new T.Group();o.position.set(x,y,z);o.rotation.set(rx,ry,rz);g.add(o);return o};
/* bevelled, optionally chipped box */
function block(w,h,d,r=2,chip=0){const geo=new T.BoxGeometry(w,h,d,6,4,6),p=geo.attributes.position,v=new T.Vector3(),c=new T.Vector3(),half=new T.Vector3(w/2,h/2,d/2);
 r=Math.min(r,w/2,h/2,d/2);
 /* pull the outer segment rings to the bevel edge */
 const snap=(a,H,n)=>{const i=Math.round((a+H)/(2*H)*n);return i===1?-H+r:i===n-1?H-r:a};
 for(let i=0;i<p.count;i++){v.fromBufferAttribute(p,i);v.set(snap(v.x,half.x,6),snap(v.y,half.y,4),snap(v.z,half.z,6));
  const edge=(Math.abs(v.x)>half.x-.01)+(Math.abs(v.y)>half.y-.01)+(Math.abs(v.z)>half.z-.01)>1;c.copy(v).clamp(half.clone().subScalar(r).negate(),half.clone().subScalar(r));v.sub(c).setLength(r).add(c);
  if(chip&&edge){const k=(a,b,s)=>{const q=Math.sin(a*12.99+b*78.23+s*37.7)*43758.5;return(q-Math.floor(q)-.5)*chip};const x=Math.round(v.x),y=Math.round(v.y),z=Math.round(v.z);v.x+=k(x,y+z,1);v.y+=k(y,x+z,2);v.z+=k(z,x+y,3)}
  p.setXYZ(i,v.x,v.y,v.z)}
 const f=geo.toNonIndexed();f.computeVertexNormals();return f}
const box=(g,m,w,h,d,x,y,z,rx,ry,rz)=>add(g,block(w,h,d,Math.min(2,w/5,h/5,d/5)),m,x,y,z,rx,ry,rz);
const cyl=(g,m,r,len,x,y,z,rx,ry,rz,seg=36,r2=r)=>add(g,new T.CylinderGeometry(r,r2,len,seg),m,x,y,z,rx,ry,rz);
const ball=(g,m,r,x,y,z)=>add(g,new T.SphereGeometry(r,14,10),m,x,y,z);
const torus=(g,m,R,r,x,y,z,rx,ry,rz,arc=PI*2)=>add(g,new T.TorusGeometry(R,r,12,56,arc),m,x,y,z,rx,ry,rz);
const lathe=(g,m,pts,x=0,y=0,z=0)=>add(g,new T.LatheGeometry(pts.map(a=>new T.Vector2(...a)),48),m,x,y,z);
const shape=pts=>{const s=new T.Shape();pts.forEach((p,i)=>s[i?'lineTo':'moveTo'](...p));return s};
function slab(g,m,s,depth,x=0,y=0,z=0,bev=1.2){const geo=new T.ExtrudeGeometry(s,{depth,bevelEnabled:true,bevelSize:bev,bevelThickness:bev,bevelSegments:1,curveSegments:24});geo.translate(0,0,-depth/2);return add(g,geo,m,x,y,z)}
/* flat ring section, both faces */
const ring=(g,m,R,r,depth,x,y,z)=>{const s=new T.Shape().absarc(0,0,R,0,PI*2);s.holes.push(new T.Path().absarc(0,0,r,0,PI*2,true));return slab(g,m,s,depth,x,y,z)};
const rivet=(g,m,x,y,z,r=2.6)=>ball(g,m,r,x,y,z);
const tube=(g,m,pts,r)=>add(g,new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(a=>new T.Vector3(...a))),60,r,10),m);
function paint(w,h,draw){const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'),w,h);return new T.CanvasTexture(c)}

/* ---------- the 24 lots ---------- */
function wheel(g,R,rim,hub,boss){const iron=rim;ring(g,iron,R,R*.8,R*.2,0,0,0);
 torus(g,iron,R*.9,R*.035,0,0,R*.11);torus(g,iron,R*.9,R*.035,0,0,-R*.11);
 for(let i=0;i<6;i++){const a=i*PI/3+.3;cyl(g,iron,R*.055,R*.72,Math.cos(a)*R*.48,Math.sin(a)*R*.48,0,0,0,a-PI/2,14,R*.085)}
 cyl(g,hub,R*.24,R*.3,0,0,0,PI/2);for(let i=0;i<6;i++){const a=i*PI/3;for(const s of[1,-1])rivet(g,boss,Math.cos(a)*R*.165,Math.sin(a)*R*.165,s*R*.155,R*.028)}}
function iBeam(g,len){const s=shape([[-24,-20],[24,-20],[24,-13],[5,-13],[5,13],[24,13],[24,20],[-24,20],[-24,13],[-5,13],[-5,-13],[-24,-13]]);
 const o=slab(g,mat('#56575e',.55),s,len,0,0,0,1);o.rotation.y=PI/2;for(const y of[17,-17])for(const z of[23.5,-23.5])box(g,mat('#d98a17',.3),len,4,2,0,y,z)}
function windowFrame(g,h){const w=62,iron=DARK(),bronze=RUSTY();
 const outline=(W,H)=>{const s=shape([[-W/2,0],[W/2,0],[W/2,H-W/2]]);s.absarc(0,H-W/2,W/2,0,PI);s.lineTo(-W/2,0);return s};
 const o=outline(w,h);const hole=outline(w-14,h-14);o.holes.push(new T.Path(hole.getPoints(24).map(p=>p.clone().add(new T.Vector2(0,7)))));slab(g,iron,o,9);
 for(const x of[-8,8])box(g,iron,3,h-9,4,x,(h-9)/2+3,0);
 for(let y=34;y<h-28;y+=28)box(g,iron,w-12,3,4,0,y,0);
 torus(g,bronze,w/2-3,2,0,h-w/2,5.5,0,0,0,PI);for(const x of[-28,28]){box(g,bronze,3,h-w/2,2,x,(h-w/2)/2,5.5);for(const y of[10,h/2,h-w/2])rivet(g,BRASS(),x,y,7)}
 box(g,bronze,w+8,8,15,0,2,0);ring(g,bronze,8,3,6,0,h+6,0);box(g,iron,14,8,11,0,h-2,0)}

const B={
'red-clay-bricks'(g){const holes=(o,x)=>{for(let i=0;i<3;i++)for(let j=0;j<2;j++)box(o,BLACK(),1,7,9,x,-6+j*12,-12+i*12)};
 for(let r=0;r<4;r++){const n=r==3?1:2;for(let i=0;i<n;i++){const o=grp(g,n==1?-8:(i-.5)*68+(r%2)*9,r*31,rnd(-3,3),0,rnd(-.05,.05)+(r%2?.05:0));add(o,block(65,29,44,3.5,2.2),mat(r%2?'#c23a12':'#d24815',.12,5));holes(o,33);holes(o,-33);
   if(r==3)for(let a=0;a<4;a++)for(let b=0;b<2;b++)box(o,BLACK(),9,1,9,-21+a*14,15,-9+b*18)}}},
'basalt-blocks'(g){[[120,48,82,0,0],[96,42,70,48,.3],[64,40,52,90,-.25]].forEach(([w,h,d,y,a],i)=>add(grp(g,i*-4,y+h/2,0,0,a),block(w,h,d,7,9),mat('#3c3a41',.42,2)))},
'granite-kerbstones'(g){for(let i=0;i<3;i++)add(grp(g,(i-1)*67,0,0,0,rnd(-.03,.03)),block(63,56,52,9,4),mat('#7b7a7c',.22,2))},
'burma-teak-floorboards'(g){for(let i=0;i<7;i++){const o=grp(g,rnd(-6,6),i*11,rnd(-2,2));box(o,mat(i%2?'#a95f18':'#bd7120',0,1),190,9,64);box(o,mat('#7a400f',0,1),196,3,58)}},
'teak-rafters'(g){for(let r=0;r<3;r++)for(let i=0;i<2;i++){const o=grp(g,rnd(-6,6),r*25,(i-.5)*27);box(o,mat('#a55a19',.12,1),196,22,23);for(const x of[98.5,-98.5]){ring(o,mat('#8a4a14'),7,6,1,x,0,0).rotation.y=PI/2;ring(o,mat('#8a4a14'),3.5,2.6,1,x,0,0).rotation.y=PI/2}}
 const band=DARK();for(const x of[-48,52]){box(g,band,11,3,60,x,63,0);box(g,band,11,3,60,x,-13,0);for(const z of[29,-29]){box(g,band,11,79,3,x,25,z);for(const y of[0,50])rivet(g,IRON(),x,y,z*1.08)}}},
'mangalore-roof-tiles'(g){const s=new T.Shape(),f=x=>x<-30?Math.cos((x+45)/15*PI/2)*13:x>30?Math.cos((x-45)/15*PI/2)*10:Math.sin(x/30*PI)*2.5;
 s.moveTo(-58,f(-58));for(let x=-55;x<=58;x+=4)s.lineTo(x,f(x));for(let x=58;x>=-58;x-=4)s.lineTo(x,f(x)-8);
 for(let i=0;i<4;i++){const o=grp(g,i*3,i*17,i*-5,0,rnd(-.04,.04));slab(o,mat(i%2?'#cc5316':'#dd631b',.14,5),s,100,0,0,0,1);box(o,mat('#a83f10',.2,5),56,5,8,0,4,44)}},
'terrazzo-floor-slabs'(g){['#4a4446','#8d4a2c','#8a8580'].forEach((c,i)=>add(grp(g,rnd(-4,4),i*33,rnd(-4,4),0,rnd(-.1,.1)),block(120,23,120,3,1),mat(c,.04,3)))},
'steel-i-beams'(g){for(let i=0;i<3;i++)iBeam(grp(g,(i-1)*5,i*45,(1-i)*7),200)},
'cast-iron-pipe-lengths'(g){[[-38,0],[38,0],[0,62]].forEach(([x,y])=>{const o=grp(g,x,y,0);const body=mat('#55565d',.62);
 lathe(o,body,[[25,-80],[31,-80],[31,80],[25,80],[25,-80]]).rotation.x=PI/2;
 for(const z of[-76,76,58]){const r=z==58?33:36.5;ring(o,RUSTY(),r,26,z==58?5:10,0,0,z);if(z!=58)for(let i=0;i<8;i++){const a=i*PI/4,s=z>0?1:-1;rivet(o,DARK(),Math.cos(a)*31,Math.sin(a)*31,z+s*6,3)}}})},
'brass-valve-wheels'(g){const a=grp(g,-32,-6,28,0,.12);wheel(a,56,mat('#b9821f',.38,6),BRASS(),GOLD());ring(a,BLACK(),7,3,2,0,0,20);
 const b=grp(g,44,34,-30,0,-.1);wheel(b,48,mat('#a8721b',.45,6),BRASS(),GOLD())},
'pump-flywheel'(g){wheel(g,80,mat('#55545a',.55),mat('#5a4438',.6),BRASS());torus(g,mat('#d9720f',.3),80,3,0,0,8);torus(g,mat('#d9720f',.3),80,3,0,0,-8);
 cyl(g,IRON(),12,70,0,0,0,PI/2);for(const[r,l,z]of[[21,8,18],[15,16,32],[9,14,45],[13,10,53]])cyl(g,BRASS(),r,l,0,0,z,PI/2,0,0,z==53?6:28)},
'factory-bell'(g){lathe(g,mat('#c2861d',.22,6),[[0,66],[18,64],[25,58],[30,44],[33,10],[39,-20],[50,-40],[63,-52],[66,-60],[58,-62],[44,-46],[30,-20],[26,40],[0,54]]);
 for(const[r,y]of[[31,38],[34,4],[50,-40],[65,-55]])torus(g,GOLD(),r,2,0,y,0,PI/2);cyl(g,BRASS(),13,12,0,70,0);
 cyl(g,DARK(),3,60,0,-30,0);ball(g,RUSTY(),10,0,-66,0);cyl(g,BRASS(),4,10,0,-77,0);
 box(g,IRON(),112,16,26,0,82,0);torus(g,DARK(),10,4,0,93,0);
 for(const s of[1,-1]){box(g,IRON(),14,64,20,s*58,62,0,0,0,s*.14);box(g,IRON(),22,20,30,s*55,92,0);for(const y of[34,92])for(const z of[16,-16])rivet(g,BRASS(),s*(y==92?55:62),y,z,3.5)
  box(g,RUSTY(),18,22,26,s*62,30,0)}},
'pressure-gauges'(g){const dial=max=>paint(256,256,(c)=>{c.fillStyle='#efe4c8';c.fillRect(0,0,256,256);c.translate(128,128);c.strokeStyle=c.fillStyle='#1b120d';c.font='bold 22px sans-serif';c.textAlign='center';c.textBaseline='middle';
   for(let i=0;i<=30;i++){const a=PI*.75+i/30*PI*1.5;c.lineWidth=i%5?2:5;c.beginPath();c.moveTo(Math.cos(a)*(i%5?108:100),Math.sin(a)*(i%5?108:100));c.lineTo(Math.cos(a)*118,Math.sin(a)*118);c.stroke();if(!(i%5))c.fillText(i/5*max/6,Math.cos(a)*80,Math.sin(a)*80)}
   c.fillText('psi',0,52);c.lineWidth=7;c.beginPath();c.moveTo(-14,14);c.lineTo(52,-58);c.stroke();c.beginPath();c.arc(0,0,11,0,7);c.fill()});
 const gauge=(x,y,R,max,z)=>{const o=grp(g,x,y,z);cyl(o,mat('#6b5348',.6),R,R*.55,0,0,0,PI/2);torus(o,BRASS(),R*.9,R*.1,0,0,R*.28);add(o,new T.CircleGeometry(R*.85,48),mat('#fff',0,0,dial(max)),0,0,R*.285);
  for(let i=0;i<4;i++){const a=PI/4+i*PI/2;rivet(o,GOLD(),Math.cos(a)*R*.9,Math.sin(a)*R*.9,R*.36,2.2)}ring(o,DARK(),R*.7,R*.55,3,0,0,-R*.3)};
 gauge(0,58,44,600,0);gauge(-58,8,32,250,6);gauge(58,8,32,250,6);
 box(g,IRON(),38,34,30,0,-18,0);cyl(g,BRASS(),10,36,0,8,0);
 for(const s of[1,-1]){cyl(g,BRASS(),9,30,s*32,-15,2,0,0,PI/2);cyl(g,GOLD(),13,10,s*24,-15,2,0,0,PI/2,6);tube(g,BRASS(),[[s*42,-15,2],[s*56,-14,3],[s*58,-2,5],[s*58,-16+2,5]],7)}
 cyl(g,BRASS(),11,26,0,-46,0);cyl(g,GOLD(),18,13,0,-62,0,0,0,0,6);cyl(g,BRASS(),10,18,0,-77,0)},
'brass-door-handles'(g){const plate=shape([[0,100],[9,88],[7,80],[17,72],[17,45],[12,36],[14,-50],[19,-60],[10,-78],[13,-86],[0,-98],[-13,-86],[-10,-78],[-19,-60],[-14,-50],[-12,36],[-17,45],[-17,72],[-7,80],[-9,88]]);
 [-1,1].forEach(s=>{const o=grp(g,s*34,0,0,0,-s*.12);slab(o,mat('#b98520',.3,6),plate,7,0,0,0,2.5);
  for(const y of[78,-70])ball(o,DARK(),4,0,y,6);ring(o,BRASS(),6,2,3,0,-22,6);box(o,BLACK(),4,13,1,0,-29,6.5);
  cyl(o,BRASS(),13,7,0,42,8,PI/2);cyl(o,GOLD(),8,22,0,42,18,PI/2);
  tube(o,mat('#d29c28',.14,6),[[0,42,27],[s*16,42,29],[s*36,45,28],[s*50,38,27]],7);ball(o,GOLD(),9,s*50,38,27);ball(o,GOLD(),9,0,42,28)})},
'clock-mechanism'(g){const gear=(x,y,z,R,N,m)=>{const pts=[];for(let i=0;i<N*4;i++){const a=i/(N*4)*PI*2,r=i%4<2?R:R*.87;pts.push([Math.cos(a)*r,Math.sin(a)*r])}
   const s=shape(pts);for(let i=0;i<5;i++){const h=new T.Path(),a=i*PI*.4;h.absarc(Math.cos(a)*R*.5,Math.sin(a)*R*.5,R*.2,0,PI*2,true);s.holes.push(h)}const o=grp(g,x,y,z);slab(o,m,s,6,0,0,0,.8);cyl(o,DARK(),R*.14,12,0,0,0,PI/2);o.userData.spin=(N%2?1:-1)*8/N;return o};
 const iron=mat('#4f4a4e',.6);for(const x of[-46,46])for(const z of[-24,24]){box(g,iron,11,190,11,x*.92,0,z,0,0,x>0?.09:-.09);box(g,iron,24,10,18,x*1.12,-97,z)}
 for(const y of[-52,8,88])for(const z of[-24,24]){box(g,iron,96,8,8,0,y,z);for(const x of[-40,40])rivet(g,BRASS(),x,y,z+Math.sign(z)*5,3)}
 gear(-20,42,14,30,18,BRASS());gear(22,66,31,34,24,GOLD());gear(18,20,0,26,15,mat('#9c6a18',.3,6));gear(-6,74,-12,22,13,BRASS());gear(-16,6,26,16,11,GOLD());
 ring(g,BRASS(),25,19,4,22,66,37);box(g,BLACK(),3,20,2,22,74,40);box(g,BLACK(),14,3,2,28,66,40);
 cyl(g,mat('#7c3a14',.6),17,52,-14,-42,0,0,0,PI/2);for(let x=-36;x<12;x+=6)torus(g,DARK(),17.5,1.4,x,-42,0,0,PI/2);
 cyl(g,BRASS(),3,80,4,-38,18);cyl(g,GOLD(),18,8,4,-80,18,PI/2);ball(g,BRASS(),5,4,-80,24);box(g,iron,104,9,58,0,100,0).scale.set(.9,.5,.8)},
'marquee-letters'(g){const P=(pts)=>pts.reduce((s,p,i)=>(s[i?'lineTo':'moveTo'](...p),s),new T.Path());
 const A=shape([[-36,-50],[-10,50],[12,50],[36,-50],[15,-50],[10,-28],[-10,-28],[-15,-50]]);A.holes.push(P([[-6,-10],[6,-10],[0,20]]));
 const Bs=new T.Shape();Bs.moveTo(-28,-50);Bs.lineTo(6,-50);Bs.bezierCurveTo(40,-50,40,-4,14,2);Bs.bezierCurveTo(36,10,34,50,4,50);Bs.lineTo(-28,50);
 Bs.holes.push(P([[-10,12],[-10,32],[6,32],[10,22],[6,12]]),P([[-10,-32],[-10,-10],[8,-10],[13,-21],[8,-32]]));
 const C=new T.Shape();C.absarc(0,0,50,.75,PI*2-.75);C.absarc(0,0,26,PI*2-.95,.95,true);
 const bulbs={a:[[-25,-42],[-18,-16],[-11,12],[-3,40],[7,40],[14,12],[21,-16],[26,-42]],b:[[-19,-40],[-19,-14],[-19,14],[-19,40],[0,42],[0,1],[0,-41],[17,24],[20,-22]],c:[...Array(10)].map((_,i)=>{const a=1+i*(PI*2-2)/9;return[Math.cos(a)*38,Math.sin(a)*38]})};
 [[A,'a','#c9901f',-72,-4,26,.09],[Bs,'b','#c4480f',4,28,-10,-.04],[C,'c','#5d5a60',80,-2,12,-.09]].forEach(([s,k,col,x,y,z,r])=>{const o=grp(g,x,y,z,0,0,r);slab(o,mat(col,.42),s,20,0,0,0,2);
  for(const[bx,by]of bulbs[k])for(const f of[1]){ring(o,DARK(),6,3.5,2,bx,by,13*f);ball(o,mat('#ffd45a',0,6),4.3,bx,by,13*f)}
  for(const[bx,by]of bulbs[k].filter((_,i)=>!(i%3)))rivet(o,IRON(),bx,by,-13,3)})},
'riveted-steel-panels'(g){for(let i=0;i<3;i++){const o=grp(g,(i-1)*34,i*-9,(i-1)*32,0,0,rnd(-.03,.03));box(o,mat('#66666c',.5),110,116,11);
  for(let k=-2;k<=2;k++)for(const s of[1,-1])for(const f of[1,-1]){rivet(o,BRASS(),k*24,s*50,f*6,4);rivet(o,BRASS(),s*47,k*24,f*6,4)}}},
'projection-room-doors'(g){const steel=()=>mat('#55585e',.55);for(const x of[-73,73])box(g,mat('#7a3d18',.7),9,196,15,x,0,0);box(g,mat('#7a3d18',.7),155,9,15,0,98,0);
 [-1,1].forEach(s=>{const o=grp(g,s*35,0,3);box(o,steel(),66,186,9);for(const f of[1,-1]){const z=f*5.5;
   box(o,BRASS(),36,28,3,0,52,z);box(o,mat('#1f4b5a',0,4),28,20,2,0,52,z+f*1.6);
   box(o,BRASS(),7,36,3,-s*23,-8,z);tube(o,GOLD(),[[-s*23,-22,z],[-s*23,-20,z+f*9],[-s*23,4,z+f*9],[-s*23,6,z]],2.6);
   for(let y=-84;y<=84;y+=24){rivet(o,IRON(),s*29,y,z,2.4);rivet(o,IRON(),-s*29,y,z,2.4)}
   for(const y of[66,-62])box(o,DARK(),9,22,4,s*31,y,z)}})},
'stained-glass-fanlight'(g){const R=108,cols=['#1d7f80','#e8780c','#b32014','#e8a516'];const frame=mat('#4f4a4e',.6);
 const sector=(r0,r1,a0,a1)=>{const s=new T.Shape();s.absarc(0,0,r1,a0,a1);s.absarc(0,0,r0,a1,a0,true);return s};
 for(let i=0;i<11;i++){const a=i*PI/11;slab(g,mat(cols[[0,1,2,1][i%4]],0,4),sector(34,R-20,a,a+PI/11),3,0,0,0,0);slab(g,mat(cols[[1,0,3,2][i%4]],0,4),sector(R-18,R-4,a,a+PI/11),3,0,0,0,0)}
 for(let i=0;i<=11;i++){const a=i*PI/11;box(g,DARK(),R-30,3,6,Math.cos(a)*(R+26)/2,Math.sin(a)*(R+26)/2,0,0,0,a)}
 slab(g,mat('#b32014',0,4),sector(0.1,32,0,PI),3,0,0,0,0);for(let i=1;i<7;i++){const a=i*PI/7;box(g,DARK(),26,2,5,Math.cos(a)*19,Math.sin(a)*19,0,0,0,a)}
 for(const r of[33,R-19])torus(g,DARK(),r,2.6,0,0,0,0,0,0,PI);slab(g,frame,sector(R-4,R+10,0,PI),12);torus(g,RUSTY(),R+10,2.5,0,0,0,0,0,0,PI);
 box(g,frame,R*2+22,14,14,0,-6,0);for(let i=0;i<=8;i++){const a=i*PI/8;for(const z of[8,-8])rivet(g,BRASS(),Math.cos(a)*(R+3),Math.sin(a)*(R+3),z,3)}},
'skylight-glass-panels'(g){const o=grp(g,0,0,0,.5);const fr=()=>mat('#6a3a20',.7);for(const x of[-58,0,58]){box(o,mat('#1c6f77',0,4),53,5,86,x,14,0)}
 for(const x of[-87,-29,29,87]){box(o,fr(),8,11,100,x,15,0);for(const z of[-42,0,42])rivet(o,BRASS(),x,22,z,2.8)}
 for(const z of[47,-47]){box(o,fr(),182,11,9,0,15,z);box(o,mat('#4b4850',.6),182,24,7,0,-2,z)}for(const x of[88,-88])box(o,mat('#4b4850',.6),7,24,100,x,-2,0);
 for(const x of[-58,0,58])box(o,mat('#1c6f77',0,4),51,3,86,x,-13,0);for(const x of[-87,-29,29,87]){box(o,fr(),8,5,98,x,-16,0)}
 for(const z of[52,-52])for(let x=-80;x<=80;x+=32)rivet(o,BRASS(),x,-2,z)},
'ticket-booth'(g){const red=()=>mat('#b31f16',.22),gold=()=>mat('#c28c22',.35,6);const sign=paint(256,64,(c)=>{c.fillStyle='#8f1a12';c.fillRect(0,0,256,64);c.fillStyle='#f0c04a';c.font='bold 42px Oswald,Impact,sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillText('TICKETS',128,35)});
 box(g,mat('#6b3a1c',.5,1),108,14,92,0,7,0);box(g,red(),92,72,78,0,50,0);box(g,mat('#7a1610',.2),88,84,72,0,128,0);
 for(let s=0;s<4;s++){const o=grp(g,0,0,0,0,s*PI/2),d=s%2?47:40,w=s%2?60:74;
  box(o,gold(),w,4,3,0,76,d);box(o,gold(),w,4,3,0,24,d);for(const x of[-w/2,w/2])box(o,gold(),4,54,3,x,50,d);box(o,red(),w-14,36,3,0,50,d-.5);
  for(const x of[-w/4,w/4]){box(o,mat('#2e5868',0,4),w/2-7,62,2,x,128,d-3.5);ring(o,gold(),0.1+2,1,2,x,128,d)}
  for(const x of[-w/2,0,w/2])box(o,gold(),4,70,5,x,128,d-2);box(o,gold(),w,5,6,0,94,d-2);box(o,gold(),w,5,6,0,163,d-2)}
 torus(g,gold(),11,2.5,0,104,39,0,0,0,PI);box(g,BLACK(),22,11,2,0,98,37);box(g,gold(),40,4,12,0,91,42);
 for(const x of[-44,44])for(const z of[-37,37])box(g,gold(),8,156,8,x,90,z);
 box(g,red(),102,8,88,0,170,0);box(g,gold(),112,6,98,0,177,0);box(g,red(),84,24,6,0,192,38);add(g,new T.PlaneGeometry(76,19),mat('#fff',0,0,sign),0,192,41.5);
 box(g,gold(),90,5,10,0,206,38);box(g,red(),90,12,70,0,186,-4);cyl(g,gold(),7,12,0,215,30,0,0,0,12,2)},
'cast-iron-seat-frames'(g){[[-52,0,24,1],[62,14,-30,.85]].forEach(([x,y,z,k])=>{const o=grp(g,x,y,z,0,-.15);o.scale.setScalar(k);const m=mat('#4e4a50',.6),e=mat('#8a4a1c',.7);
 tube(o,m,[[-46,-90,0],[-32,-55,0],[-30,-8,0],[-34,35,0],[-40,66,0],[-30,84,0],[-18,76,0],[-23,66,0]],6.5);
 tube(o,m,[[-34,12,0],[0,16,0],[28,12,0],[42,18,0],[44,32,0],[32,34,0],[31,26,0]],6.5);
 tube(o,m,[[24,12,0],[28,-35,0],[34,-70,0],[46,-90,0]],6.5);tube(o,e,[[-30,-50,0],[0,-28,0],[30,-50,0]],4.5);
 ring(o,m,21,15,9,-2,-9,0);for(let i=0;i<4;i++)box(o,m,32,4,5,-2,-9,0,0,0,i*PI/4);
 for(const f of[6,-6]){ball(o,BRASS(),6,-2,-9,f);ball(o,BRASS(),4,-30,14,f);ball(o,BRASS(),4,26,13,f)}
 for(const bx of[-46,46]){box(o,m,28,9,18,bx,-93,0);rivet(o,BRASS(),bx,-88,7,3)}})},
'cast-iron-window-frames'(g){windowFrame(grp(g,-38,0,20,0,.12),190);windowFrame(grp(g,42,8,-22,0,.06),166)},
'wrought-iron-balustrade'(g){const iron=mat('#4d4a50',.55);for(const x of[-100,100]){box(g,iron,15,128,15,x,0,0);box(g,iron,26,12,26,x,-66,0);box(g,iron,22,8,22,x,66,0);ball(g,RUSTY(),10,x,78,0);for(const y of[-66,62])for(const s of[14,-14])rivet(g,BRASS(),x,y,s,2.6)}
 box(g,iron,196,11,14,0,50,0);box(g,RUSTY(),196,4,16,0,58,0);box(g,iron,196,7,9,0,32,0);box(g,iron,196,9,11,0,-52,0);
 for(const x of[-78,-18,18,78]){cyl(g,iron,3.6,102,x,-1,0);for(const y of[-30,4])ball(g,RUSTY(),6.5,x,y,0)}
 for(const x of[-48,48]){const sp=(cx,cy,a0,dir)=>[...Array(22)].map((_,i)=>{const t=i/21,a=a0+dir*t*PI*2.1,r=16-11*t;return[cx+Math.cos(a)*r,cy+Math.sin(a)*r,0]});
  const top=sp(x,12,PI*1.5,1),bot=sp(x,-32,PI*.5,1);tube(g,iron,[...top.reverse(),...bot],3.8);ball(g,BRASS(),4.5,x,-10,0)}
 cyl(g,iron,3.6,102,0,-1,0)}
};

/* ---------- renderer: colour pass, normal pass, then ink + rim in one composite ---------- */
let R;
try{R=new T.WebGLRenderer({alpha:true,antialias:false,premultipliedAlpha:false});if(!R.capabilities.isWebGL2&&!R.extensions.has('WEBGL_depth_texture'))R=null}catch(e){R=null}
const scene=new T.Scene(),cam=new T.PerspectiveCamera(28,1,10,4000),spinY=new T.Group(),tilt=new T.Group();tilt.add(spinY);scene.add(tilt);
let rtC,rtN,quad,quadScene,quadCam,comp,normMat;
if(R){
 R.outputEncoding=T.LinearEncoding;R.setClearColor(0,0);
 rtC=new T.WebGLRenderTarget(4,4);rtC.depthTexture=new T.DepthTexture(4,4,T.UnsignedIntType);rtN=new T.WebGLRenderTarget(4,4);
 normMat=new T.MeshNormalMaterial({side:T.DoubleSide,flatShading:false});
 comp=new T.ShaderMaterial({uniforms:{tC:{value:rtC.texture},tN:{value:rtN.texture},tD:{value:rtC.depthTexture},px:{value:new T.Vector2()},w:{value:2},uRim:L.uRim,uDir:L.uDir,near:{value:10},far:{value:4000}},
  vertexShader:'varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}',
  fragmentShader:`uniform sampler2D tC,tN,tD;uniform vec2 px;uniform float w,near,far;uniform vec3 uRim,uDir;varying vec2 v;
  float z(vec2 u){float d=texture2D(tD,u).x;return near*far/(far-d*(far-near));}
  void main(){vec4 c=texture2D(tC,v);vec2 o=px*w;float zc=z(v),lap=0.,ne=0.,am=c.a;vec3 nc=texture2D(tN,v).rgb;
   for(int i=0;i<4;i++){vec2 d=i==0?vec2(1,0):i==1?vec2(0,1):i==2?vec2(.707,.707):vec2(.707,-.707);
    float za=z(v+d*o),zb=z(v-d*o);lap=max(lap,abs(za+zb-2.*zc)/zc);
    ne=max(ne,max(distance(nc,texture2D(tN,v+d*o).rgb),distance(nc,texture2D(tN,v-d*o).rgb)));
    am=max(am,max(texture2D(tC,v+d*o*1.5).a,texture2D(tC,v-d*o*1.5).a));}
   float ink=max(smoothstep(.004,.009,lap),smoothstep(.28,.45,ne))*c.a;
   vec2 rd=normalize(vec2(-uDir.x,.25))*px*w*3.2;
   float rim=c.a*(1.-texture2D(tC,v+rd).a);
   float inner=c.a*smoothstep(.006,.02,(z(v+rd*.8)-zc)/zc);
   vec3 col=mix(c.rgb,uRim*1.12,max(rim,inner*.8));
   col=mix(col,vec3(.07,.035,.03),ink);
   gl_FragColor=vec4(mix(vec3(.07,.035,.03),col,step(.5,c.a)),max(c.a,am));}`,transparent:true,blending:T.NoBlending});
 quadScene=new T.Scene();quadCam=new T.OrthographicCamera(-1,1,1,-1,0,1);quadScene.add(new T.Mesh(new T.PlaneGeometry(2,2),comp));
}

/* ---------- dialog ---------- */
const d=document.createElement('dialog');d.id='look';d.setAttribute('aria-labelledby','cap');
d.innerHTML='<div id="glow"></div><div id="space" role="img"></div><div id="cap" aria-live="polite"></div><button id="shut" aria-label="Close">✕</button><button id="prv" aria-label="Previous item">‹</button><button id="nxt" aria-label="Next item">›</button>';
document.body.appendChild(d);
const sp=$('#space');if(R)sp.appendChild(R.domElement);
let cur=0,yaw=0,pitch=0,vy=0,zm=1,auto=true,radius=100,parts=[],spins=[],born=0,raf=0,last=0;const pts=new Map();let gapWas=0;
const clampN=(v,a,b)=>Math.min(b,Math.max(a,v));

function build(name){
 spinY.traverse(o=>{if(o.isMesh){o.geometry.dispose();o.material.uniforms?.uMap.value!==blank&&o.material.uniforms?.uMap.value.dispose();o.material.dispose()}});
 spinY.clear();const g=new T.Group();B[slug(name)](g);spinY.add(g);
 const bb=new T.Box3().setFromObject(g),c=bb.getCenter(new T.Vector3());g.position.sub(c);
 radius=bb.getSize(new T.Vector3()).length()/2;
 parts=[...g.children];parts.forEach((p,i)=>{p.userData.home=p.position.clone();p.userData.from=new T.Vector3(rnd(-1,1),rnd(-.6,1),rnd(-1,1)).multiplyScalar(radius*2.2);p.userData.wait=Math.min(i*18,450)});
 spins=[];g.traverse(o=>o.userData.spin&&spins.push(o))}

function size(){const w=sp.clientWidth,h=sp.clientHeight,dpr=Math.min(devicePixelRatio||1,2),ss=Math.min(dpr*1.5,2.5);
 R.setPixelRatio(dpr);R.setSize(w,h);const W=Math.round(w*ss),H=Math.round(h*ss);
 if(rtC.width!==W||rtC.height!==H){rtC.setSize(W,H);rtN.setSize(W,H)}
 comp.uniforms.px.value.set(1/W,1/H);comp.uniforms.w.value=1.15*ss;cam.aspect=w/h;cam.updateProjectionMatrix()}

function draw(){
 /* keep the model clear of the caption: fit into the upper part of the screen */
 const t=Math.tan(cam.fov*PI/360),h=sp.clientHeight,cap=Math.min($('#cap').offsetHeight+30,h*.42),free=(h-cap)/h;
 const dist=radius/(t*Math.min(free*.98,cam.aspect*.94))/zm;
 cam.position.set(0,0,dist);cam.setViewOffset(sp.clientWidth,h,0,cap/2,sp.clientWidth,h);
 cam.near=Math.max(5,dist-radius*4);cam.far=dist+radius*5;cam.updateProjectionMatrix();comp.uniforms.near.value=cam.near;comp.uniforms.far.value=cam.far;
 spinY.rotation.y=yaw;tilt.rotation.x=pitch;mood(yaw);
 scene.overrideMaterial=null;R.setRenderTarget(rtC);R.clear();R.render(scene,cam);
 scene.overrideMaterial=normMat;R.setRenderTarget(rtN);R.clear();R.render(scene,cam);
 scene.overrideMaterial=null;R.setRenderTarget(null);R.clear();R.render(quadScene,quadCam);
 const s=d.style;s.setProperty('--glow','#'+L.uRim.value.getHexString());s.setProperty('--deep','#'+L.uShade.value.getHexString())}

function loop(now){
 if(!d.open)return;const dt=Math.min(now-last,50)/16.7;last=now;
 if(!pts.size){yaw+=vy*dt;vy*=Math.pow(.93,dt);if(auto&&Math.abs(vy)<.002)yaw+=.006*dt}
 const age=now-born;parts.forEach(p=>{const u=p.userData,k=reduce?1:clampN((age-u.wait)/800,0,1),e=1-Math.pow(1-k,3);p.position.copy(u.home).addScaledVector(u.from,1-e)});
 if(!reduce)spins.forEach(o=>o.rotation.z+=.008*o.userData.spin*dt);
 draw();raf=requestAnimationFrame(loop)}

function show(n){
 cur=(n+cart.length)%cart.length;const c=cart[cur],l=line(c),name=l.it[0];
 $('#cap').innerHTML=`<b>${name}</b><p>${c.q} × from ${l.site}, ${inr(l.t)}</p><p>${l.it[1]}</p><p><small>${R?'Drag to turn it and watch the light change. Pinch or scroll to zoom.':'3D is not available in this browser, so here is the drawing.'}</small></p>`;
 $('#prv').hidden=$('#nxt').hidden=cart.length<2;sp.setAttribute('aria-label','3D model of '+name+'. Use the arrow keys to turn it.');
 if(!R){sp.innerHTML=`<img alt="" src="${art(name)}">`;return}
 build(name);yaw=-.55;pitch=.32;vy=0;zm=1;auto=!reduce;born=last=performance.now();size();
 cancelAnimationFrame(raf);raf=requestAnimationFrame(loop)}

function dress(){$('#cartBox').querySelectorAll('.ci').forEach((row,n)=>{const c=cart[n],l=line(c),b=document.createElement('button');b.type='button';b.className='see';b.dataset.v=n;
 b.innerHTML=`<img class="thumb" src="${art(l.it[0])}" alt=""><span><b>${c.q} × ${l.it[0]}</b><small>${l.site}</small><small>View in 3D</small></span>`;row.firstElementChild.replaceWith(b)})}
$('#cartBox').onclick=e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.v!==undefined){d.showModal();show(+b.dataset.v)}else{cart.splice(+b.dataset.n,1);saveCart()}};
$('#shut').onclick=()=>d.close();$('#prv').onclick=()=>show(cur-1);$('#nxt').onclick=()=>show(cur+1);
d.onclose=()=>{cancelAnimationFrame(raf);pts.clear()};
addEventListener('resize',()=>{if(d.open&&R)size()});
const zoom=k=>zm=clampN(zm*k,.6,2.4),gap=()=>{const[a,b]=[...pts.values()];return Math.hypot(a.x-b.x,a.y-b.y)};
sp.onpointerdown=e=>{sp.setPointerCapture(e.pointerId);pts.set(e.pointerId,{x:e.clientX,y:e.clientY});auto=false;vy=0;if(pts.size===2)gapWas=gap()};
sp.onpointermove=e=>{const p=pts.get(e.pointerId);if(!p)return;const dx=e.clientX-p.x,dy=e.clientY-p.y;p.x=e.clientX;p.y=e.clientY;
 if(pts.size===2){const g=gap();zoom(g/(gapWas||g));gapWas=g}else{vy=dx*.009;yaw+=vy;pitch=clampN(pitch+dy*.007,-1.3,1.3)}};
sp.onpointerup=sp.onpointercancel=e=>pts.delete(e.pointerId);
sp.addEventListener('wheel',e=>{e.preventDefault();zoom(e.deltaY<0?1.08:1/1.08)},{passive:false});
d.onkeydown=e=>{const k={ArrowLeft:[-.22,0],ArrowRight:[.22,0],ArrowUp:[0,-.15],ArrowDown:[0,.15]}[e.key];if(!k)return;e.preventDefault();auto=false;vy=0;yaw+=k[0];pitch=clampN(pitch+k[1],-1.3,1.3)};
const was=renderCart;renderCart=()=>{was();dress()};dress();
window.dgp3d={models:Object.keys(B),set:(a,b)=>{yaw=a;if(b!==undefined)pitch=b;auto=false;vy=0;born=-1e5}};
})();
