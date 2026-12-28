
const $=s=>document.querySelector(s),clamp=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),lerp=(a,b,t)=>a+(b-a)*t,rnd=(a,b)=>a+Math.random()*(b-a),eo=t=>1-Math.pow(1-t,3);
const reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;
document.documentElement.classList.add('lock');
/* ---------- LANDING ---------- */
const cv=$('#cv'),cx=cv.getContext('2d'),V={bg:$('#vBg'),br:$('#vBr'),go:$('#vGo')},vShop=$('#vShop'),IM={};
const INK={"d": [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1], "p": [1, 1, 1, 1, 1, 0, 1, 1, 1, 1, 1, 0, 0, 1, 1, 1, 0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0]},GRID={d:{c:18,r:6},p:{c:30,r:8}};
const TB=.6,TG=.5,BGA=.66,GO_RATE=1.7,GO_FLARE=7.6,B=[];
const PAL_D=['#b8532b','#8a8a8a','#3b2a26','#ff5a1f'],PAL_P=['#3fae5a','#2e7d46','#e8d27a','#9be0a8'];
let W=0,H=0,D=1,SPLIT=0,phase='load',T=0,t0=0,sk=0,lastNow=0,bgA=0,TT=0,tx0=0,snap=null,blocks=[],embers=[],lbv=9,lbl=-1,skipped=false,sy=0,nextGlint=0;
const R={},tiles={d:[],p:[]},fx=[],ev={};

/* ----- layout: DESTRUCT on top, GO + PROFIT on the row below ----- */
function size(){D=Math.min(devicePixelRatio||1,2);W=innerWidth;H=innerHeight;cv.width=Math.round(W*D);cv.height=Math.round(H*D);layout()}
function layout(){
 const top=H*.09+12,bot=H*.91-(W<700?175:150),avail=bot-top,DW=.986,DX=.0067,DY=.0353,PY=.0245,GW=.976,GX=.014,GY=.03;B.length=0;
 if(W/H>=.85){
  /* one row: DESTRUCT - GO - PROFIT, baselines aligned */
  const k=1.45,sep=.9,h=Math.min(W*.92/(5.645+3.81+1.917*k+2*sep),avail*.82/k),hg=h*k,gw=hg*1.917,dw=5.645*h,pw=3.81*h,sp=sep*h,x0=(W-(dw+gw+pw+2*sp))/2,yb=top+(avail-hg)/2+hg,gI=x0+dw+sp,pI=gI+gw+sp;
  const Dw=dw/DW,Dh=Dw*283/1500,Pw=pw/DW,Ph=Pw*409/1500,Fw=gw/GW,Fh=Fw*9/16;
  R.d={x:x0-DX*Dw,y:yb-(DY+.9258)*Dh,w:Dw,h:Dh};R.g={x:gI-GX*Fw,y:yb-.935*Fh,w:Fw,h:Fh};R.p={x:pI-DX*Pw,y:yb-(PY+.9487)*Ph,w:Pw,h:Ph};
  const bw=Math.max(.3*h,8),bh=Math.max(.085*h,4),by=yb-h*.5-bh/2;
  B.push({x:x0+dw+sp/2-bw/2,y:by,w:bw,h:bh},{x:gI+gw+sp/2-bw/2,y:by,w:bw,h:bh});SPLIT=yb-h*.5;
 }else{
  /* narrow screens: stacked, with the bars between rows */
  let wD=.9*W,wG=.6*W,wP=.9*W,gp=.06*W;const tot=wD*.1771+wG/1.917+wP*.2624+2*gp,s=Math.min(1,avail/tot);wD*=s;wG*=s;wP*=s;gp*=s;
  const hD=wD*.1771,hG=wG/1.917,hP=wP*.2624,y0=top+(avail-tot*s)/2,yG=y0+hD+gp,yP=yG+hG+gp;
  const Dw=wD/DW,Dh=Dw*283/1500,Pw=wP/DW,Ph=Pw*409/1500,Fw=wG/GW,Fh=Fw*9/16;
  R.d={x:(W-Dw)/2,y:y0-DY*Dh,w:Dw,h:Dh};R.g={x:(W-Fw)/2,y:yG-GY*Fh,w:Fw,h:Fh};R.p={x:(W-Pw)/2,y:yP-PY*Ph,w:Pw,h:Ph};
  const bw=Math.max(.16*W*s,10),bh=Math.max(.012*W*s,4);
  B.push({x:(W-bw)/2,y:y0+hD+gp/2-bh/2,w:bw,h:bh},{x:(W-bw)/2,y:yG+hG+gp/2-bh/2,w:bw,h:bh});SPLIT=y0+hD+gp/2;
 }
 const bw=R.d.w/.835*1.05,bh=bw*9/16;R.b={x:R.d.x+R.d.w/2-.505*bw,y:R.d.y+R.d.h*1.02-.637*bh,w:bw,h:bh};
}
/* ----- tiles ----- */
function buildTiles(){
 for(const k of['d','p']){const g=GRID[k];tiles[k]=[];
  INK[k].forEach((on,i)=>{if(!on)return;const c=i%g.c,r=(i/g.c)|0;
   tiles[k].push({c,r,u:(c+.5)/g.c,v:(r+.5)/g.r,hit:false,done:false,st:1e9,dur:1,a:rnd(-1,1),b:rnd(0,1),k1:rnd(.18,.34),k2:rnd(.22,.46),k3:rnd(.08,.2),k4:rnd(.12,.3)})});}
 for(const t of tiles.d){const rank=GRID.d.r-1-t.r,hit=TB+1.1+rank*.55+t.u*.5+rnd(0,.2);t.dur=rnd(.6,.82);t.st=hit-.82*t.dur;t.y0=-rnd(60,H*.55);t.sw=rnd(-46,46)}
}
function startProfit(){
 if(ev.pf)return;ev.pf=1;
 for(const t of tiles.p){t.st=TG+.4+t.u*1.9+t.b*.5;t.dur=rnd(1.3,1.8);t.sx=W+60+rnd(0,W*.16);t.sy=-60-rnd(0,H*.3);t.sp=(t.a<0?-1:1)*rnd(7,15)}
}
function drawTile(k,t,px,py,rot,sc,al){
 const g=GRID[k],img=IM[k],w=R[k].w/g.c,h=R[k].h/g.r,sw=img.width/g.c,sh=img.height/g.r;
 cx.save();cx.translate(px,py);cx.rotate(rot);cx.scale(sc,sc);cx.globalAlpha=al;
 cx.drawImage(img,t.c*sw,t.r*sh,sw+.5,sh+.5,-w/2,-h/2,w+.8,h+.8);cx.restore();
}
function stepD(){
 let all=true;const g=GRID.d,w=R.d.w/g.c,h=R.d.h/g.r;
 for(const t of tiles.d){
  if(t.done)continue;all=false;if(T<t.st)continue;
  const u=clamp((T-t.st)/t.dur),p=clamp(u/.82),xt=R.d.x+t.u*R.d.w,yt=R.d.y+t.v*R.d.h;
  const yAt=q=>lerp(t.y0,yt,q*q),bounce=u>.82?Math.sin((u-.82)/.18*Math.PI)*h*.12:0;
  const x=xt+t.sw*(1-p)*(1-p),y=u<=.82?yAt(p):yt-bounce,rot=t.a*.5*(1-p),al=Math.min(1,u*7);
  if(p<1)for(let i=3;i>=1;i--){const q=clamp(p-.05*i);drawTile('d',t,xt+t.sw*(1-q)*(1-q),yAt(q),t.a*.5*(1-q),1,al*.2/i*1.6)}
  drawTile('d',t,x,y,rot,1,al);
  if(u>=.82&&!t.hit){t.hit=true;sk=Math.min(sk+.8,7);const bottom=t.r>=g.r-2;
   if(bottom||Math.random()<.22)addPuff(xt,yt+h*.35,w*rnd(.5,.9),bottom?.34:.22);
   for(let i=0,n=bottom?3:2;i<n;i++)addChip(xt+rnd(-w/3,w/3),yt-h*.2,PAL_D);}
  if(u>=1)t.done=true;
 }
 if(all&&tiles.d.length)ev.dDone=1;
}
function stepP(){
 let all=true;
 for(const t of tiles.p){
  if(t.done)continue;all=false;if(!ev.pf||T<t.st)continue;
  const u=clamp((T-t.st)/t.dur),tx=R.p.x+t.u*R.p.w,ty=R.p.y+t.v*R.p.h;
  const P=q=>{const e=1-Math.pow(1-q,2.4),m=1-e,x1=t.sx-W*t.k1,y1=t.sy+H*t.k2,x2=tx+W*t.k3,y2=ty-H*t.k4;
   return[m*m*m*t.sx+3*m*m*e*x1+3*m*e*e*x2+e*e*e*tx,m*m*m*t.sy+3*m*m*e*y1+3*m*e*e*y2+e*e*e*ty,e]};
  const al=Math.min(1,u*8);
  if(u<.92)for(let i=3;i>=1;i--){const q=clamp(u-.035*i),[gx,gy,ge]=P(q);drawTile('p',t,gx,gy,t.sp*(1-q)*(1-q),.55+.45*ge,al*.19*(4-i)/3)}
  const[x,y,e]=P(u);drawTile('p',t,x,y,t.sp*(1-u)*(1-u),.55+.45*e,al);
  if(u>=1){t.done=true;sk=Math.min(sk+.1,3.5);if(Math.random()<.11){for(let i=0;i<3;i++)addChip(tx,ty,PAL_P);addGlint(tx,ty,rnd(14,26))}}
 }
 if(all&&ev.pf&&tiles.p.length)ev.pDone=1;
}

