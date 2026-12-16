'use strict';
;(function(global){
'use strict';
const data={"Kitus":[{"n":79,"z":[4,0,1,5,6,5,4,1,4],"inferidas":12,"inferidasZ":[0,0,0,4,2,2,3,0,1]},{"n":29,"z":[0,0,0,2,0,2,3,0,1],"inferidas":6,"inferidasZ":[0,0,0,2,0,2,2,0,0]},{"n":18,"z":[1,0,1,2,2,0,0,0,2],"inferidas":3,"inferidasZ":[0,0,0,1,1,0,0,0,1]},{"n":32,"z":[3,0,0,1,4,3,1,1,1],"inferidas":3,"inferidasZ":[0,0,0,1,1,0,1,0,0]}],"Migui":[{"n":135,"z":[8,2,6,13,11,8,7,7,8],"inferidas":25,"inferidasZ":[4,0,1,5,5,3,3,1,3]},{"n":54,"z":[2,0,1,7,5,3,4,3,2],"inferidas":9,"inferidasZ":[1,0,0,2,2,0,3,0,1]},{"n":38,"z":[4,1,3,3,4,3,2,2,1],"inferidas":8,"inferidasZ":[2,0,0,1,2,2,0,1,0]},{"n":43,"z":[2,1,2,3,2,2,1,2,5],"inferidas":8,"inferidasZ":[1,0,1,2,1,1,0,0,2]}],"Vics":[{"n":92,"z":[4,2,7,4,9,12,3,4,6],"inferidas":10,"inferidasZ":[0,0,1,1,4,3,1,0,0]},{"n":30,"z":[1,1,1,2,3,3,1,0,2],"inferidas":3,"inferidasZ":[0,0,0,0,2,1,0,0,0]},{"n":26,"z":[1,0,1,0,3,5,1,1,2],"inferidas":2,"inferidasZ":[0,0,0,0,1,1,0,0,0]},{"n":36,"z":[2,1,5,2,3,4,1,3,2],"inferidas":5,"inferidasZ":[0,0,1,1,1,1,1,0,0]}],"Churdu":[{"n":84,"z":[6,0,2,7,4,2,6,7,4],"inferidas":5,"inferidasZ":[0,0,0,2,0,0,1,1,1]},{"n":21,"z":[1,0,1,1,0,1,0,3,1],"inferidas":1,"inferidasZ":[0,0,0,0,0,0,0,1,0]},{"n":35,"z":[2,0,0,2,2,0,2,3,3],"inferidas":2,"inferidasZ":[0,0,0,1,0,0,0,0,1]},{"n":28,"z":[3,0,1,4,2,1,4,1,0],"inferidas":2,"inferidasZ":[0,0,0,1,0,0,1,0,0]}],"Chelo":[{"n":148,"z":[7,10,9,5,9,6,3,7,6],"inferidas":17,"inferidasZ":[4,3,3,1,3,0,1,0,2]},{"n":40,"z":[0,1,2,3,3,0,0,1,3],"inferidas":4,"inferidasZ":[0,1,1,0,1,0,0,0,1]},{"n":52,"z":[5,6,2,1,3,3,0,0,2],"inferidas":6,"inferidasZ":[3,2,0,0,0,0,0,0,1]},{"n":56,"z":[2,3,5,1,3,3,3,6,1],"inferidas":7,"inferidasZ":[1,0,2,1,2,0,1,0,0]}],"Kike":[{"n":77,"z":[1,0,0,16,0,0,0,0,0],"inferidas":7,"inferidasZ":[0,0,0,7,0,0,0,0,0]},{"n":29,"z":[0,0,0,5,0,0,0,0,0],"inferidas":3,"inferidasZ":[0,0,0,3,0,0,0,0,0]},{"n":21,"z":[1,0,0,5,0,0,0,0,0],"inferidas":3,"inferidasZ":[0,0,0,3,0,0,0,0,0]},{"n":27,"z":[0,0,0,6,0,0,0,0,0],"inferidas":1,"inferidasZ":[0,0,0,1,0,0,0,0,0]}],"Pate":[{"n":80,"z":[4,2,3,2,0,1,8,2,2],"inferidas":4,"inferidasZ":[0,0,1,1,0,0,2,0,0]},{"n":30,"z":[1,1,0,1,0,1,3,0,0],"inferidas":1,"inferidasZ":[0,0,0,1,0,0,0,0,0]},{"n":27,"z":[3,1,2,1,0,0,4,1,0],"inferidas":2,"inferidasZ":[0,0,0,0,0,0,2,0,0]},{"n":23,"z":[0,0,1,0,0,0,1,1,2],"inferidas":1,"inferidasZ":[0,0,1,0,0,0,0,0,0]}],"Les":[{"n":56,"z":[2,1,1,8,5,1,3,1,3],"inferidas":7,"inferidasZ":[0,0,0,4,2,0,1,0,0]},{"n":27,"z":[1,0,1,3,1,0,1,1,1],"inferidas":2,"inferidasZ":[0,0,0,1,1,0,0,0,0]},{"n":19,"z":[1,1,0,4,2,1,1,0,1],"inferidas":4,"inferidasZ":[0,0,0,3,0,0,1,0,0]},{"n":10,"z":[0,0,0,1,2,0,1,0,1],"inferidas":1,"inferidasZ":[0,0,0,0,1,0,0,0,0]}],"Pilbi":[{"n":42,"z":[0,3,5,1,1,5,1,4,1],"inferidas":4,"inferidasZ":[0,0,0,1,1,2,0,0,0]},{"n":17,"z":[0,1,2,0,1,1,0,2,0],"inferidas":2,"inferidasZ":[0,0,0,0,1,1,0,0,0]},{"n":8,"z":[0,0,0,0,0,2,1,1,0],"inferidas":1,"inferidasZ":[0,0,0,0,0,1,0,0,0]},{"n":17,"z":[0,2,3,1,0,2,0,1,1],"inferidas":1,"inferidasZ":[0,0,0,1,0,0,0,0,0]}],"Sauco":[{"n":73,"z":[1,2,1,5,4,1,3,2,1],"inferidas":5,"inferidasZ":[0,0,0,1,2,0,1,0,1]},{"n":18,"z":[1,1,0,0,1,0,1,0,0],"inferidas":2,"inferidasZ":[0,0,0,0,1,0,1,0,0]},{"n":31,"z":[0,0,0,5,1,0,1,1,1],"inferidas":2,"inferidasZ":[0,0,0,1,0,0,0,0,1]},{"n":24,"z":[0,1,1,0,2,1,1,1,0],"inferidas":1,"inferidasZ":[0,0,0,0,1,0,0,0,0]}],"Lindi":[{"n":117,"z":[5,4,6,5,11,7,5,1,6],"inferidas":8,"inferidasZ":[0,0,2,0,4,1,1,0,0]},{"n":45,"z":[2,2,2,2,2,2,2,0,3],"inferidas":4,"inferidasZ":[0,0,2,0,2,0,0,0,0]},{"n":33,"z":[2,1,1,0,2,0,1,1,1],"inferidas":2,"inferidasZ":[0,0,0,0,1,0,1,0,0]},{"n":39,"z":[1,1,3,3,7,5,2,0,2],"inferidas":2,"inferidasZ":[0,0,0,0,1,1,0,0,0]}],"Busi":[{"n":99,"z":[1,2,4,7,7,10,3,6,4],"inferidas":14,"inferidasZ":[0,1,1,3,6,2,0,0,1]},{"n":28,"z":[0,1,2,1,2,3,0,1,0],"inferidas":3,"inferidasZ":[0,0,0,0,2,1,0,0,0]},{"n":25,"z":[0,0,0,4,3,1,3,2,0],"inferidas":6,"inferidasZ":[0,0,0,3,3,0,0,0,0]},{"n":46,"z":[1,1,2,2,2,6,0,3,4],"inferidas":5,"inferidasZ":[0,1,1,0,1,1,0,0,1]}],"Cobo":[{"n":91,"z":[2,5,1,11,1,2,0,2,3],"inferidas":6,"inferidasZ":[0,1,0,2,0,1,0,0,2]},{"n":15,"z":[0,3,0,0,1,2,0,1,1],"inferidas":3,"inferidasZ":[0,1,0,0,0,1,0,0,1]},{"n":31,"z":[0,0,0,4,0,0,0,1,2],"inferidas":1,"inferidasZ":[0,0,0,0,0,0,0,0,1]},{"n":45,"z":[2,2,1,7,0,0,0,0,0],"inferidas":2,"inferidasZ":[0,0,0,2,0,0,0,0,0]}]};
const css=`
.z20{display:block;color:var(--ink,#f7f8fb);font-family:inherit;font-variant-numeric:tabular-nums;line-height:1.35;margin:auto;max-width:620px;padding:8px 0 18px;--zmuted:var(--dim,#b3b9c5);--zline:var(--line,#303640);--zsignal:var(--signal,#ff985d)}
.z20 *{box-sizing:border-box}
.z20 .zhead,.z20 .ztools,.z20 .zline,.z20 .zlegend,.z20 .zlabels{display:flex;align-items:center;justify-content:space-between}
.z20 .zhead{gap:4px 15px;flex-wrap:wrap;border-bottom:1px solid var(--zline)}
.z20 .zhead h3{margin:0;letter-spacing:-.03em;font-size:19px;font-style:italic;line-height:1.2}
.z20 .ztools{flex:auto;min-width:min(100%,225px);max-width:300px}
.z20 button,.z20 summary{cursor:pointer;min-height:44px;background:transparent;color:inherit;border:0;text-align:left;padding:0;font:inherit;appearance:none}
.z20 button:focus-visible,.z20 summary:focus-visible{outline:2px solid currentColor;outline-offset:2px}
.z20 .ztools button{flex:1;justify-content:center;text-align:center;padding:0 6px;font-size:14px;color:var(--zmuted);font-weight:620}
.z20 .ztools button[aria-pressed=true]{color:inherit;box-shadow:inset 0 -3px var(--zsignal)}
.z20 .ztools button:first-child{flex:1.5}
.z20 .zline,.z20 .zlabels,.z20 .zlegend{font-size:13px;color:var(--zmuted)}
.z20 .zline{flex-wrap:wrap;gap:6px;margin:12px 0 8px}
.z20 .zline b{color:var(--ink,#fff);font-size:14px;font-weight:650}
.z20 .zlabels{margin-top:5px}
.z20 .zlabels span{flex:1;text-align:center}
.z20 .zpitch{position:relative;display:grid;grid-template-columns:repeat(3,1fr);grid-template-rows:repeat(3,1fr);gap:1px;border:1px solid #809a9f;background:#516271;aspect-ratio:2}
.z20 .zpitch svg{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}
.z20 .zpitch [data-zcell]{display:flex;align-items:center;justify-content:center;isolation:isolate}
.z20 .zpitch [data-zcell] b{z-index:1;position:relative;min-width:28px;padding:4px;text-align:center;border-radius:20px;line-height:20px;font-size:16px;color:#fff;background:#071520df;font-weight:700}
.z20 .zlegend{gap:9px;justify-content:start;margin-top:12px}
.z20 .zgrad{height:7px;flex:0 1 124px;background:linear-gradient(to right,#12222b,#176674,#208878,#f9c255,#ff7532);border-radius:8px}
.z20 .zinfo{padding:0;margin:6px 0 0;border:0}
.z20 .zinfo summary{font-size:14px;color:var(--zmuted);display:flex;justify-content:space-between;align-items:center;list-style:none}
.z20 .zinfo summary::-webkit-details-marker{display:none}
.z20 .zinfo summary:after{content:'+';font-size:19px}
.z20 .zinfo[open] summary:after{content:'−'}
.z20 .zinfo p,.z20 .zscope,.z20 .zempty{font-size:14px;line-height:1.45;color:var(--zmuted);margin:7px 0 0}
.z20 .zscope{font-size:13px}
.z20 .zempty{border-left:3px solid var(--zline);padding:4px 0 4px 12px}
.z20 .zinfo summary:hover,.z20 button:hover{color:inherit}
`;
const pitch='<svg aria-hidden="true" viewBox="0 0 400 200" fill="none" stroke="#fff" opacity=".53" stroke-width="1.25" preserveAspectRatio="none"><path d="M200 0V200M0 25A60 60 0 0 1 60 85V115A60 60 0 0 1 0 175M400 25A60 60 0 0 0 340 85V115A60 60 0 0 0 400 175M1 85V115M399 85V115"/><circle cx="200" cy="100" r="30"/><circle cx="200" cy="100" r="1.5"/><circle cx="100" cy="100" r="1.5"/><circle cx="300" cy="100" r="1.5"/></svg>';
const label=i=>['Defensa','Medio','Ataque'][i%3]+', '+['izquierda','centro','derecha'][Math.floor(i/3)];
// Local to Zonas: evidence by stable action ID, not aggregate incidence or XY tracks.
const auditedSectors=Object.freeze([
 Object.freeze({key:"passes:0259-E02",goal:"0259-E03",owner:"Kitus",part:3,zone:0,endpoint:"destination",direction:"backward",label:"Recepción del pase de Chelo",basis:"estimated-sector-from-visible-continuity"}),
 Object.freeze({key:"0259-E03",goal:"0259-E03",owner:"Chelo",part:3,zone:2,endpoint:"origin",label:"Remate del 8–6",basis:"estimated-sector-from-video"})
]);
function sectorEvidence(rows, name, part){
 return rows.filter(r=>r.owner===name&&(part===0||r.part===part));
}
function mountEvidence(host,name,part){
 const evidence=sectorEvidence(auditedSectors,name,part);
 if(!evidence.length)return;
 const box=document.createElement("section");box.className="zscope";box.setAttribute("aria-label","Sectores revisados");
 for(const e of evidence){
  const row=document.createElement("p");row.dataset.zEvidence=e.key;row.dataset.zone=e.zone;
  const title=document.createElement("b");title.textContent=e.label+": ";
  const link=document.createElement("a");link.href="#jugada/"+e.goal;link.textContent="Ver jugada";
  row.append(title,label(e.zone)+" · Sector estimado. ",link);
  box.append(row);
 }
 host.append(box);
}
function color(n,high){
 if(!n)return '#12222b';
 const a=[[23,102,116],[32,136,120],[249,194,85],[255,117,50]],r=3*(n-1)/Math.max(1,high-1),k=Math.min(2,Math.floor(r));
 return 'rgb('+a[k].map((v,i)=>Math.round(v+(a[k+1][i]-v)*(r-k))).join(',')+')';
}
function mount(host,name,handlers={}){
 if(!host||!Object.hasOwn(data,name))return;
 const rows=data[name],high=Math.max(...rows[0].z);
 const area=document.createElement('section');area.className='z20';
 area.setAttribute('aria-label','Actividad de '+name+' por zonas');
 area.innerHTML='<style>'+css+'</style><div class="zhead"><h3>Actividad por zonas</h3><div class="ztools" role="group" aria-label="Tramo del partido">'+['Global','1.º','2.º','3.º'].map((l,i)=>'<button type="button" aria-label="'+(i?'Tramo '+i:'Partido completo')+'" aria-pressed="false" data-zpart="'+i+'">'+l+'</button>').join('')+'</div></div><div class="zresult" aria-live="polite"></div><details class="zinfo"><summary>Qué mide el mapa</summary><p>Cuenta el origen de los pases y los remates, los cortes y las recuperaciones de '+name+'. Un corte y su recuperación inmediata cuentan una sola vez. Si el mismo toque también es un pase, tampoco se duplica.</p><p>Cada equipo ataca hacia la derecha. La parte superior es su banda izquierda. La intensidad representa cuántas acciones hay por sector. Se distinguen las estimadas por las líneas de la pista, el saque o dos toques seguidos. No se conectan puntos entre jugadas. El gris oscuro indica que no se ha localizado ninguna, no que el jugador no haya pasado por ahí.</p><p>El máximo es el de la zona más activa del jugador en todo el partido. La escala se mantiene al cambiar de tramo; varía entre jugadores. Los tramos son aproximados.</p></details>';
 host.replaceChildren(area);
 function setPart(i){
  if(!Number.isInteger(i)||i<0||i>3)return;
  area.querySelectorAll('[data-zpart]').forEach(x=>x.setAttribute('aria-pressed',String(+x.dataset.zpart===i)));
  const {n,z}=rows[i],total=z.reduce((a,b)=>a+b,0);
  const rec='<div class="zline"><b data-zcount>'+total+' de '+n+' acciones ubicadas</b><span>'+(i?'Tramo '+i+' aprox.':'Ataque →')+'</span></div>';
  const cells=z.map((v,k)=>'<div role="listitem" aria-label="'+label(k)+': '+v+(rows[i].inferidasZ?.[k]?', '+rows[i].inferidasZ[k]+' con sector estimado':'')+'" title="'+label(k)+': '+v+(rows[i].inferidasZ?.[k]?' · '+rows[i].inferidasZ[k]+' con sector estimado':'')+'" data-zcell="'+v+'" style="background:'+color(v,high)+'">'+(v?'<b aria-hidden="true">'+v+'</b>':'')+'</div>').join('');
  const map='<div class="zpitch" role="list" aria-label="Nueve zonas de juego, ataque hacia la derecha">'+cells+pitch+'</div><div class="zlabels"><span>Defensa</span><span>Medio</span><span>Ataque →</span></div><div class="zlegend"><span>0</span><span class="zgrad"></span><span>'+high+' · Máximo personal</span></div><p class="zscope">'+(rows[i].inferidas?(total-rows[i].inferidas)+' con sector registrado · '+rows[i].inferidas+' con sector estimado. ':'')+'No mide tiempo ni distancia.</p>';
  const reason=!n?'No hay acciones de estos tipos en este tramo.':!total?'No hay acciones con zona completa en este tramo.':'Se necesitan al menos tres acciones ubicadas para mostrar el mapa.';
  area.querySelector('.zresult').innerHTML=rec+(total>=3?map:'<p class="zempty">'+(rows[i].inferidas?rows[i].inferidas+' con sector estimado. ':'')+reason+' Prueba con la vista global.</p>');
  mountEvidence(area.querySelector('.zresult'),name,i);
 }
 area.querySelectorAll('[data-zpart]').forEach(x=>x.onclick=()=>setPart(+x.dataset.zpart));
 setPart(0);
 return {setPart};
}
global.Zonas20={mount,auditedSectors};
})(window);

;
