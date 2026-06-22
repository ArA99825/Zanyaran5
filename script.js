document.addEventListener('DOMContentLoaded', () => {

  // ==============================
  // Accordion
  // ==============================
  const accBtns = document.querySelectorAll('.accordion-button');

  accBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const container = btn.parentElement;

      // Toggle باز/بسته شدن خود دکمه
      container.classList.toggle('accordion-active');

      // اگر بخواهیم فقط یک بخش باز باشد، بخش‌های دیگر را ببند
      accBtns.forEach(otherBtn => {
        if (otherBtn !== btn) {
          otherBtn.parentElement.classList.remove('accordion-active');
        }
      });
    });
  });

  // ==============================
  // منوی همبرگر برای موبایل
  // ==============================
  const menuToggle = document.getElementById('menuToggle');
  const navLinks = document.getElementById('navLinks');

  if (menuToggle && navLinks) {
    menuToggle.addEventListener('click', () => {
      navLinks.classList.toggle('open');

      if (navLinks.classList.contains('open')) {
        menuToggle.textContent = '✕ بستن';
      } else {
        menuToggle.textContent = '☰ منو';
      }
    });

    // بستن منو بعد از کلیک روی لینک
    navLinks.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('open');
        menuToggle.textContent = '☰ منو';
      });
    });
  }

});
