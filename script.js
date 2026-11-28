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
});
