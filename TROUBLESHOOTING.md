# 프로젝트 트러블슈팅 (Troubleshooting)

이 문서는 프로젝트 진행 중 발생한 에러, 문제 상황, 원인 분석 및 해결 과정을 기록합니다.

## 📋 목차
- [v2.1.0 프로필 카드 회사·위치·블로그 정보 추가](#v210-프로필-카드-회사위치블로그-정보-추가)

---

## 📝 템플릿 (새로운 이슈 작성 시 아래 형식을 복사하여 사용)

### [이슈 제목: 에러 메시지나 문제 상황 요약]
- **발생 일자:** YYYY-MM-DD
- **발생 환경:** (예: Frontend / Backend / 특정 라이브러리 버전 등)

#### 🚨 1. 문제 상황 (Problem)
- 어떤 상황에서 발생했는지 구체적인 증상 설명
- 에러 메시지 또는 콘솔 로그 (코드 블록 사용)

#### 🔍 2. 원인 분석 (Cause)
- 문제가 발생한 근본적인 원인
- 왜 이런 에러가 발생했는지에 대한 가설 및 분석

#### 🛠️ 3. 시도한 방법들 (Attempts)
- 해결을 위해 시도했던 방법들과 그 결과 (실패한 방법도 기록)
- **시도 1:** [내용] ➔ [결과/실패 이유]
- **시도 2:** [내용] ➔ [결과/실패 이유]

#### ✅ 4. 해결 방법 (Solution)
- 최종적으로 문제를 해결한 방법
- 수정 전/후 코드 비교 또는 구체적인 설정 변경 내역

#### 💡 5. 배운 점 및 참고 자료 (Learnings & References)
- 이 문제를 통해 알게 된 점이나 주의할 점
- 참고한 공식 문서, Stack Overflow, 블로그 링크 등

---

## 📌 기록된 이슈

### [v2.1.0] 프로필 카드 회사·위치·블로그 정보 추가
- **발생 일자:** 2026-05-22
- **발생 환경:** Frontend — GitHub Finder (`index.html`, `style.css`, `app.js`), GitHub REST API `GET /users/{username}`
- **관련 프롬프트:** `PROMPT.md` [v2.1.0] (프로필 카드에 `company`, `location`, `blog` 필드 조건부 표시)

#### 🚨 1. 문제 상황 (Problem)
- GitHub Users API 응답에는 `company`, `location`, `blog` 필드가 있으나, 기존 `#profile-card`에는 아바타·이름·bio·통계만 표시되어 추가 프로필 정보가 보이지 않음.
- 요구사항: 카드 **하단**에 3개 항목을 정렬하고, 값이 없을 때는 항목 자체를 숨기며, 블로그는 새 탭 링크로 열기.

```
// API 응답 예시 (필드가 비어 있을 수 있음)
{
  "company": "@google",
  "location": "San Francisco",
  "blog": "https://example.com"   // 또는 "example.com", null, ""
}
```

#### 🔍 2. 원인 분석 (Cause)
- **정적 HTML만으로는 부족:** 사용자마다 채워진 필드가 달라, 고정 마크업으로는 빈 항목·순서 변경을 처리하기 어렵다.
- **`null` / 빈 문자열:** GitHub API는 미입력 필드를 `null`로 반환할 수 있어, 그대로 렌더링하면 빈 줄이나 `"null"` 문자열이 노출될 수 있다.
- **`blog` URL 형식:** API 값이 `example.com`처럼 프로토콜 없이 오면 `<a href>`가 상대 경로로 해석되어 클릭 시 동작하지 않을 수 있다.
- **카드 하단 정렬:** 프로필 본문과 통계 아래에 상세 정보 블록을 두려면 flex 레이아웃(`margin-top: auto` 등)이 필요하다.

#### 🛠️ 3. 시도한 방법들 (Attempts)
- **시도 1:** `index.html`에 회사·위치·블로그용 `<p>` 3개를 고정 배치 ➔ API에 없는 필드도 DOM이 남아 빈 공간이 생기거나 “정보 없음” 문구를 넣어야 해서 요구사항(미표시)과 맞지 않음.
- **시도 2:** `blog`를 `textContent`로만 출력 ➔ 클릭 불가, 새 탭 열기·`rel="noopener noreferrer"` 적용 불가.
- **시도 3:** `hasProfileField` 없이 `if (user.company)` 만 검사 ➔ 빈 문자열 `""`은 truthy가 아니지만, 공백만 있는 문자열은 통과할 수 있어 `trim()` 검사가 필요함.

#### ✅ 4. 해결 방법 (Solution)

**1) HTML — 카드 하단에 동적 삽입용 컨테이너**

