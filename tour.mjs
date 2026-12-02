const areas={'서울':1,'인천':2,'대전':3,'대구':4,'광주':5,'부산':6,'울산':7,'세종':8,'경기':31,'강원':32,'충북':33,'충청북':33,'충남':34,'충청남':34,'경북':35,'경상북':35,'경남':36,'경상남':36,'전북':37,'전라북':37,'전남':38,'전라남':38,'제주':39};
export async function tourSearch(region,date,kind='events'){
 const key=process.env.TOUR_API_KEY;if(!key)throw Error('TOUR_API_KEY가 설정되지 않았습니다.');
 const area=Object.entries(areas).find(([n])=>region.startsWith(n));
 const endpoint=kind==='events'?'searchFestival2':'searchKeyword2';
 const q=new URLSearchParams({serviceKey:key,MobileOS:'ETC',MobileApp:'HyoJiDate',_type:'json',numOfRows:'100',pageNo:'1',arrange:'A'});
 if(area)q.set('areaCode',String(area[1]));
 if(kind==='events')q.set('eventStartDate',date.slice(0,4)+'0101');else{q.set('keyword',region);q.set('contentTypeId',kind==='stay'?'32':'12');}
 const r=await fetch('https://apis.data.go.kr/B551011/KorService2/'+endpoint+'?'+q,{signal:AbortSignal.timeout(15000)});if(!r.ok)throw Error('관광공사 API 응답 오류');const j=await r.json();if(j.response?.header?.resultCode!=='0000')throw Error('관광공사 API 인증 또는 조회 오류');
 const body=j.response.body;let rows=body.items?.item||[];if(!Array.isArray(rows))rows=[rows];
 if(kind==='events'){const total=Math.min(Number(body.totalCount)||0,1000);for(let p=2;p<=Math.ceil(total/100);p++){q.set('pageNo',String(p));const rr=await fetch('https://apis.data.go.kr/B551011/KorService2/'+endpoint+'?'+q,{signal:AbortSignal.timeout(15000)});if(!rr.ok)throw Error('관광공사 추가 조회 오류');const jj=await rr.json();if(jj.response?.header?.resultCode!=='0000')throw Error('관광공사 추가 조회 오류');let a=jj.response.body.items?.item||[];rows.push(...(Array.isArray(a)?a:[a]));}}
 const iso=s=>String(s||'').replace(/^(\d{4})(\d{2})(\d{2})$/,'$1-$2-$3');const local=region.split(/\s+/).slice(area?1:0).join(' ');
 return rows.filter(e=>kind!=='events'||(iso(e.eventstartdate)<=date&&iso(e.eventenddate)>=date&&(!local||String(e.addr1).includes(local))&& (area||String(e.addr1).includes(region)))).map(e=>({title:e.title,place:e.addr1||'',district:e.addr2||'',start:iso(e.eventstartdate),end:iso(e.eventenddate),fee:'요금 확인 필요',category:kind==='stay'?'숙박':kind==='spots'?'관광명소':'축제·행사',time:'시간 확인 필요',url:'https://korean.visitkorea.or.kr/search/search_list.do?keyword='+encodeURIComponent(e.title),source:'한국관광공사 TourAPI'})).slice(0,100);
}
