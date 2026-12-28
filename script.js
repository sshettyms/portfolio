document.getElementById('year').textContent = new Date().getFullYear();

const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// Flip the project card
document.querySelectorAll('.flip').forEach(btn => btn.addEventListener('click', () => {
  const on = btn.getAttribute('aria-pressed') !== 'true';
  btn.setAttribute('aria-pressed', on);
  const [front, back] = btn.querySelectorAll('.flip__face');
  front.setAttribute('aria-hidden', on);
  back.setAttribute('aria-hidden', !on);
}));

if (!calm) {
  // Cards slide in as you scroll to them
  const seen = new IntersectionObserver(entries => entries.forEach(e => {
    if (!e.isIntersecting) return;
    e.target.classList.replace('hidden', 'shown');
    seen.unobserve(e.target);
  }), { threshold: 0.15 });
  document.querySelectorAll('.card').forEach(c => { c.classList.add('hidden'); seen.observe(c); });

    // Typewriter effect on the tagline
  const tag = document.querySelector('.tagline');
  const text = tag.textContent;
  tag.style.minHeight = tag.offsetHeight + 'px';
  tag.textContent = '';
  let i = 0;
  setTimeout(() => {
    const type = setInterval(() => {
      tag.textContent = text.slice(0, ++i);
      if (i >= text.length) clearInterval(type);
    }, 45);
  }, 3400);
}
