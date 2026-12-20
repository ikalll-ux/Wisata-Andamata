/**
 * Pesona Fakfak — Logika Interaktif
 * Berisi data paket trip, filter kategori, modal informasi cepat,
 * modal itinerary, modal pemesanan WhatsApp, form pesan cepat,
 * salin teks ke clipboard, notifikasi toast, dan efek scroll navbar.
 */

// ==================== DATA KONTAK & PAKET TRIP ====================
const CONTACTS = {
  adminWa: '6282238857600' // TODO: Ganti dengan nomor WhatsApp admin aktif sebelum publikasi
};

const PACKAGE_SHOWCASES = {
  andamata: {
    title: 'Paket Wisata Kampung Andamata',
    image: 'asset/paket-andamata-tarif.jpg',
    imageAlt: 'Poster pilihan paket dan tarif wisata Kampung Andamata',
    description:
      'Jelajahi pesisir Andamata melalui situs seni cadas, mangrove, telaga, dan pengalaman budaya lokal.',
    note: 'Harga mulai per orang dengan minimum 4 peserta. Paket dan fasilitas mengikuti poster; konfirmasi ketersediaan serta harga terbaru kepada pengelola sebelum memesan.',
    trips: [
      {
        title: 'Paket 1 — Jelajah Klasik Andamata',
        duration: 'One Day Tour',
        price: 'Mulai Rp700.000/orang',
        activities: [
          'Tapuraramo / situs seni cadas (rock art)',
          'Pantai Taris Ain dan Telaga Atat Fasisinam',
          'Belanja suvenir dan oleh-oleh UMKM lokal'
        ]
      },
      {
        title: 'Paket 2 — Ekspedisi Harmoni Alam & Budaya',
        duration: 'One Day Tour',
        price: 'Mulai Rp700.000/orang',
        activities: [
          'Tapuraramo / situs seni cadas (rock art)',
          'Mangrove Fasisinam dan Telaga Atat Fasisinam',
          'Belanja suvenir dan oleh-oleh UMKM lokal'
        ]
      },
      {
        title: 'Paket 3 — The Ultimate Andamata',
        duration: '2 Days 1 Night',
        price: 'Mulai Rp1.175.000/orang',
        activities: [
          'Tapuraramo, Gua Rafifi, dan Telaga Atat Fasisinam',
          'Seafood BBQ dan Bukit Murin',
          'Mangrove Fasisinam serta pembuatan kerajinan atau kuliner khas Andamata'
        ]
      }
    ]
  }
};

const TRIPS = [
{
    id: 'andamata-1d',
    category: 'andamata',
    title: 'Paket Ekowisata & Prasejarah Andamata',
    badge: 'Andamata',
    duration: '1 Hari',
    meetingPoint: 'Distrik Kokas',
    includesRafifi: true,
    waPhone: CONTACTS.adminWa,
    priceLabel: 'Harga menyesuaikan jumlah peserta',
    priceNote: 'Hubungi kontak person untuk penawaran',
    summary:
      'Speedboat ±30 menit ke Andamata, susur hutan mangrove Manggi-Manggi & pengenalan sistem adat Kerakera, Situs Lukisan Cadas Tapuraramo, dan Gua Rafifi.',
    image: 'asset/background.png',
    imageAlt: 'Ilustrasi hutan mangrove dan lukisan cadas merah Andamata',
    itinerary: [
      {
        time: '08.00 WIT',
        text: 'Kumpul di Distrik Kokas dan persiapan perlengkapan lapangan.'
      },
      {
        time: '08.30 WIT',
        text: 'Perjalanan laut dengan speedboat ±30 menit menuju Kampung Wisata Andamata.'
      },
      {
        time: '09.15 WIT',
        text: 'Penyambutan singkat & susur hutan mangrove Manggi-Manggi sambil mengenal tradisi sasi adat Kerakera.'
      },
      {
        time: '11.00 WIT',
        text: 'Mengunjungi Situs Lukisan Cadas Tapuraramo (cap tangan merah & motif bumerang prasejarah).'
      },
      {
        time: '13.00 WIT',
        text: 'Kunjungan bergiliran ke Gua Rafifi bersama pemandu lokal (wajib kuota maks. 5 orang sekali masuk).'
      },
      {
        time: '15.30 WIT',
        text: 'Kembali ke Distrik Kokas menggunakan speedboat.'
      }
    ],
    included: [
      'Pemandu lokal Andamata',
      'Pendampingan adat ke situs cadas & Gua Rafifi',
      'Koordinasi perahu speedboat PP (sesuai paket)'
    ],
    excluded: [
      'Transportasi darat Bandara Siboru/Kota Fakfak ke Kokas',
      'Perlengkapan pribadi (alas kaki anti-slip, air minum, jas hujan)',
      'Dokumentasi profesional khusus'
    ]
  }
];