/* ----- fx ----- */
const addPuff=(x,y,r,a)=>fx.length<260&&fx.push({k:'puff',x,y,vx:rnd(-34,34),vy:rnd(-46,-12),r,a,life:0,max:rnd(.9,1.5)});
const addChip=(x,y,pal)=>fx.length<260&&fx.push({k:'chip',x,y,vx:rnd(-230,230),vy:-rnd(260,620),rot:rnd(0,6.3),vr:rnd(-12,12),w:rnd(5,12),h:rnd(3,6.5),c:pal[(Math.random()*pal.length)|0],life:0,max:rnd(.8,1.3)});
const addRing=(x,y,r1,c,max)=>fx.push({k:'ring',x,y,r:10,r1,c,life:0,max});
const addGlint=(x,y,s)=>fx.length<260&&fx.push({k:'glint',x,y,s,life:0,max:rnd(.5,.9)});
function drawFx(dt){
 for(let i=fx.length-1;i>=0;i--){
  const f=fx[i];f.life+=dt;const u=f.life/f.max;if(u>=1){fx.splice(i,1);continue}
  if(f.k=='puff'){f.x+=f.vx*dt;f.y+=f.vy*dt;const r=f.r*(1+u*1.7),g=cx.createRadialGradient(f.x,f.y,r*.1,f.x,f.y,r);
   g.addColorStop(0,`rgba(150,118,98,${f.a*(1-u)})`);g.addColorStop(1,'rgba(150,118,98,0)');cx.fillStyle=g;cx.beginPath();cx.arc(f.x,f.y,r,0,6.3);cx.fill()}
  else if(f.k=='chip'){f.vy+=1500*dt;f.x+=f.vx*dt;f.y+=f.vy*dt;f.rot+=f.vr*dt;cx.save();cx.translate(f.x,f.y);cx.rotate(f.rot);cx.globalAlpha=1-u*u;
   cx.fillStyle=f.c;cx.strokeStyle='#2b1612';cx.lineWidth=1.4;cx.fillRect(-f.w/2,-f.h/2,f.w,f.h);cx.strokeRect(-f.w/2,-f.h/2,f.w,f.h);cx.restore()}
  else if(f.k=='ring'){const r=lerp(f.r,f.r1,eo(u));cx.strokeStyle=`rgba(${f.c},${.85*(1-u)})`;cx.lineWidth=lerp(7,.6,u);cx.beginPath();cx.arc(f.x,f.y,r,0,6.3);cx.stroke()}
  else{const s=f.s*Math.sin(u*Math.PI),q=s*.14;cx.save();cx.translate(f.x,f.y);cx.fillStyle='rgba(255,248,206,.96)';cx.strokeStyle='rgba(255,168,36,.95)';cx.lineWidth=1.3;
   cx.beginPath();cx.moveTo(0,-s);cx.quadraticCurveTo(q,-q,s,0);cx.quadraticCurveTo(q,q,0,s);cx.quadraticCurveTo(-q,q,-s,0);cx.quadraticCurveTo(-q,-q,0,-s);cx.fill();cx.stroke();cx.restore()}
 }
 cx.globalAlpha=1;
}
function flare(){const c={x:R.g.x+R.g.w/2,y:R.g.y+R.g.h*.55},m=Math.max(R.g.w,R.g.h);addRing(c.x,c.y,m*.9,'255,122,46',.95);addRing(c.x,c.y,m*.55,'255,205,120',.7);sk=Math.min(sk+5,8)}

