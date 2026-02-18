/* ============================================
   Бауыржан Бектемиров — Portfolio JavaScript
   ============================================ */

// ============ CUSTOM CURSOR ============
const cursor = document.getElementById('cursor');
const trail = document.getElementById('cursorTrail');
let mx = 0, my = 0, tx = 0, ty = 0;

document.addEventListener('mousemove', e => {
  mx = e.clientX;
  my = e.clientY;
  cursor.style.left = mx - 6 + 'px';
  cursor.style.top  = my - 6 + 'px';
});

function animTrail() {
  tx += (mx - tx) * 0.12;
  ty += (my - ty) * 0.12;
  trail.style.left = tx - 16 + 'px';
  trail.style.top  = ty - 16 + 'px';
  requestAnimationFrame(animTrail);
}
animTrail();

document.querySelectorAll('a, button, .project-card, .skill-card').forEach(el => {
  el.addEventListener('mouseenter', () => cursor.style.transform = 'scale(2.5)');
  el.addEventListener('mouseleave', () => cursor.style.transform = 'scale(1)');
});


// ============ SCROLL REVEAL ============
const reveals = document.querySelectorAll('.reveal');
const revealObserver = new IntersectionObserver(entries => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      setTimeout(() => entry.target.classList.add('visible'), i * 80);
    }
  });
}, { threshold: 0.1 });

reveals.forEach(r => revealObserver.observe(r));


// ============ SKILL BAR ANIMATION ============
document.querySelectorAll('.skill-card').forEach(card => {
  const fill = card.querySelector('.skill-fill');
  if (!fill) return;

  const obs = new IntersectionObserver(entries => {
    if (entries[0].isIntersecting) {
      setTimeout(() => {
        fill.style.width = (card.dataset.fill || 0) + '%';
      }, 300);
      obs.unobserve(card);
    }
  }, { threshold: 0.3 });

  obs.observe(card);
});


// ============ NAV ACTIVE HIGHLIGHT ============
const sections  = document.querySelectorAll('section[id]');
const navLinks  = document.querySelectorAll('nav a');

window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(s => {
    if (window.scrollY >= s.offsetTop - 200) current = s.id;
  });
  navLinks.forEach(a => {
    const href = a.getAttribute('href');
    a.style.color = (href === '#' + current) ? 'var(--accent)' : '';
  });
});


// ============ TYPING TEXT ANIMATION ============
const typingEl = document.getElementById('typingText');

const phrases = {
  ru: ['Fullstack разработчик', 'Создаю сайты и игры', 'Ищу стажировку 🚀', 'Изучаю Python и C++'],
  en: ['Fullstack Developer', 'Building websites & games', 'Looking for internship 🚀', 'Learning Python & C++'],
  kz: ['Fullstack әзірлеуші', 'Сайттар мен ойындар жасаймын', 'Тағылымдама іздеймін 🚀', 'Python және C++ үйренемін'],
};

let phraseIndex  = 0;
let charIndex    = 0;
let isDeleting   = false;
let currentLang  = 'ru';

function type() {
  if (!typingEl) return;

  const currentPhrases = phrases[currentLang];
  const currentPhrase  = currentPhrases[phraseIndex];

  if (isDeleting) {
    typingEl.textContent = currentPhrase.substring(0, charIndex - 1);
    charIndex--;
  } else {
    typingEl.textContent = currentPhrase.substring(0, charIndex + 1);
    charIndex++;
  }

  let speed = isDeleting ? 50 : 90;

  if (!isDeleting && charIndex === currentPhrase.length) {
    speed = 2000; // пауза в конце фразы
    isDeleting = true;
  } else if (isDeleting && charIndex === 0) {
    isDeleting = false;
    phraseIndex = (phraseIndex + 1) % currentPhrases.length;
    speed = 300;
  }

  setTimeout(type, speed);
}

type();


