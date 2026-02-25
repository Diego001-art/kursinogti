/* =====================================================
   NAIL PRO ACADEMY — Main JavaScript
   ===================================================== */

document.addEventListener('DOMContentLoaded', () => {

  /* ---- Header scroll effect ---- */
  const header = document.querySelector('.header');
  if (header) {
    window.addEventListener('scroll', () => {
      header.classList.toggle('scrolled', window.scrollY > 60);
    });
  }

  /* ---- Mobile Menu ---- */
  const burger = document.querySelector('.burger');
  const mobileMenu = document.querySelector('.mobile-menu');
  const mobileClose = document.querySelector('.mobile-close');

  function openMenu() {
    mobileMenu?.classList.add('open');
    document.body.style.overflow = 'hidden';
  }
  function closeMenu() {
    mobileMenu?.classList.remove('open');
    document.body.style.overflow = '';
  }
  burger?.addEventListener('click', openMenu);
  mobileClose?.addEventListener('click', closeMenu);
  mobileMenu?.addEventListener('click', (e) => {
    if (e.target === mobileMenu) closeMenu();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeMenu();
  });

  /* ---- Active Nav Link ---- */
  const currentPath = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-link, .mobile-menu .nav-link').forEach(link => {
    const href = link.getAttribute('href');
    if (href === currentPath || (currentPath === '' && href === 'index.html')) {
      link.classList.add('active');
    }
  });

  /* ---- Smooth scroll ---- */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      const id = anchor.getAttribute('href');
      const target = document.querySelector(id);
      if (target) {
        e.preventDefault();
        closeMenu();
        const offset = 80;
        window.scrollTo({ top: target.offsetTop - offset, behavior: 'smooth' });
      }
    });
  });

  /* ---- FAQ Accordion ---- */
  document.querySelectorAll('.faq-question').forEach(btn => {
    btn.addEventListener('click', () => {
      const answer = btn.nextElementSibling;
      const isOpen = btn.classList.contains('active');
      // Close all
      document.querySelectorAll('.faq-question').forEach(q => {
        q.classList.remove('active');
        if (q.nextElementSibling) q.nextElementSibling.classList.remove('open');
      });
      // Toggle
      if (!isOpen) {
        btn.classList.add('active');
        if (answer) answer.classList.add('open');
      }
    });
  });

  /* ---- Program Accordion ---- */
  document.querySelectorAll('.program-toggle').forEach(btn => {
    btn.addEventListener('click', () => {
      const body = btn.nextElementSibling;
      const isOpen = btn.classList.contains('active');
      document.querySelectorAll('.program-toggle').forEach(h => {
        h.classList.remove('active');
        if (h.nextElementSibling) h.nextElementSibling.classList.remove('open');
      });
      if (!isOpen) {
        btn.classList.add('active');
        if (body) body.classList.add('open');
      }
    });
  });

  /* ---- Tabs ---- */
  document.querySelectorAll('[data-tabs]').forEach(container => {
    container.querySelectorAll('.tab-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const target = btn.dataset.tab;
        container.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
        container.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active'));
        btn.classList.add('active');
        const content = container.querySelector(`[data-content="${target}"]`);
        if (content) content.classList.add('active');
      });
    });
  });

  /* ---- Scroll Animations (IntersectionObserver) ---- */
  const fadeObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        fadeObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  document.querySelectorAll('.fade-up').forEach(el => fadeObserver.observe(el));

  /* ---- Counter Animation ---- */
  function animateCount(el) {
    const raw = el.textContent.replace(/[^\d]/g, '');
    const suffix = el.dataset.suffix || '';
    const target = parseInt(raw);
    if (isNaN(target)) return;
    const duration = 1800;
    const startTime = performance.now();
    function update(now) {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.floor(eased * target);
      el.textContent = current.toLocaleString('ru') + suffix;
      if (progress < 1) requestAnimationFrame(update);
      else el.textContent = target.toLocaleString('ru') + suffix;
    }
    requestAnimationFrame(update);
  }
  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCount(entry.target);
        counterObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });
  document.querySelectorAll('[data-counter]').forEach(el => counterObserver.observe(el));

  /* ---- Form Submission ---- */
  document.querySelectorAll('.contact-form').forEach(form => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const btn = form.querySelector('[type="submit"]');
      const originalText = btn.textContent;
      const originalBg = btn.style.background;
      btn.textContent = 'Отправляем...';
      btn.disabled = true;
      // Simulate send (replace with actual API call)
      setTimeout(() => {
        const successEl = form.closest('.form-wrapper')?.querySelector('.form-success') ||
                          form.parentElement?.querySelector('.form-success');
        if (successEl) {
          form.style.display = 'none';
          successEl.classList.add('show');
        } else {
          btn.textContent = '✅ Заявка отправлена!';
          btn.style.background = '#2ECC71';
          setTimeout(() => {
            btn.textContent = originalText;
            btn.style.background = originalBg;
            btn.disabled = false;
            form.reset();
          }, 4000);
        }
      }, 1500);
    });
  });

  /* ---- Phone mask ---- */
  document.querySelectorAll('input[type="tel"]').forEach(input => {
    input.addEventListener('input', (e) => {
      let val = e.target.value.replace(/\D/g, '');
      if (val.startsWith('8')) val = '7' + val.slice(1);
      if (val.startsWith('7')) {
        let formatted = '+7';
        if (val.length > 1) formatted += ' (' + val.slice(1, 4);
        if (val.length >= 4) formatted += ') ' + val.slice(4, 7);
        if (val.length >= 7) formatted += '-' + val.slice(7, 9);
        if (val.length >= 9) formatted += '-' + val.slice(9, 11);
        e.target.value = formatted;
      }
    });
  });

  /* ---- Promo strip close ---- */
  document.querySelector('.promo-strip-close')?.addEventListener('click', function() {
    this.closest('.promo-strip')?.remove();
  });

});