// ==================== RENDER KARTU PAKET WISATA ====================
function renderPackageCards() {
  const grid = document.getElementById('package-options-grid');
  if (!grid) return;

  const [packageId, packageInfo] = Object.entries(PACKAGE_SHOWCASES)[0];
  grid.innerHTML = packageInfo.trips.map(packageTrip => `
    <article class="rounded-3xl overflow-hidden bg-white border border-slate-200/80 shadow-md hover:shadow-xl transition-all flex flex-col">
      <div class="p-5 pb-0 flex items-center justify-between gap-3">
        <span class="px-3 py-1 rounded-full bg-ocean-aqua text-ocean-deep text-[11px] font-bold">${packageTrip.duration}</span>
        <span class="text-[11px] font-semibold text-slate-500">Min. 4 peserta</span>
      </div>
      <div class="p-5 flex-1">
        <h4 class="font-display text-xl font-bold text-ocean-deep mb-3">${packageTrip.title}</h4>
        <ul class="space-y-2 text-sm text-slate-600">
          ${packageTrip.activities.map(activity => `
            <li class="flex items-start gap-2">
              <span class="w-1.5 h-1.5 rounded-full bg-ocean-turquoise mt-1.5 shrink-0"></span>
              <span>${activity}</span>
            </li>
          `).join('')}
        </ul>
      </div>
      <div class="p-5 pt-0 mt-auto">
        <p class="font-bold text-ocean-deep mb-3">${packageTrip.price}</p>
        <div class="grid grid-cols-2 gap-2">
          <button type="button" data-open-package="${packageId}" class="px-3 py-2.5 rounded-xl bg-ocean-aqua hover:bg-ocean-turquoise text-ocean-deep hover:text-white font-bold text-xs transition-colors">
            Detail paket
          </button>
          <a href="#kontak-person" class="px-3 py-2.5 rounded-xl bg-sand-gold hover:bg-sand-hover text-ocean-deep hover:text-white font-bold text-xs text-center transition-colors">
            Tanya paket
          </a>
        </div>
      </div>
    </article>
  `).join('');
}

// ==================== RENDER KARTU PAKET TRIP ====================
function renderTrips() {
  const grid = document.getElementById('trip-grid');
  if (!grid) return;

  grid.innerHTML = TRIPS.map(trip => `
    <article class="animate-fade-up rounded-3xl overflow-hidden bg-white border border-slate-200/80 shadow-md hover:shadow-xl transition-all flex flex-col">
      <div class="flex flex-wrap gap-2 px-6 pt-6">
        <span class="px-3 py-1 rounded-full text-[11px] font-bold ${
          trip.badge === 'Favorit'
            ? 'bg-sand-gold text-ocean-deep'
            : 'bg-ocean-deep text-white'
        }">
            ${trip.badge}
        </span>
        <span class="px-3 py-1 rounded-full bg-ocean-mist text-ocean-deep text-[11px] font-bold">
          ${trip.duration}
        </span>
      </div>

      <div class="p-6 flex-1 flex flex-col">
        <p class="text-[11px] font-bold uppercase tracking-wider text-ocean-turquoise mb-1">
          Titik Kumpul: ${trip.meetingPoint}
        </p>
        <h3 class="font-display text-xl sm:text-2xl font-bold text-ocean-deep mb-2.5 leading-snug">
          ${trip.title}
        </h3>
        <p class="text-sm text-slate-600 leading-relaxed mb-5">${trip.summary}</p>

        <div class="p-3.5 rounded-2xl bg-ocean-mist border border-ocean-aqua mb-5 mt-auto">
          <p class="text-xs font-bold text-ocean-deep">${trip.priceLabel}</p>
          <p class="text-[11px] text-slate-500 mt-0.5">${trip.priceNote}</p>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          <button
            type="button"
            data-open-itinerary="${trip.id}"
            class="px-4 py-2.5 rounded-xl bg-ocean-aqua hover:bg-ocean-turquoise text-ocean-deep hover:text-white font-bold text-sm transition-colors"
          >
            Detail &amp; Itinerary
          </button>
          <button
            type="button"
            data-open-booking="${trip.id}"
            class="px-4 py-2.5 rounded-xl bg-sand-gold hover:bg-sand-hover text-ocean-deep hover:text-white font-bold text-sm transition-colors"
          >
            Pesan / Tanya Trip
          </button>
        </div>
      </div>
    </article>
  `).join('');
}

