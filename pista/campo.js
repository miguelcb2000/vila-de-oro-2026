window.CourtView=(()=>{
 const center=z=>[82+117*(z%3),44+62*Math.floor(z/3)]
 const zone=([x,y])=>Math.max(0,Math.min(2,Math.floor((x-24)/117.34)))+3*Math.max(0,Math.min(2,Math.floor((y-12)/62.67)))
 function points(key,z){
  const basis=window.motionBasis[key]
  if(basis&&!basis.startsWith('esquema'))return window.motionSketches[key]
  return Number.isInteger(z)?[center(z)]:[]
 }
 function dots(items){
  const groups=new Map()
  items.forEach((item,i)=>{
   if(!item.pts.length)return
   const [x,y]=item.pts[0],k=x+','+y
   if(!groups.has(k))groups.set(k,[])
   groups.get(k).push(i)
  })
  let html=''
  for(const ids of groups.values()){
   const selected=ids.find(i=>items[i].active)
   const id=selected??ids[0],item=items[id],pts=item.pts
   const [x,y]=pts[0],[u,v]=pts.at(-1),[a,b]=pts.at(-2)||pts[0]
   const c=item.color,angle=Math.atan2(v-b,u-a)*180/Math.PI
   const line=x===u&&y===v?'':'<polyline points="'+pts.map(p=>p.join(',')).join(' ')+'" stroke="'+c+'" stroke-width="1.7" fill="none" stroke-dasharray="4 2"/><path transform="translate('+u+' '+v+') rotate('+angle+')" d="'+(item.stop?'M-4 -4L4 4M-4 4L4 -4':'M-7 -4L0 0L-7 4')+'" fill="none" stroke="'+c+'" stroke-width="2"/>'
   const r=ids.length>1?8:4
   html+='<g role="button" tabindex="0" aria-label="'+ids.length+' en este punto" data-court-ids="'+ids.join(',')+'" style="cursor:pointer;pointer-events:all">'+line+'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+c+'" stroke="'+(item.active?'white':'#101920')+'" stroke-width="1.4"/>'+(r===8?'<text x="'+x+'" y="'+(y+3)+'" font-size="9" font-weight="bold" fill="#12171d" text-anchor="middle">'+ids.length+'</text>':'')+'</g>'
  }
  return html
 }
 return {points,zone,dots,center}
})()
