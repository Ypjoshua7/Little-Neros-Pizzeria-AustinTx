const menuBtn = document.getElementById('menuBtn');
const nav = document.getElementById('nav');
const modal = document.getElementById('modal');
const closeBtn = document.getElementById('close');
const orderButtons = document.querySelectorAll('.orderBtn');

menuBtn.addEventListener('click', () => {
  const isOpen = nav.classList.toggle('open');
  menuBtn.setAttribute('aria-expanded', String(isOpen));
});

nav.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    nav.classList.remove('open');
    menuBtn.setAttribute('aria-expanded', 'false');
  });
});

function openModal() {
  modal.classList.add('open');
  document.body.style.overflow = 'hidden';
  modal.querySelector('input').focus();
}

function closeModal() {
  modal.classList.remove('open');
  document.body.style.overflow = '';
  menuBtn.focus();
}

orderButtons.forEach((button) => button.addEventListener('click', openModal));
closeBtn.addEventListener('click', closeModal);

modal.addEventListener('click', (event) => {
  if (event.target === modal) closeModal();
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && modal.classList.contains('open')) closeModal();
});

const form = modal.querySelector('form');
form.addEventListener('submit', (event) => {
  event.preventDefault();
  const data = new FormData(form);
  const phone = String(data.get('phone') || '').replace(/\D/g, '');
  const message = encodeURIComponent(
    `Hi Little Nero's Pizzeria! I'd like to place an order. Name: ${data.get('name') || ''}. Address: ${data.get('address') || ''}. Phone: ${data.get('phone') || ''}.`
  );
  window.location.href = `tel:+19567922971?body=${message}`;
});