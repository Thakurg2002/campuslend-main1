// Minimal client-side helper
document.addEventListener('DOMContentLoaded', () => {
  const flash = document.querySelector('.flash');
  if (flash) {
    setTimeout(() => { flash.style.display = 'none'; }, 4000);
  }
});
