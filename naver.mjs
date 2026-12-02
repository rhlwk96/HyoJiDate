const terms={숙소:"호텔 숙소",기타:"관광 명소",'맛집':'맛집','감성 카페':'카페','전시':'미술관','팝업스토어':'팝업스토어','공연':'공연장','산책':'공원','야외 활동':'야외 체험','실내 체험':'보드게임','이색 체험':'공방'};
const plain=s=>String(s||'').replace(/<\/?b>/gi,'');
export async function searchNaver(region,category,kind='local',sort='random',query=''){
 if(!Object.hasOwn(terms,category)||!region.trim()||region.length>80)throw Error('검색 조건을 확인하세요.');
 const id=process.env.NAVER_CLIENT_ID,secret=process.env.NAVER_CLIENT_SECRET;
 if(!id||!secret)throw Error('네이버 검색 API 인증정보가 설정되지 않았습니다.');
 const blog=kind==='blog';const q=new URLSearchParams({query:region+' '+(String(query||'').trim().slice(0,60)||terms[category]),display:blog?'10':'5',start:'1',sort:blog?'sim':sort==='comment'?'comment':'random',format:'json'});
 const r=await fetch('https://naverapihub.apigw.ntruss.com/search/v1/'+(blog?'blog':'local')+'?'+q,{headers:{'X-NCP-APIGW-API-KEY-ID':id,'X-NCP-APIGW-API-KEY':secret},signal:AbortSignal.timeout(10000)});
 if(!r.ok)throw Error('네이버 검색 실패 ('+r.status+') · 인증정보와 검색 API 권한을 확인하세요.');
 const j=await r.json();if(!Array.isArray(j.items))throw Error('네이버 검색 응답 형식 오류');
 return j.items.map(d=>blog?{name:plain(d.title),url:d.link,author:d.bloggername,date:d.postdate,description:plain(d.description)}:{name:plain(d.title),address:d.roadAddress||d.address,category:d.category,url:d.link,lat:Number(d.mapy)/1e7,lng:Number(d.mapx)/1e7});
}
export async function searchImages(query){
 const id=process.env.NAVER_CLIENT_ID,secret=process.env.NAVER_CLIENT_SECRET;
 if(!id||!secret)throw Error('네이버 검색 인증정보 미설정');
 if(typeof query!=='string'||!query.trim()||query.length>250)throw Error('사진 검색어 확인 필요');
 const q=new URLSearchParams({query,display:'3',start:'1',sort:'sim'});
 const r=await fetch('https://naverapihub.apigw.ntruss.com/search/v1/image?'+q,{headers:{'X-NCP-APIGW-API-KEY-ID':id,'X-NCP-APIGW-API-KEY':secret},signal:AbortSignal.timeout(10000)});
 if(!r.ok)throw Error('네이버 이미지 검색 HTTP '+r.status);
 const j=await r.json();if(!Array.isArray(j.items))throw Error('이미지 검색 응답 형식 오류');return j.items.map(x=>({title:plain(x.title),thumbnail:x.thumbnail,link:x.link}));
}