// ==================== HELPER MODAL ====================
function showModal(id) {
  const el = document.getElementById(id);
  if (!el) return;
  el.classList.remove('hidden');
  el.classList.add('flex');
  document.body.classList.add('overflow-hidden');
}

function closeModal(id) {
  const el = document.getElementById(id);
  if (!el) return;
  el.classList.add('hidden');
  el.classList.remove('flex');
  document.body.classList.remove('overflow-hidden');
}

// ==================== MODAL FOTO & DETAIL PAKET WISATA ====================
function openPackageModal(packageId) {
  const packageInfo = PACKAGE_SHOWCASES[packageId];
  if (!packageInfo) return;

  document.getElementById('package-modal-title').textContent = packageInfo.title;
  document.getElementById('package-modal-image').src = packageInfo.image;
  document.getElementById('package-modal-image').alt = packageInfo.imageAlt;
  document.getElementById('package-modal-description').textContent = packageInfo.description;
  document.getElementById('package-modal-note').textContent = packageInfo.note;
  document.getElementById('package-modal-trips').innerHTML = packageInfo.trips.map(trip => `
    <article class="p-4 rounded-2xl bg-ocean-mist border border-ocean-aqua">
      <div class="flex flex-col sm:flex-row sm:items-start justify-between gap-1 sm:gap-3 mb-2">
        <div>
          <h4 class="font-bold text-ocean-deep">${trip.title}</h4>
          <p class="text-xs text-ocean-turquoise font-semibold">${trip.duration}</p>
        </div>
        <p class="text-xs font-bold text-ocean-deep shrink-0">${trip.price}</p>
      </div>
      <ul class="list-disc pl-5 space-y-1 text-xs text-slate-700">
        ${trip.activities.map(activity => `<li>${activity}</li>`).join('')}
      </ul>
    </article>
  `).join('');

  showModal('package-modal');
}

// ==================== DETAIL & ITINERARY MODAL ====================
function openItinerary(tripId) {
  const trip = TRIPS.find(t => t.id === tripId);
  if (!trip) return;

  document.getElementById('it-badge').textContent = trip.badge;
  document.getElementById('it-title').textContent = trip.title;
  document.getElementById('it-meta').textContent = `Durasi: ${trip.duration} • Titik Kumpul: ${trip.meetingPoint}`;
  document.getElementById('it-price').textContent = `${trip.priceLabel} (${trip.priceNote})`;

  const body = document.getElementById('it-body');
  body.innerHTML = `
    <div>
      <h4 class="font-bold text-ocean-deep text-base mb-3">Timeline Rencana Perjalanan</h4>
      <div class="space-y-3 border-l-2 border-ocean-aqua pl-4">
        ${trip.itinerary.map(item => `
          <div class="relative">
            <span class="w-2.5 h-2.5 rounded-full bg-ocean-turquoise absolute -left-[21px] top-1.5"></span>
            <p class="text-xs font-bold text-ocean-turquoise">${item.time}</p>
            <p class="text-slate-700">${item.text}</p>
          </div>
        `).join('')}
      </div>
    </div>
    <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
      <div class="p-4 rounded-2xl bg-emerald-50 border border-emerald-200">
        <h5 class="font-bold text-emerald-900 text-xs uppercase tracking-wider mb-2">Termasuk</h5>
        <ul class="list-disc pl-4 space-y-1 text-xs text-emerald-950">
          ${trip.included.map(item => `<li>${item}</li>`).join('')}
        </ul>
      </div>
      <div class="p-4 rounded-2xl bg-slate-50 border border-slate-200">
        <h5 class="font-bold text-slate-700 text-xs uppercase tracking-wider mb-2">Belum Termasuk</h5>
        <ul class="list-disc pl-4 space-y-1 text-xs text-slate-700">
          ${trip.excluded.map(item => `<li>${item}</li>`).join('')}
        </ul>
      </div>
    </div>
    <div class="p-4 rounded-2xl bg-sand-light border border-sand-gold/30 text-xs text-ocean-deep">
      <strong>Catatan Wajib:</strong> ${
        trip.includesRafifi
          ? 'Rute ini mencakup Gua Rafifi (kuota <strong>maks. 5 orang sekali masuk</strong> &amp; wajib pemandu lokal). '
          : ''
      }Cek status <em>sasi Kerakera</em> sebelum berangkat, siapkan uang tunai &amp; simpan info secara offline.
    </div>
  `;

  document.getElementById('it-book-btn').onclick = () => {
    closeModal('itinerary-modal');
    openBookingModal(trip.id);
  };

  showModal('itinerary-modal');
}

