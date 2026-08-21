document.addEventListener('DOMContentLoaded', () => {
  setFooterYear();
  initTheme();
  initNavScroll();
  initMobileNav();
  initActiveNavLink();
  initTypedRole();
  initScrollReveal();
  initStatCounters();
  initEmailCopy();
  initContactForm();
});

function setFooterYear() {
  document.getElementById('year').textContent = new Date().getFullYear();
}

function initTheme() {
  const toggle = document.getElementById('themeToggle');
  const sun = document.getElementById('iconSun');
  const moon = document.getElementById('iconMoon');
  const saved = localStorage.getItem('np-theme');
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;

  applyTheme(saved ? saved === 'dark' : prefersDark);

  toggle.addEventListener('click', () => {
    const isDark = document.documentElement.classList.contains('dark');
    applyTheme(!isDark);
    localStorage.setItem('np-theme', !isDark ? 'dark' : 'light');
  });

  function applyTheme(dark) {
    document.documentElement.classList.toggle('dark', dark);
    sun.classList.toggle('hidden', dark);
    moon.classList.toggle('hidden', !dark);
  }
}

function initNavScroll() {
  const nav = document.getElementById('nav');
  const onScroll = () => nav.classList.toggle('scrolled', window.scrollY > 12);
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });
}

function initMobileNav() {
  const toggleBtn = document.getElementById('navToggle');
  const menu = document.getElementById('mobileMenu');

  toggleBtn.addEventListener('click', () => {
    menu.classList.toggle('hidden');
    const open = !menu.classList.contains('hidden');
    toggleBtn.classList.toggle('open', open);
    toggleBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
  });

  menu.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      menu.classList.add('hidden');
      toggleBtn.classList.remove('open');
      toggleBtn.setAttribute('aria-expanded', 'false');
    });
  });
}

function initActiveNavLink() {
  const sections = document.querySelectorAll('main section[id]');
  const navLinks = document.querySelectorAll('[data-nav]');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const id = entry.target.getAttribute('id');
      navLinks.forEach((link) => {
        const active = link.getAttribute('href') === `#${id}`;
        link.classList.toggle('text-brand-600', active);
        link.classList.toggle('dark:text-brand-400', active);
      });
    });
  }, { rootMargin: '-45% 0px -50% 0px' });

  sections.forEach((section) => observer.observe(section));
}

function initTypedRole() {
  const el = document.getElementById('typedRole');
  const roles = ['Full-Stack Developer', 'MERN Stack Engineer', 'Competitive Programmer', 'Problem Solver'];
  let roleIndex = 0;
  let charIndex = 0;
  let deleting = false;

  function tick() {
    const current = roles[roleIndex];

    if (!deleting) {
      charIndex++;
      el.textContent = current.slice(0, charIndex);
      if (charIndex === current.length) {
        deleting = true;
        setTimeout(tick, 1600);
        return;
      }
    } else {
      charIndex--;
      el.textContent = current.slice(0, charIndex);
      if (charIndex === 0) {
        deleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
      }
    }

    setTimeout(tick, deleting ? 35 : 55);
  }

  tick();
}

function initScrollReveal() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });

  document.querySelectorAll('.reveal').forEach((item) => observer.observe(item));
}

function initStatCounters() {
  const counters = document.querySelectorAll('[data-count]');

  function animateCount(el) {
    const target = parseInt(el.getAttribute('data-count'), 10);
    const duration = 1200;
    const start = performance.now();

    function step(now) {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = Math.round(eased * target).toLocaleString();
      if (progress < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        animateCount(entry.target);
      } else {
        entry.target.textContent = '0';
      }
    });
  }, { threshold: 0.5 });

  counters.forEach((counter) => observer.observe(counter));
}

function initEmailCopy() {
  const row = document.getElementById('emailRow');
  const hint = document.getElementById('copyHint');

  row.addEventListener('click', (e) => {
    e.preventDefault();
    navigator.clipboard.writeText('nammikaparthiv@gmail.com').then(() => {
      const original = hint.textContent;
      hint.textContent = 'copied!';
      setTimeout(() => (hint.textContent = original), 1500);
    });
  });
}

function initContactForm() {
  const form = document.getElementById('contactForm');

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = form.name.value.trim();
    const email = form.email.value.trim();
    const message = form.message.value.trim();
    if (!name || !email || !message) return;

    const subject = encodeURIComponent(`Portfolio contact from ${name}`);
    const body = encodeURIComponent(`${message}\n\n— ${name} (${email})`);
    window.location.href = `mailto:nammikaparthiv@gmail.com?subject=${subject}&body=${body}`;
  });
}