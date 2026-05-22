
# Project Prompt History

## [v0.0.0] 프로젝트 프롬프트 이력 파일 생성
- **요청 목적**: 버전별 변경 이력과 AI 프롬프트를 기록하기 위한 `PROMPT.md` 파일을 루트에 생성하고, 이후 모든 기능 구현·수정 요청 시 코드 변경 전후로 이 파일을 함께 업데이트하기 위함
- **사용된 프롬프트 원본**: 
  ```text
  우리는 지금부터 새로운 프로젝트를 시작할 거야. 
  이 프로젝트의 버전별 변경 이력과 AI 프롬프트를 기록하기 위해 루트 디렉토리에 PROMPT.md 파일을 생성해줘.

  앞으로 내가 요구하는 모든 기능 구현이나 수정 요청에 대해, 코드를 수정하기 전이나 후에 반드시 이 PROMPT.md 파일도 함께 업데이트해줬으면 좋겠어. 버전(Version) 정보는 내가 나중에 직접 수정할 수 있도록 형식을 비워두고 아래 양식을 엄격하게 지켜서 작성해줘.

  PROMPT.md 파일의 양식:

  ---
  # Project Prompt History

  ## [v0.x.x] 작업 제목 (예: 프로젝트 초기화)
  - **요청 목적**: 이 작업을 왜 하는지 간략한 설명
  - **사용된 프롬프트 원본**: 
    ```text
    [내가 입력한 프롬프트 그대로 복사]
    ```
  ```

## [v1.0.0] GitHub Finder HTML/CSS 기본 뼈대
- **요청 목적**: 순수 HTML·CSS로 GitHub 사용자 검색 앱의 레이아웃·스타일 기본 구조를 구성하고, 이후 JavaScript 연동을 위한 DOM ID와 반응형 스타일을 준비하기 위함
- **사용된 프롬프트 원본**: 
  ```text
  순수 HTML, CSS를 사용하여 GitHub 사용자명을 검색하고 프로필과 최신 저장소를 깔끔하게 보여주는 'GitHub Finder' 앱의 기본 뼈대와 스타일을 만들어줘.

  [화면 레이아웃 및 시각적 구조]
  제공된 UI 레이아웃 컨셉을 명확히 반영해줘:
  1. Header: 중앙에 깔끔한 폰트로 'GitHub Finder' 타이틀과 깃허브 로고 배치
  2. Search Area: 중앙 정렬된 긴 검색창(<input>)과 오른쪽에 강조된 'SEARCH' 버튼 배치. 검색창 아래에는 초기 안내 메시지(#message-container) 배치
  3. Content Area (#result-container): 검색 결과가 나오면 `flex` 또는 `grid` 레이아웃을 통해 좌/우로 정렬 (초기에는 숨김 처리)
     - 왼쪽 카드 (#profile-card): 사용자의 원형 프로필 이미지(avatar_url), 큰 텍스트의 사용자명(name/login), 한 줄 소개(bio), 그리고 하단에 가로로 나란히 배치된 통계 정보(팔로워, 팔로잉, 저장소 수)
     - 오른쪽 카드 (#repos-container): 상단에 'Repositories' 타이틀이 있고, 그 아래로 최신 저장소 5개가 세로 리스트(카드 형태)로 나열됨. 각 저장소는 이름, 설명, 그리고 우측에 스타(Star) 수, 포크(Fork) 수, 주 언어(Language)가 컴팩트하게 표시됨.

  [파일 구조 및 DOM ID 조건]
  - 파일 분리: index.html, style.css 생성 (js는 다음 단계에서 작성 예정이므로 빈 파일로 생성하거나 script 태그만 연결)
  - JavaScript에서 쉽게 조작할 수 있도록 명확한 ID 지정 필수:
    - #search-input, #search-btn, #message-container, #result-container, #profile-card, #repos-container

  [CSS 디자인 및 반응형 조건]
  - 전반적으로 깔끔하고 모던한 연한 그레이/화이트 톤 배경의 UI 테마 적용.
  - 모바일 대응: 화면 폭이 좁아지면(768px 이하) 좌/우 배치였던 프로필 카드와 저장소 컨테이너가 위/아래(세로)로 자연스럽게 정렬되도록 미디어 쿼리(`@media`) 작성.
  - 텍스트 오버플로우 방지: 긴 저장소 이름이나 유저 bio가 영역을 탈출하지 않도록 `word-break: break-word` 또는 `text-overflow: ellipsis` 스타일을 미리 적용해줘.
  ```