// ==================== MODAL PEMESANAN CEPAT ====================
function populateBookingSelect() {
  const select = document.getElementById('bk-package');
  if (!select) return;
  select.innerHTML = TRIPS.map(t => `<option value="${t.id}">${t.title}</option>`).join('');
}

function openBookingModal(tripId = 'andamata-1d') {
  const select = document.getElementById('bk-package');
  if (!select) return;
  select.value = tripId;
  validateRafifiQuota();
  showModal('booking-modal');
}

function validateRafifiQuota() {
  const tripId = document.getElementById('bk-package').value;
  const pax = parseInt(document.getElementById('bk-pax').value || '1', 10);
  const trip = TRIPS.find(t => t.id === tripId);
  const warning = document.getElementById('rafifi-warning');

  if (trip && trip.includesRafifi && pax > 5) {
    warning.classList.remove('hidden');
  } else {
    warning.classList.add('hidden');
  }
}

function buildBookingMessage() {
  const tripId = document.getElementById('bk-package').value;
  const trip = TRIPS.find(t => t.id === tripId) || TRIPS[0];
  const date = document.getElementById('bk-date').value || '-';
  const pax = document.getElementById('bk-pax').value || '1';
  const name = document.getElementById('bk-name').value.trim() || '-';
  const city = document.getElementById('bk-city').value.trim() || '-';
  const extraNote =
    trip.includesRafifi && parseInt(pax, 10) > 5
      ? '\nCatatan: Peserta > 5 orang (siap dibagi kelompok untuk Gua Rafifi).'
      : '';

  return {
    phone: trip.waPhone,
    text: `Halo, saya ingin pesan/tanya trip wisata Fakfak.
• Paket: ${trip.title}
• Tanggal Rencana: ${date}
• Jumlah Peserta: ${pax} orang
• Nama: ${name}
• Asal Kota: ${city}${extraNote}
Mohon info ketersediaan dan estimasi biayanya. Terima kasih.`
  };
}

// ==================== FORM PESAN CEPAT ====================
function buildQuickContactMessage() {
  const dest = document.getElementById('qc-dest').value;
  const name = document.getElementById('qc-name').value.trim() || 'Wisatawan';
  const msg =
    document.getElementById('qc-msg').value.trim() ||
    'Saya ingin bertanya tentang kunjungan wisata.';
  const phone = CONTACTS.adminWa;

  return {
    phone,
    text: `Halo Pengelola Wisata (${dest}), nama saya ${name}.
${msg}`
  };
}

// ==================== COPY TO CLIPBOARD & TOAST ====================
let toastTimer;

function fallbackCopyText(text, message) {
  const textarea = document.createElement('textarea');
  textarea.value = text;
  textarea.style.position = 'fixed';
  textarea.style.opacity = '0';
  document.body.appendChild(textarea);
  textarea.select();

  try {
    document.execCommand('copy');
    showToast(message || 'Berhasil disalin!');
  } catch (err) {
    showToast('Gagal menyalin, silakan salin manual.');
  }

  document.body.removeChild(textarea);
}

