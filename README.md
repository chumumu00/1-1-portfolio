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

## 디자인

- 배경: 소프트 레몬 `#f3edc9`
- 대표색: 더스티 민트 `#437a74` (다크 모드 `#8fb8b0`)
- 한국어 단어가 중간에 끊기지 않도록 `word-break: keep-all` 적용

## 스크린샷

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
