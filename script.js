// Мобильное меню
const burger = document.querySelector('.burger');
const menu = document.getElementById('menu');

burger.addEventListener('click', () => {
  const open = menu.classList.toggle('open');
  burger.setAttribute('aria-expanded', open);
});

// Плавная прокрутка к разделам (резервный вариант к CSS scroll-behavior)
document.querySelectorAll('nav a[href^="#"]').forEach(link => {
  link.addEventListener('click', e => {
    const target = document.querySelector(link.getAttribute('href'));
    if (!target) return;
    e.preventDefault();
    const offset = document.querySelector('.header').offsetHeight;
    const top = target.getBoundingClientRect().top + window.scrollY - offset;
    window.scrollTo({ top, behavior: 'smooth' });
    menu.classList.remove('open');
    burger.setAttribute('aria-expanded', 'false');
  });
});

// Подсветка активного раздела в меню
const links = [...document.querySelectorAll('.nav a')];
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      links.forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#' + entry.target.id));
    }
  });
}, { rootMargin: '-40% 0px -55% 0px' });
document.querySelectorAll('main section[id]').forEach(s => observer.observe(s));

// Если личного фото ещё нет, показываем заглушку
const photo = document.getElementById('myPhoto');
const placeholder = document.getElementById('photoPlaceholder');
photo.addEventListener('error', () => {
  photo.hidden = true;
  placeholder.hidden = false;
});

// Форма обратной связи с валидацией
const form = document.getElementById('feedbackForm');
const ok = document.getElementById('formOk');

function setError(field, text) {
  form.querySelector(`.error[data-for="${field.id}"]`).textContent = text;
  field.classList.toggle('invalid', Boolean(text));
}

form.addEventListener('submit', e => {
  e.preventDefault();
  ok.hidden = true;
  let valid = true;

  const name = form.elements.name;
  const email = form.elements.email;
  const message = form.elements.message;

  if (name.value.trim() === '') { setError(name, 'Введите имя'); valid = false; }
  else setError(name, '');

  const mail = email.value.trim();
  if (!mail.includes('@') || mail.startsWith('@') || mail.endsWith('@')) {
    setError(email, 'Введите email с символом @, например name@mail.ru'); valid = false;
  } else setError(email, '');

  if (message.value.trim().length < 5) { setError(message, 'Напишите сообщение, минимум 5 символов'); valid = false; }
  else setError(message, '');

  if (valid) {
    ok.hidden = false;
    form.reset();
  }
});
