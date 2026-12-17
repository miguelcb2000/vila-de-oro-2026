'use strict';


let frameId=0;
function mini(o,t){
 const a=highlights[o.id],ticks=o.id==='0261-E01'?cues[o.id]:[];
 t.innerHTML='<div class="clipbox" id="clipbox"><video muted playsinline preload="auto" id="mini" class="video" aria-label="'+e(o.title)+'"></video><div class="commentary"><div class="meters"><input id="seek" aria-label="Avance de la jugada" type="range" min="0" max="1" step=".01" value="0"></div><div class="controls"><button id="toggle" aria-label="Reproducir">Reproducir</button><select id="quick" class="speed" aria-label="Velocidad">'+opts()+'</select><button id="narrate" aria-pressed="'+narrate+'">Narración</button><button id="expand" aria-label="Pantalla completa"><svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M2 7V2H7M13 2h5v5M2 13v5h5m6 0h5v-5"/></svg></button></div><div id="cue"></div></div></div>';
 const v=$('mini'),bar=$('seek'),btn=$('toggle'),cue=$('cue'),box=$('clipbox');
 let last='';
 if(!ticks.length){$('narrate').hidden=true;cue.hidden=true}
 function sync(){if(!v.isConnected)return;const now=Number(a.start)+LPSource.pos(v);bar.value=LPSource.pos(v);bar.setAttribute('aria-valuetext',clock(LPSource.pos(v))+' de '+clock(LPSource.length(o.id)||a.end-a.start));const line=narrate?(ticks.findLast(c=>c[0]<=now)?.[1]||''):'';if(line!==last){last=line;cue.textContent=line;cue.classList.remove('bump');void cue.offsetHeight;cue.classList.add('bump')}}
 function pulse(){if(!v.isConnected)return;sync();if(!v.paused)frameId=requestAnimationFrame(pulse)}
 function icon(){const s=LPSource.isEnded(v)?'Volver a ver':v.paused?'Reproducir':'Pausa';btn.textContent=s;btn.setAttribute('aria-label',s)}
 const flip=()=>{if(v.paused){if(LPSource.isEnded(v))LPSource.seek(v,0);LPSource.play(v).catch(icon)}else v.pause()};
 v.onloadedmetadata=()=>{bar.max=LPSource.length(o.id);v.playbackRate=speed;sync()};v.ontimeupdate=sync;v.onseeked=sync;v.onplay=()=>{cancelAnimationFrame(frameId);icon();pulse()};v.onpause=v.onended=()=>{cancelAnimationFrame(frameId);icon();sync()};
 v.onclick=btn.onclick=flip;bar.oninput=()=>{LPSource.seek(v,Number(bar.value));sync()};
 Mandos30.mount($('quick'));
 $('quick').onchange=ev=>{speed=+ev.target.value;v.playbackRate=speed};
 $('narrate').onclick=ev=>{narrate=!narrate;ev.currentTarget.setAttribute('aria-pressed',String(narrate));cue.hidden=!narrate||!ticks.length;sync()};cue.hidden=!narrate||!ticks.length;
 $('expand').onclick=()=>{if(document.fullscreenElement)document.exitFullscreen();else if(box.requestFullscreen)box.requestFullscreen().catch(()=>{});else if(v.webkitEnterFullscreen)v.webkitEnterFullscreen()};if(!box.requestFullscreen&&!v.webkitEnterFullscreen)$('expand').hidden=true;
 v.onerror=()=>{if(v.isConnected)t.innerHTML='<p class="stamp">Este navegador no reproduce el vídeo. Prueba en Chrome o Edge.</p>'};Prefs25.attach(v,o.id,()=>LPSource.recordingTime(v));if(LPSource.attach(v,o.id,0,!matchMedia('(prefers-reduced-motion: reduce)').matches,speed,false))return;t.textContent=LPSource.missing
}
function sharpenCover(){
 const inks=endReport.entrance();
 for(const [id,ink] of [['lpBlanco',inks.wk],['lpNegro',inks.bn]]){
  const preview=$(id);
  if(!ink||preview.dataset.coverQuality)continue;
  const original=preview.cloneNode(false);
  preview.dataset.coverQuality='pending';
  original.dataset.coverQuality='full';
  original.src='data:image/webp;base64,'+ink;
  original.decode().then(()=>{
   if(original.naturalWidth>preview.naturalWidth)preview.replaceWith(original);
   else delete preview.dataset.coverQuality;
  }).catch(()=>{delete preview.dataset.coverQuality});
 }
}
function welcome(explicit=false){
 const intro=$('intro'),seenKey='lp.portada.1';
 if(!explicit){
  if(location.hash)return false
  try{if(localStorage.getItem(seenKey)==='1')return false}catch{}
 }
 if(intro.open)return true
 intro.showModal()
 sharpenCover()
 function done(path){
  try{localStorage.setItem(seenKey,'1')}catch{}
  intro.close()
  if(path&&location.hash!==path)location.hash=path
  else if(explicit)$('endWrap').shadowRoot.querySelector('#openingStart')?.focus({preventScroll:true})
  else route()
 }
 $('enter').onclick=()=>done('#historias')
 $('skiplist').onclick=()=>done('#inicio')
 $('skip').onclick=()=>done(explicit?null:'#historias')
 intro.oncancel=ev=>{ev.preventDefault();$('skip').click()}
 return true
}
function playPage(o){
 viewing=o;let p=o.analysis,ss=o.headline||p?.summary||'';const deck=db.events.filter(x=>highlights[x.id]),num=deck.findIndex(a=>a.id===o.id),next=num<0?'':'<div class="nextnav"><a href="#jugada/'+deck[(num-1+deck.length)%deck.length].id+'">'+ico('back',15)+'Anterior</a><small>'+(num+1)+' / '+deck.length+'</small><a href="#jugada/'+deck[(num+1)%deck.length].id+'">Siguiente'+ico('next',15)+'</a></div>';
 main.innerHTML='<a href="'+backPath+'" class="back">'+ico('back',17)+(backPath.startsWith('#perfil/')?'Perfil':backPath.startsWith('#historias/')?'Volver a la historia':'Jugadas')+'</a><div class="row"><h1 tabindex="-1">'+e(o.title)+'</h1><button class="info" id="moreInfo" aria-label="Fuente y cobertura">'+ii+'</button></div><div class="split"><div class="cover"><div class="tape" id="media"></div>'+next+(o.linked?'<a class="btn on" href="#jugada/'+o.linked+'">Ver el gol de esta jugada '+ico('play',17)+'</a>':'')+'<div class="take">'+(ss?'<h2>La clave</h2><p class="copy">'+e(ss)+'</p>':'')+''+o.players.map(playerAnchor).join('')+'</div></div><section>'+tally(o.rows)+explain(p)+(ss!==o.note?'<details><summary>Detalles de la jugada</summary><p>'+e(o.note)+'</p></details>':'')+'<div class="rule"><h2>Otra jugada</h2>'+db.events.filter(a=>a.id!==o.id&&a.kind==='goal').slice(0,2).map(entry).join('')+'</div><a class="back" href="#inicio">'+ico('back',16)+'Todas las jugadas</a><a href="#jugadores" class="tag" id="players">Jugadores</a></section></div>';
 $('moreInfo').onclick=info;videoMode=highlights[o.id]?'mini':(zip?'local':'none');media()
}
function release(){
 cancelAnimationFrame(frameId);const v=$('local')||$('mini');if(v){Prefs25.detach(v);LPSource.release(v);v.onpause=v.onplay=v.ontimeupdate=v.onended=null;v.onerror=v.onloadedmetadata=null;v.pause();v.removeAttribute('src');v.load()}if(url)URL.revokeObjectURL(url);url=null;
}
function media(){
 release();const o=viewing;if(!o)return; const modes={...(highlights[o.id]?{mini:'Jugada'}:{}),...(o.id===db.first?{tactic:'Pizarra'}:{}),...(zip?{local:'Mi grabación'}:{})};
 $('media').innerHTML=(Object.keys(modes).length>1?'<div class="tabs">'+Object.entries(modes).map(([m,l])=>'<button aria-pressed="'+(videoMode===m)+'" data-mode="'+m+'">'+l+'</button>').join('')+'</div>':'')+'<div id="target" class="wide"></div>';
 document.querySelectorAll('[data-mode]').forEach(x=>x.onclick=()=>{videoMode=x.dataset.mode;media();document.querySelector('[data-mode="'+videoMode+'"]').focus({preventScroll:true})});
 const t=$('target');
 if(videoMode==='tactic'){
  t.innerHTML='<iframe title="Repetición táctica y cámara" id="busi"></iframe>';const f=$('busi');f.onload=()=>{let doc=f.contentDocument;if(!doc?.querySelector('main'))return;const rate=doc.getElementById('rate'),movie=doc.getElementById('clip'),pre=doc.getElementById('preclip');rate.innerHTML=opts();Mandos30.mount(rate);movie.playbackRate=speed;if(pre)pre.playbackRate=speed;rate.addEventListener('change',()=>{speed=+rate.value;movie.playbackRate=speed;if(pre)pre.playbackRate=speed});const resize=()=>{if(f.isConnected)f.style.height=Math.ceil(doc.querySelector('main').getBoundingClientRect().height+2)+'px'};resize();new ResizeObserver(resize).observe(doc.querySelector('main'))};f.srcdoc=read('replay');if(!db.long){$('media').insertAdjacentHTML('beforeend','<small class="hint">Últimos 2,32 s · Vista cenital aproximada</small><button class="btn" id="fromStart">Jugada completa · 01:58 – 02:23,60</button>');$('fromStart').onclick=()=>{videoMode='local';media();if(!zip)choose()}}return
 }
 if(videoMode==='mini'){mini(o,t);return}
 if(!zip){$('media').innerHTML='';return}
 const [lo,hi]=o.clip,c=archive.clips.find(a=>a.file===o.file);
 t.innerHTML='<video controls muted playsinline id="local" class="video" aria-label="Vídeo original del partido"></video><div class="actions"><button id="restart" class="btn" hidden disabled>Volver a ver</button><button class="btn" id="goto" disabled>Al instante</button><select id="rate" class="speed" aria-label="Velocidad" disabled>'+opts()+'</select></div><div class="stamp" id="caption">'+precise(lo)+' – '+precise(hi)+'</div>';
 const v=$('local'),start=$('restart'),seek=$('goto'),rate=$('rate');let auto=true;Mandos30.mount(rate);
 function preview(force){auto=true;v.currentTime=lo;if(force)v.play().catch(()=>{if(v.isConnected)$('caption').textContent='Pulsa el botón de reproducción en el vídeo.'})}
 v.onloadedmetadata=()=>{start.disabled=seek.disabled=rate.disabled=false;v.playbackRate=speed;v.muted=true;preview(false)};
 v.onseeking=()=>{if(v.currentTime>hi+.12||v.currentTime<lo-.12)auto=false};
 v.onplay=()=>{start.hidden=true;if(auto&&v.currentTime>=hi)v.currentTime=lo};
 v.ontimeupdate=()=>{if(auto&&v.currentTime>=hi&&!v.paused){v.pause();v.currentTime=hi;start.hidden=false}};
 v.onerror=()=>{$('caption').textContent='No se puede reproducir el MP4. Prueba en Chrome o Edge de escritorio con H.264.'};start.onclick=()=>preview(true);seek.onclick=()=>{v.pause();auto=true;v.currentTime=o.at};rate.onchange=()=>{speed=+rate.value;v.playbackRate=speed};
 url=URL.createObjectURL(zip.slice(c.byteStart,c.byteEndExclusive,'video/mp4'));v.src=url;Prefs25.attach(v,o.id,()=>v.currentTime);
 const marks=[...(o.analysis?.passes||[]).map(a=>[a.from,a.actor.split(' · ')[0]+' → '+a.receiver.split(' · ')[0]]),...(o.analysis?.finish?[[o.analysis.finish[0],'Remate']]:[]),...(o.kind==='goal'?[[o.at,'Gol']]:[])].filter(([a])=>typeof a==='number'&&a>=lo&&a<=hi);if(marks.length>=2){const el=document.createElement('details');el.innerHTML='<summary>Saltar a un toque</summary>'+marks.map(([a,l])=>'<button class="jump" data-ts="'+a+'"><time>'+precise(a)+'</time><span>'+e(l)+'</span>'+ico('play',15)+'</button>').join('');el.querySelectorAll('button').forEach(x=>x.onclick=()=>{v.pause();auto=true;v.currentTime=+x.dataset.ts;v.scrollIntoView({block:'center'})});$('media').append(el)}
}
function menu(){}
function disconnect(){}
function choose(){}
function popup(title,body){$('dialog').querySelector('h2').textContent=title;$('body').innerHTML=body;$('dialog').showModal()}
function info(){location.hash='#metodo'}
const mainGear30=$('help');
mainGear30.innerHTML="<svg aria-hidden=\"true\" width=\"22\" height=\"22\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M10.05 2.75h3.9l.53 2.48c.53.21 1.03.49 1.49.84l2.4-.8 1.95 3.38-1.83 1.71a7.9 7.9 0 0 1 0 1.72l1.83 1.7-1.95 3.38-2.4-.8c-.46.35-.96.63-1.49.84l-.53 2.49h-3.9l-.53-2.49a6.6 6.6 0 0 1-1.49-.84l-2.4.8-1.95-3.38 1.83-1.7a7.9 7.9 0 0 1 0-1.72L3.68 8.65l1.95-3.38 2.4.8c.46-.35.96-.63 1.49-.84zM14.75 11.23a2.75 2.75 0 1 1-5.5 0 2.75 2.75 0 1 1 5.5 0z\"/></svg>";mainGear30.title='Ajustes'
mainGear30.setAttribute('aria-label','Ajustes');mainGear30.setAttribute('aria-haspopup','dialog')
mainGear30.onclick=ev=>endReport.settings(ev.currentTarget)
$('details').setAttribute('aria-label','Cómo se calcula');$('details').title='Cómo se calcula'
$('details').onclick=()=>location.hash='#metodo';$('close').onclick=()=>$('dialog').close();
