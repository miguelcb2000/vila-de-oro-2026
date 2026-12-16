'use strict';
window.LaPistaNombres=(()=>{
 const key='lp-display-names-v2',attrs=['aria-label','alt','title','placeholder'];
 const skip='[data-display-settings],script,style,textarea,input,code,kbd,samp';
 let hasTranslated=false, roster=[], names=new Map(), matcher=null, observed=new WeakSet();
 const frames=new WeakSet(), texts=new WeakMap(), attributes=new WeakMap(), roots=new Set();
 const esc=s=>s.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
 const real=Object.freeze({
  Kitus:'Marc',Migui:'Miguel',Vics:'Victor',Churdu:'Pau Se',Chelo:'Marcel',Kike:'Iker',
  Pate:'Sergi',Les:'Charly',Pilbi:'Pau A',Sauco:'Pau Sa',Lindi:'Pol',Busi:'Alex',Cobo:'Miquel'
 });
 const canonical=alias=>alias==='Pilbiri'?'Pilbi':alias;
 const text=s=>matcher&&names.size?String(s).replace(matcher,k=>names.get(canonical(k))||k):String(s);
 function value(n,current,set,cache){
  const before=cache.get(n), original=before?.last===current?before.original:current;
  const last=text(original);
  if(last!==original)cache.set(n,{original,last});else cache.delete(n);
  if(current!==last)set(last);
 }
 function translatedOption(option){
  // Without an explicit value, changing option text also changes selection IDs.
  if(!option.hasAttribute('value')&&text(option.textContent)!==option.textContent)option.value=option.value;
 }
 function visit(n,deep=false){
  if(n.nodeType===3){
   const el=n.parentElement;
   if(!el||el.closest(skip))return;
   if(el.localName==='option')translatedOption(el);
   value(n,n.data,v=>{n.data=v},texts);return;
  }
  if(n.nodeType===1){
   if(n.closest(skip))return;
   if(n.localName==='option')translatedOption(n);
   let store=attributes.get(n);
   for(const a of attrs){
    const s=n.getAttribute(a);
    if(s===null){store?.delete(a);continue}
    if(!store){store=new Map();attributes.set(n,store)}
    value(a,s,v=>n.setAttribute(a,v),store);
   }
   if(n.shadowRoot){if(deep&&observed.has(n.shadowRoot))visit(n.shadowRoot,true);else watch(n.shadowRoot)}
   if(n.localName==='iframe'){
    const add=()=>{try{if(n.contentDocument?.documentElement){if(deep&&observed.has(n.contentDocument))visit(n.contentDocument,true);else watch(n.contentDocument)}}catch{/* foreign origin */}};
    if(!frames.has(n)){frames.add(n);n.addEventListener('load',add)}
    add();
   }
  }
  for(const c of n.childNodes||[])visit(c,deep);
 }
 const observe=new MutationObserver(records=>{
  if(!names.size&&!hasTranslated)return;
  for(const x of records){
   if(x.type==='childList')for(const el of x.addedNodes)visit(el,true);
   else visit(x.target);
  }
 });
 function watch(root){
  if(!root||observed.has(root))return;
  observed.add(root);
  observe.observe(root,{childList:true,subtree:true,characterData:true,attributes:true,attributeFilter:attrs});
  visit(root);
 }
 function refresh(){
  for(const r of roots)visit(r,true);
 }
 function load(){
  // Store only the IDs using real names, never user-entered strings or a new ID.
  const selected=new Set(JSON.parse(localStorage.getItem(key)||'[]'));
  return new Map(roster.filter(id=>selected.has(id)).map(id=>[id,real[id]]));
 }
 function mount(controls,root,ids){
  roster=[...new Set(ids.map(canonical))].filter(id=>Object.hasOwn(real,id));
  matcher=new RegExp('(?<![\\p{L}\\p{M}\\p{N}_])(?:'+[...roster,'Pilbiri'].map(esc).join('|')+')(?![\\p{L}\\p{M}\\p{N}_])','gu');
  try{names=load()}catch{names=new Map()}
  const el=(tag,copy)=>{const a=document.createElement(tag);if(copy!=null)a.textContent=copy;return a};
  const box=el('section'),label=el('h3','Nombres de jugadores'),top=el('div'),detail=el('details'),status=el('span'),choices=[];
  box.dataset.displaySettings='';box.setAttribute('aria-labelledby','lpNamesHeading30');
  label.className='lpNameHeading';label.id='lpNamesHeading30';
  top.className='lpNameTop';detail.className='lpNameCustom';
  status.setAttribute('role','status');
  const group=el('div'),left=el('button','Alias'),right=el('button','Nombres'),mixed=el('small','Personalizado');
  group.setAttribute('role','group');group.setAttribute('aria-label','Cómo mostrar a todos los jugadores');
  group.className='lpNamePair';mixed.className='lpNameMixed';
  left.type=right.type='button';
  left.onclick=()=>choose(null,false);right.onclick=()=>choose(null,true);
  group.append(left,right);top.append(label,group);
  const summary=el('summary'),labelSummary=el('span','Elegir por jugador');
  summary.append(labelSummary,mixed);detail.append(summary);
  const teams=el('div');teams.className='lpNameTeams';detail.append(teams);
  const white=new Set(['Kitus','Migui','Vics','Churdu','Chelo','Kike']);
  for(const team of ['Blanco','Negro']){
   const ids=roster.filter(id=>white.has(id)===(team==='Blanco'));
   if(!ids.length)continue;
   const section=el('section'),heading=el('h4',team);
   section.className='lpNameTeam';section.dataset.team=team.toLowerCase();
   heading.className='lpNameTeamTitle';section.append(heading);
   for(const id of ids){
    const row=el('div'),name=el('span',id),frame=el('div'),select=el('select');
    row.className='lpNameRow';frame.className='lpNameSelect';
    select.setAttribute('aria-label','Nombre visible de '+id);
    select.append(new Option(id,'alias'),new Option(real[id],'nombre'));
    select.onchange=ev=>{ev.stopPropagation();choose(id,select.value==='nombre')};
    choices.push({id,select});frame.append(select);row.append(name,frame);section.append(row);
   }
   teams.append(section);
  }
  box.append(top,detail,status);
  const panel=controls.querySelector('.settings25');
  (panel||controls).append(box);
  for(const {select} of choices)window.Mandos30.mount(select,{mode:'pick',long:true});
  const css=el('style',`
    #lpGear30 [data-display-settings]{margin-top:14px;padding-top:12px;border-top:1px solid var(--gearLine)}
    #lpGear30 .lpNameTop{display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap}
    #lpGear30 .lpNameHeading{margin:0}
    #lpGear30 .lpNamePair{display:grid;grid-template-columns:1fr 1fr;gap:2px;min-width:0;margin:0;padding:2px;border:1px solid var(--gearLine);border-radius:9px;background:var(--gearSurface)}
    #lpGear30 .lpNamePair button{min-height:40px;padding:4px 10px;color:var(--gearDim);background:transparent;border:0;border-radius:6px;font:inherit;font-weight:650;font-size:13px;cursor:pointer;white-space:nowrap}
    #lpGear30 .lpNamePair button[aria-pressed=true]{color:var(--gearAccent);background:#ffb78416;box-shadow:inset 0 0 0 1px #ffb78445}
    #lpGear30 .lpNamePair button:not([aria-pressed=true]):hover{color:var(--gearInk);background:#ffffff0b}
    #lpGear30 .lpNameCustom{margin:5px 0 0;padding:0;border:0;background:transparent}
    #lpGear30 .lpNameCustom>summary{display:grid;grid-template-columns:auto 1fr 10px;align-items:center;gap:8px;list-style:none;padding:0 5px 0 0;min-height:44px;border:0;background:transparent;font-size:14px;font-weight:650;color:var(--gearDim);cursor:pointer}
    #lpGear30 .lpNameCustom>summary:hover,#lpGear30 .lpNameCustom[open]>summary{color:var(--gearInk)}
    #lpGear30 .lpNameCustom>summary::-webkit-details-marker{display:none}
    #lpGear30 .lpNameCustom>summary::after{content:'';grid-column:3;height:7px;width:7px;margin:0 0 4px;border:solid currentColor;border-width:0 1.5px 1.5px 0;transform:rotate(45deg)}
    #lpGear30 .lpNameCustom[open]>summary::after{transform:rotate(225deg);margin:4px 0 0}
    #lpGear30 .lpNameMixed{font-size:11px;font-weight:640;color:var(--gearDim);white-space:nowrap;text-align:right}
    #lpGear30 .lpNameTeams{display:grid;grid-template-columns:minmax(0,1fr);gap:8px 18px}
    #lpGear30 .lpNameTeam{min-width:0;margin:0;padding:0}
    #lpGear30 .lpNameTeamTitle{display:flex;align-items:center;gap:7px;margin:5px 0;padding:2px 0;font:700 12px/1.3 DMEditorial,system-ui,sans-serif;color:var(--gearDim)}
    #lpGear30 .lpNameTeamTitle::before{content:'';flex:none;width:7px;height:7px;background:#eef0f8;border-radius:50%}
    #lpGear30 .lpNameTeam[data-team=negro] .lpNameTeamTitle::before{background:#ffae76}
    #lpGear30 .lpNameRow{display:grid;grid-template-columns:minmax(0,1fr) minmax(110px,126px);gap:8px;align-items:center;min-height:49px;border-top:1px solid var(--gearLine);color:var(--gearInk);font-weight:620;font-size:14px}
    #lpGear30 .lpNameSelect{min-width:0}
    #lpGear30 .lpNameSelect:has(.lp30-choose[open]){position:relative;z-index:2}
    #lpGear30 .lpNameSelect .lp30-choose{width:100%;border-radius:7px;border-color:var(--gearLine);background:var(--gearSurface)}
    #lpGear30 .lpNameSelect summary{grid-template-columns:minmax(0,1fr) 10px;min-height:40px;padding:0 9px;gap:5px;line-height:1.2}
    #lpGear30 .lpNameSelect summary:hover{background:#ffffff0a}
    #lpGear30 .lpNameSelect summary>span{position:absolute;width:1px;height:1px;padding:0;overflow:hidden;clip-path:inset(50%);white-space:nowrap}
    #lpGear30 .lpNameSelect summary>strong,#lpGear30 .lpNameSelect summary>i{color:var(--gearInk);border-color:var(--gearDim)}
    #lpGear30 .lpNameSelect summary>strong{font-weight:600}
    #lpGear30 .lpNameSelect .lp30-grid{border-color:var(--gearLine);background:#20242d;box-shadow:0 8px 17px #06090caa}
    #lpGear30 .lpNameSelect .lp30-grid>button{min-height:36px;font-size:13px}
    #lpGear30 .lpNameRow:nth-last-child(-n+2) .lp30-grid{inset:auto 0 calc(100% + 4px)}
    #lpGear30 [data-display-settings] [role=status]:not(:empty){display:block;font-size:13px;color:var(--gearAccent);margin-top:8px}
    @media(min-width:660px){#lpGear30 .lpNameTeams{grid-template-columns:repeat(2,minmax(0,1fr))}}
    @media(forced-colors:active){#lpGear30 .lpNamePair [aria-pressed=true]{outline:2px solid Highlight;outline-offset:-3px}}
  `);
  document.head.append(css);
  function paint(){
   mixed.hidden=!names.size||names.size===roster.length;
   if(names.size)hasTranslated=true;
   left.setAttribute('aria-pressed',String(!names.size));
   right.setAttribute('aria-pressed',String(names.size===roster.length));
   for(const {id,select} of choices){
    select.value=names.has(id)?'nombre':'alias';
    window.Mandos30.refresh(select);
   }
  }
  function choose(id,useReal){
   for(const alias of id?[id]:roster){
    if(useReal)names.set(alias,real[alias]);else names.delete(alias);
   }
   paint();refresh();
   try{
    if(names.size)localStorage.setItem(key,JSON.stringify([...names.keys()]));else localStorage.removeItem(key);
    status.textContent='';
   }catch{status.textContent='La selección se mantendrá hasta que cierres esta página.'}
  }
  window.addEventListener('storage',e=>{
   if(e.key!==key&&e.key!==null)return;
   try{names=load();paint();refresh()}catch{/* leave current view intact */}
  });
  paint();
  roots.add(document.documentElement);roots.add(root);
  for(const r of roots)watch(r);
  return {text};
 }
 return {mount,text};
})();
