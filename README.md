# GitHub Finder : 깃허브 파인더

> **AI가 코드를 만들어도, 최종 판단은 개발자가 한다.**  
> 이 프로젝트는 Cursor AI와 프롬프트를 활용해 단계적으로 기능을 구현한 뒤, 직접 실행·검토·수정하며 완성한 **GitHub 사용자 검색 웹 앱**입니다.

---

| 항목 | 내용 |
|------|------|
| **프젝트명** | GitHub Finder : 깃허브 파인더 |
| **실습 환경** | 순수 HTML5 · CSS3 · Vanilla JavaScript (ES6+), GitHub REST API, `localStorage`, 모던 브라우저 (Chrome·Edge·Firefox 등) |
| **목적** | GitHub 공개 API를 호출해 사용자 프로필과 최신 저장소를 조회하고, 프롬프트 기반 AI 협업·예외 처리·브라우저 저장소 활용 등 **프론트엔드 실습 역량**을 익히기 위함 |

---

## 1. 프로젝트 소개

**GitHub Finder**는 GitHub 사용자명을 입력하면 해당 사용자의 **프로필 정보**와 **최근 업데이트된 공개 저장소 5개**를 한 화면에서 보여주는 단일 페이지 웹 애플리케이션입니다.

별도의 빌드 도구나 프레임워크 없이 `index.html`, `style.css`, `app.js` 세 파일로 구성되어 있어, HTML/CSS/JavaScript 기초와 REST API 연동 흐름을 한눈에 학습할 수 있습니다. 검색 기록은 `localStorage`에 저장되어 새로고침 후에도 유지됩니다.

![alt text](image.png)

### 프로젝트 구조

```
test03/
├── index.html          # 화면 마크업
├── style.css           # 레이아웃·반응형 스타일
├── app.js              # API 호출·렌더링·예외 처리·최근 검색
├── PROMPT.md           # 버전별 AI 프롬프트 이력
├── TROUBLESHOOTING.md  # 문제 해결 기록
└── README.md           # 프로젝트 설명 (본 문서)
```

---

## 2. 학습 목표

- 순수 HTML/CSS로 **검색 UI·프로필 카드·저장소 목록** 레이아웃을 설계한다.
- `fetch`와 `async/await`로 **GitHub REST API**를 비동기 호출한다.
- API 응답을 DOM에 **동적으로 매핑**하고, 검색 시 이전 결과를 **초기화**한다.
- **404·403·네트워크 오류** 등 실패 상황을 사용자 친화적 메시지로 처리한다.
- `localStorage`로 **최근 검색 기록**을 저장·조회·삭제한다.
- AI가 생성한 코드를 **실행·검토·수정**하는 개발자 주도 워크플로를 경험한다.

---

## 3. 기술 스택

