// TextCraft polish layer: gentle cinematic atmosphere, first-run clarity,
// theme/accent controls, and safe mobile interaction improvements.
const q=(s)=>document.querySelector(s);
const root=document.documentElement;
const app=document.querySelector('#app');
const reducedMotion=window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// Give mobile users a clear, actionable first frame without leaving the canvas
// unselected behind the onboarding sheet.
function prepareWelcome(){
  const rows=[...document.querySelectorAll('#layers-list .layer-row')];
  const titleRow=rows.find((row)=>row.textContent.includes('Main title'));
  titleRow?.querySelector('.layer-select')?.click();
  const tour=q('#tour');
  if(!tour)return;
  const dismiss=()=>{
    tour.hidden=true;
    try{localStorage.setItem('textcraft-tour','done')}catch{}
  };
  q('#skip-tour')?.addEventListener('click',dismiss);
  q('#next-tour')?.addEventListener('click',dismiss);
  document.addEventListener('keydown',(event)=>{
    if(event.key==='Escape'&&!tour.hidden){dismiss();q('#brand-home')?.focus()}
  });
}

// A very light animated starfield gives the editor a cinematic atmosphere while
// keeping the workspace calm and respecting reduced-motion/accessibility settings.
function createAtmosphere(){
  if(reducedMotion||!app)return;
  const canvas=document.createElement('canvas');
  canvas.className='cinema-atmosphere';
  canvas.setAttribute('aria-hidden','true');
  canvas.style.cssText='position:fixed;inset:0;width:100%;height:100%;z-index:-1;pointer-events:none;opacity:.5';
  document.body.prepend(canvas);
  const context=canvas.getContext('2d',{alpha:true});
  if(!context)return;
  let width=0,height=0,raf=0;
  const stars=Array.from({length:42},()=>({x:Math.random(),y:Math.random(),r:Math.random()*1.25+.25,phase:Math.random()*Math.PI*2,speed:.35+Math.random()*.6}));
  function resize(){const dpr=Math.min(window.devicePixelRatio||1,1.5);width=window.innerWidth;height=window.innerHeight;canvas.width=Math.round(width*dpr);canvas.height=Math.round(height*dpr);context.setTransform(dpr,0,0,dpr,0,0)}
  function frame(time){context.clearRect(0,0,width,height);for(const star of stars){const pulse=.25+.55*(.5+.5*Math.sin(time*.00045*star.speed+star.phase));context.beginPath();context.arc(star.x*width,star.y*height,star.r,0,Math.PI*2);context.fillStyle=`rgba(190,220,218,${pulse})`;context.fill()}raf=requestAnimationFrame(frame)}
  resize();raf=requestAnimationFrame(frame);
  window.addEventListener('resize',resize,{passive:true});
  document.addEventListener('visibilitychange',()=>{if(document.hidden){cancelAnimationFrame(raf)}else{raf=requestAnimationFrame(frame)} });
}

function addAppearanceControls(){
  const actions=q('.top-actions');
  if(!actions||q('#appearance-toggle'))return;
  const button=document.createElement('button');
  button.id='appearance-toggle';button.className='icon-btn appearance-toggle';button.type='button';
  button.setAttribute('aria-label','Change studio accent');button.title='Change studio accent';button.textContent='✦';
  actions.insertBefore(button,q('#export-btn'));
  const palettes=[
    {name:'Aurora',gold:'#e7bd72',mint:'#79d6c3',coral:'#f18a72',glow:'rgba(121,214,195,.2)'},
    {name:'Solar',gold:'#ffc66d',mint:'#f08d65',coral:'#ff748c',glow:'rgba(255,154,91,.22)'},
    {name:'Cosmic',gold:'#c0a3ff',mint:'#7dd5ec',coral:'#f28fcb',glow:'rgba(160,131,255,.23)'},
    {name:'Jade',gold:'#d5ca83',mint:'#78dfb0',coral:'#e9a47f',glow:'rgba(95,210,157,.2)'}
  ];
  let active=0;
  try{active=Number(localStorage.getItem('textcraft-palette')||0)%palettes.length}catch{}
  const apply=()=>{const p=palettes[active];for(const [key,value]of Object.entries(p)){root.style.setProperty(`--${key}`,value)}button.title=`Accent: ${p.name} · tap to change`;button.setAttribute('aria-label',`Accent color ${p.name}; change accent`)};
  button.addEventListener('click',()=>{active=(active+1)%palettes.length;apply();try{localStorage.setItem('textcraft-palette',String(active))}catch{};button.animate?.([{transform:'rotate(0) scale(1)'},{transform:'rotate(90deg) scale(1.2)'},{transform:'rotate(180deg) scale(1)'}],{duration:260,easing:'ease-out'})});
  apply();
}

function wireMobilePanel(){
  const panel=q('#rail-panel');
  document.querySelectorAll('.rail-tool').forEach((button)=>button.addEventListener('click',()=>{
    if(window.innerWidth<=760){panel?.classList.add('open');button.setAttribute('aria-expanded','true')}
  }));
  q('.close-mobile-panel')?.addEventListener('click',()=>{
    panel?.classList.remove('open');document.querySelectorAll('.rail-tool').forEach((button)=>button.setAttribute('aria-expanded','false'));
  });
}

function keyboardHelp(){
  document.addEventListener('keydown',(event)=>{
    if(event.key==='Escape'){
      q('#export-menu')?.setAttribute('hidden','');
      q('#rail-panel')?.classList.remove('open');
      q('#inspector')?.classList.remove('mobile-open');
    }
  });
}

requestAnimationFrame(()=>{
  prepareWelcome();
  addAppearanceControls();
  wireMobilePanel();
  keyboardHelp();
  createAtmosphere();
});

// Keep the app worker fresh so mobile browsers don't pin an old editor shell.
if('serviceWorker'in navigator){
  window.addEventListener('load',()=>navigator.serviceWorker.register('./sw.js',{updateViaCache:'none'}).then(registration=>registration.update()).catch(()=>{}),{once:true});
}
