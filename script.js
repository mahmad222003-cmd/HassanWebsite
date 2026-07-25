// ============ Mobile nav toggle ============
const burger = document.getElementById('burgerBtn');
const nav = document.getElementById('mainNav');
if (burger && nav) {
  burger.addEventListener('click', () => nav.classList.toggle('open'));
  nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => nav.classList.remove('open')));
}

// ============ Active nav link by current page ============
(function setActiveNav() {
  const navLinks = document.querySelectorAll('nav.main-nav a[data-page]');
  let currentPage = window.location.pathname.split('/').pop();
  if (currentPage === '') currentPage = 'index.html';
  navLinks.forEach(link => {
    link.classList.toggle('active', link.getAttribute('data-page') === currentPage);
  });
})();

// ============ Hero rotating content (home page only) ============
const heroHeadline = document.getElementById('heroHeadline');
const heroLead = document.getElementById('heroLead');
const dots = document.querySelectorAll('#heroDots span');

if (heroHeadline && heroLead) {
  const heroContent = [
    {
      h1: "A nationwide partner for medical billing &amp; coding that maximizes revenue and profitability.",
      lead: "Want to increase collections, lower your AR days and free up your front desk? Our RCM specialists handle the paperwork — you focus on patients."
    },
    {
      h1: "Custom-tailored RCM strategy sessions to unlock revenue you're already owed.",
      lead: "Our reimbursement consultants review your current cycle and show you exactly where revenue is leaking — at no cost."
    },
    {
      h1: "Digital marketing that keeps your schedule full while we keep your revenue flowing.",
      lead: "From local SEO to patient acquisition campaigns, we help grow the practice while we manage the billing behind it."
    }
  ];
  let heroIndex = 0;

  function showHero(i) {
    heroIndex = i;
    const data = heroContent[i];
    heroHeadline.style.opacity = 0;
    heroLead.style.opacity = 0;
    setTimeout(() => {
      heroHeadline.innerHTML = data.h1;
      heroLead.textContent = data.lead;
      heroHeadline.style.opacity = 1;
      heroLead.style.opacity = 1;
    }, 300);
    dots.forEach((d, idx) => d.classList.toggle('active', idx === i));
  }
  heroHeadline.style.transition = 'opacity .3s ease';
  heroLead.style.transition = 'opacity .3s ease';
  dots.forEach(d => d.addEventListener('click', () => showHero(parseInt(d.dataset.i, 10))));
  setInterval(() => showHero((heroIndex + 1) % heroContent.length), 6000);
}

// ============ Reveal on scroll ============
const revealEls = document.querySelectorAll('.reveal');
if (revealEls.length) {
  const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in');
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });
  revealEls.forEach(el => io.observe(el));
}

// ============ Stat counters ============
const counters = document.querySelectorAll('[data-count]');
if (counters.length) {
  const counterIO = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const target = parseInt(el.dataset.count, 10);
        const originalText = el.textContent;
        const suffixText = originalText.replace(/^[^a-zA-Z%]*/, '');
        let current = 0;
        const duration = 1200;
        const stepTime = 16;
        const steps = duration / stepTime;
        const increment = target / steps;
        const timer = setInterval(() => {
          current += increment;
          if (current >= target) {
            el.textContent = target + suffixText;
            clearInterval(timer);
          } else {
            el.textContent = Math.floor(current) + suffixText;
          }
        }, stepTime);
        counterIO.unobserve(el);
      }
    });
  }, { threshold: 0.5 });
  counters.forEach(el => counterIO.observe(el));
}

// ============ Back to top ============
const toTop = document.getElementById('toTop');
if (toTop) {
  window.addEventListener('scroll', () => {
    toTop.classList.toggle('show', window.scrollY > 500);
  });
  toTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
}

// ============ Duplicate software track for seamless loop ============
const track = document.getElementById('softwareTrack');
if (track) {
  track.innerHTML += track.innerHTML;
}

// ============ FAQ accordion ============
const accItems = document.querySelectorAll('.acc-item');
if (accItems.length) {
  accItems.forEach(item => {
    const head = item.querySelector('.acc-head');
    head.addEventListener('click', () => {
      const isOpen = item.classList.contains('open');
      accItems.forEach(i => i.classList.remove('open'));
      accItems.forEach(i => i.querySelector('.acc-head').setAttribute('aria-expanded', 'false'));
      if (!isOpen) {
        item.classList.add('open');
        head.setAttribute('aria-expanded', 'true');
      }
    });
  });
  // open first item by default
  accItems[0].classList.add('open');
  accItems[0].querySelector('.acc-head').setAttribute('aria-expanded', 'true');
}

// ============ Contact form (front-end only, no backend) ============
const contactForm = document.getElementById('contactForm');
if (contactForm) {
  const formNote = document.getElementById('formNote');
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    formNote.textContent = 'Thanks — your message has been received. Our team will reach out within one business day.';
    formNote.classList.add('show');
    contactForm.reset();
  });
}
