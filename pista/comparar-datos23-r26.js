'use strict';
;;;(function (global) {
  "use strict";
  const core = [
    ["Ataque",[
      ["combined","Goles + asistencias",1], ["goals","Goles",1], ["assists","Asistencias",1],
      ["shots.total","Remates",1], ["shots.onTarget","A puerta",1], ["shotPct","Precisión de tiro",3],
      ["shots.offTarget","Fuera"], ["shots.unknown","Sin dirección clara"], ["chances","Ocasiones claras sin gol"]
    ]],
    ["Pase",[
      ["passes.attempts","Intentos",1], ["passes.completed","Completados",1], ["passPct","Acierto de pase"],
      ["beforeShot","Antes de un tiro",1], ["forward","Hacia delante",1], ["lateral","Laterales",1], ["backward","Hacia atrás",1],
      ["received","Pases recibidos",1], ["passes.failed","Fallidos"], ["passes.unknown","Sin resolver"]
    ]],
    ["Defensa",[
      ["recoveries","Recuperaciones",1], ["blocks","Bloqueos y cortes",1],
      ["losses","Pérdidas"],
      ["dribbles","Regates registrados",1],["duelsWon","Duelos ganados",1],["duelsLost","Duelos perdidos"],["duelPct","% de duelos ganados",3],
      ["duelsOpen","Duelos sin ganador"],["steals","Robos directos",1],["stripped","Robos recibidos"],
      ["cuts","Pases interceptados",1]
    ]],
    ["Portería",[
      ["saves","Paradas",1], ["conceded","Goles recibidos"],["concedePct25","Goles por remate"]
    ]],
    ["Tiempo",[["minutes","Minutos en pista"],["benchMinutes","Minutos en el banco"]]]
  ];
  const compare=(a,b)=>a.n*b.d-b.n*a.d||(b.reboundCount||0)-(a.reboundCount||0)
  const positive=x=>Number.isFinite(x)&&x>=0 ? x : null;
  const sum=(...v)=>v.every(n=>positive(n)!==null)? v.reduce((a,b)=>a+b,0):null;
  const num=new Intl.NumberFormat("es-ES",{ maximumFractionDigits:2 });
  const fmt=n=>n===null?"—":num.format(n);
  const cell=(n,d=undefined,bounds=null)=>{
    n=positive(n);
    const rate=d!==undefined;
    d=rate ? positive(d) : 1;
    const score=n===null||!d||(rate&&n>d)?null:n/d;
    return {n,d,score,rate,bounds:rate&&Array.isArray(bounds)&&bounds.length===2&&bounds.every(x=>positive(x)!==null)?bounds:null,
      rank:null,tied:false,text:score===null?"—":fmt(score*(rate?100:1))+(rate?" %":""),
      ratio:rate&&score!==null?n+"/"+d:""};
  };
  function create(source,opts={}) {
    const players=source.players||source, names=Object.keys(players);
    const metrics=core.flatMap(([section,rows])=>rows.map(([key,title,min])=>({section,key,title,min})));
    const values=Object.create(null), gk=opts.goalkeeping, chances=opts.chances;
    for(const name of names) {
      const row={...players[name],...window.Perfil25?.passing?.(name)}, pass=row.passes||{}, shot=row.shots||{};
      const stats=values[name]=Object.create(null);
      for(const {key} of metrics)stats[key]=cell(key.split(".").reduce((r,k)=>r?.[k],row));
      stats.combined=cell(sum(row.goals,row.assists));
       if(row.reboundAssists)for(const k of ['assists','combined']){stats[k].reboundCount=row.reboundAssists;stats[k].text+='*'}
      stats["passes.attempts"]=cell(positive(pass.attempts)??sum(pass.completed,pass.failed,pass.unknown,pass.deliveredWithoutControl));
      stats["shots.total"]=cell(positive(shot.total)??sum(shot.onTarget,shot.offTarget,shot.unknown));
      const accurate=global.mapasPases?.accuracy(pass.completed,pass.failed,pass.deliveredWithoutControl??0,pass.attempts);
      stats.passPct=cell(accurate?.n??null,accurate?.d??null);
      stats.shotPct=cell(shot.onTarget,stats["shots.total"].n);
      stats.dribbles=cell((global.motionTimeline||[]).filter(r=>r[1]===name&&r[4]==="Regate").length);
      stats.losses=cell(opts.losses?.[name]??row.losses);
      if(Array.isArray(chances)&&chances.length)stats.chances=cell(chances.filter(c=>c.player===name&&c.clear!==false).length);
      const pairs=(opts.matchups?.profiles||opts.matchups)?.[name];
      if(pairs&&pairs.team===row.team&&pairs.completed===pass.completed) {
        const totals=(group,field)=> {
          const values=Object.values(pairs[group]||{}).map(v=>v[field]);
          return values.length?sum(...values):null;
        };
        stats.received=cell(global.mapasPases?.actions?.filter(p=>p.kind==="completed"&&p.receiver===name).length??null);
        for(const [key,field] of Object.entries({duelsWon:"won",duelsLost:"lost",duelsOpen:"open",steals:"steals",stripped:"against",cuts:"cuts",cutAgainst:"cutAgainst"}))
          stats[key]=cell(totals("rivals",field));
        stats.duelPct=cell(stats.duelsWon.n,sum(stats.duelsWon.n,stats.duelsLost.n));
      }
      // A goalkeeper can rotate out mid-game. No goals are attributed from team score alone.
      const events=Array.isArray(gk)?gk.filter(e=>e.keeper===name&&(e.kind==="goal"||e.kind==="save")):[];
      const saved=positive(row.saves);
      const played=events.length>0||saved>0;
      const verified=played&&events.length>0&&events.filter(e=>e.kind==="save").length===saved;
      const stars=global?.LaPistaFrontal?.keeperStars?.(name).length||0;
      stats.saves=cell(played||stars?(saved||0)+stars:null);
      stats.saves.ordinary=saved;stats.saves.stars=stars;
      if(stars){stats.saves.text+='*';stats.saves.ratio=(saved||0)+' a puerta + '+stars+'*'}
      stats.conceded=cell(verified?events.filter(e=>e.kind==="goal").length:null);stats.concedePct25=cell(stats.conceded.n,verified?events.length:null);
    }
    for(const {key,min} of metrics) {
      if(!min)continue;
      const eligible=names.map(n=>values[n][key]).filter(v=>v.score!==null&&v.d>=min);
      for(const v of eligible) {
        if(v.score<=0)continue;
        const strength=(a,b)=>compare(a,b);
         const place=1+eligible.filter(other=>strength(other,v)>0).length;
        if(place<=3) {
          v.rank=place;
          v.tied=eligible.some(other=>other!==v&&strength(other,v)===0);
        }
      }
    }
    const model={names,values,metrics,players};
    model.attach=(host,name)=>attach(host,name,model);
    return model;
  }
  // Browser layer: no external fonts, assets, player data or network requests.
  const css=`
  .row:not(.single) .stat[data-lead]{border-radius:8px;box-shadow:inset 0 0 0 1px #7294a4;background:#9bd6e411;color:#e5f6ff;padding:5px 1px}
  .row:not(.single) .stat[data-lead="rate"]{box-shadow:inset 0 0 0 1px #f7a16b;background:#ff985d13;color:#ffba8d}
  .lp25cue{order:3;letter-spacing:.015em;font-size:11px;font-weight:650;line-height:1.2;color:inherit}
  .row:not(.single) .stat{font-size:clamp(14px,4vw,17px)}
  .row:not(.single) .stat small{font-size:11px}
  .row:not(.single) .stat.na{font-size:11px}
  :host{display:block;color:var(--ink,#f7f8fb);--accent:var(--signal,#ff985d);--muted:var(--dim,#b3b9c5);--rule:var(--line,#303640);--base:var(--paper,#0e1016);--alt:#89dbea;font:14px/1.35 DMEditorial,Arial,sans-serif;letter-spacing:normal}
  *{box-sizing:border-box}
  button{font:inherit;color:inherit;background:transparent;cursor:pointer;min-height:44px;padding:6px;border:0;border-radius:10px;font-weight:650;touch-action:manipulation}
  button:focus-visible,summary:focus-visible{outline:2px solid var(--accent);outline-offset:-2px}
  @media(hover:hover){button:hover{background:#2c303b}}
  button:active{opacity:.76}
  .actions{display:flex;align-items:stretch;gap:8px;margin:2px 0 15px}
  .actions button,.cta{border:1px solid var(--rule);padding:6px 12px;flex:1}
  .actions button+button,.cta{color:var(--accent);border-color:#74412a;background:#ff985d0a}
  .actions button:hover,.cta:hover{background:#252732}
  .actions button+button:before,.cta:before{content:'⇄';font-size:19px;vertical-align:-1px;margin-right:6px}
  dialog{width:min(100%,600px);max-width:100%;margin:auto;border:1px solid var(--rule);border-radius:18px;padding:0;max-height:90vh;max-height:90dvh;background:var(--base);color:inherit;text-align:left;overflow:hidden;font:inherit;box-shadow:0 12px 70px #0007}
  dialog[open]{display:flex;flex-direction:column}
  dialog::backdrop{background:#030408c4}
  .head,.foot,.pairs,.teams{display:flex;align-items:center;gap:6px}
  .head{padding:9px 10px 6px 18px;flex:none}
  h2{flex:1;font:italic 700 25px/1.1 BarlowC,Arial,sans-serif;letter-spacing:-.7px;margin:0}
  .close{width:44px;font:400 27px/1 Arial;color:var(--muted)}
  .pane{overflow:auto;overscroll-behavior:contain;scrollbar-width:thin;padding:0 18px 20px;scroll-padding:8px}
  .teams{flex-wrap:wrap;gap:8px}
  .teams button{min-width:calc((100% - 24px) / 4);border:1px solid var(--rule);padding:8px 12px;background:#191c25;flex-grow:1}
  .teams button:hover{border-color:var(--accent)}
  .teams button.current{border-color:var(--accent);color:var(--accent)}
  h3{margin:18px 0 9px;color:var(--muted);font:700 12px/1.35 DMEditorial,Arial,sans-serif;letter-spacing:1px;text-transform:uppercase}
  .teams+button{width:100%;margin-top:12px}
  .pairs{padding:0 18px 9px;font-size:12px;justify-content:space-between;color:var(--muted)}
  .pairs button{font-size:18px;min-width:38%;color:var(--accent);background:#191c25;font-weight:700}
  .pairs button:last-child{color:var(--alt)}
  .pairs button:after{content:'⌄';margin-left:7px;font:16px Arial;color:var(--muted)}
  .pairs small{display:block;font-size:11px;color:var(--muted);font-weight:500;line-height:1.6}
  .filters{display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;border-bottom:1px solid var(--rule);padding:0 12px}
  .filters button{font-size:13px;border-radius:0;color:var(--muted);border-bottom:2px solid transparent}
  .filters [aria-pressed=true]{color:inherit;border-color:var(--accent)}
  .row{display:grid;grid-template-columns:26% minmax(0,1fr) 26%;align-items:center;gap:3px;min-height:60px;border-bottom:1px solid #252a35;padding:9px 0}
  .row.single{grid-template-columns:minmax(0,1fr) 36%}
  .row.single .label{text-align:left;font-size:14px}
  .label{font-size:13px;text-align:center;line-height:1.3}
  .stat{display:grid;gap:3px;font-variant-numeric:tabular-nums;font-weight:700;font-size:18px;justify-items:start}
  .row:not(.single):has([data-compare-rank]) .stat:not(:has([data-compare-rank]))::after{content:"";height:17px}
  .row:not(.single):has(small) .stat:not(:has(small))::before{content:"";height:16px;order:1}
  .stat:last-child{justify-items:end}
  .stat[aria-label]{color:var(--muted)}
  .stat small{font-size:12px;font-weight:400;color:var(--muted)}
  .rail{width:90%;height:4px;display:flex;gap:3px;margin:7px auto 0}
  .rail i{border-radius:3px;background:var(--accent)}
  .rail i+i{background:var(--alt)}
  details{color:var(--muted);font-size:13px;line-height:1.5;margin:12px 0 0}
  summary{cursor:pointer;padding:12px 0;font-weight:650;color:inherit}
  p{margin:0 0 10px}
  .cta{font-size:13px}
  @media(max-width:480px){dialog{border:none;border-radius:16px 16px 0 0;margin:auto auto 0;max-height:96vh;max-height:96dvh;padding-bottom:env(safe-area-inset-bottom)}}
  @media(max-width:375px){.filters{padding:0 7px}.filters button{font-size:12px;padding:4px}.pane{padding:0 12px 16px}.pairs{padding:0 12px 6px}.label{font-size:12px}.stat{font-size:16px}.teams button{min-width:calc((100% - 16px)/3)}.actions button{padding:6px}.head{padding-left:12px}.pairs button{font-size:16px}}
  @media(max-height:460px){dialog{max-height:100vh;max-height:100dvh}.pairs small{display:none}.pairs,.head{padding-block:0}.filters button,.pairs button,.close{min-height:36px}}
  /* Equal-size team selectors, same styling and a reversible orientation. */
  .teams{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:7px}
  .teams button{min-width:0;width:100%;padding:8px 1px;font-size:14px;border:1px solid #303641}
  .pairs{display:grid;grid-template-columns:minmax(0,1fr) 44px minmax(0,1fr);align-items:stretch}
  .pairs button[data-side]{min-width:0;width:100%;border:1px solid #313744;color:#f7f8fb;background:#191c25}
  .pairs button[data-side]:hover{border-color:var(--muted)}
  .pairs button[data-side]::after{display:inline-block;margin-left:6px;vertical-align:3px;content:"";width:6px;height:6px;border:solid var(--muted);border-width:0 1.5px 1.5px 0;transform:rotate(45deg)}
  .pairs button.swap{display:grid;place-items:center;min-width:44px;background:transparent;color:inherit;padding:0}
  .pairs button.swap:hover{background:#242934}
  .pairs button.swap:after{content:none}
  .filters{display:grid;grid-auto-flow:column;grid-auto-columns:minmax(0,1fr);padding:0 6px}
  .filters button{min-width:0;padding:4px 1px;text-align:center}
  .row{grid-template-columns:minmax(0,1fr) minmax(0,1.58fr) minmax(0,1fr);align-items:center;text-align:center}
  .row:not(.single) .stat{justify-items:center;align-content:center;min-width:0;text-align:center}
  .row:not(.single):has([data-compare-rank]) .stat:not(:has([data-compare-rank]))::after,
  .row:not(.single):has(small) .stat:not(:has(small))::before{display:none}
  .row:not(.single):has([data-compare-rank]) .stat:not(:has([data-compare-rank]))::after{content:"";display:block;height:16.84px;order:2}
  .row:not(.single):has(small) .stat:not(:has(small))::before{content:"";display:block;height:16.2px;order:1}
  .stat b{font-variant-numeric:tabular-nums}
  .stat small{order:1}
  .stat [data-compare-rank]{order:2}
  .stat.na{font-size:12px;line-height:1.2;font-weight:500;color:var(--muted)}
  .row.single .stat.na{text-align:right}
  .row.single .label{padding-right:7px}
  .label{overflow-wrap:anywhere}
  .rail{width:98%;height:4px;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:5px;margin:8px auto 0}
  .rail span{height:4px;display:flex;justify-content:flex-end;border-radius:4px;background:#303541;overflow:hidden}
  .rail span+span{justify-content:flex-start}
  .rail span i{display:block;height:4px;border-radius:4px;background:#9bd6e4}
  .coverage{color:var(--muted);font:500 12px/1.45 DMEditorial,Arial,sans-serif;line-height:1.4;margin:12px auto 2px;text-align:center;text-wrap:pretty}
  .coverage+ .row{margin-top:5px}
  @media(max-width:430px){.teams{grid-template-columns:repeat(3,minmax(0,1fr))}}
  @media(max-width:375px){.filters button{font-size:12px;padding:4px 0}.pairs{gap:4px}}
  @media(max-width:335px){.filters button{font-size:11.5px}.stat{font-size:15px}.stat.na{font-size:11.5px}}
  @media(max-height:460px){.pairs button[data-side],.pairs button.swap,.filters button{min-height:44px}.head{padding-block:0}}
  `;
  function el(tag,cls,text) {
    const node=document.createElement(tag); if(cls)node.className=cls;
    if(text!=null)node.textContent=text; return node;
  }
  function btn(label,fn,cls) {
    const b=el("button",cls,label); b.type="button"; b.setAttribute("aria-label",label); b.onclick=fn; return b;
  }
  function badge(v) {
    const b=el("b",null,"Top "+v.rank);
    b.dataset.compareRank=v.rank;
    if(v.tied)b.textContent+=" · empate"
    b.title="Puesto provisional "+v.rank+" del partido"+(v.tied?" · compartido":"");
    b.setAttribute("aria-label",b.title);
    b.style.cssText="font:700 11px/1.35 DMEditorial,Arial,sans-serif;display:inline-block;letter-spacing:0;padding:1px 5px;border-radius:5px;white-space:nowrap;vertical-align:1px;background:#ffffff0d;color:"+["","#ffcf6d","#cfdef5","#ffaa82"][v.rank];
    return b;
  }
  function attach(host,name,model) {
    if(!model.values[name]||host.querySelector("[data-compare-host]"))return;
    // Keep host typography and already-rendered counts.
    const labels={"Pases completados":"passPct","Tiros a puerta":"shotPct","Paradas":"saves","Bloqueos y cortes":"blocks","Recuperaciones":"recoveries","Presiones":"pressures"};
    for(const span of host.querySelectorAll(".numbers > span")) {
      const key=span.dataset.metric||labels[span.textContent.split(":")[0]];
      const v=model.values[name][key];
      if(v?.rank&&!span.querySelector("[data-compare-rank]")) {
        const b=badge(v); b.style.marginLeft="5px"; span.append(b);
      }
    }
    const mount=el("div"); mount.dataset.compareHost=name; host.append(mount);
    const root=mount.attachShadow({mode:"open"}), actions=el("div","actions");
    root.append(el("style",null,css),actions);
    actions.append(btn("Cifras",()=>open(false)),btn("Comparar",()=>open(true)));
    function open(startWithPicker) {
      let left=name, right=null, category="Todo";
      const metricState={part:0,mode:"pct",section:"Todo"};
      const dlg=el("dialog"), head=el("div","head"), title=el("h2"), pane=el("div","pane");
      title.id="ctitle";title.tabIndex=-1;dlg.setAttribute("aria-labelledby","ctitle");
      const close=btn("×",()=>dlg.close(),"close");close.setAttribute("aria-label","Cerrar");
      const opener=root.activeElement;
      const doc=dlg.ownerDocument,html=doc.documentElement;
      const keyboardStyle=el("style",null,".pane[data-keyboard-stats]:focus-visible{outline:2px solid currentColor;outline-offset:-3px}");
      root.append(keyboardStyle);
      pane.setAttribute("data-keyboard-stats","");
      pane.setAttribute("role","region");
      pane.style.overscrollBehavior="contain";
      const beforeOverflow=html.style.overflow;
      const clean=()=>{
        keyboardStyle.remove();dlg.remove();
        if(html.style.overflow==="hidden")html.style.overflow=beforeOverflow;
        if(!opener?.isConnected||!opener.getClientRects().length)return;
        opener.focus({preventScroll:true});
        const r=opener.getBoundingClientRect();
        if(r.top<70||r.bottom>innerHeight-70)opener.scrollIntoView({block:"center",behavior:"instant"});
      };
      dlg.addEventListener("keydown",ev=>{
        if(ev.defaultPrevented||ev.altKey||ev.ctrlKey||ev.metaKey||ev.shiftKey)return;
        if(!["PageDown","PageUp","Home","End","ArrowUp","ArrowDown"].includes(ev.key))return;
        if(ev.target.closest("input,textarea,select,[contenteditable=true]"))return;
        if((ev.key==="ArrowUp"||ev.key==="ArrowDown")&&ev.target!==pane&&ev.target!==title)return;
        ev.preventDefault();
        if(!pane.classList.contains("choose"))pane.focus({preventScroll:true});
        const step=Math.max(40,pane.clientHeight-58);
        const delta={PageDown:step,PageUp:-step,Home:-pane.scrollHeight,End:pane.scrollHeight,ArrowUp:-42,ArrowDown:42};
        pane.scrollTop+=delta[ev.key];
      });
      dlg.addEventListener("close",clean,{once:true});
      head.append(title,close);dlg.append(head,pane);root.append(dlg);
      function reset(header) {
        title.textContent=header;head.replaceChildren(title,close);
        dlg.replaceChildren(head,pane); pane.replaceChildren();pane.scrollTop=0;
        if(dlg.open)title.focus({preventScroll:true});
      }
      function choose(side) {
        const other=side==="left"?right:left;
        reset("Comparar con "+other);
        pane.classList.add("choose");
        pane.removeAttribute("tabindex");
        pane.setAttribute("aria-label","Elegir jugador");
        const pool=model.names.filter(n=>n!==other);
        for(const team of [...new Set(pool.map(n=>model.players[n].team))]) {
          const group=el("div","teams");pane.append(el("h3",null,team||"Jugadores"),group);
          pool.filter(n=>model.players[n].team===team).sort((a,b)=>a.localeCompare(b,"es")).forEach(n=>{
            group.append(btn(n,()=>{if(side==="left")left=n;else right=n;show();},[left,right].includes(n)?"current":""));
          });
        }
        if(right)pane.append(btn("Volver",show));
      }
      function available(n,key) {
        const col=model.values[n];
        if(!col||col[key].score===null)return false;
        // A 0/0 or a missing sample must not stand in for zero success.
        if(["shots.onTarget","shots.offTarget"].includes(key)&&!col.shotPct.d)return false;
        if(["duelsWon","duelsLost"].includes(key)&&!col.duelPct.d)return false;
        if(key==="chances"&&!col["shots.total"].n)return false;
        return true;
      }
      function value(n,key) {
        if(!available(n,key))return el("div","stat na","Sin datos");
        const v=model.values[n][key],stat=el("div","stat",v.text);
        if(key==="passPct"){
          const p=model.players[n].passes
          stat.textContent=v.text
          stat.append(el('small',null,v.ratio))
          stat.append(el('small',null,p.unknown?p.unknown+' en duda':'Resueltos'))

          return stat
        }
        if(v.ratio)stat.append(el("small",null,v.ratio));
        if(!right&&v.rank)stat.append(badge(v));
        return stat;
      }
      function lead25(row,m){
        if(!right||!available(left,m.key)||!available(right,m.key))return
        const a=model.values[left][m.key],b=model.values[right][m.key]
        const down=["concedePct25","conceded","losses","passes.failed","shots.offTarget","duelsLost","stripped","chances"].includes(m.key)
        const min=({passPct:20,duelPct:3,shotPct:3,concedePct25:5})[m.key]||1
        if(a.d<min||b.d<min)return
        if(["passes.deliveredWithoutControl","benchMinutes","minutes","shots.unknown","passes.unknown","duelsOpen"].includes(m.key))return
        const diff=compare(a,b)
        if(!diff){row.dataset.tie="1";return}
        const first=down?diff<0:diff>0
        const cell=row.querySelectorAll(".stat")[first?0:1],name=first?left:right
        const tag=a.rate?(down?"Menor %":"Mayor %"):down?"Menos":(a.reboundCount||b.reboundCount)?"Mejor aporte":"Más"
        cell.dataset.lead=a.rate?'rate':'count'
        row.dataset.leader=name
        cell.setAttribute("aria-label",cell.getAttribute("aria-label")+" · "+(a.rate?(down?"Menor porcentaje":"Mayor porcentaje"):tag))
        const cue=el("span","lp25cue",tag)
        cue.setAttribute("aria-hidden","true");cell.append(cue)
      }
      function show() {
        reset(right?"Cara a cara":left);
        pane.classList.remove("choose");
        pane.tabIndex=0;
        const selected=[left,right].filter(Boolean);
        const infoOnly=new Set(["shots.unknown","passes.unknown","duelsOpen"]);
        const rows=model.metrics.filter(m=>!infoOnly.has(m.key)&&selected.some(n=>available(n,m.key)));
        if(right){
          const pair=el("div","pairs");
          const select=(side,n)=>{
            const b=btn(n,()=>choose(side));b.dataset.side=side;
            b.setAttribute("aria-label","Cambiar a "+n);b.prepend(el("small",null,model.players[n].team));
            return b;
          };
          const flip=btn("Intercambiar jugadores",()=>{
            const old=pane.scrollTop;
            [left,right]=[right,left];
            show();pane.scrollTop=old;
            dlg.querySelector(".swap").focus({preventScroll:true});
          },"swap");
          flip.innerHTML='<svg aria-hidden="true" width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 8h16l-4-4M20 16H4l4 4"/></svg>';
          pair.append(select("left",left),flip,select("right",right));
          pane.before(pair);
        } else close.before(btn("Comparar",()=>choose("right"),"cta"));
        if(right&&global.LaPistaModos)return global.LaPistaModos.pair(pane,[left,right],metricState);
        const filters=el("div","filters");
        filters.setAttribute("role","group");filters.setAttribute("aria-label","Estadísticas");
        pane.before(filters);
        const sections=[...new Set(rows.map(m=>m.section))];
        if(!sections.includes(category))category="Todo";
        for(const s of ["Todo",...sections])filters.append(btn(s,()=>{category=s;render();}));
        function render() {
          for(const b of filters.children)b.setAttribute("aria-pressed",String(b.textContent===category));
          pane.replaceChildren();pane.scrollTop=0;
          pane.setAttribute("aria-label",(right?left+" frente a "+right:"Cifras de "+left)+" · "+category);
          if(category==="Pase")pane.append(el("p","coverage","Los envíos jugables sin control suman al acierto, no a los pases completados."));
          else if(category==="Todo")pane.append(el("p","coverage","Solo se cuentan acciones identificadas."));
          if(right)pane.append(el("p","coverage","Más indica volumen. Los porcentajes se destacan con muestra suficiente."))
          for(const s of sections) {
            if(category!=="Todo"&&s!==category)continue;
            if(category==="Todo")pane.append(el("h3",null,s));
            for(const m of rows.filter(r=>r.section===s)) {
              const row=el("div",right?"row":"row single");
              row.dataset.key=m.key;
              const label=el("div","label",m.title);
              if(right) {
                const a=model.values[left][m.key],b=model.values[right][m.key];
                row.append(value(left,m.key),label,value(right,m.key));
                if(available(left,m.key)&&available(right,m.key)&&a.score+b.score>0) {
                  // Shared axis: 0–100% for every rate, 0 to observed maximum for counts.
                  const cap=a.rate?1:Math.max(...model.names.map(n=>model.values[n][m.key].score||0));
                  const rail=el("div","rail");rail.setAttribute("aria-hidden","true");
                  for(const v of [a,b]){
                    const side=el("span"),i=el("i");i.style.width=(100*v.score/cap)+"%";
                    side.append(i);rail.append(side);
                  }
                  label.append(rail);
                }
              } else row.append(label,value(left,m.key));
              row.setAttribute("role","group");
              row.setAttribute("aria-label",m.title);
              label.setAttribute("aria-hidden","true");
              row.querySelectorAll(".stat").forEach((stat,i)=>{
                stat.setAttribute("role","group");
                stat.setAttribute("aria-label",(i===0?left:right)+" · "+Array.from(stat.childNodes,x=>x.textContent).join(" · "));
              });
              lead25(row,m);pane.append(row);
            }
          }
          const note=el("details");
          note.append(el("summary",null,"¿Cómo se calcula?"));
          const explain=t=>note.append(el("p",null,t));
          explain("Precisión de tiro = a puerta / remates totales. En pérdidas, fallos y goles recibidos gana la cifra menor.")
          explain("* Las asistencias por rechace suman igual. En empate gana quien tenga más directas.")
          if(rows.some(m=>m.key==="duelPct"))explain("Duelos, robos directos y pases interceptados: solo se comparan acciones con ambos protagonistas identificados. El podio de eficacia en duelos exige al menos tres resueltos.");
          for(const n of [left,right].filter(Boolean)){
            const ranges=[];
            const c=model.values[n],pc=c["passes.unknown"].n,sc=c["shots.unknown"].n,dc=c.duelsOpen?.n;
            const coverage=[pc?pc+" de pase":"",sc?sc+" de tiro":""].filter(Boolean);
            if(dc)explain(n+" · "+dc+(dc===1?" duelo sin ganador":" duelos sin ganador"));
            if(coverage.length)explain(n+" · Casos sin resolver: "+coverage.join(" · ")+".");
            for(const [k,l] of [["passPct","pase"],["shotPct","tiro"]]){
              const x=model.values[n][k].bounds;
              if(x&&x[0]!==x[1])ranges.push(l+" "+fmt(x[0])+"–"+fmt(x[1])+" %");
            }
            if(ranges.length)explain(n+" si los casos sin resolver fueran todos fallos o todos aciertos: "+ranges.join(" · ")+".");
          }
          pane.append(note);
        }
        render();
      }
      if(startWithPicker)choose("right");else show();
      dlg.showModal();html.style.overflow="hidden"; title.focus({preventScroll:true});
    }
    return mount;
  }
  // Count and court exposure must refer to the same audited interval.
  const rateTitles={passRate31:"Pases completos",recoveryRate31:"Recuperaciones",
    cutRate31:"Cortes y bloqueos",lossRate31:"Pérdidas"};
  function auditedRates(rows, sample, count, {fieldOnly=false}={}) {
    const out=[];
    const minutes=t=>Math.floor(t/6000)+":"+String(Math.floor(t/100)%60).padStart(2,"0");
    for(const [name,[n,cs]] of Object.entries(rows||{})){
      const s=sample(name);
      if(!s||!Number.isFinite(s.total)||s.total<=0||s.court!==cs||cs<120000||
         (s.court+s.bench)*4<s.total*3||!Number.isSafeInteger(n)||n<0||count(name)!==n)continue;
      if(fieldOnly&&name==="Kike")continue; // He played entirely in goal; different exposure.
      out.push({name,n,cs,coverage:Math.round(100*(s.court+s.bench)/s.total),minutes:minutes(cs),value:n*60000/cs});
    }
    return out;
  }
  const exactRateOrder=(a,b)=>a.cs&&b.cs?a.n*b.cs-b.n*a.cs:a.value-b.value;
  const api={create,auditedRates,exactRateOrder,rateTitles};
  if(typeof module!=="undefined"&&module.exports)module.exports=api;
  if(global)global.LaPistaCompare=api;
})(typeof window==="undefined"?null:window);
