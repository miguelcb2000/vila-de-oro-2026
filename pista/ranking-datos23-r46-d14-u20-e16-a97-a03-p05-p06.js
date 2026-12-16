;(function(){
'use strict';
const data=[{"start":0,"end":616036,"gs":[{"id":"0253-OPEN-E02","team":0,"score":[1,0],"player":"Vics","at":10960,"part":1},{"id":"0253-142","team":0,"score":[2,0],"player":"Vics","at":14200,"part":1},{"id":"0253-LATE-E01","team":1,"score":[2,1],"player":"Busi","at":23148,"part":1},{"id":"0253-LATE-E02","team":1,"score":[2,2],"player":"Lindi","at":34744,"part":1},{"id":"0253-DEEP-01","team":0,"score":[3,2],"player":"Vics","at":45756,"part":1},{"id":"0253-DEEP-03","team":1,"score":[3,3],"player":"Busi","at":94988,"part":1},{"id":"0253-LATE-E03","team":0,"score":[4,3],"player":"Migui","at":113802,"part":1},{"id":"0257-E03","team":0,"score":[5,3],"player":"Chelo","at":291432,"part":2},{"id":"0257-E06","team":1,"score":[5,4],"player":"Les","at":297472,"part":2},{"id":"0257-E17","team":1,"score":[5,5],"player":"Busi","at":327484,"part":2},{"id":"0257-E14","team":0,"score":[6,5],"player":"Vics","at":364160,"part":2},{"id":"0258-DEEP-01","team":1,"score":[6,6],"player":"Lindi","at":371400,"part":3},{"id":"0258-E10","team":0,"score":[7,6],"player":"Kitus","at":435768,"part":3},{"id":"0259-E03","team":0,"score":[8,6],"player":"Chelo","at":469256,"part":3},{"id":"0259-E06","team":1,"score":[8,7],"player":"Busi","at":486708,"part":3},{"id":"0259-E11","team":1,"score":[8,8],"player":"Lindi","at":503548,"part":3},{"id":"0260-E05","team":0,"score":[9,8],"player":"Churdu","at":553456,"part":3},{"id":"0260-E06","team":0,"score":[10,8],"player":"Vics","at":567096,"part":3},{"id":"0261-E01","team":1,"score":[10,9],"player":"Busi","at":585076,"part":3},{"id":"0261-E04","team":1,"score":[10,10],"player":"Lindi","at":599220,"part":3}],"net":[10,10],"stat":[{"goals":10,"shots":61,"target":27,"passes":445,"complete":385,"resolved":445,"assists":10,"saves":9,"recoveries":67,"blocks":64,"pos":79157,"playable":6},{"goals":10,"shots":40,"target":19,"passes":427,"complete":357,"resolved":427,"assists":9,"saves":17,"recoveries":65,"blocks":39,"pos":89532,"playable":11}],"bins":[{"t":0,"end":12000,"s":[2,0],"g":[0]},{"t":12000,"end":24000,"s":[2,2],"g":[1,2]},{"t":24000,"end":36000,"s":[1,1],"g":[3]},{"t":36000,"end":48000,"s":[2,1],"g":[4]},{"t":48000,"end":60000,"s":[1,1],"g":[]},{"t":60000,"end":72000,"s":[1,0],"g":[]},{"t":72000,"end":84000,"s":[1,0],"g":[]},{"t":84000,"end":96000,"s":[0,4],"g":[5]},{"t":96000,"end":108000,"s":[1,0],"g":[]},{"t":108000,"end":120000,"s":[2,1],"g":[6]},{"t":120000,"end":132000,"s":[1,0],"g":[]},{"t":132000,"end":144000,"s":[1,1],"g":[]},{"t":144000,"end":156000,"s":[0,0],"g":[]},{"t":156000,"end":168000,"s":[1,1],"g":[]},{"t":168000,"end":180000,"s":[2,1],"g":[]},{"t":180000,"end":192000,"s":[0,0],"g":[]},{"t":192000,"end":204000,"s":[3,0],"g":[]},{"t":204000,"end":216000,"s":[1,0],"g":[]},{"t":216000,"end":228000,"s":[0,1],"g":[]},{"t":228000,"end":240000,"s":[0,1],"g":[]},{"t":240000,"end":252000,"s":[2,0],"g":[]},{"t":252000,"end":264000,"s":[1,0],"g":[]},{"t":264000,"end":276000,"s":[0,1],"g":[]},{"t":276000,"end":288000,"s":[2,0],"g":[]},{"t":288000,"end":300000,"s":[1,2],"g":[7,8]},{"t":300000,"end":312000,"s":[5,1],"g":[]},{"t":312000,"end":324000,"s":[2,0],"g":[]},{"t":324000,"end":336000,"s":[2,1],"g":[9]},{"t":336000,"end":348000,"s":[0,0],"g":[]},{"t":348000,"end":360000,"s":[0,2],"g":[]},{"t":360000,"end":372000,"s":[2,1],"g":[10,11]},{"t":372000,"end":384000,"s":[1,0],"g":[]},{"t":384000,"end":396000,"s":[1,0],"g":[]},{"t":396000,"end":408000,"s":[0,1],"g":[]},{"t":408000,"end":420000,"s":[2,1],"g":[]},{"t":420000,"end":432000,"s":[2,1],"g":[]},{"t":432000,"end":444000,"s":[2,1],"g":[12]},{"t":444000,"end":456000,"s":[1,2],"g":[]},{"t":456000,"end":468000,"s":[0,1],"g":[]},{"t":468000,"end":480000,"s":[2,0],"g":[13]},{"t":480000,"end":492000,"s":[1,2],"g":[14]},{"t":492000,"end":504000,"s":[1,1],"g":[15]},{"t":504000,"end":516000,"s":[0,0],"g":[]},{"t":516000,"end":528000,"s":[1,0],"g":[]},{"t":528000,"end":540000,"s":[2,1],"g":[]},{"t":540000,"end":552000,"s":[1,0],"g":[]},{"t":552000,"end":564000,"s":[1,2],"g":[16]},{"t":564000,"end":576000,"s":[2,0],"g":[17]},{"t":576000,"end":588000,"s":[0,2],"g":[18]},{"t":588000,"end":600000,"s":[1,2],"g":[19]},{"t":600000,"end":612000,"s":[1,0],"g":[]},{"t":612000,"end":616036,"s":[0,0],"g":[]}],"headline":["Seis empates y un último golpe","Blanco llegó a ir dos arriba. Negro nunca se adelantó, pero respondió seis veces para empatar."],"highlights":["0253-DEEP-01","0261-E04"],"posBasisCs":350519},{"start":0,"end":179908,"gs":[{"id":"0253-OPEN-E02","team":0,"score":[1,0],"player":"Vics","at":10960,"part":1},{"id":"0253-142","team":0,"score":[2,0],"player":"Vics","at":14200,"part":1},{"id":"0253-LATE-E01","team":1,"score":[2,1],"player":"Busi","at":23148,"part":1},{"id":"0253-LATE-E02","team":1,"score":[2,2],"player":"Lindi","at":34744,"part":1},{"id":"0253-DEEP-01","team":0,"score":[3,2],"player":"Vics","at":45756,"part":1},{"id":"0253-DEEP-03","team":1,"score":[3,3],"player":"Busi","at":94988,"part":1},{"id":"0253-LATE-E03","team":0,"score":[4,3],"player":"Migui","at":113802,"part":1}],"net":[4,3],"stat":[{"goals":4,"shots":18,"target":10,"passes":153,"complete":134,"resolved":153,"assists":4,"saves":2,"recoveries":24,"blocks":20,"pos":30095,"playable":1},{"goals":3,"shots":13,"target":5,"passes":136,"complete":116,"resolved":136,"assists":2,"saves":6,"recoveries":24,"blocks":10,"pos":28116,"playable":1}],"bins":[{"t":0,"end":6000,"s":[0,0],"g":[]},{"t":6000,"end":12000,"s":[2,0],"g":[0]},{"t":12000,"end":18000,"s":[1,0],"g":[1]},{"t":18000,"end":24000,"s":[1,2],"g":[2]},{"t":24000,"end":30000,"s":[1,0],"g":[]},{"t":30000,"end":36000,"s":[0,1],"g":[3]},{"t":36000,"end":42000,"s":[0,0],"g":[]},{"t":42000,"end":48000,"s":[2,1],"g":[4]},{"t":48000,"end":54000,"s":[0,1],"g":[]},{"t":54000,"end":60000,"s":[1,0],"g":[]},{"t":60000,"end":66000,"s":[1,0],"g":[]},{"t":66000,"end":72000,"s":[0,0],"g":[]},{"t":72000,"end":78000,"s":[0,0],"g":[]},{"t":78000,"end":84000,"s":[1,0],"g":[]},{"t":84000,"end":90000,"s":[0,2],"g":[]},{"t":90000,"end":96000,"s":[0,2],"g":[5]},{"t":96000,"end":102000,"s":[0,0],"g":[]},{"t":102000,"end":108000,"s":[1,0],"g":[]},{"t":108000,"end":114000,"s":[2,1],"g":[6]},{"t":114000,"end":120000,"s":[0,0],"g":[]},{"t":120000,"end":126000,"s":[1,0],"g":[]},{"t":126000,"end":132000,"s":[0,0],"g":[]},{"t":132000,"end":138000,"s":[0,1],"g":[]},{"t":138000,"end":144000,"s":[1,0],"g":[]},{"t":144000,"end":150000,"s":[0,0],"g":[]},{"t":150000,"end":156000,"s":[0,0],"g":[]},{"t":156000,"end":162000,"s":[0,1],"g":[]},{"t":162000,"end":168000,"s":[1,0],"g":[]},{"t":168000,"end":174000,"s":[1,0],"g":[]},{"t":174000,"end":179908,"s":[1,1],"g":[]}],"headline":["Vics firma un triplete","Busi igualó a tres. Migui aprovechó un rechace para cerrar el tramo por delante."],"highlights":["0253-DEEP-01","0253-DEEP-03"],"posBasisCs":113159},{"start":179908,"end":365088,"gs":[{"id":"0257-E03","team":0,"score":[5,3],"player":"Chelo","at":291432,"part":2},{"id":"0257-E06","team":1,"score":[5,4],"player":"Les","at":297472,"part":2},{"id":"0257-E17","team":1,"score":[5,5],"player":"Busi","at":327484,"part":2},{"id":"0257-E14","team":0,"score":[6,5],"player":"Vics","at":364160,"part":2}],"net":[2,2],"stat":[{"goals":2,"shots":21,"target":5,"passes":138,"complete":118,"resolved":138,"assists":2,"saves":2,"recoveries":21,"blocks":16,"pos":23910,"playable":3},{"goals":2,"shots":9,"target":4,"passes":135,"complete":115,"resolved":135,"assists":2,"saves":3,"recoveries":16,"blocks":18,"pos":32136,"playable":5}],"bins":[{"t":179908,"end":185908,"s":[0,0],"g":[]},{"t":185908,"end":191908,"s":[0,0],"g":[]},{"t":191908,"end":197908,"s":[1,0],"g":[]},{"t":197908,"end":203908,"s":[2,0],"g":[]},{"t":203908,"end":209908,"s":[0,0],"g":[]},{"t":209908,"end":215908,"s":[1,0],"g":[]},{"t":215908,"end":221908,"s":[0,0],"g":[]},{"t":221908,"end":227908,"s":[0,1],"g":[]},{"t":227908,"end":233908,"s":[0,0],"g":[]},{"t":233908,"end":239908,"s":[0,1],"g":[]},{"t":239908,"end":245908,"s":[2,0],"g":[]},{"t":245908,"end":251908,"s":[0,0],"g":[]},{"t":251908,"end":257908,"s":[0,0],"g":[]},{"t":257908,"end":263908,"s":[1,0],"g":[]},{"t":263908,"end":269908,"s":[0,1],"g":[]},{"t":269908,"end":275908,"s":[0,0],"g":[]},{"t":275908,"end":281908,"s":[0,0],"g":[]},{"t":281908,"end":287908,"s":[2,0],"g":[]},{"t":287908,"end":293908,"s":[1,0],"g":[0]},{"t":293908,"end":299908,"s":[0,2],"g":[1]},{"t":299908,"end":305908,"s":[4,0],"g":[]},{"t":305908,"end":311908,"s":[1,1],"g":[]},{"t":311908,"end":317908,"s":[1,0],"g":[]},{"t":317908,"end":323908,"s":[1,0],"g":[]},{"t":323908,"end":329908,"s":[0,1],"g":[2]},{"t":329908,"end":335908,"s":[2,0],"g":[]},{"t":335908,"end":341908,"s":[0,0],"g":[]},{"t":341908,"end":347908,"s":[0,0],"g":[]},{"t":347908,"end":353908,"s":[0,1],"g":[]},{"t":353908,"end":359908,"s":[0,1],"g":[]},{"t":359908,"end":365088,"s":[2,0],"g":[3]}],"headline":["Cuatro goles, todos en los últimos 13 minutos","Negro igualó a cinco. Kike lanzó a Vics para devolver la ventaja a Blanco."],"highlights":["0257-E14","0257-E17"],"posBasisCs":112872},{"start":365088,"end":616036,"gs":[{"id":"0258-DEEP-01","team":1,"score":[6,6],"player":"Lindi","at":371400,"part":3},{"id":"0258-E10","team":0,"score":[7,6],"player":"Kitus","at":435768,"part":3},{"id":"0259-E03","team":0,"score":[8,6],"player":"Chelo","at":469256,"part":3},{"id":"0259-E06","team":1,"score":[8,7],"player":"Busi","at":486708,"part":3},{"id":"0259-E11","team":1,"score":[8,8],"player":"Lindi","at":503548,"part":3},{"id":"0260-E05","team":0,"score":[9,8],"player":"Churdu","at":553456,"part":3},{"id":"0260-E06","team":0,"score":[10,8],"player":"Vics","at":567096,"part":3},{"id":"0261-E01","team":1,"score":[10,9],"player":"Busi","at":585076,"part":3},{"id":"0261-E04","team":1,"score":[10,10],"player":"Lindi","at":599220,"part":3}],"net":[4,5],"stat":[{"goals":4,"shots":22,"target":12,"passes":154,"complete":133,"resolved":154,"assists":4,"saves":5,"recoveries":22,"blocks":28,"pos":25152,"playable":2},{"goals":5,"shots":18,"target":10,"passes":156,"complete":126,"resolved":156,"assists":5,"saves":8,"recoveries":25,"blocks":11,"pos":29280,"playable":5}],"bins":[{"t":365088,"end":371088,"s":[0,0],"g":[]},{"t":371088,"end":377088,"s":[0,1],"g":[0]},{"t":377088,"end":383088,"s":[1,0],"g":[]},{"t":383088,"end":389088,"s":[1,0],"g":[]},{"t":389088,"end":395088,"s":[0,0],"g":[]},{"t":395088,"end":401088,"s":[0,0],"g":[]},{"t":401088,"end":407088,"s":[0,1],"g":[]},{"t":407088,"end":413088,"s":[0,1],"g":[]},{"t":413088,"end":419088,"s":[2,0],"g":[]},{"t":419088,"end":425088,"s":[1,0],"g":[]},{"t":425088,"end":431088,"s":[1,0],"g":[]},{"t":431088,"end":437088,"s":[2,1],"g":[1]},{"t":437088,"end":443088,"s":[0,1],"g":[]},{"t":443088,"end":449088,"s":[1,0],"g":[]},{"t":449088,"end":455088,"s":[0,2],"g":[]},{"t":455088,"end":461088,"s":[0,1],"g":[]},{"t":461088,"end":467088,"s":[0,0],"g":[]},{"t":467088,"end":473088,"s":[1,0],"g":[2]},{"t":473088,"end":479088,"s":[1,0],"g":[]},{"t":479088,"end":485088,"s":[0,0],"g":[]},{"t":485088,"end":491088,"s":[1,2],"g":[3]},{"t":491088,"end":497088,"s":[0,0],"g":[]},{"t":497088,"end":503088,"s":[1,0],"g":[]},{"t":503088,"end":509088,"s":[0,1],"g":[4]},{"t":509088,"end":515088,"s":[0,0],"g":[]},{"t":515088,"end":521088,"s":[1,0],"g":[]},{"t":521088,"end":527088,"s":[0,0],"g":[]},{"t":527088,"end":533088,"s":[0,1],"g":[]},{"t":533088,"end":539088,"s":[2,0],"g":[]},{"t":539088,"end":545088,"s":[1,0],"g":[]},{"t":545088,"end":551088,"s":[0,0],"g":[]},{"t":551088,"end":557088,"s":[1,0],"g":[5]},{"t":557088,"end":563088,"s":[0,2],"g":[]},{"t":563088,"end":569088,"s":[1,0],"g":[6]},{"t":569088,"end":575088,"s":[0,0],"g":[]},{"t":575088,"end":581088,"s":[1,1],"g":[]},{"t":581088,"end":587088,"s":[0,1],"g":[7]},{"t":587088,"end":593088,"s":[1,1],"g":[]},{"t":593088,"end":599088,"s":[0,0],"g":[]},{"t":599088,"end":605088,"s":[1,1],"g":[8]},{"t":605088,"end":611088,"s":[0,0],"g":[]},{"t":611088,"end":616036,"s":[0,0],"g":[]}],"headline":["Del 10–8 al 10–10","Busi recortó la diferencia y Lindi empató de falta. Negro ganó este tramo por un gol."],"highlights":["0260-E06","0261-E04"],"posBasisCs":124488}],sides=['Blanco','Negro'];
const styleProfiles=window.LaPistaTeamStyle.profiles;
const num=n=>(Math.round(10*n)/10).toLocaleString('es-ES',{maximumFractionDigits:1}),pc=n=>num(n)+' %';
function duration(cs,full=false){
 let a=Math.round(cs/100),m=full||a>=3600?Math.floor(a/60):Math.round(a/60),h=Math.floor(m/60),s=a%60;
 return [h?h+' h':'',m%60?m%60+' min':'',full&&s?s+' s':''].filter(Boolean).join(' ')||'0 min';
}
const css=`

:host{display:block;min-width:0;color:var(--ink,#f7f8fb);font:14px/1.45 DMEditorial,Arial,sans-serif;font-variant-numeric:tabular-nums;--w:#e8eefc;--n:var(--signal,#ff9e61);--d:var(--dim,#b9bfca);--l:var(--line,#2c303a)}
*{box-sizing:border-box}section{margin:0 auto 18px;max-width:740px;min-width:0;container-type:inline-size}
button,summary{font:inherit;min-height:44px;cursor:pointer;background:none;color:inherit;padding:0;border:0;text-align:left}button:hover,summary:hover{color:var(--n)}button:active{opacity:.75}button:focus-visible,summary:focus-visible,input:focus-visible{outline:2px solid var(--n);outline-offset:1px}
h3,h4,p{margin:0}p{color:var(--d);text-wrap:pretty}h3{font:italic 800 26px/1.06 BarlowC,Arial,sans-serif;letter-spacing:-.03em}
nav{display:flex;border-bottom:1px solid var(--l);margin-top:5px}nav button{flex:1;text-align:center;color:var(--d);font-weight:650;font-size:13px;white-space:nowrap}nav button[aria-pressed=true]{color:var(--ink,#fff);box-shadow:inset 0 -3px var(--n)}
.score{display:grid;grid-template-columns:1fr auto 1fr;gap:12px;align-items:center;margin-top:12px}.score strong{font:italic 800 38px/1.2 BarlowC,Arial,sans-serif;letter-spacing:-.035em}.score b{font-weight:740;font-size:16px;display:flex;align-items:center;gap:7px}.score b:last-child{justify-content:flex-end;color:var(--n)}.score b:first-child{color:var(--w)}.score i{display:inline-block;width:11px;height:11px;background:currentColor;border-radius:50%}
.sub{font-size:12px;line-height:1.45;text-align:center;color:var(--d);margin:0 0 15px}
.row{margin:0 0 14px}.possession{margin-bottom:4px}.line{display:grid;grid-template-columns:1fr auto 1fr;gap:5px;align-items:baseline;color:var(--d);font-size:13px}.line b{font-size:16px;line-height:1.13;color:var(--w)}.line b:last-child{text-align:right;color:var(--n)}
.track{display:flex;gap:3px;margin-top:5px;direction:ltr}.track div{flex:1;background:var(--l);height:6px;border-radius:6px 0 0 6px;overflow:hidden}.track div:last-child{border-radius:0 6px 6px 0}.track i{display:block;height:100%;background:var(--w);margin-left:auto;border-radius:6px 0 0 6px}.track div:last-child i{background:var(--n);margin:0;border-radius:0 6px 6px 0}
.track.shared div{flex:none}.track.shared i{margin:0}.cap{display:flex;justify-content:space-between;color:var(--d);font-size:12px;margin:4px 0 0}
.flow{margin:14px 0 19px;border-block:1px solid var(--l);padding:13px 0 11px}.labels,.window{display:flex;justify-content:space-between;align-items:baseline;gap:4px;flex-wrap:wrap}.labels b{font-size:16px;letter-spacing:-.02em}small,.window span{font-size:12px;color:var(--d)}
.plot{position:relative;display:flex;height:110px;margin:6px 0 0;background:linear-gradient(transparent 49.4%,#616772 49.4%,#616772 50.6%,transparent 50.6%)}.plot input{position:absolute;inset:0;opacity:.001;width:100%;height:100%;margin:0;cursor:crosshair;touch-action:pan-y}.plot:focus-within{outline:2px solid var(--n);outline-offset:2px;border-radius:4px}
.bin{position:relative;flex:1;min-width:0}.bin.active{background:#ffffff18;box-shadow:inset 0 0 0 1px #ffffff5e;border-radius:2px}.bin i{position:absolute;left:10%;width:80%;background:var(--w);bottom:calc(50% + 1px);border-radius:2px 2px 0 0}.bin i.second{background:var(--n);top:calc(50% + 1px);bottom:auto;border-radius:0 0 2px 2px}
.gdot{position:absolute;left:50%;transform:translateX(-50%);width:6px;height:6px;border-radius:50%;background:var(--w);box-shadow:0 0 0 1px #10141b}.gdot.second{background:var(--n)}
.window{background:#ffffff08;padding:7px 8px;border-radius:6px;font-size:13px;margin-top:6px;align-items:center}.window b{font-size:13px}
.window small{width:100%;font-size:13px;color:var(--w)}
.editor{margin-bottom:18px}.editor h4{font-size:18px;letter-spacing:-.025em;line-height:1.17;text-wrap:pretty}.editor p{font-size:14px;margin:5px 0 7px}.play{display:flex;align-items:center;gap:10px;font-weight:720;color:var(--n);width:100%;text-align:left}.play i{width:34px;height:34px;border:1px solid currentColor;display:grid;place-items:center;flex:none;border-radius:50%}.play i:after{content:'';margin-left:3px;border-block:5px solid transparent;border-left:8px solid currentColor}.play small{margin-left:auto;white-space:nowrap}
details{border-top:1px solid var(--l);padding-top:2px}summary{display:flex;align-items:center;justify-content:space-between;color:var(--d);font-weight:650}summary:after{content:'+'}details[open] summary:after{content:'−'}details p{font-size:13px;margin:0 0 8px}.group{font-size:13px;color:var(--d);letter-spacing:.07em;margin:19px 0 13px;text-transform:uppercase;font-weight:740}
@container(max-width:310px){.line{font-size:12px}.line b{font-size:14px}nav button{font-size:12px}.score b{font-size:14px}.score strong{font-size:32px}.editor h4{font-size:17px}.play{font-size:13px}.window{padding-inline:6px}.window b{font-size:12px}}

nav{width:max-content;max-width:100%;margin:0 auto 15px;border:0;gap:4px;justify-content:center;align-items:center}
nav button{flex:none;padding:0 12px;min-height:42px;border-radius:10px;font-size:14px;letter-spacing:-.01em}
nav button[aria-pressed=true]{color:var(--ink,#fff);background:#262e3b;box-shadow:none}
nav button:hover{background:#242a33;color:white}
.style31{padding-bottom:11px;border-bottom:1px solid var(--l);margin-bottom:20px}
.style31 h3{font-size:clamp(24px,6cqi,31px);text-wrap:balance;margin:0 0 7px}
.style31 p{font-size:15px;line-height:1.42;max-width:60ch;color:#d4d8e1}
.actions{display:flex;align-items:center;justify-content:space-between;gap:4px 14px;margin-top:8px;flex-wrap:wrap}
.play,.board31{font-size:14px;color:var(--ink,#f7f8fb);font-weight:650;width:auto;line-height:1.25}
.play i{width:26px;height:26px;color:var(--n);border-color:#ff9e6170}.play i:after{border-left-width:7px;border-block-width:4px}
.board31{display:flex;align-items:center;gap:6px;color:var(--d);font-size:13px}
.board31 svg{width:17px;height:17px}
.actions button:hover,.goals button:hover{color:var(--n)}
.score{margin:0}.score strong{display:flex;align-items:baseline;gap:5px;line-height:1.18}
.score strong span.winner{color:var(--paper,#0e1016);padding:0 8px 0 5px;border-radius:6px;background:var(--w)}
.score strong span.winner:last-child{background:var(--n)}
.sub{margin:3px 0 18px;font-size:13px;font-weight:500;text-wrap:pretty}
.line{align-items:center;grid-template-columns:1fr max-content 1fr}
.line b,.line b:last-child{width:max-content;font-weight:650;line-height:1.2;color:#d2d7e1;font-size:15px;border-radius:6px;padding:3px 0}
.line b:last-child{justify-self:end}
.line b.lead{background:var(--w);color:#10141b;padding:3px 7px;font-weight:800}
.line b.lead:last-child{background:var(--n)}
.line span{color:var(--ink,#f7f8fb);text-align:center}
.line[aria-label]{outline:none}.line[aria-label] b{white-space:nowrap}
.track,.track.shared{margin-top:5px}.track div{height:4px}
.track.tie i,.track.tie div:last-child i{background:#8c96a6}
.group{margin:22px 0 10px;border-top:1px solid var(--l);padding-top:16px;letter-spacing:.01em;color:var(--ink,#fff);font-size:16px;text-transform:none}
.row{margin-bottom:13px}.cap{margin-top:6px}.goals{display:flex;flex-direction:column;justify-content:center}
.goals button{min-height:42px;font-size:13px}.goals button small{margin-left:5px}
.editor{margin-bottom:14px}.editor h4{font-size:17px}.editor p{font-size:14px}.flow{border-bottom:0;margin-bottom:4px}
@container(max-width:335px){nav button{font-size:13px;padding:0 9px}.line{gap:2px}.line span{font-size:12px}.line b,.line b:last-child{font-size:14px}.line b.lead{padding:3px 5px}.actions{gap:0 8px}.actions .play{font-size:13px;gap:7px}.style31 p{font-size:14px}.board31{font-size:12px}.window{font-size:12px}.sub{font-size:12px}.cap{font-size:12px}}
@container(max-width:264px){nav button{padding:0 7px}.line{grid-template-columns:1fr auto 1fr}.line span{max-width:100px}}
`;
function mount(host,team,ops){
 
 const root=host.shadowRoot||host.attachShadow({mode:'open'}),play=typeof ops==='function'?ops:ops?.play,side=team==='Negro'?1:0;

 root.innerHTML='<style>'+css+'</style><section><nav aria-label="Comparar por partes">'+['Total','1.ª','2.ª','3.ª'].map((s,i)=>'<button type="button" aria-label="'+s+(i?' parte':'')+'">'+s+'</button>').join('')+'</nav><div class="content"></div></section>';
 root.querySelector('nav').setAttribute('aria-label',ops?.view==='team'?'Estilo por partes':'Comparar por partes');
 const box=root.querySelector('.content'),btns=[...root.querySelectorAll('nav button')];
 const modeState={part:0,mode:'pct'},useModes=ops?.view==='comparison'&&!!window.LaPistaModos?.teams;
 function paint(n){
  btns.forEach((b,j)=>b.setAttribute('aria-pressed',String(n===j)));
   ops?.onPart?.(n);
  const d=data[n],q=d.stat,[pattern,proof,example,chosen]=styleProfiles[n][side],last=d.gs.at(-1),mx=Math.max(...d.bins.flatMap(z=>z.s)),idx=d.bins.findIndex(b=>b.g.some(i=>d.gs[i].id===chosen));
  const pair=f=>q.map(f),P=pair(r=>r.pos),sum=P[0]+P[1],pp=Math.round(P[0]*1000/sum)/10;
  const score=d.net[0]===d.net[1]?d.net.join(' – '):d.net.map((v,j)=>'<span class="'+(v>d.net[1-j]?'winner':'')+'">'+v+'</span>').join(' – ');
  function row(label,vs,format=String,limit=0,footer='',shared=false){
   const scale=limit||Math.max(1,...vs),val=vs.map(format),tie=vs[0]===vs[1]||val[0]===val[1],high=vs[0]>vs[1]?0:1;
   const cell=j=>'<b class="'+(!tie&&high===j?'lead':'')+'">'+val[j]+'</b>';
   const hint=label+': Blanco '+val[0]+', Negro '+val[1]+'. '+(tie?'Empate.':'Mayor cifra: '+['Blanco','Negro'][high]+'.');
   const bars=vs.map(v=>shared?'<div style="flex:'+v+'"><i></i></div>':'<div><i style="width:'+100*v/scale+'%"></i></div>').join('');
   return '<div class="row"><div class="line" role="group" aria-label="'+hint+'">'+cell(0)+'<span>'+label+'</span>'+cell(1)+'</div><div class="track'+(shared?' shared':'')+(tie?' tie':'')+'" aria-hidden="true">'+bars+'</div>'+footer+'</div>';
  }
  // Los envíos jugables están en los resueltos, pero no entre los fallidos.
  const valid=q.map(x=>window.mapasPases.accuracy(x.complete,x.resolved-x.complete-x.playable,x.playable,x.passes));
  const starTotals=['Blanco','Negro'].map(team=>window.LaPistaFrontal?.keeperStars?.(null,team,d.start,d.end).length||0);
  const stat=(l,k)=>row(l,pair(x=>x[k])),cap=(a,b)=>'<div class="cap"><span>'+a+'</span><span>'+b+'</span></div>';
  const chart=d.bins.map(b=>'<div aria-hidden="true" class="bin">'+b.s.map((s,j)=>'<i class="'+(j?'second':'first')+'" style="height:'+37*s/mx+'px"></i>').join('')+b.g.map((i,l)=>'<span class="gdot '+(d.gs[i].team?'second':'')+'" style="'+(d.gs[i].team?'bottom':'top')+':'+(2+l*7)+'px"></span>').join('')+'</div>').join('');
  
  box.innerHTML=`
   ${ops?.view!=='comparison'?`<article class="style31">
    <h3>${pattern}</h3><p>${proof}</p>
    <div class="actions">${chosen?'<button type="button" class="play example" aria-label="Ver ejemplo: '+example+'"><i aria-hidden="true"></i>'+example+'</button>':''}
    ${!n&&ops?.board?'<button type="button" class="board31"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><rect x="1.5" y="4" width="21" height="16" rx="2"/><circle cx="12" cy="12" r="3"/><path d="M12 4v16M2 9h3v6H2m20-6h-3v6h3"/></svg>Pizarra</button>':''}</div>
   </article>` : ''}
   ${ops?.view!=='team'?`<div class="score" role="status"><b><i></i>Blanco</b><strong>${score}</strong><b>Negro<i></i></b></div>
   <div class="sub">${n?'Parcial · Acumulado '+last.score.join('–'):'Final · 20 goles'} · ≈ ${duration(d.end-d.start)}</div>
    ${row('Posesión estimada',[pp,100-pp],pc,100,'<small class="sub">En tramos con control.</small>',true)}
   ${useModes?'<div class="lpTeamComparison"></div>':`
   <div class="group">Ataque</div>
   ${stat('Remates','shots')}${stat('A puerta','target')}${row('Goles por remate',pair(x=>100*x.goals/x.shots),pc,100)}${stat('Asistencias','assists')}
   <div class="group">Pases</div>
   ${stat('Intentados','passes')}${stat('Completados','complete')}${row('Acierto',valid.map(x=>x.d?100*x.n/x.d:0),pc,100,cap(...valid.map(x=>x.d?x.n+' de '+x.d:'—')))}
   <div class="group">Defensa</div>
   ${row('Paradas',pair((x,i)=>x.saves+starTotals[i]),(v,i)=>String(v)+(starTotals[i]?'*':''),0,starTotals.some(Boolean)?cap(...starTotals.map(n=>n?n+'* sin tiro a puerta':'')):'')}${stat('Recuperaciones','recoveries')}${stat('Cortes y bloqueos','blocks')}
   `}
   ${ops?.view==='comparison'?'':`<div class="flow">
    <div class="editor"><h4>${d.headline[0]}</h4><p>${d.headline[1]}</p></div>
    <div class="labels"><b>Ritmo de remates</b><small>${n?'1 min':'2 min'} por barra · ● Gol</small></div>
    <div class="plot">${chart}<input aria-label="Consultar remates por intervalo" type="range" min="0" max="${d.bins.length-1}" value="${Math.max(0,idx)}"></div>
    ${cap('Inicio','Desliza para explorar · Final')}
    <div class="window" role="status"></div><div class="goals"></div>
   </div>`}
` : ''}`;
  if(useModes)window.LaPistaModos.teams(box.querySelector('.lpTeamComparison'),n,modeState)
  const exampleButton=box.querySelector('.example');if(exampleButton)exampleButton.onclick=()=>play?.(chosen);
  const board=box.querySelector('.board31'); if(board)board.onclick=()=>ops.board(team);
  const panel=box.querySelector('.window'),range=box.querySelector('input'),bins=[...box.querySelectorAll('.bin')],links=box.querySelector('.goals');
  if(!range)return;
  function select(index){
   const b=d.bins[index];bins.forEach((el,j)=>el.classList.toggle('active',index===j));
   const names=b.g.map(i=>d.gs[i]),phrase='Blanco '+b.s[0]+' · Negro '+b.s[1],lo=Math.floor((b.t-d.start)/6000)+1,hi=Math.ceil((b.end-d.start)/6000),times='Min '+lo+(hi>lo?'–'+hi:'');
   range.value=index;range.setAttribute('aria-valuetext',times+', remates: '+phrase);
   panel.innerHTML='<span>'+times+'</span><b>'+phrase+'</b>';
   links.replaceChildren();
   if(!names.length){const back=document.createElement('button');back.type='button';back.className='play';back.textContent='Volver al gol destacado';back.onclick=()=>select(idx);links.append(back)}
   if(typeof play==='function')for(const g of names){
    const button=document.createElement('button');button.type='button';button.className='play';button.innerHTML='<i aria-hidden="true"></i>Ver gol de '+g.player+' · '+g.score.join('–');button.onclick=()=>play(g.id);links.append(button);
   }
  }
    range.oninput=()=>select(Number(range.value));
  // Map pointer directly to the bin under it; native slider thumbs eat edge bins on narrow phones.
  const point=ev=>{const r=range.getBoundingClientRect();const i=Math.max(0,Math.min(bins.length-1,Math.floor((ev.clientX-r.left)*bins.length/r.width)));if(i!==Number(range.value))select(i)};
  range.onpointerdown=ev=>{if(ev.button!==0)return;ev.preventDefault();range.focus({preventScroll:true});range.setPointerCapture(ev.pointerId);point(ev)};
  range.onpointermove=ev=>{if(range.hasPointerCapture(ev.pointerId))point(ev)};
  range.onpointerup=ev=>{if(range.hasPointerCapture(ev.pointerId))point(ev)};
  select(idx);
 }
 btns.forEach((b,i)=>b.onclick=()=>paint(i));paint(0);
}
window.Equipos25=window.Equipos20=Object.freeze({mount});
})();

