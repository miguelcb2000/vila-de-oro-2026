'use strict'
// La Pista · una ficha por jugador/equipo y parte. Solo estadísticas públicas.
;(function(global){
const teams=['Blanco','Negro'], files=['0253','0255','0256','0257','0258','0259','0260','0261']
const period=e=>{
 const id=String(e.file||'').match(/\d{4}/)?.[0]||files[e.sourceN-1],i=files.indexOf(id)
 return i<0?null:i===0?1:i<4?2:3
}
const keys=['goals','assists','rebound','starGoal','starAssist','shots.total','shots.onTarget','shots.offTarget',
 'shots.blocked','chances','dribbles','passes.attempts','passes.completed','passes.failed','playable','received',
 'forward','backward','lateral','beforeShot','recoveries','blocks','losses','duelsWon','duelsLost','duelsOpen',
 'steals','stripped','cuts','ordinary','starSaves','conceded']
const zero=team=>({team,...Object.fromEntries(keys.map(k=>[k,0]))})
const isNum=n=>Number.isFinite(n)&&n>=0
const share=(n,d)=>isNum(n)&&d>0&&n<=d?100*n/d:null
const sumCs=(intervals,test)=>intervals.length?intervals.reduce((sum,[a,b,v])=>sum+(test(v)?b-a:0),0):null
const clocks=(turns,part,team)=>{
 const inPart=([,,,p])=>!part||p===part
 const lineups=(turns.lineups?.[team]||[]).filter(inPart),keepers=(turns.windows?.[team]||[]).filter(inPart)
 const from=keepers[0]?.[0],to=keepers.at(-1)?.[1],duration=to>from?to-from:null
 return {lineups,keepers,from,to,duration}
}
function build(src){
 const {players,turns}=src,names=Object.keys(players)
 const stats=Array.from({length:4},()=>Object.fromEntries([...names,...teams].map(n=>[n,zero(players[n]?.team||n)])))
 const add=(part,name,key,team=players[name]?.team,n=1)=>{
  if(!part||!stats[part]||!teams.includes(team)||!isNum(n))return
  for(const p of [0,part]){
   if(players[name])stats[p][name][key]+=n
   stats[p][team][key]+=n
  }
 }
 for(const p of src.passes){
  const k=period(p)
  add(k,p.player,'passes.attempts')
  if(['forward','backward','lateral'].includes(p.direction))add(k,p.player,p.direction)
  if(p.kind==='completed'){add(k,p.player,'passes.completed');add(k,p.receiver,'received')}
  if(p.kind==='failed')add(k,p.player,'passes.failed')
  if(p.kind==='useful')add(k,p.player,'playable')
 }
 for(const s of src.shots){
  const p=period(s),n=s.shooter
  add(p,n,'shots.total',s.attack)
  if(s.outcome==='save'||s.outcome==='goal')add(p,n,'shots.onTarget',s.attack)
  if(s.outcome==='blocked')add(p,n,'shots.blocked',s.attack)
  if(s.outcome==='wide'||s.outcome==='woodwork')add(p,n,'shots.offTarget',s.attack)
  if(s.outcome==='keeper_touch'&&s.saveStar===true)add(p,s.contactKeeper,'starSaves',s.defense)
  if(s.outcome!=='goal')continue
  add(p,n,'goals',s.attack)
  const pair=src.goals[s.id],reb=src.rebounds[s.id]
  if(pair?.[0])add(p,pair[0],'assists')
  else if(reb){add(p,reb,'assists');add(p,reb,'rebound')}
  if(pair?.[2]){add(p,n,'starGoal');add(p,pair[0],'starAssist')}
 }
 for(const g of src.saves){
  if(g.kind==='goal'||g.kind==='save')add(period(g),g.keeper,g.kind==='save'?'ordinary':'conceded',g.team)
 }
 for(const a of src.defense){
  if(['recoveries','losses','blocks'].includes(a.kind))add(period(a),a.player,a.kind,a.team)
 }
 for(const r of src.duels){
  const a=r.actor,b=r.opponent,w=r.winner
  if(!players[a]||!players[b]||players[a].team===players[b].team||w&&w!==a&&w!==b)continue
  for(const n of [a,b])add(period(r),n,!w?'duelsOpen':w===n?'duelsWon':'duelsLost')
 }
 for(const c of src.chances||[])if(c.clear!==false)add(period(c),c.player,'chances')
 for(const part of [1,2,3]){
  const {from,to}=clocks(turns,part,teams[0])
  for(const [t,n,,,kind] of src.motion||[])if(kind==='Regate'&&t>=from&&t<to)add(part,n,'dribbles')
  for(const n of names)add(part,n,'beforeShot',players[n].team,src.keyPasses(n,from,to))
 }
 // Los cruces individuales de robo/corte solo están certificados para el partido entero.
 for(const n of names){
  const rivals=Object.values(src.matchups?.[n]?.rivals||{})
  for(const [key,field] of [['steals','steals'],['stripped','against'],['cuts','cuts']]){
   const value=rivals.length?rivals.reduce((s,e)=>s+e[field],0):null
   stats[0][n][key]=value
   if(isNum(value))stats[0][players[n].team][key]+=value
  }
 }
 for(const [part,table] of stats.entries()){
  for(const [name,r] of Object.entries(table)){
   const {lineups,keepers,duration}=clocks(turns,part,r.team)
   const all=turns.byPlayer?.[name]
   r.courtCs=teams.includes(name)?duration:sumCs(lineups,names=>names.includes(name))??(!part&&all?all.fieldCs+all.keeperCs:null)
   r.keeperCs=teams.includes(name)?duration:sumCs(keepers,n=>n===name)
   r.periodCs=duration
   r.combined=r.goals+r.assists
   r.decided=r.duelsWon+r.duelsLost
   r.faced=r.ordinary+r.conceded
   r.saves=r.ordinary+r.starSaves
   r.passPct=src.accuracy(r['passes.completed'],r['passes.failed'],r.playable,r['passes.attempts']).n
  }
 }
 return stats
}
const format=(n,digits=1)=>n.toLocaleString('es-ES',{maximumFractionDigits:digits})
const minutes=cs=>cs>0&&cs<300?'<0,1′':format(cs/6000)+'′'
const definitions=[
 ['Ataque',[
  ['combined','Goles + asistencias','team:goals','de los goles',1,'player'],
  ['goals','Goles','shots.total','por remate'],
  ['assists','Asistencias','team:goals','de los goles'],
  ['shots.total','Remates','share',''],
  ['shots.onTarget','A puerta','shots.total','de los remates'],
  ['shots.offTarget','Fuera o al palo','shots.total','de los remates',-1],
  ['shots.blocked','Tiros bloqueados','shots.total','de los remates',-1],
  ['chances','Ocasiones claras sin gol',null,'',-1,'pair'],
  ['dribbles','Regates','share','']
 ]],
 ['Pase',[
  ['passes.attempts','Pases intentados','share',''],
  ['passes.completed','Completados','passes.attempts','de los intentos'],
  ['passPct','Acierto de pase','passes.attempts','incluye jugables'],
  ['passes.failed','Fallidos','passes.attempts','de los intentos',-1],
  ['forward','Hacia delante','passes.attempts','de los intentos'],
  ['lateral','Laterales','passes.attempts','de los intentos',0],
  ['backward','Hacia atrás','passes.attempts','de los intentos',0],
  ['beforeShot','Antes de un tiro','passes.attempts','de los intentos'],
  ['received','Pases recibidos','team:passes.completed','de los completos',1,'player']
 ]],
 ['Defensa',[
  ['recoveries','Recuperaciones','share',''],
  ['blocks','Cortes y bloqueos','share',''],
  ['losses','Pérdidas',null,'',-1],
  ['duelsWon','Duelos ganados','decided','de los decididos'],
  ['duelsLost','Duelos perdidos','decided','de los decididos',-1],
  ['duelsOpen','Duelos sin ganador',null,'',0,'pair'],
  ['steals','Robos directos',null,'',1,'match'],
  ['stripped','Robos recibidos',null,'',-1,'match'],
  ['cuts','Pases interceptados',null,'',1,'match']
 ]],
 ['Portería',[
  ['saves','Paradas','faced','a puerta'],
  ['conceded','Goles recibidos','faced','a puerta',-1]
 ]]
]
function rows(model,names,part=0,mode='pct',options={}){
 const table=model[part],teamMode=names.every(n=>teams.includes(n)),result=[]
 const all=names.map(n=>table[n])
 if(!all.every(Boolean))return []
 for(const [section,metrics] of definitions){
  const keeper=section==='Portería'
  if(keeper&&!all.some(v=>v.keeperCs>0))continue
  for(const [key,title,base,note,side=1,scope] of metrics){
   if(scope==='player'&&teamMode||scope==='pair'&&!options.pair||scope==='match'&&(part||!options.pair))continue
   const type=mode==='pct'&&!base?'abs':mode
   const cells=all.map((r,i)=>{
    const publicCount=r[key],star=key==='saves'&&r.starSaves>0
    const marked=key==='goals'&&r.starGoal||key==='assists'&&(r.rebound||r.starAssist)||key==='combined'&&(r.rebound||r.starAssist||r.starGoal)
    const n=type==='pct'&&key==='saves'?r.ordinary:publicCount
    const cs=keeper?r.keeperCs:r.courtCs
    const blank={n:null,d:null,score:null,text:'—',detail:'',marked:false}
    if(!isNum(n)||keeper&&!(cs>0))return blank
    const total=base==='share'?(teamMode?teams.reduce((s,t)=>s+table[t][key],0):table[r.team][key])
     :base?.startsWith('team:')?table[r.team][base.slice(5)]:base?r[base]:null
    const d=type==='min'?cs:type==='pct'?total:1
    const score=type==='pct'?share(n,d):type==='min'?(d>0?6000*n/d:null):n
    const amount=String(publicCount)+(marked||star?'*':'')
    const text=score===null?'—':type==='pct'?format(score)+' %':type==='min'?format(score,3):amount
    const successCount=key==='saves'?r.ordinary:n
    const detail=type==='min'&&cs>0?keeper&&!teamMode&&r.periodCs>0?amount+' · '+format(100*cs/r.periodCs)+' % en portería':amount+' / '+minutes(cs):
     type==='pct'&&d>0?String(n)+(marked?'*':'')+' / '+d:
     type==='abs'&&total>0&&successCount<=total?format(100*successCount/total)+' %':type==='abs'?'':amount
    return {n,d,score,text,detail,amount,marked:!!marked,star,publicCount,eligible:score!==null&&cs>0&&(!base||total>0)}
   })
   const eligible=cells.filter(c=>c.eligible)
   const compare=side===-1?Math.min:Math.max
   const best=eligible.length?compare(...eligible.map(v=>v.score)):null
   const winner=cells.findIndex(c=>c.eligible&&c.score===best)
   const tie=winner>=0&&eligible.filter(c=>c.text.replace(/\*$/,'')===cells[winner].text.replace(/\*$/,'')).length>1
   const leader=side&&eligible.length>1&&!tie&&winner>=0?winner:null
   const scale=type==='pct'?100:Math.max(1e-8,...cells.map(c=>c.score??0))
   const context=type==='min'?(keeper&&!teamMode?'por min en portería':teamMode?'por min de partido':'por min en pista')
    :key==='saves'&&type==='abs'?'% a puerta':base==='share'?(teamMode?'del partido':'del equipo'):note||'cantidad'
   result.push({key,title,section,context,cells,leader,lower:side===-1,tie,type,scale})
  }
 }
 return result
}

let model
function configure(data){
 model=build({players:data.comparePlayers,matchups:data.compareMatchups,goals:data.pairs,rebounds:data.reboundAssists,
  saves:data.goalkeeping,chances:data.chances,turns:global.premiosTurnos,shots:global.LaPistaFrontal.events,
  motion:global.motionTimeline,passes:global.mapasPases.actions,defense:global.mapasPosesion.actions,
  duels:global.PlayLog.duelPairs(),accuracy:global.mapasPases.accuracy,
  keyPasses:(name,start,end)=>global.Perfil25.passing(name,start,end).beforeShot})
}
const el=(tag,cls,label)=>{
 const e=document.createElement(tag)
 if(cls)e.className=cls
 if(label!=null)e.textContent=label
 return e
}
const css=`
.lpMethods{display:flex;align-items:center;gap:4px;flex-wrap:wrap;justify-content:center;max-width:100%;margin:0 auto 6px}
.lpMethods button{border:0;background:transparent;color:var(--dim,#b8bfca);border-radius:8px;font:650 13px/1.2 DMEditorial,Arial,sans-serif;cursor:pointer;min-height:40px;padding:4px 11px;text-align:center;white-space:nowrap;touch-action:manipulation}
.lpMethods button:hover{background:#242a33;color:#fff}.lpMethods button[aria-pressed=true]{color:var(--ink,#fff);background:#262e3b}
.lpMethods button:focus-visible{outline:2px solid var(--signal,#ff9e61);outline-offset:-2px}
.lpMethods[data-selector="mode"]{gap:12px}
.lpMethods[data-selector="mode"] button{padding-inline:3px;border-radius:0;border-bottom:2px solid transparent}
.lpMethods[data-selector="mode"] button:hover{background:transparent;color:#fff}
.lpMethods[data-selector="mode"] button[aria-pressed=true]{background:transparent;border-color:var(--signal,#ff9e61)}
.lpCompareNote{font:500 12px/1.45 DMEditorial,Arial,sans-serif;color:var(--dim,#b8bfca);margin:10px 0 0;text-wrap:pretty}
.lpCompareNote:empty{display:none}
.lpCompareTools{display:flex;align-items:center;justify-content:space-between;gap:6px;flex-wrap:wrap;margin:0 12px 4px}
.lpCompareTools .lpMethods{margin:0 auto}
.lpCompareTools .lpMethods button{font-size:12px;min-height:37px;padding-inline:9px}
.lpCompareTools .lpMethods[data-selector=mode] button{padding-inline:2px}
.lpCompareTools+.filters{padding:0 12px}
.lpCompareTools+.filters button{min-height:38px}
.lpMeasure{display:block;color:var(--dim,#b8bfca);font-weight:450;font-size:11px;line-height:1.28;margin-top:3px;letter-spacing:0}
.lpCompRow .stat{padding:5px 1px}
.lpCompRow.row:not(.single) .stat[data-lead]{box-shadow:none;background:none;padding:5px 1px}
.lpCompRow.row:not(.single) .stat[data-lead] b{background:#e8eefc;color:#10141b;font-weight:800;border-radius:6px;padding:2px 6px}
.lpCompRow.row:not(.single) .stat[data-lead]:last-child b{background:var(--signal,#ff9e61)}
.lpCompRow .stat b{font-size:15px;white-space:nowrap}
.lpCompRow .rail span i{background:#e8eefc}.lpCompRow .rail span+span i{background:var(--signal,#ff9e61)}
.lpCompRow[data-tie] .rail span i{background:#8c96a6}
.lpCompRow .lp25cue{display:none}
.lpCompRow .stat small{white-space:nowrap;font-variant-numeric:tabular-nums}
.lpCompRow .label{font-weight:620}.lpCompRow .label .rail{margin-top:5px}
.playerTable29 .lpMethods{margin:0 auto}
.playerTable29 header{flex-wrap:wrap;gap:5px 16px}
.playerTable29 .playerScroll29{--width29:5.5rem;max-height:68vh;max-height:min(68dvh,760px);scrollbar-width:thin;scrollbar-color:#4b5464 transparent;scroll-padding-block-start:72px}
.playerTable29 .playerScroll29 thead th[scope=col]{position:sticky;top:0;z-index:2;background:var(--paper,#0e1016);box-shadow:0 1px var(--line,#303640)}
.playerTable29 .playerScroll29 thead th[scope=col]:first-child{left:0;z-index:3}
.playerTable29 .playerScroll29:focus-visible{outline-offset:1px}
@media(max-height:460px){
 .playerTable29 .playerScroll29{max-height:64dvh;scroll-padding-block-start:37px}
 .playerTable29 .playerScroll29 thead th[scope=col]{padding-block:1px}
 .playerTable29 .playerScroll29 thead th a{min-height:34px}
 .playerTable29 .playerScroll29 .teamFace30{display:none}
}
@media print{
 .playerTable29 .playerScroll29{max-height:none;overflow:visible}
 .playerTable29 .playerScroll29 thead th[scope=col]{position:static}
}
.playerTable29 .playerScroll29 td small{white-space:nowrap;line-height:1.4;margin-top:4px}
.playerTable29 .playerScroll29 td[data-leading] b{padding:2px 5px}
.playerTable29 .playerScroll29 td{vertical-align:middle}
.playerTable29 .playerScroll29 th[scope=row]{font-weight:620;line-height:1.25}
.playerTable29 .tableTitle29{font-size:13px;font-weight:650}
@media(max-width:480px){
 .playerTable29 header{margin-bottom:6px}.playerTable29 .lpMethods{order:3;flex:1 0 100%;justify-content:flex-start}
 .playerTable29 .playerScroll29{--metric29:6.5rem;--width29:5.15rem}
 .lpCompareTools{gap:0;justify-content:center}
 .lpCompRow .stat b{font-size:14px}
 .lpCompRow.row:not(.single) .stat small{font-size:10.5px}
}
@media(max-height:460px){
 .lpCompareTools{gap:2px}.lpCompareTools .lpMethods button,.lpCompareTools+.filters button{min-height:32px}
}
@media(forced-colors:active){.lpMethods [aria-pressed=true],.lpCompRow [data-lead] b,.playerTable29 [data-leading] b{outline:1px solid Highlight}}
`
function selector(label,key,state,items,paint){
 const bar=el('div','lpMethods')
 bar.dataset.selector=key
 bar.setAttribute('role','group');bar.setAttribute('aria-label',label)
 for(const [id,title] of items){
  const b=el('button','',title)
  b.setAttribute('aria-pressed',String(state[key]===id));b.type='button';b.dataset.value=String(id)
  b.onclick=()=>{
   if(state[key]===id)return
   state[key]=id
   for(const a of bar.children)a.setAttribute('aria-pressed',String(a===b))
   paint()
  }
  bar.append(b)
 }
 return bar
}
const methods=(state,paint)=>selector('Cómo comparar','mode',state,[['pct','Porcentaje'],['abs','Cantidad'],['min','Por minuto']],paint)
const periods=(state,paint)=>selector('Tramo del partido','part',state,[[0,'Total'],[1,'1.ª'],[2,'2.ª'],[3,'3.ª']],paint)
function notes(names,state,items){
 const keys=new Set(items.map(a=>a.key)),chosen=names.map(n=>model[state.part][n]),tips=[]
 if((keys.has('assists')||keys.has('combined'))&&chosen.some(r=>r.rebound))tips.push('* Asistencia por rechace.')
 if((keys.has('assists')||keys.has('goals'))&&chosen.some(r=>r.starGoal||r.starAssist))tips.push('* El 8–8 y su asistencia cuentan pese al desvío sobre la línea.')
 if(keys.has('saves')&&chosen.some(r=>r.starSaves))tips.push(state.mode==='pct'?'El porcentaje solo incluye tiros a puerta.':'* Incluye intervenciones en tiros que iban fuera.')
 return tips.join(' ')
}
function caption(row){
 const label=el('small','lpMeasure',row.context)
 if(row.lower)label.textContent+=' · menos es mejor'
 return label
}
function decorate(row,metric,names){
 row.dataset.key=metric.key;row.dataset.mode=metric.type
 if(metric.leader!=null)row.dataset.leader=names[metric.leader]
 if(metric.tie)row.dataset.tie='1'
}
function labelFor(name,cell,metric,index){
 return [name,cell.text,cell.detail,metric.leader===index?(metric.lower?'Menor valor':'Mayor valor'):''].filter(Boolean).join(' · ')
}
function matrix({team,roster,view,title,nav,partStamp,table,scroll,update}){
 const state={part:0,mode:'pct'},tip=el('p','lpCompareNote'),titleBox=el('div','tableTitle29')
 titleBox.append(partStamp);title.append(titleBox,methods(state,paint),nav)
 scroll.append(table)
 view.append(el('style',null,css),title,scroll,tip)
 function paint(){
  const items=rows(model,roster,state.part,state.mode)
  const label=state.part?state.part+'.ª parte':'Total del partido'
  table.setAttribute('aria-label','Jugadores de '+team+' · '+label)
  partStamp.textContent=label
  while(table.tBodies.length)table.tBodies[0].remove()
  let group,body
  for(const metric of items){
   if(group!==metric.section){
    group=metric.section;body=el('tbody')
    const row=el('tr','statGroup29'),col=el('th','',group),rail=el('td')
    col.scope='rowgroup';rail.colSpan=roster.length;rail.setAttribute('aria-hidden','true')
    row.append(col,rail);body.append(row);table.append(body)
   }
   const tr=el('tr'),heading=el('th','',metric.title)
   decorate(tr,metric,roster);heading.scope='row';heading.append(caption(metric));tr.append(heading)
   for(const [i,c] of metric.cells.entries()){
    const td=el('td'),value=el('b',null,c.text)
    td.append(value)
    if(c.detail)td.append(el('small',null,c.detail))
    if(metric.leader===i)td.dataset.leading=''
    td.setAttribute('aria-label',labelFor(roster[i],c,metric,i))
    if(c.score!==null){
     const bar=el('span','statBar29'),fill=el('i')
     bar.setAttribute('aria-hidden','true');fill.style.setProperty('--fill',100*c.score/metric.scale+'%')
     bar.append(fill);td.append(bar)
    }
    tr.append(td)
   }
   body.append(tr)
  }
  tip.textContent=notes(roster,state,items)
  update()
 }
 paint()
 return {view,paint:n=>{if(state.part!==n){state.part=n;paint()}}}
}
function pair(pane,names,state){
 const tools=el('div','lpCompareTools')
 const filters=el('div','filters')
 filters.setAttribute('role','group');filters.setAttribute('aria-label','Estadísticas')
 const rebuild=()=>{fillCategories();paint()}
 tools.append(el('style','',css),periods(state,rebuild),methods(state,paint))
 pane.before(tools,filters)
 function fillCategories(){
  const groups=['Todo',...new Set(rows(model,names,state.part,state.mode,{pair:true}).map(m=>m.section))]
  if(!groups.includes(state.section))state.section='Todo'
  filters.replaceChildren()
  for(const group of groups){
   const b=el('button',null,group);b.type='button'
   b.onclick=()=>{state.section=group;paint();pane.scrollTop=0}
   filters.append(b)
  }
 }
 function paint(){
  const old=pane.scrollTop
  for(const b of filters.children)b.setAttribute('aria-pressed',String(b.textContent===state.section))
  pane.replaceChildren()
  pane.setAttribute('aria-label',names.join(' frente a ')+' · '+state.section)
  const items=rows(model,names,state.part,state.mode,{pair:true}).filter(m=>state.section==='Todo'||m.section===state.section)
  let group
  for(const metric of items){
   if(state.section==='Todo'&&group!==metric.section){group=metric.section;pane.append(el('h3',null,group))}
   const row=el('div','row lpCompRow'),label=el('div','label',metric.title)
   decorate(row,metric,names)
   row.setAttribute('role','group');row.setAttribute('aria-label',metric.title+' · '+metric.context)
   label.setAttribute('aria-hidden','true');label.append(caption(metric))
   const rail=el('div','rail');rail.setAttribute('aria-hidden','true')
   for(const [i,c] of metric.cells.entries()){
    const box=el('div','stat'),name=names[i]
    box.append(el('b','',c.text))
    if(c.detail)box.append(el('small',null,c.detail))
    if(metric.leader===i)box.dataset.lead=metric.type==='abs'?'count':'rate'
    box.setAttribute('role','group');box.setAttribute('aria-label',labelFor(name,c,metric,i))
    const half=el('span'),ink=el('i')
    ink.style.width=100*(c.score||0)/metric.scale+'%'
    half.append(ink);rail.append(half)
    if(i===1)row.append(label)
    row.append(box)
   }
   if(metric.cells.every(c=>c.score!==null)&&metric.cells.some(c=>c.score>0))label.append(rail)
   pane.append(row)
  }
  const note=notes(names,state,items)
  if(note)pane.append(el('p','lpCompareNote',note))
  pane.scrollTop=old
 }
 rebuild()
}
function teamComparison(host,part,state){
 state.part=part
 const style=el('style',null,css+`
  .lpTeamRows .line{grid-template-columns:minmax(0,1fr) minmax(0,1.35fr) minmax(0,1fr);align-items:center}
  .lpTeamRows .line>span{line-height:1.28;font-weight:620;text-wrap:balance;overflow-wrap:anywhere}
  .lpTeamRows .line small{font-size:11.5px}
  .lpTeamRows .cap{font-size:12px;margin-top:3px}
  .lpTeamRows .group:first-child{margin-top:7px;padding-top:12px}
  .lpTeamRows .track{margin-top:6px}
  .lpTeamRows .row{margin-bottom:14px}
  .lpTeamRows .line b{font-variant-numeric:tabular-nums}
  @container(max-width:350px){
    .lpTeamRows .line>span{font-size:12px}
    .lpTeamRows .line small{font-size:11px}
    .lpTeamRows .line b{font-size:13px}
  }
 `)
 const box=el('div','lpTeamRows')
 host.replaceChildren(style,methods(state,paint),box)
 function paint(){
  box.replaceChildren()
  let group
  const items=rows(model,teams,part,state.mode)
  for(const metric of items){
   if(group!==metric.section){
    group=metric.section
    box.append(el('div','group',group==='Pase'?'Pases':group))
   }
   const row=el('div','row'),line=el('div','line'),title=el('span',null,metric.title)
   const bar=el('div',metric.tie?'track tie':'track'),hint=el('div','cap')
   title.append(caption(metric));bar.setAttribute('aria-hidden','true')
   decorate(row,metric,teams)
   line.setAttribute('role','group')
   line.setAttribute('aria-label',[metric.title,metric.context,...metric.cells.map((c,i)=>labelFor(teams[i],c,metric,i))].join(' · '))
   for(const [i,c] of metric.cells.entries()){
    if(i===1)line.append(title)
    line.append(el('b',metric.leader===i?'lead':'',c.text))
    const half=el('div'),fill=el('i')
    fill.style.width=100*(c.score||0)/metric.scale+'%'
    half.append(fill);bar.append(half)
    hint.append(el('span',null,c.detail))
   }
   row.append(line)
   if(metric.cells.every(c=>c.score!==null)&&metric.cells.some(c=>c.score>0))row.append(bar)
   if(hint.textContent)row.append(hint)
   box.append(row)
  }
  const note=notes(teams,state,items)
  if(note)box.append(el('p','lpCompareNote',note))
 }
 paint()
}
const api={configure,matrix,pair,teams:teamComparison}
if(global)global.LaPistaModos=Object.freeze(api)
if(typeof module!=='undefined'&&module.exports)module.exports={build,rows}
})(typeof window==='undefined'?null:window)
