/* La Pista · las dos escenas anime del empate de Lindi. */
;(() => {
 'use strict';
 const scenes=Object.freeze([
  ['antes-del-gol','Antes del gol'],
  ['despues-del-gol','Después del gol']
 ]);
 const element=(tag,cls,label)=>{
  const el=document.createElement(tag);
  if(cls)el.className=cls;
  if(label)el.textContent=label;
  return el;
 };
 let dialog, box, title, status, retry, close, movie, from, active=-1;
 function release(){
  if(!movie)return;
  const previous=movie;
  movie=null;
  previous.pause();
  previous.removeAttribute('src');
  previous.load();
  previous.remove();
 }
 function dismiss(){
  if(!dialog?.open)return;
  release();
  dialog.close();
 }
 function choose(index){
  if(!Number.isInteger(index)||!scenes[index])return;
  active=index;
  release();
  status.textContent='';
  retry.hidden=true;
  const [filename,label]=scenes[index];
  title.textContent=label;
  const player=element('video','lpAnimePlayer');
  player.controls=true;
  player.playsInline=true;
  player.preload='metadata';
  player.setAttribute('aria-label',label+' · Anime del 10–10');
  player.addEventListener('error',()=>{
   if(movie!==player||!dialog.open)return;
   status.textContent='No se pudo cargar esta escena.';
   retry.hidden=false;
  });
  box.replaceChildren(player);
  movie=player;
  player.src='pista/anime-lindi/'+filename+'.mp4';
 }
 function initialize(){
  dialog=element('dialog','lpAnimeLindi');
  dialog.id='lpAnimeLindi';
  dialog.setAttribute('aria-labelledby','lpAnimeLindiTitle');
  const top=element('header','lpAnimeTop');
  title=element('h2');
  title.id='lpAnimeLindiTitle';
  close=element('button','lpAnimeClose');
  close.type='button';
  close.setAttribute('aria-label','Cerrar');
  close.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>';
  close.addEventListener('click',dismiss);
  top.append(title,close);
  box=element('div','lpAnimeMedia');
  status=element('p','lpAnimeStatus');
  status.setAttribute('role','status');
  retry=element('button','lpAnimeRetry','Volver a intentar');
  retry.type='button';
  retry.hidden=true;
  retry.addEventListener('click',()=>choose(active));
  dialog.append(top,box,status,retry);
  dialog.addEventListener('cancel',event=>{event.preventDefault();dismiss()});
  dialog.addEventListener('close',()=>{
   release();
   active=-1;
   const anchor=from;
   from=null;
   if(anchor?.isConnected)anchor.focus({preventScroll:true});
  });
  dialog.addEventListener('click',event=>{
   if(event.target!==dialog)return;
   const r=dialog.getBoundingClientRect();
   if(event.clientX<r.left||event.clientX>r.right||event.clientY<r.top||event.clientY>r.bottom)dismiss();
  });
  window.addEventListener('hashchange',dismiss);
  window.addEventListener('pagehide',release);
  const style=element('style');
  style.textContent=`
.lpAnimeLindi{box-sizing:border-box;width:min(482px,calc(100% - 24px));max-width:100%;max-height:calc(100vh - 24px);max-height:calc(100dvh - 24px);color:#f4f4f7;background:#11141b;border:1px solid #363943;border-radius:16px;padding:0 12px 12px;overflow:auto;box-shadow:0 14px 54px #0009;scrollbar-width:thin}
.lpAnimeLindi::backdrop{background:#090b10d4}
.lpAnimeTop{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:5px 0}
.lpAnimeTop h2{color:#f4f4f7;margin:0;font:750 clamp(20px,4.7vw,27px)/1.08 BarlowC,DMEditorial,system-ui,sans-serif}
.lpAnimeLindi button{box-sizing:border-box;cursor:pointer;margin:0;font:650 13px/1.26 DMEditorial,system-ui,sans-serif}
.lpAnimeClose{min-width:44px;min-height:44px;flex:0 0 44px;border:0;border-radius:9px;color:#d4d7df;background:none;display:grid;place-items:center}
.lpAnimeClose svg{width:20px;height:20px}
.lpAnimeClose:hover{background:#242936;color:#fafafd}
.lpAnimeRetry{min-height:44px;border:0;border-radius:8px;color:#d5d9e2;background:transparent;padding:5px 6px}
.lpAnimeClose:focus-visible,.lpAnimeRetry:focus-visible{outline:2px solid #ff9e61;outline-offset:2px}
.lpAnimeMedia{line-height:0;text-align:center}
.lpAnimePlayer{display:block;width:min(100%,34.875vh,308px);width:min(100%,34.875dvh,308px);height:auto;aspect-ratio:9/16;margin:0 auto;border-radius:11px;object-fit:contain;background:#080a0e}
.lpAnimeStatus{color:#d5d9e2;font:500 13px/1.35 DMEditorial,system-ui,sans-serif;margin:7px 0}
.lpAnimeStatus:empty{margin:0}
.lpAnimeRetry{background:#222736;padding:5px 12px}
.lpAnimeLindi [hidden]{display:none}
@media (max-height:460px){.lpAnimePlayer{width:min(100%,29dvh)}}
`;
  document.head.append(style);
  document.body.append(dialog);
 }
 function open(index,anchor){
  if(!scenes[index])return;
  if(!dialog)initialize();
  if(dialog.open)return;
  from=anchor||document.activeElement;
  dialog.showModal();
  choose(index);
  close.focus({preventScroll:true});
 }
 window.LaPistaLindiAnime=Object.freeze({open});
})();
