HyoJiDate v0.4 / Node.js 22 권장, 외부 패키지 없음.
1. https://data.seoul.go.kr/dataList/OA-15486/A/1/datasetView.do 에서 인증키 신청.
2. 압축 해제 후 해당 폴더에서 PowerShell 실행:
   $env:SEOUL_API_KEY='발급받은 키'
   node server.mjs
3. http://localhost:3000 접속, 지역/날짜 선택 후 실제 행사 검색.
서울 일부 동네는 자치구 단위로 검색합니다. 행사 요금은 기존 예산과 별도이며 일정 확인 필요. AI 및 다중 사용자 커뮤니티 미연결. 공개 호스팅 시 Node 서버와 환경변수 설정 필요. 인증키는 서버에만 보관. 실제 API 호출은 키가 없어 미검증. 

카카오톡 공유 이미지 및 파비콘 추가. Render의 RENDER_EXTERNAL_URL 자동 환경변수 사용. 기존 브라우저 저장 키 유지.

 v0.4: 시간대, 복수 취향, 이동수단, 3종 코스, 활동 교체, 지도 검색 링크, 일정 텍스트 공유. 실제 장소 검색 API 및 AI 미연결. 메모는 저장용.

 v0.5: KAKAO_REST_API_KEY 환경변수 등록 후 실제 장소 검색 버튼 사용. 영업시간, 가격, 이동시간은 검증되지 않음.

v0.6: NAVER API HUB 지역/블로그 검색 추가. NAVER_CLIENT_ID, NAVER_CLIENT_SECRET 환경변수 필요. 검색 API 이용 권한 필요. 지역 검색 결과는 최대 5개, 블로그는 10개. 결과는 제공 순서대로 일시 표시하며 저장/자동 일정 반영하지 않음. 기존 카카오 검색 및 일정 반영 유지. 지도 SDK 미연동. 공식 문서: https://api.ncloud-docs.com/docs/naver-api-hub-search-local

 v0.7: NAVER_MAP_CLIENT_ID / NAVER_MAP_CLIENT_SECRET. 지도는 카카오에서 선택한 좌표를 표시하며 자동차 경로만 조회합니다.

v0.7.1: 카카오 장소 API 제거. 네이버 지역 검색 제공 순서 TOP 3 자동 조회(테마별), 직접 입력한 장소의 주소를 Geocoding으로 조회. 검색 결과 자체는 저장하거나 재정렬하지 않음. 실제 AI 평가, 영업시간, 가격 및 거리 기반 순위 미구현. 기존 GitHub의 places.mjs는 삭제해도 됨. 카카오톡 공유는 유지.

[v0.8] 1~3일 일정, 일차별 전국 지역 자유 입력, 장소 추가/삭제, 숙소, 일차별 지도 및 예산. 서울 외 행사 API 미연동. 실제 API 및 브라우저 검증 필요.

 v0.9: TOUR_API_KEY에 공공데이터포털 한국관광공사 국문 관광정보 서비스 일반 인증키(Decoding)를 등록. 전국 축제/관광명소/숙박 검색. 행사 조회는 해당 연도 시작일 기준 최대 1000건 탐색, 이전 연도 시작 행사 누락 가능.

v1.0: 일정 바로 아래 TOP 3, 자동 선택, 전체 지도 자동 표시. OPENAI_API_KEY 및 선택 OPENAI_MODEL. NAVER_AI_DATA_ALLOWED=true 는 네이버 검색 데이터의 AI 전송·재정렬·저장 허용 여부를 운영자가 확인한 후에만 설정. 검색 결과 자동 반영 및 저장 역시 허용 범위 확인 후 공개 운영할 것. 기본은 검색 순서. 시간당 추천 30회 제한(프로세스 기준). 도보/대중교통은 직선. 실제 API 및 브라우저 검증 필요.