| 구분 | 기술 |
|------|------|
| 마크업 | HTML5 (시맨틱 태그, 접근성 속성) |
| 스타일 | CSS3 (Flexbox, CSS 변수, `@media` 반응형) |
| 스크립트 | Vanilla JavaScript (ES6+ 모듈 없음) |
| API | [GitHub REST API](https://docs.github.com/en/rest) — Users, Repositories |
| 저장소 | Browser `localStorage` |
| 개발 도구 | Cursor AI, 브라우저 개발자 도구 |

---

## 4. 실행 방법

### 사전 요구 사항

- 인터넷 연결 (GitHub API 호출용)
- 최신 웹 브라우저
- (선택) 로컬 웹 서버 — `file://`로도 동작하지만, 일부 환경에서는 Live Server 사용을 권장합니다.

### 실행 단계

1. 저장소를 클론하거나 프로젝트 폴더를 다운로드합니다.

   ```bash
   git clone <저장소-URL>
   cd test03
   ```

2. 아래 방법 중 하나로 앱을 엽니다.

   - **방법 A:** `index.html`을 브라우저에서 직접 열기
   - **방법 B:** VS Code **Live Server** 등으로 루트 폴더를 서빙한 뒤 `http://localhost:포트/index.html` 접속

3. 검색창에 GitHub **사용자명(login)** 을 입력하고 `SEARCH` 버튼을 누르거나 `Enter` 키를 누릅니다.

4. 프로필 카드와 저장소 목록이 표시되면 정상 동작입니다.

### API 요청 제한 참고

- 인증 없이 호출 시 **시간당 약 60회** 제한이 있습니다.
- 제한 초과 시 화면에 안내 메시지가 표시됩니다. `app.js`의 `getApiHeaders()`에 Personal Access Token을 추가하면 한도를 늘릴 수 있습니다.

---

## 5. 주요 기능

| 기능 | 설명 |
|------|------|
| 사용자 검색 | `#search-input` + `SEARCH` 버튼 또는 `Enter`로 검색 |
| 프로필 표시 | 아바타, 이름, bio, 팔로워/팔로잉/저장소 수 |
| 추가 프로필 정보 | 회사·위치·블로그 (값이 있을 때만 표시, 블로그는 새 탭 링크) |
| 저장소 목록 | 최신 업데이트순 공개 저장소 5개, 이름 클릭 시 GitHub 페이지 이동 |
| 로딩·에러 안내 | `#message-container`에 로딩/빈 입력/404/403/네트워크 메시지 표시 (`alert` 미사용) |
| 최근 검색 | 성공 검색만 최대 5개 저장, 칩 클릭 재검색, 개별·전체 삭제 |
| 반응형 UI | 768px 이하에서 프로필·저장소 영역 세로 배치 |

---

## 6. 사용한 프롬프트 기록 요약

버전별 상세 원문은 [`PROMPT.md`](./PROMPT.md)에 기록되어 있습니다.

| 버전 | 작업 요약 |
|------|-----------|
| v0.0.0 | `PROMPT.md` 이력 파일 생성 — 이후 모든 작업 시 프롬프트·변경 이력 기록 |
| v1.0.0 | HTML/CSS 기본 뼈대 — 헤더, 검색 영역, 프로필·저장소 카드, 반응형, DOM ID 규약 |
| v2.0.0 | `app.js` — GitHub API 연동, `getUserProfile` / `getUserRepos`, 동적 렌더링 |
| v2.1.0 | 프로필 카드에 `company`, `location`, `blog` 조건부 표시 |
| v3.0.0 | 예외 처리 강화 — 빈 입력, 404, 403, 네트워크, 로딩 상태, try-catch |
| v4.0.0 | `localStorage` 최근 검색 — 칩 UI, 최대 5개, 재검색·삭제 |

**프롬프트 작성 패턴:** 화면 구조 → DOM ID → CSS 조건 → API·함수 분리 → 예외·UX 요구사항 순으로 구체적으로 기술하면 AI 출력 품질이 안정적이었습니다.

---

## 7. AI 생성 결과 검토 기준

AI가 만든 코드를 그대로 배포하지 않고, 아래 항목을 **개발자가 직접** 확인했습니다.

| 검토 항목 | 확인 내용 |
|-----------|-----------|
| DOM ID 일치 | `index.html` ID와 `app.js` 셀렉터가 일치하는가 |
| API 매핑 | `avatar_url`, `followers`, `stargazers_count` 등 필드명이 문서와 맞는가 |
| 예외 처리 | 404·403·오프라인 시 `alert` 없이 `#message-container`만 사용하는가 |
| XSS·링크 안전 | 외부 링크에 `rel="noopener noreferrer"`, `blog` URL 프로토콜 보정 |
| 중복·누적 | 새 검색 시 `reposList`, `profileDetails` 등이 비워지는가 |
| localStorage | 실패 검색(404 등)은 저장하지 않고, 성공 시에만 `login` 기준 저장 |
| 반응형 | 768px 이하 레이아웃 깨짐·텍스트 오버플로우 여부 |
| 콘솔 에러 | Uncaught Error 없이 동작하는가 |

---

## 8. 수정 요청 내용

AI 초안 이후 실제 프로젝트에서 반영·요청한 수정 사항입니다. (상세 과정은 [`TROUBLESHOOTING.md`](./TROUBLESHOOTING.md) 참고)

| 구분 | 수정 요청 |
|------|-----------|
| v2.1.0 프로필 상세 | 고정 HTML 3줄 대신 **JS 조건부 렌더링**으로 빈 필드 숨김 |
| 블로그 URL | `example.com` 형태일 때 `https://` **자동 보정** (`normalizeBlogUrl`) |
| 카드 레이아웃 | `profile-details`를 flex 카드 **하단**에 배치 (`margin-top: auto`) |
| 예외 UX | 모든 안내를 `#message-container`로 통일, **브라우저 alert 금지** |
| 최근 검색 | X 버튼 클릭 시 `stopPropagation`으로 **검색 재실행 방지** |
| API 헤더 | 향후 토큰 추가를 위해 `getApiHeaders()` 구조 유지 |

---

## 9. 배운 점

- **REST API 연동:** 사용자·저장소를 함수로 분리하면 프로필만 성공한 경우 등 부분 실패를 다루기 쉽다.
- **조건부 UI:** API 선택 필드(`company`, `blog` 등)는 “없음” 문구보다 **항목 자체를 숨기는** 편이 UX에 맞다.
- **외부 링크:** `target="_blank"`와 `rel="noopener noreferrer"`, URL 정규화를 함께 적용해야 안전하다.
- **브라우저 저장소:** `localStorage`는 문자열만 저장하므로 JSON 직렬화·파싱 예외 처리가 필요하다.
- **AI 협업:** 프롬프트에 DOM ID, API URL, 에러 메시지 문구를 명시할수록 수정 라운드가 줄어든다.
- **개발자 역할:** AI 출력은 출발점이며, 실행 결과·엣지 케이스·보안은 **사람이 최종 검증**해야 한다.

---

## 10. 3줄 보고서

1. **성과:** GitHub REST API 기반 검색 앱을 HTML/CSS/JS만으로 완성하고, 예외 처리·최근 검색까지 단계별 구현했다.  
2. **방법:** Cursor AI에 구조화된 프롬프트를 제공하고, `PROMPT.md`로 이력을 남긴 뒤 브라우저에서 직접 검증·수정했다.  
3. **의의:** AI 생성 코드를 맹신하지 않고 검토 기준에 따라 다듬는 **개발자 주도 협업** 경험을 확보했다.

---

## 11. 향후 개선 사항

- [ ] GitHub Personal Access Token 연동으로 API rate limit 완화
- [ ] 다크 모드·접근성(키보드 포커스, 스크린 리더) 개선
- [ ] 저장소 정렬·개수 선택 UI (예: stars순, 10개)
- [ ] 검색 중 스켈레톤 UI 또는 버튼 비활성화
- [ ] PWA 또는 간단한 배포 (GitHub Pages)
- [ ] 단위 테스트 또는 E2E 테스트 도입 (선택)

---

## 참고 문서

- [PROMPT.md](./PROMPT.md) — 버전별 AI 프롬프트 원문
- [TROUBLESHOOTING.md](./TROUBLESHOOTING.md) — 이슈·원인·해결 기록
- [GitHub REST API — Users](https://docs.github.com/en/rest/users/users)

---

## 라이선스

교육·실습 목적 프로젝트입니다. GitHub API 사용 시 [GitHub API Terms](https://docs.github.com/en/site-policy/github-terms/github-terms-of-service)를 준수해 주세요.