## [v2.0.0] GitHub REST API 연동 (app.js)
- **요청 목적**: HTML/CSS 뼈대에 GitHub REST API를 연동하여 프로필·최신 저장소 5개를 동적으로 렌더링하고, 검색 이벤트·결과 초기화 로직을 구현하기 위함
- **사용된 프롬프트 원본**: 
  ```text
  앞서 만든 HTML/CSS 구조를 바탕으로, GitHub REST API를 호출하여 데이터를 화면에 동적으로 뿌려주는 app.js 코드를 작성해줘.

  [API 비동기 요청 조건]
  1. fetch API와 async/await 구문을 사용할 것.
  2. 기능적 목적에 따라 두 개의 독립된 함수로 분리해줘:
     - 유저 프로필 요청: `getUserProfile(username)` 
       -> URL: https://api.github.com/users/{username}
     - 최신 저장소 요청: `getUserRepos(username)` 
       -> URL: https://api.github.com/users/{username}/repos?sort=updated&per_page=5 (최신 업데이트순, 5개 제한)
  3. 두 요청은 독립적으로 처리되도록 분리해줘.

  [화면 출력 및 매핑 조건]
  1. 이벤트 바인딩: 검색 버튼(#search-btn) 클릭 및 검색창(#search-input)에서 'Enter' 키를 눌렀을 때 검색 함수가 실행되게 해줘.
  2. 데이터 매핑:
     - 프로필 카드: `avatar_url`(이미지), `name` 또는 `login`(이름), `bio`(소개글), `followers`(팔로워), `following`(팔로잉), `public_repos`(공개 저장소 수) 매핑.
     - 저장소 목록: 배열을 순회하여 목록을 렌더링하되, 저장소 이름(`name`)을 클릭하면 새 창(`target="_blank"`)으로 해당 저장소의 실제 웹 URL(`html_url`)이 열리도록 링크를 걸어줘. 부가 정보로 `description`(설명), `stargazers_count`(스타 수), `forks_count`(포크 수), `language`(개발 언어)도 리스트의 각 아이템에 깔끔하게 출력해줘.
  3. 중복 방지: 새로운 사용자를 검색할 때마다 이전 검색 결과(특히 저장소 목록)가 누적되지 않고 깔끔하게 비워진(초기화) 후 새로 그려지도록 처리해줘.
  ```

## [v2.1.0] 프로필 카드 회사·위치·블로그 정보 추가
- **요청 목적**: GitHub Users API의 `company`, `location`, `blog` 필드를 `#profile-card` 하단에 조건부로 표시하고, 블로그는 새 탭 링크로 연결하기 위함
- **사용된 프롬프트 원본**: 
  ```text
  GitHub Finder 앱의 사용자 프로필 카드(#profile-card) 영역에 회사, 위치, 블로그 정보를 추가하려고 합니다.

  [작업 목표]
  1. `GET https://api.github.com/users/{username}` API 응답 데이터에서 `company`, `location`, `blog` 필드를 추출합니다.
  2. 현재 화면의 왼쪽 카드인 `#profile-card` 구조를 분석하여, 해당 카드 내부의 가장 아래쪽(Bottom) 영역에 이 3가지 정보가 정렬되어 보이도록 HTML과 CSS를 추가해 주세요.

  [디자인 및 UI 조건]
  - 각 항목 앞에 어울리는 텍스트 아이콘이나 FontAwesome/Lucide 아이콘(있다면 사용)을 배치해 주세요. (예: 🏢 회사, 📍 위치, 🔗 블로그)
  - 만약 API 응답에서 특정 필드가 `null`이거나 빈 문자열(`""`)인 경우, 화면에서 해당 항목은 깔끔하게 숨겨지거나(렌더링 생략) "정보 없음"으로 표시되지 않도록 조건부 렌더링을 적용해 주세요.
  - `blog` 링크의 경우, 클릭 시 새 탭으로 이동할 수 있도록 `target="_blank" rel="noopener noreferrer"` 속성이 적용된 `<a>` 태그로 감싸주세요.
  - 기존 `#profile-card` 스타일과 자연스럽게 어우러지도록 여백(Margin/Padding)과 폰트 크기를 조절해 주세요.

  [참고 코드 / 기술 스택]
  - 현재 내 코드는 [순수 JavaScript / React / Vue / Tailwind CSS 등 본인의 스택 입력]을 사용하고 있습니다.
  - 관련 파일인 [index.html / ProfileCard.jsx / app.js 등 파일명 입력]을 참고하여 코드를 수정하거나 추가해 주세요.
  ```

## [v3.0.0] 예외 처리 및 안정성 강화
- **요청 목적**: 빈 입력·404·403·네트워크 오류를 `#message-container`에 안내하고, 로딩 상태 표시 및 try-catch로 Uncaught Error 없이 앱 안정성을 확보하기 위함
- **사용된 프롬프트 원본**: 
  ```text
  마지막 단계로, GitHub Finder 앱의 예외 처리(Error Handling)를 완벽하게 구현하고 코드의 안정성을 확보해줘. 브라우저 alert 창은 절대 사용하지 말고 모든 안내는 #message-container에 표시해야 해.

  [실패 상황별 예외 처리 구현]
  1. 빈 입력값 예외 처리:
     - 사용자가 검색어 입력 없이 버튼을 누르거나 엔터를 치면, API 요청을 보내지 말고 #message-container에 "사용자명을 입력해주세요."라고 표시하고 기존 결과 창은 숨겨줘.
  2. 404 Not Found (사용자 없음):
     - 존재하지 않는 사용자명을 입력해 API 응답 코드가 404일 경우, #message-container에 "존재하지 않는 사용자입니다." 문구를 띄우고 기존 결과 창(#result-container)을 화면에서 숨겨줘.
  3. 403 Forbidden (API 요청 횟수 제한 초과):
     - GitHub API 제한(기본 시간당 60회)을 초과한 경우를 대비해, 응답 제한 에러 발생 시 "요청 횟수가 초과되었습니다. 잠시 후 다시 시도해주세요."라는 안내를 명확히 노출해줘. (향후 토큰 추가가 가능하도록 헤더 구조를 간결하게 남겨두면 좋아)
  4. 네트워크 및 오프라인 에러 (catch 구문):
     - 인터넷 연결이 끊겼거나 서버 에러가 발생한 경우 "네트워크 연결을 확인해 주세요."라는 메시지를 노출해줘.

  [최종 점검]
  - 검색이 시작되면 #message-container에 "사용자 정보를 불러오는 중입니다..."라는 로딩 상태를 보여줬다가 완료 시 사라지게 해줘.
  - 콘솔창에 Uncaught Error 등 에러가 찍히지 않도록 안전하게 try-catch 처리를 마무리하고 최종 완성된 index.html, style.css, app.js 코드를 검토해줘.
  ```

