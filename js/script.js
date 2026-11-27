// Serge John Dahilig — Portfolio interactivity

document.addEventListener('DOMContentLoaded', () => {
  // ---------- Sticky header shadow ----------
  const header = document.getElementById('siteHeader');
  const onScroll = () => {
    header.classList.toggle('scrolled', window.scrollY > 10);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // ---------- Mobile navigation ----------
  const navToggle = document.getElementById('navToggle');
  const navMenu = document.getElementById('navMenu');

  navToggle.addEventListener('click', () => {
    const isOpen = navMenu.classList.toggle('open');
    navToggle.classList.toggle('open', isOpen);
    navToggle.setAttribute('aria-expanded', String(isOpen));
  });

  // Close menu when a link is clicked
  navMenu.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      navMenu.classList.remove('open');
      navToggle.classList.remove('open');
      navToggle.setAttribute('aria-expanded', 'false');
    });
  });

  // ---------- Scroll-spy: highlight active nav link ----------
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-menu a');

  const spyObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          navLinks.forEach((link) => {
            link.classList.toggle(
              'active',
              link.getAttribute('href') === `#${entry.target.id}`
            );
          });
        }
      });
    },
    { rootMargin: '-40% 0px -55% 0px' }
  );

  sections.forEach((section) => spyObserver.observe(section));

  // ---------- Scroll reveal animations ----------
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  document
    .querySelectorAll(
      '.about-card, .skill-card, .project-card, .education-card, .contact-item, .contact-form, .map-wrapper'
    )
    .forEach((el, index) => {
      el.classList.add('reveal');
      el.style.transitionDelay = `${(index % 4) * 80}ms`;
      revealObserver.observe(el);
    });

  // ---------- Contact form (front-end demo) ----------
  const form = document.getElementById('contactForm');
  const status = document.getElementById('formStatus');

  const setStatus = (message, type) => {
    status.textContent = message;
    status.className = `form-status ${type}`;
  };

  form.addEventListener('submit', (event) => {
    event.preventDefault();

    const name = form.name.value.trim();
    const email = form.email.value.trim();
    const message = form.message.value.trim();
    let valid = true;

    [form.name, form.email, form.message].forEach((field) => {
      field.classList.remove('invalid');
    });

    if (!name) {
      form.name.classList.add('invalid');
      valid = false;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      form.email.classList.add('invalid');
      valid = false;
    }
    if (!message) {
      form.message.classList.add('invalid');
      valid = false;
    }

    if (!valid) {
      setStatus('Please fill in all fields with a valid email address.', 'error');
      return;
    }

    // Demo only — no backend is connected. Opens the visitor's mail client.
    const subject = encodeURIComponent(`Portfolio message from ${name}`);
    const body = encodeURIComponent(`${message}\n\n— ${name} (${email})`);
    window.location.href = `mailto:your.email@example.com?subject=${subject}&body=${body}`;
    setStatus('Opening your email client... (demo form — no backend connected)', 'success');
    form.reset();
  });

  // ---------- Profile photo with SVG fallback ----------
  const profileImg = document.querySelector('#profilePhoto img');
  const profileFigure = document.getElementById('profilePhoto');
  const heroIllustration = document.getElementById('heroIllustration');

  if (profileImg.complete && profileImg.naturalWidth > 0) {
    profileFigure.style.display = 'block';
    heroIllustration.style.display = 'none';
  } else {
    profileImg.addEventListener('load', () => {
      profileFigure.style.display = 'block';
      heroIllustration.style.display = 'none';
    });
    profileImg.addEventListener('error', () => {
      profileFigure.style.display = 'none';
    });
  }

  // ---------- Footer year ----------
  document.getElementById('year').textContent = new Date().getFullYear();
});
