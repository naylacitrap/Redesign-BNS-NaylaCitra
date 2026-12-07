// BNS Redesign — Shared UI Interactions (Navbar, Filter, Modal, Calculator, Validation, Accordion)
document.addEventListener('DOMContentLoaded', () => {
  // 1. Mobile Navigation Drawer
  const navToggle = document.getElementById('navToggle');
  const mobileDrawer = document.getElementById('mobileDrawer');
  if (navToggle && mobileDrawer) {
    navToggle.addEventListener('click', () => {
      const open = mobileDrawer.classList.toggle('open');
      navToggle.setAttribute('aria-expanded', String(open));
    });
    mobileDrawer.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        mobileDrawer.classList.remove('open');
        navToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // 2. Ride Detail Modal
  const modal = document.getElementById('rideModal');
  const modalImg = document.getElementById('modalImg');
  const modalBadge = document.getElementById('modalBadge');
  const modalTitle = document.getElementById('modalTitle');
  const modalMeta = document.getElementById('modalMeta');
  const modalDesc = document.getElementById('modalDesc');
  const closeModalBtn = document.getElementById('closeModalBtn');

  window.openRideModal = (rideId) => {
    if (!modal || !window.BNS_DATA) return;
    const ride = window.BNS_DATA.rides.find(r => r.id === rideId);
    if (!ride) return;
    modalImg.src = ride.image;
    modalImg.alt = ride.name;
    modalBadge.className = `badge ${ride.badgeClass}`;
    modalBadge.textContent = ride.category;
    modalTitle.textContent = ride.name;
    modalMeta.textContent = `${ride.zone}  •  ${ride.minHeight}  •  Durasi: ${ride.duration}`;
    modalDesc.textContent = ride.fullDesc;
    modal.classList.add('open');
    document.body.style.overflow = 'hidden';
  };

  const closeModal = () => {
    if (!modal) return;
    modal.classList.remove('open');
    document.body.style.overflow = '';
  };

  if (closeModalBtn) closeModalBtn.addEventListener('click', closeModal);
  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeModal();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && modal.classList.contains('open')) closeModal();
    });
  }

  // 3. Render Rides Grid (Home preview or Full Wahana explorer)
  const ridesGrid = document.getElementById('ridesGrid');
  if (ridesGrid && window.BNS_DATA) {
    const isHomePreview = ridesGrid.dataset.limit === '6';
    const searchInput = document.getElementById('rideSearch');
    const filterChips = document.querySelectorAll('.filter-chip[data-cat]');
    const countLabel = document.getElementById('rideCount');
    let activeCat = 'Semua';

    const renderRides = () => {
      const q = (searchInput?.value || '').trim().toLowerCase();
      let items = window.BNS_DATA.rides.filter(r => {
        const matchCat = activeCat === 'Semua' || r.category === activeCat;
        const matchSearch = !q || r.name.toLowerCase().includes(q) || r.shortDesc.toLowerCase().includes(q) || r.zone.toLowerCase().includes(q);
        return matchCat && matchSearch;
      });
      if (isHomePreview) items = items.slice(0, 6);

      if (countLabel) {
        countLabel.textContent = `Menampilkan ${items.length} dari ${window.BNS_DATA.rides.length} wahana unggulan`;
      }

      if (items.length === 0) {
        ridesGrid.innerHTML = `<div class="card card-body" style="grid-column:1/-1;text-align:center;padding:40px;">
          <h3 class="t-h3">Wahana tidak ditemukan</h3>
          <p class="t-small">Coba kata kunci lain atau pilih kategori "Semua".</p>
        </div>`;
        return;
      }

      ridesGrid.innerHTML = items.map(r => `
        <article class="card">
          <div class="card-media">
            <img src="${r.image}" alt="${r.name} — Batu Night Spectacular" loading="lazy"
                 onerror="this.style.display='none'">
            <span class="badge ${r.badgeClass} card-badge-float">${r.category}</span>
          </div>
          <div class="card-body">
            <div class="card-meta">
              <span>${r.zone}</span>
              <span>${r.minHeight}</span>
            </div>
            <h3 class="t-h3">${r.name}</h3>
            <p class="t-small">${r.shortDesc}</p>
            <div class="card-footer">
              <span class="t-small" style="color:var(--bns-text-muted)">Durasi: ${r.duration}</span>
              <button type="button" class="btn btn--text" onclick="openRideModal('${r.id}')">Detail Wahana →</button>
            </div>
          </div>
        </article>
      `).join('');
    };

    filterChips.forEach(chip => {
      chip.addEventListener('click', () => {
        filterChips.forEach(c => c.classList.remove('active'));
        chip.classList.add('active');
        activeCat = chip.dataset.cat;
        renderRides();
      });
    });

    if (searchInput) searchInput.addEventListener('input', renderRides);
    renderRides();
  }

  // 4. Render Facilities Grid (Home & Fasilitas page)
  const facGrid = document.getElementById('facilitiesGrid');
  if (facGrid && window.BNS_DATA) {
    facGrid.innerHTML = window.BNS_DATA.facilities.map(f => `
      <article class="card card-body">
        <div class="card-meta">
          <span class="badge badge--open">${f.hours}</span>
          <span>${f.zone}</span>
        </div>
        <h3 class="t-h3">${f.name}</h3>
        <p class="t-small">${f.desc}</p>
      </article>
    `).join('');
  }

  // 5. Render FAQ Accordion
  const faqList = document.getElementById('faqAccordion');
  if (faqList && window.BNS_DATA) {
    faqList.innerHTML = window.BNS_DATA.faqs.map((item, idx) => `
      <div class="accordion-item ${idx === 0 ? 'open' : ''}">
        <button type="button" class="accordion-trigger" aria-expanded="${idx === 0}">
          <span>${item.q}</span>
          <span class="accordion-icon" style="color:var(--bns-primary);transition:transform 200ms">▾</span>
        </button>
        <div class="accordion-panel">${item.a}</div>
      </div>
    `).join('');

    faqList.querySelectorAll('.accordion-trigger').forEach(btn => {
      btn.addEventListener('click', () => {
        const parent = btn.closest('.accordion-item');
        const isOpen = parent.classList.toggle('open');
        btn.setAttribute('aria-expanded', String(isOpen));
      });
    });
  }

  // 6. Ticket Calculator & Booking Form Validation (tiket.html)
  const bookingForm = document.getElementById('bookingForm');
  const totalDisplay = document.getElementById('totalPrice');
  const promoInput = document.getElementById('promoCode');
  const ticketTypeSelect = document.getElementById('ticketType');
  const ticketQtyInput = document.getElementById('ticketQty');
  const vipCheckbox = document.getElementById('vipLampion');
  const dayRadios = document.querySelectorAll('input[name="visitDay"]');

  const formatIDR = (num) => 'Rp ' + num.toLocaleString('id-ID');

  const updateEstimate = () => {
    if (!totalDisplay || !ticketTypeSelect || !ticketQtyInput) return;
    const isWeekend = document.querySelector('input[name="visitDay"]:checked')?.value === 'weekend';
    const type = ticketTypeSelect.value;
    const qty = Math.max(1, parseInt(ticketQtyInput.value || '1', 10));
    const base = type === 'terusan' ? (isWeekend ? 120000 : 115000) : (isWeekend ? 40000 : 35000);
    const vip = vipCheckbox?.checked ? 25000 : 0;
    const total = (base + vip) * qty;
    totalDisplay.textContent = formatIDR(total);

    // Enable promo code only for group >= 10 tickets
    if (promoInput) {
      if (qty >= 10) {
        promoInput.disabled = false;
        promoInput.placeholder = 'Masukkan kode promo rombongan (cth: BNSGRUP10)';
      } else {
        promoInput.disabled = true;
        promoInput.value = '';
        promoInput.placeholder = 'Aktif otomatis untuk minimal 10 tiket';
      }
    }
  };

  if (bookingForm) {
    [ticketTypeSelect, ticketQtyInput, vipCheckbox, ...dayRadios].forEach(el => {
      if (el) el.addEventListener('change', updateEstimate);
      if (el) el.addEventListener('input', updateEstimate);
    });
    updateEstimate();

    bookingForm.addEventListener('submit', (e) => {
      e.preventDefault();
      let valid = true;

      const nameEl = document.getElementById('visitorName');
      const emailEl = document.getElementById('visitorEmail');
      const phoneEl = document.getElementById('visitorPhone');
      const dateEl = document.getElementById('visitDate');

      const setErr = (el, msg) => {
        const err = el.parentElement.querySelector('.field-error');
        if (msg) {
          el.classList.add('is-error');
          if (err) err.textContent = msg;
          valid = false;
        } else {
          el.classList.remove('is-error');
          if (err) err.textContent = '';
        }
      };

      setErr(nameEl, nameEl.value.trim().length < 3 ? 'Nama lengkap minimal 3 karakter.' : '');
      setErr(emailEl, !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailEl.value.trim()) ? 'Format email tidak valid.' : '');
      setErr(phoneEl, phoneEl.value.replace(/\D/g, '').length < 10 ? 'Masukkan nomor WhatsApp aktif (min. 10 digit).' : '');

      const today = new Date().toISOString().split('T')[0];
      setErr(dateEl, !dateEl.value || dateEl.value < today ? 'Pilih tanggal kunjungan hari ini atau mendatang.' : '');

      if (!valid) return;

      const toast = document.getElementById('toastBox');
      if (toast) {
        toast.textContent = `Reservasi atas nama ${nameEl.value.trim()} (${totalDisplay.textContent}) berhasil disiapkan!`;
        toast.classList.add('show');
        setTimeout(() => toast.classList.remove('show'), 4500);
      }
    });
  }
});
