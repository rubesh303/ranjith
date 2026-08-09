const cover = document.getElementById('cover');
const bookCover = document.getElementById('bookCover');
const openBtn = document.getElementById('openBtn');
const invitation = document.getElementById('invitation');
const topBtn = document.getElementById('topBtn');
const weddingMusic = document.getElementById('weddingMusic');

function revealInitial() {
  document.querySelectorAll('.reveal').forEach((el) => {
    const r = el.getBoundingClientRect();
    if (r.top < window.innerHeight * 0.9) el.classList.add('in');
  });
}

openBtn.addEventListener('click', () => {
  weddingMusic.volume = 0.55;
  weddingMusic.play().catch(() => {});
  bookCover.classList.add('turn');
  invitation.classList.add('visible');
  invitation.setAttribute('aria-hidden', 'false');
  setTimeout(() => {
    cover.classList.add('opened');
    document.body.classList.remove('locked');
    window.scrollTo({ top: 0, behavior: 'instant' });
    revealInitial();
  }, 760);
});

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('in');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.18 });

document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));

topBtn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