/* ----- timeline ----- */
function stepTimeline(){
 if(!ev.bg){ev.bg=1;V.bg.play().catch(()=>{})}
 bgA=BGA*eo(clamp(T/2.8));
 if(!ev.br&&T>=TB){ev.br=1;V.br.currentTime=0;V.br.playbackRate=.85;V.br.play().catch(()=>{})}
 if(!ev.go&&T>=TG){ev.go=1;V.go.playbackRate=GO_RATE;V.go.play().catch(()=>{})}
 const gt=V.go.currentTime;
 if(!ev.pf)startProfit();
 if(ev.go&&!ev.gf&&(gt>=GO_FLARE||T>TG+9)){ev.gf=1;flare()}
 if(ev.pDone&&ev.dDone&&ev.gf){if(ev.bT==null)ev.bT=T;if(!ev.ui&&T>=ev.bT+1.2)showUi()}
}
function showUi(){ev.ui=1;$('#skip').style.visibility='hidden';if(phase==='play')phase='ready';$('#introUi').classList.add('show');setTimeout(()=>$('#enter').focus({preventScroll:true}),300)}
function skip(){
  if(phase!=='play')return;const v=$('#vIntro');v.pause();try{v.currentTime=Math.max(0,(v.duration||4)-.05)}catch(e){}showUi();
}

/* ----- render ----- */
function drawCover(v,al,z,px,py){const vw=v.videoWidth,vh=v.videoHeight;if(!vw||v.readyState<2)return;const s=Math.max(W/vw,H/vh)*z,dw=vw*s,dh=vh*s;cx.globalAlpha=al;cx.filter='saturate(1.45) contrast(1.1)';cx.drawImage(v,(W-dw)/2+px,(H-dh)/2+py,dw,dh);cx.filter='none';cx.globalAlpha=1}
function drawRect(v,r,al){if(al<.003||v.readyState<2||!v.videoWidth)return;cx.globalAlpha=al;cx.drawImage(v,r.x,r.y,r.w,r.h);cx.globalAlpha=1}
/* ----- metallic hyphen bars: grow from the centre, then a glint sweeps across ----- */
function drawBars(){
 if(ev.bT==null)return;const u=clamp((T-ev.bT)/.9);if(u<=0)return;const e=eo(u);cx.globalAlpha=1;
 for(const b of B){
  const w=b.w*e,h=b.h*(.3+.7*e),x=b.x+(b.w-w)/2,y=b.y+(b.h-h)/2;
  cx.save();cx.shadowColor='rgba(26,13,10,.45)';cx.shadowBlur=b.h*.9;cx.shadowOffsetY=b.h*.35;
  const g=cx.createLinearGradient(0,b.y,0,b.y+b.h);g.addColorStop(0,'#fbfcfd');g.addColorStop(.3,'#aeb6bf');g.addColorStop(.5,'#eef1f4');g.addColorStop(.52,'#7c858f');g.addColorStop(1,'#c9d0d7');
  cx.fillStyle=g;cx.beginPath();if(cx.roundRect)cx.roundRect(x,y,w,h,Math.min(h/2,3));else cx.rect(x,y,w,h);cx.fill();
  cx.shadowColor='transparent';cx.strokeStyle='rgba(26,13,10,.7)';cx.lineWidth=1.2;cx.stroke();cx.clip();
  const ph=((T-ev.bT-.4)%3.4)/.8;
  if(ph>0&&ph<1){const gx=b.x-b.w*.5+b.w*2*ph,gr=cx.createLinearGradient(gx-b.w*.18,0,gx+b.w*.18,0);gr.addColorStop(0,'rgba(255,255,255,0)');gr.addColorStop(.5,'rgba(255,255,255,.95)');gr.addColorStop(1,'rgba(255,255,255,0)');cx.fillStyle=gr;cx.fillRect(b.x-2,b.y-2,b.w+4,b.h+4)}
  cx.restore();
 }
}
const vI=document.getElementById('vIntro');
function clipRect(){const vw=vI.videoWidth||848,vh=vI.videoHeight||478,k=Math.min(W/vw,H/vh),w=vw*k,h=vh*k;return{x:(W-w)/2,y:(H-h)/2,w,h}}
function renderLanding(now,dt){
 cx.setTransform(D,0,0,D,0,0);cx.globalCompositeOperation='source-over';cx.globalAlpha=1;cx.imageSmoothingEnabled=true;cx.imageSmoothingQuality='high';
 cx.fillStyle='#f4ece2';cx.fillRect(0,0,W,H);
 const kt=now/1000;bgA=clamp(T/1.2);
 drawCover(V.bg,bgA,1.1-.05*clamp(T/16),Math.sin(kt*.09)*W*.012,Math.cos(kt*.07)*H*.006);
 const wr=cx.createRadialGradient(W/2,H/2,0,W/2,H/2,Math.max(W*.62,H*.9));
 wr.addColorStop(0,'rgba(250,243,233,.50)');wr.addColorStop(.55,'rgba(250,243,233,.26)');wr.addColorStop(1,'rgba(250,243,233,0)');cx.fillStyle=wr;cx.fillRect(0,0,W,H);
 if(typeof cx.filter==='string'){cx.filter='url(#wkey)';drawRect(vI,clipRect(),1);cx.filter='none'}else{cx.globalCompositeOperation='multiply';drawRect(vI,clipRect(),1);cx.globalCompositeOperation='source-over'}
}
/* ----- sound: synthesised with Web Audio, no audio files ----- */
let AC=null;
function sfx(){
 try{AC=AC||new(window.AudioContext||window.webkitAudioContext)();if(AC.state==='suspended')AC.resume()}catch(e){return}
 const t=AC.currentTime,out=AC.createGain();out.gain.value=.9;out.connect(AC.destination);
 const nb=d=>{const b=AC.createBuffer(1,Math.max(1,AC.sampleRate*d|0),AC.sampleRate),a=b.getChannelData(0);for(let i=0;i<a.length;i++)a[i]=Math.random()*2-1;return b};
 const o=AC.createOscillator(),og=AC.createGain();o.frequency.setValueAtTime(110,t);o.frequency.exponentialRampToValueAtTime(34,t+.7);og.gain.setValueAtTime(.9,t);og.gain.exponentialRampToValueAtTime(.001,t+.9);o.connect(og);og.connect(out);o.start(t);o.stop(t+1);
 const n=AC.createBufferSource(),hp=AC.createBiquadFilter(),ng=AC.createGain();n.buffer=nb(.5);hp.type='highpass';hp.frequency.value=1400;ng.gain.setValueAtTime(.55,t);ng.gain.exponentialRampToValueAtTime(.001,t+.22);n.connect(hp);hp.connect(ng);ng.connect(out);n.start(t);
 [[420,.22],[835,.14],[1270,.09],[1890,.05]].forEach(([f,a])=>{const c=AC.createOscillator(),g=AC.createGain();c.type='triangle';c.frequency.value=f;g.gain.setValueAtTime(a,t+.02);g.gain.exponentialRampToValueAtTime(.001,t+1.1);c.connect(g);g.connect(out);c.start(t+.02);c.stop(t+1.2)});
 const w=AC.createBufferSource(),bp=AC.createBiquadFilter(),wg=AC.createGain();w.buffer=nb(1.6);bp.type='bandpass';bp.Q.value=.8;bp.frequency.setValueAtTime(300,t+.1);bp.frequency.exponentialRampToValueAtTime(2600,t+1.1);wg.gain.setValueAtTime(.0001,t+.1);wg.gain.exponentialRampToValueAtTime(.35,t+.45);wg.gain.exponentialRampToValueAtTime(.001,t+1.5);w.connect(bp);bp.connect(wg);wg.connect(out);w.start(t+.1);
 for(let i=0;i<14;i++){const tt=t+.25+Math.random()*1.1,q=AC.createBufferSource(),g=AC.createGain(),f=AC.createBiquadFilter();q.buffer=nb(.05);g.gain.setValueAtTime(.12+Math.random()*.1,tt);g.gain.exponentialRampToValueAtTime(.001,tt+.05);f.type='bandpass';f.frequency.value=500+Math.random()*2500;q.connect(f);f.connect(g);g.connect(out);q.start(tt)}
}

