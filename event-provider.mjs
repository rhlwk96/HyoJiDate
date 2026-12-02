import {filterEvents} from './events.mjs';
import {tourSearch} from './tour.mjs';
let cache=[],stamp=0;
async function fetchEvents(){if(Date.now()-stamp<300000)return cache; const key=process.env.SEOUL_API_KEY;if(!key)throw Error('서울시 API 키가 설정되지 않았습니다.');let rows=[];for(let start=1;start<=50000;start+=1000){let r=await fetch(`http://openapi.seoul.go.kr:8088/${encodeURIComponent(key)}/json/culturalEventInfo/${start}/${start+999}/`,{signal:AbortSignal.timeout(15000)});if(!r.ok)throw Error('행사 공급처 응답 오류');let j=await r.json(),d=j.culturalEventInfo;if(!d||d.RESULT?.CODE!=='INFO-000')throw Error('행사 API 인증 또는 조회 오류');rows.push(...(d.row||[]));if(rows.length>=d.list_total_count)break;if(!d.row?.length)break;}cache=rows;stamp=Date.now();return rows;}
export async function datedEvents(region,date){
 const useSeoul=region.startsWith('서울')&&process.env.SEOUL_API_KEY;
 if(useSeoul){try{return {events:filterEvents(await fetchEvents(),region.replace(/^서울\s+/,''),date),source:'서울문화포털'};}catch(e){if(!process.env.TOUR_API_KEY)throw e;}}
 return {events:await tourSearch(region,date,'events'),source:'한국관광공사 TourAPI'};
}
