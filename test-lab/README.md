# 테스트연구소

Next.js App Router와 TypeScript로 만든 한국어 테스트 웹사이트입니다.

## 로컬 실행
1. Node.js LTS를 설치합니다.
2. 프로젝트 폴더에서 `npm install`을 실행합니다.
3. `npm run dev`를 실행하고 http://localhost:3000 을 엽니다.
4. 배포 전 `npm run build`로 프로덕션 빌드를 확인합니다.

## Vercel 배포
1. 이 폴더 전체를 새 GitHub 저장소에 업로드합니다. `app`, `components`, `lib`, `public` 폴더 구조를 유지해야 합니다.
2. Vercel에서 해당 저장소를 Import합니다.
3. Framework Preset은 Next.js, Root Directory는 `./`로 둡니다.
4. Deploy를 누릅니다.

## 배포 전 꼭 바꿀 항목
- `app/layout.tsx`, `app/robots.ts`, `app/sitemap.ts`의 `https://example.com`을 실제 도메인으로 변경합니다.
- `app/privacy/page.tsx`의 문의 안내를 실제 운영자 연락처로 변경합니다.
- 광고를 실제로 게재할 때는 광고 플랫폼 정책과 개인정보 관련 고지를 확인하고 개인정보처리방침을 업데이트합니다.

## 테스트 콘텐츠 수정
질문과 결과는 `lib/tests.ts`에서 수정할 수 있습니다. 각 질문의 선택지는 현재 3개이며, 각 선택지는 문자열 `text`와 숫자 `score`를 가져야 합니다.

## 콘텐츠 업데이트
각 테스트는 15문항이며 `lib/tests.ts`에서 질문·선택지·유형별 결과 설명을 수정할 수 있습니다. 질문 선택지는 3개이며 점수는 0~2점으로 구성됩니다.
