# kkiliko 포트폴리오

HTML, CSS, JavaScript만으로 만든 **나를 소개하는 반응형 웹페이지**입니다.
라이브러리 없이 만들었고, GitHub Pages로 배포했습니다.

## 배포 주소

https://chumumu00.github.io/1-1-portfolio/

## 사용 기술

- HTML5 (시맨틱 태그: header, nav, main, section, article, footer)
- CSS3 (CSS 변수, Flexbox, Grid, 미디어 쿼리)
- JavaScript (ES6+: const/let, 화살표 함수, 템플릿 리터럴, 구조분해 할당, map/filter, async/await)
- GitHub REST API, GitHub Pages
- 라이브러리·프레임워크 사용 안 함

## 폴더 구조

```
1-1-portfolio/
├─ index.html
├─ css/style.css
├─ js/main.js
├─ images/
├─ docs/screenshots/
└─ README.md
```

## 주요 기능

| 기능 | 설명 |
|---|---|
| 반응형 | 모바일 먼저 작성, 768px(태블릿)·1024px(데스크톱)에서 확장 |
| 햄버거 메뉴 | 768px 미만에서 ☰ 버튼으로 메뉴 열고 닫기 (`classList.toggle('active')`) |
| 부드러운 스크롤 | 메뉴를 누르면 해당 구역으로 부드럽게 이동 |
| 헤더 배경 변경 | 스크롤 60px 이상이면 헤더에 배경과 그림자 표시 |
| 맨 위로 버튼 | 스크롤 300px 이상이면 표시, 누르면 맨 위로 이동 |
| 다크 모드 | 버튼으로 전환, localStorage에 저장해 새로고침 후에도 유지 |
| 스크롤 애니메이션 | IntersectionObserver로 구역이 20% 보이면 나타남 |
| 문의 폼 검사 | 빈 칸, 이메일 형식 검사, 칸 아래 에러 문구, 성공 문구 |
| GitHub 프로젝트 | GitHub API로 저장소를 카드로 표시 (로딩·성공·에러·빈 상태) |

## 기준값

| 항목 | 값 |
|---|---|
| 맨 위로 버튼 표시 | 스크롤 300px 이상 |
| 헤더 배경 변경 | 스크롤 60px 이상 |
| 스크롤 애니메이션 threshold | 0.2 (20%) |

## 상태 → 화면 흐름

모든 기능은 **이벤트 → 상태 변경 → 화면 업데이트** 순서로 움직입니다.

1. **다크 모드**: 버튼 클릭 → `theme` 값 변경 + localStorage 저장 → `renderTheme()`이 `data-theme`과 버튼 글자 변경
2. **GitHub 프로젝트**: 요청 시작·성공·실패 → `projectState.status` 변경 → `renderProjects()`가 4가지 화면 중 하나를 그림
3. **문의 폼**: 입력·제출 → 칸마다 에러 문구 계산 → 에러 문구와 빨간 테두리(`invalid`) 표시
## 설계 이유 (왜 이렇게 만들었나)

### 시맨틱 태그를 쓴 이유
- `div`만 쓰면 어디가 메뉴이고 어디가 본문인지 코드만 보고 알 수 없습니다.
- `header`(맨 위 띠), `nav`(메뉴), `main`(본문, 한 번만), `section`(주제 하나인 구역), `article`(따로 떼어도 말이 되는 프로젝트 카드), `footer`(바닥글)처럼 **이름만 봐도 역할이 보이는 태그**를 골랐습니다.
- 그래서 화면 낭독기(눈이 불편한 사람이 쓰는 프로그램)와 검색 엔진이 페이지 구조를 이해하기 쉽고, 다른 사람이 코드를 읽기도 쉽습니다.
- 프로젝트 카드를 `article`로 만든 이유: 카드 하나만 따로 떼어 다른 곳에 옮겨도 그 자체로 뜻이 통하는 내용이기 때문입니다.

### Flexbox와 Grid를 나눠 쓴 이유
- **Flexbox는 한 방향(가로 한 줄)** 정렬에 강합니다. 그래서 로고는 왼쪽, 메뉴는 오른쪽에 두는 헤더(`justify-content: space-between`)와 기술 태그 목록에 썼습니다.
- **Grid는 가로·세로 칸을 동시에** 나눌 때 강합니다. 그래서 프로젝트 카드 목록에 썼습니다.
- `repeat(auto-fit, minmax(260px, 1fr))`를 쓰면 미디어 쿼리 없이도 화면 폭에 따라 카드가 1열 → 2열 → 3열로 자동으로 바뀝니다.

