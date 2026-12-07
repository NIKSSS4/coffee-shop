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


// Header search: open the search field and jump to the first matching content.
const searchToggle = document.querySelector('.search-toggle');
const searchForm = document.querySelector('.search-form');
const searchInput = searchForm.querySelector('input');
searchToggle.addEventListener('click', () => {
  const isOpen = searchForm.classList.toggle('open');
  searchToggle.setAttribute('aria-expanded', String(isOpen));
  if (isOpen) searchInput.focus();
});
searchForm.addEventListener('submit', event => {
  event.preventDefault();
  const query = searchInput.value.trim().toLowerCase();
  if (!query) return;
  const candidates = [...document.querySelectorAll('main h1, main h2, main h3, main p, main a')];
  const match = candidates.find(element => element.textContent.toLowerCase().includes(query));
  if (match) {
    match.scrollIntoView({behavior: 'smooth', block: 'center'});
    match.classList.add('search-highlight');
    setTimeout(() => match.classList.remove('search-highlight'), 1400);
  } else {
    searchInput.setCustomValidity('No matching content found');
    searchInput.reportValidity();
    searchInput.setCustomValidity('');
  }
});
