// loading animation
window.addEventListener('load', () => document.getElementById('loading').classList.add('loaded'));

// navbar scroll & mobile menu
const navbar = document.getElementById('navbar');
const navMenu = document.getElementById('navMenu');
const hamburger = document.getElementById('hamburger');

window.addEventListener('scroll', () => {
  if (window.scrollY > 50) navbar.classList.add('nav-scrolled');
  else navbar.classList.remove('nav-scrolled');
});

hamburger.addEventListener('click', () => navMenu.classList.toggle('active'));

// smooth scroll untuk link
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
      navMenu.classList.remove('active');
    }
  });
});

// ===== MODAL DETAIL LAYANAN =====
// Data lengkap untuk setiap layanan
const serviceDetails = {
  facial: {
    icon: 'fa-spa',
    title: 'Facial Treatment',
    description: 'Perawatan wajah premium yang membersihkan pori-pori, mengangkat sel kulit mati, dan menutrisi kulit dengan vitamin. Cocok untuk semua jenis kulit.',
    benefits: [
      'Membersihkan komedo dan minyak berlebih',
      'Mencerahkan wajah dalam 1x treatment',
      'Menggunakan produk organik bersertifikat BPOM',
      'Dilakukan oleh terapis berpengalaman'
    ],
    price: 'Rp 450.000',
    duration: '60 menit'
  },
  acne: {
    icon: 'fa-bolt',
    title: 'Acne Treatment',
    description: 'Solusi intensif untuk kulit berjerawat. Mengandung bahan aktif seperti salicylic acid dan tea tree oil yang membunuh bakteri penyebab jerawat.',
    benefits: [
      'Mengurangi peradangan jerawat aktif',
      'Mencegah timbulnya jerawat baru',
      'Mengecilkan pori-pori',
      'Krim khusus pasca-treatment'
    ],
    price: 'Rp 550.000',
    duration: '75 menit'
  },
  laser: {
    icon: 'fa-star-of-life',
    title: 'Laser Treatment',
    description: 'Menggunakan teknologi laser terbaru untuk mengatasi noda hitam, bekas jerawat, dan meratakan warna kulit. Aman dan nyaman.',
    benefits: [
      'Memudarkan flek hitam',
      'Merangsang produksi kolagen',
      'Hasil terlihat setelah 3-5 sesi',
      'Tanpa efek samping serius'
    ],
    price: 'Rp 1.200.000',
    duration: '45 menit'
  },
  botox: {
    icon: 'fa-syringe',
    title: 'Botox & Filler',
    description: 'Peremajaan wajah non-bedah dengan botox dan filler berkualitas tinggi. Mengurangi kerutan dan mengembalikan volume wajah.',
    benefits: [
      'Mengatasi kerutan di dahi dan sekitar mata',
      'Meniruskan wajah dengan filler',
      'Hasil langsung terlihat',
      'Dilakukan oleh dokter estetika'
    ],
    price: 'Rp 2.500.000',
    duration: '90 menit'
  },
  rejuvenation: {
    icon: 'fa-sun',
    title: 'Skin Rejuvenation',
    description: 'Perawatan kombinasi untuk mengembalikan kekenyalan dan elastisitas kulit. Menggunakan radiofrekuensi dan serum khusus.',
    benefits: [
      'Mengencangkan kulit kendur',
      'Menyamarkan garis halus',
      'Meningkatkan kelembaban kulit',
      'Tanpa rasa sakit'
    ],
    price: 'Rp 1.750.000',
    duration: '90 menit'
  },
  whitening: {
    icon: 'fa-magic',
    title: 'Whitening Treatment',
    description: 'Perawatan pencerah kulit dengan bahan aktif seperti glutathione dan vitamin C. Mencerahkan kulit secara bertahap dan alami.',
    benefits: [
      'Mencerahkan kulit tubuh & wajah',
      'Mengurangi pigmentasi',
      'Kulit tampak lebih glowing',
      'Aman untuk jangka panjang'
    ],
    price: 'Rp 850.000',
    duration: '60 menit'
  }
};

// Ambil elemen modal
const modal = document.getElementById('serviceModal');
const modalContent = document.getElementById('modalDynamicContent');
const closeBtn = document.getElementById('closeModal');

