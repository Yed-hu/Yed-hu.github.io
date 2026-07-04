/* ── main.js — reads config.js and builds every section ───────────────────── */

document.addEventListener('DOMContentLoaded', () => {
  buildNav();
  buildHero();
  buildAbout();
  buildSkills();
  buildProjects();
  buildExperience();
  buildEducation();
  buildCertifications();
  buildContact();
  buildFooter();
  initScrollAnimations();
  initNavHighlight();
  initTilt();
});

function buildNav() {
  document.getElementById('nav-logo').textContent = CONFIG.name;
  document.getElementById('nav-cta').onclick = () => window.open(CONFIG.cvUrl, '_blank');
}

function buildHero() {
  const badgesEl = document.getElementById('hero-badges');
  if (CONFIG.openToWork) badgesEl.innerHTML += `<span class="badge badge-green">Open to work</span>`;
  CONFIG.roles.forEach(r => badgesEl.innerHTML += `<span class="badge badge-blue">${r}</span>`);
  CONFIG.industries.forEach(i => badgesEl.innerHTML += `<span class="badge badge-purple">${i}</span>`);

  const parts = CONFIG.tagline.split(' ');
  const last  = parts.splice(-2).join(' ');
  document.getElementById('hero-tagline').innerHTML = `${parts.join(' ')} <em>${last}</em>`;
  document.getElementById('hero-sub').textContent = `Data professional with an MSc in Big Data Analytics, designing automated pipelines, BI platforms, and ML models that turn complex raw data into decisions people actually trust. Open to analyst, BI, and engineering roles across tech, logistics, and retail.`;
  document.getElementById('hero-quote').textContent = CONFIG.quote;
  document.getElementById('btn-cv').href       = CONFIG.cvUrl;
  document.getElementById('btn-linkedin').href = CONFIG.linkedin;

  const grid = document.getElementById('metrics-grid');
  CONFIG.metrics.forEach(m => {
    grid.innerHTML += `
      <div class="metric-card fade-in">
        <div class="metric-num">${m.number}</div>
        <div class="metric-label">${m.label}</div>
        <div class="metric-ctx">${m.context}</div>
      </div>`;
  });
}

function buildAbout() {
  const bodyEl = document.getElementById('about-body');
  CONFIG.about.paragraphs.forEach(p => bodyEl.innerHTML += `<p>${p}</p>`);

  document.getElementById('about-cards').innerHTML = `
    <div class="about-card fade-in">
      <h3>What drives me</h3>
      <p>${CONFIG.about.drivesMe}</p>
    </div>
    <div class="about-card fade-in">
      <h3>Working style</h3>
      <p>${CONFIG.about.workingStyle}</p>
    </div>`;

  const saasEl = document.getElementById('saas-grid');
  CONFIG.techSaasValue.forEach(item => {
    saasEl.innerHTML += `
      <div class="saas-item fade-in">
        <h4>${item.title}</h4>
        <p>${item.body}</p>
      </div>`;
  });
}

function buildSkills() {
  const grid = document.getElementById('skills-grid');
  const mid  = Math.ceil(CONFIG.skills.length / 2);
  const col1 = CONFIG.skills.slice(0, mid);
  const col2 = CONFIG.skills.slice(mid);

  [col1, col2].forEach(col => {
    let html = '<div>';
    col.forEach(group => {
      const chips = group.items.map(skill => {
        const levelClass = `level-${skill.level.toLowerCase()}`;
        return `<span class="skill-chip ${levelClass}">${skill.name}</span>`;
      }).join('');
      html += `
        <div class="skill-group fade-in">
          <div class="skill-group-label">${group.group}</div>
          <div class="skill-chip-row">${chips}</div>
        </div>
        <div style="margin-top:20px"></div>`;
    });
    html += '</div>';
    grid.innerHTML += html;
  });
}

function buildProjects() {
  const list = document.getElementById('projects-list');
  CONFIG.projects.forEach((p, i) => {
    const tagsHtml = p.tags.map(t => `<span class="ptag">${t}</span>`).join('');
    const ghHtml   = p.github ? `<a class="gh-link" href="${p.github}" target="_blank">View on GitHub →</a>` : '';
    list.innerHTML += `
      <div class="proj-card fade-in" onclick="toggleProject(${i})">
        <div class="proj-card-top">
          <div>
            <div class="proj-title">${p.title}</div>
            <span class="proj-industry">${p.industry}</span>
            <div class="proj-tags">${tagsHtml}</div>
          </div>
          <button class="expand-btn" id="expand-${i}">Details ↓</button>
        </div>
        <p class="proj-summary">${p.summary}</p>
        <div class="proj-detail" id="proj-detail-${i}">
          <div class="detail-grid">
            <div class="detail-block"><h4>The problem</h4><p>${p.problem}</p></div>
            <div class="detail-block"><h4>What I built</h4><p>${p.built}</p></div>
          </div>
          <div class="detail-grid">
            <div class="detail-block"><h4>Key features</h4><p>${p.features}</p></div>
            <div class="detail-block"><h4>Outcome</h4><p>${p.outcome}</p></div>
          </div>
          ${ghHtml}
        </div>
      </div>`;
  });
}

