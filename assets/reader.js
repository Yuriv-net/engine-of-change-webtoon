const toggleBtn = document.getElementById('toggleLettering');
if (toggleBtn) {
  toggleBtn.addEventListener('click', () => {
    const clean = document.body.classList.toggle('clean-art');
    toggleBtn.textContent = clean ? 'Show Text' : 'Hide Text';
  });
}
const modal = document.getElementById('castModal');
const openBtn = document.getElementById('openCast');
const closeBtn = document.getElementById('closeCast');
if (modal && openBtn && closeBtn) {
  openBtn.addEventListener('click', () => modal.classList.add('open'));
  closeBtn.addEventListener('click', () => modal.classList.remove('open'));
  modal.addEventListener('click', (e) => { if (e.target === modal) modal.classList.remove('open'); });
}
const bar = document.getElementById('progressBar');
if (bar) {
  window.addEventListener('scroll', () => {
    const h = document.documentElement.scrollHeight - window.innerHeight;
    bar.style.width = (h > 0 ? Math.min(100, (window.scrollY / h) * 100) : 0) + '%';
  }, { passive: true });
}
