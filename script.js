(() => {
  'use strict';

  /* =========================================================
     CẤU HÌNH EXCEL ONLINE (GOOGLE SHEETS WEB APP)
     Dán URL Web App từ Google Apps Script (xem hướng dẫn trong README.md)
     ========================================================= */
  const WISHES_SHEET_API_URL = 'https://script.google.com/macros/s/AKfycbyBd5cRcZgutQy89O9ZX-h56pWaBjcdMh22-ub0FTQO32o15cz6fslLEuJ-Q4Jit2hH/exec';

  /* =========================================================
     1. Mobile Navigation Toggle
     ========================================================= */
  const navToggle = document.getElementById('nav-toggle');
  const navMenu = document.getElementById('nav-menu');

  if (navToggle && navMenu) {
    navToggle.addEventListener('click', () => {
      const isOpen = navMenu.classList.toggle('is-open');
      navToggle.setAttribute('aria-expanded', String(isOpen));
    });

    navMenu.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        navMenu.classList.remove('is-open');
        navToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  /* =========================================================
     2. Pastel Confetti & Fireworks Canvas
     ========================================================= */
  const canvas = document.getElementById('confetti-canvas');
  const ctx = canvas ? canvas.getContext('2d') : null;
  const prefersReducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let particles = [];
  let animationFrameId = null;

  function resizeCanvas() {
    if (!canvas) return;
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }

  window.addEventListener('resize', resizeCanvas);
  resizeCanvas();

  function launchConfetti(count = 75) {
    if (!canvas || !ctx) return;
    const colors = ['#E57F84', '#E2A86B', '#F8DCD6', '#7CA982', '#F7D08A', '#F4A5AE'];

    for (let i = 0; i < count; i += 1) {
      particles.push({
        type: 'confetti',
        x: Math.random() * canvas.width,
        y: -15 - Math.random() * 120,
        size: 6 + Math.random() * 7,
        vx: (Math.random() - 0.5) * 4,
        vy: 2.4 + Math.random() * 4.2,
        angle: Math.random() * Math.PI * 2,
        spin: (Math.random() - 0.5) * 0.2,
        color: colors[Math.floor(Math.random() * colors.length)],
        opacity: 1,
        shape: Math.random() > 0.35 ? 'rect' : 'circle',
      });
    }

    if (!animationFrameId) {
      animateConfetti();
    }
  }

  function launchFireworkBurst(cx, cy, count = 42) {
    if (!canvas || !ctx) return;
    const colors = ['#FF758F', '#FFB703', '#FF8FA3', '#80ED99', '#FFD166', '#E57F84'];

    for (let i = 0; i < count; i += 1) {
      const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.22;
      const speed = 2.5 + Math.random() * 5.2;
      particles.push({
        type: 'spark',
        x: cx,
        y: cy,
        prevX: cx,
        prevY: cy,
        size: 2.6 + Math.random() * 2.4,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 0.8,
        drag: 0.97,
        gravity: 0.08,
        color: colors[Math.floor(Math.random() * colors.length)],
        opacity: 1,
        decay: 0.013 + Math.random() * 0.01,
      });
    }

    if (!animationFrameId) {
      animateConfetti();
    }
  }

  function launchFireworks() {
    if (!canvas || !ctx) return;
    const w = canvas.width || window.innerWidth;
    const h = canvas.height || window.innerHeight;

    if (prefersReducedMotion) {
      launchFireworkBurst(w * 0.5, h * 0.28, 28);
      return;
    }

    const spots = [
      { x: w * 0.24, y: h * 0.28, delay: 0 },
      { x: w * 0.74, y: h * 0.25, delay: 280 },
      { x: w * 0.5, y: h * 0.2, delay: 580 },
      { x: w * 0.36, y: h * 0.36, delay: 920 },
    ];

    spots.forEach((spot) => {
      setTimeout(() => {
        launchFireworkBurst(spot.x, spot.y, 44);
      }, spot.delay);
    });

    launchConfetti(60);
  }

  function animateConfetti() {
    if (!canvas || !ctx) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    particles = particles.filter((p) => p.opacity > 0.02 && p.y < canvas.height + 40);

    particles.forEach((p) => {
      if (p.type === 'spark') {
        p.prevX = p.x;
        p.prevY = p.y;
        p.vx *= p.drag;
        p.vy = p.vy * p.drag + p.gravity;
        p.x += p.vx;
        p.y += p.vy;
        p.opacity -= p.decay;

        ctx.save();
        ctx.globalAlpha = Math.max(0, p.opacity);
        ctx.strokeStyle = p.color;
        ctx.lineWidth = p.size;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(p.prevX, p.prevY);
        ctx.lineTo(p.x, p.y);
        ctx.stroke();

        ctx.fillStyle = '#FFFFFF';
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size * 0.45, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
        return;
      }

      p.x += p.vx;
      p.y += p.vy;
      p.angle += p.spin;
      if (p.y > canvas.height * 0.72) {
        p.opacity -= 0.02;
      }

      ctx.save();
      ctx.globalAlpha = Math.max(0, p.opacity);
      ctx.translate(p.x, p.y);
      ctx.rotate(p.angle);
      ctx.fillStyle = p.color;

      if (p.shape === 'rect') {
        ctx.fillRect(-p.size / 2, -p.size / 4, p.size, p.size * 0.55);
      } else {
        ctx.beginPath();
        ctx.arc(0, 0, p.size * 0.4, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    });

    if (particles.length > 0) {
      animationFrameId = requestAnimationFrame(animateConfetti);
    } else {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      animationFrameId = null;
    }
  }

  document.querySelectorAll('.js-confetti-btn').forEach((btn) => {
    btn.addEventListener('click', () => launchFireworks());
  });

  // Bắn pháo hoa ngay khi vừa vào trang
  if (document.readyState === 'complete') {
    setTimeout(launchFireworks, 250);
  } else {
    window.addEventListener('load', () => setTimeout(launchFireworks, 250), { once: true });
  }

  /* =========================================================
     3. Live Countdown & Dynamic Party Time (10:30 / 16:30)
     ========================================================= */
  const partyTime = (document.body?.dataset?.partyTime || '10:30').trim();
  const partyEnd = (document.body?.dataset?.partyEnd || '14:00').trim();
  const partyTimeLabel = partyTime.replace(':', 'h');
  const partyStartCompact = `${partyTime.replace(':', '')}00`;
  const partyEndCompact = `${partyEnd.replace(':', '')}00`;

  const targetTime = new Date(`2026-12-05T${partyTime}:00+07:00`).getTime();
  const daysEl = document.getElementById('cd-days');
  const hoursEl = document.getElementById('cd-hours');
  const minutesEl = document.getElementById('cd-minutes');
  const secondsEl = document.getElementById('cd-seconds');
  const doneBanner = document.getElementById('countdown-done');

  function pad(num) {
    return String(num).padStart(2, '0');
  }

  function setCountdownValue(el, val) {
    if (!el || el.textContent === val) return;
    el.textContent = val;
    el.classList.remove('is-tick');
    void el.offsetWidth;
    el.classList.add('is-tick');
  }

  function updateCountdown() {
    if (!daysEl || !hoursEl || !minutesEl || !secondsEl) return;
    const diff = targetTime - Date.now();

    if (diff <= 0) {
      setCountdownValue(daysEl, '00');
      setCountdownValue(hoursEl, '00');
      setCountdownValue(minutesEl, '00');
      setCountdownValue(secondsEl, '00');
      if (doneBanner) doneBanner.hidden = false;
      return;
    }

    const totalSeconds = Math.floor(diff / 1000);
    const days = Math.floor(totalSeconds / 86400);
    const hours = Math.floor((totalSeconds % 86400) / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;

    setCountdownValue(daysEl, pad(days));
    setCountdownValue(hoursEl, pad(hours));
    setCountdownValue(minutesEl, pad(minutes));
    setCountdownValue(secondsEl, pad(seconds));
  }

  updateCountdown();
  setInterval(updateCountdown, 1000);

  /* =========================================================
     4. Download Calendar Event (.ics)
     ========================================================= */
  const calendarBtn = document.getElementById('save-calendar-btn');
  const calendarFeedback = document.getElementById('calendar-feedback');

  if (calendarBtn) {
    calendarBtn.addEventListener('click', () => {
      const icsLines = [
        'BEGIN:VCALENDAR',
        'VERSION:2.0',
        'PRODID:-//Be Min Thoi Noi//VI',
        'CALSCALE:GREGORIAN',
        'METHOD:PUBLISH',
        'BEGIN:VEVENT',
        `UID:min-thoi-noi-20261205-${partyStartCompact}@uyenlinh`,
        'DTSTAMP:20261130T080000Z',
        `DTSTART;TZID=Asia/Ho_Chi_Minh:20261205T${partyStartCompact}`,
        `DTEND;TZID=Asia/Ho_Chi_Minh:20261205T${partyEndCompact}`,
        'SUMMARY:Tiệc Thôi Nôi Bé Uyên Linh (Min)',
        `DESCRIPTION:Mừng thôi nôi bé Uyên Linh (Min) - Thứ Bảy 05/12/2026 (nhằm 27/10 năm Bính Ngọ) vào lúc ${partyTimeLabel}. Bản đồ: https://maps.app.goo.gl/2e5DtMiEHSDt7Dyp9`,
        'LOCATION:Tại tư gia gia đình bé Min (https://maps.app.goo.gl/2e5DtMiEHSDt7Dyp9)',
        'END:VEVENT',
        'END:VCALENDAR',
      ];

      const filename = `Thoi-Noi-Be-Min-2026-${partyTimeLabel}.ics`;
      const blob = new Blob([icsLines.join('\r\n')], { type: 'text/calendar;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = filename;
      document.body.appendChild(link);
      link.click();
      link.remove();
      URL.revokeObjectURL(url);

      if (calendarFeedback) {
        calendarFeedback.textContent = `Đã tải tệp lịch hẹn "${filename}"!`;
      }
      launchConfetti(45);
    });
  }

  /* =========================================================
     5. Gallery Filtering & Lightbox
     ========================================================= */
  const filterBtns = document.querySelectorAll('.filter-btn');
  const photoCards = Array.from(document.querySelectorAll('.photo-card'));
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxCaption = document.getElementById('lightbox-caption');
  const lightboxCounter = document.getElementById('lightbox-counter');
  const lightboxClose = document.getElementById('lightbox-close');
  const lightboxPrev = document.getElementById('lightbox-prev');
  const lightboxNext = document.getElementById('lightbox-next');

  let currentCategory = 'all';
  let visibleTriggers = [];
  let activeIndex = 0;

  function refreshVisibleTriggers() {
    visibleTriggers = photoCards
      .filter((card) => !card.classList.contains('is-hidden'))
      .map((card) => card.querySelector('.photo-trigger'))
      .filter(Boolean);
  }

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      currentCategory = btn.dataset.filter || 'all';
      filterBtns.forEach((b) => {
        const selected = b === btn;
        b.classList.toggle('active', selected);
        b.setAttribute('aria-selected', String(selected));
      });

      let visibleOrder = 0;
      photoCards.forEach((card) => {
        const match = currentCategory === 'all' || card.dataset.category === currentCategory;
        card.classList.toggle('is-hidden', !match);
        card.classList.remove('is-filtering-in');
        if (match) {
          card.style.animationDelay = `${Math.min(visibleOrder * 45, 240)}ms`;
          void card.offsetWidth;
          card.classList.add('is-filtering-in');
          visibleOrder += 1;
        }
      });

      refreshVisibleTriggers();
    });
  });

  function renderLightbox(index) {
    if (!visibleTriggers.length || !lightboxImg) return;
    activeIndex = (index + visibleTriggers.length) % visibleTriggers.length;
    const trigger = visibleTriggers[activeIndex];
    const img = trigger.querySelector('img');
    if (!img) return;

    lightboxImg.src = img.getAttribute('src') || '';
    lightboxImg.alt = img.getAttribute('alt') || '';
    if (lightboxCaption) {
      lightboxCaption.textContent = trigger.dataset.caption || img.alt || '';
    }
    if (lightboxCounter) {
      lightboxCounter.textContent = `${activeIndex + 1} / ${visibleTriggers.length}`;
    }
  }

  function openLightbox(trigger) {
    refreshVisibleTriggers();
    const index = visibleTriggers.indexOf(trigger);
    if (index === -1 || !lightbox) return;
    renderLightbox(index);
    lightbox.hidden = false;
    document.body.style.overflow = 'hidden';
    if (lightboxClose) lightboxClose.focus();
  }

  function closeLightbox() {
    if (!lightbox) return;
    lightbox.hidden = true;
    document.body.style.overflow = '';
  }

  photoCards.forEach((card) => {
    const trigger = card.querySelector('.photo-trigger');
    if (trigger) {
      trigger.addEventListener('click', () => openLightbox(trigger));
    }
  });

  if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
  if (lightboxPrev) lightboxPrev.addEventListener('click', () => renderLightbox(activeIndex - 1));
  if (lightboxNext) lightboxNext.addEventListener('click', () => renderLightbox(activeIndex + 1));

  if (lightbox) {
    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) closeLightbox();
    });

    let touchStartX = 0;
    lightbox.addEventListener('touchstart', (e) => {
      touchStartX = e.changedTouches[0].clientX;
    }, { passive: true });

    lightbox.addEventListener('touchend', (e) => {
      const dx = e.changedTouches[0].clientX - touchStartX;
      if (Math.abs(dx) > 45) {
        renderLightbox(dx > 0 ? activeIndex - 1 : activeIndex + 1);
      }
    }, { passive: true });
  }

  document.addEventListener('keydown', (e) => {
    if (!lightbox || lightbox.hidden) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') renderLightbox(activeIndex - 1);
    if (e.key === 'ArrowRight') renderLightbox(activeIndex + 1);
  });

  refreshVisibleTriggers();

  /* =========================================================
     6. Guestbook Wishes Wall (Excel Online / Google Sheets + localStorage)
     ========================================================= */
  const STORAGE_KEY = 'min_thoi_noi_wishes_v1';
  const defaultWishes = [
    {
      name: 'Ông Bà Nội & Ngoại',
      relation: 'Ông Bà',
      sticker: '🎂',
      message: 'Chúc cháu gái Uyên Linh của ông bà hay ăn chóng lớn, luôn khỏe mạnh, bình an và lúc nào cũng cười tươi như hoa nhé!',
    },
    {
      name: 'Cô Thảo',
      relation: 'Cô Chú / Bác',
      sticker: '🌸',
      message: 'Mừng bé Min tròn 1 tuổi! Chúc công chúa nhỏ một đời an nhiên, thông minh và đáng yêu mãi nha.',
    },
    {
      name: 'Chú Minh & Cô Hân',
      relation: 'Bạn Của Ba Mẹ',
      sticker: '🧸',
      message: 'Hẹn gặp bé Min vào Thứ Bảy 05/12 nhé! Chúc con sinh nhật đầu tiên thật rộn ràng tiếng cười.',
    },
    {
      name: 'Bác Hai',
      relation: 'Cô Chú / Bác',
      sticker: '🪷',
      message: 'Nhìn ảnh cô bé đầm sen cưng xỉu! Chúc Uyên Linh bước sang tuổi mới ngoan ngoãn và thật nhiều niềm vui.',
    },
  ];

  const wishForm = document.getElementById('wish-form');
  const wishNameInput = document.getElementById('wish-name');
  const wishRelationSelect = document.getElementById('wish-relation');
  const wishMessageInput = document.getElementById('wish-message');
  const wishSubmitBtn = document.getElementById('wish-submit-btn');
  const wishStatus = document.getElementById('wish-status');
  const wishesListEl = document.getElementById('wishes-list');
  const wishCountEl = document.getElementById('wish-count');
  const wishesSyncBadge = document.getElementById('wishes-sync-badge');
  const exportCsvBtn = document.getElementById('export-csv-btn');
  const stickerBtns = document.querySelectorAll('.sticker-btn');
  let selectedSticker = '🎂';
  const hasSheetApi = Boolean(WISHES_SHEET_API_URL.trim());

  if (wishesSyncBadge) {
    wishesSyncBadge.textContent = hasSheetApi
      ? 'Đồng bộ Excel Online'
      : 'Lưu tạm (chưa nối Excel Online)';
  }

  stickerBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      selectedSticker = btn.dataset.sticker || '🎂';
      stickerBtns.forEach((b) => {
        const isCurrent = b === btn;
        b.classList.toggle('active', isCurrent);
        b.setAttribute('aria-pressed', String(isCurrent));
      });
    });
  });

  function loadWishes() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return [...defaultWishes];
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) && parsed.length ? parsed : [...defaultWishes];
    } catch {
      return [...defaultWishes];
    }
  }

  function saveWishes(wishes) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(wishes));
    } catch {
      // Ignore storage quota errors in restricted browsing modes
    }
  }

  function formatLocalTimestamp() {
    const now = new Date();
    return now.toLocaleString('vi-VN', {
      hour12: false,
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  }

  function renderWishes(wishes, highlightFirst = false) {
    if (!wishesListEl) return;
    wishesListEl.innerHTML = '';

    wishes.forEach((wish, index) => {
      const article = document.createElement('article');
      article.className = highlightFirst && index === 0 ? 'wish-item is-new' : 'wish-item';

      const head = document.createElement('div');
      head.className = 'wish-item-head';

      const authorWrap = document.createElement('div');
      authorWrap.className = 'wish-author';

      const stickerSpan = document.createElement('span');
      stickerSpan.className = 'wish-sticker';
      stickerSpan.textContent = wish.sticker || '🎂';

      const nameSpan = document.createElement('span');
      nameSpan.textContent = wish.name || 'Khách quý';

      authorWrap.append(stickerSpan, nameSpan);

      const relSpan = document.createElement('span');
      relSpan.className = 'wish-relation';
      relSpan.textContent = wish.relation || 'Lời chúc';

      head.append(authorWrap, relSpan);

      const textP = document.createElement('p');
      textP.className = 'wish-text';
      textP.textContent = wish.message || '';

      article.append(head, textP);

      if (wish.timestamp) {
        const timeEl = document.createElement('time');
        timeEl.className = 'wish-time';
        timeEl.textContent = wish.timestamp;
        article.appendChild(timeEl);
      }

      wishesListEl.appendChild(article);
    });

    if (wishCountEl) {
      wishCountEl.textContent = String(wishes.length);
    }
  }

  async function fetchOnlineWishes() {
    if (!hasSheetApi) return;
    try {
      const response = await fetch(WISHES_SHEET_API_URL.trim(), { method: 'GET' });
      if (!response.ok) return;
      const data = await response.json();
      if (data && data.status === 'ok' && Array.isArray(data.wishes)) {
        wishesState = data.wishes.length ? data.wishes : [...defaultWishes];
        saveWishes(wishesState);
        renderWishes(wishesState);
      }
    } catch {
      if (wishesSyncBadge) {
        wishesSyncBadge.textContent = 'Đang dùng bản lưu tạm';
      }
    }
  }

  function escapeCsvCell(value) {
    const str = String(value ?? '');
    return `"${str.replace(/"/g, '""')}"`;
  }

  if (exportCsvBtn) {
    exportCsvBtn.addEventListener('click', () => {
      const header = ['Thời gian', 'Tên', 'Xưng hô', 'Sticker', 'Lời chúc'];
      const rows = wishesState.map((w) => [
        w.timestamp || '',
        w.name || '',
        w.relation || '',
        w.sticker || '',
        w.message || '',
      ]);
      const csvContent = '\uFEFF' + [header, ...rows].map((row) => row.map(escapeCsvCell).join(',')).join('\r\n');
      const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = 'Loi-Chuc-Thoi-Noi-Be-Min.csv';
      document.body.appendChild(link);
      link.click();
      link.remove();
      URL.revokeObjectURL(url);
    });
  }

  let wishesState = loadWishes();
  renderWishes(wishesState);
  fetchOnlineWishes();

  if (wishForm) {
    wishForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const name = (wishNameInput?.value || '').trim();
      const relation = wishRelationSelect?.value || 'Bạn Của Ba Mẹ';
      const message = (wishMessageInput?.value || '').trim();

      if (!name || !message) {
        if (wishStatus) {
          wishStatus.textContent = 'Bạn vui lòng nhập tên và lời chúc dành cho bé Min nhé!';
          wishStatus.classList.add('is-error');
        }
        return;
      }

      const payload = {
        name,
        relation,
        sticker: selectedSticker,
        message,
      };

      if (!hasSheetApi) {
        const localWish = { ...payload, timestamp: formatLocalTimestamp() };
        wishesState = [localWish, ...wishesState];
        saveWishes(wishesState);
        renderWishes(wishesState, true);
        wishForm.reset();
        if (wishStatus) {
          wishStatus.textContent = 'Cảm ơn bạn đã gửi lời chúc thật ngọt ngào đến bé Min! 💖';
          wishStatus.classList.remove('is-error');
        }
        launchConfetti(80);
        return;
      }

      if (wishSubmitBtn) {
        wishSubmitBtn.disabled = true;
        wishSubmitBtn.textContent = 'Đang gửi lời chúc...';
      }

      try {
        const response = await fetch(WISHES_SHEET_API_URL.trim(), {
          method: 'POST',
          headers: { 'Content-Type': 'text/plain;charset=utf-8' },
          body: JSON.stringify(payload),
        });
        const data = await response.json();
        if (!response.ok || !data || data.status !== 'ok') {
          throw new Error('Sheet API error');
        }

        const savedWish = data.wish || { ...payload, timestamp: formatLocalTimestamp() };
        wishesState = [savedWish, ...wishesState];
        saveWishes(wishesState);
        renderWishes(wishesState, true);
        wishForm.reset();
        if (wishStatus) {
          wishStatus.textContent = 'Đã gửi và lưu lời chúc vào Excel Online! 💖';
          wishStatus.classList.remove('is-error');
        }
        launchConfetti(80);
      } catch {
        const fallbackWish = { ...payload, timestamp: formatLocalTimestamp() };
        wishesState = [fallbackWish, ...wishesState];
        saveWishes(wishesState);
        renderWishes(wishesState, true);
        wishForm.reset();
        if (wishStatus) {
          wishStatus.textContent = 'Không kết nối được Excel Online lúc này — đã lưu lời chúc tạm trên máy của bạn!';
          wishStatus.classList.add('is-error');
        }
      } finally {
        if (wishSubmitBtn) {
          wishSubmitBtn.disabled = false;
          wishSubmitBtn.textContent = 'Gửi Lời Chúc Yêu Thương 💌';
        }
      }
    });
  }

  /* =========================================================
     7. Scroll Reveal Animation, Ambient Petals & Scroll To Top
     ========================================================= */
  document.querySelectorAll('.countdown-card, .milestone-card, .photo-card').forEach((card, idx) => {
    card.style.setProperty('--reveal-delay', `${(idx % 4) * 70}ms`);
  });

  if (!prefersReducedMotion) {
    const ambientLayer = document.createElement('div');
    ambientLayer.className = 'ambient-layer';
    ambientLayer.setAttribute('aria-hidden', 'true');
    const icons = ['🌸', '✨', '💛', '🤍', '🌸', '✨', '💛', '🎀'];
    const edgeLefts = ['2%', '5%', '3%', '6%', '93%', '96%', '92%', '95%'];

    icons.forEach((icon, i) => {
      const span = document.createElement('span');
      span.className = 'ambient-item';
      span.textContent = icon;
      span.style.left = edgeLefts[i];
      span.style.fontSize = `${13 + (i % 3) * 3}px`;
      span.style.animationDuration = `${13 + (i % 4) * 2.5}s`;
      span.style.animationDelay = `${-i * 2.1}s`;
      ambientLayer.appendChild(span);
    });

    document.body.prepend(ambientLayer);
  }

  const revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    revealEls.forEach((el) => observer.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('is-visible'));
  }

  document.querySelectorAll('.js-scroll-top, a[href="#top"]').forEach((el) => {
    el.addEventListener('click', (e) => {
      e.preventDefault();
      if (navMenu && navToggle) {
        navMenu.classList.remove('is-open');
        navToggle.setAttribute('aria-expanded', 'false');
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  });

  const floatingTopBtn = document.getElementById('floating-top-btn');
  if (floatingTopBtn) {
    const toggleFloatingTop = () => {
      floatingTopBtn.hidden = window.scrollY < 320;
    };
    window.addEventListener('scroll', toggleFloatingTop, { passive: true });
    toggleFloatingTop();
  }

  /* =========================================================
     8. Happy Birthday Music Box (Web Audio API)
     ========================================================= */
  const musicToggleBtn = document.getElementById('music-toggle-btn');
  const AudioCtx = window.AudioContext || window.webkitAudioContext;
  let audioCtx = null;
  let isMusicPlaying = false;
  let userMuted = false;
  let iosUnlocked = false;
  let wasPlayingBeforeHide = false;
  let melodyTimer = null;
  let activeNodes = [];
  let unlockBound = false;

  const NOTE_FREQ = {
    C4: 261.63,
    F4: 349.23,
    G4: 392.0,
    A4: 440.0,
    B4: 493.88,
    C5: 523.25,
    D5: 587.33,
    E5: 659.25,
    F5: 698.46,
    G5: 783.99,
  };

  // Giai điệu Happy Birthday To You (C major) kèm nốt bass nhẹ nhàng
  const HAPPY_BIRTHDAY_MELODY = [
    { note: 'G4', beats: 0.75, bass: 'C4' },
    { note: 'G4', beats: 0.25 },
    { note: 'A4', beats: 1 },
    { note: 'G4', beats: 1 },
    { note: 'C5', beats: 1 },
    { note: 'B4', beats: 2, bass: 'G4' },

    { note: 'G4', beats: 0.75, bass: 'G4' },
    { note: 'G4', beats: 0.25 },
    { note: 'A4', beats: 1 },
    { note: 'G4', beats: 1 },
    { note: 'D5', beats: 1 },
    { note: 'C5', beats: 2, bass: 'C4' },

    { note: 'G4', beats: 0.75, bass: 'C4' },
    { note: 'G4', beats: 0.25 },
    { note: 'G5', beats: 1 },
    { note: 'E5', beats: 1 },
    { note: 'C5', beats: 1 },
    { note: 'B4', beats: 1 },
    { note: 'A4', beats: 1.5, bass: 'F4' },

    { note: 'F5', beats: 0.75, bass: 'F4' },
    { note: 'F5', beats: 0.25 },
    { note: 'E5', beats: 1 },
    { note: 'C5', beats: 1 },
    { note: 'D5', beats: 1, bass: 'G4' },
    { note: 'C5', beats: 2.5, bass: 'C4' },
  ];

  function updateMusicButtonUI() {
    if (!musicToggleBtn) return;
    musicToggleBtn.classList.toggle('is-playing', isMusicPlaying);
    musicToggleBtn.classList.toggle('is-muted', !isMusicPlaying);
    musicToggleBtn.setAttribute('aria-pressed', String(isMusicPlaying));
    musicToggleBtn.textContent = isMusicPlaying ? '🎵' : '🔇';
    musicToggleBtn.title = isMusicPlaying
      ? 'Đang phát nhạc Happy Birthday (bấm để tắt)'
      : 'Đã tắt nhạc (bấm để mở Happy Birthday)';
  }

  function ensureAudioContext() {
    if (!AudioCtx) return null;
    if (!audioCtx) {
      audioCtx = new AudioCtx();
    }
    return audioCtx;
  }

  function unlockIosAudio(ctx) {
    if (iosUnlocked || !ctx) return;
    try {
      const buffer = ctx.createBuffer(1, 1, 22050);
      const source = ctx.createBufferSource();
      source.buffer = buffer;
      source.connect(ctx.destination);
      source.start(0);
      iosUnlocked = true;
    } catch {
      // Ignore if context is not ready yet
    }
  }

  function clearScheduledAudio() {
    if (melodyTimer) {
      clearTimeout(melodyTimer);
      melodyTimer = null;
    }
    activeNodes.forEach((node) => {
      try {
        node.stop();
      } catch {
        // Ignore already stopped oscillators
      }
      try {
        node.disconnect();
      } catch {
        // Ignore disconnect errors
      }
    });
    activeNodes = [];
  }

  function playMusicBoxNote(freq, startTime, durationSec, volume = 0.14) {
    if (!audioCtx || !freq) return;

    const oscMain = audioCtx.createOscillator();
    const oscBell = audioCtx.createOscillator();
    const gain = audioCtx.createGain();

    oscMain.type = 'triangle';
    oscMain.frequency.setValueAtTime(freq, startTime);

    oscBell.type = 'sine';
    oscBell.frequency.setValueAtTime(freq * 2, startTime);

    const bellGain = audioCtx.createGain();
    bellGain.gain.setValueAtTime(0.22, startTime);

    gain.gain.setValueAtTime(0.0001, startTime);
    gain.gain.exponentialRampToValueAtTime(volume, startTime + 0.025);
    gain.gain.exponentialRampToValueAtTime(0.0001, startTime + durationSec);

    oscMain.connect(gain);
    oscBell.connect(bellGain);
    bellGain.connect(gain);
    gain.connect(audioCtx.destination);

    oscMain.start(startTime);
    oscBell.start(startTime);
    oscMain.stop(startTime + durationSec + 0.03);
    oscBell.stop(startTime + durationSec + 0.03);

    activeNodes.push(oscMain, oscBell);
  }

  function scheduleMelodyLoop() {
    if (!isMusicPlaying || !audioCtx || audioCtx.state !== 'running') return;

    const beatSec = 0.46;
    let cursor = audioCtx.currentTime + 0.06;

    HAPPY_BIRTHDAY_MELODY.forEach((step) => {
      const dur = step.beats * beatSec;
      playMusicBoxNote(NOTE_FREQ[step.note], cursor, Math.max(0.22, dur * 0.95), 0.13);
      if (step.bass && NOTE_FREQ[step.bass]) {
        playMusicBoxNote(NOTE_FREQ[step.bass], cursor, Math.max(0.35, dur * 1.15), 0.045);
      }
      cursor += dur;
    });

    const totalMs = (cursor - audioCtx.currentTime + 0.35) * 1000;
    melodyTimer = setTimeout(() => {
      activeNodes = [];
      if (isMusicPlaying && audioCtx && audioCtx.state === 'running') {
        scheduleMelodyLoop();
      }
    }, totalMs);
  }

  function startMelodyPlayback() {
    if (isMusicPlaying || userMuted || !audioCtx || audioCtx.state !== 'running') return;
    isMusicPlaying = true;
    updateMusicButtonUI();
    scheduleMelodyLoop();
  }

  function stopMusic() {
    isMusicPlaying = false;
    clearScheduledAudio();
    updateMusicButtonUI();
  }

  const unlockEvents = ['pointerdown', 'touchstart', 'click', 'keydown'];

  function removeUnlockListeners(handler) {
    unlockEvents.forEach((evt) => document.removeEventListener(evt, handler));
    unlockBound = false;
  }

  function unlockAndStartMusic() {
    const ctx = ensureAudioContext();
    if (!ctx || userMuted) return;

    unlockIosAudio(ctx);

    if (ctx.state === 'running') {
      startMelodyPlayback();
      return;
    }

    try {
      const resumePromise = ctx.resume();
      if (resumePromise && typeof resumePromise.then === 'function') {
        resumePromise
          .then(() => {
            if (!userMuted && ctx.state === 'running') {
              startMelodyPlayback();
            }
          })
          .catch(() => {});
      }
    } catch {
      // Ignore resume error; next gesture will retry
    }
  }

  function bindUnlockInteraction() {
    if (unlockBound || userMuted) return;
    unlockBound = true;

    const handleUnlock = (e) => {
      if (musicToggleBtn && e.target instanceof Node && musicToggleBtn.contains(e.target)) {
        return;
      }
      if (userMuted) {
        removeUnlockListeners(handleUnlock);
        return;
      }
      unlockAndStartMusic();
      if (audioCtx && audioCtx.state === 'running') {
        removeUnlockListeners(handleUnlock);
      }
    };

    unlockEvents.forEach((evt) => {
      document.addEventListener(evt, handleUnlock, { passive: true });
    });
  }

  function tryAutoplayMusic() {
    updateMusicButtonUI();
    const ctx = ensureAudioContext();
    if (!ctx) return;

    if (ctx.state === 'running') {
      startMelodyPlayback();
      return;
    }

    // Luôn gắn lắng nghe chạm đầu tiên ngay lập tức, không await resume()
    bindUnlockInteraction();

    try {
      const resumePromise = ctx.resume();
      if (resumePromise && typeof resumePromise.then === 'function') {
        resumePromise
          .then(() => {
            if (!userMuted && ctx.state === 'running') {
              startMelodyPlayback();
            }
          })
          .catch(() => {});
      }
    } catch {
      // Ignore; waiting for user interaction
    }
  }

  if (musicToggleBtn) {
    musicToggleBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      if (isMusicPlaying) {
        userMuted = true;
        wasPlayingBeforeHide = false;
        stopMusic();
      } else {
        userMuted = false;
        unlockAndStartMusic();
      }
    });
  }

  document.addEventListener('visibilitychange', () => {
    if (!audioCtx) return;
    if (document.hidden) {
      if (isMusicPlaying) {
        wasPlayingBeforeHide = true;
        clearScheduledAudio();
        isMusicPlaying = false;
        updateMusicButtonUI();
        try {
          audioCtx.suspend();
        } catch {
          // Ignore suspend error
        }
      }
    } else if (wasPlayingBeforeHide && !userMuted) {
      wasPlayingBeforeHide = false;
      unlockAndStartMusic();
    }
  });

  const babyVideo = document.getElementById('baby-video');
  let wasPlayingBeforeVideo = false;

  if (babyVideo) {
    babyVideo.addEventListener('play', () => {
      if (isMusicPlaying) {
        wasPlayingBeforeVideo = true;
        stopMusic();
      }
    });

    const resumeMusicAfterVideo = () => {
      if (wasPlayingBeforeVideo && !userMuted) {
        wasPlayingBeforeVideo = false;
        unlockAndStartMusic();
      }
    };

    babyVideo.addEventListener('pause', resumeMusicAfterVideo);
    babyVideo.addEventListener('ended', resumeMusicAfterVideo);
  }

  tryAutoplayMusic();

  /* =========================================================
     9. Interactive Photo Slideshow
     ========================================================= */
  const slideshowCard = document.getElementById('slideshow-card');
  const slideshowStage = document.getElementById('slideshow-stage');
  const slideThumbsWrap = document.getElementById('slideshow-thumbs');
  const slideItems = Array.from(document.querySelectorAll('.slide-item'));
  const slideThumbs = Array.from(document.querySelectorAll('.slide-thumb'));
  const slidePrevBtn = document.getElementById('slide-prev');
  const slideNextBtn = document.getElementById('slide-next');
  const slidePlayToggle = document.getElementById('slide-play-toggle');
  const slideCounterEl = document.getElementById('slideshow-counter');
  const slideBadgeEl = document.getElementById('slideshow-badge');
  const slideCaptionEl = document.getElementById('slideshow-caption');
  const slideProgressEl = document.getElementById('slideshow-progress');

  if (slideItems.length > 0) {
    const SLIDE_INTERVAL_MS = 4200;
    let slideIndex = 0;
    let slideAutoplay = !prefersReducedMotion;
    let slideHovered = false;
    let slideTimer = null;

    function updatePlayButton() {
      if (!slidePlayToggle) return;
      slidePlayToggle.setAttribute('aria-pressed', String(slideAutoplay));
      slidePlayToggle.textContent = slideAutoplay ? '⏸ Tạm dừng' : '▶ Tự động chạy';
    }

    function restartProgressBar() {
      if (!slideProgressEl) return;
      slideProgressEl.style.transition = 'none';
      slideProgressEl.style.width = '0%';
      void slideProgressEl.offsetWidth;
      if (slideAutoplay && !slideHovered && !document.hidden) {
        slideProgressEl.style.transition = `width ${SLIDE_INTERVAL_MS}ms linear`;
        slideProgressEl.style.width = '100%';
      }
    }

    function showSlide(nextIdx) {
      slideIndex = (nextIdx + slideItems.length) % slideItems.length;
      const activeSlide = slideItems[slideIndex];

      slideItems.forEach((item, i) => {
        item.classList.toggle('is-active', i === slideIndex);
      });

      slideThumbs.forEach((thumb, i) => {
        const isCurrent = i === slideIndex;
        thumb.classList.toggle('is-active', isCurrent);
        if (isCurrent && slideThumbsWrap) {
          const targetLeft = thumb.offsetLeft - (slideThumbsWrap.clientWidth / 2) + (thumb.clientWidth / 2);
          slideThumbsWrap.scrollTo({ left: Math.max(0, targetLeft), behavior: 'smooth' });
        }
      });

      if (slideCounterEl) {
        slideCounterEl.textContent = `${slideIndex + 1} / ${slideItems.length}`;
      }
      if (slideBadgeEl && activeSlide) {
        slideBadgeEl.textContent = activeSlide.dataset.tag || 'Kỷ Niệm';
      }
      if (slideCaptionEl && activeSlide) {
        slideCaptionEl.textContent = activeSlide.dataset.caption || '';
      }

      restartProgressBar();
    }

    function stopSlideTimer() {
      if (slideTimer) {
        clearInterval(slideTimer);
        slideTimer = null;
      }
      if (slideProgressEl) {
        slideProgressEl.style.transition = 'none';
        slideProgressEl.style.width = '0%';
      }
    }

    function startSlideTimer() {
      stopSlideTimer();
      if (!slideAutoplay || slideHovered || document.hidden) return;
      restartProgressBar();
      slideTimer = setInterval(() => {
        showSlide(slideIndex + 1);
      }, SLIDE_INTERVAL_MS);
    }

    if (slidePrevBtn) {
      slidePrevBtn.addEventListener('click', () => {
        showSlide(slideIndex - 1);
        startSlideTimer();
      });
    }

    if (slideNextBtn) {
      slideNextBtn.addEventListener('click', () => {
        showSlide(slideIndex + 1);
        startSlideTimer();
      });
    }

    if (slidePlayToggle) {
      slidePlayToggle.addEventListener('click', () => {
        slideAutoplay = !slideAutoplay;
        updatePlayButton();
        if (slideAutoplay) {
          startSlideTimer();
        } else {
          stopSlideTimer();
        }
      });
    }

    slideThumbs.forEach((thumb, idx) => {
      thumb.addEventListener('click', () => {
        showSlide(idx);
        startSlideTimer();
      });
    });

    if (slideshowCard) {
      slideshowCard.addEventListener('mouseenter', () => {
        slideHovered = true;
        stopSlideTimer();
      });
      slideshowCard.addEventListener('mouseleave', () => {
        slideHovered = false;
        startSlideTimer();
      });
    }

    if (slideshowStage) {
      let slideTouchX = 0;
      slideshowStage.addEventListener('touchstart', (e) => {
        slideTouchX = e.changedTouches[0].clientX;
      }, { passive: true });
      slideshowStage.addEventListener('touchend', (e) => {
        const dx = e.changedTouches[0].clientX - slideTouchX;
        if (Math.abs(dx) > 45) {
          showSlide(dx > 0 ? slideIndex - 1 : slideIndex + 1);
          startSlideTimer();
        }
      }, { passive: true });
    }

    document.addEventListener('visibilitychange', () => {
      if (document.hidden) {
        stopSlideTimer();
      } else {
        startSlideTimer();
      }
    });

    updatePlayButton();
    showSlide(0);
    startSlideTimer();
  }
})();
