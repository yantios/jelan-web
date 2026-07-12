/* =========================================================
   CRIMSON RONIN — interactions
   ========================================================= */
document.addEventListener('DOMContentLoaded', () => {

  /* ---------- 1. LOADING SCREEN ---------- */
  const loader = document.getElementById('loader');
  const loaderFill = document.getElementById('loaderFill');
  const loaderPct = document.getElementById('loaderPct');
  let pct = 0;
  const loadInterval = setInterval(() => {
    pct += Math.random() * 18 + 6;
    if (pct >= 100) { pct = 100; clearInterval(loadInterval); }
    loaderFill.style.width = pct + '%';
    loaderPct.textContent = Math.floor(pct) + '%';
    if (pct === 100) {
      setTimeout(() => loader.classList.add('hide'), 350);
    }
  }, 220);

  /* ---------- 2. CUSTOM CURSOR + AMBIENT GLOW ---------- */
  const cursorGlow = document.getElementById('cursor-glow');
  const cursorDot = document.getElementById('cursor-dot');
  const root = document.documentElement;
  window.addEventListener('mousemove', (e) => {
    cursorGlow.style.left = e.clientX + 'px';
    cursorGlow.style.top = e.clientY + 'px';
    cursorDot.style.left = e.clientX + 'px';
    cursorDot.style.top = e.clientY + 'px';
    root.style.setProperty('--mx', e.clientX + 'px');
    root.style.setProperty('--my', e.clientY + 'px');
  });
  document.querySelectorAll('a, button, .card, .icon-btn').forEach(el => {
    el.addEventListener('mouseenter', () => cursorGlow.classList.add('active'));
    el.addEventListener('mouseleave', () => cursorGlow.classList.remove('active'));
  });

  /* ---------- 3. SCROLL PROGRESS + NAVBAR SHRINK + BACK TO TOP ---------- */
  const progressBar = document.getElementById('scroll-progress');
  const navbar = document.getElementById('navbar');
  const backToTop = document.getElementById('back-to-top');
  window.addEventListener('scroll', () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    progressBar.style.width = (scrollTop / docHeight * 100) + '%';
    navbar.classList.toggle('scrolled', scrollTop > 40);
    backToTop.classList.toggle('show', scrollTop > 500);
  }, { passive: true });
  backToTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

  /* ---------- 4. NAV: search / lang / notif / profile dropdowns ---------- */
  const searchWrap = document.getElementById('searchWrap');
  document.getElementById('searchBtn').addEventListener('click', () => {
    searchWrap.classList.toggle('open');
    const input = searchWrap.querySelector('input');
    if (searchWrap.classList.contains('open')) setTimeout(() => input.focus(), 200);
  });

  function setupDropdown(btnId, panelId) {
    const btn = document.getElementById(btnId);
    const panel = document.getElementById(panelId);
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      document.querySelectorAll('.dropdown-panel').forEach(p => { if (p !== panel) p.classList.remove('open'); });
      panel.classList.toggle('open');
    });
  }
  setupDropdown('langBtn', 'langPanel');
  setupDropdown('notifBtn', 'notifPanel');
  setupDropdown('profileBtn', 'profilePanel');
  document.addEventListener('click', () => {
    document.querySelectorAll('.dropdown-panel').forEach(p => p.classList.remove('open'));
  });

  document.querySelectorAll('#langPanel [data-lang]').forEach(btn => {
    btn.addEventListener('click', () => {
      showToast('🌐 Bahasa diubah ke ' + btn.textContent.trim());
      document.getElementById('langPanel').classList.remove('open');
    });
  });

  /* ---------- 5. HAMBURGER + SIDE MENU ---------- */
  const hamburger = document.getElementById('hamburgerBtn');
  const sideMenu = document.getElementById('side-menu');
  const menuOverlay = document.getElementById('menu-overlay');
  function closeSideMenu() {
    hamburger.classList.remove('active');
    sideMenu.classList.remove('open');
    menuOverlay.classList.remove('open');
  }
  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    sideMenu.classList.toggle('open');
    menuOverlay.classList.toggle('open');
  });
  menuOverlay.addEventListener('click', closeSideMenu);

  /* ---------- 6. THEME CUSTOMIZER (accent + dark/light) ---------- */
  const themeFab = document.getElementById('themeFab');
  const themePanel = document.getElementById('theme-panel');
  themeFab.addEventListener('click', () => themePanel.classList.toggle('open'));

  document.querySelectorAll('.swatch').forEach(sw => {
    sw.addEventListener('click', () => {
      document.querySelectorAll('.swatch').forEach(s => s.classList.remove('active'));
      sw.classList.add('active');
      document.documentElement.style.setProperty('--accent', sw.dataset.color);
      document.documentElement.style.setProperty('--crimson', sw.dataset.color);
      document.documentElement.style.setProperty('--glow', sw.dataset.color);
      showToast('🎨 Warna aksen diperbarui');
    });
  });

  const themeSwitch = document.getElementById('themeSwitch');
  themeSwitch.addEventListener('click', () => {
    const isLight = document.documentElement.getAttribute('data-theme') === 'light';
    document.documentElement.setAttribute('data-theme', isLight ? 'dark' : 'light');
    showToast(isLight ? '🌙 Mode gelap aktif' : '☀️ Mode terang aktif');
  });

  /* ---------- 7. RIPPLE BUTTON EFFECT ---------- */
  document.querySelectorAll('.btn').forEach(btn => {
    btn.addEventListener('click', function (e) {
      const rect = this.getBoundingClientRect();
      const ripple = document.createElement('span');
      ripple.className = 'ripple';
      ripple.style.left = (e.clientX - rect.left) + 'px';
      ripple.style.top = (e.clientY - rect.top) + 'px';
      this.appendChild(ripple);
      setTimeout(() => ripple.remove(), 650);
    });
  });

  document.getElementById('getStartedBtn').addEventListener('click', () => {
    document.getElementById('explore').scrollIntoView({ behavior: 'smooth' });
  });

  /* ---------- 8. HERO PARTICLES (canvas embers) ---------- */
  const canvas = document.getElementById('particles-canvas');
  const ctx = canvas.getContext('2d');
  let particles = [];
  function resizeCanvas() {
    canvas.width = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;
  }
  resizeCanvas();
  window.addEventListener('resize', resizeCanvas);

  function initParticles() {
    particles = [];
    const count = Math.min(70, Math.floor(canvas.width / 14));
    for (let i = 0; i < count; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        r: Math.random() * 1.8 + 0.6,
        vy: Math.random() * 0.4 + 0.15,
        vx: (Math.random() - 0.5) * 0.3,
        o: Math.random() * 0.6 + 0.2
      });
    }
  }
  initParticles();
  window.addEventListener('resize', initParticles);

  function drawParticles() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach(p => {
      p.y -= p.vy;
      p.x += p.vx;
      if (p.y < -10) p.y = canvas.height + 10;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(255,46,77,${p.o})`;
      ctx.shadowColor = 'rgba(255,46,77,0.8)';
      ctx.shadowBlur = 8;
      ctx.fill();
    });
    requestAnimationFrame(drawParticles);
  }
  drawParticles();

  /* ---------- 9. HERO PARALLAX (mouse) ---------- */
  const heroInner = document.querySelector('.hero-inner');
  document.querySelector('.hero').addEventListener('mousemove', (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const relX = (e.clientX - rect.left) / rect.width - 0.5;
    const relY = (e.clientY - rect.top) / rect.height - 0.5;
    heroInner.style.transform = `translate(${relX * 14}px, ${relY * 10}px)`;
    document.querySelectorAll('.kanji-drift').forEach((k, i) => {
      const depth = (i + 1) * 8;
      k.style.transform = `translate(${relX * depth}px, ${relY * depth}px)`;
    });
  });

  /* ---------- 10. SLASH DIVIDER REVEAL ---------- */
  const slashObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => { if (entry.isIntersecting) entry.target.classList.add('revealed'); });
  }, { threshold: 0.4 });
  document.querySelectorAll('.slash-divider').forEach(s => slashObserver.observe(s));
  document.getElementById('slashDivider').classList.add('revealed');

  /* ---------- 11. SCROLL REVEAL ---------- */
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });
  document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

  /* ---------- 12. PROJECTS DATA + TABS ---------- */
  const projectsData = {
    featured: [
      { tag: 'ILUSTRASI', title: 'Aura Sang Pedang Merah', desc: 'Karakter original bertema samurai dengan efek partikel api.', likes: 342 },
      { tag: 'ANIMASI', title: 'Ronin: Opening Sequence', desc: 'Cuplikan animasi pembuka fan-project 30 detik.', likes: 518 },
      { tag: 'FAN ART', title: 'Malam di Kyoto Neon', desc: 'Ilustrasi kota malam bergaya cyberpunk-anime.', likes: 274 },
    ],
    trending: [
      { tag: 'TRENDING', title: 'Duel di Bawah Sakura', desc: 'Adegan pertarungan paling banyak dibagikan minggu ini.', likes: 902 },
      { tag: 'TRENDING', title: 'Chibi Ronin Pack', desc: 'Kumpulan stiker chibi bergaya minimalis.', likes: 655 },
      { tag: 'TRENDING', title: 'Poster Musim Panas', desc: 'Desain poster event komunitas musim panas.', likes: 480 },
    ],
    new: [
      { tag: 'BARU', title: 'Karakter: Yami no Ken', desc: 'Desain karakter antagonis dengan tema kegelapan.', likes: 120 },
      { tag: 'BARU', title: 'Storyboard Episode 3', desc: 'Sketsa storyboard proyek animasi original.', likes: 98 },
      { tag: 'BARU', title: 'Backsound Original Track', desc: 'Musik latar bertema battle theme orkestra.', likes: 156 },
    ]
  };

  const projectsGrid = document.getElementById('projectsGrid');
  function renderProjects(tab) {
    projectsGrid.innerHTML = '';
    projectsData[tab].forEach(p => {
      const card = document.createElement('div');
      card.className = 'card project-card reveal in';
      card.innerHTML = `
        <div class="thumb"></div>
        <span class="tag">${p.tag}</span>
        <h3>${p.title}</h3>
        <p>${p.desc}</p>
        <div class="project-meta">
          <span>❤️ ${p.likes}</span>
          <div>
            <button class="fav-btn" title="Favorite">🤍</button>
            <button class="bookmark-btn" title="Bookmark">📌</button>
            <button class="share-btn" title="Share">📤</button>
          </div>
        </div>`;
      projectsGrid.appendChild(card);
    });
    attachProjectButtons();
  }
  function attachProjectButtons() {
    projectsGrid.querySelectorAll('.fav-btn').forEach(b => b.addEventListener('click', () => {
      b.classList.toggle('active');
      b.textContent = b.classList.contains('active') ? '❤️' : '🤍';
      showToast(b.classList.contains('active') ? '❤️ Ditambahkan ke favorit' : '💔 Dihapus dari favorit');
    }));
    projectsGrid.querySelectorAll('.bookmark-btn').forEach(b => b.addEventListener('click', () => {
      showToast('📌 Disimpan ke bookmark');
    }));
    projectsGrid.querySelectorAll('.share-btn').forEach(b => b.addEventListener('click', () => {
      showToast('📤 Tautan berhasil disalin');
    }));
  }
  renderProjects('featured');

  document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      renderProjects(btn.dataset.tab);
    });
  });

  /* ---------- 13. STATS COUNTER ---------- */
  const statEls = document.querySelectorAll('.stat-num');
  const statObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCount(entry.target);
        statObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });
  statEls.forEach(el => statObserver.observe(el));
  function animateCount(el) {
    const target = parseInt(el.dataset.count, 10);
    let cur = 0;
    const step = Math.max(1, Math.floor(target / 80));
    const timer = setInterval(() => {
      cur += step;
      if (cur >= target) { cur = target; clearInterval(timer); }
      el.textContent = cur.toLocaleString('id-ID');
    }, 20);
  }

  /* ---------- 14. TESTIMONIAL CAROUSEL ---------- */
  const testiItems = document.querySelectorAll('.testi-item');
  const testiDots = document.querySelectorAll('.testi-dots button');
  let testiIndex = 0;
  function showTesti(i) {
    testiItems.forEach(t => t.classList.remove('active'));
    testiDots.forEach(d => d.classList.remove('active'));
    testiItems[i].classList.add('active');
    testiDots[i].classList.add('active');
    testiIndex = i;
  }
  testiDots.forEach(dot => dot.addEventListener('click', () => showTesti(parseInt(dot.dataset.i, 10))));
  setInterval(() => showTesti((testiIndex + 1) % testiItems.length), 5000);

  /* ---------- 15. FAQ ACCORDION ---------- */
  document.querySelectorAll('.faq-item').forEach(item => {
    const q = item.querySelector('.faq-q');
    const a = item.querySelector('.faq-a');
    q.addEventListener('click', () => {
      const isOpen = item.classList.contains('open');
      document.querySelectorAll('.faq-item').forEach(i => { i.classList.remove('open'); i.querySelector('.faq-a').style.maxHeight = null; });
      if (!isOpen) { item.classList.add('open'); a.style.maxHeight = a.scrollHeight + 'px'; }
    });
  });

  /* ---------- 16. NEWSLETTER + CONTACT FORM ---------- */
  document.getElementById('newsletterForm').addEventListener('submit', (e) => {
    e.preventDefault();
    showToast('📬 Terima kasih! Kamu berhasil berlangganan.');
    e.target.reset();
  });
  document.getElementById('contactForm').addEventListener('submit', (e) => {
    e.preventDefault();
    showToast('✅ Pesan kamu berhasil terkirim!');
    e.target.reset();
  });

  /* ---------- 17. FEATURES GRID (rendered from list) ---------- */
  const featuresList = [
    ['🔍', 'Smart Search', 'Temukan konten secara instan dan relevan.'],
    ['🌙', 'Dark / Light Mode', 'Ganti tampilan sesuai kenyamanan mata.'],
    ['🌐', 'Multi Language', 'Tersedia dalam beberapa bahasa.'],
    ['❤️', 'Favorites', 'Simpan karya favoritmu dengan sekali klik.'],
    ['🔔', 'Notifications', 'Tetap update dengan aktivitas terbaru.'],
    ['📤', 'Share', 'Bagikan karya ke teman dan media sosial.'],
    ['📥', 'Download', 'Unduh aset yang tersedia untuk offline.'],
    ['📌', 'Bookmark', 'Tandai konten untuk dibaca nanti.'],
    ['📊', 'Dashboard', 'Pantau seluruh aktivitasmu dalam satu tempat.'],
    ['⚙️', 'Settings', 'Sesuaikan pengalaman sesuai keinginanmu.'],
    ['📜', 'Activity History', 'Lihat kembali jejak aktivitasmu.'],
    ['🎨', 'Theme Customizer', 'Ubah warna aksen sesuai selera.'],
    ['📱', 'Responsive Design', 'Nyaman diakses di semua perangkat.'],
    ['⬆️', 'Back to Top', 'Kembali ke atas dengan sekali klik.'],
    ['💬', 'Live Chat', 'Ngobrol langsung dengan tim atau komunitas.'],
    ['📅', 'Events', 'Ikuti event komunitas terjadwal.'],
    ['🏆', 'Achievements', 'Kumpulkan pencapaian dari setiap aktivitas.'],
  ];
  const featuresGrid = document.getElementById('featuresGrid');
  featuresList.forEach(([ico, title, desc]) => {
    const card = document.createElement('div');
    card.className = 'card feature-card reveal';
    card.innerHTML = `<div class="ico">${ico}</div><h3>${title}</h3><p>${desc}</p>`;
    featuresGrid.appendChild(card);
    revealObserver.observe(card);
  });

  /* ---------- 18. LIVE CHAT WIDGET ---------- */
  const chatFab = document.getElementById('chatFab');
  const chatWindow = document.getElementById('chat-window');
  const chatBody = document.getElementById('chatBody');
  const chatInput = document.getElementById('chatInput');
  chatFab.addEventListener('click', () => chatWindow.classList.toggle('open'));
  document.getElementById('chatClose').addEventListener('click', () => chatWindow.classList.remove('open'));

  function addChatMsg(text, who) {
    const msg = document.createElement('div');
    msg.className = 'chat-msg ' + who;
    msg.textContent = text;
    chatBody.appendChild(msg);
    chatBody.scrollTop = chatBody.scrollHeight;
  }
  const botReplies = [
    'Menarik! Tim kami akan segera membalas ya 🔥',
    'Kamu bisa cek juga halaman FAQ untuk info lebih lanjut.',
    'Terima kasih sudah menghubungi Crimson Ronin!',
    'Coba jelajahi bagian Gallery, banyak karya keren di sana ✨'
  ];
  function sendChat() {
    const val = chatInput.value.trim();
    if (!val) return;
    addChatMsg(val, 'me');
    chatInput.value = '';
    setTimeout(() => addChatMsg(botReplies[Math.floor(Math.random() * botReplies.length)], 'bot'), 700);
  }
  document.getElementById('chatSend').addEventListener('click', sendChat);
  chatInput.addEventListener('keydown', (e) => { if (e.key === 'Enter') sendChat(); });

  /* ---------- 19. BACKSOUND TOGGLE ---------- */
  const bgm = document.getElementById('bgm');
  const soundToggle = document.getElementById('soundToggle');
  bgm.volume = 0.35;
  let soundOn = false;
  soundToggle.classList.add('muted');
  soundToggle.addEventListener('click', () => {
    if (!soundOn) {
      bgm.play().then(() => {
        soundOn = true;
        soundToggle.classList.remove('muted');
        showToast('🔊 Backsound dinyalakan');
      }).catch(() => {
        showToast('⚠️ Tambahkan file backsound.mp3 di folder ini untuk memutar musik');
      });
    } else {
      bgm.pause();
      soundOn = false;
      soundToggle.classList.add('muted');
      showToast('🔇 Backsound dimatikan');
    }
  });

  /* ---------- 20. TOAST HELPER ---------- */
  const toast = document.getElementById('toast');
  let toastTimer;
  function showToast(msg) {
    toast.textContent = msg;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('show'), 2600);
  }

  /* ---------- 21. AMBIENT EMBERS (floating elements across page) ---------- */
  function spawnEmber() {
    const ember = document.createElement('div');
    ember.className = 'ember';
    const size = Math.random() * 4 + 2;
    ember.style.width = size + 'px';
    ember.style.height = size + 'px';
    ember.style.left = Math.random() * 100 + 'vw';
    ember.style.setProperty('--drift', (Math.random() * 60 - 30) + 'px');
    ember.style.animationDuration = (Math.random() * 6 + 6) + 's';
    document.body.appendChild(ember);
    setTimeout(() => ember.remove(), 13000);
  }
  setInterval(spawnEmber, 700);

  /* ---------- 22. ACTIVE NAV LINK ON SCROLL ---------- */
  const sections = document.querySelectorAll('section[id], header[id]');
  const navLinks = document.querySelectorAll('.nav-links a');
  window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(sec => {
      if (window.scrollY >= sec.offsetTop - 140) current = sec.getAttribute('id');
    });
    navLinks.forEach(link => {
      link.classList.toggle('active', link.getAttribute('href') === '#' + current);
    });
  }, { passive: true });

});