// Fungsi untuk membuka modal
function openModal(serviceKey) {
  const data = serviceDetails[serviceKey];
  if (!data) return;

  // Buat HTML konten modal berdasarkan data
  const benefitsHTML = data.benefits.map(b => 
    `<li><i class="fas fa-check-circle"></i> ${b}</li>`
  ).join('');

  modalContent.innerHTML = `
    <div class="modal-icon"><i class="fas ${data.icon}"></i></div>
    <h3 class="modal-title">${data.title}</h3>
    <p class="modal-desc">${data.description}</p>
    
    <div class="modal-benefits">
      <h4>Manfaat & Keunggulan</h4>
      <ul>
        ${benefitsHTML}
      </ul>
    </div>
    
    <div class="modal-price">
      <div>
        <span style="color: #888; font-size: 1rem;">Durasi: ${data.duration}</span>
        <div class="price-tag">${data.price}</div>
      </div>
      <a href="#booking" class="btn-booking-modal" id="modalBookingBtn">Booking Sekarang</a>
    </div>
  `;

  // Tampilkan modal
  modal.classList.add('active');
  document.body.style.overflow = 'hidden'; // nonaktifkan scroll

  // Event listener untuk tombol booking di dalam modal
  document.getElementById('modalBookingBtn').addEventListener('click', function(e) {
    e.preventDefault();
    closeModal();
    // Scroll ke section booking
    const bookingSection = document.getElementById('booking');
    if (bookingSection) {
      bookingSection.scrollIntoView({ behavior: 'smooth' });
    }
  });
}

// Fungsi tutup modal
function closeModal() {
  modal.classList.remove('active');
  document.body.style.overflow = '';
}

// Event listener untuk semua tombol detail
document.querySelectorAll('.btn-detail').forEach(btn => {
  btn.addEventListener('click', function(e) {
    e.stopPropagation(); // mencegah event bubbling
    const serviceKey = this.getAttribute('data-service');
    openModal(serviceKey);
  });
});

// Tutup modal via tombol X
if (closeBtn) {
  closeBtn.addEventListener('click', closeModal);
}

// Tutup modal jika klik di luar modal (overlay)
if (modal) {
  modal.addEventListener('click', function(e) {
    if (e.target === modal) {
      closeModal();
    }
  });
}

// Tutup modal dengan tombol ESC
document.addEventListener('keydown', function(e) {
  if (e.key === 'Escape' && modal && modal.classList.contains('active')) {
    closeModal();
  }
});

// testimonial slider
const slides = document.querySelectorAll('.slide');
const prev = document.getElementById('prevSlide');
const next = document.getElementById('nextSlide');
let current = 0;

function showSlide(index) {
  slides.forEach((s, i) => s.classList.toggle('active', i === index));
}

function nextSlide() { 
  current = (current + 1) % slides.length; 
  showSlide(current); 
}

function prevSlide() { 
  current = (current - 1 + slides.length) % slides.length; 
  showSlide(current); 
}

if (next && prev && slides.length > 0) {
  next.addEventListener('click', nextSlide);
  prev.addEventListener('click', prevSlide);
  setInterval(nextSlide, 5000);
}

// booking form alert + validasi sederhana
const bookingForm = document.getElementById('bookingForm');
if (bookingForm) {
  bookingForm.addEventListener('submit', function(e) {
    e.preventDefault();
    const name = document.getElementById('name').value.trim();
    const wa = document.getElementById('whatsapp').value.trim();
    const date = document.getElementById('date').value;
    
    if (!name || !wa || !date) {
      alert('Harap isi nama, WhatsApp, dan tanggal!');
      return;
    }
    
    alert('Terima kasih, kami akan menghubungi Anda melalui WhatsApp.');
    this.reset();
  });
}

// back to top
const backTop = document.getElementById('backToTop');
if (backTop) {
  window.addEventListener('scroll', () => backTop.classList.toggle('show', window.scrollY > 400));
  backTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
}

// animasi scroll fade-in sederhana (opsional)
const faders = document.querySelectorAll('.service-card, .doctor-card, .promo-card, .about-grid');
const appearOptions = { threshold: 0.1, rootMargin: '0px 0px -20px 0px' };
const appearOnScroll = new IntersectionObserver((entries, observer) => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    entry.target.style.opacity = 1; 
    entry.target.style.transform = 'translateY(0)';
    observer.unobserve(entry.target);
  });
}, appearOptions);

faders.forEach(el => { 
  el.style.opacity = 0; 
  el.style.transition = 'all 0.8s'; 
  appearOnScroll.observe(el); 
});

// validasi tambahan untuk memastikan semua elemen ada
document.addEventListener('DOMContentLoaded', function() {
  // cek apakah modal ada di DOM, jika tidak buat secara dinamis
  if (!document.getElementById('serviceModal')) {
    console.warn('Modal element tidak ditemukan! Pastikan modal sudah ada di HTML.');
  }
  
  // cek apakah tombol detail memiliki atribut data-service
  document.querySelectorAll('.btn-detail').forEach(btn => {
    if (!btn.hasAttribute('data-service')) {
      console.warn('Tombol detail tidak memiliki atribut data-service:', btn);
    }
  });
});