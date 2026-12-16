(()=>{
 const goals=window.reviewGoals={}, byTime=window.reviewByTime={}
 for(const [key,[cs,name,ref,kind,points,impact]] of Object.entries(window.revisionMarks)){
  if(impact){
   const [x,y]=impact
   byTime[cs]={x,y}
   goals[ref]={type:x>=0&&x<=1&&y>=0&&y<=1?'inside':'outside',orientation:'shooter',basis:'viewer-entered',point:{x,y,scale:'goal-normalized-v1'}}
  }
  if(!points.length)continue
  const pass=kind==='passes',shot=kind==='shots'
  const pts=points.length===1?[points[0],points[0]]:points
  if(pass)window.passSketches[key]=pts
  else {window.motionSketches[key]=pts;window.motionBasis[key]='revisión'}
  for(const row of window.motionTimeline){
   if(row[0]===cs&&row[1]===name&&(pass?row[4]==='Pase':shot?row[4]==='Remate':!['Remate','Pase'].includes(row[4])))row[5]=pts
  }
 }
})()
