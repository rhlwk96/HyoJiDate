HyoJidate v0.4 / Node.js 22 권장, 외부 패키지 없음.
1. https://data.seoul.go.kr/dataList/OA-15486/A/1/datasetView.do 에서 인증키 신청.
2. 압축 해제 후 해당 폴더에서 PowerShell 실행:
   $env:SEOUL_API_KEY='발급받은 키'
   node server.mjs
3. http://localhost:3000 접속, 지역/날짜 선택 후 실제 행사 검색.
서울 일부 동네는 자치구 단위로 검색합니다. 행사 요금은 기존 예산과 별도이며 일정 확인 필요. AI 및 다중 사용자 커뮤니티 미연결. 공개 호스팅 시 Node 서버와 환경변수 설정 필요. 인증키는 서버에만 보관. 실제 API 호출은 키가 없어 미검증. 

카카오톡 공유 이미지 및 파비콘 추가. Render의 RENDER_EXTERNAL_URL 자동 환경변수 사용. 기존 브라우저 저장 키 유지.

 v0.4: 시간대, 복수 취향, 이동수단, 3종 코스, 활동 교체, 지도 검색 링크, 일정 텍스트 공유. 실제 장소 검색 API 및 AI 미연결. 메모는 저장용.

 v0.5: KAKAO_REST_API_KEY 환경변수 등록 후 실제 장소 검색 버튼 사용. 영업시간, 가격, 이동시간은 검증되지 않음.
