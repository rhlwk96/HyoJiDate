export async function route(points,option='traoptimal'){const id=process.env.NAVER_MAP_CLIENT_ID,secret=process.env.NAVER_MAP_CLIENT_SECRET;if(!id||!secret)throw Error('지도 API 인증정보를 설정하세요.');if(points.length<2||points.length>5||points.some(p=>!/^\d{2,3}(\.\d+)?,\d{2}(\.\d+)?$/.test(p)||Number(p.split(',')[0])<124||Number(p.split(',')[0])>132||Number(p.split(',')[1])<33||Number(p.split(',')[1])>39))throw Error('국내 장소 좌표 2~5개가 필요합니다.');const q=new URLSearchParams({start:points[0],goal:points.at(-1),option});if(points.length>2)q.set('waypoints',points.slice(1,-1).join('|'));const r=await fetch('https://maps.apigw.ntruss.com/map-direction/v1/driving?'+q,{headers:{'x-ncp-apigw-api-key-id':id,'x-ncp-apigw-api-key':secret},signal:AbortSignal.timeout(15000)});if(!r.ok)throw Error('자동차 경로 조회 실패 ('+r.status+')');const j=await r.json(),v=j.route?.[option]?.[0];if(!v)throw Error('경로를 찾지 못했습니다.');return {path:v.path,distance:v.summary.distance,duration:v.summary.duration};}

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
