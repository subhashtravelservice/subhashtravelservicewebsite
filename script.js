// Subhash Travel Service — Interactive Pay QR, Call, WhatsApp, Email & Navigation Logic

document.addEventListener('DOMContentLoaded', () => {
  // Mobile navigation toggle & auto-close + sticky header scroll offset
  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  const mainNav = document.getElementById('mainNav');
  const siteHeader = document.querySelector('.site-header');

  function updateHeaderOffset() {
    if (siteHeader) {
      const headerHeight = siteHeader.offsetHeight + 16;
      document.documentElement.style.setProperty('--header-offset', `${headerHeight}px`);
    }
  }

  updateHeaderOffset();
  window.addEventListener('resize', updateHeaderOffset);

  if (mobileMenuBtn && mainNav) {
    mobileMenuBtn.addEventListener('click', () => {
      mainNav.classList.toggle('active');
    });

    mainNav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        mainNav.classList.remove('active');
        updateHeaderOffset();
      });
    });
  }

  // ICICI UPI QR Payment Modal
  const payModalBackdrop = document.getElementById('payModalBackdrop');
  const closePayModalBtn = document.getElementById('closePayModal');
  const payTriggers = document.querySelectorAll('.open-pay-modal');

  function openPayModal(e) {
    if (e) e.preventDefault();
    if (mainNav) mainNav.classList.remove('active');
    if (callPopup) callPopup.classList.remove('open');
    if (waPopup) waPopup.classList.remove('open');
    if (payModalBackdrop) {
      payModalBackdrop.classList.add('open');
      payModalBackdrop.setAttribute('aria-hidden', 'false');
    }
  }

  function closePayModal() {
    if (payModalBackdrop) {
      payModalBackdrop.classList.remove('open');
      payModalBackdrop.setAttribute('aria-hidden', 'true');
    }
  }

  payTriggers.forEach((btn) => {
    btn.addEventListener('click', openPayModal);
  });

  if (closePayModalBtn) {
    closePayModalBtn.addEventListener('click', closePayModal);
  }

  if (payModalBackdrop) {
    payModalBackdrop.addEventListener('click', (e) => {
      if (e.target === payModalBackdrop) {
        closePayModal();
      }
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closePayModal();
    }
  });

  // Floating Call & WhatsApp popups
  const callFloatBtn = document.getElementById('callFloatBtn');
  const callPopup = document.getElementById('callPopup');
  const waFloatBtn = document.getElementById('waFloatBtn');
  const waPopup = document.getElementById('waPopup');

  if (callFloatBtn && callPopup) {
    callFloatBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      if (waPopup) waPopup.classList.remove('open');
      callPopup.classList.toggle('open');
    });
  }

  if (waFloatBtn && waPopup) {
    waFloatBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      if (callPopup) callPopup.classList.remove('open');
      waPopup.classList.toggle('open');
    });
  }

  document.addEventListener('click', (e) => {
    if (callPopup && !callPopup.contains(e.target) && e.target !== callFloatBtn) {
      callPopup.classList.remove('open');
    }
    if (waPopup && !waPopup.contains(e.target) && e.target !== waFloatBtn) {
      waPopup.classList.remove('open');
    }
  });

  // Hide floating action dock on mobile when footer enters viewport
  const footerEl = document.querySelector('.site-footer');
  const floatingDock = document.querySelector('.floating-dock');

  if (footerEl && floatingDock) {
    let footerInView = false;

    const syncDockOnMobile = () => {
      const isMobile = window.innerWidth <= 768;
      floatingDock.classList.toggle('is-hidden', isMobile && footerInView);
      if (isMobile && footerInView) {
        if (callPopup) callPopup.classList.remove('open');
        if (waPopup) waPopup.classList.remove('open');
      }
    };

    const footerObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.target === footerEl) {
            footerInView = entry.isIntersecting;
            syncDockOnMobile();
          }
        });
      },
      {
        root: null,
        threshold: 0.05
      }
    );

    footerObserver.observe(footerEl);
    window.addEventListener('resize', syncDockOnMobile);
  }

  // Fast Track Enquiry Form helpers
  function getQuickFields() {
    return {
      name: document.getElementById('qName').value.trim(),
      phone: document.getElementById('qPhone').value.trim(),
      service: document.getElementById('qService').value,
      dest: document.getElementById('qDest').value.trim() || 'Not specified',
      date: document.getElementById('qDate').value || 'Flexible',
      notes: document.getElementById('qNotes').value.trim() || 'None',
      deskNumber: document.getElementById('qDesk').value
    };
  }

  // Hero Fast Track Enquiry -> WhatsApp redirect
  const quickForm = document.getElementById('quickEnquiryForm');
  if (quickForm) {
    quickForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const data = getQuickFields();

      const message =
        `Hello Subhash Travel Service,%0A%0A` +
        `*New Travel Enquiry*%0A` +
        `• *Name:* ${encodeURIComponent(data.name)}%0A` +
        `• *Contact:* ${encodeURIComponent(data.phone)}%0A` +
        `• *Service:* ${encodeURIComponent(data.service)}%0A` +
        `• *Destination/Route:* ${encodeURIComponent(data.dest)}%0A` +
        `• *Travel Date:* ${encodeURIComponent(data.date)}%0A` +
        `• *Special Requirements:* ${encodeURIComponent(data.notes)}`;

      window.open(`https://wa.me/${data.deskNumber}?text=${message}`, '_blank', 'noopener');
    });
  }

  // Hero Fast Track Enquiry -> Email redirect
  const quickEmailBtn = document.getElementById('quickEmailBtn');
  if (quickEmailBtn) {
    quickEmailBtn.addEventListener('click', () => {
      const data = getQuickFields();

      if (!data.name || !data.phone) {
        alert('Please enter your Full Name and Mobile / WhatsApp number.');
        return;
      }

      const subject = encodeURIComponent(`Travel Enquiry: ${data.service} - ${data.name}`);
      const body = encodeURIComponent(
        `Hello Subhash Travel Service,

` +
        `Please find my travel enquiry details below:

` +
        `Name: ${data.name}
` +
        `Phone / WhatsApp: ${data.phone}
` +
        `Service Needed: ${data.service}
` +
        `Destination / Route: ${data.dest}
` +
        `Preferred Travel Date: ${data.date}
` +
        `Special Requirements: ${data.notes}

` +
        `Regards,
${data.name}`
      );

      window.location.href = `mailto:subhashtravelservice@gmail.com?subject=${subject}&body=${body}`;
    });
  }

  // Smooth Page Transition & Top Progress Indicator for internal .html links
  const progressBar = document.createElement('div');
  progressBar.className = 'nav-progress-bar';
  document.body.appendChild(progressBar);

  window.addEventListener('pageshow', () => {
    document.body.classList.remove('page-leaving');
    progressBar.style.width = '0%';
    progressBar.style.opacity = '0';
  });

  document.querySelectorAll('a[href]').forEach((anchor) => {
    anchor.addEventListener('click', (e) => {
      const href = anchor.getAttribute('href');
      if (
        !href ||
        href.startsWith('#') ||
        href.startsWith('tel:') ||
        href.startsWith('mailto:') ||
        href.startsWith('https://') ||
        href.startsWith('http://') ||
        anchor.target === '_blank' ||
        e.metaKey ||
        e.ctrlKey ||
        e.shiftKey
      ) {
        return;
      }

      e.preventDefault();
      progressBar.style.opacity = '1';
      progressBar.style.width = '75%';
      document.body.classList.add('page-leaving');

      setTimeout(() => {
        progressBar.style.width = '100%';
        window.location.href = href;
      }, 210);
    });
  });


  // =========================================================
  // Mobile Horizontal Scroll Wheel & Single-Page Directional Slide
  // =========================================================
  const wheelTrack = document.getElementById('mobileWheelTrack');
  const wheelItems = document.querySelectorAll('.wheel-item[data-view]');
  const mobileViews = document.querySelectorAll('.mobile-single-view');
  const viewOrder = ['home', 'about', 'services', 'enquiry', 'contact'];
  let currentMobileView = 'home';
  let wheelScrollTimer = null;

  function isMobileViewport() {
    return window.innerWidth <= 768;
  }

  function centerWheelPill(targetPill, smooth = true) {
    if (!wheelTrack || !targetPill) return;
    const trackRect = wheelTrack.getBoundingClientRect();
    const pillRect = targetPill.getBoundingClientRect();
    const offset =
      wheelTrack.scrollLeft +
      (pillRect.left - trackRect.left) -
      trackRect.width / 2 +
      pillRect.width / 2;
    wheelTrack.scrollTo({
      left: offset,
      behavior: smooth ? 'smooth' : 'auto'
    });
  }

  function switchMobileView(nextView, smoothWheel = true) {
    if (!isMobileViewport() || !mobileViews.length) return;
    if (!viewOrder.includes(nextView)) return;

    const prevIdx = viewOrder.indexOf(currentMobileView);
    const nextIdx = viewOrder.indexOf(nextView);
    const directionClass = nextIdx >= prevIdx ? 'slide-in-right' : 'slide-in-left';

    wheelItems.forEach((item) => {
      const isMatch = item.dataset.view === nextView;
      item.classList.toggle('active', isMatch);
      if (isMatch && smoothWheel) {
        centerWheelPill(item, true);
      }
    });

    if (nextView !== currentMobileView) {
      mobileViews.forEach((sec) => {
        sec.classList.remove('active-view', 'slide-in-right', 'slide-in-left');
        if (sec.dataset.view === nextView) {
          sec.classList.add('active-view', directionClass);
        }
      });
      currentMobileView = nextView;
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }

  // Click on wheel pill
  wheelItems.forEach((pill) => {
    pill.addEventListener('click', (e) => {
      e.preventDefault();
      switchMobileView(pill.dataset.view, true);
    });
  });

  // Scroll wheel snap detection: automatically selects centered page pill
  if (wheelTrack && wheelItems.length) {
    wheelTrack.addEventListener(
      'scroll',
      () => {
        if (!isMobileViewport()) return;
        clearTimeout(wheelScrollTimer);
        wheelScrollTimer = setTimeout(() => {
          const trackCenter =
            wheelTrack.getBoundingClientRect().left + wheelTrack.offsetWidth / 2;
          let closestPill = null;
          let minDist = Infinity;

          wheelItems.forEach((pill) => {
            const rect = pill.getBoundingClientRect();
            const pillCenter = rect.left + rect.width / 2;
            const dist = Math.abs(trackCenter - pillCenter);
            if (dist < minDist) {
              minDist = dist;
              closestPill = pill;
            }
          });

          if (closestPill && closestPill.dataset.view !== currentMobileView) {
            switchMobileView(closestPill.dataset.view, false);
          }
        }, 120);
      },
      { passive: true }
    );
  }

  // Intercept internal page links on mobile to switch single-page view instead of reloading
  document.querySelectorAll('a[data-mobile-target]').forEach((link) => {
    link.addEventListener('click', (e) => {
      if (isMobileViewport() && mobileViews.length) {
        e.preventDefault();
        e.stopImmediatePropagation();
        const targetView = link.getAttribute('data-mobile-target');
        switchMobileView(targetView, true);
      }
    }, true);
  });

  // Initialize wheel centering on load / resize
  function initMobileWheel() {
    if (isMobileViewport() && wheelItems.length) {
      const activePill = document.querySelector(`.wheel-item[data-view="${currentMobileView}"]`);
      if (activePill) centerWheelPill(activePill, false);
    }
  }
  initMobileWheel();
  window.addEventListener('resize', initMobileWheel);

});
```[cite: 2]
