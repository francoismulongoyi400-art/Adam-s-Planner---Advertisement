const services = [
  ['Weddings & Engagements','Elegant wedding celebrations and engagement events planned around your vision.','https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=900&q=82'],
  ['Corporate & Conferences','Professional corporate functions, conferences and business gatherings.','https://images.unsplash.com/photo-1505373877841-8d25f7d46678?auto=format&fit=crop&w=900&q=82'],
  ['Birthday Celebrations','Memorable birthday parties for adults and children, styled with intention.','https://images.unsplash.com/photo-1464349095431-e9a21285b5f3?auto=format&fit=crop&w=900&q=82'],
  ['Anniversary Celebrations','Beautifully coordinated celebrations of the milestones that matter.','https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=900&q=82'],
  ['Baby Showers','Personalised baby shower celebrations with thoughtful decorations.','https://images.unsplash.com/photo-1523438885200-e635ba2c371e?auto=format&fit=crop&w=900&q=82'],
  ['Event Décor & Design','Creative event styling, decorations and venue transformations.','https://images.unsplash.com/photo-1478146896981-b80fe463b330?auto=format&fit=crop&w=900&q=82'],
  ['Catering Services','Catering arrangements for different occasions and event requirements.','https://images.unsplash.com/photo-1555244162-803834f70033?auto=format&fit=crop&w=900&q=82'],
  ['Private & Religious Events','Personalised celebrations, religious gatherings and special occasions.','https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=900&q=82'],
  ['Team Building Events','Organised activities and corporate team-building experiences.','https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=900&q=82'],
  ['Theme Parties','Unique themed celebrations designed around your chosen concept.','https://images.unsplash.com/photo-1530103862676-de8c9debad1d?auto=format&fit=crop&w=900&q=82']
];
const benefits = [
  ['♢','Personal attention','Every event receives individual attention, from the first conversation to the final detail.'],
  ['✦','Creative planning','Unique concepts tailored to your occasion, your people and the feeling you want to create.'],
  ['✓','Professional service','Organised coordination from planning to execution, so you can be present in the moment.'],
  ['◇','Memorable experiences','Thoughtful touches and beautifully managed details that make a celebration stay with you.']
];
const gallery = [
  ['Golden hour tablescape','Weddings','https://images.unsplash.com/photo-1507504031003-b417219a0fde?auto=format&fit=crop&w=1200&q=85',true],
  ['An evening to remember','Celebrations','https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&w=1200&q=85',false],
  ['Details in bloom','Décor & Design','https://images.unsplash.com/photo-1507504031003-b417219a0fde?auto=format&fit=crop&w=1200&q=85',false],
  ['Gathered beautifully','Private Events','https://images.unsplash.com/photo-1531058020387-3be344556be6?auto=format&fit=crop&w=1200&q=85',true],
  ['The finishing touch','Catering','https://images.unsplash.com/photo-1515003197210-e0cd71810b5f?auto=format&fit=crop&w=1200&q=85',false],
  ['A room transformed','Corporate','https://images.unsplash.com/photo-1505236858219-8359eb29e329?auto=format&fit=crop&w=1200&q=85',false]
];
const packages = [
  ['Basic','For beautifully simple occasions','A considered starting point for intimate celebrations and essential event support.',['Initial event consultation','Event concept direction','Supplier coordination','Day-of support'],false],
  ['Standard','For the moments that matter most','A balanced planning experience for hosts who want every moving part thoughtfully handled.',['Everything in Basic','Decor and styling guidance','Guest experience planning','On-the-day coordination'],true],
  ['Premium','For an unforgettable production','A fully considered event journey, from first idea to the final detail.',['Everything in Standard','Full event design direction','Catering arrangements','Dedicated event oversight'],false]
];
const eventTypes = services.map(item => item[0]);