`#profile-card` 맨 아래에 빈 `<ul class="profile-details hidden">`를 두고, JS에서 항목을 채운다.

```html
<ul class="profile-details hidden" aria-label="추가 프로필 정보"></ul>
```

**2) JavaScript — 조건부 렌더링·블로그 URL 정규화 (`app.js`)**

| 요구 | 구현 |
|------|------|
| `null` / `""` 숨김 | `hasProfileField()` — `trim()` 후 빈 값이면 항목 생성 안 함 |
| 세 필드 모두 없음 | `profile-details`에 `hidden` 유지 |
| 블로그 새 탭 | `<a target="_blank" rel="noopener noreferrer">` |
| 프로토콜 없는 URL | `normalizeBlogUrl()` — `https://` 접두어 추가 |
| 표시 라벨 | `formatBlogLabel()` — `https://`·끝 `/` 제거 |

핵심 로직:

```javascript
function renderProfileDetails(user) {
  profileDetails.innerHTML = '';
  const detailItems = [];
  if (hasProfileField(user.company)) { /* 🏢 */ }
  if (hasProfileField(user.location)) { /* 📍 */ }
  if (hasProfileField(user.blog)) { /* 🔗 + <a> */ }
  if (!detailItems.length) {
    profileDetails.classList.add('hidden');
    return;
  }
  profileDetails.classList.remove('hidden');
  detailItems.forEach((item) => profileDetails.appendChild(item));
}
```

`renderProfile(user)` 마지막에서 `renderProfileDetails(user)` 호출. 검색 초기화 시 `clearResults()`에서 `profileDetails`도 비우고 `hidden` 처리.

**3) CSS — 카드 하단 정렬·스타일 (`style.css`)**

- `.profile-details`: `width: 100%`, `margin-top: auto`, `padding-top`으로 flex 카드 내 **하단 고정**
- `.profile-detail-item`: flex 행, 아이콘(🏢📍🔗) + 텍스트
- `.profile-detail-text a`: primary 색, hover 밑줄

**수정 파일:** `index.html`, `app.js`, `style.css`

#### 💡 5. 배운 점 및 참고 자료 (Learnings & References)
- GitHub Users API의 `company` / `location` / `blog`는 **선택 필드**이므로, UI는 “항목 숨김”이 “정보 없음” 문구보다 요구사항에 맞다.
- 외부 링크(`blog`)는 **프로토콜 정규화**와 **`rel="noopener noreferrer"`**를 함께 적용하는 것이 안전하다.
- 반복 DOM(회사·위치·블로그)은 **헬퍼(`createProfileDetailItem`) + 배열 push** 패턴이 유지보수에 유리하다.
- 참고: [GitHub REST API — Get a user](https://docs.github.com/en/rest/users/users?apiVersion=2022-11-28#get-a-user)
- 작업 이력: `PROMPT.md` [v2.1.0]

---

## 📄 빈 템플릿 (복사용)

### [이슈 제목: 에러 메시지나 문제 상황 요약]
- **발생 일자:** YYYY-MM-DD
- **발생 환경:** (예: Frontend / Backend / 특정 라이브러리 버전 등)

#### 🚨 1. 문제 상황 (Problem)
- 어떤 상황에서 발생했는지 구체적인 증상 설명
- 에러 메시지 또는 콘솔 로그 (코드 블록 사용)

```
(에러 로그 또는 콘솔 출력을 여기에 붙여넣기)
```

#### 🔍 2. 원인 분석 (Cause)
- 문제가 발생한 근본적인 원인
- 왜 이런 에러가 발생했는지에 대한 가설 및 분석

#### 🛠️ 3. 시도한 방법들 (Attempts)
- 해결을 위해 시도했던 방법들과 그 결과 (실패한 방법도 기록)
- **시도 1:** [내용] ➔ [결과/실패 이유]
- **시도 2:** [내용] ➔ [결과/실패 이유]

#### ✅ 4. 해결 방법 (Solution)
- 최종적으로 문제를 해결한 방법
- 수정 전/후 코드 비교 또는 구체적인 설정 변경 내역

#### 💡 5. 배운 점 및 참고 자료 (Learnings & References)
- 이 문제를 통해 알게 된 점이나 주의할 점
- 참고한 공식 문서, Stack Overflow, 블로그 링크 등
