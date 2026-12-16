'use strict';
const LPSource=(()=>{
 const spec={"zipBytes":22924322450,"files":[{"name":"MVI_0253.MP4","seconds":1799.08,"lo":6892113180,"hi":13583760772,"bytes":6691647592},{"name":"MVI_0255.MP4","seconds":898.12,"lo":3551353294,"hi":6892113118,"bytes":3340759824},{"name":"MVI_0256.MP4","seconds":116.8,"lo":3116146972,"hi":3551353236,"bytes":435206264},{"name":"MVI_0257.MP4","seconds":836.88,"lo":42,"hi":3116146914,"bytes":3116146872},{"name":"MVI_0258.MP4","seconds":924.48,"lo":19482761196,"hi":22924321732,"bytes":3441560536},{"name":"MVI_0259.MP4","seconds":554.88,"lo":17417816210,"hi":19482761138,"bytes":2064944928},{"name":"MVI_0260.MP4","seconds":580.12,"lo":15258657824,"hi":17417816152,"bytes":2159158328},{"name":"MVI_0261.MP4","seconds":450,"lo":13583760838,"hi":15258657766,"bytes":1674896928}],"windows":{"0253-LINDI-R2":["MVI_0253.MP4",319.4,8.6],"0253-OPEN-E02":["MVI_0253.MP4",106.2,5.6],"0253-LATE-E01":["MVI_0253.MP4",228.04,5.56],"0253-LATE-E03":["MVI_0253.MP4",1131.8,8.2],"0253-LATE-E02":["MVI_0253.MP4",344.04,4.96],"0257-E03":["MVI_0257.MP4",96.92,5.76],"0257-E06":["MVI_0257.MP4",157.32,5.76],"0257-E14":["MVI_0257.MP4",822.8,7.2],"0257-E11":["MVI_0257.MP4",697.72,5.76],"0258-E02":["MVI_0258.MP4",119.6,5.32],"0258-E10":["MVI_0258.MP4",703.4,5.76],"0259-E06":["MVI_0259.MP4",287.68,5.52],"0259-E03":["MVI_0259.MP4",112.6,6.96],"0261-E01":["MVI_0261.MP4",137,5.76],"0259-E11":["MVI_0259.MP4",456.72,5.68],"0260-E02":["MVI_0260.MP4",202,5.52],"0260-E05":["MVI_0260.MP4",401.2,5.48],"0261-E04":["MVI_0261.MP4",278.44,5.76],"0255-F05":["MVI_0255.MP4",331.68,7.92],"0253-DEEP-01":["MVI_0253.MP4",452.6,8.0],"0258-DEEP-01":["MVI_0258.MP4",57.4,8.4],"0260-E06":["MVI_0260.MP4",534.9,8.4],"0260-F01":["MVI_0260.MP4",178.8,7.6],"0253-DEEP-02":["MVI_0253.MP4",910.7,8.4],"0253-DEEP-03":["MVI_0253.MP4",944.8,7.4],"0257-E17":["MVI_0257.MP4",456.8,7.36],"0253-142":["MVI_0253.MP4",136.8,9.4],"0258-S04":["MVI_0258.MP4",507,8.2],"0253-MIGUI":["MVI_0253.MP4",687.64,8.4],"0258-D15":["MVI_0258.MP4",383.16,9.76],"0257-S08":["MVI_0257.MP4",381.28,5.44],"0255-D08":["MVI_0255.MP4",132.28,6.68],"0258-D10":["MVI_0258.MP4",229.12,5.44],"0258-D08":["MVI_0258.MP4",186.32,4.12],"0258-S07":["MVI_0258.MP4",690.32,6.04],"0253-CORTE":["MVI_0253.MP4",791.2,6.8],"0253-CHELO":["MVI_0253.MP4",134,3.0],"0253-KIKE":["MVI_0253.MP4",444.2,4.8],"0259-A72":["MVI_0259.MP4",277.08,7.56],"0255-B06":["MVI_0255.MP4",349.48,5.32],"0258-D31":["MVI_0258.MP4",783.16,6.0],"0259-E07":["MVI_0259.MP4",314.84,7.28],"0259-E10":["MVI_0259.MP4",402.4,10.56],"0257-E01":["MVI_0257.MP4",30.72,8.48],"0258-S01":["MVI_0258.MP4",186.4,12.6],"0253-CORTE-MIGUI":["MVI_0253.MP4",294.6,5.2],"0253-ENTREGA":["MVI_0253.MP4",375.48,5.84],"0255-A101":["MVI_0255.MP4",623.48,7.04],"0258-A47":["MVI_0258.MP4",433.8,5.4],"0255-A122":["MVI_0255.MP4",817.6,10.12],"0258-A63":["MVI_0258.MP4",531.8,6.8],"0258-A72":["MVI_0258.MP4",601.52,4.72],"0255-A94":["MVI_0255.MP4",599.8,6.0],"0255-A32":["MVI_0255.MP4",193.44,8.0],"0259-A95":["MVI_0259.MP4",350.6,7.2],"0259-E05":["MVI_0259.MP4",272.48,6.52],"0253-MIGUI-FUERA":["MVI_0253.MP4",214.64,5.72],"M08":["MVI_0253.MP4",288.8,5.4],"M09":["MVI_0255.MP4",146.96,5.68],"M04":["MVI_0255.MP4",289.48,4.84],"M11":["MVI_0255.MP4",816.8,4.36],"M10":["MVI_0256.MP4",104.8,12.0],"M02":["MVI_0260.MP4",136.72,10.56],"M03":["MVI_0261.MP4",282.36,4.64],"0253@195.83:shot":["MVI_0253.MP4",193.12,5.48],"MVI_0253:1322.00-1396.00:11":["MVI_0253.MP4",1357.4,7.24],"MVI_0253:1626.00-1698.00:16":["MVI_0253.MP4",1644.56,6.88],"MVI_0253:1698.00-1770.00:20":["MVI_0253.MP4",1739.88,7.24],"0255-R03":["MVI_0255.MP4",864.24,7.08],"0261-S01":["MVI_0261.MP4",168.28,7.24],"perfil25-0253@1433.04-cut":["MVI_0253.MP4",1430.4,7.16],"perfil25-0253@1492-turn":["MVI_0253.MP4",1487.4,8.6],"perfil25-0253@1580-control":["MVI_0253.MP4",1576.2,8.16],"perfil25-MVI_0253:1545.00-1626.00:23":["MVI_0253.MP4",1609.2,8.44],"perfil25-0255-T05":["MVI_0255.MP4",183.2,8.84],"perfil25-0261-D13":["MVI_0261.MP4",41.2,5.68]},"first":"0253-OPEN-E02"}, videos=new Map();
 window.cortesRevisados=[{"id": "0253-KITUS-CORTE", "player": "Kitus", "kind": "defense", "team": "Blanco", "file": "MVI_0253.MP4", "at": 842.8, "title": "Kitus corta y Chelo recoge", "description": "Kitus se cruza en el pase de Pate. Chelo se queda el balón suelto.", "window": ["MVI_0253.MP4", 839.6, 7.2]}, {"id": "0258-MIGUI-CIERRE", "player": "Migui", "kind": "defense", "team": "Blanco", "file": "MVI_0258.MP4", "at": 146.08, "title": "Churdu corta y Migui tapa el remate", "description": "Churdu frena la primera entrega. Les recoge y remata de primeras, pero Migui mete el pie.", "window": ["MVI_0258.MP4", 141.6, 7.8]}]
 for(const clip of window.cortesRevisados)spec.windows[clip.id]=clip.window
 spec.windows['0258-LAMBRETA']=['MVI_0258.MP4',752.8,8.6];
 spec.windows['saque-previo']=['MVI_0261.MP4',108.8,9.16];
 spec.windows['0255-T02']=['MVI_0255.MP4',89.04,5.8];
 window.LpContactosDec15=Object.freeze([{"key":"0255-T09","file":"MVI_0255.MP4","start":270.72,"duration":8,"part":2,"players":["Migui","Les"],"kind":"Agarrón","title":"Agarrón en la salida de Migui","caption":"Migui intenta salir entre dos, lo agarran y Les termina recuperando el balón."},{"key":"M11","file":"MVI_0255.MP4","start":816.8,"duration":5.4,"part":2,"players":["Pilbi","Migui"],"kind":"Choque","title":"Pilbi y Migui disputan el balón","caption":"Los dos van al balón y chocan en la disputa. El juego continúa."},{"key":"0255-R03","file":"MVI_0255.MP4","start":864.24,"duration":7.08,"part":2,"players":["Vics","Lindi"],"kind":"Disputa","title":"Vics se desliza en el remate de Lindi","caption":"Vics se tira al suelo cerca de Lindi cuando remata. El balón sale fuera."},{"key":"0258-D10","file":"MVI_0258.MP4","start":229.12,"duration":4.7,"part":3,"players":["Kitus","Pilbi"],"kind":"Contacto","title":"Kitus alcanza a Pilbi en la salida","caption":"Kitus le apoya la mano en el hombro o la espalda. Pilbi sigue en carrera."},{"key":"0259-CONTACTO-VICS-PILBI","file":"MVI_0259.MP4","start":445.3,"duration":4.7,"part":3,"players":["Vics","Pilbi"],"kind":"Choque","title":"Vics y Pilbi se cruzan tras el pase","caption":"Pilbi devuelve de primeras a Lindi y choca con Vics. Los dos siguen en pie y el juego continúa."},{"key":"0261-D05","file":"MVI_0261.MP4","start":239.5,"duration":4.5,"part":3,"players":["Sauco"],"kind":"Falta","title":"Entrada sobre Sauco","caption":"Sauco cae tras la entrada y el juego se reanuda con falta."}]);
 for(const c of window.LpContactosDec15)if(!spec.windows[c.key])spec.windows[c.key]=[c.file,c.start,c.duration];
 function clipWindow(k){
  if(typeof k!=='string'||!Object.hasOwn(spec.windows,k)||!Array.isArray(spec.windows[k]))return null;
  const [file,start,duration]=spec.windows[k],meta=spec.files.find(f=>f.name===file);
  return meta&&Number.isFinite(start)&&Number.isFinite(duration)&&start>=0&&duration>0&&start+duration<=meta.seconds+.021?{file,start,duration}:null;
 }
 const missing='Este clip no está incluido en la edición web'; for(const [id,p] of Object.entries(window.LaPistaPublicMedia?.profileBoards||{})){
  if(p?.id===id&&spec.files.some(x=>x.name===p.file)&&Number.isFinite(p.start)&&Number.isFinite(p.duration)&&p.duration>0)spec.windows[id]=[p.file,p.start,p.duration];
 }

 const signature=async b=>String.fromCharCode(...new Uint8Array(await b.slice(4,8).arrayBuffer()))==='ftyp';
 async function verify(blob,m){
  if(blob.size!==m.bytes||!await signature(blob))throw Error('El tamaño o el formato no coinciden con la grabación.');
  const url=URL.createObjectURL(blob),v=document.createElement('video');v.muted=true;v.playsInline=true;v.preload='auto';
  let timer;
  try{
   return await new Promise((ok,no)=>{
    timer=setTimeout(()=>no(Error('No se pudo leer el comienzo. Prueba en Chrome o Edge de escritorio.')),12000);
    v.onerror=()=>no(Error('El navegador no ha podido decodificar este vídeo.'));
    v.onloadedmetadata=()=>{
     if(v.videoWidth!==1920||v.videoHeight!==1080||!Number.isFinite(v.duration)||Math.abs(v.duration-m.seconds)>.18)
      no(Error('La resolución o la duración no corresponden al original.'));
    };
    const first=t=>{
     if(!Number.isFinite(t)||Math.abs(t)>.021){no(Error('El reloj de vídeo no empieza a cero. No se ha aplicado el cambio.'));return}
     if(v.videoWidth===1920&&v.videoHeight===1080)ok({blob});
    };
    if(v.requestVideoFrameCallback)v.requestVideoFrameCallback((_,frame)=>first(frame.mediaTime));
    else v.onloadeddata=()=>{if(v.buffered.length&&Math.abs(v.duration-m.seconds)<.021)first(v.buffered.start(0));else no(Error('No se ha podido validar el primer fotograma.'))};
    v.src=url;
   });
  }finally{clearTimeout(timer);v.onerror=v.onloadedmetadata=v.onloadeddata=null;v.removeAttribute('src');v.load();URL.revokeObjectURL(url)}
 }

 let originals=new Map(), attachRun=0, zipAfter=null, zipBusy=false, zipStatus='';
 const picker=document.createElement('input');
 picker.type='file';picker.accept='.zip,application/zip';picker.hidden=true;picker.id='lpOptionalZip';
 picker.setAttribute('aria-label','Elegir ZIP del partido');document.body.append(picker);
 const hasZip=()=>originals.size===spec.files.length&&originals.size>0;
 const zipState=()=>({attached:hasZip(),busy:zipBusy,message:zipStatus});
 function zipEvent(message=''){
  zipStatus=message;
  window.dispatchEvent(new Event('lp-zip-state'));
 }
 function notice(message){
  let p=document.getElementById('publicVideoMessage');
  if(!p){
   p=document.createElement('p');p.id='publicVideoMessage';p.setAttribute('role','status');
   p.style.cssText='position:fixed;bottom:18px;left:50%;transform:translateX(-50%);z-index:150;background:#232a34;color:#fff;padding:12px 18px;border-radius:10px;max-width:90vw';
   document.body.append(p);
  }
  clearTimeout(p.timer);p.textContent=message;p.timer=setTimeout(()=>p.remove(),5000);
 }
 function setup(done){
  if(hasZip()){done?.();return}
  if(zipBusy)return;
  zipAfter=typeof done==='function'?done:null;
  zipEvent('');picker.click();
 }
 function removeZip(notify=true){
  attachRun++;zipBusy=false;zipAfter=null;
  const previous=originals;originals=new Map();
  for(const [video,s] of videos)if(s.local)release(video);
  picker.value='';
  if(notify){zipEvent('ZIP desvinculado.');window.dispatchEvent(new Event('lp-originales-listos'));}
  for(const item of previous.values())if(item.url)URL.revokeObjectURL(item.url);
 }
 function toggleZip(){if(hasZip())removeZip();else setup()}
 picker.oncancel=()=>{zipAfter=null};
 picker.onchange=async()=>{
  const file=picker.files?.[0];picker.value='';
  if(!file||zipBusy)return;
  const mine=++attachRun;zipBusy=true;
  const resume=zipAfter;zipAfter=null;
  try{
   if(file.size!==spec.zipBytes)throw Error('Elige el ZIP original completo del partido.');
   const magic=new Uint8Array(await file.slice(0,4).arrayBuffer());
   if(magic[0]!==80||magic[1]!==75||magic[2]!==3||magic[3]!==4)throw Error('El archivo no coincide con el ZIP original.');
   const cache=new Map();
   for(const m of spec.files){
    if(mine!==attachRun)return;
    const label='Comprobando '+(cache.size+1)+' de '+spec.files.length+' grabaciones…';
    zipEvent(label);notice(label);
    const video=file.slice(m.lo,m.hi,'video/mp4');
    const entry=await verify(video,m);
    cache.set(m.name,entry);
   }
   if(mine!==attachRun)return;
   originals=cache;zipBusy=false;
   const good='ZIP vinculado. Vídeos completos disponibles en este dispositivo.';
   zipEvent(good);notice(good);
   window.dispatchEvent(new Event('lp-originales-listos'));
   resume?.();
  }catch(err){
   if(mine!==attachRun)return;
   zipBusy=false;
   const msg='No se pudo vincular el ZIP: '+(err?.message||'Prueba con el archivo original.');
   zipEvent(msg);notice(msg);
  }
 };
 function localSource(file){
  const entry=originals.get(file);
  if(!entry)return null;
  return entry.url??=URL.createObjectURL(entry.blob);
 }
 function ranges(file){
  const list=window.LaPistaPublicMedia?.segments?.[file];
  return Array.isArray(list)?list.filter(a=>Array.isArray(a)&&Number.isFinite(a[0])&&Number.isFinite(a[1])&&a[0]>=0&&a[1]>a[0]&&typeof a[2]==='string'&&/^media\/[a-zA-Z0-9._/-]+\.mp4$/.test(a[2])&&!a[2].split('/').some(v=>v==='..'||v==='.'||!v)):[];
 }
 function containing(file,start,duration){
  return ranges(file).filter(([a,b])=>start>=a-.0001&&start+duration<=b+.0001)
   .sort((a,b)=>(a[1]-a[0])-(b[1]-b[0])||a[0]-b[0])[0];
 }
 function mediaRange(file,start,duration,preferLocal=false){
  const seg=containing(file,start,duration);
  const hosted=seg?{url:new URL(seg[2],document.baseURI).href,start:Math.max(0,start-seg[0]),duration,recordingStart:seg[0],recordingOffset:start,local:false}:null;
  if(hosted&&!preferLocal)return hosted;
  const url=localSource(file);
  return url?{url,start,duration,recordingStart:0,recordingOffset:start,local:true}:hosted;
 }
 function media(k,preferLocal=false){
  const w=clipWindow(k);
  return w?mediaRange(w.file,w.start,w.duration,preferLocal):null;
 }
 const known=k=>!!media(k), source=k=>media(k)?.url;
 const offset=k=>clipWindow(k)?.start, length=k=>clipWindow(k)?.duration;
 const hide=()=>{};
 const recordingTime=v=>(videos.get(v)?.recordingStart??0)+v.currentTime;
 // An arbitrary action may use only the portion already included in a curated video.
 function publicSlice(w,t){
  if(originals.has(w.file))return w;
  const a=w.offset/100,p=(w.offset+t-w.start)/100;
  const seg=containing(w.file,a,w.dur/100)||containing(w.file,p,0);
  if(!seg)return null;
  const b=Math.max(w.offset,Math.ceil(seg[0]*100-.0001)),e=Math.min(w.offset+w.dur,Math.floor(seg[1]*100+.0001));
  if(e-b<16)return null;
  return {...w,start:w.start+b-w.offset,offset:b,dur:e-b};
 }
 const pos=v=>{const s=videos.get(v);return !s?v.currentTime:s.ended?s.d:!s.ready?s.at:Math.max(0,Math.min(s.d,v.currentTime-s.start))};
 function release(v){
  const s=videos.get(v);if(!s)return;
  videos.delete(v);s.abort.abort();cancelAnimationFrame(s.frame);clearTimeout(s.wait);s.controls?.remove();v.pause();v.style.visibility='';v.controls=s.native;
  v.removeAttribute('src');v.load();delete v.dataset.quality;
 }
 function seek(v,t){
  const s=videos.get(v);if(!s){v.currentTime=t;return}
  s.at=Math.min(s.d-.04,Math.max(0,t));s.ended=false;
  if(v.readyState>=1)v.currentTime=s.start+s.at;
  s.draw()
 }
 function play(v){
  const s=videos.get(v);if(!s)return v.play();
  s.wanted=true;
  if(s.ended||pos(v)>=s.d-.01)seek(v,0);
  return s.ready?v.play():Promise.resolve()
 }
 function attach(v,k,initial,run,speed,native,events={},preferLocal=false){
  release(v);
  const src=media(k,preferLocal);
  if(!src){delete v.dataset.quality;return false}
  const s={url:src.url,local:src.local,recordingStart:src.recordingStart,ready:false,ended:false,wanted:run,at:Math.min(src.duration-.04,Math.max(0,initial||0)),start:src.start,d:src.duration,abort:new AbortController(),native:v.controls,draw:()=>{}};
  videos.set(v,s);v.controls=false;v.muted=true;v.style.visibility='hidden';v.dataset.quality='original';v.disablePictureInPicture=true;
  const on=(n,fn)=>v.addEventListener(n,fn,{signal:s.abort.signal,capture:true});
  const valid=()=>videos.get(v)===s;
  function fallback(){
   if(!valid())return;const t=pos(v),go=s.wanted||!v.paused,rate=v.playbackRate;
   release(v);
   if(!src.local&&hasZip()){attach(v,k,t,go,rate,native,events,true);return}
   if(typeof events.onError==='function')events.onError();else notice('No se pudo cargar el vídeo.');

  }
  if(native){
   const bar=s.controls=document.createElement('div');bar.style.cssText='display:flex;align-items:center;gap:10px;padding:8px 10px;color:#fff;background:#17212b;';
   bar.innerHTML='<button style="min-width:50px;min-height:44px;color:#e4ff6b;font-size:15px">Ver</button><input type="range" min="0" step=".01" aria-label="Avance de la repetición" style="min-width:0;flex:1;accent-color:#e4ff6b;height:36px"><span style="font:13px system-ui;white-space:nowrap"></span>';
   v.after(bar);
   const [toggle,range,clock]=bar.children;
   range.style.minWidth="0";const speaker=document.createElement("button");bar.append(speaker);sonidoLocal(v,speaker);range.max=s.d;range.value=0;
   range.oninput=()=>seek(v,+range.value);
   toggle.onclick=()=>{if(v.paused)play(v).catch(()=>{});else v.pause()};
   on('click',()=>toggle.click());
   s.draw=()=>{const t=pos(v);toggle.textContent=s.ended?'Repetir':v.paused?'Ver':'Pausa';range.value=t;clock.textContent=t.toFixed(1)+' / '+s.d.toFixed(1)+' s';range.setAttribute('aria-valuetext',clock.textContent)}
  }
  function stop(){
   if(s.ended)return;
   s.ended=true;s.wanted=false;v.pause();v.currentTime=s.start+s.d-.04;
   s.draw();v.dispatchEvent(new Event('ended'))
  }
  function tick(){
   cancelAnimationFrame(s.frame);if(!valid()||!s.ready)return;
   if(!v.seeking&&!s.ended&&v.currentTime>=s.start+s.d-.006)return stop();
   s.draw();if(!v.paused&&!s.ended)s.frame=requestAnimationFrame(tick)
  }
  on('error',ev=>{ev.stopImmediatePropagation();fallback()});
  on('contextmenu',ev=>ev.preventDefault());
  function firstFrame(){
   if(!valid()||s.ready||v.seeking||v.readyState<2||Math.abs(v.currentTime-s.start-s.at)>.041)return;
   s.ready=true;v.style.visibility='';clearTimeout(s.wait);events.onReady?.();
   if(s.wanted)play(v).catch(()=>{s.wanted=false;s.draw()});
  }
  on('loadedmetadata',()=>{
   if(v.duration<s.start+s.d-.075)return fallback();
   v.playbackRate=speed;
   if(Math.abs(v.currentTime-s.start-s.at)>.006)v.currentTime=s.start+s.at;
   firstFrame();
  });
  on('loadeddata',firstFrame);on('canplay',firstFrame);
  on('seeked',()=>{firstFrame();tick()});
  on('play',()=>{s.wanted=true;tick()});on('playing',tick);
  on('pause',()=>{if(s.ready)s.wanted=false;s.draw()});
  on('timeupdate',tick);on('ended',()=>{s.ended=true;s.wanted=false;s.draw()});
  v.src=s.url;v.defaultPlaybackRate=v.playbackRate=speed;
  s.at=Math.min(s.d-.04,Math.max(0,initial||0));s.draw();
  s.wait=setTimeout(()=>{if(!s.ready)fallback()},12000);
  return true
 }
 addEventListener('pagehide',()=>{removeZip(false);for(const v of [...videos.keys()])release(v)});
 
 const files31=[];
 let recorded31=0;
 for(const f of spec.files){
  const first=recorded31;
  recorded31+=Math.round(f.seconds*100);
  files31.push({file:f.name,first,end:recorded31})
 }
 function local31(t,approx=false){
  if(!Number.isSafeInteger(t)||t<0||t>=recorded31)return null;
  const f=files31.find(f=>t<f.end);
  const start=Math.max(f.first,t-450);
  const end=Math.min(f.end,t+(approx?1120:780));
  return {file:f.file,start,dur:end-start,offset:start-f.first}
 }
 function covers31(key,t){
  if(!key||!Object.hasOwn(spec.windows,key))return false;
  const [file,start,dur]=spec.windows[key],f=files31.find(x=>x.file===file);
  if(!f)return false;
  if(!Number.isSafeInteger(t))return true;
  const lo=f.first+Math.round(start*100);
  return t>=lo&&t<lo+Math.round(dur*100)
 }
 function use31(t,approx,short=false,editorial=null){
  let w=local31(t,approx);
  if(!w)return null;
  if(editorial?.file===w.file&&typeof editorial.id==='string'&&/^[a-zA-Z0-9._:@-]+$/.test(editorial.id)){
   const from=Math.round(editorial.start*100),d=Math.round(editorial.duration*100),start=w.start-w.offset+from;
   if(Number.isSafeInteger(from)&&Number.isSafeInteger(d)&&d>0&&t>=start&&t<start+d&&mediaRange(w.file,from/100,d/100)){
    spec.windows[editorial.id]=[w.file,from/100,d/100];
    return {file:w.file,start,offset:from,dur:d,id:editorial.id};
   }
  }
  if(short){
   const next=window.motionTimeline.find(r=>r[0]>t+30)
   const duration=Math.max(65,Math.min(220,next?next[0]-t+12:155))
   const shift=Math.max(0,t-w.start-8)
   w.start+=shift;w.offset+=shift;w.dur=Math.min(w.dur-shift,duration+8)
  }
  const cut=publicSlice(w,t)||w;
  spec.windows['ventana-perfil31']=[cut.file,cut.offset/100,cut.dur/100];
  return cut
 }
 function profileWindow(t){
  const local=local31(t),w=local&&publicSlice(local,t);
  if(!w)return null;
  const id='perfil-instante-'+t
  spec.windows[id]=[w.file,w.offset/100,w.dur/100]
  return {id,at:(w.offset+t-w.start)/100}
 }
 // A single short preview follows the selected event in either map.
 let clearPreview
 function preview(host,t,run){
  clearPreview?.()
  const local=local31(t),w=local&&publicSlice(local,t);
  if(!w)return
  const next=window.motionTimeline?.find(r=>r[0]>t+30)
  const start=Math.max(w.offset,w.offset+t-w.start-8)
  const duration=Math.min(w.offset+w.dur-start,Math.max(80,Math.min(240,next?next[0]-t+18:155)))
  const key='mapa-instante'
  spec.windows[key]=[w.file,start/100,duration/100]
  const wrap=document.createElement('div'),v=document.createElement('video')
  wrap.className='mapPreview'
  wrap.style.cssText='max-width:380px;margin:12px auto;overflow:hidden;border-radius:10px'
  v.style.cssText='width:100%;aspect-ratio:16/9;display:block;background:#080b10'
  v.playsInline=true
  wrap.append(v);host.append(wrap)
  attach(v,key,0,run,1,true,{onError:()=>wrap.remove()})
  const check=setInterval(()=>{if(!wrap.isConnected||!wrap.getClientRects().length)dispose()},350)
  function dispose(){clearInterval(check);release(v);wrap.remove();clearPreview=null}
  clearPreview=dispose
 }
 return {preview,profileWindow,local31,covers31,use31,clipWindow,known,source,offset,length,setup,hide,release,attach,seek,play,pos,isEnded:v=>videos.get(v)?.ended??v.ended,linked:()=>true,media,mediaRange,recordingTime,missing,hasZip,toggleZip,zipState};
})();

