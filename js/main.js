/* ==========================================================================
   SUDIRA.CO.ID — INTERACTIVE SCRIPTS
   Handles sticky navbar, mobile drawer, video lightbox, company profile modal,
   service carousel, scroll-reveal animations, and back-to-top button.
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  initStickyHeader();
  initMobileDrawer();
  initScrollReveal();
  initVideoLightbox();
  initProfileModal();
  initProductCarousel();
  initContactForm();
  initBackToTop();
});

/* --------------------------------------------------------------------------
   1. Sticky Header & Back-to-Top Visibility
   -------------------------------------------------------------------------- */
function initStickyHeader() {
  const header = document.getElementById('wrapper-navbar');
  if (!header) return;

  const onScroll = () => {
    header.classList.toggle('is-scrolled', window.scrollY > 20);
  };

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
}

function initBackToTop() {
  const btn = document.getElementById('backToTop');
  if (!btn) return;

  const onScroll = () => {
    btn.classList.toggle('is-visible', window.scrollY > 360);
  };

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

/* --------------------------------------------------------------------------
   2. Mobile Navigation Drawer & Submenu Accordion
   -------------------------------------------------------------------------- */
function initMobileDrawer() {
  const toggleBtn = document.getElementById('mobileMenuToggle');
  const closeBtn = document.getElementById('mobileDrawerClose');
  const drawer = document.getElementById('mobileDrawer');
  const backdrop = document.getElementById('mobileBackdrop');

  if (!toggleBtn || !drawer || !backdrop) return;

  const openDrawer = () => {
    drawer.hidden = false;
    backdrop.hidden = false;
    toggleBtn.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
  };

  const closeDrawer = () => {
    drawer.hidden = true;
    backdrop.hidden = true;
    toggleBtn.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  };

  toggleBtn.addEventListener('click', openDrawer);
  closeBtn?.addEventListener('click', closeDrawer);
  backdrop.addEventListener('click', closeDrawer);

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !drawer.hidden) {
      closeDrawer();
    }
  });

  const subToggles = drawer.querySelectorAll('.mobile-sub-toggle');
  subToggles.forEach((btn) => {
    btn.addEventListener('click', () => {
      const submenu = btn.nextElementSibling;
      if (!submenu) return;
      const expanded = btn.getAttribute('aria-expanded') === 'true';
      btn.setAttribute('aria-expanded', String(!expanded));
      submenu.hidden = expanded;
    });
  });
}

/* --------------------------------------------------------------------------
   3. Scroll Reveal Animations
   -------------------------------------------------------------------------- */
function initScrollReveal() {
  const elements = document.querySelectorAll('.reveal');
  if (!elements.length) return;

  if (!('IntersectionObserver' in window)) {
    elements.forEach((el) => el.classList.add('is-visible'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -30px 0px' }
  );

  elements.forEach((el) => observer.observe(el));
}

/* --------------------------------------------------------------------------
   4. YouTube Video Lightbox Modal
   -------------------------------------------------------------------------- */
function initVideoLightbox() {
  const modal = document.getElementById('videoModal');
  const backdrop = document.getElementById('videoModalBackdrop');
  const closeBtn = document.getElementById('videoModalClose');
  const frame = document.getElementById('videoModalFrame');
  const titleEl = document.getElementById('videoModalTitle');
  const triggers = document.querySelectorAll('[data-video-id]');

  if (!modal || !frame || !triggers.length) return;

  const openModal = (videoId, title) => {
    if (titleEl) titleEl.textContent = title || 'Sudira Video';
    frame.src = `https://www.youtube.com/embed/${encodeURIComponent(videoId)}?autoplay=1&rel=0`;
    modal.hidden = false;
    document.body.style.overflow = 'hidden';
  };

  const closeModal = () => {
    modal.hidden = true;
    frame.src = '';
    document.body.style.overflow = '';
  };

  triggers.forEach((card) => {
    card.addEventListener('click', () => {
      const videoId = card.getAttribute('data-video-id');
      const title = card.getAttribute('data-video-title');
      if (videoId) openModal(videoId, title);
    });
  });

  closeBtn?.addEventListener('click', closeModal);
  backdrop?.addEventListener('click', closeModal);
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !modal.hidden) {
      closeModal();
    }
  });
}

/* --------------------------------------------------------------------------
   5. Company Profile & Motto S.U.D.I.R.A. Modal
   -------------------------------------------------------------------------- */
function initProfileModal() {
  const trigger = document.getElementById('openProfileModal');
  const modal = document.getElementById('profileModal');
  const backdrop = document.getElementById('profileModalBackdrop');
  const closeBtn = document.getElementById('profileModalClose');

  if (!trigger || !modal) return;

  const openModal = () => {
    modal.hidden = false;
    document.body.style.overflow = 'hidden';
  };

  const closeModal = () => {
    modal.hidden = true;
    document.body.style.overflow = '';
  };

  trigger.addEventListener('click', openModal);
  closeBtn?.addEventListener('click', closeModal);
  backdrop?.addEventListener('click', closeModal);
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !modal.hidden) {
      closeModal();
    }
  });
}

/* --------------------------------------------------------------------------
   6. Service Category Carousel (Infinite Loop + Dots + Autoplay + Drag)
   -------------------------------------------------------------------------- */
