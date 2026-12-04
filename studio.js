(() => {
  'use strict';
  const $ = (selector) => document.querySelector(selector);
  const canvas = $('#preview-canvas');
  const ctx = canvas.getContext('2d');
  const input = $('#text-input');
  const fontSearch = $('#font-search');
  const fontGrid = $('#font-grid');
  const sizeRange = $('#size-range');
  const ink = $('#text-color');
  const bg = $('#background-color');
  const bg2 = $('#gradient-color');
  const toast = $('#toast');
  const SAVE_KEY = 'textcraft-studio-v2';
  const fonts = [
    ['DM Sans','Modern'],['Space Grotesk','Geometric'],['Manrope','Clean'],['Outfit','Contemporary'],['Plus Jakarta Sans','Friendly'],['Sora','Display'],['Urbanist','Modern'],['Inter','Neutral'],
    ['DM Serif Display','Editorial'],['Playfair Display','Classic'],['Fraunces','Expressive'],['Cormorant Garamond','Elegant'],['Lora','Reading'],['Libre Baskerville','Literary'],['Bodoni Moda','Fashion'],['Abril Fatface','Poster'],
    ['DM Mono','Technical'],['IBM Plex Mono','Code'],['Space Mono','Retro'],['JetBrains Mono','Developer'],['Roboto Mono','Utility'],['Oswald','Condensed'],['Bebas Neue','Impact'],['Arial','System']
  ];
  const state = {font:'DM Sans',align:'center',italic:false,uppercase:false,outline:false,transparent:false};
  let toastTimer;

  function loadFont(family) {
    if (['Arial','Georgia','serif','sans-serif'].includes(family)) return;
    if (document.querySelector(`link[data-textcraft-font="${CSS.escape(family)}"]`)) return;
    const link=document.createElement('link');link.rel='stylesheet';link.dataset.textcraftFont=family;
    link.href=`https://fonts.googleapis.com/css2?family=${encodeURIComponent(family).replace(/%20/g,'+')}:wght@400;500;600;700;800&display=swap`;
    document.head.append(link);
  }
  function renderFontGrid() {
    const query=fontSearch.value.trim().toLowerCase();
    const visible=fonts.filter(([name,tag])=>`${name} ${tag}`.toLowerCase().includes(query));
    fontGrid.replaceChildren();
    visible.forEach(([name,tag])=>{
      const button=document.createElement('button');button.type='button';button.className='font-option';button.setAttribute('role','option');button.setAttribute('aria-selected',String(name===state.font));button.textContent=name;button.style.fontFamily=`"${name}",sans-serif`;button.title=`${name} · ${tag}`;
      button.addEventListener('click',()=>{state.font=name;loadFont(name);renderFontGrid();document.fonts.ready.then(draw);draw();save();});fontGrid.append(button);
    });
    $('#show-fonts').innerHTML=`${query?'Clear search':'Show all typefaces'} <span>${visible.length} / ${fonts.length}</span>`;
    $('#show-fonts').onclick=()=>{fontSearch.value='';renderFontGrid();fontSearch.focus();};
  }
  const hex=(v)=>v.toUpperCase();
  const textValue=()=>state.uppercase?input.value.toLocaleUpperCase():input.value;
  function wrapLines(text,maxWidth,font,spacing){
    ctx.font=font;
    const result=[];
    const measure=(s)=>{if(!spacing)return ctx.measureText(s).width;return [...s].reduce((sum,ch)=>sum+ctx.measureText(ch).width,0)+Math.max(0,[...s].length-1)*spacing;};
    text.split('\n').forEach((paragraph)=>{
      if(!paragraph){result.push('');return;}
      let line='';
      paragraph.split(/\s+/).forEach((word)=>{
        const candidate=line?`${line} ${word}`:word;
        if(line&&measure(candidate)>maxWidth){result.push(line);line=word;}else line=candidate;
      });
      result.push(line);
    });
    return result;
  }
  function drawTracked(line,x,y,spacing,strokeWidth){
    if(!spacing){if(state.outline&&strokeWidth>0)ctx.strokeText(line,x,y);ctx.fillText(line,x,y);return;}
    const chars=[...line];let total=chars.reduce((sum,ch)=>sum+ctx.measureText(ch).width,0)+Math.max(0,chars.length-1)*spacing;
    let cursor=state.align==='left'?x:state.align==='right'?x-total:x-total/2;
    chars.forEach(ch=>{if(state.outline&&strokeWidth>0)ctx.strokeText(ch,cursor,y);ctx.fillText(ch,cursor,y);cursor+=ctx.measureText(ch).width+spacing;});
  }
  function draw(){
    const w=canvas.width,h=canvas.height,mode=$('#background-mode').value;
    ctx.clearRect(0,0,w,h);
    if(mode==='solid'){ctx.fillStyle=bg.value;ctx.fillRect(0,0,w,h);}else if(mode==='gradient'){
      const angle=Number($('#gradient-angle').value)*Math.PI/180,dx=Math.cos(angle)*w/2,dy=Math.sin(angle)*h/2;
      const gradient=ctx.createLinearGradient(w/2-dx,h/2-dy,w/2+dx,h/2+dy);gradient.addColorStop(0,bg.value);gradient.addColorStop(1,bg2.value);ctx.fillStyle=gradient;ctx.fillRect(0,0,w,h);
    }
    const size=Number(sizeRange.value),weight=$('#weight-select').value,italic=state.italic?'italic ':'';
    const font=`${italic}${weight} ${size}px "${state.font}", Arial, sans-serif`,spacing=Number($('#spacing-range').value),lineHeight=size*Number($('#leading-range').value)/100;
    const inset=76,maxWidth=w-inset*2,lines=wrapLines(textValue()||'Your words go here.',maxWidth,font,spacing),blockHeight=lines.length*lineHeight;
    ctx.font=font;ctx.textAlign=state.align;ctx.textBaseline='middle';ctx.fillStyle=ink.value;ctx.strokeStyle=$('#stroke-color').value;ctx.lineWidth=Number($('#stroke-width').value);ctx.lineJoin='round';
    const x=state.align==='left'?inset:state.align==='right'?w-inset:w/2;
    ctx.shadowColor=$('#shadow-color').value;ctx.shadowBlur=Number($('#shadow-range').value);ctx.shadowOffsetX=0;ctx.shadowOffsetY=0;
    let y=Math.max(size+28,(h-blockHeight)/2+lineHeight/2);
    lines.forEach(line=>{drawTracked(line,x,y,spacing,state.outline?ctx.lineWidth:0);y+=lineHeight;});
    ctx.shadowBlur=0;ctx.shadowColor='transparent';
    $('#char-count').textContent=`${input.value.length} / 500`;$('#size-value').textContent=`${size} px`;
    $('#spacing-value').textContent=`${spacing} px`;$('#leading-value').textContent=`${(lineHeight/size).toFixed(2)}×`;
    $('#shadow-value').textContent=`${$('#shadow-range').value} px`;
    $('#text-color-value').textContent=hex(ink.value);$('#stroke-color-value').textContent=hex($('#stroke-color').value);
    $('#gradient-angle-value').textContent=`${$('#gradient-angle').value}°`;
    save();
  }
  function save(){
    try{const data={text:input.value,font:state.font,size:sizeRange.value,weight:$('#weight-select').value,spacing:$('#spacing-range').value,leading:$('#leading-range').value,ink:ink.value,bg:bg.value,bg2:bg2.value,bgMode:$('#background-mode').value,angle:$('#gradient-angle').value,shadow:$('#shadow-range').value,shadowColor:$('#shadow-color').value,strokeColor:$('#stroke-color').value,strokeWidth:$('#stroke-width').value,align:state.align,italic:state.italic,uppercase:state.uppercase,outline:state.outline};localStorage.setItem(SAVE_KEY,JSON.stringify(data));}catch(_){/* Private browsing may disable local storage. */}
  }
  function restore(){
    try{const d=JSON.parse(localStorage.getItem(SAVE_KEY)||'null');if(!d)return;
      input.value=d.text??input.value;state.font=fonts.some(f=>f[0]===d.font)?d.font:'DM Sans';state.align=d.align||'center';state.italic=!!d.italic;state.uppercase=!!d.uppercase;state.outline=!!d.outline;
      [['#size-range',d.size],['#weight-select',d.weight],['#spacing-range',d.spacing],['#leading-range',d.leading],['#gradient-angle',d.angle],['#shadow-range',d.shadow],['#stroke-width',d.strokeWidth],['#background-mode',d.bgMode]].forEach(([s,v])=>{if(v!==undefined)$(s).value=v;});
      [['#text-color',d.ink],['#background-color',d.bg],['#gradient-color',d.bg2],['#shadow-color',d.shadowColor],['#stroke-color',d.strokeColor]].forEach(([s,v])=>{if(v)$(s).value=v;});
    }catch(_){/* Start with the default canvas. */}
  }
  function notify(message){toast.textContent=message;toast.classList.add('visible');clearTimeout(toastTimer);toastTimer=setTimeout(()=>toast.classList.remove('visible'),2600);}
  function download(blob,name){const url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download=name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1200);}
  function slug(){return (input.value.trim().slice(0,32).toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'')||'textcraft-design');}
  function bmpBlob(source){
    const c=document.createElement('canvas');c.width=source.width;c.height=source.height;const x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,c.width,c.height);x.drawImage(source,0,0);const {width,height}=c;const image=x.getImageData(0,0,width,height).data;const row=Math.ceil(width*3/4)*4,dataSize=row*height,buffer=new ArrayBuffer(54+dataSize),v=new DataView(buffer);v.setUint8(0,66);v.setUint8(1,77);v.setUint32(2,54+dataSize,true);v.setUint32(10,54,true);v.setUint32(14,40,true);v.setInt32(18,width,true);v.setInt32(22,height,true);v.setUint16(26,1,true);v.setUint16(28,24,true);v.setUint32(34,dataSize,true);
    for(let y=0;y<height;y++)for(let xx=0;xx<width;xx++){const src=((height-1-y)*width+xx)*4,dst=54+y*row+xx*3;v.setUint8(dst,image[src+2]);v.setUint8(dst+1,image[src+1]);v.setUint8(dst+2,image[src]);}return new Blob([buffer],{type:'image/bmp'});
  }
  async function icoBlob(source){const png=await new Promise((resolve,reject)=>source.toBlob(b=>b?resolve(b):reject(new Error('PNG encoding failed')),'image/png'));const bytes=new Uint8Array(await png.arrayBuffer()),header=new ArrayBuffer(22),v=new DataView(header);v.setUint16(2,1,true);v.setUint16(4,1,true);v.setUint8(6,0);v.setUint8(7,0);v.setUint8(8,0);v.setUint8(9,0);v.setUint16(10,1,true);v.setUint16(12,32,true);v.setUint32(14,bytes.length,true);v.setUint32(18,22,true);return new Blob([header,bytes],{type:'image/x-icon'});}
  async function exportDesign(){
    const button=$('#download-button');button.disabled=true;button.querySelector('span').textContent='Preparing…';
    try{
      await document.fonts.load(`${$('#weight-select').value} ${sizeRange.value}px "${state.font}"`);
      draw();const kind=$('#format-select').value,name=slug();
      if(kind==='bmp'){download(bmpBlob(canvas),`${name}.bmp`);}
      else if(kind==='ico'){download(await icoBlob(canvas),`${name}.ico`);}
      else if(kind==='svg'){const png=canvas.toDataURL('image/png');const svg=`<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="760" viewBox="0 0 1200 760"><image width="1200" height="760" href="${png}"/></svg>`;download(new Blob([svg],{type:'image/svg+xml'}),`${name}.svg`);}
      else if(kind==='pdf'){
        if(!window.jspdf?.jsPDF)throw new Error('PDF library is unavailable. Check your connection and try again.');
        const {jsPDF}=window.jspdf;const pdf=new jsPDF({orientation:'landscape',unit:'px',format:[1200,760],hotfixes:['px_scaling']});pdf.addImage(canvas.toDataURL('image/png'),'PNG',0,0,1200,760);pdf.save(`${name}.pdf`);
      }else{
        const mime=kind==='jpeg'?'image/jpeg':'image/png';const blob=await new Promise((resolve,reject)=>canvas.toBlob(b=>b?resolve(b):reject(new Error('Could not encode the design.')) ,mime,.94));download(blob,`${name}.${kind==='jpeg'?'jpg':'png'}`);
      }
      notify(`${kind.toUpperCase()} export ready.`);
    }catch(error){console.error('TextCraft export failed:',error);notify(error.message||'Export failed. Try again.');}
    finally{button.disabled=false;button.querySelector('span').textContent='Download';}
  }
  const styleMaps={
    bold:[0x1D400,0x1D41A],italic:[0x1D434,0x1D44E],boldItalic:[0x1D468,0x1D482],boldScript:[0x1D4D0,0x1D4EA],doubleStruck:[0x1D538,0x1D552],monospace:[0x1D670,0x1D68A],circled:[0x24B6,0x24D0]
  };
  const special={italic:{h:'ℎ'},script:{B:'ℬ',E:'ℰ',F:'ℱ',H:'ℋ',I:'ℐ',L:'ℒ',M:'ℳ',R:'ℛ',e:'ℯ',g:'ℊ',o:'ℴ'},boldScript:{},doubleStruck:{C:'ℂ',H:'ℍ',N:'ℕ',P:'ℙ',Q:'ℚ',R:'ℝ',Z:'ℤ'}};
  const alphabet={script:'𝒜ℬ𝒞𝒟ℰℱ𝒢ℋℐ𝒥𝒦ℒℳ𝒩𝒪𝒫𝒬ℛ𝒮𝒯𝒰𝒱𝒲𝒳𝒴𝒵𝒶𝒷𝒸𝒹ℯ𝒻ℊ𝒽𝒾𝒿𝓀𝓁𝓂𝓃ℴ𝓅𝓆𝓇𝓈𝓉𝓊𝓋𝓌𝓍𝓎𝓏'};
  function fancyText(text,style){
    if(style==='script')return [...text].map(ch=>alphabet.script.includes(ch)?ch:(special.script[ch]||ch)).join('');
    const ranges=styleMaps[style];return [...text].map(ch=>{if(special[style]?.[ch])return special[style][ch];const code=ch.codePointAt(0);if(code>=65&&code<=90)return String.fromCodePoint(ranges[0]+code-65);if(code>=97&&code<=122)return String.fromCodePoint(ranges[1]+code-97);if(style==='circled'&&code>=49&&code<=57)return String.fromCodePoint(0x2460+code-49);if(style==='circled'&&code===48)return '⓪';return ch;}).join('');
  }
  async function copyText(value){try{await navigator.clipboard.writeText(value);}catch(_){const temp=document.createElement('textarea');temp.value=value;temp.style.position='fixed';temp.style.opacity='0';document.body.append(temp);temp.select();const ok=document.execCommand('copy');temp.remove();if(!ok)throw new Error('Clipboard permission was denied.');}}

  input.addEventListener('input',draw);fontSearch.addEventListener('input',renderFontGrid);
  ['#size-range','#weight-select','#spacing-range','#leading-range','#text-color','#background-color','#gradient-color','#gradient-angle','#shadow-range','#shadow-color','#stroke-color','#stroke-width'].forEach(s=>$(s).addEventListener('input',draw));
  $('#background-mode').addEventListener('change',()=>{$('#gradient-angle-wrap').hidden=$('#background-mode').value!=='gradient';draw();});
  document.querySelectorAll('[data-align]').forEach(button=>button.addEventListener('click',()=>{state.align=button.dataset.align;document.querySelectorAll('[data-align]').forEach(b=>b.setAttribute('aria-pressed',String(b===button)));draw();}));
  [['#italic-toggle','italic'],['#uppercase-toggle','uppercase'],['#stroke-toggle','outline']].forEach(([selector,key])=>$(selector).addEventListener('click',()=>{state[key]=!state[key];$(selector).setAttribute('aria-pressed',String(state[key]));$('#stroke-options').hidden=!state.outline;draw();}));
  document.querySelectorAll('[data-color]').forEach(button=>button.addEventListener('click',()=>{ink.value=button.dataset.color;document.querySelectorAll('[data-color]').forEach(b=>b.classList.toggle('active',b===button));draw();}));
  document.querySelectorAll('[data-preset]').forEach(button=>button.addEventListener('click',()=>{
    const presets={poster:{font:'Bebas Neue',size:112,weight:700,ink:'#F3C879',bg:'#202330',bg2:'#644044',mode:'gradient',angle:135,spacing:2,leading:110,shadow:12,shadowColor:'#D87550',align:'center'},editorial:{font:'Playfair Display',size:76,weight:600,ink:'#F4EBDD',bg:'#263445',bg2:'#263445',mode:'solid',angle:135,spacing:0,leading:125,shadow:0,shadowColor:'#000000',align:'left'},neon:{font:'Space Grotesk',size:88,weight:700,ink:'#C5A8ED',bg:'#17152A',bg2:'#17152A',mode:'solid',angle:135,spacing:2,leading:120,shadow:28,shadowColor:'#9E5CFF',align:'center'},minimal:{font:'DM Sans',size:72,weight:500,ink:'#F5EFE6',bg:'#222630',bg2:'#222630',mode:'solid',angle:135,spacing:0,leading:120,shadow:0,shadowColor:'#F3C879',align:'center'}};
    const p=presets[button.dataset.preset];Object.assign(state,{font:p.font,align:p.align,italic:false,uppercase:false,outline:false});fontSearch.value='';[['#size-range',p.size],['#weight-select',p.weight],['#text-color',p.ink],['#background-color',p.bg],['#gradient-color',p.bg2],['#background-mode',p.mode],['#gradient-angle',p.angle],['#spacing-range',p.spacing],['#leading-range',p.leading],['#shadow-range',p.shadow],['#shadow-color',p.shadowColor]].forEach(([s,v])=>$(s).value=v);$('#gradient-angle-wrap').hidden=p.mode!=='gradient';['#italic-toggle','#uppercase-toggle','#stroke-toggle'].forEach(s=>$(s).setAttribute('aria-pressed','false'));$('#stroke-options').hidden=true;renderFontGrid();loadFont(state.font);draw();notify(`${button.querySelector('span:last-child').textContent} scene applied.`);
  }));
  $('#copy-plain').addEventListener('click',async()=>{try{await copyText(input.value);notify('Your text is copied.');}catch(e){notify(e.message);}});
  $('#copy-fancy').addEventListener('click',async()=>{try{const style=$('#unicode-style').value;await copyText(fancyText(input.value,style));notify(`${style} text copied. Some apps may display special Unicode differently.`);}catch(e){notify(e.message);}});
  $('#download-button').addEventListener('click',exportDesign);
  $('#reset-button').addEventListener('click',()=>{localStorage.removeItem(SAVE_KEY);input.value='Make it matter.';Object.assign(state,{font:'DM Sans',align:'center',italic:false,uppercase:false,outline:false});[['#size-range','72'],['#weight-select','500'],['#spacing-range','0'],['#leading-range','120'],['#text-color','#f5efe6'],['#background-color','#222630'],['#gradient-color','#354052'],['#background-mode','solid'],['#gradient-angle','135'],['#shadow-range','0'],['#shadow-color','#f3c879'],['#stroke-color','#f3c879'],['#stroke-width','3']].forEach(([s,v])=>$(s).value=v);fontSearch.value='';document.querySelectorAll('[data-align]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.align==='center')));['#italic-toggle','#uppercase-toggle','#stroke-toggle'].forEach(s=>$(s).setAttribute('aria-pressed','false'));$('#stroke-options').hidden=true;$('#gradient-angle-wrap').hidden=true;renderFontGrid();draw();notify('Canvas reset.');});

  restore();renderFontGrid();loadFont(state.font);$('#gradient-angle-wrap').hidden=$('#background-mode').value!=='gradient';$('#stroke-options').hidden=!state.outline;
  [['#italic-toggle','italic'],['#uppercase-toggle','uppercase'],['#stroke-toggle','outline']].forEach(([s,k])=>$(s).setAttribute('aria-pressed',String(state[k])));
  document.querySelectorAll('[data-align]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.align===state.align)));
  document.fonts.ready.then(draw);draw();
})();