// ============ LANGUAGE SWITCHER ============
const translations = {
  ru: {
    navAbout:    'О себе',
    navSkills:   'Навыки',
    navProjects: 'Проекты',
    navContact:  'Контакты',
    heroTag:     '⚡ Ищу стажировку · Павлодар, Казахстан',
    heroSub:     'Fullstack разработчик · Студент · Создаю сайты, веб-приложения и игры.',
    statLabel1:  'Проекта',
    statLabel2:  'Технологии',
    statLabel3:  'Желания учиться',
    aboutLabel:  '// 01 — О себе',
    aboutTitle:  'Кто я такой',
    skillsLabel: '// 02 — Навыки',
    skillsTitle: 'Мои технологии',
    projLabel:   '// 03 — Проекты',
    projTitle:   'Что я создал',
    contLabel:   '// 04 — Контакты',
    contTitle:   'Свяжитесь со мной',
    contDesc:    'Ищу стажировку или возможность для сотрудничества. Готов учиться и работать в команде!',
    formTitle:   'Написать мне',
    formName:    'Ваше имя',
    formEmail:   'Email',
    formMsg:     'Сообщение',
    formBtn:     'Отправить →',
    formOk:      '✅ Спасибо! Сообщение отправлено.',
    visitLabel:  '👁 Посетителей сегодня:',
  },
  en: {
    navAbout:    'About',
    navSkills:   'Skills',
    navProjects: 'Projects',
    navContact:  'Contact',
    heroTag:     '⚡ Looking for internship · Pavlodar, Kazakhstan',
    heroSub:     'Fullstack Developer · Student · Building websites, apps and games.',
    statLabel1:  'Projects',
    statLabel2:  'Technologies',
    statLabel3:  'Will to learn',
    aboutLabel:  '// 01 — About me',
    aboutTitle:  'Who I am',
    skillsLabel: '// 02 — Skills',
    skillsTitle: 'My Technologies',
    projLabel:   '// 03 — Projects',
    projTitle:   'What I built',
    contLabel:   '// 04 — Contact',
    contTitle:   'Get in touch',
    contDesc:    'Looking for an internship or collaboration. Ready to learn and work in a team!',
    formTitle:   'Write to me',
    formName:    'Your name',
    formEmail:   'Email',
    formMsg:     'Message',
    formBtn:     'Send →',
    formOk:      '✅ Thank you! Message sent.',
    visitLabel:  '👁 Visitors today:',
  },
  kz: {
    navAbout:    'Мен туралы',
    navSkills:   'Дағдылар',
    navProjects: 'Жобалар',
    navContact:  'Байланыс',
    heroTag:     '⚡ Тағылымдама іздеймін · Павлодар, Қазақстан',
    heroSub:     'Fullstack әзірлеуші · Студент · Сайттар, қосымшалар және ойындар жасаймын.',
    statLabel1:  'Жоба',
    statLabel2:  'Технология',
    statLabel3:  'Үйренгім келеді',
    aboutLabel:  '// 01 — Мен туралы',
    aboutTitle:  'Мен кіммін',
    skillsLabel: '// 02 — Дағдылар',
    skillsTitle: 'Менің технологияларым',
    projLabel:   '// 03 — Жобалар',
    projTitle:   'Мен жасағандар',
    contLabel:   '// 04 — Байланыс',
    contTitle:   'Маған хабарласыңыз',
    contDesc:    'Тағылымдама немесе ынтымақтастық мүмкіндігін іздеймін. Топта жұмыс жасауға дайынмын!',
    formTitle:   'Маған жазыңыз',
    formName:    'Атыңыз',
    formEmail:   'Email',
    formMsg:     'Хабарлама',
    formBtn:     'Жіберу →',
    formOk:      '✅ Рахмет! Хабарлама жіберілді.',
    visitLabel:  '👁 Бүгінгі келушілер:',
  },
};

