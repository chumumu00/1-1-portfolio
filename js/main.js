// ========== 0. 필요한 요소 가져오기 ==========
const root = document.documentElement;
const header = document.querySelector('.header');
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');
const navLinks = document.querySelectorAll('a[href^="#"]');
const themeToggle = document.querySelector('.theme-toggle');
const scrollTopBtn = document.querySelector('.scroll-top');
const revealSections = document.querySelectorAll('.reveal');
const form = document.querySelector('.contact-form');
const successMessage = document.querySelector('.success-message');
const projectList = document.querySelector('.project-list');

// 기준값 (바꾸면 README에도 적기!)
const SCROLL_TOP_POINT = 300; // 이만큼 내려가면 맨 위로 버튼 등장
const NAV_CHANGE_POINT = 60;  // 이만큼 내려가면 헤더 배경 등장
const GITHUB_USER = 'chumumu00';
// ========== 1. 햄버거 메뉴 ==========
hamburger.addEventListener('click', () => {
  navMenu.classList.toggle('active');
});
// ========== 2. 부드러운 스크롤 ==========
navLinks.forEach((link) => {
  link.addEventListener('click', (event) => {
    event.preventDefault();
    const targetId = link.getAttribute('href');
    const target = document.querySelector(targetId);
    target.scrollIntoView({ behavior: 'smooth' });
    navMenu.classList.remove('active');
  });
});
// ========== 3. 스크롤에 따라 바뀌는 것들 ==========
window.addEventListener('scroll', () => {
  const y = window.scrollY;
  scrollTopBtn.classList.toggle('show', y > SCROLL_TOP_POINT);
  header.classList.toggle('scrolled', y > NAV_CHANGE_POINT);
});

scrollTopBtn.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});
// ========== 4. 다크 모드 ==========
let theme = localStorage.getItem('theme') || 'light';

const renderTheme = () => {
  root.dataset.theme = theme;
  themeToggle.textContent = theme === 'dark' ? '라이트 모드' : '다크 모드';
};

renderTheme();

themeToggle.addEventListener('click', () => {
  theme = theme === 'dark' ? 'light' : 'dark'; // ① 상태 바꾸기
  localStorage.setItem('theme', theme);        // ② 저장하기
  renderTheme();                               // ③ 화면 다시 그리기
});
// ========== 5. 스크롤 애니메이션 ==========
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('show');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.2 });

revealSections.forEach((section) => observer.observe(section));
// ========== 6. 폼 유효성 검사 ==========
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// 칸마다 검사 규칙: 문제가 있으면 에러 문구, 없으면 빈 문자열
const rules = {
  name: (value) => (value.trim() === '' ? '이름을 입력해 주세요.' : ''),
  email: (value) => {
    if (value.trim() === '') return '이메일을 입력해 주세요.';
    if (!EMAIL_PATTERN.test(value)) return '이메일 형식이 맞지 않아요. 예) hello@example.com';
    return '';
  },
  message: (value) => (value.trim() === '' ? '메시지를 입력해 주세요.' : ''),
};

const checkField = (input) => {
  const errorText = rules[input.name](input.value);
  const group = input.closest('.form-group');
  group.querySelector('.error-message').textContent = errorText;
  group.classList.toggle('invalid', errorText !== '');
  return errorText === '';
};

// 입력할 때마다 그 칸만 다시 검사
form.addEventListener('input', (event) => {
  checkField(event.target);
  successMessage.textContent = '';
});

form.addEventListener('submit', (event) => {
  event.preventDefault();
  const { name, email, message } = form.elements;
  const results = [name, email, message].map(checkField);
  if (!results.every((ok) => ok)) return;
  successMessage.textContent = `${name.value}님, 메시지가 잘 전송되었어요!`;
  form.reset();
});
// ========== 7. GitHub 프로젝트 불러오기 ==========
// 상태를 projectState 한 곳에서만 관리하고(중앙화), 바꿀 때마다 renderProjects로 다시 그린다(재렌더).
// status 값 하나로 화면이 정해져서 로딩과 카드가 섞이지 않는다(예측 가능성).
let projectState = { status: 'loading', repos: [] };

const setProjectState = (newState) => {
  projectState = { ...projectState, ...newState };
  renderProjects();
};

const createCard = ({ name, description, language, html_url }) => `
  <article class="card">
    <h3>${name}</h3>
    <p>${description ?? '아직 설명이 없어요.'}</p>
    <span class="card-lang">${language ?? '기타'}</span>
    <a href="${html_url}" target="_blank">GitHub에서 보기 →</a>
  </article>
`;
const renderProjects = () => {
  const { status, repos } = projectState;

  if (status === 'loading') {
    projectList.innerHTML = `
      <div class="status">
        <div class="spinner"></div>
        <p>프로젝트를 불러오는 중이에요...</p>
      </div>`;
  } else if (status === 'error') {
    projectList.innerHTML = `
      <div class="status">
        <p>프로젝트를 불러올 수 없습니다.</p>
        <button type="button" class="btn retry-btn">다시 시도</button>
      </div>`;
  } else if (status === 'empty') {
    projectList.innerHTML = `<p class="status">표시할 프로젝트가 없습니다.</p>`;
  } else {
    projectList.innerHTML = repos.map(createCard).join('');
  }
};
const fetchProjects = async () => {
  setProjectState({ status: 'loading' });
  try {
    const url = `https://api.github.com/users/${GITHUB_USER}/repos?sort=updated`;
    const response = await fetch(url);
    if (!response.ok) throw new Error(`요청 실패: ${response.status}`);
    const data = await response.json();
    const repos = data.filter((repo) => !repo.fork);
    setProjectState({ status: repos.length === 0 ? 'empty' : 'success', repos });
  } catch (error) {
    console.error(error);
    setProjectState({ status: 'error' });
  }
};

// 다시 시도 버튼은 에러 때 나중에 생기는 버튼이라 직접 이벤트를 붙일 수 없다.
// 그래서 항상 있는 부모(project-list)에 한 번만 걸고, 누른 게 retry-btn인지 확인한다 (이벤트 위임).
// onclick 대신 addEventListener를 써서 HTML과 JS 동작을 분리한다.
projectList.addEventListener('click', (event) => {
  if (event.target.classList.contains('retry-btn')) {
    fetchProjects();
  }
});

fetchProjects();