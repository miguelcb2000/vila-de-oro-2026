'use strict';
window.LaPistaPremios=(()=>{
 const version=1, context='LaPista.premios.v1', iterations=600000;
 const positions={portero:'Portero',cierre:'Cierre',ala:'Ala',pivote:'Pívot',universal:'Universal'};
 const gradeReference=7.5,keeperMinShare=.20,keeperLeaderFactor=.60,keeperSavePrior=8,keeperMinShots=5,keeperAssistValue=.25;
 const keeperRule=`Para optar al quinteto en portería, el mínimo de cada equipo es el menor entre el ${100*keeperMinShare} % del partido y el ${100*keeperLeaderFactor} % del tiempo en portería de su portero más utilizado.`;
 const roleKeys=['portero','cierre','ala','pivote'];
 const formationRoles={rombo:['portero','cierre','ala','ala','pivote'],'2-2':['portero','cierre','cierre','pivote','pivote'],'4-0':['portero','universal','universal','universal','universal']};
 // Las fuentes y sus turnos son públicos; el cálculo solo se ejecuta tras la validación del archivo privado.
 // Las opciones son para verificar-notas.cjs: la interfaz no admite alterar pesos ni nombres.
 function universalGrade(attack,passes,defense,balance='harmonic'){
  if(balance==='arithmetic')return (attack+passes+defense)/3
  if(balance==='geometric')return Math.cbrt(attack*passes*defense)
  if(balance==='minimum')return Math.min(attack,passes,defense)
  return Math.min(attack,passes,defense)<=0?0:3/(1/attack+1/passes+1/defense)
 }
 let grades
 function prepare(players,events,losses={},options={}){
  const names=Object.keys(players), split=window.premiosTurnos
  if(split?.v!==1||!names.every(n=>split.byPlayer[n]))throw Error('Falta el reparto por turnos de esta revisión.')
  const {volumePrior=20,savePrior=keeperSavePrior,outlet=.2,caution=.5,overlap=.5,eligibility='standard',observedCs=18000,balance='harmonic'}=options
  const sum=f=>names.reduce((acc,n)=>acc+f(n),0)
  const mean=(num,den)=>sum(num)/Math.max(1,sum(den))
  const smooth=(x,k,avg,prior)=>(x+prior*avg)/(k+prior)
  function conservative(x,k,avg,prior){
   const rate=smooth(x,k,avg,prior)
   return Math.max(0,rate-caution*Math.sqrt(rate*(1-rate)/(k+prior+1)))
  }
  const evidence=split.byPlayer,keeperLeaders=new Map()
  for(const name of names){
   const team=players[name].team;
   keeperLeaders.set(team,Math.max(keeperLeaders.get(team)||0,evidence[name].keeperCs));
  }
  const keeperThreshold=name=>Math.min(keeperMinShare*split.durationCs,keeperLeaderFactor*keeperLeaders.get(players[name].team))
  const rateable=e=>e.keeperCs>0&&e.faced>0
  const eligible=name=>{
   const e=evidence[name];
   return rateable(e)&&(eligibility==='five'?e.faced>=5:eligibility==='observed'?e.observedCs>=observedCs:eligibility==='played'||e.keeperCs>=keeperThreshold(name))
  }
  const minutes=n=>(evidence[n].fieldCs+evidence[n].keeperCs)/6000
  const fieldMinutes=n=>evidence[n].fieldCs/6000
  const keeperMinutes=n=>evidence[n].keeperCs/6000
  const minutesAll=sum(minutes)
  const rateCount=(c,u,t)=>options.playable==null?window.mapasPases.accuracy(c,t-c-u,u,t).n:c+(options.playable?u:0)
  const pool={}
  for(const n of names){
   const p=players[n],e=evidence[n],q=p.passes
   const faced=events.filter(r=>r.keeper===n&&(r.kind==='goal'||r.kind==='save'))
   if(e.faced!==faced.length||e.saved!==faced.filter(r=>r.kind==='save').length)throw Error('Turnos desactualizados.')
   const complete=rateCount(q.completed,q.deliveredWithoutControl||0,q.attempts)
   const delivered=rateCount(e.completed,e.playable,e.passAttempts)
   pool[n]={
    complete,delivered,passes:complete-delivered,attempts:q.attempts-e.passAttempts,
    controlled:q.completed-e.completed,
    total:p.shots.total-e.shots,target:p.shots.onTarget-e.target,
    production:2*(p.goals-e.goals)+p.assists-e.assists,
    blocks:p.blocks-e.blocks,recovery:p.recoveries-e.recoveries-overlap*(e.shared-e.keeperShared),
    losses:(losses[n]||0)-e.losses
   }
  }
  const target=mean(n=>players[n].shots.onTarget,n=>players[n].shots.total)
  const completion=mean(n=>pool[n].complete,n=>players[n].passes.attempts)
  const saves=mean(n=>evidence[n].saved,n=>evidence[n].faced)
  const distribution=mean(n=>pool[n].delivered,n=>evidence[n].passAttempts)
  const fieldTarget=mean(n=>pool[n].target,n=>pool[n].total)
  const fieldPass=mean(n=>pool[n].passes,n=>pool[n].attempts)
  function volume(f,time=fieldMinutes){
   const avg=mean(f,time)
   return n=>{
    const v=smooth(f(n),time(n),avg,volumePrior)
    return avg?10*v/(v+avg):5
   }
  }
  const production=volume(n=>pool[n].production), cutting=volume(n=>pool[n].blocks)
  const recovery=volume(n=>pool[n].recovery), risk=volume(n=>pool[n].losses)
  const creation=volume(n=>pool[n].controlled)
  const allPasses=volume(n=>players[n].passes.completed,minutes)
  const rules='MVP por impacto: 4 por gol, 3 por asistencia, 0,45 por corte, 0,30 por recuperación y −0,50 por pérdida. Si coinciden corte y recuperación del mismo jugador en el mismo instante, la recuperación aporta la mitad. Cada parada a un tiro a puerta suma 1,5 y cada gol encajado resta 0,5. Los toques sin tiro a puerta (*) no puntúan. Acierto frente a la media: 0,50 por tiro a puerta y 0,08 por pase por encima de lo esperado. El ajuste por minutos estimados no supera el 10 %. Desempate por asistencias directas. Ataque = 60 % producción (2 × goles + asistencias), 30 % precisión y 10 % conservación. Defensa = 55 % cortes y 45 % recuperaciones ajustadas. Pases = 80 % acierto y 20 % volumen completado. La ficha incluye todos los pases; para cada puesto se usan los de ese rol. Media de campo = 40 % ataque, 40 % defensa y 20 % pases. Si hay muestra suficiente tanto en campo como en portería, la media combina ambos roles según el tiempo en cada uno.'
  const method='Ataque, defensa, pases y portería comparten la misma referencia: 7,5 para el rendimiento medio del partido, ponderado por tiempo jugado. En portería, el porcentaje de paradas se acerca al del partido con el peso de '+savePrior+' tiros de referencia, sin sumarlos a las estadísticas. Una asistencia dada desde portería suma 0,25 a la nota de ese puesto, hasta 0,5; en el MVP general ya cuenta y no se suma dos veces.'
  const roles='Cierre: 60 % defensa, 30 % pases y 10 % ataque. Ala: 40 % ataque, 40 % pases y 20 % defensa. Pívot: 65 % ataque, 25 % pases y 10 % defensa. Universal (4–0): media armónica de ataque, pases y defensa. Portero: 80 % paradas y 20 % salida cuando hay ambas muestras; sin salidas, se valora solo la parada. '+keeperRule+' Se elige la mejor suma sin repetir jugadores.'
  const attack=n=>.6*production(n)+3*smooth(pool[n].target,pool[n].total,fieldTarget,3)+.1*(10-risk(n))
  const defense=n=>.55*cutting(n)+.45*recovery(n)
  function scaleArea(raw,time=fieldMinutes,valid=()=>true){
   const ref=mean(n=>valid(n)?time(n)*raw(n):0,n=>valid(n)?time(n):0)
   return n=>{
    if(!valid(n))return null
    const v=raw(n)
    if(v===ref)return gradeReference
    return v<ref?gradeReference*v/Math.max(ref,1e-8):gradeReference+(10-gradeReference)*(v-ref)/Math.max(10-ref,1e-8)
   }
  }
  const attackGrade=scaleArea(attack),defenseGrade=scaleArea(defense)
  const fieldPassGrade=scaleArea(n=>8*smooth(pool[n].passes,pool[n].attempts,fieldPass,10)+.2*creation(n))
  const passGradeAll=scaleArea(n=>8*smooth(pool[n].complete,players[n].passes.attempts,completion,10)+.2*allPasses(n),minutes,n=>players[n].passes.attempts>0)
  const keeperGrade=scaleArea(n=>{
   const e=evidence[n],saved=conservative(e.saved,e.faced,saves,savePrior)
   return 10*(e.passAttempts?(1-outlet)*saved+outlet*conservative(pool[n].delivered,e.passAttempts,distribution,10):saved)
  },keeperMinutes,n=>rateable(evidence[n]))
  const all={}
  for(const name of names){
   const p=players[name],q=p.passes,e=evidence[name],x=pool[name],field=e.fieldCs>0
   const a=attackGrade(name),d=defenseGrade(name)
   const b=fieldPassGrade(name),passGrade=passGradeAll(name)
   const rawKeeper=keeperGrade(name),keeperAssist=Math.min(.5,keeperAssistValue*e.assists)
   const goal=rawKeeper==null?null:Math.min(10,rawKeeper+keeperAssist)
   const sufficient=eligible(name)
   const parts={Ataque:field?a:null,Defensa:field?d:null,Pases:passGrade,Portería:sufficient||!field?goal:null}
   const position={portero:goal,universal:field?universalGrade(a,b,d,balance):null,
    cierre:field?.6*d+.3*b+.1*a:null,ala:field?.4*a+.4*b+.2*d:null,pivote:field?.65*a+.25*b+.1*d:null}
   // A brief spell in goal does not move a field player's overall card rating.
   const fieldAreas=field?[{label:'Ataque',note:a,weight:.4},{label:'Defensa',note:d,weight:.4},{label:'Pases',note:b,weight:.2}]:[]
   const fieldOverall=field?fieldAreas.reduce((acc,x)=>acc+x.note*x.weight,0):null
   const overall=!field?goal:sufficient?(fieldOverall*e.fieldCs+goal*e.keeperCs)/(e.fieldCs+e.keeperCs):fieldOverall
   const share=field?(sufficient?e.keeperCs/(e.fieldCs+e.keeperCs):0):goal==null?0:1
   const meanBreakdown=fieldAreas.map(x=>({...x,weight:x.weight*(1-share)}))
   if(share)meanBreakdown.push({label:'Portería',note:goal,weight:share})
   const finishing=4*p.goals+3*p.assists+.5*(p.shots.onTarget-target*p.shots.total)
   const ball=.08*(x.complete-completion*q.attempts)-.5*(losses[name]||0)
   const defending=.45*p.blocks+.30*(p.recoveries-overlap*e.shared)
   const keeping=goal==null?0:1.5*e.saved-.5*(e.faced-e.saved)
   const raw=finishing+ball+defending+keeping
   const bonus=Math.max(-.1,Math.min(.1,Math.sqrt((minutesAll/names.length+20)/(minutes(name)+20))-1))
   const impact=raw+Math.abs(raw)*bonus
   const contributions={Ataque:finishing,Posesión:ball,Defensa:defending,Portería:keeping,Minutos:impact-raw}
   const stars=window.LaPistaFrontal?.keeperStars?.(name).length||0
   const keeperShare=100*e.keeperCs/split.durationCs;
   const timePct=new Intl.NumberFormat('es-ES',{maximumFractionDigits:1});
   const workload=timePct.format(keeperShare)+' % del partido en portería';
   const minimumMet=e.keeperCs>=keeperThreshold(name)
   const shortTurn=minimumMet?'':' · Mínimo para puntuar en su equipo: '+timePct.format(100*keeperThreshold(name)/split.durationCs)+' % del partido en portería';
   const sample=e.keeperCs?(workload+' · ')+(stars?(e.saved+stars)+' paradas ('+e.saved+'/'+e.faced+' a puerta + '+stars+'*)':e.faced?e.saved+'/'+e.faced+' paradas':'Sin tiros recibidos')+(e.passAttempts?' · '+x.delivered+'/'+e.passAttempts+' salidas':'')+(e.assists?' · '+e.assists+' '+(e.assists===1?'asistencia':'asistencias')+' desde portería':'')+shortTurn:''
   all[name]={parts,overall,meanBreakdown,impact,contributions,attempts:e.faced,playedKeeper:e.keeperCs>0,eligibleKeeper:sufficient,keeperShare,...position,
    direct:p.assists-(p.reboundAssists||0),sample,keeperOutlet:e.passAttempts?{delivered:x.delivered,attempts:e.passAttempts}:null,
    detail:'≈'+Math.round(minutes(name))+' min'+(p.shots.total?' · '+p.shots.onTarget+'/'+p.shots.total+' a puerta':'')+(q.attempts?' · '+x.complete+'/'+q.attempts+' pases':'')+' · '+(losses[name]||0)+' pérdidas'+(sample?' · '+sample:'')}
  }
  function formation(shape){
   let best=[],top=-1,direct=-1
   const lineup=[],used=new Set()
   function visit(i,score,count){
    const role=formationRoles[shape][i]
    if(!role){
     if(score>top+1e-8||Math.abs(score-top)<1e-8&&count>direct){best=lineup.slice();top=score;direct=count}
     return
    }
    for(const name of names){
     const n=all[name][role]
     if(role==="portero"&&!all[name].eligibleKeeper)continue
     if(!Number.isFinite(n)||used.has(name))continue
     if(i&&lineup[i-1].role===role&&lineup[i-1].name>=name)continue
     used.add(name);lineup.push({name,role,n})
     visit(i+1,score+n,count+all[name].direct)
     lineup.pop();used.delete(name)
    }
   }
   visit(0,0,0);return best
  }
  return {all,rules,roles,method,formation}
 }
 let ledger
 const bestMvp=all=>Object.keys(all).sort((a,b)=>all[b].impact-all[a].impact||all[b].direct-all[a].direct)[0];
 window.matchGrades=Object.freeze({
  configure(players,events,losses){ledger??=[players,events,losses]},
  get current(){return grades}
 })
 const own=(o,k)=>Object.hasOwn(o,k);
 const text=(s,n)=>typeof s==='string'&&s.trim().length>0&&s.length<=n;
 function base64(s,max,exact){
  if(typeof s!=='string'||s.length>4*Math.ceil(max/3)||!/^[A-Za-z0-9+/]+={0,2}$/.test(s))throw Error();
  const values=Uint8Array.from(atob(s),x=>x.charCodeAt(0));
  if(values.length>max||exact!=null&&values.length!==exact)throw Error();
  return values;
 }
 async function unlock(source,pass){
  if(source?.v!==version||!window.isSecureContext||!crypto.subtle||!pass||pass.length>512)throw Error();
  const salt=base64(source.salt,16,16), iv=base64(source.iv,12,12);
  const bytes=base64(source.ciphertext,65536), encoder=new TextEncoder();
  const secret=await crypto.subtle.importKey('raw',encoder.encode(pass),'PBKDF2',false,['deriveKey']);
  const aes=await crypto.subtle.deriveKey({name:'PBKDF2',hash:'SHA-256',salt,iterations},secret,{name:'AES-GCM',length:256},false,['decrypt']);
  const result=await crypto.subtle.decrypt({name:'AES-GCM',iv,additionalData:encoder.encode(context)},aes,bytes);
  const buffer=new Uint8Array(result);
  try{return JSON.parse(new TextDecoder('utf-8',{fatal:true}).decode(buffer))}finally{buffer.fill(0)}
 }
 function validate(doc,names){
  const valid=new Set(names);
  if(doc?.v!==version||!valid.has(doc.mvp?.name)||!text(doc.mvp?.reason,1200))throw Error();
  if(Object.keys(doc.ratings||{}).length!==valid.size||!names.every(n=>own(doc.ratings,n)))throw Error();
  for(const name of names){
   const ratings=doc.ratings[name];
   if(!roleKeys.every(r=>own(ratings,r)&&Number.isFinite(ratings[r])&&ratings[r]>=0&&ratings[r]<=100))throw Error();
  }
  for(const [shape,roles] of Object.entries(formationRoles)){
   const lineup=doc.formations?.[shape];
   if(!Array.isArray(lineup)||lineup.length!==5||new Set(lineup.map(x=>x.name)).size!==5||
      lineup.some((x,i)=>!valid.has(x.name)||x.role!==roles[i]))throw Error();
  }
  return doc;
 }
 function mount(host,{names,portrait,dialog,title,triggerClose}){
  const el=(tag,copy)=>{const a=document.createElement(tag);if(copy!=null)a.textContent=copy;return a};
  const source=window.LaPistaPremiosPayload;
  host.dataset.awardsVault='';
  const form=el('form'), hint=el('p'), content=el('div');
  content.dataset.privateContent='';content.hidden=true;
  const length=7;
  const label=el('label','Contraseña'), pass=el('input'), pin=el('span'), slots=el('span');
  pin.className='awardPin';slots.className='awardSlots';slots.setAttribute('aria-hidden','true');
  const cells=Array.from({length},()=>{const slot=el('span');slot.dataset.pinSlot='';slots.append(slot);return slot});
  pass.type='password';pass.autocomplete='off';pass.autocapitalize='none';pass.spellcheck=false;
  pass.setAttribute('autocorrect','off');pass.setAttribute('enterkeyhint','go');pass.required=true;
  pass.setAttribute('aria-describedby','award-hint award-status');hint.id='award-hint';
  function paint(){
   const count=pass.value.length, start=pass.selectionStart??count, end=pass.selectionEnd??start;
   cells.forEach((cell,i)=>{
    cell.classList.toggle('filled',i<count);
    cell.classList.toggle('cursor',start===end?i===Math.min(start,length-1):i>=start&&i<end);
   });
  }
  for(const event of ['focus','input','keyup','select','selectionchange','click'])pass.addEventListener(event,paint);
  pass.addEventListener('input',()=>{
   const tooLong=pass.value.length>length;
   pass.setAttribute('aria-invalid',String(tooLong));
   state.textContent=tooLong?'La contraseña tiene siete caracteres.':'';
  });
  pass.addEventListener('click',ev=>{
   if(!ev.detail||pass.readOnly)return;
   const box=pin.getBoundingClientRect();
   const i=Math.min(pass.value.length,Math.max(0,Math.floor(length*(ev.clientX-box.left)/box.width)));
   pass.setSelectionRange(i,Math.min(pass.value.length,i+1));paint();
  });
  function clearPassword(){pass.value='';pass.removeAttribute('aria-invalid');paint()}
  pin.append(pass,slots);label.append(pin);
  const submit=el('button','Desbloquear');submit.type='submit';
  const state=el('small');state.id='award-status';state.setAttribute('role','status');
  form.append(label,submit,state);
  host.append(hint,form,content);
  const canUnlock=!!source&&window.isSecureContext&&!!window.crypto?.subtle;
  hint.textContent=!source?'El MVP y el quinteto se publicarán cuando estén revisadas las estadísticas.':canUnlock?'7 caracteres · Distingue mayúsculas y minúsculas.':'Abre La Pista desde un archivo local o desde HTTPS para desbloquear los premios.';
  form.hidden=!canUnlock;
  let revision=0,from=null,target='mvp',sessionDoc=null,paintEdition;
  function open(which='mvp',trigger=null){
   if(!dialog||dialog.open)return;
   target=names.includes(which)?which:which==='quinteto'?'quinteto':which==='cartas'?'cartas':'mvp';
   title.textContent=names.includes(target)?'Notas de '+target:target==='cartas'?'Cartas evolucionadas':'MVP y quinteto ideal';
   from=trigger||document.activeElement;
   resetVault(false,false);
   dialog.showModal();
   if(sessionDoc){show(sessionDoc);return}
   if(canUnlock)pass.focus();else triggerClose.focus();
   dialog.scrollTop=0;
  }
  function dismiss(restore=true){
   const trigger=from;from=null;
   resetVault(false,false);
   if(dialog?.open)dialog.close();
   if(restore&&trigger?.isConnected&&trigger.getClientRects().length)trigger.focus({preventScroll:true});
  }
  if(dialog){
   triggerClose.onclick=()=>dismiss();
   dialog.oncancel=ev=>{ev.preventDefault();dismiss()};
   dialog.addEventListener('close',()=>{if(from&&!dialog.open)dismiss()});
  }
  let view,clearPage;
  function lock(focus=false){
   clearPage?.();clearPage=null;
   paintEdition?.(null);
   resetVault(false,true)
   if(focus)view?.unlock.focus()
  }
  function resetVault(focus,forget){
   if(forget){
    sessionDoc=null;grades=null
    window.dispatchEvent(new Event('gradeschanged'))
   }
   revision++;clearPassword();pass.readOnly=false;submit.disabled=false;state.textContent='';
   content.replaceChildren();content.hidden=true;form.hidden=!canUnlock;hint.hidden=false;
   if(focus&&canUnlock)pass.focus();
  }
  function show(doc){
   if(doc.status==='pending'){
    const close=el('button','Volver a bloquear');close.type='button';close.onclick=()=>lock(true);
    content.replaceChildren(el('p','Las valoraciones aún no están publicadas.'),close);
    state.textContent='';hint.hidden=true;form.hidden=true;content.hidden=false;close.focus();
    return;
   }
   if(names.includes(target)){
    if(!grades?.formation){
     const previous=grades?.all||{},computed=prepare(...ledger);
     grades={all:{...previous,[target]:computed.all[target]},rules:computed.rules,method:computed.method};
    }
    dismiss(false);
    window.dispatchEvent(new Event('gradeschanged'));
    return;
   }
   if(target==='cartas'){
    const {all}=grades?.formation?grades:prepare(...ledger),winner=bestMvp(all);
    const edition=Object.fromEntries(names.map(name=>{
     const mean=all[name].overall;
     return [name,{rating:Number.isFinite(mean)?Math.round(10*mean):null,mvp:name===winner}];
    }));
    const trigger=from;
    dismiss(false);
    paintEdition?.(edition);
    trigger?.focus({preventScroll:true});
    return;
   }
   if(!grades?.formation)grades=prepare(...ledger);
   const {grid,hero,team,cards,pitch,unlock,heroHint,teamHint,extra}=view;
   const targetTitle=(target==='quinteto'?team:hero).querySelector('h2');
   targetTitle.tabIndex=-1;
   if(clearPage){from=null;dialog.close();targetTitle.focus({preventScroll:true});return}
   const tone=new Intl.NumberFormat('es-ES',{minimumFractionDigits:2,maximumFractionDigits:2});
   const note=(n,role)=>n.toFixed(role==='portero'?2:1).replace('.',',');
   const bestName=bestMvp(grades.all);
   const winner=grades.all[bestName];
   const head=el('div');head.className='awardWinner';
   const copy=el('div'),name=el('h3',bestName);name.className='awardHeroName';
   const score=el('strong',tone.format(winner.impact));score.dataset.awardScore='';
   const points=el('div');points.className='awardHeroScore';points.append(score,el('span','puntos MVP'));
   const p=ledger[0][bestName];
   const saved=ledger[1].filter(e=>e.keeper===bestName&&e.kind==='save').length;
   const stats=el('dl');stats.className='awardHeroStats';
   const stat=(label,value)=>{const item=el('div');item.append(el('dt',label),el('dd',value));stats.append(item)};
   const starStops=window.LaPistaFrontal?.keeperStars?.(bestName).length||0;
   if(saved&&saved>=p.goals+p.assists&&winner.attempts)stat('Paradas',starStops?(saved+starStops)+' ('+starStops+'*)':saved+'/'+winner.attempts);
   else stat('Goles + asist.',p.goals+' + '+p.assists);
   if(p.shots.total)stat('A puerta',p.shots.onTarget+'/'+p.shots.total);
   else stat('Recuperaciones',String(p.recoveries));
   if(p.passes.attempts)stat('Pases completos',p.passes.completed+'/'+p.passes.attempts);
   function profile(player,label='Ver ficha ›'){
    const a=el('a',label);a.href='#perfil/'+player;return a;
   }
   const profileLink=profile(bestName);profileLink.className='awardHeroLink';
   copy.append(name,points,profileLink);head.append(copy);
   const cutout=window.LaPistaEditionPortraits?.[bestName];
   const heroArt=cutout?el('div'):portrait?.(bestName,'hero');
   if(heroArt){
    heroArt.classList.add('awardHeroArt');head.append(heroArt);
    if(cutout){
     heroArt.classList.add('awardHeroCutout');
     const image=el('img');image.alt='';image.width=540;image.height=810;
     image.onerror=()=>{
      const fallback=portrait?.(bestName,'hero');
      if(fallback){fallback.classList.add('awardHeroArt');heroArt.replaceWith(fallback)}
     }
     image.src=cutout;heroArt.append(image)
    }
   }
   const areas=el('section');areas.className='awardAreas';areas.dataset.awardAreas='';
   const areaHead=el('div'),overall=el('strong',Number.isFinite(winner.overall)?note(winner.overall):'—');
   overall.className='awardOverall';
   overall.append(el('small',' / 10'));
   areaHead.append(el('h3','Media del partido'),overall);
   const areaList=el('dl'),weightFmt=new Intl.NumberFormat('es-ES',{style:'percent',maximumFractionDigits:1});
   for(const {label,note:value,weight} of winner.meanBreakdown){
    const row=el('div'),dd=el('dd'),bar=el('span'),share=el('small',weightFmt.format(weight));
    row.dataset.awardArea=label;
    share.setAttribute('aria-label',weightFmt.format(weight)+' de la media');
    bar.setAttribute('aria-hidden','true');
    bar.style.setProperty('--award-area-score',Math.round(value*10)+'%');
    dd.append(el('strong',note(value)),share,bar);
    row.append(el('dt',label),dd);areaList.append(row);
   }
   areas.append(areaHead,areaList);
   const breakdown=el('details');breakdown.className='awardBreakdown';
   const contributions=el('dl');
   for(const [key,value] of Object.entries(winner.contributions)){
    const row=el('div');
    row.append(el('dt',key),el('dd',(value>0?'+':'')+tone.format(value)));
    contributions.append(row);
   }
   breakdown.append(el('summary','Desglose de puntos'),contributions);

   const cardSlots=Array.from(cards.children),maskedSlots=cardSlots.map(slot=>Array.from(slot.childNodes));
   const five=el('ol');five.className='awardPitchSlots';
   const ns='http://www.w3.org/2000/svg';
   function symbol(cls,box,attrs,paths){
    const svg=document.createElementNS(ns,'svg');
    for(const [key,value] of Object.entries({class:cls,viewBox:box,'aria-hidden':'true',...attrs}))svg.setAttribute(key,value);
    for(const p of paths){
     const path=document.createElementNS(ns,'path');
     for(const [key,value] of Object.entries(p))path.setAttribute(key,value);
     svg.append(path);
    }
    return svg;
   }
   // Reuse the markings and shirt outline from Equipos → Alineación inicial, at the award pitch's vertical proportions.
   const courtLines=symbol('awardTeamPitchLines','0 0 350 292',{fill:'none',stroke:'currentColor',preserveAspectRatio:'none'},[
    {d:'M8 7h334v271H8ZM120 7a55 48 0 0 0 110 0M51 278a99 84 0 0 1 99-84h50a99 84 0 0 1 99 84M151 278v7h48v-7M8 270q8 0 8 8m318 0q0-8 8-8','vector-effect':'non-scaling-stroke'},
    {d:'M145 278h60','stroke-width':'2'}
   ]);
   const shirt=()=>symbol('awardShirt','0 0 28 28',{fill:'currentColor','stroke-width':'1.1','stroke-linejoin':'round'},[
    {d:'M4 6 10 3c2 3 6 3 8 0l6 3 3 6-5 3-2-3v13H8V12l-2 3-5-3Z'},
    {d:'M10 3c1 6 7 6 8 0M2 10l5 3m14 0 5-3',fill:'none'}
   ]);
   const spotlight=el('div');spotlight.className='awardFocus';spotlight.setAttribute('aria-live','polite');
   const bench=el('section');bench.className='awardBench';bench.dataset.awardBench='';
   const benchTitle=el('h3','Suplentes');benchTitle.id='premios-suplentes';
   const benchHint=el('p','Un portero y dos jugadores por su encaje en este sistema.');
   const benchList=el('ol');benchList.className='awardBenchList';
   bench.setAttribute('aria-labelledby',benchTitle.id);bench.append(benchTitle,benchList,benchHint);
   function starterLink(x,variant){
    const button=profile(x.name,'');button.className='awardStarter '+variant;
    button.dataset.name=x.name;button.dataset.role=x.role;
    button.dataset.team=ledger[0][x.name].team;
    const rating=el('strong',note(x.n,x.role));rating.dataset.awardScore='';rating.className='awardStarterScore';
    const avatar=el('span');avatar.className='awardStarterFace';
    if(variant!=='in-card')avatar.append(shirt());
    if(variant!=='on-pitch'){
     const circle=portrait?.(x.name,'pitch');if(circle)avatar.append(circle);
    }
    const label=x.label||positions[x.role];
    const player=el('b',x.name),role=el('span',label);role.className='awardStarterRole';
    button.append(avatar,player,role,rating);
    button.setAttribute('aria-label','Ver perfil de '+x.name+', '+label+', '+note(x.n,x.role)+' sobre 10'+(x.reserve?', suplente':''));
    return button;
   }
   const controls=el('div');controls.className='awardLineupControls';
   const shape=el('select');shape.setAttribute('aria-label','Alineación');
   const shapeLabel=el('label',null);
   const srLabel=el('span','Alineación');srLabel.className='awardSrOnly';
   shapeLabel.append(srLabel,shape);
   controls.append(shapeLabel,el('small','Nota del puesto / 10'));
   for(const [key,name] of [['rombo','1–2–1'],['2-2','2–2'],['4-0','4–0']])shape.append(new Option(name,key));
   function reservePlayers(starters){
    if(starters.length!==5)return [];
    const used=new Set(starters.map(x=>x.name));
    const remaining=names.filter(name=>!used.has(name));
    const options=new Set(starters.filter(x=>x.role!=='portero').map(x=>x.role));
    const sortNote=(a,b)=>b.n-a.n||grades.all[b.name].direct-grades.all[a.name].direct||a.name.localeCompare(b.name,'es');
    const keeper=remaining.filter(name=>grades.all[name].eligibleKeeper&&Number.isFinite(grades.all[name].portero))
     .map(name=>({name,role:'portero',n:grades.all[name].portero,reserve:true})).sort(sortNote)[0];
    const fields=remaining.filter(name=>name!==keeper?.name).map(name=>Array.from(options,role=>({name,role,n:grades.all[name][role],reserve:true}))
     .filter(x=>Number.isFinite(x.n)).sort(sortNote)[0]).filter(Boolean).sort(sortNote);
    const selected=[...(keeper?[keeper]:[]),...fields.slice(0,keeper?2:3)];
    benchHint.textContent=keeper?'Mejor portero libre y dos por su encaje en el sistema.':'Mejores alternativas de campo para este sistema.';
    return selected;
   }
   function setFormation(){
    const selected=shape.value;
    const starters=grades.formation(selected).map((player,i)=>{
     const label=player.role==='portero'?'Portería':player.role==='ala'&&selected==='rombo'?(i===2?'Ala izquierda':'Ala derecha'):positions[player.role];
     return {...player,label};
    });
    cards.dataset.fiveList='';cards.dataset.shape=selected;
    five.dataset.fiveList='';five.dataset.shape=selected;
    for(const [i,slot] of cardSlots.entries()){
     slot.replaceChildren(...(starters[i]?[starterLink(starters[i],'in-card')]:maskedSlots[i]))
    }
    five.replaceChildren(...starters.map(x=>{const li=el('li');li.append(starterLink(x,'on-pitch'));return li}));
    const substitutes=reservePlayers(starters);
    bench.hidden=!substitutes.length;
    benchList.replaceChildren(...substitutes.map(x=>{const li=el('li');li.append(starterLink(x,'in-bench'));return li}));
    spotlight.hidden=starters.length>0;
    spotlight.textContent=starters.length?'':'No hay quinteto para esta formación.';
   }
   shape.onchange=setFormation;

   const ranks=el('ol');ranks.dataset.ratingList='';
   const ranking=el('section');ranking.className='awardRanking';
   const rankHeader=el('div');rankHeader.className='awardRankHeader';
   const rankHeading=el('h3','Clasificación');rankHeading.id='premios-clasificacion';
   ranking.setAttribute('aria-labelledby',rankHeading.id);
   const metric=el('small','Nota sobre 10');
   rankHeader.append(rankHeading,metric);
   const filters=el('div');filters.className='awardFilters';filters.setAttribute('role','group');filters.setAttribute('aria-label','Clasificación');
   const rankRule=el('p',keeperRule);rankRule.className='awardRankRule';
   function renderRanking(value){
    const keep=value==='portero';rankRule.hidden=!keep
    metric.textContent=value==='impact'?'Puntos MVP':'Nota sobre 10';
    for(const filter of filters.children)filter.setAttribute('aria-pressed',String(filter.dataset.metric===value));
    const rows=names.map(n=>[n,grades.all[n][value]]).filter(([n,v])=>keep?grades.all[n].playedKeeper:Number.isFinite(v)).sort((a,b)=>{
     if(keep){
      const eligibleDiff=Number(grades.all[b[0]].eligibleKeeper)-Number(grades.all[a[0]].eligibleKeeper);
      if(eligibleDiff)return eligibleDiff;
      if(!grades.all[a[0]].eligibleKeeper)return grades.all[b[0]].keeperShare-grades.all[a[0]].keeperShare||a[0].localeCompare(b[0],'es');
     }
     return b[1]-a[1]||grades.all[b[0]].direct-grades.all[a[0]].direct||a[0].localeCompare(b[0],'es')
    });
    let last,rank;
    ranks.replaceChildren(...rows.map(([n,v],i)=>{
     const rated=!keep||grades.all[n].eligibleKeeper;
     if(rated){if(v!==last)rank=i+1;last=v}
     const li=el('li'),pos=el('span',rated?String(rank):'—'),name=profile(n,n),score=el(rated?'strong':'small',rated?tone.format(v):'Sin puesto');
     if(rated){li.value=rank;li.dataset.rank=String(rank)}
     pos.className='awardRankNumber';pos.setAttribute('aria-hidden','true');
     if(keep){const label=el('div');label.className='awardKeeperLabel';label.append(name,el('small',grades.all[n].sample));li.append(pos,label,score)}
     else li.append(pos,name,score)
     return li
    }));
   }
   for(const [key,name] of [['impact','Impacto del partido'],...roleKeys.map(k=>[k,positions[k]])]){
    const b=el('button',name);b.type='button';b.dataset.metric=key;b.onclick=()=>renderRanking(key);filters.append(b)
   }
   renderRanking('impact');
   ranking.append(rankHeader,filters,rankRule,ranks);
   const detail=el('details');detail.className='awardMethod';
   const method=el('ul');
   for(const line of [
    'Puntos MVP: cuentan goles, asistencias y paradas, además de la defensa, las pérdidas y el acierto.',
    'Nota por puesto: el cierre valora más la defensa, el ala combina pase y ataque, y el pívot prioriza el remate. El portero combina paradas y salida de balón.',
    'El quinteto maximiza la suma de las cinco notas sin repetir jugadores. En 4–0 se premia el equilibrio entre ataque, pases y defensa.',
    'Las notas usan una referencia común de 7,5. En la media de campo, ataque y defensa pesan un 40 % cada uno y pases un 20 %.',
    'En portería, las paradas se ajustan hacia la media del partido con el peso de '+keeperSavePrior+' tiros de referencia. Los tiros registrados no cambian.',
    'Si hay suficiente muestra en campo y portería, la media pondera el tiempo en cada rol. Una asistencia desde portería suma 0,25 a su nota, hasta 0,5. No se cuenta dos veces para el MVP.',
    keeperRule+' Quien no alcance el mínimo sigue apareciendo con sus estadísticas, sin puesto en la clasificación.'
   ])method.append(el('li',line));
   detail.append(el('summary','Cómo se calculan los premios'),method);
   const st=el('style',`
    .awardsPreviewHero21[data-award-revealed] .awardsPreviewIcon21{opacity:.17}
    .awardWinner{display:grid;grid-template-columns:minmax(0,1fr) min(55%,232px);align-items:center;gap:8px 12px;margin:9px 0 15px}
    .awardWinner .awardHeroArt{align-self:center;width:100%;min-height:110px;aspect-ratio:500/620;background:transparent;border-radius:9px}
    .awardWinner .awardHeroCutout{display:grid;place-items:end center;min-height:110px;aspect-ratio:540/810;overflow:visible}
    .awardHeroCutout>img{display:block;width:100%;height:auto;max-height:339px;object-fit:contain;object-position:center bottom;filter:drop-shadow(0 10px 12px #110c1766)}
    .awardWinner .awardHeroName{margin:0;color:#fff4ea;font:italic 800 clamp(37px,5.1vw,64px)/.93 BarlowC,sans-serif;overflow-wrap:anywhere}
    .awardAreas{border-top:1px solid #ffc9a145;padding-top:12px;margin:0 0 15px}
    .awardAreas>div{display:flex;justify-content:space-between;align-items:baseline;gap:5px;font-weight:650}
    .awardAreas h3{margin:0;font:inherit;color:#fcece1}
    .awardAreas small{color:#d8d0d5;font-size:11px;font-weight:500;white-space:nowrap}
    .awardAreas dl{display:grid;grid-template-columns:repeat(auto-fit,minmax(58px,1fr));gap:7px;margin:8px 0 0}
    .awardAreas dt{color:#ddd3d6;font-size:11px}
    .awardAreas dd{margin:1px 0 0;font-size:19px;color:#ffe9db;font-weight:800;font-variant-numeric:tabular-nums}
    .awardAreas .awardOverall{color:#ffe9db;font-size:23px;font-variant-numeric:tabular-nums;white-space:nowrap}
    .awardAreas dd small{margin-inline-start:5px}
    .awardAreas dd span{display:block;width:100%;height:3px;margin-top:3px;border-radius:2px;background:linear-gradient(to right,#ffa872 var(--award-area-score),#95919d3b var(--award-area-score))}
    .awardHeroMatchStats{padding-top:2px}
    .awardHeroScore{display:flex;flex-wrap:wrap;align-items:baseline;gap:2px 6px;margin:8px 0 15px;color:#ffbb91;font-size:12px;font-weight:650;font-variant-numeric:tabular-nums}
    .awardHeroScore strong{font-size:clamp(22px,3vw,30px);line-height:1;color:#ffd2b5}
    .awardHeroStats{display:flex;flex-wrap:wrap;gap:6px 12px;margin:0 0 12px}
    .awardHeroStats div{display:flex;flex-direction:column-reverse;border-top:1px solid #ffc9a155;padding:5px 5px 2px 0}
    .awardHeroStats dt{color:#d8d0d5;font-size:10px}
    .awardHeroStats dd{margin:0;color:#fff;font-size:16px;font-weight:750}
    .awardHeroLink{display:inline-flex;align-items:center;min-height:36px;font-size:12px;font-weight:700;color:#ffbb91}
    .awardBreakdown{border-top:1px solid #ffc9a140;color:#ded6d6;font-size:12px}
    .awardBreakdown summary,.awardMethod summary{cursor:pointer;padding:9px 0}
    .awardBreakdown dl{display:grid;grid-template-columns:repeat(auto-fit,minmax(77px,1fr));gap:5px 10px;margin:4px 0}
    .awardBreakdown dt{font-size:11px;color:#d8d0d5}
    .awardBreakdown dd{margin:2px 0;color:var(--ink,#fff);font-weight:750;font-variant-numeric:tabular-nums}
    .awardLineupControls,.awardRankHeader{display:flex;align-items:center;justify-content:space-between;gap:7px;flex-wrap:wrap}
    .awardLineupControls{margin:4px 0 6px}
    .awardLineupControls select{font:inherit;font-size:13px;font-weight:650;line-height:1.2;color:var(--ink,#fff);background:#1b222c;border:1px solid #414a59;border-radius:8px;padding:4px 8px;min-height:40px}
    .awardLineupControls small,.awardRankHeader small{color:var(--dim,#bbc4c9);font-size:12px}
    .awardSrOnly{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}
    .awardStarter{display:grid;justify-items:center;align-content:center;gap:3px;min-width:0;width:100%;min-height:55px;padding:2px 0 4px;color:var(--ink,#fff);background:none;border:0;border-radius:8px;font:inherit;line-height:1.04;text-decoration:none}
    .awardStarter b{color:#f4f6fa;font-size:clamp(10px,2.4vw,14px);max-width:100%;overflow-wrap:anywhere}
    .awardStarterRole{font-size:clamp(9px,2.3vw,11px);color:#c3ccd2;max-width:100%;overflow-wrap:anywhere}
    .awardStarterFace{display:grid;place-items:center;width:100%;margin-bottom:3px}
    .awardStarter .portrait20{width:min(82%,47px);height:auto;aspect-ratio:1;box-sizing:border-box;border-radius:50%;background:#172826;border:1px solid #98b3ba78}
    .awardStarterScore{color:#f8eadd;background:#242933;border:1px solid transparent;border-radius:4px;padding:2px 5px;font-size:11px;font-weight:800;line-height:1;font-variant-numeric:tabular-nums;white-space:nowrap}
    .awardStarter:focus-visible .awardStarterFace,.awardStarter:hover .awardStarterFace{filter:brightness(1.13)}
    .awardStarter:is(:hover,:focus-visible) .awardStarterScore{background:#ffbb91;color:#19130f;border-color:#ffbb91}
    .awardsPreviewTeam21[data-award-revealed] .awardsPreviewPitch21{background:repeating-linear-gradient(0deg,#ffffff03 0 40px,transparent 40px 80px),linear-gradient(170deg,#15343e,#10252d);border-color:#3a5964}
    .awardsPreviewTeam21[data-award-revealed] .awardsPreviewPitch21>svg:not(.awardTeamPitchLines){display:none}
    .awardsPreviewPitch21>.awardTeamPitchLines{color:#78a9ad;opacity:.53}
    .awardsPreviewPitch21 .awardShirt,.awardBench .awardShirt{position:static;inset:auto;display:block;width:29px;height:29px;color:#b4c6ce;stroke:#758297;filter:drop-shadow(0 2px 3px #09141b80)}
    .awardStarter[data-team=Blanco] .awardShirt{color:#edf2fb;stroke:#758297}
    .awardStarter[data-team=Negro] .awardShirt{color:#0b111d;stroke:#ffaf7a}
    .awardStarter[data-role=portero] .awardShirt{color:#a7deea;stroke:#396577}
    .awardPitchSlots{position:absolute;inset:5px 0;display:grid;align-items:center;grid-template-columns:repeat(4,minmax(0,1fr));grid-template-rows:repeat(4,minmax(0,1fr));list-style:none;margin:0;padding:0}
    .awardPitchSlots li{min-width:0;text-align:center}
    .awardPitchSlots li:first-child{grid-area:4/2/5/4}
    .awardPitchSlots[data-shape=rombo] li:nth-child(2){grid-area:3/2/4/4}
    .awardPitchSlots[data-shape=rombo] li:nth-child(3){grid-area:2/1/3/3}
    .awardPitchSlots[data-shape=rombo] li:nth-child(4){grid-area:2/3/3/5}
    .awardPitchSlots[data-shape=rombo] li:nth-child(5){grid-area:1/2/2/4}
    .awardPitchSlots[data-shape="2-2"] li:nth-child(2){grid-area:3/1/4/3}
    .awardPitchSlots[data-shape="2-2"] li:nth-child(3){grid-area:3/3/4/5}
    .awardPitchSlots[data-shape="2-2"] li:nth-child(4){grid-area:1/1/2/3}
    .awardPitchSlots[data-shape="2-2"] li:nth-child(5){grid-area:1/3/2/5}
    .awardPitchSlots[data-shape="4-0"]{inset-inline:13%;grid-template-rows:repeat(8,minmax(0,1fr))}
    .awardPitchSlots[data-shape="4-0"] li:first-child{grid-area:7/2/9/4}
    .awardPitchSlots[data-shape="4-0"] li:nth-child(2){grid-area:4/1/6/2}
    .awardPitchSlots[data-shape="4-0"] li:nth-child(3){grid-area:2/2/5/3}
    .awardPitchSlots[data-shape="4-0"] li:nth-child(4){grid-area:2/3/5/4}
    .awardPitchSlots[data-shape="4-0"] li:nth-child(5){grid-area:4/4/6/5}
    .on-pitch .awardStarterRole{color:#d2e6ec;text-align:center}
    .on-pitch{gap:2px;text-shadow:0 1px 4px #08171b,0 1px 4px #08171b}
    .on-pitch .awardStarterFace{margin-bottom:1px}
    .on-pitch .awardStarterScore{font-size:10px;text-shadow:none}
    .awardFocus{min-height:36px;color:var(--dim,#bbc4c9);font-size:12px}
    .awardBench{border-top:1px solid var(--line,#29303c);margin:7px 0 0;padding-top:10px}
    .awardBench h3{margin:0;color:var(--ink,#fff);font:italic 750 20px/1.1 BarlowC,sans-serif}
    .awardBench .awardBenchList{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:5px;list-style:none;padding:0;margin:6px 0 0}
    .awardBenchList li{min-width:0}
    .in-bench .portrait20{width:min(82%,41px)}
    .awardBench .awardShirt{display:none}
    .awardsPreviewPitch21:not([hidden]) ~ .awardBench .portrait20{display:none}
    .awardsPreviewPitch21:not([hidden]) ~ .awardBench .awardShirt{display:block}
    .awardBench p{margin:5px 0 0;color:var(--dim,#bbc4c9);font-size:12px}
    .unlocked21:not(:empty){margin-top:12px;border-top:1px solid var(--line,#29303c);padding-top:12px;min-width:0}
    .awardRankHeader h3{margin:0;font:italic 800 clamp(23px,3vw,34px)/1 BarlowC,sans-serif}
    .awardFilters{display:flex;flex-wrap:wrap;gap:4px;margin:8px 0 6px}
    .awardFilters button{min-height:36px;padding:4px 8px;border-radius:7px;border:1px solid transparent;color:#c7cdd8;background:transparent;font:inherit;font-size:12px}
    .awardFilters button[aria-pressed=true]{color:#ffb586;border-color:#ff9e6159;background:#ff9e6120}
    .awardRanking [data-rating-list]{list-style:none;margin:0;padding:0}
    .awardRanking li{display:grid;grid-template-columns:32px minmax(0,1fr) max-content;gap:10px;align-items:center;min-height:36px;border-top:1px solid var(--line,#29303c);font-variant-numeric:tabular-nums}
    .awardRankRule,.awardKeeperLabel small,.awardRanking li>small{font-size:11px;color:var(--dim,#bbc4c9)}
    .awardRankRule{margin:8px 0 10px}
    .awardKeeperLabel{display:grid;gap:3px;padding-block:6px;min-width:0}
    .awardRankNumber{font-size:12px;color:#b8bfca;text-align:center}
    .awardRanking li[data-rank="1"] .awardRankNumber{color:#ffd47d}
    .awardRanking li[data-rank="2"] .awardRankNumber{color:#d9e3f0}
    .awardRanking li[data-rank="3"] .awardRankNumber{color:#eab396}
    .awardRanking li a{color:inherit;text-decoration:none}
    .awardRanking li a:hover{text-decoration:underline}
    .awardRanking li strong{padding-inline-end:6px;font-size:14px}
    .awardMethod{margin-top:10px;color:var(--dim,#bbc4c9);font-size:12px;border-top:1px solid var(--line,#29303c)}
    .awardMethod ul{margin:0 0 8px;padding-inline-start:18px}
    .awardMethod li{padding:3px 0;line-height:1.45}
    .awardStarter:focus-visible,.awardLineupControls select:focus-visible,.awardFilters button:focus-visible,.awardBreakdown summary:focus-visible,.awardMethod summary:focus-visible{outline:2px solid var(--signal,#ffbb91);outline-offset:2px}
   `);
   clearPage=()=>{
    heroHint.hidden=false;unlock.hidden=false;teamHint.hidden=false;
    head.remove();areas.remove();stats.remove();breakdown.remove();controls.remove();spotlight.remove();courtLines.remove();five.remove();bench.remove();
    for(const [i,slot] of cardSlots.entries())slot.replaceChildren(...maskedSlots[i]);
    delete cards.dataset.fiveList;delete cards.dataset.shape;
    delete grid.dataset.awardsRevealed;delete hero.dataset.awardRevealed;delete team.dataset.awardRevealed;
    extra.replaceChildren();
   };
   setFormation();
   heroHint.hidden=true;unlock.hidden=true;teamHint.hidden=true;
   grid.dataset.awardsRevealed='';hero.dataset.awardRevealed='';team.dataset.awardRevealed='';
   stats.classList.add('awardHeroMatchStats');
   unlock.before(head,areas,stats,breakdown);cards.before(controls);pitch.append(courtLines,five);teamHint.before(spotlight,bench);
   extra.replaceChildren(st,ranking,detail);
   state.textContent='';hint.hidden=true;form.hidden=true;
   from=null;dialog.close();targetTitle.focus({preventScroll:true});
   window.dispatchEvent(new Event('gradeschanged'));
  }


  form.onsubmit=async ev=>{
   ev.preventDefault();if(!canUnlock||submit.disabled)return;
   if(pass.value.length!==length){
    state.textContent='La contraseña tiene siete caracteres.';pass.setAttribute('aria-invalid','true');pass.focus();pass.select();return;
   }
   const pending=++revision, supplied=pass.value;
   clearPassword();pass.readOnly=true;submit.disabled=true;state.textContent='Comprobando…';
   try{
    const decrypted=await unlock(source,supplied);
    const isPending=decrypted?.v===version&&decrypted.status==='pending'&&Object.keys(decrypted).length===2;
    const doc=isPending?decrypted:validate(decrypted,names);
    if(pending===revision){
     if(isPending||!names.includes(target))sessionDoc=doc;
     show(doc);
    }
   }catch{
    if(pending===revision){state.textContent='No se pudo desbloquear el archivo.';pass.focus()}
   }finally{if(pending===revision){submit.disabled=false;pass.readOnly=false}}
  };
  window.addEventListener('pagehide',()=>{lock();dismiss(false)});
  return {lock,open,dismiss,connectView:elements=>{view=elements;view.team.append(view.extra)},connectEdition:paint=>{paintEdition=paint},get isOpen(){return !!dialog?.open}};
 }
 return {mount};
})();