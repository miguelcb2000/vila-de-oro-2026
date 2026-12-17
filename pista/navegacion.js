'use strict';
// The original route survives tabs, reloads and native Back/Forward.
const lpBack03=(()=>{
 let item=null
 const profile=s=>s?.match(/^#perfil[/]([^/]+)/)?.[1]
 function enter(ev){
  const to=location.hash, from=ev?.oldURL?new URL(ev.oldURL).hash:''
  const isClip=/^#(?:jugada|historias)(?:[/]|$)/.test(to)
  if(!profile(to)&&!isClip){
   item=null
   if(from&&/^(?:#jugadas[/]pases(?:[/]|$)|#cenital$)/.test(to)&&!history.state?.lpOrigin03){
    try{history.replaceState({...history.state,lpOrigin03:from},'',location.href)}catch{}
   }
   return
  }
  const saved=history.state?.lpBack03
  if(saved)item=saved
  else{
   const same=profile(to)&&profile(to)===profile(from)
   const origin=/^#(?:inicio|jugadas|jugadores|equipos|cartas|premios|perfil|historias|jugada)(?:[/]|$)/.test(from)
   item=same&&item?{...item,steps:item.steps?item.steps+1:0}:origin?{href:from,steps:1}:null
   if(!item)item={href:isClip?'#inicio':'#jugadores',steps:0}
   try{history.replaceState({...history.state,lpBack03:item},'',location.href)}catch{}
  }
  if(isClip){
   const exit=$('stExit'),label=item.href==='#inicio'?'Ver resumen':'Volver'
   exit.href=item.href
   exit.setAttribute('aria-label',profile(item.href)?'Volver a '+profile(item.href):label)
   exit.querySelector('.stBackLabel').textContent=label
  }
 }
 function back(ev){
  if(!item?.steps||ev.defaultPrevented||ev.button!==0||ev.metaKey||ev.ctrlKey||ev.altKey||ev.shiftKey)return
  if(ev.currentTarget.hash===item.href&&history.length>item.steps){
   ev.preventDefault();history.go(-item.steps)
  }
 }
 $('stExit').addEventListener('click',back)
 // Returning to the immediately previous map must not push a duplicate visit.
 document.addEventListener('click',ev=>{
  if(ev.defaultPrevented||ev.button!==0||ev.metaKey||ev.ctrlKey||ev.altKey||ev.shiftKey)return
  const origin=history.state?.lpOrigin03
  if(!origin||history.length<2)return
  const a=ev.composedPath().find(el=>el.matches?.('a.back20'))
  if(a?.hash===origin){ev.preventDefault();history.back()}
 })
 function withoutVideo(){
  // A clip can ask for media on top of a perfectly usable screen.
  if(/^#(?:inicio|jugadas|jugadores|equipos|cartas|premios|perfil|metodo|cenital)(?:[/]|$)/.test(location.hash)){
   if($('endWrap').hidden)route()
   return
  }
  const source=history.state?.lpBack03
  if(source?.steps===1&&history.length>1&&!/^#(?:jugada|historias)(?:[/]|$)/.test(source.href)){
   history.back();return
  }
  history.replaceState(null,'','#inicio')
  route()
 }
 return {enter,back,withoutVideo,href:()=>item?.href||'#jugadores'}
})()
let old='#inicio';function route(ev){
 lpBack03.enter(ev)
 if(location.hash==='#originales')history.replaceState(null,'','#inicio');
 LPSource.hide();
 
 if($('intro').open)$('intro').close()
 const [r,key]=location.hash.split('/');release();viewing=null;
 if(r==='#historias'||r==='#jugada'){endReport.hide();storyRunner.open(key);old=storyRunner.current();return}
 storyRunner.close();endReport.show(location.hash||'#inicio');old=location.hash||'#inicio'
}

addEventListener('hashchange',route);addEventListener('pagehide',()=>{if(zip)disconnect();storyRunner.close();release()});menu();
function abrir(){const portada=!window.LaPistaBoot?.choice&&(!location.hash||location.hash==='#inicio');if(!location.hash)history.replaceState(null,'','#inicio');route();if(portada)welcome(true)}
if(window.LaPistaBoot)window.LaPistaBoot.start(abrir).catch(window.LaPistaBoot.fail);else abrir();
addEventListener('pageshow',ev=>{if(ev.persisted)abrir()});
document.querySelector('body>header>a').addEventListener('click',ev=>{if(location.hash==='#inicio'){ev.preventDefault();welcome(true)}})
