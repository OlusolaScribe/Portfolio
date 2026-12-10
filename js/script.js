/* ==========================================================
   Portfolio interactivity
   ========================================================== */
document.documentElement.classList.add('js');

/* ---------- Mobile menu ---------- */
const navToggle = document.getElementById('navToggle');
const navMenu = document.getElementById('navMenu');
const setMenu = (open) => {
  navMenu.classList.toggle('open', open);
  navToggle.setAttribute('aria-expanded', String(open));
};
navToggle.addEventListener('click', () => setMenu(!navMenu.classList.contains('open')));
navMenu.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => setMenu(false)));

/* ---------- Toast ---------- */
const toast = document.getElementById('toast');
let toastTimer;
function showToast(message) {
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 2400);
}

/* ---------- Copy email ---------- */
document.getElementById('copyEmail').addEventListener('click', async (e) => {
  const email = e.currentTarget.dataset.email; // change in index.html
  try {
    await navigator.clipboard.writeText(email);
    showToast('Email copied to clipboard');
  } catch {
    showToast('Copy failed. Email: ' + email);
  }
});

/* ---------- Project filtering ---------- */
const filters = document.querySelectorAll('.filter');
const projects = document.querySelectorAll('.project');
const emptyState = document.getElementById('emptyState');
filters.forEach((btn) => {
  btn.addEventListener('click', () => {
    filters.forEach((f) => f.classList.toggle('is-active', f === btn));
    const key = btn.dataset.filter;
    let visible = 0;
    projects.forEach((card) => {
      const match = key === 'all' || card.dataset.category.split(' ').includes(key);
      card.classList.toggle('is-hidden', !match);
      if (match) { visible++; card.classList.add('visible'); }
    });
    emptyState.hidden = visible > 0;
  });
});

/* ---------- Scroll reveal ---------- */
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));

/* ---------- Contact form validation (simulated submit) ---------- */
const form = document.getElementById('contactForm');
const success = document.getElementById('formSuccess');
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validateField(input) {
  const value = input.value.trim();
  let msg = '';
  if (!value) msg = 'This field is required.';
  else if (input.name === 'email' && !emailPattern.test(value)) msg = 'Enter a valid email address.';
  else if (input.name === 'message' && value.length < 10) msg = 'Message should be at least 10 characters.';
  input.closest('.field').classList.toggle('has-error', Boolean(msg));
  form.querySelector(`.error[data-for="${input.name}"]`).textContent = msg;
  return !msg;
}

form.querySelectorAll('input, select, textarea').forEach((input) => {
  input.addEventListener('blur', () => validateField(input));
  input.addEventListener('input', () => input.closest('.field').classList.contains('has-error') && validateField(input));
});

form.addEventListener('submit', (e) => {
  e.preventDefault();
  const valid = [...form.querySelectorAll('input, select, textarea')].map(validateField).every(Boolean);
  if (!valid) { success.hidden = true; return; }
  // TODO: replace with a real request (fetch to your backend, Formspree, etc.)
  success.hidden = false;
  form.reset();
  showToast('Message sent');
});

/* ---------- Skill proficiency toggle ---------- */
const levelSwitch = document.getElementById('levelSwitch');
const skillsWrap = document.getElementById('skillsWrap');
if (levelSwitch && skillsWrap) {
  levelSwitch.addEventListener('click', () => {
    const on = levelSwitch.getAttribute('aria-checked') !== 'true';
    levelSwitch.setAttribute('aria-checked', String(on));
    skillsWrap.classList.toggle('show-levels', on);
  });
}

/* ---------- Footer year ---------- */
document.getElementById('year').textContent = new Date().getFullYear();
