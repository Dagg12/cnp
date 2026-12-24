(() => {
  const toggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.primary-nav');

  const closeMenu = () => {
    nav.classList.remove('open');
    toggle.setAttribute('aria-expanded', 'false');
    toggle.setAttribute('aria-label', 'Open navigation');
  };

  toggle.addEventListener('click', () => {
    const isOpen = toggle.getAttribute('aria-expanded') === 'true';
    toggle.setAttribute('aria-expanded', String(!isOpen));
    toggle.setAttribute('aria-label', isOpen ? 'Open navigation' : 'Close navigation');
    nav.classList.toggle('open', !isOpen);
  });

  nav.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape') closeMenu();
  });
  document.addEventListener('click', event => {
    if (window.innerWidth <= 760 && !nav.contains(event.target) && !toggle.contains(event.target)) closeMenu();
  });
  window.addEventListener('resize', () => {
    if (window.innerWidth > 760) closeMenu();
  });

  const features = [
    { title: 'Good morning.', label: 'YOUR PATIENT WORKSPACE', stats: ['Appointments', 'Upcoming visits', 'New results'] },
    { title: 'Care at a glance.', label: 'YOUR CLINICAL WORKSPACE', stats: ['Today’s visits', 'Care team', 'Follow-ups'] },
    { title: 'Operations overview.', label: 'YOUR HOSPITAL WORKSPACE', stats: ['Appointments', 'Staff today', 'Queue status'] }
  ];
  document.querySelectorAll('.feature-row').forEach(row => {
    row.addEventListener('click', () => {
      document.querySelectorAll('.feature-row').forEach(item => item.classList.remove('active'));
      row.classList.add('active');
      const feature = features[Number(row.dataset.feature)];
      const heading = document.querySelector('.dash-welcome h4');
      const label = document.querySelector('.dash-welcome small');
      const statLabels = document.querySelectorAll('.dash-stat small');
      if (heading && label) {
        heading.textContent = feature.title;
        label.textContent = feature.label;
        statLabels.forEach((node, index) => node.textContent = feature.stats[index]);
      }
    });
  });

  const year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();

  const revealTargets = document.querySelectorAll('.section-heading, .role-card, .journey-step, .security-point, .cta-card');
  if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealTargets.forEach(target => {
      target.classList.add('reveal');
      observer.observe(target);
    });
  }
})();