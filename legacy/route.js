
(()=>{
const YARD={mill:'Mill Compound, Gate 2\nPune, Maharashtra',customs:'Old Quayside, Yard B\nMumbai, Maharashtra',cinema:'Market Hall rear yard\nBengaluru, Karnataka',water:'Pump House Road\nHyderabad, Telangana',jute:'Riverside Depot, Shed 4\nKolkata, West Bengal',depot:'Depot Lane, Bay 2\nChennai, Tamil Nadu',sugar:'Factory Yard, Gate 1\nBelagavi, Karnataka',palace:'East Stable Yard\nMysuru, Karnataka',press:'Press Lane Godown\nDelhi, Delhi',tannery:'Cantonment Store Yard\nKanpur, Uttar Pradesh',school:'School Back Field\nMangaluru, Karnataka',station:'Goods Yard, Siding 3\nNagpur, Maharashtra',hotel:'Lower Road Store\nOoty, Tamil Nadu',dairy:'Plant Yard, Gate 3\nAhmedabad, Gujarat'};
const dlg=$('#route'),svg=$('#map'),calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
let order,site,raf;
function draw(){
  let seed=SITES.indexOf(site)*97+13;const R=(a,b)=>a+(seed=seed*16807%2147483647)/2147483647*(b-a);
  const xs=[-60,150,390,630,850,1060],ys=[-40,110,260,420,560,690];
  let b='';
  for(let i=0;i<5;i++)for(let j=0;j<5;j++){
    const x=xs[i]+30,y=ys[j]+28,w=xs[i+1]-xs[i]-60,h=ys[j+1]-ys[j]-56;
    b+=`<rect x="${x-8}" y="${y-8}" width="${w+16}" height="${h+16}" rx="10" fill="#1d0f0a" stroke="#5a3022" stroke-width="2"/>`;
    for(let k=0;k<2;k++){const bw=w/2-12,bh=R(h*.45,h-12),bx=x+k*w/2+4,by=y+R(0,h-bh-9);
      b+=`<rect x="${bx+9}" y="${by+10}" width="${bw}" height="${bh}" fill="#0b0403"/><rect x="${bx}" y="${by}" width="${bw}" height="${bh}" fill="${R(0,1)<.5?'#4a2a20':'#3d241d'}" stroke="#a8673c" stroke-width="2"/><rect x="${bx+9}" y="${by+9}" width="${bw*.4}" height="${bh*.25}" fill="#2a1610"/>`}
    for(let k=R(0,4)|0;k>0;k--)b+=`<circle cx="${x+R(0,w)}" cy="${y+h-R(0,10)}" r="${R(7,13)}" fill="#3c3a1c" stroke="#0b0403" stroke-width="3"/>`;
  }
  const a=xs[2+(seed%2)],m=ys[2+(seed%3?1:0)];
  const d=`M${xs[1]} ${ys[4]}H${a}V${m}H${xs[4]}V${ys[1]}`;
  const tag=(x,y,t)=>`<g transform="translate(${x} ${y}) rotate(-6)"><path d="M-92-24H92L104-12V12L92 24H-92L-104 12V-12Z" fill="#1a0d0a" stroke="#ff5a1f" stroke-width="3"/><text y="10" text-anchor="middle" fill="#f0bb2e" font="700 28px Oswald" style="font:700 28px Oswald,Impact,sans-serif">${t}</text></g>`;
  svg.setAttribute('aria-label','Illustrated route from your address to '+site.name);
  svg.innerHTML=`<defs><clipPath id="rv"><circle id="rc" cx="${xs[1]}" cy="${ys[4]}" r="0"/></clipPath></defs><g clip-path="url(#rv)"><rect width="1000" height="640" fill="#140906"/><g transform="rotate(6 500 320)">${b}
  ${xs.map(x=>`<path d="M${x}-100V740" stroke="#8a5a40" stroke-dasharray="14 14" opacity=".45"/>`).join('')}${ys.map(y=>`<path d="M-100 ${y}H1100" stroke="#8a5a40" stroke-dasharray="14 14" opacity=".45"/>`).join('')}
  <path d="${d}" fill="none" stroke="#5a2414" stroke-width="10" stroke-linejoin="round"/>
  <g id="lit" fill="none" stroke-linejoin="round" stroke-linecap="round"><path d="${d}" stroke="#ff4a1c" stroke-width="22" opacity=".3"/><path d="${d}" stroke="#ff7a1f" stroke-width="11"/><path d="${d}" stroke="#ffd45a" stroke-width="4"/></g>
  <circle cx="${xs[1]}" cy="${ys[4]}" r="17" fill="#f0bb2e" stroke="#ff4a1c" stroke-width="7"/>${tag(xs[1]+20,ys[4]+52,'YOU')}
  <g id="pin" opacity=".35"><path transform="translate(${xs[4]} ${ys[1]})" d="M0 0C-8-22-26-32-26-52a26 26 0 1 1 52 0C26-32 8-22 0 0Z" fill="#ff2e1c" stroke="#1a0d0a" stroke-width="4"/><circle cx="${xs[4]}" cy="${ys[1]-52}" r="9" fill="#1a0d0a"/></g>${tag(xs[4]-145,ys[1]-40,'SITE')}
  <circle id="head" r="13" fill="#fff3c4" style="filter:drop-shadow(0 0 14px #ffb347)"/></g></g><g transform="translate(70 80)" fill="none" stroke="#ff5a1f" stroke-width="3"><circle r="38" fill="#140906"/><path d="M0-27L14 19L0 10L-14 19Z" fill="#ff7a1f"/><text y="-48" text-anchor="middle" fill="#f0bb2e" stroke="none" style="font:700 22px Oswald,Impact,sans-serif">N</text></g>`;
  play();
}
function play(){
  cancelAnimationFrame(raf);
  const paths=[...svg.querySelectorAll('#lit path')],p=paths[0],len=p.getTotalLength(),rc=svg.querySelector('#rc'),head=svg.querySelector('#head'),pin=svg.querySelector('#pin');
  pin.setAttribute('opacity',.35);let t0;
  const step=now=>{t0??=now;const t=calm?9e9:now-t0;
    rc.setAttribute('r',Math.min(1,t/900)*1100);
    const k=Math.max(0,Math.min(1,(t-800)/2600)),e=k*k*(3-2*k),pt=p.getPointAtLength(len*e);
    paths.forEach(q=>{q.style.strokeDasharray=len;q.style.strokeDashoffset=len*(1-e)});
    head.setAttribute('cx',pt.x);head.setAttribute('cy',pt.y);head.setAttribute('opacity',k>0&&k<1?1:0);
    if(k<1)raf=requestAnimationFrame(step);else pin.setAttribute('opacity',1)};
  raf=requestAnimationFrame(step);
}
function pick(s){
  site=s;const L=order.items.filter(i=>i.site===s.name);
  $('#rsite').textContent=s.name+'\n'+YARD[s.id]+'\n(demo address)';
  $('#ritems').textContent=L.map(i=>`${i.qty} × ${i.name}: ${inr(i.qty*i.price)}`).join('\n');
  [...$('#rtabs').children].forEach(x=>x.setAttribute('aria-pressed',x.textContent===s.name));
  draw();
}
window.showRoute=o=>{
  order=o;const list=SITES.filter(s=>o.items.some(i=>i.site===s.name));
  $('#rme').textContent=`${o.name}\n${o.email}\n${o.addr}`;
  $('#rtabs').innerHTML='';list.forEach(s=>{const b=document.createElement('button');b.textContent=s.name;b.onclick=()=>pick(s);$('#rtabs').append(b)});
  dlg.showModal();pick(list[0]);
};
$('#routeBtn').onclick=()=>{
  if(!cart.length)return toast('Add something to your cart first');
  const form=$('#form');if(!form.reportValidity())return;
  const f=new FormData(form);
  showRoute({name:f.get('name'),email:f.get('email'),addr:f.get('addr'),items:cart.map(line).map(l=>({name:l.it[0],qty:l.q,site:l.site,price:l.it[4]}))});
};
$('#rclose').onclick=()=>dlg.close();$('#replay').onclick=play;
dlg.addEventListener('close',()=>cancelAnimationFrame(raf));
dlg.addEventListener('keydown',e=>e.stopPropagation());
})();