function toggleProject(i) {
  const detail = document.getElementById(`proj-detail-${i}`);
  const btn    = document.getElementById(`expand-${i}`);
  const isOpen = detail.classList.toggle('open');
  btn.textContent = isOpen ? 'Close ↑' : 'Details ↓';
}

function buildExperience() {
  const tl = document.getElementById('timeline');
  CONFIG.experience.forEach((exp, i) => {
    const isLast   = i === CONFIG.experience.length - 1;
    const dotClass = exp.current ? 'tl-dot' : 'tl-dot-gray';
    const lineHtml = !isLast ? '<div class="tl-line"></div>' : '';
    const bullets  = exp.bullets.map(b => `<div class="tl-bullet">${b}</div>`).join('');
    tl.innerHTML += `
      <div class="tl-item fade-in">
        <div class="tl-left"><div class="${dotClass}"></div>${lineHtml}</div>
        <div>
          <div class="tl-role">${exp.role}</div>
          <div class="tl-company">${exp.company} · ${exp.location}</div>
          <div class="tl-date">${exp.period}</div>
          <div class="tl-bullets">${bullets}</div>
        </div>
      </div>`;
  });
}

function buildEducation() {
  const grid = document.getElementById('edu-grid');
  CONFIG.education.forEach(edu => {
    const pills = edu.modules.map(m => `<span class="mod-pill">${m}</span>`).join('');
    grid.innerHTML += `
      <div class="edu-card fade-in">
        <div class="edu-degree">${edu.degree}</div>
        <div class="edu-school">${edu.school} · ${edu.location}</div>
        <div class="edu-date">${edu.period}</div>
        <div class="mod-pills">${pills}</div>
      </div>`;
  });
}

function buildCertifications() {
  const certsEl = document.getElementById('certs-grid');
  CONFIG.certifications.forEach(cert => {
    const cls  = cert.status === 'completed' ? 'cert-done' : 'cert-progress';
    const text = cert.status === 'completed' ? 'Completed' : 'In progress';
    certsEl.innerHTML += `
      <div class="cert-card fade-in">
        <div class="cert-issuer">${cert.issuer}</div>
        <div class="cert-name">${cert.name}</div>
        <span class="cert-status ${cls}">${text}</span>
      </div>`;
  });

  const stepsHtml = CONFIG.certRoadmap.map((step, i) => {
    let cls = 'rmap-step';
    if (step.done)   cls += ' done';
    if (step.active) cls += ' active';
    const arrow = i < CONFIG.certRoadmap.length - 1 ? '<span class="rmap-arrow">→</span>' : '';
    return `<span class="${cls}">${step.label}</span>${arrow}`;
  }).join('');

  document.getElementById('roadmap-block').innerHTML = `
    <div class="roadmap-block fade-in">
      <div class="roadmap-title">Certification roadmap</div>
      <div class="roadmap-steps">${stepsHtml}</div>
    </div>`;
}

function buildContact() {
  document.getElementById('contact-info').innerHTML = `
    <div class="ci-item"><span class="ci-label">Email</span><span class="ci-value">${CONFIG.email}</span></div>
    <div class="ci-item"><span class="ci-label">Location</span><span class="ci-value">${CONFIG.location}, ${CONFIG.workPreference}</span></div>
    <div class="ci-item"><span class="ci-label">LinkedIn</span><a class="ci-link" href="${CONFIG.linkedin}" target="_blank">${CONFIG.linkedin.replace('https://www.linkedin.com/in/','')}</a></div>
    <div class="ci-item"><span class="ci-label">GitHub</span><a class="ci-link" href="${CONFIG.github}" target="_blank">${CONFIG.github.replace('https://','')}</a></div>
    <div class="ci-item"><span class="ci-label">Availability</span><span class="ci-value">${CONFIG.availability}</span></div>`;
}

function buildFooter() {
  document.getElementById('footer-left').textContent = `${CONFIG.name} · ${CONFIG.title} · ${CONFIG.location}`;
}

function initScrollAnimations() {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => { if (entry.isIntersecting) entry.target.classList.add('visible'); });
  }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });
  setTimeout(() => {
    document.querySelectorAll('.fade-in').forEach(el => observer.observe(el));
  }, 100);
}

function initNavHighlight() {
  const sections = ['about','skills','projects','experience','education','contact'];
  const links    = document.querySelectorAll('.nav-links a');
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        links.forEach(l => l.style.color = '');
        const active = document.querySelector(`.nav-links a[href="#${entry.target.id}"]`);
        if (active) active.style.color = 'var(--c-accent)';
      }
    });
  }, { threshold: 0.4 });
  sections.forEach(id => { const el = document.getElementById(id); if (el) observer.observe(el); });
}

function initTilt() {
  const maxTilt = 6;
  document.querySelectorAll('.proj-card').forEach(card => {
    card.addEventListener('mousemove', e => {
      const rect = card.getBoundingClientRect();
      const px = (e.clientX - rect.left) / rect.width - 0.5;
      const py = (e.clientY - rect.top) / rect.height - 0.5;
      card.style.transform = `perspective(900px) rotateX(${(-py * maxTilt).toFixed(2)}deg) rotateY(${(px * maxTilt).toFixed(2)}deg) translateY(-3px)`;
    });
    card.addEventListener('mouseleave', () => { card.style.transform = ''; });
  });
}