function applyLang(lang) {
  currentLang = lang;
  phraseIndex = 0;
  charIndex   = 0;
  isDeleting  = false;

  const t = translations[lang];

  // Nav
  const navItems = document.querySelectorAll('nav ul li a');
  if (navItems[0]) navItems[0].textContent = t.navAbout;
  if (navItems[1]) navItems[1].textContent = t.navSkills;
  if (navItems[2]) navItems[2].textContent = t.navProjects;
  if (navItems[3]) navItems[3].textContent = t.navContact;

  // Hero
  const heroTagEl = document.querySelector('.hero-tag');
  if (heroTagEl) {
    // Keep the dot span
    const dot = heroTagEl.querySelector('.hero-dot');
    heroTagEl.textContent = '';
    if (dot) heroTagEl.appendChild(dot);
    heroTagEl.append(' ' + t.heroTag);
  }

  const heroSubEl = document.querySelector('.hero-sub');
  if (heroSubEl) heroSubEl.textContent = t.heroSub;

  // Stat labels
  const statLabels = document.querySelectorAll('.stat-label');
  if (statLabels[0]) statLabels[0].textContent = t.statLabel1;
  if (statLabels[1]) statLabels[1].textContent = t.statLabel2;
  if (statLabels[2]) statLabels[2].textContent = t.statLabel3;

  // Section labels & titles
  const sectionLabels = document.querySelectorAll('.section-label');
  const sectionTitles = document.querySelectorAll('.section-title');
  if (sectionLabels[0]) sectionLabels[0].textContent = t.aboutLabel;
  if (sectionTitles[0]) sectionTitles[0].textContent = t.aboutTitle;
  if (sectionLabels[1]) sectionLabels[1].textContent = t.skillsLabel;
  if (sectionTitles[1]) sectionTitles[1].textContent = t.skillsTitle;
  if (sectionLabels[2]) sectionLabels[2].textContent = t.projLabel;
  if (sectionTitles[2]) sectionTitles[2].textContent = t.projTitle;
  if (sectionLabels[3]) sectionLabels[3].textContent = t.contLabel;
  if (sectionTitles[3]) sectionTitles[3].textContent = t.contTitle;

  const contDescEl = document.querySelector('.contact-desc');
  if (contDescEl) contDescEl.textContent = t.contDesc;

  // Form
  const formTitleEl = document.querySelector('.form-title');
  if (formTitleEl) formTitleEl.textContent = t.formTitle;

  const formNameEl = document.querySelector('#formName');
  if (formNameEl) formNameEl.placeholder = t.formName;

  const formEmailEl = document.querySelector('#formEmail');
  if (formEmailEl) formEmailEl.placeholder = t.formEmail;

  const formMsgEl = document.querySelector('#formMsg');
  if (formMsgEl) formMsgEl.placeholder = t.formMsg;

  const formBtnEl = document.querySelector('.form-btn');
  if (formBtnEl) formBtnEl.textContent = t.formBtn;

  // Visit counter label
  const visitLabelEl = document.querySelector('.visit-label');
  if (visitLabelEl) visitLabelEl.textContent = t.visitLabel;

  // Active button
  document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.lang === lang);
  });
}

document.querySelectorAll('.lang-btn').forEach(btn => {
  btn.addEventListener('click', () => applyLang(btn.dataset.lang));
});


// ============ VISIT COUNTER ============
function updateVisitCounter() {
  const today = new Date().toISOString().slice(0, 10); // YYYY-MM-DD
  const key   = 'visits_' + today;

  let count = parseInt(localStorage.getItem(key) || '0', 10);
  count++;
  localStorage.setItem(key, count);

  const el = document.getElementById('visitCount');
  if (el) {
    // Animate count up
    let current = 0;
    const target  = count;
    const step    = Math.max(1, Math.floor(target / 30));
    const timer   = setInterval(() => {
      current = Math.min(current + step, target);
      el.textContent = current;
      if (current >= target) clearInterval(timer);
    }, 30);
  }
}

updateVisitCounter();


// ============ CONTACT FORM ============
const form = document.getElementById('contactForm');
if (form) {
  form.addEventListener('submit', e => {
    e.preventDefault();
    const btn     = form.querySelector('.form-btn');
    const success = document.getElementById('formSuccess');

    btn.textContent = '...';
    btn.disabled    = true;

    // Имитация отправки (можно подключить EmailJS или Formspree)
    setTimeout(() => {
      form.reset();
      btn.textContent = translations[currentLang].formBtn;
      btn.disabled    = false;
      if (success) {
        success.style.display = 'block';
        success.textContent   = translations[currentLang].formOk;
        setTimeout(() => success.style.display = 'none', 4000);
      }
    }, 1200);
  });
}
