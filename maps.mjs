export async function route(points,option='traoptimal'){const id=process.env.NAVER_MAP_CLIENT_ID,secret=process.env.NAVER_MAP_CLIENT_SECRET;if(!id||!secret)throw Error('지도 API 인증정보를 설정하세요.');if(points.length<2||points.length>5||points.some(p=>!/^\d{2,3}(\.\d+)?,\d{2}(\.\d+)?$/.test(p)||Number(p.split(',')[0])<124||Number(p.split(',')[0])>132||Number(p.split(',')[1])<33||Number(p.split(',')[1])>39))throw Error('국내 장소 좌표 2~5개가 필요합니다.');const q=new URLSearchParams({start:points[0],goal:points.at(-1),option});if(points.length>2)q.set('waypoints',points.slice(1,-1).join('|'));const r=await fetch('https://maps.apigw.ntruss.com/map-direction/v1/driving?'+q,{headers:{'x-ncp-apigw-api-key-id':id,'x-ncp-apigw-api-key':secret},signal:AbortSignal.timeout(15000)});if(!r.ok)throw Error('자동차 경로 조회 실패 ('+r.status+')');const j=await r.json(),v=j.route?.[option]?.[0];if(!v)throw Error('경로를 찾지 못했습니다.');return {path:v.path,distance:v.summary.distance,duration:v.summary.duration};}

export async function travelRoute(points, mode = '자가용') {
 if (mode === '자가용') return route(points);
 if (!['도보','대중교통'].includes(mode) || points.length !== 2) throw Error('이동수단과 두 장소를 확인하세요.');
 const coords = points.map(point => point.split(',').map(Number));
 if (!coords.every(pair => pair.length === 2 && pair[0]>=124 && pair[0]<=132 && pair[1]>=33 && pair[1]<=39)) throw Error('국내 좌표가 필요합니다.');
 const appKey = process.env.TMAP_API_KEY;
 if (!appKey) throw Error('도보·대중교통 경로용 TMAP 키가 설정되지 않았습니다.');
 const [[startX,startY],[endX,endY]] = points.map(point => point.split(','));
 const walking = mode === '도보';
 const body = {startX,startY,endX,endY,...(walking ? {startName:'출발',endName:'도착',reqCoordType:'WGS84GEO',resCoordType:'WGS84GEO'} : {count:1,format:'json'})};
 const endpoint = walking ? 'tmap/routes/pedestrian?version=1' : 'transit/routes';
 const response = await fetch('https://apis.openapi.sk.com/'+endpoint,{method:'POST',headers:{appKey,'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify(body),signal:AbortSignal.timeout(15000)});
 if (!response.ok) throw Error(mode+' 길찾기 응답 오류 ('+response.status+')');
 const data = await response.json();
 let paths;
 if (walking) {
   paths = (data.features || []).filter(f=>f.geometry?.type==='LineString').map(f=>f.geometry.coordinates);
 } else {
   const legs = data.metaData?.plan?.itineraries?.[0]?.legs || [];
   paths = legs.flatMap(leg => {
     const shapes = leg.mode==='WALK' ? (leg.steps||[]).map(step=>step.linestring) : [leg.passShape?.linestring];
     return shapes.filter(Boolean).map(line=>line.trim().split(/\s+/).map(point=>point.split(',').map(Number)));
   });
 }
 paths = paths.filter(path=>Array.isArray(path) && path.length>1 && path.every(pair=>pair.length===2 && pair.every(Number.isFinite)));
 if (!paths.length) throw Error(mode+' 경로 좌표를 찾지 못했습니다.');
 return {paths};
}

export async function geocode(address){if(!address.trim()||address.length>200)throw Error('주소를 확인하세요.');const id=process.env.NAVER_MAP_CLIENT_ID,secret=process.env.NAVER_MAP_CLIENT_SECRET;if(!id||!secret)throw Error('지도 API 인증정보를 설정하세요.');const r=await fetch('https://maps.apigw.ntruss.com/map-geocode/v2/geocode?'+new URLSearchParams({query:address}),{headers:{'x-ncp-apigw-api-key-id':id,'x-ncp-apigw-api-key':secret},signal:AbortSignal.timeout(10000)});if(!r.ok)throw Error('주소 조회 실패 ('+r.status+')');const j=await r.json(),a=j.addresses?.[0];if(!a)throw Error('주소를 찾지 못했습니다. 도로명 주소를 입력하세요.');const lat=Number(a.y),lng=Number(a.x);if(!Number.isFinite(lat)||!Number.isFinite(lng))throw Error('좌표 오류');return {lat,lng,address:a.roadAddress||a.jibunAddress||address};}

export async function reverseRegion(lat,lng){
 if(!Number.isFinite(lat)||!Number.isFinite(lng)||lat<32.9||lat>39||lng<124||lng>132)throw Error('대한민국 내 지역을 선택하세요.');
 const id=process.env.NAVER_MAP_CLIENT_ID,secret=process.env.NAVER_MAP_CLIENT_SECRET;if(!id||!secret)throw Error('지도 API 인증정보를 설정하세요.');
 const q=new URLSearchParams({coords:`${lng},${lat}`,orders:'admcode,legalcode',output:'json'});
 const r=await fetch('https://maps.apigw.ntruss.com/map-reversegeocode/v2/gc?'+q,{headers:{'x-ncp-apigw-api-key-id':id,'x-ncp-apigw-api-key':secret},signal:AbortSignal.timeout(10000)});
 if(!r.ok)throw Error('지역 조회 실패 ('+r.status+') · Reverse Geocoding 권한을 확인하세요.');
 const j=await r.json(),a=j.results?.find(x=>x.name==='admcode')?.region||j.results?.[0]?.region;
 if(!a?.area1?.name||!a?.area3?.name)throw Error('지역을 찾지 못했습니다. 육지의 다른 위치를 선택하세요.');
 return {region:[a.area1.name,a.area2?.name,a.area3.name,a.area4?.name].filter(Boolean).join(' '),lat,lng};
}