;window.extraClips25=[{"id":"0253@195.83:shot","title":"Kike se complica y lo arregla con una mano","description":"Pilbi corta la salida de Kike y remata de cerca. Kike reacciona con la derecha; Churdu desvía el balón a córner ante la llegada de Lindi.","file":"MVI_0253.MP4","at":195.83,"team":"Negro","keeper":"Kike","shooter":"Pilbi","kind":"save","window":["MVI_0253.MP4",193.12,5.48],"cues":[["Kike intenta salir",193.98],["Pilbi corta",194.32],["Kike saca la mano",195.94],["Churdu desvía a córner",196.69]]},{"id":"MVI_0253:1322.00-1396.00:11","title":"Busi roza el gol de primeras","description":"Llega de cara y abre el pie, pero el remate sale junto al segundo palo.","file":"MVI_0253.MP4","at":1361.44,"team":"Negro","keeper":null,"shooter":"Busi","kind":"wide","window":["MVI_0253.MP4",1357.4,7.24]},{"id":"MVI_0253:1626.00-1698.00:16","title":"¡Pate la saca con el pie!","description":"Vics pone el balón al segundo palo. Migui remata a quemarropa y Pate mete el pie junto a la línea.","file":"MVI_0253.MP4","at":1648.22,"team":"Blanco","keeper":"Pate","shooter":"Migui","kind":"save","window":["MVI_0253.MP4",1644.56,6.88]},{"id":"MVI_0253:1698.00-1770.00:20","title":"Lindi se adelanta y remata fuera","description":"Les sirve raso. Lindi gana la posición, pero su remate no encuentra portería.","file":"MVI_0253.MP4","at":1744.21,"team":"Negro","keeper":null,"shooter":"Lindi","kind":"wide","window":["MVI_0253.MP4",1739.88,7.24]},{"id":"0255-R03","title":"Lindi encuentra la red por fuera","description":"Tras el amago ante Kike, Lindi llega al balón suelto y remata al lateral de la red.","file":"MVI_0255.MP4","at":868.52,"team":"Negro","keeper":null,"shooter":"Lindi","kind":"wide","window":["MVI_0255.MP4",864.24,7.08]},{"id":"0261-S01","title":"Cobo se hace grande ante Chelo","description":"Chelo recibe de frente con solo Cobo por delante. El portero frena el remate.","file":"MVI_0261.MP4","at":172.16,"team":"Blanco","keeper":"Cobo","shooter":"Chelo","kind":"save","window":["MVI_0261.MP4",168.28,7.24]}];
;window.extraProfileClips25=[{"id":"0255-T02","title":"Sauco bloca junto al palo","description":"Tras la disputa de Chelo y Busi, Sauco atrapa el balón con las dos manos y busca a Les.","file":"MVI_0255.MP4","at":92.64,"team":"Negro","player":"Sauco","kind":"defense","window":["MVI_0255.MP4",89.04,5.8],"ref":"recoveries:0255-T02"},{"id":"perfil25-0253@1433.04-cut","title":"Corta el pase raso de Lindi","description":"Migui cierra la línea de pase y Kitus asegura el balón.","file":"MVI_0253.MP4","at":1433.04,"team":"Blanco","player":"Migui","kind":"defense","window":["MVI_0253.MP4",1430.4,7.16],"ref":"blocks:0253@1433.04-cut"},{"id":"perfil25-0253@1492-turn","title":"Corte y salida con Churdu","description":"Migui corta el pase rival y encuentra a Churdu en la misma acción.","file":"MVI_0253.MP4","at":1490.84,"team":"Blanco","player":"Migui","kind":"defense","window":["MVI_0253.MP4",1487.4,8.6],"ref":"recoveries:0253@1492-turn"},{"id":"perfil25-0253@1580-control","title":"Se la queda y juega de tacón","description":"Migui recupera, protege y encuentra a Kitus con el tacón.","file":"MVI_0253.MP4","at":1580.57,"team":"Blanco","player":"Migui","kind":"defense","window":["MVI_0253.MP4",1576.2,8.16],"ref":"recoveries:0253@1580-control"},{"id":"perfil25-MVI_0253:1545.00-1626.00:23","title":"Anticipación y salida en conducción","description":"Migui se interpone en el pase de Sauco y sale con la pelota.","file":"MVI_0253.MP4","at":1611.36,"team":"Blanco","player":"Migui","kind":"defense","window":["MVI_0253.MP4",1609.2,8.44],"ref":"recoveries:MVI_0253:1545.00-1626.00:23"},{"id":"perfil25-0255-T05","title":"Del robo al pase entre líneas","description":"Migui aprovecha el mal control de Les y abre hacia Chelo.","file":"MVI_0255.MP4","at":187.48,"team":"Blanco","player":"Migui","kind":"defense","window":["MVI_0255.MP4",183.2,8.84],"ref":"recoveries:0255-T05"},{"id":"perfil25-0261-D13","title":"Recibe de Churdu y se va de Pate","description":"Migui recibe de banda, supera a Pate y remata. Cobo aleja el balón.","file":"MVI_0261.MP4","at":43.84,"team":"Blanco","player":"Migui","kind":"attack","window":["MVI_0261.MP4",41.2,5.68],"ref":"0261-D13"}];

window.extraProfileClips25.push(...window.cortesRevisados)
