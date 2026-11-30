const toggle = document.querySelector('.nav-toggle');
const nav = document.querySelector('.nav');
toggle.addEventListener('click', () => {
  const isOpen = nav.classList.toggle('open');
  toggle.setAttribute('aria-expanded', String(isOpen));
});
nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('open');
  toggle.setAttribute('aria-expanded', 'false');
}));
document.querySelectorAll('.heart').forEach(button => button.addEventListener('click', () => {
  button.classList.toggle('active');
  button.textContent = button.classList.contains('active') ? '♥' : '♡';
}));
document.querySelectorAll('.carousel-wrap').forEach(wrap => {
  const track = wrap.querySelector('.product-track');
  wrap.querySelector('.prev').addEventListener('click', () => track.scrollBy({left: -track.clientWidth * .75, behavior: 'smooth'}));
  wrap.querySelector('.next').addEventListener('click', () => track.scrollBy({left: track.clientWidth * .75, behavior: 'smooth'}));
});
document.querySelector('.subscribe').addEventListener('submit', event => {
  event.preventDefault();
  document.querySelector('.message').textContent = 'Thank you for subscribing!';
  event.target.reset();
});
