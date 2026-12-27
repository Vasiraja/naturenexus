const serviceContent = {
  stp: {
    title: 'Building wastewater<br><span>cleaned for reuse or discharge.</span>',
    copy: 'We support sewage treatment plants (STPs) serving schools, colleges, institutions and other buildings. Our team can discuss plant operation, maintenance and manpower needs for your site.',
    process: 'Collect used water → Remove waste → Clean → Disinfect',
    kicker: '01 / WASTEWATER FROM BUILDINGS'
  },
  etp: {
    title: 'Industrial wastewater<br><span>treated for your process.</span>',
    copy: 'Wastewater from factories and production sites can contain materials that need special treatment. We first learn what is in the water and what your site needs the treated water to do.',
    process: 'Understand the waste → Remove pollutants → Clean → Check water quality',
    kicker: '02 / WASTEWATER FROM INDUSTRY'
  },
  zld: {
    title: 'Recover more water.<br><span>Send less away.</span>',
    copy: 'Some industrial sites want to reuse as much treated water as possible and reduce the liquid that leaves the site. We can assess the water and discuss a recovery approach.',
    process: 'Treat water → Recover usable water → Manage remaining solids',
    kicker: '03 / WATER REUSE'
  },
  om: {
    title: 'Manpower and maintenance<br><span>for your treatment plant.</span>',
    copy: 'We provide manpower and AMC/O&M support for ETP, STP, RO and ZLD plants. Tell us about your facility and the level of day-to-day operation, inspection and maintenance support you need.',
    process: 'Provide manpower → Operate → Inspect → Maintain',
    kicker: '04 / MANPOWER, AMC & O&M'
  },
  ro: {
    title: 'Cleaner water<br><span>for the way you use it.</span>',
    copy: 'Water can be filtered and purified in different ways. We help select equipment based on your source water, how much you need and what you will use it for.',
    process: 'Understand your water → Filter → Purify → Store',
    kicker: '05 / CLEANER WATER'
  }
};

const serviceTabs = [...document.querySelectorAll('.service-tab')];
const servicePanel = document.querySelector('#panel-service');
function selectService(tab, focus = false) {
  const data = serviceContent[tab.dataset.service];
  serviceTabs.forEach(item => {
    const active = item === tab;
    item.classList.toggle('is-active', active);
    item.setAttribute('aria-selected', String(active));
    item.tabIndex = active ? 0 : -1;
  });
  servicePanel.setAttribute('aria-labelledby', tab.id);
  document.querySelector('#service-title').innerHTML = data.title;
  document.querySelector('#service-copy').textContent = data.copy;
  document.querySelector('#service-process').textContent = data.process;
  document.querySelector('.panel-kicker').textContent = data.kicker;
  if (focus) tab.focus();
}
serviceTabs.forEach((tab, index) => {
  tab.addEventListener('click', () => selectService(tab));
  tab.addEventListener('keydown', event => {
    let next = index;
    if (event.key === 'ArrowDown' || event.key === 'ArrowRight') next = (index + 1) % serviceTabs.length;
    else if (event.key === 'ArrowUp' || event.key === 'ArrowLeft') next = (index - 1 + serviceTabs.length) % serviceTabs.length;
    else if (event.key === 'Home') next = 0;
    else if (event.key === 'End') next = serviceTabs.length - 1;
    else return;
    event.preventDefault();
    selectService(serviceTabs[next], true);
  });
});

const menuToggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('#primary-nav');
menuToggle.addEventListener('click', () => {
  const open = menuToggle.getAttribute('aria-expanded') !== 'true';
  menuToggle.setAttribute('aria-expanded', String(open));
  menuToggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  nav.classList.toggle('is-open', open);
});
nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  menuToggle.setAttribute('aria-expanded', 'false');
  menuToggle.setAttribute('aria-label', 'Open menu');
  nav.classList.remove('is-open');
}));

const lightbox = document.querySelector('.lightbox');
const lightboxImage = lightbox.querySelector('img');
document.querySelectorAll('.gallery-item').forEach(item => item.addEventListener('click', () => {
  lightboxImage.src = item.dataset.image;
  lightboxImage.alt = item.dataset.caption;
  lightbox.querySelector('p').textContent = item.dataset.caption;
  lightbox.showModal();
}));
lightbox.querySelector('.lightbox-close').addEventListener('click', () => lightbox.close());
lightbox.addEventListener('click', event => { if (event.target === lightbox) lightbox.close(); });
lightbox.addEventListener('close', () => { lightboxImage.removeAttribute('src'); });

document.querySelector('#enquiry-form').addEventListener('submit', event => {
  event.preventDefault();
  const form = new FormData(event.currentTarget);
  const message = [
    'Hello Nature Nexus, I would like to discuss a water treatment project.',
    `Name: ${form.get('name')}`,
    `Service: ${form.get('need')}`,
    `Site / city: ${form.get('location') || 'To be discussed'}`,
    `What is happening: ${form.get('details') || 'To be discussed'}`
  ].join('\n');
  window.open(`https://wa.me/919751676757?text=${encodeURIComponent(message)}`, '_blank', 'noopener,noreferrer');
});
document.querySelector('#year').textContent = new Date().getFullYear();

// Reveal key content as it enters view. If motion is reduced or the API is
// unavailable, content stays visible without waiting for an animation.
if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const revealTargets = document.querySelectorAll(
    '.hero-copy, .hero-visual, .trust-inner, .section-heading, .service-list, .service-panel, .approach-image, .approach-copy, .gallery-item, .about-mark, .about-copy, .contact-copy, .enquiry-form'
  );
  revealTargets.forEach((element, index) => {
    element.classList.add('reveal');
    if (element.matches('.gallery-item')) element.style.setProperty('--reveal-delay', `${(index % 3) * 75}ms`);
  });
  const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('is-visible');
      revealObserver.unobserve(entry.target);
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -35px 0px' });
  revealTargets.forEach(element => revealObserver.observe(element));
}