/* ----- exit: the page splits, upper blocks rise, lower blocks drop ----- */
function enter(){
  if(phase!=='ready')return;$('#introUi').classList.remove('show');sfx();
  const it=$('#intro');
  if(reduce){phase='done';$('#ctl').remove();it.style.pointerEvents='none';it.style.transition='opacity .7s';it.style.opacity=0;goLive();document.documentElement.classList.remove('lock');setTimeout(()=>it.remove(),800);return}
  renderLanding(performance.now(),0);
  snap=document.createElement('canvas');snap.width=cv.width;snap.height=cv.height;snap.getContext('2d').drawImage(cv,0,0);
  const r=clipRect();SPLIT=r.y+r.h*.52;buildBlocks();it.style.background='transparent';it.style.pointerEvents='none';
  tx0=performance.now();TT=0;phase='leaving';
}
function buildBlocks(){
 blocks=[];embers=[];const C=8,hs=[.27,.33,.4],cw=W/C;
 for(const dir of[-1,1]){
  const y0=dir<0?0:SPLIT,y1=dir<0?SPLIT:H,hh=y1-y0;let acc=0;
  for(let r=0;r<3;r++){
   const rh=hh*hs[r],ya=dir<0?y1-acc-rh:y0+acc;acc+=rh;
   for(let c=-1;c<C;c++){
    let xa=(c+(r%2?.5:0))*cw,xb=xa+cw;xa=Math.max(0,xa);xb=Math.min(W,xb);if(xb-xa<8)continue;
    const mx=(xa+xb)/2/W;
    blocks.push({x:xa,y:ya,w:xb-xa,h:rh,dir,delay:r*.11+Math.abs(mx-.5)*.45+rnd(0,.07),dur:rnd(.95,1.2),rot:rnd(-.11,.11),dist:(dir<0?ya+rh:H-ya)+rnd(80,220),jit:rnd(.6,1.6)});
   }}}
 blocks.sort((a,b)=>b.delay-a.delay);
}
function renderLeave(now,dt){
 TT=(now-tx0)/1000;cx.setTransform(D,0,0,D,0,0);cx.globalCompositeOperation='source-over';cx.globalAlpha=1;cx.clearRect(0,0,W,H);
 if(TT>.45&&!document.body.classList.contains('live'))goLive();
 let last=0;
 for(const b of blocks){
  const u=clamp((TT-b.delay)/b.dur),e=u<1?Math.pow(u,2.4):1;last=Math.max(last,b.delay+b.dur);
  if(e>=1)continue;
  const pre=0;
  const draw=(q,al)=>{const ee=q<1?Math.pow(q,2.4):1,dy=b.dir*b.dist*ee;
   cx.save();cx.globalAlpha=al;cx.translate(b.x+b.w/2+pre,b.y+b.h/2+dy);cx.rotate(b.rot*ee);
   cx.drawImage(snap,b.x*D,b.y*D,b.w*D,b.h*D,-b.w/2,-b.h/2,b.w,b.h);
   if(al>.9){cx.strokeStyle='rgba(26,13,10,.62)';cx.lineWidth=2;cx.strokeRect(-b.w/2+1,-b.h/2+1,b.w-2,b.h-2);
    cx.strokeStyle='rgba(255,236,214,.34)';cx.lineWidth=1.4;cx.beginPath();cx.moveTo(-b.w/2+3,b.h/2-3);cx.lineTo(-b.w/2+3,-b.h/2+3);cx.lineTo(b.w/2-3,-b.h/2+3);cx.stroke()}
   cx.restore()};
  if(u>.02)for(let g=3;g>=1;g--)draw(clamp(u-.04*g),.2/g*1.5);
  draw(u,1);
 }
 /* seam light */
 const a=1-clamp((TT-.55)/.9),lw=W*eo(clamp(TT/.3));
 cx.globalCompositeOperation='lighter';
 if(a>0&&TT>.04){
  const g=cx.createLinearGradient(0,SPLIT-110,0,SPLIT+110);g.addColorStop(0,'rgba(255,110,30,0)');g.addColorStop(.5,`rgba(255,168,70,${.62*a})`);g.addColorStop(1,'rgba(255,110,30,0)');
  cx.fillStyle=g;cx.fillRect(W/2-lw/2,SPLIT-110,lw,220);
  const s=cx.createLinearGradient(W/2-lw/2,0,W/2+lw/2,0);s.addColorStop(0,'rgba(255,255,255,0)');s.addColorStop(.5,`rgba(255,250,235,${a})`);s.addColorStop(1,'rgba(255,255,255,0)');
  cx.fillStyle=s;cx.fillRect(W/2-lw/2,SPLIT-2.5,lw,5);cx.fillRect(W/2-lw/2,SPLIT-.8,lw,1.6);
 }
 if(TT>.18&&TT<.95&&embers.length<190)for(let i=0;i<9;i++)embers.push({x:rnd(W*.06,W*.94),y:SPLIT+rnd(-6,6),vx:rnd(-520,520),vy:rnd(-420,420),life:0,max:rnd(.5,1.1)});
 for(let i=embers.length-1;i>=0;i--){const m=embers[i];m.life+=dt;const u=m.life/m.max;if(u>=1){embers.splice(i,1);continue}
  m.vy+=620*dt;m.vx*=1-1.4*dt;m.x+=m.vx*dt;m.y+=m.vy*dt;const l=Math.hypot(m.vx,m.vy)*.028;
  cx.strokeStyle=`rgba(255,${(150+u*70)|0},${(60+u*30)|0},${1-u})`;cx.lineWidth=2.2*(1-u*.6);cx.lineCap='round';cx.beginPath();cx.moveTo(m.x,m.y);cx.lineTo(m.x-m.vx/Math.hypot(m.vx,m.vy||1)*l,m.y-m.vy/Math.hypot(m.vx||1,m.vy)*l);cx.stroke()}
 cx.globalCompositeOperation='source-over';
 if(TT>.05&&TT<1.3){const u=clamp((TT-.05)/1.25);cx.strokeStyle=`rgba(255,226,180,${.7*(1-u)})`;cx.lineWidth=lerp(5,.6,u);cx.beginPath();cx.ellipse(W/2,SPLIT,lerp(20,W*.75,eo(u)),lerp(4,H*.07,eo(u)),0,0,6.3);cx.stroke()}
 if(TT>=last+.1)endLeave();
}
function goLive(){document.body.classList.add('live');document.querySelectorAll('.bar,main,footer').forEach(e=>e.inert=false);setTimeout(()=>io.observe($('#siteList')),900)}
function endLeave(){phase='done';$('#intro').remove();$('#ctl').remove();document.documentElement.classList.remove('lock');[V.bg,vI].forEach(v=>{v.pause();v.removeAttribute('src');v.load();v.remove()});snap=null;blocks=[];embers=[]}

