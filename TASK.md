# bump-diary 구현 태스크

## 프로젝트 개요
쌍둥이 임신 중인 사모님(출산 예정 2026-04-09, 태명: 아둥이 & 바둥이)을 위한
막달 기록 앱. 임신 막달의 경험을 기록하고, 나중에 아이들에게 편지를 남기는 타임캡슐.

## 기술 스택
- React 18 + Vite + TypeScript
- Tailwind CSS v4 (@tailwindcss/vite 플러그인)
- LocalStorage (서버 없음, 완전 프라이빗)
- vite-plugin-pwa (오프라인 동작)
- dayjs, react-router-dom v6

## 디자인 가이드
- 따뜻한 핑크/살구 계열 (rose-300~500, amber-50 배경)
- 모바일 우선 (max-w-md mx-auto)
- 카드 기반 UI, 둥글고 부드러운 느낌
- 한국어 100%

## 페이지 (React Router)
- /           메인 대시보드 (D-day 카운트다운, 오늘 태동 요약, 빠른 버튼)
- /kick        태동 카운터 (아둥이/바둥이 버튼, 오늘 타임라인, 7일 히스토리)
- /diary       컨디션 일지 (기분 이모지, 증상 체크박스, 메모)
- /letters     편지 섹션 (아둥이에게/바둥이에게/둘다에게 탭)
- /timeline    날짜별 타임라인 카드
- /settings    예정일/이름/내보내기/가져오기

## 완료 후 실행
```
npm run build
pm2 start npm --name bump-diary -- run preview -- --port 3473
pm2 save
git init && git add . && git commit -m "feat: bump-diary v1"
gh repo create yulcat/bump-diary --public --push --source .
openclaw system event --text "Done: bump-diary 완성! 포트 3473" --mode now
```
