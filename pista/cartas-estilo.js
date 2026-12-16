/* Reverso de la carta 3D: tipografía y soporte gráfico, sin datos ni notas. */
;(() => {
  const panel = '<g id="cardStatPlate" aria-hidden="true"><path d="M75 457H437L459 479V816L435 849H77L53 816V479Z" fill="#190f29" fill-opacity=".92" stroke="url(#ice)" stroke-opacity=".28" stroke-width="1.6"/><path d="M76 481H113M399 481H436M246 832H266" fill="none" stroke="#f1caed" stroke-opacity=".35" stroke-width="1.6"/></g>';
  const styles = `
    #reverse #modeLabel{transform:translateY(-380px);fill:#ebcced;font-family:Cover,Arial,sans-serif;font-size:23px;letter-spacing:3.3px}
    #reverse #observations>text,#reverse #observations>g>path,#reverse #attributes>g>path{display:none}
    #reverse #observations>path{transform:translateX(33px) scaleX(.87);stroke:#f4d0f0;opacity:.22}
    #reverse :is(#observations,#attributes)>g>text{font-variant-numeric:tabular-nums}
    #reverse :is(#observations,#attributes)>g>text:first-of-type{fill:#fff0eb;font-family:Inter,Arial,sans-serif;font-weight:700;font-size:30px}
    #reverse #observations>g>text:first-of-type{transform:translateX(-52px)}
    #reverse #attributes>g>text:first-of-type{transform:translateX(-57px)}
    #reverse :is(#observations,#attributes)>g>text:last-of-type{fill:#ffedc8;font-family:Cover,Arial,sans-serif;font-weight:700}
    #reverse #observations>g>text:last-of-type{font-size:52px;transform:translateX(-20px)}
    #reverse #attributes>g>text:last-of-type{font-size:43px;transform:translate(-3px,5px)}
    #reverse #attributes>g:nth-of-type(1){transform:translateY(523px)}
    #reverse #attributes>g:nth-of-type(2){transform:translateY(579px)}
    #reverse #attributes>g:nth-of-type(3){transform:translateY(635px)}
    #reverse #attributes>g:nth-of-type(4){transform:translateY(691px)}
    #reverse #attributes>g:nth-of-type(5){transform:translateY(747px)}
    #reverse #attributes>g:nth-of-type(6){transform:translateY(803px)}
  `;
  vistas.card = vistas.card
    .replace('</style><body>', styles + '</style><body>')
    .replace('<g id="attributes"', panel + '<g id="attributes"');
})();

