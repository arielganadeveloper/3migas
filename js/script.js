// ---------- Data ----------
const MENU = [
  { id:1, name:'Croissant de mantequilla', desc:'Laminado 27 veces, horneado cada mañana.', price:2200, tags:['favorito','dulce'], img:'https://images.unsplash.com/photo-1555507036-ab1f4038808a?q=80&w=600&auto=format&fit=crop' },
  { id:2, name:'Pan de masa madre', desc:'Fermentación de 24 horas, costra crujiente.', price:3800, tags:['vegano','favorito'], img:'https://images.unsplash.com/photo-1585478259715-4d3a5f3f1b6d?q=80&w=600&auto=format&fit=crop' },
  { id:3, name:'Tostadas de palta', desc:'Pan de campo, palta, limón y semillas.', price:5200, tags:['vegano','salado'], img:'https://images.unsplash.com/photo-1541519227354-08fa5d50c44d?q=80&w=600&auto=format&fit=crop' },
  { id:4, name:'Budín de zanahoria', desc:'Especias, nuez y glaseado de queso crema.', price:3400, tags:['dulce','favorito'], img:'https://images.unsplash.com/photo-1621303837174-89787a7d4729?q=80&w=600&auto=format&fit=crop' },
  { id:5, name:'Pan sin gluten de semillas', desc:'Mezcla de harinas sin gluten, textura suave.', price:4200, tags:['sin-gluten','vegano'], img:'https://images.unsplash.com/photo-1509440159596-0249088772ff?q=80&w=600&auto=format&fit=crop' },
  { id:6, name:'Quiche de espinaca', desc:'Masa quebrada, espinaca y queso de cabra.', price:4800, tags:['salado'], img:'https://images.unsplash.com/photo-1565958011703-44f9829ba187?q=80&w=600&auto=format&fit=crop' },
  { id:7, name:'Café flat white', desc:'Espresso doble con leche vaporizada.', price:2800, tags:['favorito'], img:'https://images.unsplash.com/photo-1521302080334-4bebac2763a6?q=80&w=600&auto=format&fit=crop' },
  { id:8, name:'Alfajor de maicena', desc:'Manjar artesanal, coco rallado.', price:1600, tags:['dulce'], img:'https://images.unsplash.com/photo-1587736693229-b0189b1a0e05?q=80&w=600&auto=format&fit=crop' },
  { id:9, name:'Galleta de avena sin gluten', desc:'Avena certificada, pasas y canela.', price:1900, tags:['sin-gluten','vegano','dulce'], img:'https://images.unsplash.com/photo-1499636136210-6f4ee915583e?q=80&w=600&auto=format&fit=crop' },
];

const GALLERY = [
  { img:'https://images.unsplash.com/photo-1509440159596-0249088772ff?q=80&w=900&auto=format&fit=crop', cls:'tall' },
  { img:'https://images.unsplash.com/photo-1517433670267-08bbd4be890f?q=80&w=900&auto=format&fit=crop', cls:'' },
  { img:'https://images.unsplash.com/photo-1555507036-ab1f4038808a?q=80&w=900&auto=format&fit=crop', cls:'wide' },
  { img:'https://images.unsplash.com/photo-1568254183919-78a4f43a2877?q=80&w=900&auto=format&fit=crop', cls:'' },
  { img:'https://images.unsplash.com/photo-1521302080334-4bebac2763a6?q=80&w=900&auto=format&fit=crop', cls:'' },
  { img:'https://images.unsplash.com/photo-1541519227354-08fa5d50c44d?q=80&w=900&auto=format&fit=crop', cls:'tall' },
  { img:'https://images.unsplash.com/photo-1585478259715-4d3a5f3f1b6d?q=80&w=900&auto=format&fit=crop', cls:'' },
];

const TAG_LABELS = { vegano:'🌱 Vegano', 'sin-gluten':'🌾 Sin gluten', favorito:'⭐ Favorito', dulce:'🍯 Dulce', salado:'🧀 Salado' };

function fmt(n){ return '$' + n.toLocaleString('es-CL'); }

// ---------- Menu filtering ----------
let currentFilter = 'todo';
const menuGrid = document.getElementById('menuGrid');
const menuFilters = document.getElementById('menuFilters');
const menuEmptyMsg = document.getElementById('menuEmptyMsg');