/* ----- dust + scroll-driven site background ----- */
const dc=$('#dust'),dx=dc.getContext('2d');let P=[];
function dsz(){dc.width=innerWidth;dc.height=innerHeight;P=Array.from({length:56},(_,i)=>{const f=i<46;return{x:rnd(0,dc.width),y:rnd(0,dc.height),r:f?rnd(.6,1.8):rnd(14,34),vx:f?rnd(8,22):rnd(30,60),vy:rnd(-3,3),a:f?rnd(.15,.4):rnd(.04,.09)}})}
function siteStep(dt){
 sy+=(scrollY-sy)*.085;const max=Math.max(1,document.documentElement.scrollHeight-innerHeight),p=clamp(sy/max);
 $('#prog').style.transform='scaleX('+p+')';
 if(phase==='leaving'||phase==='done'){const dur=vShop.duration||10,tg=p*(dur-.1);if(vShop.readyState>1&&!vShop.seeking&&Math.abs(vShop.currentTime-tg)>.03)vShop.currentTime=tg}
 const lt=(phase==='done'||(phase==='leaving'&&TT>1.5))?0:9;lbv+=(lt-lbv)*.08;
 if(Math.abs(lbv-lbl)>.02){lbl=lbv;$('#lbT').style.setProperty('--lb',lbv.toFixed(2));$('#lbB').style.setProperty('--lb',lbv.toFixed(2))}
 dx.clearRect(0,0,dc.width,dc.height);dx.fillStyle='#ffd9bd';
 for(const q of P){q.x+=q.vx*dt;q.y+=q.vy*dt;if(q.x>dc.width+q.r){q.x=-q.r;q.y=rnd(0,dc.height)}dx.globalAlpha=q.a;dx.beginPath();dx.arc(q.x,q.y,q.r,0,6.3);dx.fill()}
}
function tick(now){
 const raw=(now-lastNow)/1000||0,dt=Math.min(.05,raw);lastNow=now;
 if(phase==='play'||phase==='ready'){T=Math.max(0,(now-t0)/1000);renderLanding(now,dt)}else if(phase==='leaving')renderLeave(now,dt);

 siteStep(dt);requestAnimationFrame(tick);
}