### 모바일 퍼스트로 만든 이유
- `meta viewport`로 휴대폰 화면 폭을 실제 기기 폭에 맞추고, 기본 CSS는 **가장 작은 화면 기준**으로 작성했습니다.
- 그 위에 `@media (min-width: 768px)`, `@media (min-width: 1024px)`로 **넓은 화면일 때만 규칙을 덧붙이는 점진적 확장** 방식입니다.
- 휴대폰은 화면이 작고 성능·데이터가 제한적이라, 기본 스타일을 가볍게 두고 큰 화면에만 추가 규칙을 읽게 하는 편이 효율적입니다.
- 작은 화면에서 꼭 필요한 내용부터 정하게 되어 레이아웃이 단순해지고, 넓은 화면은 덧붙이기만 하면 되어 관리가 쉽습니다.

### addEventListener를 쓴 이유
- HTML의 `onclick=""` 대신 JS에서 `addEventListener`를 써서 **HTML(내용)과 JS(동작)를 분리**했습니다. HTML 파일을 건드리지 않고 동작만 고칠 수 있습니다.
- 한 요소에 여러 이벤트를 붙일 수 있고, `event.preventDefault()`로 링크 순간이동이나 폼 새로고침 같은 기본 동작을 막을 수 있습니다.
- **이벤트 위임**: "다시 시도" 버튼은 에러가 났을 때 나중에 만들어지는 버튼이라, 처음 실행할 때는 없어서 이벤트를 직접 붙일 수 없습니다. 그래서 항상 있는 부모(`.project-list`)에 클릭 이벤트를 한 번만 걸고, 누른 것이 `retry-btn`인지 확인합니다. 화면을 다시 그려도 이벤트가 사라지지 않습니다.

### 상태(state) 하나로 관리한 이유
- 프로젝트 영역은 `projectState = { status, repos }` **한 곳에서만** 상태를 기억합니다 (중앙화).
- 상태는 `setProjectState()`로만 바꾸고, 바꾸면 항상 `renderProjects()`가 화면을 **처음부터 다시 그립니다** (재렌더).
- 그래서 "지금 status가 무엇이면 화면은 이것"이 항상 정해져 있어, 로딩 글자와 카드가 동시에 보이는 식의 꼬임이 생기지 않습니다 (예측 가능성). 버그가 나도 상태 값만 보면 원인을 찾기 쉽습니다.
- 다크 모드(`theme` → `renderTheme()`)와 폼 검사(`rules` → `checkField()`)도 같은 원리로 만들었습니다.

### API 상태가 정해지는 조건
- **로딩**: 요청을 시작할 때
- **성공**: 응답이 정상(`response.ok`)이고 포크가 아닌 저장소가 1개 이상일 때 (`filter`로 포크를 빼고 → `map`으로 카드로 바꿈)
- **빈 상태**: 응답은 정상인데 저장소가 0개일 때
- **에러**: 인터넷 끊김, 없는 아이디(404), 요청 횟수 초과(403) 등으로 실패했을 때 → "다시 시도" 버튼 표시

### 폼 검사 방식
- 입력할 때(`input` 이벤트): 지금 고치는 칸만 바로 다시 검사해서 에러 문구를 지웁니다.
- 제출할 때(`submit` 이벤트): 세 칸을 모두 검사(`map`)하고, 전부 통과(`every`)했을 때만 성공 문구를 보여 줍니다.
## 디자인

- 배경: 소프트 레몬 `#f3edc9`
- 대표색: 더스티 민트 `#437a74` (다크 모드 `#8fb8b0`)
- 한국어 단어가 중간에 끊기지 않도록 `word-break: keep-all` 적용

## 스크린샷

### 만드는 과정
폴더 구조를 먼저 만들고, HTML만으로 내용과 구조를 짠 다음 CSS로 꾸미고 JS로 기능을 더했습니다.

![폴더 구조](docs/screenshots/01_folder_structure.png)
![CSS 적용 전 HTML만 있는 화면](docs/screenshots/02_html_only.png)

### 데스크톱
![데스크톱 화면](docs/screenshots/03_css_desktop.png)

### 모바일 (메뉴 열림)
![모바일 메뉴](docs/screenshots/05_mobile_menu.png)

### 다크 모드
![다크 모드](docs/screenshots/04_dark_mode.png)

### 문의 폼
![폼 에러](docs/screenshots/06_form_error.png)
![폼 성공](docs/screenshots/07_form_success.png)

### GitHub 프로젝트 (성공 · 로딩 · 에러)
![API 성공](docs/screenshots/08_api_success.png)
![API 로딩](docs/screenshots/09_api_loading.png)
![API 에러](docs/screenshots/10_api_error.png)

## 실행 방법

1. 저장소를 내려받습니다.
2. VS Code에서 폴더를 열고 `index.html`을 **Open with Live Server**로 엽니다.

## 참고

- 과정에서 제공한 따라하기 가이드를 바탕으로, 내용·색상·한국어 줄바꿈·다크 모드 버튼 대비 등을 직접 바꿨습니다.
- GitHub API는 로그인 없이 1시간에 60번까지 요청할 수 있어, 너무 자주 새로고침하면 에러 화면이 나올 수 있습니다.