function renderMenu(){
  const items = MENU.filter(i => currentFilter === 'todo' || i.tags.includes(currentFilter));
  menuEmptyMsg.classList.toggle('show', items.length === 0);

  menuGrid.innerHTML = items.map(item => `
    <div class="menu-card">
      <div class="menu-card-img" style="background-image:url('${item.img}')">
        <div class="menu-tags">${item.tags.map(t => `<span class="tag">${TAG_LABELS[t]}</span>`).join('')}</div>
      </div>
      <div class="menu-card-body">
        <h4>${item.name}</h4>
        <p>${item.desc}</p>
        <div class="menu-card-footer">
          <span class="menu-price">${fmt(item.price)}</span>
        </div>
      </div>
    </div>
  `).join('');
}

menuFilters.addEventListener('click', (e) => {
  const chip = e.target.closest('.filter-chip');
  if (!chip) return;
  menuFilters.querySelectorAll('.filter-chip').forEach(c => c.classList.remove('active'));
  chip.classList.add('active');
  currentFilter = chip.dataset.filter;
  renderMenu();
});

renderMenu();

// ---------- Gallery + lightbox ----------
const galleryGrid = document.getElementById('galleryGrid');
galleryGrid.innerHTML = GALLERY.map((g, i) => `
  <div class="gallery-item ${g.cls}" data-index="${i}">
    <img src="${g.img}" alt="Fotografía de Migas panadería ${i + 1}" loading="lazy">
  </div>
`).join('');

const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightboxImg');
const lightboxClose = document.getElementById('lightboxClose');
const lightboxPrev = document.getElementById('lightboxPrev');
const lightboxNext = document.getElementById('lightboxNext');
let currentImgIndex = 0;

function openLightbox(index){
  currentImgIndex = index;
  lightboxImg.src = GALLERY[index].img;
  lightbox.classList.add('open');
}
function closeLightbox(){ lightbox.classList.remove('open'); }
function navLightbox(delta){
  currentImgIndex = (currentImgIndex + delta + GALLERY.length) % GALLERY.length;
  lightboxImg.src = GALLERY[currentImgIndex].img;
}

galleryGrid.querySelectorAll('.gallery-item').forEach(el => {
  el.addEventListener('click', () => openLightbox(Number(el.dataset.index)));
});
lightboxClose.addEventListener('click', closeLightbox);
lightbox.addEventListener('click', (e) => { if (e.target === lightbox) closeLightbox(); });
lightboxPrev.addEventListener('click', () => navLightbox(-1));
lightboxNext.addEventListener('click', () => navLightbox(1));
document.addEventListener('keydown', (e) => {
  if (!lightbox.classList.contains('open')) return;
  if (e.key === 'Escape') closeLightbox();
  if (e.key === 'ArrowLeft') navLightbox(-1);
  if (e.key === 'ArrowRight') navLightbox(1);
});

// ---------- Mobile nav ----------
const navToggle = document.getElementById('navToggle');
const mobileNav = document.getElementById('mobileNav');
navToggle.addEventListener('click', () => mobileNav.classList.toggle('open'));
mobileNav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => mobileNav.classList.remove('open')));

// ---------- Newsletter ----------
const newsletterForm = document.getElementById('newsletterForm');
const newsletterMsg = document.getElementById('newsletterMsg');

newsletterForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const email = document.getElementById('newsletterEmail').value.trim();
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!emailPattern.test(email)){
    newsletterMsg.textContent = 'Ingresa un correo válido para suscribirte.';
    newsletterMsg.style.color = '#fff3f0';
    return;
  }

  newsletterMsg.textContent = `¡Listo! Te escribiremos a ${email} cada viernes.`;
  newsletterMsg.style.color = '#fff';
  newsletterForm.reset();
});

// ---------- Scroll reveal ----------
const revealTargets = document.querySelectorAll('.menu-card, .gallery-item, .visit-card, .nosotros-content');
revealTargets.forEach(el => el.classList.add('reveal'));
const io = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting){ entry.target.classList.add('in'); io.unobserve(entry.target); }
  });
}, { threshold:0.12 });
revealTargets.forEach(el => io.observe(el));

// ---------- Smooth scroll ----------
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e){
    const targetId = this.getAttribute('href');
    if (targetId.length > 1){
      const target = document.querySelector(targetId);
      if (target){
        e.preventDefault();
        const top = target.getBoundingClientRect().top + window.scrollY - 80;
        window.scrollTo({ top, behavior:'smooth' });
      }
    }
  });
});
