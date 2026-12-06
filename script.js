// স্ক্রল করলে সেকশনগুলো ধীরে ধীরে দেখা যাবে
const items = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window) {
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) {
        e.target.classList.add('show');
        io.unobserve(e.target);
      }
    });
  }, { threshold: 0.15 });
  items.forEach((el) => io.observe(el));
} else {
  items.forEach((el) => el.classList.add('show'));
}

// ফুটারে বর্তমান বছর
document.getElementById('year').textContent = new Date().getFullYear();
