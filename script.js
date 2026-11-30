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
     2. Pastel Confetti Canvas
     ========================================================= */
  const canvas = document.getElementById('confetti-canvas');
  const ctx = canvas ? canvas.getContext('2d') : null;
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

  function animateConfetti() {
    if (!canvas || !ctx) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    particles = particles.filter((p) => p.opacity > 0.02 && p.y < canvas.height + 30);

    particles.forEach((p) => {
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
    btn.addEventListener('click', () => launchConfetti(90));
  });

  /* =========================================================
     3. Live Countdown to 2026-12-05T10:30:00+07:00
     ========================================================= */
  const targetTime = new Date('2026-12-05T10:30:00+07:00').getTime();
  const daysEl = document.getElementById('cd-days');
  const hoursEl = document.getElementById('cd-hours');
  const minutesEl = document.getElementById('cd-minutes');
  const secondsEl = document.getElementById('cd-seconds');
  const doneBanner = document.getElementById('countdown-done');

  function pad(num) {
    return String(num).padStart(2, '0');
  }

  function updateCountdown() {
    if (!daysEl || !hoursEl || !minutesEl || !secondsEl) return;
    const diff = targetTime - Date.now();

    if (diff <= 0) {
      daysEl.textContent = '00';
      hoursEl.textContent = '00';
      minutesEl.textContent = '00';
      secondsEl.textContent = '00';
      if (doneBanner) doneBanner.hidden = false;
      return;
    }

    const totalSeconds = Math.floor(diff / 1000);
    const days = Math.floor(totalSeconds / 86400);
    const hours = Math.floor((totalSeconds % 86400) / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;

    daysEl.textContent = pad(days);
    hoursEl.textContent = pad(hours);
    minutesEl.textContent = pad(minutes);
    secondsEl.textContent = pad(seconds);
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
        'UID:min-thoi-noi-20261205@uyenlinh',
        'DTSTAMP:20261130T080000Z',
        'DTSTART;TZID=Asia/Ho_Chi_Minh:20261205T103000',
        'DTEND;TZID=Asia/Ho_Chi_Minh:20261205T140000',
        'SUMMARY:Tiệc Thôi Nôi Bé Uyên Linh (Min)',
        'DESCRIPTION:Mừng thôi nôi bé Uyên Linh (Min) - Thứ Bảy 05/12/2026 (nhằm 27/10 năm Bính Ngọ) vào lúc 10h30. Bản đồ: https://maps.app.goo.gl/2e5DtMiEHSDt7Dyp9',
        'LOCATION:Tại tư gia gia đình bé Min (https://maps.app.goo.gl/2e5DtMiEHSDt7Dyp9)',
        'END:VEVENT',
        'END:VCALENDAR',
      ];

      const blob = new Blob([icsLines.join('\r\n')], { type: 'text/calendar;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = 'Thoi-Noi-Be-Min-2026.ics';
      document.body.appendChild(link);
      link.click();
      link.remove();
      URL.revokeObjectURL(url);

      if (calendarFeedback) {
        calendarFeedback.textContent = 'Đã tải tệp lịch hẹn "Thoi-Noi-Be-Min-2026.ics"!';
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

      photoCards.forEach((card) => {
        const match = currentCategory === 'all' || card.dataset.category === currentCategory;
        card.classList.toggle('is-hidden', !match);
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
      message: 'Hẹn gặp bé Min vào sáng Thứ Bảy 05/12 lúc 10h30 nhé! Chúc con sinh nhật đầu tiên thật rộn ràng tiếng cười.',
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

  function renderWishes(wishes) {
    if (!wishesListEl) return;
    wishesListEl.innerHTML = '';

    wishes.forEach((wish) => {
      const article = document.createElement('article');
      article.className = 'wish-item';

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
        renderWishes(wishesState);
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
        renderWishes(wishesState);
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
        renderWishes(wishesState);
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
     7. Scroll Reveal Animation & Scroll To Top
     ========================================================= */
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
})();
