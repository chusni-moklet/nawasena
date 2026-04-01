// ===== LOAD CONTENT FROM ADMIN =====
function loadContent() {
  const data = JSON.parse(localStorage.getItem('nawasena_data') || '{}');

  // Hanya timpa jika admin sudah menyimpan nilai (tidak kosong)
  const set = (id, val) => { const el = document.getElementById(id); if (el && val && val.trim() !== '') el.textContent = val; };

  if (data.heroTitle)    set('hero-title', data.heroTitle);
  if (data.heroTagline)  set('hero-tagline', data.heroTagline);
  if (data.heroSubtitle) set('hero-subtitle', data.heroSubtitle);
  if (data.heroDesc)     set('hero-desc', data.heroDesc);
  if (data.aboutTitle)   set('about-title', data.aboutTitle);
  if (data.aboutDesc)    set('about-desc', data.aboutDesc);
  if (data.lombaTitle)   set('lomba-title', data.lombaTitle);
  if (data.lombaDesc)    set('lomba-desc', data.lombaDesc);
  if (data.teamName)     set('team-name', data.teamName);
  if (data.teamSchool)   set('team-school', data.teamSchool);
  if (data.member1Name)  set('member1-name', data.member1Name);
  if (data.member1Role)  set('member1-role', data.member1Role);
  if (data.member2Name)  set('member2-name', data.member2Name);
  if (data.member2Role)  set('member2-role', data.member2Role);
  if (data.member3Name)  set('member3-name', data.member3Name);
  if (data.member3Role)  set('member3-role', data.member3Role);
  if (data.contactEmail) set('contact-email', data.contactEmail);
  if (data.contactWa)    set('contact-wa', data.contactWa);
  if (data.contactSchool)set('contact-school', data.contactSchool);
  if (data.contactIg)    set('contact-ig', data.contactIg);
  if (data.statBudaya)   set('stat-budaya', data.statBudaya);
  if (data.statAr)       set('stat-ar', data.statAr);
  if (data.statPemain)   set('stat-pemain', data.statPemain);
  if (data.statUsia)     set('stat-usia', data.statUsia);
  if (data.footerText)   set('footer-text', data.footerText);

  // Load gallery images
  const galleryItems = document.querySelectorAll('.gallery-item');
  const galleryKeys = ['gallery1','gallery2','gallery3','gallery4','gallery5'];
  galleryItems.forEach((item, i) => {
    const url = data[galleryKeys[i]];
    if (url) {
      item.innerHTML = `<img src="${url}" alt="Galeri Nawasena ${i+1}" style="width:100%;height:100%;object-fit:cover;" />`;
    }
  });
}

// ===== PARTICLES =====
function initParticles() {
  const canvas = document.getElementById('particles');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;

  const symbols = ['✦', '◆', '❋', '✿', '❀'];
  const particles = Array.from({ length: 30 }, () => ({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    size: Math.random() * 12 + 6,
    speed: Math.random() * 0.4 + 0.1,
    opacity: Math.random() * 0.3 + 0.05,
    symbol: symbols[Math.floor(Math.random() * symbols.length)],
    drift: (Math.random() - 0.5) * 0.3,
  }));

  function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach(p => {
      ctx.globalAlpha = p.opacity;
      ctx.fillStyle = '#C9A84C';
      ctx.font = `${p.size}px serif`;
      ctx.fillText(p.symbol, p.x, p.y);
      p.y -= p.speed;
      p.x += p.drift;
      if (p.y < -20) { p.y = canvas.height + 20; p.x = Math.random() * canvas.width; }
      if (p.x < -20 || p.x > canvas.width + 20) p.x = Math.random() * canvas.width;
    });
    ctx.globalAlpha = 1;
    requestAnimationFrame(draw);
  }
  draw();

  window.addEventListener('resize', () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  });
}

// ===== SCROLL ANIMATIONS =====
function initScrollAnimations() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll('.feature-card, .gallery-item, .timeline-item, .team-member, .contact-item').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
    observer.observe(el);
  });
}

// ===== CONTACT FORM =====
function handleContact(e) {
  e.preventDefault();
  const btn = e.target.querySelector('button');
  btn.textContent = '✓ Pesan Terkirim!';
  btn.style.background = 'linear-gradient(135deg, #2D6A4F, #52B788)';
  setTimeout(() => {
    btn.textContent = '✦ Kirim Pesan';
    btn.style.background = '';
    e.target.reset();
  }, 3000);
}

// ===== NAVBAR SCROLL =====
function initNavbar() {
  const navbar = document.querySelector('.navbar');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      navbar.style.background = 'rgba(13,10,5,0.98)';
    } else {
      navbar.style.background = 'linear-gradient(180deg, rgba(13,10,5,0.95) 0%, transparent 100%)';
    }
  });
}

// ===== HAMBURGER MENU =====
function toggleMenu() {
  const links = document.getElementById('nav-links');
  const btn = document.getElementById('nav-hamburger');
  links.classList.toggle('open');
  btn.classList.toggle('open');
}

// Tutup menu saat klik link
document.querySelectorAll('.nav-links a').forEach(a => {
  a.addEventListener('click', () => {
    document.getElementById('nav-links').classList.remove('open');
    document.getElementById('nav-hamburger').classList.remove('open');
  });
});

// ===== SMOOTH SCROLL =====
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    e.preventDefault();
    const target = document.querySelector(a.getAttribute('href'));
    if (target) target.scrollIntoView({ behavior: 'smooth' });
  });
});

// ===== INIT =====
document.addEventListener('DOMContentLoaded', () => {
  loadContent();
  initParticles();
  initScrollAnimations();
  initNavbar();
});
