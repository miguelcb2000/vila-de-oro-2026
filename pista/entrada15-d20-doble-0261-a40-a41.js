'use strict';
(()=>{
 const node=(t,c,txt)=>{const a=document.createElement(t);if(c)a.className=c;if(txt)a.textContent=txt;return a};
 const link=(hash,title)=>{const a=node('a','',title);a.href=hash;return a};
 const ends=[1799.08,3650.88];
 const which=t=>1+ends.filter(y=>t>=y).length;
 const changes16=[{"t":1386.25,"from":1382.93,"to":1389.57,"side":"Negro","out":"Les","in":"Cobo"},{"t":1514.96,"from":1507.42,"to":1522.5,"side":"Blanco","out":"Chelo","in":"Vics"},{"t":1514.695,"from":1507.42,"to":1521.97,"side":"Negro","out":"Busi","in":"Sauco"},{"t":4920.46,"from":4911.36,"to":4929.56,"side":"Blanco","out":"Kitus","in":"Churdu"},{"t":5367.38,"from":5365.56,"to":5369.2,"side":"Negro","out":"Sauco","in":"Les"},{"t":731.235,"from":725,"to":737.47,"side":"Negro","out":"Pilbi y Lindi","in":"Busi y Les","double":true},{"t":1086.265,"from":1075.33,"to":1097.2,"side":"Blanco","out":"Vics","in":"Churdu","inferred":true},{"id":"0258-U05","t":4330.58,"from":4326.38,"to":4338.38,"side":"Negro","out":"Lindi y Sauco","in":"Les y Pilbi","double":true,"inferred":true},{"id":"0260-PRES-KITUS","t":5274.7,"from":5271.8,"to":5277.67,"side":"Blanco","in":"Kitus","inferred":true,"out":"Migui"},{"id":"0260-turno-419","t":5549.34,"from":5549.09,"to":5549.59,"side":"Blanco","out":"Chelo","inferred":true,"in":"Migui"},{"id":"0259-CAMBIO-CHURDU-MIGUI","t":4698.32,"from":4697.08,"to":4698.83,"side":"Blanco","out":"Churdu","in":"Migui","inferred":true},{"id":"0253-ENTRA-SAUCO-437","from":432.6,"to":438.68,"t":436.64,"side":"Negro","in":"Sauco","inferred":true,"out":"Busi"},{"id":"0257-VICS-POR-MIGUI","from":3117.72,"to":3119.83,"t":3119.14,"side":"Blanco","out":"Migui","in":"Vics","inferred":true},{"id":"0257-DOBLE-NEGRO-347","from":3156.6,"to":3165,"t":3160.8,"side":"Negro","out":"Les y Sauco","in":"Pilbi y Lindi","double":true,"inferred":true},{"id":"0257-KITUS-POR-MIGUI-449","t":3260.1,"from":3256.8,"to":3263.4,"side":"Blanco","out":"Kitus","in":"Migui","inferred":true},{"id":"0257-LES-POR-BUSI-765","t":3579,"from":3578,"to":3580,"side":"Negro","out":"Busi","in":"Les","inferred":true},{"id":"0257-SAUCO-POR-PATE-799","t":3613.5,"from":3605,"to":3614,"side":"Negro","out":"Pate","in":"Sauco","inferred":true},{"id":"0253-KITUS-POR-MIGUI-434","t":433.5,"from":430,"to":438.35,"side":"Blanco","out":"Migui","in":"Kitus","inferred":true},{"id":"0253-MIGUI-POR-CHURDU-685","t":684.5,"from":682,"to":687,"side":"Blanco","out":"Churdu","in":"Migui","inferred":true},{"id":"0253-COBO-POR-LES-482","t":481.8,"from":472.5,"to":491,"side":"Negro","out":"Les","in":"Cobo","inferred":true},{"id":"0253-DOBLE-NEGRO-1156","t":1156.28,"from":1147,"to":1165.56,"side":"Negro","out":"Sauco y Cobo","in":"Lindi y Pilbi","double":true,"inferred":true},{"id":"0253-LES-POR-PILBI-1673","t":1673.1,"from":1671,"to":1675,"side":"Negro","out":"Pilbi","in":"Les","inferred":true},{"id":"0255-LES-POR-BUSI-730","t":2528.63,"from":2524.88,"to":2532.38,"side":"Negro","out":"Busi","in":"Les","inferred":true},{"id":"0255-MIGUI-POR-CHURDU-735","t":2533.58,"from":2517.58,"to":2533.58,"side":"Blanco","out":"Churdu","in":"Migui","inferred":true},{"id":"0255-COBO-POR-PATE-743","t":2542.08,"from":2536.08,"to":2548.08,"side":"Negro","out":"Pate","in":"Cobo","inferred":true},{"id":"0258-CHURDU-POR-VICS-587","t":4237.49,"from":4227.38,"to":4247.6,"side":"Blanco","out":"Vics","in":"Churdu","inferred":true},{"id":"0258-VICS-POR-KITUS-885","t":4535.38,"from":4527.38,"to":4541.38,"side":"Blanco","out":"Kitus","in":"Vics","inferred":true},{"id":"0258-KITUS-POR-MIGUI-907","t":4557.88,"from":4557.38,"to":4558.38,"side":"Blanco","out":"Migui","in":"Kitus","inferred":true},{"id":"0259-PATE-POR-PILBI-472","t":5047.11,"from":5044.86,"to":5049.36,"side":"Negro","out":"Pilbi","in":"Pate","inferred":true},{"id":"0259-LINDI-POR-LES-132","t":4706.86,"from":4701.86,"to":4725.36,"side":"Negro","out":"Les","in":"Lindi","inferred":true},{"id":"0259-SAUCO-POR-PATE-193","t":4768.36,"from":4761.86,"to":4775.86,"side":"Negro","out":"Pate","in":"Sauco","inferred":true},{"id":"0261-VICS-POR-MIGUI-152","t":5861.86,"from":5860.36,"to":5863.36,"side":"Blanco","out":"Migui","in":"Vics","inferred":true},{"id":"0261-MIGUI-POR-KITUS-327","t":6037.36,"from":6033.86,"to":6039.86,"side":"Blanco","out":"Kitus","in":"Migui","inferred":true},{"id":"0258-DOBLE-NEGRO-306","t":3957.13,"from":3951.38,"to":3961.88,"side":"Negro","out":"Les y Pilbi","in":"Pate y Busi","double":true,"inferred":true},{"id":"0260-BUSI-PILBI-A10","t":5553.22,"from":5534.96,"to":5571.48,"side":"Negro","out":"Busi","in":"Pilbi","inferred":true,"timeExact":null},{"id":"0260-0261-VICS-CHELO-A39","t":5707.04,"from":5699.24,"to":5712.56,"side":"Blanco","out":"Vics","in":"Chelo","inferred":true,"timeExact":null},{"id":"0261-LINDI-POR-PATE-158","t":5867.24,"from":5857.11,"to":5868.36,"side":"Negro","out":"Pate","in":"Lindi","inferred":true,"timeExact":null},{"id":"0261-DOBLE-NEGRO-PAUSA-A40-A41","t":5743.11,"from":5727.36,"to":5758.86,"side":"Negro","out":"Les y Lindi","in":"Sauco y Busi","double":true,"inferred":true,"timeExact":null},{"id":"0255-KITUS-POR-MIGUI-374","from":2166.92,"to":2179.58,"t":2173.25,"side":"Blanco","out":"Migui","in":"Kitus","inferred":true,"timeExact":null},{"id":"0255-DOBLE-NEGRO-382","from":2166.92,"to":2194.48,"t":2180.7,"side":"Negro","out":"Les y Cobo","in":"Lindi y Pilbi","double":true,"inferred":true,"timeExact":null},{"id":"0255-0256-CHURDU-POR-VICS","from":2694.08,"to":2699,"t":2697.2,"side":"Blanco","out":"Vics","in":"Churdu","inferred":true,"timeExact":null},{"id":"0256-0257-DOBLE-NEGRO","from":2793.52,"to":2838.96,"t":2814,"side":"Negro","out":"Lindi y Pilbi","in":"Busi y Pate","double":true,"inferred":true,"timeExact":null},{"id":"0258-CHELO-POR-MIGUI-303","from":3949.6,"to":3958.13,"t":3953.865,"side":"Blanco","out":"Migui","in":"Chelo","inferred":true,"timeExact":null},{"id":"0258-MIGUI-POR-CHURDU-498","from":4149.13,"to":4149.63,"t":4149.38,"side":"Blanco","out":"Churdu","in":"Migui","inferred":true,"timeExact":null}];
 const goalData=()=>{
  const results=JSON.parse(document.getElementById('data').textContent).events;
  const goals=results.filter(x=>x.kind==='goal'&&Number.isFinite(recStarts[x.id])&&['Blanco','Negro'].includes(x.side)).map(x=>({...x,t:recStarts[x.id]+(playWindows[x.id]?.[2]||0)})).sort((a,b)=>a.t-b.t);
  let w=0,b=0;
  const arr=goals.map(x=>{x.side==='Blanco'?w++:b++;return {...x,period:which(x.t),score:w+'–'+b}});
  return w===10&&b===10?arr:[];
 };
 const css=`
 #openingStart .menuDate15{display:block;margin:4px 0 0;padding:0;color:var(--dim,#b9bfca);font:600 .64rem/1.15 DMEditorial,Arial,sans-serif;font-variant-numeric:tabular-nums;letter-spacing:.055em;text-transform:none;text-align:inherit;white-space:nowrap}
 #contactosDec15{margin:0 0 24px;min-width:0}
 #contactosDec15>h3{margin:16px 0 8px;padding:0 0 6px;border-bottom:1px solid var(--line,#30343c);color:var(--dim,#b9bfca);font:650 .75rem/1.2 system-ui}
 #contactosDec15>.replay{display:flex;align-items:center;gap:12px;background:var(--panel,#151922);border:1px solid var(--line,#30343c);border-radius:11px;padding:12px 14px;min-height:58px;margin:6px 0;text-align:left;width:100%;box-sizing:border-box}
 #contactosDec15>.replay:hover{border-color:var(--signal,#ff9e61)}#contactosDec15>.replay:focus-visible{outline:2px solid var(--signal,#ff9e61);outline-offset:2px}
 #contactosDec15>.replay svg{flex:0 0 14px;width:14px;height:14px;color:var(--signal,#ff9e61)}
 #contactosDec15>.replay span{min-width:0}#contactosDec15>.replay small{color:var(--dim,#b9bfca);font-weight:400}
 .matchLog16{min-width:0;color:inherit;margin:18px 0 0}
 .summaryLogButton16{display:inline-flex;align-items:center;gap:7px;min-height:44px;margin:6px 0 0;padding:5px 0;border:0;background:transparent;color:var(--signal,#ff9e61);font:inherit;font-weight:650;cursor:pointer}
 .summaryLogButton16::after{content:'›';font-size:1.15em}
 #summaryLogPanel16{width:min(560px,calc(100% - 24px));max-height:calc(100dvh - 24px);box-sizing:border-box;margin:auto;padding:0 18px 16px;color:var(--ink,#f6f7fa);background:var(--panel,#151922);border:1px solid var(--line,#30343c);border-radius:15px;overflow:auto;overscroll-behavior:contain}
 #summaryLogPanel16::backdrop{background:#090c12c9}
 #summaryLogPanel16 .matchLog16{margin:0}
 #summaryLogPanel16 .logHead17{position:sticky;top:0;z-index:1;flex-wrap:wrap;background:var(--panel,#151922);min-height:48px;padding:4px 0;border-bottom:1px solid var(--line,#30343c)}
 #summaryLogPanel16 .logClose16{order:2;display:grid;place-items:center;flex:none;width:38px;height:38px;min-width:38px;min-height:38px;padding:0;border:1px solid var(--line,#30343c);border-radius:50%;color:var(--dim,#bdc3cf);background:#ffffff08;cursor:pointer;margin-inline-start:auto}
 #summaryLogPanel16 .logClose16:hover{color:var(--ink,#fff);background:#ffffff12}
 #summaryLogPanel16 .logClose16:focus-visible{outline:2px solid var(--signal,#ff9e61);outline-offset:2px}
 #summaryLogPanel16 .logClose16 svg{width:17px;height:17px;pointer-events:none}
 #summaryLogPanel16 .logToggle17{order:3;margin-inline-start:auto}
 @media(max-width:400px){#summaryLogPanel16{padding-inline:10px}#summaryLogPanel16 .logHead17 h2{flex:1}#summaryLogPanel16 .logToggle17{margin:0 0 2px}}
 .logHead17{display:flex;align-items:center;justify-content:space-between;gap:8px}
 .logToggle17{border:1px solid var(--line,#30343c);color:inherit;background:transparent;border-radius:20px;padding:6px 9px;font:650 .7rem/1.1 system-ui;cursor:pointer;min-height:32px;white-space:nowrap}
 .logToggle17{display:inline-flex;align-items:center;gap:6px}
 .logSwitch17{display:inline-block;width:25px;height:14px;border:1px solid #6c7484;border-radius:12px;background:#283141;position:relative}
 .logSwitch17:after{content:'';position:absolute;inset:2px auto 2px 2px;width:8px;border-radius:50%;background:#c9d0dc}
 .logToggle17[aria-pressed=true] .logSwitch17{background:var(--signal,#ff9e61);border-color:var(--signal,#ff9e61)}
 .logToggle17[aria-pressed=true] .logSwitch17:after{left:13px;background:#151921}
 .logToggle17:focus-visible{outline:2px solid var(--signal,#ff9e61);outline-offset:3px}
 .matchLog16[data-show-changes=false] .logRow16[data-kind=change]{display:none}
 .matchLog16 h2{margin:0;font:inherit;font-weight:780;font-size:1.04rem;letter-spacing:-.02em}
 .matchLog16-team{display:flex;justify-content:space-between;margin:9px 0 10px;color:var(--dim,#b9bfca);font-size:.77rem;font-weight:720}
 .logPeriod16{border:0;border-top:1px solid var(--line,#30343c);margin:0;padding:0;background:transparent}
 .logPeriod16>summary{list-style:none;display:flex;align-items:center;gap:7px;min-height:42px;padding:2px 0;color:inherit;font-size:.81rem;font-weight:700;cursor:pointer}
 .logPeriod16>summary::-webkit-details-marker{display:none}
 .logPeriod16>summary::after{content:'+';color:var(--dim,#b9bfca);line-height:1}.logPeriod16[open]>summary::after{content:'−'}
 .logPeriod16>summary>b{margin-inline-start:auto;font-size:.9rem;font-variant-numeric:tabular-nums}
 .logList16{list-style:none;margin:0 0 10px;padding:0}
 .logRow16{display:grid;grid-template-columns: minmax(0,1fr) 2.45rem minmax(0,1fr);column-gap:5px;align-items:center;min-height:42px}
 .logRow16 time{grid-area:1/2;font:.72rem/1.15 system-ui;font-weight:650;color:var(--dim,#b9bfca);text-align:center;font-variant-numeric:tabular-nums}
 .logRow16 .logItem16{grid-area:1/1;display:grid;grid-template-columns:minmax(0,1fr) auto;align-items:center;gap:5px;min-width:0}
 .logRow16[data-side=Negro] .logItem16{grid-area:1/3;grid-template-columns:auto minmax(0,1fr);text-align:right}
 .logRow16[data-side=Negro] .logName16{order:2}
 .logName16{min-width:0;overflow-wrap:anywhere;line-height:1.18}
 .logName16 b{font-size:.77rem}.logName16 small{display:block;color:var(--dim,#b9bfca);font-size:.64rem;line-height:1.25;margin-top:2px}
 .logClip16{color:inherit;text-decoration:none;border:1px solid var(--line,#30343c);border-radius:6px;padding:5px 6px;white-space:nowrap;font:bold .73rem/1 system-ui;font-variant-numeric:tabular-nums}
 .logClip16{display:inline-flex;align-items:center;gap:4px;padding:3px 4px}.logPlay17{width:15px;height:15px;display:inline-grid;place-items:center;background:var(--signal,#ff9e61);border-radius:4px;flex-shrink:0}.logPlay17::before{content:'';border-block:3.5px solid transparent;border-inline-start:5px solid #14171e;margin-inline-start:1px}
 .logClip16:hover,.logClip16:focus-visible{border-color:var(--signal,#ff9e61);outline:none}
 .logSwap16{color:var(--dim,#b9bfca);font-size:.94rem}
 .logFoot16{display:inline-block;margin-top:6px;color:var(--dim,#b9bfca);font-size:.7rem;line-height:1.25}
 .still25.noPoster16>.stillArt25{min-height:34px;height:34px;aspect-ratio:auto;background:transparent;overflow:visible}
 .still25.noPoster16 .postLink16{display:inline-flex;align-items:center;justify-content:flex-start;inset:auto;position:static;padding:3px 6px;border:1px solid var(--line,#30343c);border-radius:5px;width:auto;height:auto;color:var(--dim,#b9bfca);font:650 .7rem/1.1 system-ui}
 .still25.noPoster16>.stillArt25 .run25,.still25.noPoster16>.stillArt25 .stillScore25{display:none}
 @media(max-width:540px){#openingStart .menuDate15{font-size:.59rem}.logRow16{grid-template-columns:minmax(0,1fr) 2.15rem minmax(0,1fr)}}
 `;
 function makeRow(x){
  const label=x.kind==='goal'?Math.floor(x.t/60)+'′':(Math.floor(x.from/60)===Math.floor(x.to/60)?'≈'+Math.floor(x.from/60)+'′':Math.floor(x.from/60)+'–'+Math.floor(x.to/60)+'′');
  const li=node('li','logRow16'),time=node('time','',label),item=node('div','logItem16'),caption=node('div','logName16');
  li.dataset.side=x.side;li.dataset.kind=x.kind;if(x.kind==='change'&&x.id)li.dataset.changeId=x.id;
  if(x.kind==='goal')time.dateTime='PT'+Math.round(x.t)+'S';else time.setAttribute('aria-label','Cambio en torno al minuto '+Math.floor(x.t/60));li.append(time,item);
  if(x.kind==='goal'){
   const author=x.rows?.find(y=>y[0]==='Autor')?.[1]||x.title;
   caption.append(node('b','',author));
   const a=link('#historias/'+x.id,x.score);a.className='logClip16';a.setAttribute('aria-label','Ver gol de '+author+' · '+x.score);
   const play=node('span','logPlay17');play.setAttribute('aria-hidden','true');a.prepend(play);
   item.append(caption,a);
  }else{
   const swap=node('span','logSwap16','⇄');swap.setAttribute('aria-label',x.inferred?'Cambio estimado':'Cambio');if(x.inferred)swap.title='Cambio estimado por la alineación antes y después';
   if(x.in&&x.out){caption.append(node('b','',x.in),node('small','',(x.double?'Salen ':'Sale ')+x.out));}
   else if(x.in){caption.append(node('b','','Entra '+x.in));}
   else if(x.out){caption.append(node('b','','Sale '+x.out));}
   item.append(caption,swap);
  }
  return li;
 }
 const posterWatch=new WeakSet(),posterPending=new Set(),posterQueue=[];
 let smallPosterObserver, posterBusy=false;
 async function posterAt(id,at){
  const media=LPSource.media(id);if(!media)return '';
  at-=media.recordingStart;
  const src=media.url,v=node('video');v.preload='auto';v.muted=true;
  const wait=(kind,start)=>new Promise((resolve,reject)=>{
   let timeout;function clear(){clearTimeout(timeout);v.removeEventListener(kind,done);v.removeEventListener('error',fail)}
   function done(){clear();resolve()}function fail(){clear();reject(new Error('No se pudo leer el fotograma'))}
   v.addEventListener(kind,done,{once:true});v.addEventListener('error',fail,{once:true});timeout=setTimeout(fail,4000);
   try{start()}catch{fail()}
  });
  try{
   await wait('loadedmetadata',()=>{v.src=src});
   if(!Number.isFinite(v.duration)||!v.videoWidth||!v.videoHeight)return '';
   const t=Math.max(0,Math.min(v.duration-.08,at));
   if(Math.abs(v.currentTime-t)>.015)await wait('seeked',()=>{v.currentTime=t});
   else if(v.readyState<2)await wait('loadeddata',()=>{});
   if(v.seeking||v.readyState<2||Math.abs(v.currentTime-t)>.15)return '';
   const canvas=node('canvas');canvas.width=Math.min(480,v.videoWidth);canvas.height=Math.round(canvas.width*v.videoHeight/v.videoWidth);
   canvas.getContext('2d').drawImage(v,0,0,canvas.width,canvas.height);
   return canvas.toDataURL('image/webp',.81)
  }finally{v.removeAttribute('src');v.load()}
 }
 function requestPoster(card){
  const id=card.dataset.highlight,m=(window.extraClips25||[]).find(x=>x.id===id);
  if(!m||card.querySelector('.stillArt25 img')||posterPending.has(card)||!LPSource.linked()||!LPSource.known(id))return;
  posterPending.add(card);posterQueue.push({card,id,at:m.at});void runPosters()
 }
 async function runPosters(){
  if(posterBusy)return;posterBusy=true;
  try{
   while(posterQueue.length){
    const {card,id,at}=posterQueue.shift();
    try{
     if(!card.isConnected||!card.getClientRects().length)continue;
     const data=await posterAt(id,at),art=card.querySelector('.stillArt25');
     if(!data||!art||!card.isConnected)continue;
     const img=node('img');img.alt='';img.src=data;
     art.querySelector('.symbol25')?.remove();art.prepend(img);card.classList.remove('noPoster16')
    }catch{}finally{posterPending.delete(card)}
   }
  }finally{posterBusy=false}
 }
 function awaitPosters(r){
  if(!r.querySelector('.still25[data-highlight]'))return;
  smallPosterObserver??=new IntersectionObserver(es=>{for(const e of es)if(e.isIntersecting)requestPoster(e.target)},{rootMargin:'60px'});
  for(const card of r.querySelectorAll('.still25[data-highlight]')){
   if(posterWatch.has(card)||!card.querySelector('.symbol25'))continue;
   posterWatch.add(card);
   const art=card.querySelector('.stillArt25');if(!art)continue;
   card.classList.add('noPoster16');
   if(art.querySelector('.run25'))art.querySelector('.run25').setAttribute('aria-hidden','true');
   smallPosterObserver.observe(card);
   card.addEventListener('focus',()=>requestPoster(card));
   card.addEventListener('pointerenter',()=>requestPoster(card),{passive:true});
   const badge=art.querySelector('.symbol25');
   if(badge){badge.textContent='Ver vídeo';badge.classList.add('postLink16')}
  }
 }
 function draw(){
  const r=document.getElementById('endWrap')?.shadowRoot, page=r?.querySelector('[data-page="inicio"]');
  if(!page)return;
  if(!r.querySelector('#entry15-css')){const style=node('style','',css);style.id='entry15-css';r.append(style)}
  const logo=r.querySelector('#openingStart');
  if(logo&&!logo.querySelector('.menuDate15')){
   const date=node('time','menuDate15','13/12/2026');
   date.dateTime='2026-12-13';logo.append(date)
  }
  awaitPosters(r);
  const compare=page.querySelector('.duel20');
  if(!compare||compare.querySelector('.summaryLogButton16'))return;
  const data=goalData();if(!data.length)return;
  const wrap=node('section','matchLog16'),header=node('div','matchLog16-team');
  wrap.setAttribute('aria-label','Cronología del partido');
  header.append(node('span','','Blanco'),node('span','','Negro'));
  const tools=node('div','logHead17'),toggle=node('button','logToggle17','Mostrar cambios');toggle.type='button';
  const position=node('span','logSwitch17');position.setAttribute('aria-hidden','true');toggle.append(position);
  const filterKey='la-pista:cronologia:cambios';let visible=true;
  try{visible=localStorage.getItem(filterKey)!=='off'}catch{}
  function updateFilter(){toggle.setAttribute('aria-pressed',String(visible));wrap.dataset.showChanges=String(visible)}
  toggle.addEventListener('click',()=>{visible=!visible;updateFilter();try{localStorage.setItem(filterKey,visible?'on':'off')}catch{}});updateFilter();
  const heading=node('h2','','Cronología y cambios');heading.id='summaryLogTitle16'
  const close=node('button','logClose16');close.type='button';close.setAttribute('aria-label','Cerrar cronología');close.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18"/></svg>';
  tools.append(heading,close,toggle);wrap.append(tools,header);
  for(const period of [3,2,1]){
   const goals=data.filter(x=>x.period===period);if(!goals.length)continue;
   const box=node('details','logPeriod16'),summary=node('summary','',period===3?'Final · 3.ª parte':period+'.ª parte'),list=node('ol','logList16');
   box.open=period===3;summary.append(node('b','',goals.at(-1).score));box.append(summary,list);
   const other=changes16.filter(x=>which(x.t)===period).map(x=>({...x,kind:'change'}));
   for(const event of [...goals,...other].sort((a,b)=>(b.from??b.t)-(a.from??a.t)))list.append(makeRow(event));
   wrap.append(box);
  }
  wrap.append(node('small','logFoot16','Minutos aproximados desde el inicio.'));
  const trigger=node('button','summaryLogButton16','Ver cronología y cambios');trigger.type='button';
  const panel=node('dialog','summaryLogPanel16');panel.id='summaryLogPanel16';
  panel.setAttribute('aria-labelledby',heading.id);trigger.setAttribute('aria-haspopup','dialog');trigger.setAttribute('aria-controls',panel.id);
  panel.append(wrap);r.append(panel);compare.append(trigger);
  trigger.addEventListener('click',()=>{if(!panel.open){panel.showModal();panel.scrollTop=0;close.focus()}});
  close.addEventListener('click',()=>panel.close());
  panel.addEventListener('close',()=>{if(trigger.getClientRects().length)trigger.focus({preventScroll:true})});
  panel.addEventListener('click',event=>{if(event.composedPath().some(x=>x?.classList?.contains('logClip16')))panel.close()});
 }
 addEventListener('hashchange',()=>{const panel=document.getElementById('endWrap')?.shadowRoot?.querySelector('#summaryLogPanel16');if(panel?.open)panel.close();queueMicrotask(draw)});
 addEventListener('DOMContentLoaded',draw);
})();