/* ---------- DATA + SHOP ---------- */
const SITES=[
{id:'mill',name:'Kalyan Cotton Mill',place:'Pune',year:'Built 1948',note:'A six-storey mill cleared for a transit depot.',items:[
['Red clay bricks','Lime mortar chipped off, mixed sizes, stacked on pallets.',4200,'bricks',9,'bulk'],['Mangalore roof tiles','Sound tiles from the sawtooth roof, sorted and counted.',1800,'tiles',14,'bulk'],
['Teak rafters','Straight, dry, 3 to 4 metres long, hand adzed.',36,'rafters',2400,'small'],['Cast-iron window frames','Original mill windows with hinges, no glass.',22,'frames',1850,'small'],
['Factory bell','Brass bell with the maker’s plate, still rings true.',1,'bell',38000,'rare'],['Skylight glass panels','Wired glass from the weaving hall, uncracked.',4,'panels',9500,'rare']]},
{id:'customs',name:'Harbour Customs House',place:'Mumbai',year:'Built 1921',note:'Basalt and teak from the old quayside offices.',items:[
['Basalt blocks','Dressed building stone, around 25 kg each.',600,'blocks',120,'bulk'],['Burma teak floorboards','Tongue and groove, pulled by hand, de-nailed.',1100,'sq ft',310,'bulk'],
['Brass door handles','Pairs with backplates, polished on request.',40,'pairs',650,'small'],['Wrought-iron balustrade','Staircase sections with scroll work.',14,'sections',5200,'small'],
['Stained glass fanlight','Arched fanlight from the main entrance.',2,'fanlights',46000,'rare'],['Clock mechanism','Weight-driven movement from the tower, complete.',1,'clock',72000,'rare']]},
{id:'cinema',name:'Ashoka Cinema',place:'Bengaluru',year:'Built 1962',note:'A single-screen cinema that gave way to a market hall.',items:[
['Steel I-beams','Structural beams from the balcony, cut to length.',38,'beams',4800,'bulk'],['Cast-iron seat frames','Stalls seating frames, repaint ready.',320,'frames',420,'bulk'],
['Terrazzo floor slabs','Lobby slabs with the original chip pattern.',90,'slabs',380,'small'],['Projection room doors','Steel fire doors with frames.',8,'doors',6200,'small'],
['Marquee letters','Hand-bent letters from the front sign.',1,'full set',54000,'rare'],['Ticket booth','Teak and brass, glass front intact.',1,'booth',41000,'rare']]},
{id:'water',name:'Ridgeway Water Works',place:'Hyderabad',year:'Built 1935',note:'A pump house retired after the new reservoir opened.',items:[
['Granite kerbstones','Long stones from the yard, edges true.',520,'stones',280,'bulk'],['Cast-iron pipe lengths','Two metre lengths, flanged, pressure tested.',140,'pipes',1900,'bulk'],
['Brass valve wheels','Large wheels in working order.',28,'wheels',1450,'small'],['Riveted steel panels','Boiler casing panels with rivet rows.',18,'panels',3100,'small'],
['Pump flywheel','Two tonne flywheel from the steam engine.',1,'flywheel',88000,'rare'],['Pressure gauges','Edwardian pair, glass and enamel intact.',6,'pairs',7800,'rare']]},
{id:'jute',name:'Hooghly Jute Works',place:'Kolkata',year:'Built 1929',note:'A riverside jute mill cleared for housing.',items:[
['Red clay bricks','Cleaned, sorted and counted at the yard.',2100,'bricks',8,'bulk'],['Mangalore roof tiles','Removed by hand, ready for reuse.',1260,'tiles',12,'bulk'],['Cast-iron window frames','Original fittings, checked for damage.',11,'frames',1572,'small'],['Brass door handles','Stored under cover since demolition.',28,'pairs',552,'small'],['Stained glass fanlight','Weathered finish, structurally sound.',2,'fanlights',39100,'rare'],['Clock mechanism','One careful salvage, inspect before pickup.',1,'clock',61200,'rare']]},
{id:'depot',name:'Marina Tram Depot',place:'Chennai',year:'Built 1938',note:'An old transport depot replaced by a metro yard.',items:[
['Burma teak floorboards','Removed by hand, ready for reuse.',770,'sq ft',294,'bulk'],['Cast-iron seat frames','Original fittings, checked for damage.',288,'frames',399,'bulk'],['Terrazzo floor slabs','Stored under cover since demolition.',63,'slabs',361,'small'],['Brass valve wheels','Weathered finish, structurally sound.',25,'wheels',1378,'small'],['Ticket booth','One careful salvage, inspect before pickup.',1,'booth',38950,'rare'],['Pressure gauges','Cleaned, sorted and counted at the yard.',5,'pairs',7410,'rare']]},
{id:'sugar',name:'Deccan Sugar Factory',place:'Belagavi',year:'Built 1954',note:'A crushing plant shut after the last harvest season.',items:[
['Granite kerbstones','Original fittings, checked for damage.',468,'stones',294,'bulk'],['Mangalore roof tiles','Stored under cover since demolition.',1980,'tiles',15,'bulk'],['Riveted steel panels','Weathered finish, structurally sound.',16,'panels',3255,'small'],['Brass door handles','One careful salvage, inspect before pickup.',44,'pairs',682,'small'],['Factory bell','Cleaned, sorted and counted at the yard.',1,'bell',39900,'rare'],['Clock mechanism','Removed by hand, ready for reuse.',1,'clock',75600,'rare']]},
{id:'palace',name:'Lakeview Guest Palace',place:'Mysuru',year:'Built 1912',note:'A guest house taken down after roof collapse.',items:[
['Mangalore roof tiles','Stored under cover since demolition.',1980,'tiles',16,'bulk'],['Basalt blocks','Weathered finish, structurally sound.',780,'blocks',138,'bulk'],['Brass door handles','One careful salvage, inspect before pickup.',44,'pairs',747,'small'],['Wrought-iron balustrade','Cleaned, sorted and counted at the yard.',18,'sections',5980,'small'],['Clock mechanism','Removed by hand, ready for reuse.',1,'clock',82800,'rare'],['Marquee letters','Original fittings, checked for damage.',1,'full set',62100,'rare']]},
{id:'press',name:'Old Fort Printing Press',place:'Delhi',year:'Built 1947',note:'A press hall cleared for an office block.',items:[
['Steel I-beams','Weathered finish, structurally sound.',49,'beams',4080,'bulk'],['Granite kerbstones','One careful salvage, inspect before pickup.',260,'stones',238,'bulk'],['Projection room doors','Cleaned, sorted and counted at the yard.',10,'doors',5270,'small'],['Riveted steel panels','Removed by hand, ready for reuse.',9,'panels',2635,'small'],['Pump flywheel','Original fittings, checked for damage.',1,'flywheel',74800,'rare'],['Factory bell','Stored under cover since demolition.',1,'bell',32300,'rare']]},
{id:'tannery',name:'Cantonment Tannery',place:'Kanpur',year:'Built 1926',note:'A works closed and cleared along the riverfront.',items:[
['Cast-iron pipe lengths','One careful salvage, inspect before pickup.',70,'pipes',1805,'bulk'],['Basalt blocks','Cleaned, sorted and counted at the yard.',420,'blocks',114,'bulk'],['Teak rafters','Removed by hand, ready for reuse.',18,'rafters',2280,'small'],['Wrought-iron balustrade','Original fittings, checked for damage.',10,'sections',4940,'small'],['Skylight glass panels','Stored under cover since demolition.',2,'panels',9025,'rare'],['Marquee letters','Weathered finish, structurally sound.',1,'full set',51300,'rare']]},
{id:'school',name:'St. Agnes School Block',place:'Mangaluru',year:'Built 1933',note:'A school wing replaced by a safer building.',items:[
['Basalt blocks','Cleaned, sorted and counted at the yard.',420,'blocks',126,'bulk'],['Burma teak floorboards','Removed by hand, ready for reuse.',990,'sq ft',326,'bulk'],['Wrought-iron balustrade','Original fittings, checked for damage.',10,'sections',5460,'small'],['Terrazzo floor slabs','Stored under cover since demolition.',81,'slabs',399,'small'],['Marquee letters','Weathered finish, structurally sound.',1,'full set',56700,'rare'],['Ticket booth','One careful salvage, inspect before pickup.',1,'booth',43050,'rare']]},
{id:'station',name:'Junction Goods Shed',place:'Nagpur',year:'Built 1919',note:'A railway-side shed removed for new tracks.',items:[
['Cast-iron seat frames','Removed by hand, ready for reuse.',288,'frames',483,'bulk'],['Cast-iron pipe lengths','Original fittings, checked for damage.',154,'pipes',2185,'bulk'],['Brass valve wheels','Stored under cover since demolition.',25,'wheels',1667,'small'],['Teak rafters','Weathered finish, structurally sound.',40,'rafters',2760,'small'],['Pressure gauges','One careful salvage, inspect before pickup.',5,'pairs',8970,'rare'],['Skylight glass panels','Cleaned, sorted and counted at the yard.',4,'panels',10925,'rare']]},
{id:'hotel',name:'Regal Hill Hotel',place:'Ooty',year:'Built 1941',note:'A hill hotel dismantled before rebuilding.',items:[
['Red clay bricks','Original fittings, checked for damage.',4620,'bricks',8,'bulk'],['Burma teak floorboards','Stored under cover since demolition.',1430,'sq ft',264,'bulk'],['Cast-iron window frames','Weathered finish, structurally sound.',24,'frames',1572,'small'],['Terrazzo floor slabs','One careful salvage, inspect before pickup.',117,'slabs',323,'small'],['Stained glass fanlight','Cleaned, sorted and counted at the yard.',2,'fanlights',39100,'rare'],['Ticket booth','Removed by hand, ready for reuse.',1,'booth',34850,'rare']]},
{id:'dairy',name:'Sabarmati Dairy Plant',place:'Ahmedabad',year:'Built 1958',note:'A dairy plant retired after moving out of town.',items:[
['Burma teak floorboards','Stored under cover since demolition.',1430,'sq ft',294,'bulk'],['Steel I-beams','Weathered finish, structurally sound.',19,'beams',4560,'bulk'],['Terrazzo floor slabs','One careful salvage, inspect before pickup.',117,'slabs',361,'small'],['Projection room doors','Cleaned, sorted and counted at the yard.',4,'doors',5890,'small'],['Ticket booth','Removed by hand, ready for reuse.',1,'booth',38950,'rare'],['Pump flywheel','Original fittings, checked for damage.',1,'flywheel',83600,'rare']]}];
const TN={bulk:['Bulk lots','Large quantities, priced per unit'],small:['Small quantities','Limited counts, ready to ship'],rare:['Rare finds','One of a kind, once sold it is gone']};
const inr=n=>'₹'+n.toLocaleString('en-IN');let cart=[],cur=null;
try{cart=JSON.parse(localStorage.getItem('dgp-cart')||'[]')}catch(e){}
$('#siteList').innerHTML=SITES.map((s,n)=>`<button class="site" style="--n:${n%4}" data-id="${s.id}"><h3>${s.name}</h3><small>${s.place}, ${s.year}</small>${s.note}<em>${s.items.length} lots saved. Open site</em></button>`).join('');
$('#siteList').onclick=e=>{const b=e.target.closest('.site');if(b){openSite(b.dataset.id)}};let tf=null;$('#siteList').addEventListener('pointermove',e=>{const c=e.target.closest('.site');if(!c||tf)return;tf=requestAnimationFrame(()=>{tf=null;const r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;c.style.setProperty('--ry',(x*12)+'deg');c.style.setProperty('--rx',(-y*10)+'deg');c.style.setProperty('--ty','-8px')})});$('#siteList').addEventListener('pointerout',e=>{const c=e.target.closest('.site');if(c&&!c.contains(e.relatedTarget)){c.style.setProperty('--rx','0deg');c.style.setProperty('--ry','0deg');c.style.setProperty('--ty','0px')}});
function emptyStock(){$('#stockBox').innerHTML=`<h2>Pick a site</h2><div class="panel"><p>Choose a demolition site above and its salvaged lots appear here, sorted into bulk, small and rare.</p><button class="back" id="up">Back to the sites</button></div>`;$('#up').onclick=()=>$('#sites').scrollIntoView({behavior:'smooth'})}
function openSite(id){cur=SITES.find(s=>s.id==id);const s=cur;let h=`<h2>${s.name}</h2><div class="panel"><p>${s.place}, ${s.year}. ${s.note}</p><button class="back" id="up">Choose another site</button></div>`;
 ['bulk','small','rare'].forEach(t=>{h+=`<div class="tier ${t}"><div class="th"><h3>${TN[t][0]}</h3><span>${TN[t][1]}</span></div>`+s.items.map((x,i)=>[x,i]).filter(([x])=>x[5]==t).map(([x,i],j)=>`<div class="row" style="--i:${j}"><div><b>${x[0]}</b><p>${x[1]}</p></div><div class="q">${x[2].toLocaleString('en-IN')}<small>${x[3]} in stock</small></div><div class="p">${inr(x[4])}<small>per ${x[3].replace(/s$/,'')}</small></div><div class="buy"><input type="number" min="1" max="${x[2]}" value="1" aria-label="Quantity"><button data-s="${s.id}" data-i="${i}">Buy</button></div></div>`).join('')+'</div>'});
 $('#stockBox').innerHTML=h;$('#up').onclick=()=>$('#sites').scrollIntoView({behavior:'smooth'});
 $('#stockBox').querySelectorAll('.tier').forEach(t=>io.observe(t));const pop=$('#pop');pop.querySelector('small').textContent=s.place+', '+s.year;pop.querySelector('b').textContent=s.name;$('#veil').classList.add('on');pop.className='on';setTimeout(()=>{$('#stock').scrollIntoView({behavior:'smooth'});pop.className='off';$('#veil').classList.remove('on');setTimeout(()=>pop.className='',500)},850)}
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);if(e.target.id=='siteList')setTimeout(()=>e.target.classList.add('rdy'),1900)}}),{threshold:.02});
$('#stockBox').onclick=e=>{const b=e.target.closest('.buy button');if(!b)return;const s=SITES.find(x=>x.id==b.dataset.s),it=s.items[b.dataset.i],q=clamp(parseInt(b.previousElementSibling.value)||1,1,it[2]),k=s.id+':'+b.dataset.i,f=cart.find(c=>c.k==k);
 f?f.q=Math.min(it[2],f.q+q):cart.push({k,q});saveCart();toast(`Added ${q} × ${it[0]}`)};
