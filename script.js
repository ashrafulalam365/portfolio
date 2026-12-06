// ===== স্ক্রল রিভিল =====
const items = document.querySelectorAll('.reveal');
document.querySelectorAll('.stagger').forEach((g) => {
  [...g.children].forEach((el, i) => el.style.setProperty('--i', i));
});
if ('IntersectionObserver' in window) {
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add('show'); io.unobserve(e.target); }
    });
  }, { threshold: 0.12 });
  items.forEach((el) => io.observe(el));

  // নেভিগেশনে বর্তমান সেকশন হাইলাইট
  const links = document.querySelectorAll('.nav nav a');
  const spy = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) {
        links.forEach((a) => a.classList.toggle('active', a.getAttribute('href') === '#' + e.target.id));
      }
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  document.querySelectorAll('main section[id]').forEach((s) => spy.observe(s));
} else {
  items.forEach((el) => el.classList.add('show'));
}

// ===== স্ক্রল প্রোগ্রেস বার =====
const bar = document.getElementById('progress');
const onScroll = () => {
  const max = document.documentElement.scrollHeight - innerHeight;
  bar.style.transform = 'scaleX(' + (max > 0 ? scrollY / max : 0) + ')';
};
addEventListener('scroll', onScroll, { passive: true });
onScroll();

// ===== ভেসে ওঠা রক্তের ফোঁটা =====
const drops = document.getElementById('drops');
const count = innerWidth < 760 ? 8 : 14;
for (let i = 0; i < count; i++) {
  const d = document.createElement('i');
  d.style.left = Math.random() * 100 + '%';
  d.style.setProperty('--s', 10 + Math.random() * 22 + 'px');
  d.style.setProperty('--d', 9 + Math.random() * 9 + 's');
  d.style.setProperty('--delay', -Math.random() * 12 + 's');
  drops.appendChild(d);
}

// ===== টাইপিং টেক্সট =====
const typed = document.getElementById('typed');
const words = ['App Developer', 'Blood Map নির্মাতা', 'MBA (Marketing)'];
let w = 0, c = 0, del = false;
function tick() {
  const word = [...words[w]];
  typed.textContent = word.slice(0, c).join('');
  if (!del && c === word.length) { del = true; return setTimeout(tick, 1600); }
  if (del && c === 0) { del = false; w = (w + 1) % words.length; return setTimeout(tick, 350); }
  c += del ? -1 : 1;
  setTimeout(tick, del ? 45 : 90);
}
setTimeout(tick, 2200);

// ===== ডেস্কটপে ছবির 3D টিল্ট =====
const hp = document.querySelector('.hero-photo');
if (matchMedia('(hover:hover) and (pointer:fine)').matches) {
  hp.addEventListener('mousemove', (e) => {
    const r = hp.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
    hp.style.transform = `perspective(700px) rotateY(${x * 14}deg) rotateX(${-y * 14}deg)`;
  });
  hp.addEventListener('mouseleave', () => { hp.style.transform = ''; });
}

// ফুটারে বর্তমান বছর
document.getElementById('year').textContent = new Date().getFullYear();
