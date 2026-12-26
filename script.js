

const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');

menuButton.addEventListener('click', () => {
const open = nav.classList.toggle('open');
menuButton.setAttribute('aria-expanded', String(open));
});

nav.querySelectorAll('a').forEach(a => {
a.addEventListener('click', () => {
nav.classList.remove('open');
menuButton.setAttribute('aria-expanded', 'false');
});
});

// Automatic copyright year
document.getElementById('year').textContent =
new Date().getFullYear();

// Scroll reveal animation
const revealObserver = new IntersectionObserver(entries => {
entries.forEach(entry => {
if (entry.isIntersecting) {
entry.target.classList.add('visible');
revealObserver.unobserve(entry.target);
}
});
}, { threshold: 0.12 });

document.querySelectorAll('.reveal').forEach(el => {
revealObserver.observe(el);
});

// Portfolio filters
const filters = document.querySelectorAll('.filter');
const items = document.querySelectorAll('.gallery-item');

filters.forEach(btn => {
btn.addEventListener('click', () => {
filters.forEach(b => b.classList.remove('active'));
btn.classList.add('active');

const filter = btn.dataset.filter;

items.forEach(item => {
item.hidden = !(
filter === 'all' ||
item.dataset.category === filter
);
});
});
});

// Image lightbox
const lightbox = document.querySelector('.lightbox');
const lightboxImg = lightbox.querySelector('img');

items.forEach(item => {
item.addEventListener('click', () => {
lightboxImg.src = item.dataset.full;
lightboxImg.alt = item.querySelector('img').alt;

lightbox.classList.add('open');
lightbox.setAttribute('aria-hidden', 'false');
});
});

function closeLightbox() {
lightbox.classList.remove('open');
lightbox.setAttribute('aria-hidden', 'true');
lightboxImg.src = '';
}

lightbox.querySelector('button')
.addEventListener('click', closeLightbox);

lightbox.addEventListener('click', e => {
if (e.target === lightbox) {
closeLightbox();
}
});

document.addEventListener('keydown', e => {
if (e.key === 'Escape') {
closeLightbox();
}
});

// Golden cursor glow effect
const glow = document.querySelector('.cursor-glow');

window.addEventListener('pointermove', e => {
glow.style.left = e.clientX + 'px';
glow.style.top = e.clientY + 'px';
}, { passive: true });