/* Ayuda de la carta normal: queda al lado del icono y no abre otro diálogo. */
;(() => {
  const swaps = [
  [
    "dialog{background:#1b132a;border:1px solid #fff3;border-radius:20px;padding:20px;color:#fff4df;width:min(92vw,460px);max-width:92vw;max-height:90svh}\ndialog::backdrop{background:#05040dcf}\ndialog p{margin-block:14px;font-size:15px}dialog h2{font:700 33px/1.1 Cover,Arial,sans-serif;margin:12px 0}#close{display:flex;margin-left:auto;background:#f1ddff;color:#221433;padding-inline:16px}",
    ".cardInfoAnchor{position:relative;display:flex;justify-content:center;flex:none;z-index:10}\n#info[aria-expanded=true]{background:#e8c1ff16;color:#fff4ff}\n#info[aria-expanded=true]:after{border-color:#e8c1ff}\n#sourceInfo{position:absolute;inset:auto 0 auto auto;top:calc(100% + 7px);inline-size:min(254px,calc(100vw - 24px));max-block-size:calc(100svh - 72px);overflow:auto;overscroll-behavior:contain;padding:10px 12px;border:1px solid #dcb4f250;border-radius:11px;background:linear-gradient(145deg,#2c203a,#191126 84%);box-shadow:0 6px 20px #0805108c;text-align:start}\n#sourceInfo h2{color:#fff3db;font:700 13px/1.35 Inter,system-ui,sans-serif;margin:0 0 5px}\n#sourceInfo p{color:#ebdff2;font:400 12.5px/1.45 Inter,system-ui,sans-serif;margin:0;text-wrap:pretty}\n#sourceInfo p+p{margin-top:4px}\n#sourceInfo #cardMark{border-top:1px solid #dcb4f235;padding-top:6px;margin-top:7px;color:#edceff}"
  ],
  [
    "<header id=\"roster\"><button id=\"back\" aria-label=\"__RETURN_LABEL__\"><svg viewBox=\"0 0 24 24\"><path d=\"M14 5L7 12l7 7\"/></svg>__RETURN_TEXT__</button><button id=\"info\" aria-label=\"Cómo leer la carta\">i</button></header>",
    "<header id=\"roster\"><button id=\"back\" aria-label=\"__RETURN_LABEL__\"><svg viewBox=\"0 0 24 24\"><path d=\"M14 5L7 12l7 7\"/></svg>__RETURN_TEXT__</button><div class=\"cardInfoAnchor\"><button id=\"info\" type=\"button\" aria-label=\"Cómo leer la carta\" aria-controls=\"sourceInfo\" aria-expanded=\"false\">i</button>\n<aside id=\"sourceInfo\" aria-labelledby=\"sampleTitle\" hidden><h2 id=\"sampleTitle\">Las cifras de la carta</h2><p id=\"explain\">Pases: completos / intentos. Tiros: a puerta / remates.</p><p id=\"resolution\">Duelos: ganados / decididos.</p><p id=\"cardMark\" hidden></p></aside></div></header>"
  ],
  [
    "<dialog id=\"sourceInfo\" aria-labelledby=\"sampleTitle\"><button class=\"dismiss\" id=\"close\" autofocus>Cerrar</button><h2 id=\"sampleTitle\">Qué muestran las cifras</h2><p id=\"explain\"></p><p id=\"resolution\"></p></dialog>",
    ""
  ],
  [
    "byId('info').onclick=()=>{\n const p=players[current]\n byId('explain').textContent='Pases: completados sobre intentos. A puerta: tiros entre los tres palos sobre remates.'\n byId('resolution').textContent='Duelos: ganados sobre decididos, sin empates. Recup.: recuperaciones. Asist.: asistencias.'+(p.leyenda?' '+p.leyenda:'')\n byId('sourceInfo').showModal()\n}\nbyId('close').onclick=()=>byId('sourceInfo').close()\ndocument.addEventListener('keydown',e=>{if(e.key==='Escape'&&!byId('sourceInfo').open&&!byId('viewer').hidden){e.preventDefault();byId('back').click()}})",
    "const infoButton=byId('info'),infoPanel=byId('sourceInfo'),infoAnchor=infoButton.parentElement\nfunction closeCardInfo(restoreFocus=false){\n if(infoPanel.hidden)return\n infoPanel.hidden=true;infoButton.setAttribute('aria-expanded','false')\n if(restoreFocus)infoButton.focus({preventScroll:true})\n}\ninfoButton.onclick=()=>{\n if(!infoPanel.hidden){closeCardInfo();return}\n const note=byId('cardMark')\n note.textContent=players[current].leyenda||''\n note.hidden=!note.textContent\n infoPanel.hidden=false;infoButton.setAttribute('aria-expanded','true')\n}\nfunction closeCardInfoOutside(e){if(!infoAnchor.contains(e.target))closeCardInfo()}\ndocument.addEventListener('pointerdown',closeCardInfoOutside,true)\ndocument.addEventListener('focusin',closeCardInfoOutside)\nwindow.addEventListener('blur',()=>closeCardInfo())\ndocument.addEventListener('keydown',e=>{\n if(e.key!=='Escape')return\n if(!infoPanel.hidden){e.preventDefault();e.stopPropagation();closeCardInfo(true);return}\n if(!byId('viewer').hidden){e.preventDefault();byId('back').click()}\n})"
  ]
];
  if (!swaps.every(([before]) => vistas.card.split(before).length === 2)) return;
  for (const [before, after] of swaps) vistas.card = vistas.card.replace(before, () => after);
})();
