export function prioritizeIndoorKinds(items){
 const seen=new Set(),first=[],rest=[];
 for(const item of items){
   if(item.indoorKind && !seen.has(item.indoorKind)){
     seen.add(item.indoorKind);
     first.push(item);
   }else rest.push(item);
 }
 return first.concat(rest);
}
export function distance(a,b){if(![a?.lat,a?.lng,b?.lat,b?.lng].every(Number.isFinite))return null;const r=Math.PI/180,h=Math.sin((b.lat-a.lat)*r/2)**2+Math.cos(a.lat*r)*Math.cos(b.lat*r)*Math.sin((b.lng-a.lng)*r/2)**2;return 6371*2*Math.asin(Math.sqrt(Math.min(1,h)));}
// Keep meal times and activity order. Prefer nearby candidates, with a modest rank penalty.
export function optimize(groups,steps,transport){const key=p=>p.name.replace(/\s/g,'')+'|'+p.address.replace(/\s/g,'');let used=new Set(),previous=null;for(let i=0;i<groups.length;i++){const g=groups[i];if(i===0||steps[i].day!==steps[i-1].day)previous=null;const weight=transport==='도보'?1:transport==='대중교통'?.5:.25;g.items=g.items.filter(p=>!used.has(key(p)));if(previous)g.items=g.items.map((p,j)=>({p,score:j+weight*(distance(previous,p)??10)+(p.event?0:0)})).sort((a,b)=>Number(!!b.p.event)-Number(!!a.p.event)||a.score-b.score).map(x=>x.p);g.items=prioritizeIndoorKinds(g.items).slice(0,3);if(g.items[0]){previous=g.items[0];used.add(key(previous));}else if(!g.error)g.error='중복되지 않는 장소 없음';}return groups;}
