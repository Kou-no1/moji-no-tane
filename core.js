(function(root){const core=(function core(){
 const clamp=(v,min=0,max=100)=>Math.max(min,Math.min(max,v));
 const dist=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
 function resample(points,n=32){
  if(!points.length)return [];
  const p=points.filter((x,i)=>!i||dist(x,points[i-1])>.001);
  if(p.length===1)return Array.from({length:n},()=>({...p[0]}));
  const acc=[0];for(let i=1;i<p.length;i++)acc.push(acc[i-1]+dist(p[i],p[i-1]));
  const total=acc.at(-1);let j=1;
  return Array.from({length:n},(_,i)=>{const k=total*i/(n-1);while(j<acc.length-1&&acc[j]<k)j++;const t=(k-acc[j-1])/(acc[j]-acc[j-1]);return {x:p[j-1].x+(p[j].x-p[j-1].x)*t,y:p[j-1].y+(p[j].y-p[j-1].y)*t}});
 }
 const mean=a=>a.length?a.reduce((s,v)=>s+v,0)/a.length:0;
 const nearest=(a,b)=>mean(a.map(p=>Math.min(...b.map(q=>dist(p,q)))));
 const pair=(a,b)=>{const near=(nearest(a,b)+nearest(b,a))/2;const direct=mean(a.map((p,i)=>dist(p,b[i])));const reverse=mean(a.map((p,i)=>dist(p,b[b.length-1-i])));return {shape:clamp(100-near*5.4),direction:clamp(100-direct*3.3-(reverse+4<direct?35:0))}};
 function score(expected,actual,level="easy"){
  const e=expected.filter(x=>x.length).map(x=>resample(x)),d=actual.filter(x=>x.length).map(x=>resample(x));
  if(!e.length||!d.length)return {shape:0,order:0,direction:0,balance:0,total:0,pass:false,count:d.length,expected:e.length};
  const matrix=e.map(x=>d.map(y=>pair(x,y)));
  const matches=matrix.map((r,i)=>r[i]||{shape:0,direction:0});
  const count=d.length===e.length;
  const shape=mean(matrix.map(r=>Math.max(...r.map(x=>x.shape))))*Math.min(e.length,d.length)/Math.max(e.length,d.length);
  const order=count?mean(matrix.map((r,i)=>r[i].shape>=Math.max(...r.map(x=>x.shape))-9&&r[i].shape>=45?100:0)):0;
  const direction=mean(matches.map(x=>x.direction));
  const bbox=p=>{const x=p.map(v=>v.x),y=p.map(v=>v.y);return [Math.min(...x),Math.min(...y),Math.max(...x),Math.max(...y)]};
  const b1=bbox(e.flat()),b2=bbox(d.flat()),balance=clamp(100-mean(b1.map((x,i)=>Math.abs(x-b2[i])))*4);
  const total=Math.round(shape*.5+order*.18+direction*.17+balance*.15);
  const threshold={easy:62,normal:73,careful:84}[level]||62;
  const pass=count&&total>=threshold&&shape>=threshold-9&&direction>=threshold-20&&order>= (level==="easy"?65:90)&&balance>=threshold-20;
  return {shape:Math.round(shape),order:Math.round(order),direction:Math.round(direction),balance:Math.round(balance),total,pass,count:d.length,expected:e.length};
 }
 function dateKey(d=new Date()){return [d.getFullYear(),String(d.getMonth()+1).padStart(2,"0"),String(d.getDate()).padStart(2,"0")].join("-")}
 function record(old={},result,independent,day){
  const r={attempts:0,success:0,independent:0,stage:0,independentDays:[],issues:{},...old};
  r.attempts++;r.last=day;r.lastScore=result.total;r.stage=Math.max(1,r.stage);
  if(result.pass){r.success++;r.stage=Math.max(2,r.stage);if(independent){r.independent++;r.independentDays=[...new Set([...(r.independentDays||[]),day])];r.stage=Math.max(r.stage,r.independentDays.length>=2?4:3)}}
  r.issues={shape:result.shape,order:result.order,direction:result.direction,balance:result.balance};return r;
 }
 function recommend(chars,records,day,limit=5){
  return [...new Set(chars)].sort((a,b)=>{
   const value=c=>{const r=records[c];if(!r)return 70;const age=Math.max(0,Math.min(30,(Date.parse(day)-Date.parse(r.last))/86400000||0));return (r.stage===4?0:65-r.stage*10)+(100-(r.lastScore||0))*.5+age*2-(r.last===day?100:0)};
   return value(b)-value(a);
  }).slice(0,limit)
 }
 function parseSet(value,allowed,limit=120){const set=new Set(allowed);return [...new Set([...String(value||"").normalize("NFC")].filter(c=>set.has(c)))].slice(0,limit)}
 return {resample,score,dateKey,record,recommend,parseSet,dist};
})();if(typeof module==='object'&&module.exports)module.exports=core;else root.MojiCore=core;})(globalThis);
