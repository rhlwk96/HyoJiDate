DateFit v0.2 / Node.js 22 권장, 외부 패키지 없음.
1. https://data.seoul.go.kr/dataList/OA-15486/A/1/datasetView.do 에서 인증키 신청.
2. 압축 해제 후 해당 폴더에서 PowerShell 실행:
   $env:SEOUL_API_KEY='발급받은 키'
   node server.mjs
3. http://localhost:3000 접속, 지역/날짜 선택 후 실제 행사 검색.
서울 일부 동네는 자치구 단위로 검색합니다. 행사 요금은 기존 예산과 별도이며 일정 확인 필요. AI 및 다중 사용자 커뮤니티 미연결. 공개 호스팅 시 Node 서버와 환경변수 설정 필요. 인증키는 서버에만 보관. 실제 API 호출은 키가 없어 미검증. 