function saveCart(){try{localStorage.setItem('dgp-cart',JSON.stringify(cart))}catch(e){}renderCart()}
function line(c){const[s,i]=c.k.split(':'),it=SITES.find(x=>x.id==s).items[i];return{it,q:c.q,t:it[4]*c.q,site:SITES.find(x=>x.id==s).name}}
function renderCart(){$('#cc').textContent=cart.reduce((a,c)=>a+c.q,0);const L=cart.map(line);
 $('#cartBox').innerHTML=L.length?L.map((l,n)=>`<div class="ci"><span>${l.q} × ${l.it[0]}<small style="display:block;color:#d3b7a8">${l.site}</small></span><span>${inr(l.t)} <button data-n="${n}">Remove</button></span></div>`).join('')+`<div class="tot">${inr(L.reduce((a,l)=>a+l.t,0))}</div>`:'<p>Your cart is empty. Open a site and press Buy on anything you want to save from the landfill.</p>'}
$('#cartBox').onclick=e=>{const b=e.target.closest('button');if(b){cart.splice(+b.dataset.n,1);saveCart()}};
$('#cartBtn').onclick=()=>$('#checkout').scrollIntoView({behavior:'smooth'});
let tt;function toast(m){const t=$('#toast');t.textContent=m;t.classList.add('on');clearTimeout(tt);tt=setTimeout(()=>t.classList.remove('on'),2200)}
$('#form').onsubmit=async e=>{e.preventDefault();const box=$('#orderMsg');if(!cart.length){toast('Add something to your cart first');return}
 const f=new FormData(e.target),L=cart.map(line),order={id:'DGP-'+Date.now().toString(36).toUpperCase(),name:f.get('name'),email:f.get('email'),addr:f.get('addr'),total:L.reduce((a,l)=>a+l.t,0),items:L.map(l=>({name:l.it[0],qty:l.q,site:l.site,price:l.it[4]}))};
 try{const r=await fetch('/api/orders',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(order)});if(r.ok){const j=await r.json();if(j.url){location.href=j.url;return}}}catch(x){}
 try{const o=JSON.parse(localStorage.getItem('dgp-orders')||'[]');o.push(order);localStorage.setItem('dgp-orders',JSON.stringify(o))}catch(x){}
 showRoute(order);cart=[];saveCart();box.innerHTML='<div class="panel done"><h3></h3><p></p></div>';box.querySelector('h3').textContent='Order '+order.id+' saved';
 box.querySelector('p').textContent='Thank you, '+order.name+'. This preview stores orders in your browser only. Connect the order and payment server to charge cards and keep orders in a database.';e.target.reset()};