const serviceGrid = document.getElementById('services-grid');
if (serviceGrid) serviceGrid.innerHTML = services.map((item, i) => `<article class="service-card"><div class="service-image"><img src="${item[2]}" alt="${item[0]}" loading="lazy"><span class="service-number">${String(i + 1).padStart(2,'0')}</span></div><div class="service-card-body"><h3>${item[0]}</h3><p>${item[1]}</p><a href="contact.html" aria-label="Enquire about ${item[0]}">↗</a></div></article>`).join('');
const benefitsGrid = document.getElementById('benefits-grid');
if (benefitsGrid) benefitsGrid.innerHTML = benefits.map((item, i) => `<div class="benefit"><span class="benefit-index">0${i + 1}</span><span class="benefit-symbol">${item[0]}</span><h3>${item[1]}</h3><p>${item[2]}</p></div>`).join('');
const galleryGrid = document.getElementById('gallery-grid');
if (galleryGrid) galleryGrid.innerHTML = gallery.map((item, i) => `<button class="gallery-item ${item[3] ? 'gallery-tall' : ''}" data-gallery="${i}" aria-label="View ${item[0]}"><img src="${item[2]}" alt="${item[0]}" loading="lazy"><span class="gallery-overlay"><small>${item[1]}</small><strong>${item[0]}</strong><span>↗</span></span></button>`).join('');
const packagesGrid = document.getElementById('packages-grid');
if (packagesGrid) packagesGrid.innerHTML = packages.map(item => `<article class="package-card ${item[4] ? 'package-featured' : ''}">${item[4] ? '<span class="package-badge">Most requested</span>' : ''}<span class="package-eyebrow">${item[1]}</span><h3>${item[0]}<span> package</span></h3><div class="package-price">Request a Quote</div><p>${item[2]}</p><ul>${item[3].map(line => `<li><span>✓</span>${line}</li>`).join('')}</ul><a class="${item[4] ? 'button button-gold' : 'button button-outline'}" href="contact.html">Enquire now <span>↗</span></a></article>`).join('');
const eventTypeSelect = document.querySelector('select[name="eventType"]');
if (eventTypeSelect) eventTypeSelect.insertAdjacentHTML('beforeend', eventTypes.map(item => `<option>${item}</option>`).join(''));
const year = document.getElementById('year');
if (year) year.textContent = new Date().getFullYear();

const menuToggle = document.getElementById('menu-toggle');
const nav = document.getElementById('main-nav');
if (menuToggle && nav) {
  menuToggle.addEventListener('click', () => {
    const open = nav.classList.toggle('nav-open');
    menuToggle.setAttribute('aria-expanded', String(open));
  });
  nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => { nav.classList.remove('nav-open'); menuToggle.setAttribute('aria-expanded','false'); }));
}

const currentPage = window.location.pathname.split('/').pop() || 'index.html';
if (nav) {
  nav.querySelectorAll('a').forEach(link => {
    const linkPage = link.getAttribute('href')?.split('#')[0];
    if (linkPage === currentPage) {
      link.classList.add('active');
      link.setAttribute('aria-current', 'page');
    }
  });
}

const lightbox = document.getElementById('lightbox');
const lightboxImage = document.getElementById('lightbox-image');
let currentGallery = 0;
function showImage(index) { currentGallery = (index + gallery.length) % gallery.length; const item = gallery[currentGallery]; lightboxImage.src = item[2]; lightboxImage.alt = item[0]; document.getElementById('lightbox-category').textContent = item[1]; document.getElementById('lightbox-title').textContent = item[0]; lightbox.hidden = false; document.body.style.overflow = 'hidden'; }
function closeLightbox() { lightbox.hidden = true; document.body.style.overflow = ''; }
if (lightbox && lightboxImage) {
  document.querySelectorAll('[data-gallery]').forEach(button => button.addEventListener('click', () => showImage(Number(button.dataset.gallery))));
  document.getElementById('lightbox-close').addEventListener('click', closeLightbox);
  document.getElementById('lightbox-prev').addEventListener('click', () => showImage(currentGallery - 1));
  document.getElementById('lightbox-next').addEventListener('click', () => showImage(currentGallery + 1));
  lightbox.addEventListener('click', event => { if (event.target === lightbox) closeLightbox(); });
}
document.addEventListener('keydown', event => { if (!lightbox || lightbox.hidden) return; if (event.key === 'Escape') closeLightbox(); if (event.key === 'ArrowLeft') showImage(currentGallery - 1); if (event.key === 'ArrowRight') showImage(currentGallery + 1); });

const form = document.getElementById('enquiry-form');
const success = document.getElementById('form-success');
const error = document.getElementById('form-error');
if (form && success) {
  form.addEventListener('submit', event => { event.preventDefault(); if (!form.checkValidity()) { form.reportValidity(); return; } const data = Object.fromEntries(new FormData(form).entries()); const enquiries = JSON.parse(localStorage.getItem('adams-enquiries') || '[]'); enquiries.push({ ...data, submittedAt: new Date().toISOString() }); localStorage.setItem('adams-enquiries', JSON.stringify(enquiries)); form.hidden = true; success.hidden = false; if (error) error.hidden = true; });
  const sendAnother = document.getElementById('send-another');
  if (sendAnother) sendAnother.addEventListener('click', () => { form.reset(); form.hidden = false; success.hidden = true; });
}
