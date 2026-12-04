# 구매탄시장 AI 숏폼 지원 프로젝트

매탄1동이 구매탄시장 상인과 삼일공업고등학교 학생 서포터즈와 함께 진행하는 숏폼 제작 지원 사업의 홍보·학습자료·참여 상점 유튜브 채널 모음 웹사이트입니다.

## 웹사이트

메인 페이지: https://33kej1002-lgtm.github.io/gumaetan-ai-shorts/

25개 상점 채널 모음: https://33kej1002-lgtm.github.io/gumaetan-ai-shorts/shops/

React 19, TypeScript, Vite, Tailwind CSS 4, Wouter를 사용한 정적 웹사이트이며 별도 백엔드나 데이터베이스가 필요하지 않습니다. 사업 소개, 숏폼 제작 순서, 업종별 아이디어, 학생 복습 자료, 채널 꾸미기 도구 연결, 참여 안내와 FAQ를 제공합니다. 문의 기관은 매탄1동 행정복지센터, 전화번호는 031-5191-8610입니다.

## 로컬 개발

Node.js 22.12 이상을 설치한 뒤 프로젝트 폴더에서 실행합니다.

```bash
corepack enable
corepack prepare pnpm@10.4.1 --activate
pnpm install --frozen-lockfile
pnpm run dev
```

타입 검사와 배포용 빌드는 다음과 같습니다.

```bash
pnpm run check
VITE_BASE_PATH=/gumaetan-ai-shorts/ pnpm run build
pnpm run preview
```

Windows PowerShell에서는 환경 변수를 다음과 같이 지정합니다.

```powershell
$env:VITE_BASE_PATH = "/gumaetan-ai-shorts/"
pnpm run build
pnpm run preview
```

빌드 결과는 `dist/public/`입니다. 루트 도메인으로 옮길 경우 `VITE_BASE_PATH=/`로 빌드하면 됩니다.

## 수정할 파일

메인 화면은 `client/src/pages/Home.tsx`와 `client/src/components/`의 섹션 파일들로 구성됩니다. 상점명, 업종, 상점주, 전화번호, 유튜브 링크는 `client/src/pages/Shops.tsx`의 `ALL_SHOPS`에서 수정할 수 있습니다. 메인 대표 상점 3곳은 `client/src/components/ResultsSection.tsx`에서 별도로 관리합니다.

디자인 토큰은 `client/src/index.css`, 페이지 제목·소개는 `client/index.html`에서 관리합니다. 협약식 사진과 히어로 이미지는 `media/`에 있으며 빌드 시 해시가 붙은 정적 파일로 포함됩니다. 이미지 출력에 Manus 스토리지나 런타임 인증이 필요하지 않습니다. Google Fonts, YouTube와 외부 프롬프트 도구 연결은 유지했습니다.

## GitHub Pages 배포

저장소 Settings → Pages → Build and deployment의 Source는 **GitHub Actions**입니다. `main` 브랜치에 커밋을 푸시하면 `.github/workflows/deploy-pages.yml`이 타입 검사, 정적 빌드, Pages 배포를 수행합니다. 저장소의 Actions 탭에서 진행 결과를 확인할 수 있습니다.

`/shops/`에 직접 접속하거나 새로고침해도 페이지가 열리도록 빌드 후 해당 경로의 `index.html`을 생성합니다. 프로젝트 경로는 Vite와 Wouter에 함께 적용됩니다.

Manus에서 운영 중인 기존 사이트와 이 저장소는 별도의 사본입니다. Manus에서만 수정한 내용이 이 저장소에 자동 동기화되지는 않습니다. 이 GitHub 배포본을 업데이트하려면 이 저장소에 수정 사항을 커밋하고 푸시해야 합니다. 기존 `manus.space` 주소를 대체하려면 새 GitHub Pages 주소를 공유해 주세요.

## 공개 범위와 안전한 운영

이 저장소와 배포 웹사이트는 공개입니다. 기존 사이트에 표시된 상점주 이름, 연락처, 유튜브 링크와 사업 사진을 포함합니다. 개인적으로 보관해야 하는 추가 파일이나 비밀 키는 커밋하지 마세요.

이 저장소는 검증된 웹사이트 소스만 복사한 새 Git 이력으로 생성되었습니다. 기존 Manus 프로젝트의 Git 이력, `.project-config.json`, 환경 변수 파일, 인증정보와 개발 로그는 포함하지 않습니다. GitHub Pages 운영은 GitHub의 계정·서비스 정책과 사용 한도에 따릅니다.