## [v4.0.0] 최근 검색 사용자 기록 (localStorage)
- **요청 목적**: 성공한 검색만 localStorage에 최대 5개까지 저장하고, 칩 UI로 재검색·개별/전체 삭제가 가능하도록 Recent Searches 기능을 통합하기 위함
- **사용된 프롬프트 원본**: 
  ```text
  현재 완성된 GitHub Finder 앱에 '최근 검색한 사용자 기록(Recent Searches)' 기능을 추가하려고 해. 브라우저를 새로고침해도 기록이 유지되도록 localStorage를 활용해서 구현해줘. 기존의 index.html, style.css, app.js 코드를 아래 요구사항에 맞게 업데이트해줘.

  [UI/UX 및 HTML/CSS 요구사항]
  1. 검색창(#search-container)과 결과 창(#result-container) 사이에 최근 검색어를 표시할 영역(#recent-searches-container)을 만들어줘.
  2. 최근 검색어는 가로로 나열되는 작은 '칩(Chip) 또는 배너' 형태로 디자인해줘.
  3. 각 칩에는 [사용자명]과 함께 우측에 개별 삭제할 수 있는 [X 버튼]이 포함되어야 해. 전체 삭제를 할 수 있는 [모두 지우기] 버튼도 컴팩트하게 한쪽에 배치해줘.
  4. 디자인은 기존 화이트/그레이 톤에 어울리는 깔끔한 스타일로 적용하고, 모바일 화면에서는 칩들이 아래로 자연스럽게 줄바꿈(flex-wrap)되도록 처리해줘.

  [JavaScript 및 로직 요구사항 (app.js)]
  1. 데이터 저장 및 동기화:
     - 사용자가 ID를 '성공적으로 검색했을 때만' 해당 ID를 localStorage에 배열 형태로 저장해줘. (빈 입력값이나 404 에러가 난 ID는 저장하지 않음)
     - 브라우저가 처음 켜질 때(DOMContentLoaded), localStorage에서 기록을 읽어와 화면에 칩 목록을 렌더링해줘.
  2. 정렬 및 개수 제한 (최대 5개):
     - 가장 최근에 검색한 유저가 무조건 맨 앞에(왼쪽) 위치해야 해.
     - 이미 존재하는 ID를 다시 검색하면, 중복 등록되지 않고 기존 기록에서 제거된 후 배열의 가장 앞(최신)으로 이동시켜줘.
     - 검색 기록은 최대 5개까지만 유지하며, 5개가 넘어가면 가장 오래된 기록(맨 우측)을 자동으로 삭제해줘.
  3. 상호작용 기능:
     - 최근 검색어 칩을 클릭하면, 해당 사용자명이 검색창(#search-input)에 자동으로 입력되면서 즉시 API 검색 요청 기능이 실행되도록 해줘.
     - 개별 삭제([X] 버튼)를 누르면 해당 아이템만 localStorage와 화면에서 삭제되어야 하고, 이때 검색 요청이 트리거되면 안 돼. (이벤트 전파 방지 처리 필수)
     - [모두 지우기]를 누르면 localStorage와 화면의 모든 칩이 초기화되어야 해.
  ```