function copyText(text, message) {
  if (navigator.clipboard && window.isSecureContext) {
    navigator.clipboard
      .writeText(text)
      .then(() => showToast(message || 'Berhasil disalin!'))
      .catch(() => fallbackCopyText(text, message));
  } else {
    fallbackCopyText(text, message);
  }
}

function showToast(msg) {
  const toast = document.getElementById('toast');
  const toastText = document.getElementById('toast-text');
  if (!toast || !toastText) return;

  toastText.textContent = msg;
  toast.classList.remove('opacity-0', 'translate-y-3');
  toast.classList.add('opacity-100', 'translate-y-0');

  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.classList.add('opacity-0', 'translate-y-3');
    toast.classList.remove('opacity-100', 'translate-y-0');
  }, 2800);
}

// ==================== EFEK NAVBAR SAAT SCROLL ====================
function updateNavbarScroll() {
  const nav = document.getElementById('navbar');
  if (!nav) return;

  if (window.scrollY > 40) {
    nav.classList.add('nav-scrolled');
  } else {
    nav.classList.remove('nav-scrolled');
  }
}

// ==================== INISIALISASI EVENT LISTENER ====================
function initApp() {
  // Tahun footer otomatis
  const yearEl = document.getElementById('current-year');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  // Render daftar trip & opsi booking
  populateBookingSelect();
  renderPackageCards();
  renderTrips();
  updateNavbarScroll();

  // Event delegation untuk tombol dinamis & tombol aksi berbasis data-attribute
  document.addEventListener('click', event => {
    const packageBtn = event.target.closest('[data-open-package]');
    if (packageBtn) {
      openPackageModal(packageBtn.dataset.openPackage);
      return;
    }

    const itineraryBtn = event.target.closest('[data-open-itinerary]');
    if (itineraryBtn) {
      openItinerary(itineraryBtn.dataset.openItinerary);
      return;
    }

    const bookingBtn = event.target.closest('[data-open-booking]');
    if (bookingBtn) {
      openBookingModal(bookingBtn.dataset.openBooking);
      return;
    }

    const closeBtn = event.target.closest('[data-close-modal]');
    if (closeBtn) {
      closeModal(closeBtn.dataset.closeModal);
      return;
    }

    const copyBtn = event.target.closest('[data-copy-text]');
    if (copyBtn) {
      copyText(copyBtn.dataset.copyText, copyBtn.dataset.copyMsg);
    }
  });

  // Tutup modal jika klik area backdrop luar
  ['package-modal', 'itinerary-modal', 'booking-modal'].forEach(id => {
    const modal = document.getElementById(id);
    if (!modal) return;
    modal.addEventListener('click', e => {
      if (e.target.id === id) closeModal(id);
    });
  });

  // Tutup modal dengan tombol Escape
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') {
      ['package-modal', 'itinerary-modal', 'booking-modal'].forEach(closeModal);
    }
  });

  // Validasi kuota Gua Rafifi
  document.getElementById('bk-package')?.addEventListener('change', validateRafifiQuota);
  document.getElementById('bk-pax')?.addEventListener('input', validateRafifiQuota);

  // Submit & salin form booking modal
  document.getElementById('booking-form')?.addEventListener('submit', e => {
    e.preventDefault();
    const { phone, text } = buildBookingMessage();
    window.open(
      `https://wa.me/${phone}?text=${encodeURIComponent(text)}`,
      '_blank',
      'noopener,noreferrer'
    );
  });

  document.getElementById('bk-copy-btn')?.addEventListener('click', () => {
    const { text } = buildBookingMessage();
    copyText(text, 'Pesan pemesanan berhasil disalin!');
  });

  // Submit & salin form pesan cepat
  document.getElementById('quick-contact-form')?.addEventListener('submit', e => {
    e.preventDefault();
    const { phone, text } = buildQuickContactMessage();
    window.open(
      `https://wa.me/${phone}?text=${encodeURIComponent(text)}`,
      '_blank',
      'noopener,noreferrer'
    );
  });

  document.getElementById('qc-copy-btn')?.addEventListener('click', () => {
    const { text } = buildQuickContactMessage();
    copyText(text, 'Pesan cepat berhasil disalin!');
  });

  // Scroll listener navbar
  window.addEventListener('scroll', updateNavbarScroll, { passive: true });
}

document.addEventListener('DOMContentLoaded', initApp);
