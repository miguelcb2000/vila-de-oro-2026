'use strict';
window.LaPistaMapasEquipos=(()=>{
 const teams=['Blanco','Negro'];
 const parts={'0253':1,'0255':2,'0256':2,'0257':2,'0258':3,'0259':3,'0260':3,'0261':3};
 const modes={passes:'Pases',runs:'Regates',defense:'Defensa',shots:'Remates',keeper:'Portería'};
 const groups={runs:{all:'Todos',Regate:'Regates',Conducción:'Conducciones',Recurso:'Recursos',Control:'Controles'},passes:{origin:'Origen',destination:'Destino',interception:'Intercepciones'},defense:{all:'Cortes y recuperaciones',blocks:'Cortes',recoveries:'Recuperaciones'},shots:{all:'Todos',goal:'Goles',save:'Detenidos',wide:'Fuera'},keeper:{all:'Paradas y goles recibidos',save:'Paradas',goal:'Goles recibidos'}};
 const outcomes={goal:'Gol',save:'Parada',wide:'Fuera',woodwork:'Al palo',blocked:'Bloqueado',unknown:'Remate'};
 const passLabel={completed:'Pase completo',failed:'Pase fallido',useful:'Envío jugable',unresolved:'Pase'};
 const defenseLabel={blocks:'Corte',recoveries:'Recuperación'};
 const offsets={'0253':0,'0255':179908,'0256':269720,'0257':281400,'0258':365088,'0259':457536,'0260':513024,'0261':571036};
 const fileID=file=>/^MVI_(\d{4})\.MP4$/i.exec(file||'')?.[1];
 const at=(file,t)=>Number.isFinite(t)&&Object.hasOwn(offsets,file)?offsets[file]+Math.round(t*100):null;
 const sector=(zone,orientation)=>Number.isInteger(zone)&&zone>=0&&zone<9&&teams.includes(orientation)?orientation==='Negro'?8-zone:zone:null;
 const loc=['Carril superior','Carril central','Carril inferior'];
 const area=['Tercio izquierdo','Tercio medio','Tercio derecho'];
 const zoneLabel=z=>area[z%3]+' · '+loc[Math.floor(z/3)];
 const css=`
 :host{display:block;color:var(--ink,#f7f8fb);font:inherit;--soft:#b9bfca;--edge:#303642;--accent:var(--signal,#ff9e61);container-type:inline-size}
 *{box-sizing:border-box}[hidden]{display:none!important}p,h3,ul{margin:0}button,select{font:inherit;color:inherit}button{cursor:pointer}button:disabled{cursor:default}
 .mapShell,.pitchWrap,.breakdown,.mapCanvas{min-width:0}
 .metrics{display:flex;align-items:center;margin-bottom:14px;border-bottom:1px solid var(--edge)}
 .tabs{display:flex;align-items:center;gap:12px;max-width:100%;margin:0;overflow:auto;scrollbar-width:thin}
 .tabs button{flex:none;padding:9px 3px;border:0;border-bottom:3px solid transparent;background:transparent;color:var(--soft);font-size:13px;font-weight:650;min-height:40px;white-space:nowrap}
 .tabs button[aria-pressed=true]{color:var(--ink,#f7f8fb);border-color:var(--accent)}
 .density{display:grid;grid-template-columns:minmax(0,2fr) minmax(238px,1fr);gap:clamp(16px,3.8cqw,42px);align-items:start}
 .mapTop{display:grid;gap:7px;margin:0 0 12px}.mapTop h3{font-size:17px;font-weight:730}
 .mapViewChooser{gap:4px}
 .mapViewChooser button{min-height:37px;padding:4px 10px;border:0;border-radius:8px}
 .mapViewChooser button[aria-pressed=true]{background:#252d39}
 .mapToolbar{display:grid;gap:10px;padding-bottom:12px;border-bottom:1px solid var(--edge)}
 .filterLine{display:flex;flex-wrap:wrap;gap:6px;align-items:center}
 .mapToolbar .lp30-segments{display:flex;flex-wrap:wrap;gap:3px}
 .mapToolbar .lp30-segments button{min-height:36px;border:0;border-radius:8px;background:transparent;color:var(--soft);padding:4px 9px;font-size:12px;white-space:nowrap}
 .mapToolbar .lp30-segments button[aria-pressed=true]{background:#262e39;color:#fff}
 .filterLine>:first-child .lp30-segments button[aria-pressed=true]{background:#ffad78;color:#121820}
 .kindWrap{flex:1;min-width:100px}
 .kindWrap select{width:100%;min-height:40px;padding:5px 8px;border:1px solid #3c4650;border-radius:8px;color:#fff;background:#1a202a;font-size:12px}
 .mapStats{margin:0 0 20px}
 .mapStats .statsHead{display:grid;grid-template-columns:minmax(0,1fr) max-content 50px;justify-content:end;gap:10px;padding:8px;color:var(--soft);font-size:11px}
 .mapStats button{display:grid;grid-template-columns:minmax(0,1fr) 64px 44px;align-items:center;gap:6px;width:100%;min-height:43px;padding:6px 9px;text-align:left;border:0;border-radius:8px;background:transparent;color:var(--soft);font-size:13px}
 .mapStats button[aria-pressed=true]{background:#262e39;color:#fff}
 .mapStats button:hover{background:#ffffff0b}
 .mapStats small,.mapStats strong{text-align:right;font-variant-numeric:tabular-nums;white-space:nowrap;color:#f7f8fb}.mapStats strong{font-size:15px}
 .teamN{color:var(--accent)}
 .pitch{position:relative;aspect-ratio:400/212;background:#13333a;border-radius:12px;overflow:hidden}
 .pitch svg{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}
 .front{display:grid;place-items:center;aspect-ratio:400/212;background:#13333a;border-radius:12px;overflow:hidden}
 .front svg{width:100%;height:100%}
 .front g[data-current=true]{filter:drop-shadow(0 0 3px #fff8)}
 .zones{position:absolute;inset:6%;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));grid-template-rows:repeat(3,minmax(0,1fr))}
 .zone{min-height:0;border:1px solid #c5fff426;background:rgba(77,202,174,var(--ink-zone,0));color:white;text-shadow:0 1px 3px #002323;font-variant-numeric:tabular-nums;font-size:clamp(16px,3cqw,23px)}
 .zone:not(:disabled):hover,.zone[aria-pressed=true]{box-shadow:inset 0 0 0 2px var(--accent)}
 .zone:focus-visible{outline-offset:-3px}
 .meta,.legend{color:var(--soft);font-size:12px;font-variant-numeric:tabular-nums}
 .legend{display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:6px 12px;margin:8px 0}
 .legendTeams{display:flex;gap:9px}.legendTeams span::before{content:'';display:inline-block;width:10px;height:2px;vertical-align:middle;margin-right:4px;background:currentColor}
 .mapStep{padding:10px 0;border-block:1px solid var(--edge)}
 .stepHead,.transport{display:flex;align-items:center;justify-content:space-between;gap:6px}
 .stepHead strong{font-size:15px}.stepHead small{color:var(--soft)}
 .stepHead button{padding:5px 2px;border:0;background:transparent;color:var(--accent);font-size:12px}
 .mapStep input{display:block;width:100%;height:12px;margin:7px 0 9px;accent-color:var(--accent)}
 .transport button{display:grid;place-items:center;min-width:36px;min-height:36px;padding:0;border:0;border-radius:50%;background:#272e39;color:#f7f8fb;font-size:13px}
 .transport button.playMap{min-width:42px;min-height:42px;background:#ffad78;color:#141822}
 .transport button:disabled{opacity:.42}
 .transport .controls{display:flex;align-items:center;gap:5px}
 .transport button:hover:not(:disabled){filter:brightness(1.13)}
 .actions{margin-top:16px;border-top:1px solid var(--edge);padding-top:9px}
 .actions header,li{display:flex;align-items:center;justify-content:space-between;gap:8px}
 .actions header{padding-bottom:6px}h3{font-size:16px;line-height:1.25}
 ul{list-style:none;padding:0}li{padding:8px 0;border-bottom:1px solid var(--edge)}
 li span{min-width:0;overflow-wrap:anywhere}li strong,li small{display:block}li strong{font-size:14px}li small{margin-top:3px}
 .actions button{display:inline-flex;align-items:center;justify-content:center;gap:6px;color:var(--accent);flex:none;border:0;background:transparent;border-radius:8px;min-height:37px;font-size:12px}
 .actions li button{background:#242b36;padding:3px 8px}.actions li svg{width:14px}
 .actions>button{margin-top:7px;width:100%}
 :focus-visible{outline:2px solid var(--accent);outline-offset:2px}
 @container(max-width:700px){.density{display:flex;flex-direction:column;gap:9px;align-items:stretch}.breakdown{display:contents}.mapToolbar{order:-1}.mapStats{order:1;margin:0}.actions{order:2}.mapPreview{order:3}.mapViewChooser button{min-height:34px}.legend{font-size:11px}}
 `;
 const svg='<svg aria-hidden="true" viewBox="0 0 400 212" preserveAspectRatio="none" fill="none" stroke="#d3e2d6" stroke-opacity=".65"><rect x="24" y="12.72" width="352" height="186.56"/><path d="M200 12.72v186.56M24 37Q83 37 83 92v28Q83 173 24 175m352-138q-59 0-59 55v28q0 53 59 55M24 94H14v24h10m352-24h10v24h-10"/><circle cx="200" cy="106" r="31"/></svg>';
 function records({passes,defense,shots,keepers}){
  const keep=new Map(keepers.map(r=>[r.id,r]));
  const intervened=shots.filter(s=>s.saveStar===true&&s.outcome==='keeper_touch'&&s.contactKeeper&&!keep.has(s.id));
  const withStars=keepers.concat(intervened.map(s=>({...s,team:s.defense,keeper:s.contactKeeper,kind:'save'})));
  const pass=(r,v)=>{const zone=(v==='interception'?r.interception:v==='destination'?r.destination:r.origin)?.zone;
   return {id:r.ref,t:r.t,file:fileID(r.file),team:r.team,zone:sector(zone,r.team),name:[r.player,r.receiver].filter(Boolean).join(' → '),label:passLabel[r.kind]||'Pase',clip:r.id}};
  const def=r=>({xy:r.xy,id:r.ref,t:r.t,file:fileID(r.file),team:r.team,zone:sector(r.zone,r.team),name:r.player||(r.controller?'Control de '+r.controller:'Equipo'),label:defenseLabel[r.kind],clip:r.id});
  const shot=r=>{
   const linked=keep.get(r.id);
   return {id:r.id,t:r.at,file:fileID(r.file),team:r.attack,zone:sector(linked?.origin?.zone,r.attack),
    attack:r.attack,outcome:r.outcome,name:r.shooter,label:outcomes[r.outcome]||'Remate',clip:r.clipId};
  };
  const keeper=r=>({id:r.id,t:shots.find(s=>s.id===r.id)?.at??r.at,file:fileID(r.file)||(Object.keys(parts)[r.sourceN-1]),team:r.team,zone:sector(r.origin?.zone,r.attack),
   attack:r.attack,outcome:r.kind,name:r.keeper,saveStar:!!r.saveStar,label:r.kind==='goal'?'Gol recibido':r.saveStar?'Parada*':'Parada',clip:r.clipId});
  return (mode,k)=>{
   const list=mode==='passes'?passes.filter(r=>k!=='interception'||r.endType==='intercepted').map(r=>pass(r,k))
    :mode==='runs'?window.motionTimeline.filter(([cs,n,,team,label])=>Object.hasOwn(groups.runs,label)&&(k==='all'||k===label)).map(([cs,name,,team,label,pts])=>{
     const file=Object.keys(offsets).reverse().find(f=>offsets[f]<=cs),id='r'+cs+name
     const [x,y]=pts[0],basis=window.motionBasis[id]
     const z=Math.floor((x-24)/117.34)+3*Math.floor((y-12)/62.67)
     return {id,name,team,file,t:(cs-offsets[file])/100,label,zone:basis.startsWith('esquema')?null:sector(z,team)}
    })
    :mode==='defense'?defense.filter(r=>(k==='all'?defenseLabel[r.kind]:r.kind===k)).map(def)
    :mode==='shots'?shots.filter(r=>k==='all'||r.outcome===k).map(shot)
    :withStars.filter(r=>k==='all'||r.kind===k).map(keeper);
   return list.filter(r=>teams.includes(r.team)).sort((a,b)=>a.file?.localeCompare(b.file)||a.t-b.t);
  };
 }
 function mount(host,input,hooks={}){
  const sc=host.attachShadow({mode:'open'});host.dataset.teamMap='';
  const el=(tag,cls='',copy='')=>{const e=document.createElement(tag);e.className=cls;e.textContent=copy;return e};
  const action=(title,fn,cls='')=>{const b=el('button',cls,title);b.type='button';b.onclick=fn;return b};
  const options=(s,items)=>s.replaceChildren(...items.map(([v,n])=>new Option(n,v)));
  const select=(title,opts,fn,cls='')=>{
   const wrap=el('div',cls),s=el('select');s.setAttribute('aria-label',title);
   options(s,opts);wrap.append(s);s.onchange=fn;return {wrap,s};
  };
  const navNames={runs:'Mapa de regates',defense:'Mapa defensivo',shots:'Mapa de remates',keeper:'Mapa de portería'};
  const get=records(input),shell=el('section','mapShell'),header=el('header'),tabs=el('div','tabs');
  const metrics=el('div','metrics'),density=el('div','density'),main=el('div','pitchWrap'),side=el('aside','breakdown');
  const mapTop=el('header','mapTop'),heading=el('h3'),picker=el('div','tabs mapViewChooser');
  const map=el('div','pitch'),zones=el('div','zones'),front=el('div','front'),canvas=el('div','mapCanvas');
  const toolbar=el('div','mapToolbar'),filterLine=el('div','filterLine'),stats=el('div','mapStats');
  const items=el('div','actions'),sample=el('p','meta'),title=el('h3','','Acción seleccionada'),list=el('ul'),more=action('Mostrar más',()=>{limit+=8;drawList()});
  const legend=el('div','legend'),sides=el('div','legendTeams'),mapKey=el('small');
  sides.append(el('span','','Blanco'),el('span','teamN','Negro'));legend.append(sides,mapKey)
  const timeline=el('div','mapStep'),stepHead=el('div','stepHead'),transport=el('div','transport'),controls=el('div','controls');
  const clockLabel=el('strong'),status=el('small'),slider=el('input');
  let timer=0,pos=-1,mode='passes',spatial='points',selection=null,limit=8,view=[],metricsButtons=[],cells=[];
  const passSlot=document.createElement('slot');passSlot.name='temporal';
  const reset=action('Ver total',()=>{selection=null;render()});
  const prev=action('⏮',()=>{stop();selectStep(pos-1)}),next=action('⏭',()=>{stop();selectStep(pos+1)});
  prev.setAttribute('aria-label','Acción anterior');next.setAttribute('aria-label','Acción siguiente')
  const playStep=action('',()=>{
   if(timer)return stop()
   if(pos<0||pos>=view.length-1)selectStep(0)
   playCaption(true)
   timer=setInterval(()=>{
    if(!timeline.getClientRects().length||pos>=view.length-1)return stop()
    selectStep(pos+1)
   },950)
  },'playMap');
  function playCaption(playing){
   playStep.textContent=playing?'Ⅱ':'▶';
   playStep.setAttribute('aria-label',playing?'Pausar evolución':'Reproducir evolución')
  }
  function stop(){
   clearInterval(timer);timer=0;side.querySelector('.mapPreview video')?.pause();playCaption(false)
  }
  function syncStep(){
   slider.value=String(Math.max(0,pos));
   prev.disabled=pos<=0;next.disabled=pos>=view.length-1||!view.length;reset.hidden=selection==null;
   const r=view[pos]
   clockLabel.textContent=r?(hooks.clock?.(at(r.file,r.t))||r.label):'Evolución';
   status.textContent=r?(pos+1)+' / '+view.length:'';
  }
  function selectStep(i){
   if(!view.length)return;
   pos=Math.max(0,Math.min(i,view.length-1));stepOnly=pos;selection=[pos];limit=8;
   showSelection()
   const r=view[pos];LPSource.preview(side,at(r.file,r.t),false)
  }
  shell.setAttribute('aria-label','Mapa del partido')
  tabs.setAttribute('role','group');tabs.setAttribute('aria-label','Tipo de mapa')
  toolbar.setAttribute('role','group');toolbar.setAttribute('aria-label','Filtros del mapa')
  picker.setAttribute('role','group');picker.setAttribute('aria-label','Vista de la pista')
  stats.dataset.sideTotals='';stats.setAttribute('aria-label','Acciones por tipo y equipo')
  header.append(title,sample);items.append(header,list,more)
  slider.type='range';slider.min='0';slider.setAttribute('aria-label','Acción en el tiempo');
  slider.oninput=()=>{stop();selectStep(Number(slider.value))}
  stepHead.append(clockLabel,reset);controls.append(prev,playStep,next);transport.append(controls,status);timeline.append(stepHead,slider,transport)
  map.dataset.mapPitch='';map.innerHTML=svg;map.append(zones)
  zones.setAttribute('role','group');zones.setAttribute('aria-label','Zonas del campo')
  for(let i=0;i<9;i++){
   const b=action('',()=>{stop();pos=-1;stepOnly=-1;selection=selection===i?null:i;limit=8;showSelection()},'zone')
   b.dataset.zone=i;cells.push(b);zones.append(b)
  }
  const changed=()=>{selection=null;limit=8;render()}
  const team=select('Equipo',[['all','Ambos'],...teams.map(k=>[k,k])],changed)
  const part=select('Parte',[['all','Todo'],['1','1.ª'],['2','2.ª'],['3','3.ª']],changed)
  const kind=select('Acción',Object.entries(groups[mode]),changed,'kindWrap')
  toolbar.append(part.wrap,filterLine);filterLine.append(team.wrap,kind.wrap)
  for(const {s} of [part,team])Mandos30.mount(s,{mode:'segments'})
  for(const [k,v] of Object.entries(modes)){
   const b=action(v,()=>{
    if(k===mode)return;
    mode=k;spatial=k==='keeper'?'front':'points';
    options(kind.s,Object.entries(groups[k]).map(([v,t])=>[v,v==='all'?'Todos':t]));
    if(k==='runs')kind.s.value='Regate'
    changed()
   });
   b.dataset.mapMode=k;metricsButtons.push(b);tabs.append(b);
  }
  const pointsButton=action('Trayectorias',()=>{spatial='points';changed()})
  const zoneButton=action('Zonas',()=>{spatial='zones';changed()})
  const faceButton=action('Portería frontal',()=>{spatial='front';changed()})
  faceButton.dataset.frontal='true'
  picker.append(pointsButton,zoneButton,faceButton);mapTop.append(heading,picker)
  canvas.append(front,map,legend);main.append(mapTop,canvas,timeline);side.append(toolbar,stats,items);density.append(main,side)
  metrics.append(tabs);shell.append(metrics,passSlot,density);sc.append(el('style','',css),shell)
  const overlay=document.createElementNS('http://www.w3.org/2000/svg','svg')
  overlay.setAttribute('viewBox','0 0 400 212');map.append(overlay)
  function locate(r){
   const cs=at(r.file,r.t),attack=r.attack||r.team
   const id=mode==='runs'?'r'+cs+r.name:mode==='defense'?'':'s'+cs
   const pts=(r.xy?[r.xy]:CourtView.points(id,null)).map(([x,y])=>attack==='Negro'?[400-x,212-y]:[x,y])
   if(!pts.length&&r.zone!=null)pts.push(CourtView.center(r.zone))
   if(pts.length)r.zone=CourtView.zone(pts[0])
   r.pts=pts
  }
  function drawList(){
   side.querySelector('.mapPreview')?.remove()
   items.hidden=selection==null
   if(selection==null){list.replaceChildren();return}
   const selected=Array.isArray(selection)?selection.map(i=>view[i]).filter(Boolean):view.filter(r=>r.zone===selection)
   title.textContent=Array.isArray(selection)?selected.length>1?'En este punto':'Acción seleccionada':zoneLabel(selection)
   sample.textContent=selected.length>1?selected.length+' acciones':''
   list.replaceChildren(...selected.slice(0,limit).map(r=>{
    const row=el('li'),copy=el('span'),instant=at(r.file,r.t),minute=hooks.clock?.(instant)
    copy.append(el('strong','',r.name||r.label))
    const line=el('small','meta');line.append(el('span',r.team==='Negro'?'teamN':'',r.team),[minute,r.name&&r.label].filter(Boolean).map(v=>' · '+v).join(''));copy.append(line)
    row.append(copy)
    if(hooks.canPlay?.(r,instant)){
     const play=action('Ver vídeo',e=>{stop();hooks.play(r,instant,e.currentTarget)})
     play.setAttribute('aria-label','Ver jugada: '+copy.textContent)
     play.insertAdjacentHTML('afterbegin','<svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor"><path d="M6 4L20 12L6 20Z"/></svg>');row.append(play)
    }
    return row
   }));
   more.hidden=selected.length<=limit
  }
  let frontMarks=[],pitchMarks=[],stepOnly=-1,paintedStep=null
  function paintPoints(){
   const subset=marks=>stepOnly<0?marks:marks.map((r,i)=>i===stepOnly?{...r,active:true}:{pts:[]})
   const face=spatial==='front'
   front.innerHTML=face?'<svg viewBox="0 0 400 212" aria-label="Portería desde el tirador"><path d="M79 187V42H321V187" fill="#16353b" stroke="#d3e2d6" stroke-width="3"/><path d="M8 187H392" stroke="#94a7ba"/>'+CourtView.dots(subset(frontMarks))+'</svg>':''
   overlay.innerHTML=spatial==='points'?CourtView.dots(subset(pitchMarks)):''
   bindPoints(front);bindPoints(overlay)
   paintedStep=stepOnly
  }
  function showSelection(){
   if(paintedStep!==stepOnly)paintPoints()
   const pick=Array.isArray(selection)?selection:null;
   const marks=[...overlay.querySelectorAll('[data-court-ids]'),...front.querySelectorAll('[data-court-ids]')];
   for(const g of marks){
    const active=pick?.some(i=>g.dataset.courtIds.split(',').includes(String(i)))
    g.toggleAttribute('hidden',!!pick&&!active)
    if(active)g.dataset.current='true';else delete g.dataset.current
   }
   cells.forEach((b,z)=>b.setAttribute('aria-pressed',String(z===(pick?view[pick[0]]?.zone:selection))))
   drawList();syncStep()
  }
  function bindPoints(panel){
   for(const g of panel.querySelectorAll('[data-court-ids]')){
    g.onclick=()=>{
     stop();const indices=g.dataset.courtIds.split(',').map(Number)
     stepOnly=-1
     if(Array.isArray(selection)&&selection.join(',')===indices.join(',')){
      const wasFocused=g.matches(':focus')
      selection=null;pos=-1;showSelection()
      if(wasFocused)Array.from(panel.querySelectorAll('[data-court-ids]')).find(el=>el.dataset.courtIds.split(',').includes(String(indices[0])))?.focus()
      return
     }
     selection=indices;pos=indices[0];limit=8;showSelection()
     const r=view[pos];if(r)LPSource.preview(side,at(r.file,r.t),false)
    }
    g.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();g.onclick()}}
   }
  }
  const inPart=r=>part.s.value==='all'||parts[r.file]===Number(part.s.value)
  function renderStats(){
   const title=el('div','statsHead');title.append(el('span'),el('span','','Blanco / Negro'),el('span'))
   const categories=Object.entries(groups[mode]).filter(([k])=>k!=='all')
   const rows=[...categories,['all','Todos']].map(([k,label])=>{
    const all=get(mode,k).filter(inPart),n=all.filter(r=>r.team==='Blanco').length
    const b=action('',()=>{kind.s.value=k;changed()});b.setAttribute('aria-pressed',String(kind.s.value===k))
    const split=el('small','',''+n+' / ');split.append(el('span','teamN',String(all.length-n)))
    const count=team.s.value==='all'?all.length:team.s.value==='Blanco'?n:all.length-n
    const starred=mode==='keeper'&&k==='save'&&all.some(r=>r.saveStar&&(team.s.value==='all'||team.s.value===r.team));
    b.append(el('span','',label),split,el('strong','',String(count)+(starred?'*':'')));return b
   })
   stats.replaceChildren(title,...rows)
  }
  function render(){
   const passes=mode==='passes';density.hidden=passes;passSlot.style.display=passes?'contents':'none'
   metricsButtons.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.mapMode===mode)))
   stop();pos=-1;stepOnly=-1;paintedStep=null
   if(passes)return;
   heading.textContent=navNames[mode]
   view=get(mode,kind.s.value).filter(r=>inPart(r)&&(team.s.value==='all'||team.s.value===r.team))
   view.sort((a,b)=>at(a.file,a.t)-at(b.file,b.t));view.forEach(locate)
   const canFace=mode==='shots'||mode==='keeper'
   if(!canFace&&spatial==='front')spatial='points'
   const byPoint=spatial==='points',face=spatial==='front'
   faceButton.hidden=!canFace;faceButton.setAttribute('aria-pressed',String(face))
   front.hidden=!face;map.hidden=face
   // Margen lateral de ±0,28 del arco, con el mismo origen y escala para puntos dentro y fuera.
   frontMarks=face?view.map(r=>{
    const goal=window.LaPistaFrontal.mouth(r)||(at(r.file,r.t)===164822?{x:.54,y:.94}:null)
    return {pts:goal?[[79+242*goal.x,42+145*goal.y]]:[],color:r.team==='Blanco'?'#f4f7ff':'#ffa467'}
   }):[]
   pointsButton.textContent=mode==='keeper'?'En pista':mode==='defense'?'Puntos':'Trayectorias'
   pointsButton.setAttribute('aria-pressed',String(byPoint));zoneButton.setAttribute('aria-pressed',String(!byPoint&&!face))
   zones.hidden=byPoint
   pitchMarks=byPoint?view.map(r=>({pts:r.pts,color:r.team==='Blanco'?'#f4f7ff':'#ffa467',stop:['save','blocked','keeper_touch'].includes(r.outcome)})):[]
   mapKey.textContent=face?'Vista del tirador':byPoint?(mode==='runs'?'Puntos y recorridos':'Origen · × Parada o bloqueo'):'Acciones por zona'
   if(mode==='keeper'&&view.some(r=>r.saveStar))mapKey.textContent+=' · * Toque sin tiro a puerta';
   const nByZone=Array.from({length:9},(_,i)=>view.filter(r=>r.zone===i).length),peak=Math.max(1,...nByZone)
   cells.forEach((b,z)=>{
    const qty=nByZone[z];b.disabled=qty===0;b.textContent=qty||''
    b.setAttribute('aria-label',zoneLabel(z)+': '+qty);b.style.setProperty('--ink-zone',qty?(.16+.48*qty/peak).toFixed(2):0)
   })
   renderStats()
   slider.max=String(Math.max(0,view.length-1));timeline.hidden=!view.length;showSelection();
  }
  render();
 }
 return Object.freeze({mount});
})();
