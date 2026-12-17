'use strict';
window.LPAssets=(()=>{
 const base=document.currentScript.src, jobs=new Map();
 let styledViewer=false;
 function script(name){
  if(jobs.has(name))return jobs.get(name);
  const el=document.createElement('script');el.src=new URL(name,base).href;
  const job=new Promise((resolve,reject)=>{
   el.onload=()=>resolve();
   el.onerror=()=>{el.remove();jobs.delete(name);reject(new Error('No se pudo cargar '+name));};
  });
  jobs.set(name,job);document.head.append(el);
  return job;
 }
 return Object.freeze({
  viewerReady:()=>styledViewer,
  cardViewer:()=>script('cartas-3d.js').then(()=>script('cartas-estilo.js')).then(()=>{styledViewer=true;}),
  evolvedArt:()=>Promise.all([1,2,3,4].map(part=>script('cartas-edicion-completas-'+part+'.js')))
 });
})();
