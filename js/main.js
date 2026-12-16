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