/* ---------- BOOT ---------- */
emptyStock();renderCart();
(()=>{const c=document.createElement('canvas');c.width=c.height=140;const g=c.getContext('2d'),d=g.createImageData(140,140);for(let i=0;i<d.data.length;i+=4){const v=Math.random()*255;d.data[i]=d.data[i+1]=d.data[i+2]=v;d.data[i+3]=255}g.putImageData(d,0,0);$('#grain').style.backgroundImage='url('+c.toDataURL()+')'})();
const h1=$('h1');h1.setAttribute('aria-label',h1.textContent);h1.innerHTML=[...h1.textContent].map((c,i)=>c==' '?' ':'<span class=ch style=--n:'+i+' aria-hidden=true>'+c+'</span>').join('');
document.querySelectorAll('.bar,main,footer').forEach(e=>e.inert=true);
$('#enter').onclick=enter;$('#skip').onclick=skip;

addEventListener('keydown',e=>{if(e.key=='Enter'&&phase==='ready'&&document.activeElement!==$('#enter'))enter();if(e.key=='Escape')skip()});
addEventListener('resize',()=>{size();dsz()});
const loadImg=s=>new Promise(r=>{const i=new Image();i.onload=()=>r(i);i.onerror=()=>r(null);i.src=s});
const vReady=v=>new Promise(r=>{if(v.readyState>=4)return r();const f=()=>{clearTimeout(tm);r()},tm=setTimeout(r,9000);v.addEventListener('canplaythrough',f,{once:true});v.addEventListener('error',f,{once:true})});
function toSite(){phase='done';$('#intro').remove();$('#ctl').remove();document.documentElement.classList.remove('lock');goLive()}
(async()=>{
  size();dsz();requestAnimationFrame(tick);
  const v=$('#vIntro');$('#load').style.setProperty('--p',.4);
  await Promise.all([vReady(v),vReady(V.bg)]);
  if(v.error||!v.videoWidth){toSite();return}
  $('#load').style.setProperty('--p',1);$('#load').classList.add('off');
  t0=performance.now();phase='play';V.bg.play().catch(()=>{});v.onended=showUi;v.play().catch(showUi);if(reduce)skip();
})();

