---
name: submit-pr
description: Docs Landing 변경사항을 검증하고 한글 커밋과 PR을 만들거나 갱신합니다. "PR 올려줘", "PR 생성", "submit pr", "코드 제출", "PR 만들어줘" 요청 시 호출.
---

# Submit PR Skill

`docs-landing` 변경을 검증하고 `main` 대상 PR을 만들거나 열린 PR을 갱신합니다. 병합 조건, push 전 보안 검사, stage 범위, 커밋·PR 제목 형식은 `AGENTS.md`의 Git and PR Rules를, 검증 명령과 화면 크기는 Required Verification을 따릅니다.

## 1. 준비

1. `git status -sb`와 현재 브랜치를 확인합니다. `main`이면 최신 `origin/main`에서 `feat/*`, `fix/*`, `chore/*`, `docs/*` 브랜치를 만듭니다.
2. 제출할 것이 있는지는 PR base와 head의 diff에 staged·unstaged·untracked 변경을 더해 판단합니다. 이미 push한 브랜치도 base와 차이가 있으면 PR을 만듭니다. 차이가 전혀 없을 때만 멈추고 알립니다.
3. 이미 열린 PR이 있으면 새로 만들지 않고 follow-up commit으로 갱신합니다. 사용자가 본문에 직접 쓴 내용은 남깁니다.

### 블로그 번호 충돌 사전 점검

블로그 글이나 커버를 추가·복사·이름 변경할 때만 합니다.

1. `git fetch origin main` 후 `src/data/blog-posts/`, `public/docshunt-assets/blog-covers/`, `public/docshunt-assets/blog-inline/`의 5자리 번호를 모으고, 최신 main에서 빈 번호 없이 이어지는 다음 번호를 씁니다. 중간 번호를 건너뛰면 `npm run blog:check-numbers`가 실패합니다.
2. `gh pr list --base main --state open --json number,headRefName`의 다른 PR(Draft 포함)마다 `gh pr diff <number> --name-only`로 그 번호를 이미 쓰는지 봅니다. 쓰고 있으면 이 글의 추가만 그 PR이 병합되거나 철회될 때까지 보류하고, 끝나면 최신 main에서 번호를 다시 정합니다. 나머지 작업은 계속합니다.
3. 내 PR이 열려 있는 동안 같은 번호가 먼저 병합되면 최신 main을 합치고 다음 번호로 바꿉니다. 파일명·export·import·`BLOG_POST_SOURCE`·category·자산 참조를 함께 맞춥니다. 기준 main SHA와 확인한 PR 번호를 PR 본문에 적습니다.

예약 실행인 `.agents/skills/blog-auto-publish/SKILL.md`는 2번으로 멈추지 않고 최신 main의 다음 번호를 씁니다. 번호가 겹치면 나중에 병합하는 쪽이 3번대로 바꿉니다.

## 2. 검증과 리뷰

1. `AGENTS.md` Required Verification에서 바뀐 범위에 해당하는 항목을 실행합니다.
2. 정적 자산 이름을 바꿨으면 `public/docshunt-assets/manifest.json`이 실제 파일과 맞는지, `rg "asset-[0-9]" public/docshunt-assets src`에 새 일반 파일명이 없는지 확인합니다.
3. diff를 읽고 canonical/OG URL, sitemap 누락, `/llms.txt`와 `/ai.txt` 불일치, 화면 깨짐, 깨진 자산 경로, 비밀·로컬 파일 포함을 봅니다.
4. lint·type·format, import 경로, 깨진 자산 참조처럼 기계적인 오류는 고치고 다시 검증합니다. 아래는 사용자에게 먼저 묻습니다.
   - title·description·카피의 의미, 레이아웃, CTA 문구
   - 자산 삭제·교체, analytics/pixel ID
   - license, 외부 이미지·폰트의 재배포 권한, repo 공개 범위

## 3. 커밋과 PR

1. 의미가 다른 변경은 커밋을 나누고, staged diff를 `git diff --cached --check`로 확인한 뒤 push합니다.
2. PR은 Draft로 만듭니다. 사용자가 ready를 요청했거나 자동 발행 실행이면 ready로 만듭니다.

   ```bash
   gh pr create --draft --base main --head "$(git branch --show-current)" --title "<한글 PR 제목>" --body-file <body-file>
   ```

   `gh pr edit`가 Projects classic GraphQL 오류로 실패하면 REST로 갱신합니다.

   ```bash
   gh api repos/Docshunt/docs-landing/pulls/<number> -X PATCH -f title="<한글 PR 제목>" -F body=@<body-file>
   ```

3. 본문은 한글로, 실제로 확인한 내용만 씁니다. 작은 수정은 항목마다 한두 문장이면 됩니다.

   ```markdown
   ## 변경 사항

   [무엇이 왜 바뀌었는지, 화면·검색 노출·agent workflow에서 달라지는 점]

   ## QA

   [진입 경로와 preview URL(PR을 열기 전에는 `대기`), 확인한 화면 크기. 비개발자가 따라 할 수 있게 "무엇을 하면 무엇이 보여야 하는지"]

   ## 검증

   [실행한 명령과 결과, 리뷰한 사람과 결과, 하지 않은 검증과 이유]

   ## 배포·롤백

   [릴리스가 필요한지, 되돌리는 방법, 배포 후 할 일. 없으면 `없음`]
   ```

## 4. 확인과 넘기기

1. preview는 PR을 연 뒤에 생깁니다. PR을 올리거나 갱신한 뒤 preview에서 바뀐 경로를 열어 보고 본문의 `대기`를 URL과 결과로 바꿉니다. 체크와 리뷰를 한 번 확인합니다. 반복해서 지켜보지 않습니다.
2. 리뷰는 현재 diff와 실제 동작으로 검증합니다. 맞는 지적은 고치고 다시 검증한 뒤 reply와 resolve를 하고, 맞지 않거나 이미 해소된 지적은 근거를 reply한 뒤 resolve합니다. 제품 결정을 바꾸는 제안은 사용자에게 묻습니다.
3. PR URL, 최신 commit, 체크 상태, 미해결 스레드, preview 확인 여부, 남은 문제를 알리고 멈춥니다. 병합은 maintainer가 이 대화에서 그 PR의 병합을 요청했을 때만 합니다.