function initProductCarousel() {
  const viewport = document.getElementById('productCarousel');
  const track = document.getElementById('carouselTrack');
  const dotsContainer = document.getElementById('carouselDots');

  if (!viewport || !track || !dotsContainer) return;

  const originalSlides = Array.from(track.children);
  const totalSlides = originalSlides.length;
  if (totalSlides === 0) return;

  const cloneCount = totalSlides;
  const prependClones = originalSlides.slice(-cloneCount).map((node) => {
    const clone = node.cloneNode(true);
    clone.setAttribute('aria-hidden', 'true');
    clone.setAttribute('tabindex', '-1');
    return clone;
  });
  const appendClones = originalSlides.slice(0, cloneCount).map((node) => {
    const clone = node.cloneNode(true);
    clone.setAttribute('aria-hidden', 'true');
    clone.setAttribute('tabindex', '-1');
    return clone;
  });

  prependClones.reverse().forEach((clone) => track.insertBefore(clone, track.firstChild));
  appendClones.forEach((clone) => track.appendChild(clone));

  let currentIndex = cloneCount;
  let autoplayTimer = null;
  let isDragging = false;
  let startX = 0;
  let deltaX = 0;

  const dots = originalSlides.map((_, idx) => {
    const dot = document.createElement('button');
    dot.type = 'button';
    dot.className = 'carousel-dot';
    dot.setAttribute('role', 'tab');
    dot.setAttribute('aria-label', `Go to slide ${idx + 1}`);
    dot.addEventListener('click', () => {
      goToRealSlide(idx);
      restartAutoplay();
    });
    dotsContainer.appendChild(dot);
    return dot;
  });

  const getStepWidth = () => {
    const firstSlide = track.children[0];
    if (!firstSlide) return 0;
    const style = window.getComputedStyle(track);
    const gap = parseFloat(style.columnGap || style.gap || '20') || 20;
    return firstSlide.getBoundingClientRect().width + gap;
  };

  const updateDots = () => {
    const activeReal = ((currentIndex - cloneCount) % totalSlides + totalSlides) % totalSlides;
    dots.forEach((dot, idx) => {
      const isActive = idx === activeReal;
      dot.classList.toggle('is-active', isActive);
      dot.setAttribute('aria-selected', String(isActive));
    });
  };

  const applyTransform = (animate = true, extraOffset = 0) => {
    const step = getStepWidth();
    track.style.transition = animate ? 'transform 0.55s cubic-bezier(0.25, 0.8, 0.25, 1)' : 'none';
    track.style.transform = `translate3d(${-(currentIndex * step) + extraOffset}px, 0, 0)`;
    updateDots();
  };

  const goToRealSlide = (realIndex) => {
    currentIndex = cloneCount + realIndex;
    applyTransform(true);
  };

  const nextSlide = () => {
    currentIndex += 1;
    applyTransform(true);
  };

  const prevSlide = () => {
    currentIndex -= 1;
    applyTransform(true);
  };

  track.addEventListener('transitionend', () => {
    if (currentIndex >= cloneCount + totalSlides) {
      currentIndex -= totalSlides;
      applyTransform(false);
    } else if (currentIndex < cloneCount) {
      currentIndex += totalSlides;
      applyTransform(false);
    }
  });

  const startAutoplay = () => {
    stopAutoplay();
    autoplayTimer = window.setInterval(nextSlide, 5000);
  };

  const stopAutoplay = () => {
    if (autoplayTimer) {
      window.clearInterval(autoplayTimer);
      autoplayTimer = null;
    }
  };

  const restartAutoplay = () => {
    stopAutoplay();
    startAutoplay();
  };

  viewport.addEventListener('mouseenter', stopAutoplay);
  viewport.addEventListener('mouseleave', startAutoplay);

  viewport.addEventListener('pointerdown', (e) => {
    isDragging = true;
    startX = e.clientX;
    deltaX = 0;
    stopAutoplay();
  });

  window.addEventListener('pointermove', (e) => {
    if (!isDragging) return;
    deltaX = e.clientX - startX;
    applyTransform(false, deltaX);
  });

  window.addEventListener('pointerup', () => {
    if (!isDragging) return;
    isDragging = false;
    if (deltaX < -50) {
      nextSlide();
    } else if (deltaX > 50) {
      prevSlide();
    } else {
      applyTransform(true);
    }
    startAutoplay();
  });

  track.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', (e) => {
      if (Math.abs(deltaX) > 10) {
        e.preventDefault();
      }
    });
  });

  window.addEventListener('resize', () => applyTransform(false));

  applyTransform(false);
  startAutoplay();
}

/* --------------------------------------------------------------------------
   7. Contact / WhatsApp Consultation Form (kontak.html)
   -------------------------------------------------------------------------- */
function initContactForm() {
  const form = document.getElementById('sudiraContactForm');
  const feedback = document.getElementById('contactFormFeedback');
  if (!form || !feedback) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = form.querySelector('#contactName')?.value.trim() || '';
    const company = form.querySelector('#contactCompany')?.value.trim() || '';
    const service = form.querySelector('#contactService')?.value || '';
    const message = form.querySelector('#contactMessage')?.value.trim() || '';

    const text = [
      'Sudira.co.id - Permintaan Konsultasi',
      `Nama: ${name}`,
      company ? `Perusahaan: ${company}` : null,
      `Layanan: ${service}`,
      `Detail: ${message}`,
    ]
      .filter(Boolean)
      .join('\n');

    const waUrl = `https://api.whatsapp.com/send?phone=6281295558338&text=${encodeURIComponent(text)}`;
    feedback.hidden = false;
    feedback.innerHTML = `Pesan siap dikirim! <a href="${waUrl}" target="_blank" rel="noopener noreferrer" style="text-decoration:underline;font-weight:700;">Klik di sini untuk melanjutkan ke WhatsApp (0812-9555-8338)</a>.`;
  });
}
