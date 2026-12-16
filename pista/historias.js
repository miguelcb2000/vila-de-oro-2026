'use strict';
const storyRunner=(()=>{
 sonidoLocal($('stVideo'),$('stAudio'));
// Delimit names as whole words; build plain text and inline emphasis, never links.
 const stRoster=new Set(["Kitus", "Migui", "Vics", "Churdu", "Chelo", "Kike", "Pate", "Les", "Pilbi", "Sauco", "Lindi", "Busi", "Cobo"]),stFocus={"0259-E03": "Chelo", "0258-E10": "Kitus", "0253-142": "Vics", "0257-E11": "Kike", "0258-E02": "Cobo", "0261-E04": "Lindi", "0261-E01": "Busi", "0255-F05": "Sauco", "0253-LATE-E02": "Lindi", "0253-LATE-E01": "Busi", "0253-LATE-E03": "Migui", "0257-E03": "Chelo", "0253-OPEN-E02": "Vics", "0253-DEEP-01": "Vics", "0253-DEEP-03": "Busi", "0257-E06": "Les", "0257-E17": "Busi", "0257-E14": "Vics", "0258-DEEP-01": "Lindi", "0259-E06": "Busi", "0259-E11": "Lindi", "0260-E05": "Churdu", "0260-E06": "Vics", "0260-E02": "Cobo", "0253-DEEP-02": "Sauco", "0260-F01": "Busi"};
 function renderPeople(target,raw,o) {
   const nodes=document.createDocumentFragment(),str=String(raw);
   let i=0;
   for(const hit of str.matchAll(/[\p{L}\p{M}\p{N}_]+/gu)){
     const name=hit[0];
     if(!stRoster.has(name))continue;
     nodes.append(str.slice(i,hit.index));
     const strong=document.createElement('strong');
     strong.className='stName'+(name===stFocus[o.id]?' stHero':'');
     strong.textContent=name;nodes.append(strong);i=hit.index+name.length
   }
   nodes.append(str.slice(i));target.replaceChildren(nodes)
 }

 // Presentation only. The ledger, direct assists and final result are unchanged.
 function annotateFinish(panel,o){
   const initialShot={'0253-OPEN-E02':'Churdu','0253-LATE-E03':'Chelo','0257-E06':'Sauco'}[o.id];
   if(!initialShot)return;
   const facts=panel.querySelector('dl');
   const row=document.createElement('div'),label=document.createElement('dt'),value=document.createElement('dd');
   if(initialShot){
      const pin='*';
      for(const dt of facts.querySelectorAll('dt')){
        if((dt.textContent==='Primer remate'||dt.textContent==='Remate previo')&&dt.nextElementSibling?.textContent===initialShot)dt.parentElement.remove()
      }
      label.textContent='Asistencia'+pin;
      value.textContent=initialShot+' · provocó el rechace';
      const sub=document.createElement('small');sub.className='stRule';
      sub.textContent=pin+' Generó el rechace del gol. Cuenta como asistencia, no como pase directo.';
      facts.after(sub)
   }
   row.append(label,value);facts.append(row)
 }

 const reconstruction='0253-142';const mediaFor=o=>highlights[o.id];const deck=db.events.filter(o=>Object.hasOwn(highlights,o.id)).sort((a,b)=>a.file.localeCompare(b.file)||mediaFor(a).start-mediaFor(b).start);
 const wrap=$('stories'),video=$('stVideo'),screen=$('stScreen'),rail=$('stSeek'),motion=matchMedia('(prefers-reduced-motion: reduce)'),blur=$('stBlur').getContext('2d');
 $('fit').onclick=()=>{const on=wrap.classList.toggle('fit');$('fit').setAttribute('aria-pressed',String(on));$('fit').querySelector('span').textContent=on?'Ampliar':'Encajar'};
 const firstPoster=video.poster;
 const freeze=$('stPause');
 function frozen(){
  if(!opened||i!==0||!video.paused||video.readyState<2||video.seeking||video.style.visibility==='hidden')return
  try{freeze.width=video.videoWidth;freeze.height=video.videoHeight;freeze.getContext('2d').drawImage(video,0,0);freeze.hidden=false}catch{}
 }
 video.addEventListener('pause',frozen);video.addEventListener('loadeddata',frozen);video.addEventListener('seeked',frozen);
 video.addEventListener('playing',()=>{freeze.hidden=true});
 const modes={goal:'Gol',shot:'Remate',save:'Parada'};
 const briefs=Object.fromEntries(deck.map(o=>[o.id,o.headline]));
 const sprite=(path,fill=false)=>'<svg aria-hidden="true" viewBox="0 0 24 24"><path '+(fill?'fill="currentColor" ':'')+'d="'+path+'"/></svg>';
 const num=n=>String(n).padStart(2,'0'),stClock=t=>clock(Math.round(t*100)/100)+','+num(Math.round(t*100)%100);
 let i=0,opened=false,automatic=!motion.matches,captions=true,raf=0,serial=0,want=false,resume=false,modal=null,opener=null,final=false,drag=null,modeChosen=false,selected=0;
 const marks=deck.map(()=>{const root=document.createElement('i'),b=document.createElement('b');root.append(b);$('stSegments').append(root);return b});
 const title=o=>o.title;
 const active=()=>opened&&!wrap.hidden&&!modal&&!document.hidden;
 const head=()=>deck[i];
 const path=n=>(location.hash.startsWith('#jugada/')?'#jugada/':'#historias/')+deck[n].id;
 const currentDoc=()=>$('stFrame')?.contentDocument;
 const pauseFrame=()=>{try{currentDoc()?.querySelectorAll('video').forEach(v=>v.pause())}catch{}};
 const focus=el=>el?.focus({preventScroll:true});
 // Relative timeline over a direct ZIP media range. Always retain the inline fallback.
 let sourceURL=null,offset=0,recordingStart=0,usingLocal=false,localEnd=false,ready=true,desired=0,waiting=0;
 const limit=()=>{const c=mediaFor(head());return c.actualDuration||c.end-c.start};
 const pos=()=>Math.min(limit(),Math.max(0,!ready?desired:localEnd?limit():video.currentTime-offset));
 const done=()=>localEnd||(!sourceURL&&video.ended);
 const seek=t=>{localEnd=false;desired=Math.max(0,Math.min(limit(),t));if(ready)video.currentTime=offset+desired};
 const free=()=>{Prefs25.detach(video);clearTimeout(waiting);sourceURL=null;offset=recordingStart=0;ready=true;desired=0;localEnd=false;video.style.visibility=''};
 function mount(useOriginal,at=0,preferLocal=false) {
   const o=head(),d=LPSource.media(o.id,preferLocal);
   free();freeze.hidden=true;storyTrail33.hidden=true;
   video.removeAttribute('src');video.load();
   if(!d){backToClip(LPSource.missing);return}
   sourceURL=d.url;offset=d.start;recordingStart=d.recordingStart;usingLocal=d.local;
   desired=Math.max(0,Math.min(limit()-.04,at));ready=false;
   $('stError').hidden=true;$('stPlay').disabled=rail.disabled=false;
   video.style.visibility='hidden';video.muted=$('stAudio').getAttribute('aria-pressed')!=='true';
   video.src=sourceURL;storyTrail33.hidden=!Prefs25.hasTrack(o.id);Prefs25.attach(video,o.id,()=>recordingStart+video.currentTime);
   video.defaultPlaybackRate=video.playbackRate=speed;
   wrap.dataset.quality='original';
   const who=sourceURL;waiting=setTimeout(()=>{if(opened&&sourceURL===who&&!ready)backToClip()},9500);
 }
 function backToClip(message='No se pudo cargar el vídeo.') {
   if(sourceURL&&!usingLocal&&LPSource.hasZip()){const playing=want,at=pos();++serial;pause();mount(true,at,true);if(playing)start();return}
   ++serial;pause();free();video.removeAttribute('src');video.load();
   $('stPlay').disabled=rail.disabled=true;
   const status=$('stError'),note=document.createElement('span');note.textContent=message;status.replaceChildren(note);status.hidden=false;
   if(!LPSource.hasZip()){
    const pick=document.createElement('button');pick.type='button';pick.textContent='Vincular ZIP (opcional)';
    pick.style.cssText='display:block;margin:10px auto 0;padding:9px 13px;border:1px solid #ffffff4d;border-radius:8px;background:#242a35;color:inherit';
    pick.onpointerdown=pick.onpointerup=ev=>ev.stopPropagation();
    pick.onclick=()=>LPSource.setup();status.append(pick);
   }
 }
 function relink(){
   if(!opened)return;
   const run=want,at=pos();++serial;pause();mount(!!zip||LPSource.linked(),at);sync();control();if(run)start();
 }
 function control(){
   $('stSummary').hidden=!final;$('stExit').style.visibility=final?'hidden':'';if(final&&document.activeElement===$('stExit'))focus($('stSummary'));const msg=final?'Volver a ver':done()?'Repetir':want?'Pausa':'Reproducir';
   if($('stPlay').dataset.state!==msg){
    $('stPlay').dataset.state=msg;
    $('stPlay').innerHTML=sprite(want?'M7 5h3v14H7zM14 5h3v14h-3z':final||done()?'M4 10a8 8 0 1 1 2.4 8M4 4v6h6':'M7 5l11 7-11 7Z',want||!done()&&!final)+msg;
    $('stPlay').setAttribute('aria-label',msg);
   }
   $('stCenter').hidden=!sourceURL||want||final||done()||pos()>.1;
 }
 function sync(){
   if(!opened)return;
   const d=limit();if(!(d>0&&Number.isFinite(d)))return;
   tally($('stScore'),head().id,pos()); const f=Math.min(1,Math.max(0,pos()/d));rail.max=d;rail.value=pos();rail.style.setProperty('--done',f*100+'%');marks[i].style.transform='scaleX('+f+')';rail.setAttribute('aria-valuetext',pos().toFixed(1).replace('.',',')+' de '+d.toFixed(1).replace('.',',')+' segundos');
 }
 let lastBlur=0;
 function draw(){if(sourceURL&&ready&&want&&video.currentTime>=offset+limit()-.008){localEnd=true;video.pause();video.currentTime=offset+limit()-.04;finish();return}sync();if(innerWidth<=700&&!motion.matches&&!wrap.classList.contains('fit')&&video.readyState>=2&&performance.now()-lastBlur>165){lastBlur=performance.now();try{blur.drawImage(video,0,0,72,41)}catch{}}if(active()&&want&&!video.paused)raf=requestAnimationFrame(draw)}
 function pause(){want=false;cancelAnimationFrame(raf);video.pause();control()}
 function start(){
   if(!active()||!sourceURL)return;
   if(final)return shift(0,true);
   if(done())seek(0);if(!ready){want=true;control();return}
   const turn=serial;want=true;video.playbackRate=speed;control();
   video.play().catch(err=>{if(turn===serial&&err.name!=='AbortError'){want=false;control()}});
 }
 function toggle(){if(!active())return;if(want)pause();else start()}
 function shift(n,run=want,replace=true){
   if(!opened||n<0||n>=deck.length)return;
   const focused=document.activeElement;
   ++serial;pause();i=n;final=false;const o=head(),c=mediaFor(o);wrap.dataset.index=String(i);wrap.dataset.event=o.id;document.title=title(o)+' · Historias · La pista';tally($('stScore'),o.id,0);
   if(replace)try{history.replaceState(history.state,'',path(i));old=path(i)}catch{}
   $('stCount').textContent=num(i+1)+' / '+deck.length;$('stIndex').setAttribute('aria-label','Jugada '+(i+1)+' de '+deck.length+'. Abrir índice');
   $('stKind').textContent=o.side+' · '+(modes[o.kind]||'Jugada')+(playWindows[o.id]?.[4]?' · * Fuera de plano':'');renderPeople($('stTitle'),title(o),o);renderPeople($('stBlurb'),briefs[o.id]||o.headline||'',o);

   $('stPrev').disabled=i===0;$('stNext').disabled=i===deck.length-1;$('stTactic').hidden=o.id!==db.first;
   $('stError').hidden=true;$('stVideo').setAttribute('aria-label',title(o)+', equipo '+o.side);
   for(let j=0;j<deck.length;j++){marks[j].parentElement.classList.toggle('now',j===i);marks[j].style.transform='scaleX('+(j<i?1:0)+')'}
   rail.value=0;rail.max=c.actualDuration||c.end-c.start;rail.style.setProperty('--done','0%');blur.clearRect(0,0,72,41);
   freeze.hidden=true;if(!i)video.poster=firstPoster;else video.removeAttribute('poster');mount(!!zip||LPSource.linked());control();
   if(focused?.disabled||focused?.hidden)focus($('stPlay'));
   if(run)start();
 }
 function finish(){
   if(!opened||!done())return;
   const run=want;want=false;sync();cancelAnimationFrame(raf);
   if(active()&&run&&automatic&&i<deck.length-1){shift(i+1,true);return}
   final=i===deck.length-1;control()
 }
 function webStoryFrame(){
   if(!sourceURL||video.seeking||video.readyState<2)return;
   if(!ready){
    if(Math.abs(video.currentTime-offset-desired)>.04)return;
    ready=true;clearTimeout(waiting);video.style.visibility='';
    if(want&&active())start();
   }
   sync();control();try{blur.drawImage(video,0,0,72,41)}catch{}
 }
 video.onloadedmetadata=()=>{
   video.playbackRate=speed;
   if(sourceURL&&video.duration<offset+limit()-.075){backToClip();return}
   if(Math.abs(video.currentTime-offset-desired)>.006)video.currentTime=offset+desired;
   webStoryFrame();
 };
 video.onloadeddata=video.oncanplay=webStoryFrame;
 video.onplaying=()=>{if(!active()||!want){video.pause();return}cancelAnimationFrame(raf);control();draw()};
 video.onended=finish;video.onseeking=sync;video.ontimeupdate=sync;video.onseeked=webStoryFrame;
 video.onerror=()=>{if(opened&&video.hasAttribute('src'))backToClip()};
 rail.oninput=()=>{if(!Number.isFinite(video.duration))return;final=false;seek(Number(rail.value));sync();control()};
 $('stPlay').onclick=toggle;$('stPrev').onclick=()=>shift(i-1);$('stNext').onclick=()=>shift(i+1);
 function prefs(){
   $('stAuto').setAttribute('aria-pressed',String(automatic));$('stLabels').setAttribute('aria-pressed',String(captions));
   $('stTitle').hidden=$('stBlurb').hidden=!captions;
 }
 $('stAuto').onclick=()=>{automatic=!automatic;modeChosen=true;prefs()};
 $('stLabels').onclick=()=>{captions=!captions;prefs()};
 const storyTrail33=Prefs25.trailControl();storyTrail33.id='stTrace33';storyTrail33.hidden=true;$('stLabels').after(storyTrail33);
 Mandos30.mount($('stSpeed'));
 $('stSpeed').onchange=ev=>{speed=+ev.target.value;Prefs25.set("speed",speed);video.playbackRate=speed;video.defaultPlaybackRate=speed};
 motion.addEventListener?.('change',ev=>{if(ev.matches){automatic=false;resume=false;if(opened)pause()}else if(!modeChosen)automatic=true;prefs()});
 screen.onpointerdown=ev=>{if(!ev.isPrimary||ev.button!==0){drag=null;return}drag=[ev.pointerId,ev.clientX,ev.clientY];screen.setPointerCapture(ev.pointerId)};
 screen.onpointercancel=()=>{drag=null};
 screen.onpointerup=ev=>{
   if(!drag||drag[0]!==ev.pointerId||!active())return;
   const dx=ev.clientX-drag[1],dy=ev.clientY-drag[2];drag=null;
   if(Math.abs(dx)>42&&Math.abs(dx)>Math.abs(dy)*1.5){shift(i+(dx<0?1:-1));return}
   if(Math.hypot(dx,dy)>12)return;
   const rect=screen.getBoundingClientRect(),at=(ev.clientX-rect.left)/rect.width;
   if(at<.25)shift(i-1);else if(at>.75)shift(i+1);else toggle()
 };
 function sheet(el,trigger){
   resume=want;pause();modal=el;opener=trigger;modal.showModal();modal.scrollTop=0
 }
 function dismiss(run=resume,choice=null){
   if(!modal)return;
   const dialog=modal,prior=opener;resume=false;opener=null;modal=null;
   if(dialog===$('stBoard')){pauseFrame();$('stHolder').replaceChildren()}
   if(dialog===$('stSheet')){removeIllustration($('stPanel'));$('sketch')?.replaceChildren();$('stPanel').querySelector('.goalAnalysis')?.remove()}
   dialog.close();if(!opened)return;
   if(choice!==null)shift(choice,false);
   focus(prior?.isConnected&&!prior.hidden?prior:$('stPlay'));
   if(run&&active())start()
 }
 for(const el of [$('stSheet'),$('stBoard')]){el.oncancel=ev=>{ev.preventDefault();dismiss()};el.addEventListener('click',ev=>{if(ev.target!==el)return;const b=el.getBoundingClientRect();if(ev.clientX<b.left||ev.clientX>b.right||ev.clientY<b.top||ev.clientY>b.bottom)dismiss()})}
 $('stClose').onclick=$('stBack').onclick=()=>dismiss();
 $('stIndex').onclick=()=>{
   $('stDialogTitle').textContent='Las '+deck.length+' jugadas';
   $('stPanel').innerHTML='<div id="stList">'+deck.map((o,n)=>'<button data-idx="'+n+'" aria-current="'+(n===i)+'"><b>'+num(n+1)+'</b><span>'+e(title(o))+'</span><time>'+e(o.side)+'</time></button>').join('')+'</div>';
   $('stList').querySelectorAll('button').forEach(b=>b.onclick=()=>dismiss(resume,+b.dataset.idx));
   $('stList').querySelectorAll('button>span').forEach((el,j)=>renderPeople(el,el.textContent,deck[j]));
   sheet($('stSheet'),$('stIndex'));$('stList').children[i].scrollIntoView({block:'nearest'})
 };
 $('stMore').onclick=()=>{
   const o=head(),c=mediaFor(o);renderPeople($('stDialogTitle'),title(o),o);
   const detail=o.note;
   const rows=o.rows.map(([k,v])=>o.id==='0259-E11'&&k==='Asistencia'?['Asistencia†','Busi']:o.id==='0259-E11'&&k==='Autor'?['Autor','Lindi†']:[k,v]);
   $('stPanel').innerHTML='<p>'+e(detail)+'</p><dl>'+rows.map(([k,v])=>'<div><dt>'+e(k)+'</dt><dd>'+e(v)+'</dd></div>').join('')+'</dl><a id="stOriginal" href="#inicio">Ver resumen y perfiles '+ico('next',16)+'</a>';
   annotateFinish($('stPanel'),o);
   if(o.id==='0259-E11'){
    const note=document.createElement('small');note.className='stRule';note.textContent='† Posible gol en propia puerta; la asistencia depende de la autoría del gol.';$('stPanel').querySelector('dl').after(note)
   }
   const frontal=document.createElement('div');frontal.className='goal-frontal';window.LaPistaFrontal?.mountGoal(frontal,o.id);if(frontal.shadowRoot)$('stPanel').append(frontal);
   for (const node of $('stPanel').querySelectorAll('p,dt,dd')) renderPeople(node,node.textContent,o);
   addDiagram($('stPanel'),o.id==='0260-F01'?'0260-A118':o.id,()=>pause());if(o.id===reconstruction){
    $('stOriginal').insertAdjacentHTML('beforebegin','<details id="illustration"><summary>Ver recreación</summary><p>El remate quedó fuera de plano. Posiciones, recorrido y ritmo ilustrativos. No hay identificación segura de los defensores.</p><div id="sketch"></div></details>')
    $('illustration').ontoggle=ev=>{
     if(!ev.target.open){$('sketch').replaceChildren();return}
     const f=document.createElement('iframe');f.title='Recreación del gol de Vics';f.id='recreated';
     f.onload=()=>{const doc=f.contentDocument;if(!doc?.querySelector('#board'))return;
      const resize=()=>{if(f.isConnected)f.style.height=doc.body.offsetHeight+12+'px'};resize();new ResizeObserver(resize).observe(doc.body)
      doc.addEventListener('keydown',e=>{if(e.key==='Escape'){e.preventDefault();$('illustration').open=false;$('illustration').querySelector('summary').focus()}})
     }
     f.srcdoc=read('stRecreation');$('sketch').replaceChildren(f);$('illustration').scrollIntoView({block:'start'})
    }
   }
   $('stOriginal').onclick=()=>{resume=false;dismiss(false)};sheet($('stSheet'),$('stMore'))
 };
 $('stTactic').onclick=()=>{
   if(head().id!==db.first)return;
   const f=document.createElement('iframe');f.title='Posesión completa del gol de Busi: pizarra y cámara';f.id='stFrame';
   f.onload=()=>{const doc=f.contentDocument;if(!doc?.querySelector('#board'))return;
    const rate=doc.getElementById('rate'),movie=doc.getElementById('clip'),pre=doc.getElementById('preclip');
    rate.innerHTML=opts();Mandos30.mount(rate);movie.playbackRate=speed;pre.playbackRate=speed;
    rate.addEventListener('change',()=>{speed=+rate.value;Prefs25.set("speed",speed);video.playbackRate=speed;movie.playbackRate=speed;pre.playbackRate=speed;$('stSpeed').value=String(speed);Mandos30.refresh($('stSpeed'))});
    doc.addEventListener('keydown',ev=>{if(ev.key==='Escape'&&!doc.querySelector('dialog[open]')){ev.preventDefault();dismiss()}});
    const resize=()=>{if(f.isConnected)f.style.height=Math.ceil(doc.querySelector('main').getBoundingClientRect().height+5)+'px'};resize();new ResizeObserver(resize).observe(doc.querySelector('main'))
   };
   f.srcdoc=read('replay');$('stHolder').replaceChildren(f);sheet($('stBoard'),$('stTactic'))
 };
 document.addEventListener('keydown',ev=>{
   if(!active()||ev.altKey||ev.metaKey||ev.ctrlKey||ev.defaultPrevented||ev.target.matches('select,input,textarea'))return;
   if(ev.key==='ArrowRight')shift(i+1);
   else if(ev.key==='ArrowLeft')shift(i-1);
   else if(ev.code==='Space'&&!ev.target.closest('button,a'))toggle();
   else if(ev.key==='Escape')$('stExit').click();else return;ev.preventDefault()
 });
 document.addEventListener('visibilitychange',()=>{if(document.hidden&&opened){resume=false;pause();pauseFrame()}});
 function open(key){
  opened=true;document.body.classList.add('storiesOpen');wrap.hidden=false;
  $('stSpeed').innerHTML=opts();prefs();const id=deck.findIndex(v=>v.id===key);
  shift(id<0?0:id,!motion.matches&&!key,false);scrollTo(0,0);focus($('stPlay'))
 }
 function close(){
  if(!opened)return;opened=false;serial++;resume=false;dismiss(false);pause();wrap.hidden=true;document.body.classList.remove('storiesOpen');video.removeAttribute('src');video.load();free();
 }
 window.addEventListener('pagehide',()=>{if(opened){pause();pauseFrame();resume=false}});
 window.addEventListener('lp-originales-listos',relink);
 return {open,close,relink,count:deck.length,current:()=>path(i)}
})();


