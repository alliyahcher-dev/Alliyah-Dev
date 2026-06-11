document.addEventListener('DOMContentLoaded', () => {
  initNavbar();
  initMobileMenu();
  initScrollReveal();
  initSkillBars();
  initActiveNavLink();
  initContactForm();
  initSmoothScroll();
});

function initNavbar() {
  const navbar = document.querySelector('.navbar');
  if (!navbar) return;

  const onScroll = () => {
    navbar.classList.toggle('scrolled', window.scrollY > 50);
  };

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
}

function initMobileMenu() {
  const toggle = document.querySelector('.nav-toggle');
  const links = document.querySelector('.nav-links');
  if (!toggle || !links) return;

  toggle.addEventListener('click', () => {
    toggle.classList.toggle('active');
    links.classList.toggle('open');
  });

  links.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      toggle.classList.remove('active');
      links.classList.remove('open');
    });
  });
}

function initScrollReveal() {
  const reveals = document.querySelectorAll('.reveal, .reveal-left, .reveal-right');
  if (!reveals.length) return;

  const observer = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
  );

  reveals.forEach(el => observer.observe(el));
}

function initSkillBars() {
  const bars = document.querySelectorAll('.skill-bar-fill');
  if (!bars.length) return;

  const observer = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const fill = entry.target;
          fill.style.width = fill.dataset.level + '%';
          observer.unobserve(fill);
        }
      });
    },
    { threshold: 0.5 }
  );

  bars.forEach(bar => observer.observe(bar));
}

function initActiveNavLink() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-links a');
  if (!sections.length || !navLinks.length) return;

  const onScroll = () => {
    let current = '';
    sections.forEach(section => {
      const top = section.offsetTop - 100;
      if (window.scrollY >= top) {
        current = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.toggle('active', link.getAttribute('href') === '#' + current);
    });
  };

  window.addEventListener('scroll', onScroll, { passive: true });
}

function initContactForm() {
  const form = document.getElementById('contact-form');
  if (!form) return;

  form.addEventListener('submit', e => {
    e.preventDefault();

    const name = form.querySelector('[name="name"]').value.trim();
    const email = form.querySelector('[name="email"]').value.trim();
    const subject = form.querySelector('[name="subject"]').value.trim();
    const message = form.querySelector('[name="message"]').value.trim();

    const mailtoLink = `mailto:alliyahchervillalobos@gmail.com?subject=${encodeURIComponent(subject || 'Portfolio Contact')}&body=${encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`)}`;

    window.location.href = mailtoLink;

    const success = form.querySelector('.form-success');
    if (success) {
      success.style.display = 'block';
      form.reset();
      setTimeout(() => { success.style.display = 'none'; }, 5000);
    }
  });
}

function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', e => {
      const target = document.querySelector(anchor.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });
}

function loadProjectDetail() {
  const params = new URLSearchParams(window.location.search);
  const id = params.get('id');
  const project = PROJECTS[id];

  if (!project) {
    document.getElementById('project-content').innerHTML =
      '<div class="container"><p>Project not found. <a href="index.html#projects">Back to projects</a></p></div>';
    return;
  }

  document.title = `${project.title} | Alliyah Villalobos`;

  const hero = document.getElementById('project-hero');
  if (hero) {
    hero.innerHTML = `
      <div class="container">
        <a href="index.html#projects" class="back-link">← Back to Projects</a>
        <div class="project-hero-content reveal visible">
          <span class="section-label">${project.category}</span>
          <h1>${project.title}</h1>
          <p class="project-hero-desc">${project.overview}</p>
          <div class="project-hero-tags">
            ${project.tags.map(t => `<span class="project-tag">${t}</span>`).join('')}
          </div>
        </div>
      </div>
    `;
  }

  const content = document.getElementById('project-content');
  if (content) {
    content.innerHTML = `
      <div class="container">
        <div class="project-detail-grid">
          <div class="project-detail-content reveal">
            <h2>Project Overview</h2>
            <p>${project.overview}</p>

            <h2>Objectives</h2>
            <ul>${project.objectives.map(o => `<li>${o}</li>`).join('')}</ul>

            <h2>Screenshots</h2>
            <div class="project-screenshots">
              <div class="screenshot-placeholder" style="background: linear-gradient(135deg, #1e3a5f, #3b82f6);">
                <span>${project.icon} Main Dashboard</span>
              </div>
              <div class="screenshot-placeholder" style="background: linear-gradient(135deg, #312e81, #8b5cf6);">
                <span>${project.icon} Interface Design</span>
              </div>
              <div class="screenshot-placeholder" style="background: linear-gradient(135deg, #164e63, #06b6d4);">
                <span>${project.icon} Mobile View</span>
              </div>
              <div class="screenshot-placeholder" style="background: linear-gradient(135deg, #1a1a2e, #4a5568);">
                <span>${project.icon} User Flow</span>
              </div>
            </div>

            <h2>Demo Video</h2>
            <div class="video-placeholder">
              <div class="video-play-btn">▶</div>
              <span>Project walkthrough demo</span>
            </div>

            <h2>Challenges</h2>
            <ul>${project.challenges.map(c => `<li>${c}</li>`).join('')}</ul>

            <h2>Solutions</h2>
            <ul>${project.solutions.map(s => `<li>${s}</li>`).join('')}</ul>

            <h2>Results</h2>
            <ul>${project.results.map(r => `<li>${r}</li>`).join('')}</ul>
          </div>

          <div class="project-detail-sidebar reveal">
            <div class="sidebar-card">
              <h3>Project Info</h3>
              <div class="sidebar-item">
                <label>My Role</label>
                <span>${project.role}</span>
              </div>
              <div class="sidebar-item">
                <label>Duration</label>
                <span>${project.duration}</span>
              </div>
              <div class="sidebar-item">
                <label>Category</label>
                <span>${project.category}</span>
              </div>
            </div>
            <div class="sidebar-card">
              <h3>Technologies</h3>
              <div class="project-hero-tags">
                ${project.technologies.map(t => `<span class="project-tag">${t}</span>`).join('')}
              </div>
            </div>
            <a href="index.html#contact" class="btn btn-primary" style="width:100%;">Get In Touch</a>
          </div>
        </div>
      </div>
    `;
  }

  initScrollReveal();
}

if (document.getElementById('project-content')) {
  document.addEventListener('DOMContentLoaded', loadProjectDetail);
}
