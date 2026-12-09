// حوكمة — محرّك المشهد (JavaScript عادي، بدون مكتبات)
// يشتغل من أول لحظة تحميل، ويحترم prefers-reduced-motion.
let started = false;
export default function runScene() {
  if (started) return () => {};
  started = true;

const stage = document.getElementById('stage');
  if (!stage) return () => { started = false; };
  const root = stage.closest('.hawkama-hero');
  const $ = id => stage.querySelector('#' + id);
const SVGNS='http://www.w3.org/2000/svg';
const el=(t,a={})=>{const e=document.createElementNS(SVGNS,t);for(const k in a)e.setAttribute(k,a[k]);return e;};

/* ---------- tunables ---------- */
const TRIG = {x:590, y:585};
const HAND = {tipX:0.26, tipY:0.99, w:500};
const CARDS = {site:{left:128, top:548}, dash:{left:612, top:372}};
const CHIPS = [
  {label:'الحوكمة',          icon:'shield', side:'l', y:196, ax:330, ay:430},
  {label:'الإفصاح',          icon:'doc',    side:'l', y:274, ax:342, ay:482},
  {label:'التقارير',         icon:'chart',  side:'l', y:352, ax:354, ay:536},
  {label:'إدارة المحتوى',    icon:'layers', side:'l', y:430, ax:366, ay:592},
  {label:'الذكاء الاصطناعي', icon:'spark',  side:'r', y:170, ax:700, ay:410},
  {label:'الثقة',            icon:'badge',  side:'r', y:248, ax:694, ay:470},
  {label:'التحول الرقمي',    icon:'flow',   side:'r', y:326, ax:686, ay:532}
];

/* ---------- icons ---------- */
const ICONS = {
  shield:'<svg viewBox="0 0 24 24" fill="none" stroke="#0B4A33" stroke-width="1.9"><path d="M12 3l7 3v6c0 4.2-2.9 7.6-7 9-4.1-1.4-7-4.8-7-9V6l7-3z"/><path d="M9 12l2.2 2.2L15.5 10" stroke="#C9A24A"/></svg>',
  doc:'<svg viewBox="0 0 24 24" fill="none" stroke="#0B4A33" stroke-width="1.9"><path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4" stroke="#C9A24A"/><path d="M9 12h6M9 16h4"/></svg>',
  chart:'<svg viewBox="0 0 24 24" fill="none" stroke="#0B4A33" stroke-width="1.9"><path d="M4 20V6M4 20h16"/><rect x="7.5" y="12" width="3" height="5" fill="#C9A24A" stroke="none"/><rect x="12.5" y="9" width="3" height="8" fill="#0B4A33" stroke="none"/><rect x="17.5" y="6" width="3" height="11" fill="#C9A24A" stroke="none"/></svg>',
  layers:'<svg viewBox="0 0 24 24" fill="none" stroke="#0B4A33" stroke-width="1.9"><path d="M12 3l8 4.5-8 4.5L4 7.5 12 3z"/><path d="M4 12.2l8 4.5 8-4.5" stroke="#C9A24A"/><path d="M4 16.8l8 4.5 8-4.5"/></svg>',
  spark:'<svg viewBox="0 0 24 24" fill="none" stroke="#0B4A33" stroke-width="1.9"><path d="M12 3l1.9 5.4L19 10.4l-5.1 2L12 18l-1.9-5.6L5 10.4l5.1-2L12 3z"/><circle cx="18.6" cy="17.6" r="2.1" fill="#C9A24A" stroke="none"/></svg>',
  badge:'<svg viewBox="0 0 24 24" fill="none" stroke="#0B4A33" stroke-width="1.9"><circle cx="12" cy="10" r="6.2"/><path d="M9 15.4L8 22l4-2 4 2-1-6.6" stroke="#C9A24A"/><path d="M9.6 10l1.8 1.8L15 8.6" stroke="#C9A24A"/></svg>',
  flow:'<svg viewBox="0 0 24 24" fill="none" stroke="#0B4A33" stroke-width="1.9"><path d="M4 8h6l3 3h7"/><path d="M4 16h4l3-3"/><circle cx="19" cy="11" r="2.2" fill="#C9A24A" stroke="none"/><circle cx="19" cy="16.5" r="1.8" fill="#0B4A33" stroke="none"/></svg>'
};

/* ---------- build chips + connectors ---------- */
const chipsWrap = $('chips'), connG = $('connectors');
CHIPS.forEach((c,i)=>{
  const d = document.createElement('div');
  d.className='chip'; d.id='chip'+i;
  d.style.top = c.y+'px';
  if(c.side==='l') d.style.left='36px'; else d.style.left='762px';
  d.innerHTML = `<span class="ic">${ICONS[c.icon]}</span><span>${c.label}</span>`;
  chipsWrap.appendChild(d);
});

/* ---------- pulse rings ---------- */
const pulseG = $('pulse');
const rings = [0,1,2].map(()=>{ const r = el('circle',{cx:TRIG.x, cy:TRIG.y, r:10, fill:'none',
  stroke:'#C9A24A', 'stroke-width':3, opacity:0}); pulseG.appendChild(r); return r; });

/* ---------- hud frame around the building ---------- */
const hud = $('hud');
const HX=64, HY=150, HW=836, HH=812, B=34;
hud.innerHTML = `
  <path d="M${HX},${HY+B} L${HX},${HY} L${HX+B},${HY}" />
  <path d="M${HX+HW-B},${HY} L${HX+HW},${HY} L${HX+HW},${HY+B}" />
  <path d="M${HX},${HY+HH-B} L${HX},${HY+HH} L${HX+B},${HY+HH}" />
  <path d="M${HX+HW-B},${HY+HH} L${HX+HW},${HY+HH} L${HX+HW},${HY+HH-B}" />
  <rect x="${HX}" y="${HY}" width="${HW}" height="${HH}" stroke-opacity=".18" stroke-width="1" stroke-dasharray="2 9"/>`;
const hudPaths = [...hud.querySelectorAll('path')].map(p=>{p.setAttribute('pathLength',1);
  p.setAttribute('stroke-dasharray',1); p.setAttribute('stroke-dashoffset',1); return p;});

/* ---------- particles ---------- */
const parts = [];
(function(){
  const g = $('particles');
  for(let i=0;i<22;i++){
    const a=(i*47)%360*Math.PI/180, r=90+(i*61)%300;
    const x=TRIG.x+Math.cos(a)*r, y0=TRIG.y+Math.sin(a)*r*0.55;
    const c=el('circle',{cx:x,cy:y0,r:1.4+(i%3)*1.2,fill:i%4===0?'#F2D79B':'#8CF2C8',opacity:0});
    g.appendChild(c); parts.push({c,x,y0,d:i*0.09,sp:22+(i%5)*8});
  }
})();

/* ---------- trigger ---------- */
const trig = $('trigger');
trig.innerHTML = `
  <g id="trigBeam"><rect x="${TRIG.x-1.4}" y="${TRIG.y-420}" width="2.8" height="420" fill="url(#gBeam)" opacity=".55"/></g>
  <g id="trigHalo"><circle cx="${TRIG.x}" cy="${TRIG.y}" r="52" fill="#C9A24A" opacity=".16"/>
  <circle cx="${TRIG.x}" cy="${TRIG.y}" r="52" fill="none" stroke="#F2D79B" stroke-width="1.6" opacity=".85"/>
  <circle cx="${TRIG.x}" cy="${TRIG.y}" r="26" fill="none" stroke="#FFF3D2" stroke-width="1" opacity=".6"/></g>
  <g id="trigDot"><circle cx="${TRIG.x}" cy="${TRIG.y}" r="8" fill="#F2D79B"/>
  <circle cx="${TRIG.x}" cy="${TRIG.y}" r="3.4" fill="#FFFCF0"/></g>
`;

/* ============================================================
   Timeline
   ============================================================ */
const clamp=(v,a=0,b=1)=>Math.min(b,Math.max(a,v));
const easeOut=t=>1-Math.pow(1-t,3);
const easeInOut=t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2;
const seg=(t,a,b,e=easeOut)=>e(clamp((t-a)/(b-a)));

const LOGO_SCALE = 340/1077;
const LOGO_PARTS = [
  {id:'lp-mark',     x:0,   y:0,   w:311, h:355, t0:0.30, dx:-330, dy:-40, rot:-24},
  {id:'lp-wordmark', x:366, y:8,   w:708, h:254, t0:0.52, dx: 300, dy: 34, rot: 9},
  {id:'lp-divider',  x:338, y:100, w:24,  h:120, t0:0.70, dx:  0,  dy:-140, rot: 0},
  {id:'lp-ribbon',   x:310, y:252, w:767, h:120, t0:0.86, dx: 40,  dy: 170, rot:-8}
];
LOGO_PARTS.forEach(p=>{
  const n = $(p.id);
  n.style.left = (p.x*LOGO_SCALE)+'px';
  n.style.top  = (p.y*LOGO_SCALE)+'px';
  n.style.width = (p.w*LOGO_SCALE)+'px';
  n.style.height= (p.h*LOGO_SCALE)+'px';
});

function renderAt(t){
  /* logo assembly */
  const settle = 1.95;
  LOGO_PARTS.forEach(p=>{
    const n = $(p.id);
    const q = seg(t, p.t0, p.t0+1.0, easeOut);
    const out = seg(t, settle, settle+0.28);
    n.style.opacity = Math.min(q, 1-out);
    n.style.transform = `translate(${(1-q)*p.dx}px,${(1-q)*p.dy}px) rotate(${(1-q)*p.rot}deg)`;
    n.style.transformOrigin = '50% 50%';
  });
  $('logoFull').style.opacity = seg(t, settle-0.05, settle+0.30);

  /* nav + copy */
  const rise=(id,a,dur=0.95,dy=26)=>{const e=$(id);if(!e)return;const p=seg(t,a,a+dur);
    e.style.opacity=p; e.style.transform=`translateY(${(1-p)*dy}px)`;};
  rise('eyebrow',1.05,0.85,20); rise('h1',1.22,1.15,30); rise('rule',1.55,0.85,8);
  rise('desc',1.62,0.95,22); rise('ctas',1.85,0.95,20); rise('dashLink',2.02,0.9,16);
  const shk = (((t - 1.9) % 6.5) + 6.5) % 6.5 / 6.5;
  const shp = shk < 0.45 ? shk/0.45 : 1;
  $('h1').style.backgroundPosition=`${-90+easeInOut(shp)*300}% 0, 0 0`;

  /* Keep both plates in one camera so the dissolve cannot shift the building. */
  const cameraProgress = easeInOut(clamp(t/20));
  const push = 1.04 + cameraProgress*0.055;
  $('plateCamera').style.transform = `translate3d(0,${-cameraProgress*8}px,0) scale(${push})`;
  $('plateA').style.opacity = seg(t,0,1.4);
  const bIn = seg(t,4.7,5.8,easeInOut);
  $('plateB').style.opacity = bIn;
  $('fxGlow').style.opacity = seg(t,4.3,5.9)*(0.82 + 0.13*Math.sin(t*0.7));
  const fp = clamp((t-4.15)/0.9);
  $('flash').style.opacity = fp>0 && fp<1 ? Math.sin(fp*Math.PI)*0.85 : 0;

  /* activation */
  const tDown=seg(t,2.9,4.15);
  const tOn=seg(t,4.15,4.35);
  const trigOp = t<4.5 ? seg(t,2.9,3.3) : 1-clamp((t-4.5)/0.75);
  trig.setAttribute('opacity',trigOp);
  trig.setAttribute('transform',`translate(0,${(1-tDown)*-150})`);
  $('trigHalo').setAttribute('transform',`translate(${TRIG.x},${TRIG.y}) scale(${1+Math.sin(t*4)*0.07}) translate(${-TRIG.x},${-TRIG.y})`);
  $('trigDot').setAttribute('transform',`translate(${TRIG.x},${TRIG.y}) scale(${1+tOn*0.7}) translate(${-TRIG.x},${-TRIG.y})`);

  /* robot hand: descends, presses at 4.15, lifts away */
  const HANDW=HAND.w;
  const hand=$('hand'), cg=$('contactGlow');
  const hw = hand.clientWidth || HANDW, hh = hand.clientHeight || (HANDW*1150/898);
  const hx = TRIG.x - HAND.tipX*hw, hy = TRIG.y - hh*0.998;
  hand.style.left=hx+'px'; hand.style.top=hy+'px';
  const hIn = seg(t,2.55,4.05,easeOut);
  const hOut = seg(t,4.55,5.7,easeInOut);
  const hOp = Math.min(seg(t,2.5,2.95), 1-hOut);
  hand.style.opacity = hOp;
  const press = (t>4.05 && t<4.55) ? Math.sin(clamp((t-4.05)/0.5)*Math.PI)*0.035 : 0;
  hand.style.transform = `translate(${(1-hIn)*70}px,${(1-hIn)*-300 - hOut*300}px) rotate(${(1-hIn)*7 - hOut*6}deg) scale(${1+press})`;
  cg.style.left=(TRIG.x-75)+'px'; cg.style.top=(TRIG.y-75)+'px';
  const cgp = clamp((t-4.0)/0.9);
  cg.style.opacity = cgp>0 && cgp<1 ? Math.sin(cgp*Math.PI)*0.9 : 0;

  /* pulse rings */
  [[4.25],[4.42],[4.62]].forEach(([a],i)=>{
    const p=clamp((t-a)/1.6); const r=rings[i];
    r.setAttribute('r',8+easeOut(p)*260);
    r.setAttribute('opacity',p>0&&p<1?(1-p)*0.8:0);
    r.setAttribute('stroke-width',3*(1-p)+0.6);
  });

  /* halo behind the building */
  $('haloG').setAttribute('opacity', seg(t,4.3,5.9)*0.85);

  /* hud frame */
  const hudP = seg(t,4.75,5.9);
  hud.setAttribute('opacity', hudP*0.9);
  hudPaths.forEach((p,i)=>{ const d=clamp((t-(4.75+i*0.1))/0.5); p.setAttribute('stroke-dashoffset',1-easeOut(d)); });
  /* scan sweep inside the hud, repeating slowly */
  const sw = ((t-4.9)%4.4)/2.6;
  const scanOn = t>4.9 ? 1 : 0;
  $('sweepG').setAttribute('opacity', scanOn*clamp(sw)*clamp(1-sw)*2.4);
  $('sweepRect').setAttribute('y', HY-120 + clamp(sw)*(HH+120));

  /* particles */
  const pp = seg(t,4.8,6.0);
  $('particles').setAttribute('opacity',pp*0.85);
  parts.forEach(o=>{
    const life=((t*0.4+o.d)%1.7)/1.7;
    o.c.setAttribute('cy',o.y0-life*o.sp*3.4);
    o.c.setAttribute('opacity',pp*Math.sin(life*Math.PI)*0.8);
  });

  /* cards */
  const c1=seg(t,5.9,7.1);
  const sc=$('siteCard');
  sc.style.left=CARDS.site.left+'px'; sc.style.top=CARDS.site.top+'px';
  sc.style.opacity=c1;
  sc.style.transform=`perspective(1500px) rotateY(11deg) rotateX(5deg) translateY(${(1-c1)*52}px) scale(${0.93+c1*0.07})`;
  const c2=seg(t,7.0,8.25);
  const dc=$('dashCard');
  dc.style.left=CARDS.dash.left+'px'; dc.style.top=CARDS.dash.top+'px';
  dc.style.opacity=c2;
  dc.style.transform=`perspective(1500px) rotateY(-11deg) rotateX(5deg) translateY(${(1-c2)*52}px) scale(${0.93+c2*0.07})`;
  $('donutArc').setAttribute('stroke-dashoffset', 100.5*(1-seg(t,7.5,8.9)*0.86));

  /* connectors */
  const cn=seg(t,8.15,9.3,easeInOut);
  connG.setAttribute('opacity',cn*0.7);
  [...connG.children].forEach((p,i)=>{
    const d=clamp((t-(8.1+i*0.11))/0.65);
    p.setAttribute('stroke-dashoffset',1-easeOut(d));
  });

  /* chips */
  CHIPS.forEach((c,i)=>{
    const node=$('chip'+i), a=8.5+i*0.24, p=seg(t,a,a+0.65);
    node.style.opacity=p;
    const dx=c.side==='l'?(1-p)*-44:(1-p)*44;
    node.style.transform=`translate(${dx}px,${(1-p)*16}px) scale(${0.94+p*0.06})`;
  });

  /* caption */
  const capA=seg(t,1.4,2.3), capB=seg(t,9.3,10.4);
  const cap=$('caption');
  cap.style.opacity=Math.max(capA*(1-capB),capB);
  cap.innerHTML = capB>0.5 ? 'بعد — <b>منظومة رقمية موثوقة</b>' : 'قبل — <b>جمعية تعمل تقليديًا</b>';
}

/* connector paths need chip widths: measure once */
function buildConnectors(){
  CHIPS.forEach((c,i)=>{
    const node=$('chip'+i);
    const w=node.getBoundingClientRect().width;
    const x1 = c.side==='l' ? 36+w : 762-4;
    const y1 = c.y + 22;
    const mx = (x1+c.ax)/2 + (c.side==='l'?26:-26);
    const p = el('path',{d:`M${x1},${y1} Q${mx},${y1} ${c.ax},${c.ay}`, pathLength:1,
      'stroke-dasharray':1,'stroke-dashoffset':1, opacity:.75});
    connG.appendChild(p);
  });
}



/* ============ play on load, settle, hold ============ */
function fitStage(){
  const w = root.clientWidth;
  if (window.innerWidth >= 1024){
    const s = Math.max(w / 1920, root.clientHeight / 1080);
    stage.style.transform = 'scale(' + s + ')';
  } else {
    stage.style.transform = 'none';
    const sm = w / 1080;
    stage.style.setProperty('--sm', sm.toFixed(4));
    stage.style.setProperty('--tx', '0px');
    stage.style.setProperty('--ty', (-120*sm).toFixed(1) + 'px');
  }
}
window.addEventListener('resize', fitStage);
fitStage();
buildConnectors();

const params = new URLSearchParams(location.search);
const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
let frameId = 0;
if (params.get('t') !== null){
  renderAt(parseFloat(params.get('t')));
} else if (reduce){
  renderAt(20);
} else {
  const T0 = performance.now();
  const step = (now) => {
    renderAt((now - T0)/1000);
    frameId = requestAnimationFrame(step);
  };
  frameId = requestAnimationFrame(step);
}
  return () => {
    cancelAnimationFrame(frameId);
    window.removeEventListener('resize', fitStage);
    chipsWrap.replaceChildren();
    connG.replaceChildren();
    pulseG.replaceChildren();
    $('particles').replaceChildren();
    hud.replaceChildren();
    trig.replaceChildren();
    started = false;
  };
}
