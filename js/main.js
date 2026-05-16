// Navbar scroll effect
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  if (window.scrollY > 60) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
});

// Mobile hamburger
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('nav-links');
if (hamburger) {
  hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('open');
  });
  document.addEventListener('click', (e) => {
    if (!hamburger.contains(e.target) && !navLinks.contains(e.target)) {
      navLinks.classList.remove('open');
    }
  });
}

// Set min dates for inputs
document.querySelectorAll('input[type="date"]').forEach(input => {
  input.min = new Date().toISOString().split('T')[0];
});

// Hero search
function searchProperties() {
  const location = document.getElementById('location-input')?.value || '';
  const checkin = document.getElementById('checkin-input')?.value || '';
  const checkout = document.getElementById('checkout-input')?.value || '';
  const guests = document.getElementById('guests-input')?.value || '';

  const params = new URLSearchParams();
  if (location) params.set('location', location);
  if (checkin) params.set('checkin', checkin);
  if (checkout) params.set('checkout', checkout);
  if (guests) params.set('guests', guests);

  window.location.href = 'listings.html?' + params.toString();
}

// Allow Enter key in hero search
document.getElementById('location-input')?.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') searchProperties();
});

// Newsletter
function subscribeNewsletter(e) {
  e.preventDefault();
  const msg = document.getElementById('newsletter-msg');
  if (msg) {
    msg.textContent = 'You\'re subscribed! Welcome to StayEasy.';
    e.target.reset();
    setTimeout(() => { msg.textContent = ''; }, 4000);
  }
}

// Toast notification
function showToast(message, type = 'success') {
  const existing = document.querySelector('.toast');
  if (existing) existing.remove();

  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  const icon = type === 'success' ? 'fa-circle-check' : 'fa-circle-xmark';
  toast.innerHTML = `<i class="fa-solid ${icon}"></i> ${message}`;
  document.body.appendChild(toast);

  setTimeout(() => {
    toast.style.animation = 'slideOut 0.3s ease forwards';
    setTimeout(() => toast.remove(), 300);
  }, 3500);
}

// Render featured properties on home page
function renderFeatured() {
  const grid = document.getElementById('featured-grid');
  if (!grid) return;
  const all = typeof getStoredProperties === 'function' ? getStoredProperties() : (properties || []);
  const featured = all.filter(p => p.featured).slice(0, 6);
  grid.innerHTML = featured.map(p => renderPropertyCard(p)).join('');
}

// Property card HTML
function renderPropertyCard(p) {
  const gradient = getPropertyGradient(p);
  const bgStyle  = p.image ? `background:url('${p.image}') center/cover` : `background:${gradient}`;
  const badgeHtml = p.badge ? `<div class="property-badge ${p.badge === 'Featured' ? 'featured' : ''}">${p.badge}</div>` : '';
  return `
    <div class="property-card" onclick="window.location='property.html?id=${p.id}'">
      <div class="property-img">
        <div class="property-img-bg" style="${bgStyle}"></div>
        ${badgeHtml}
        <button class="property-wishlist" onclick="toggleWishlist(event, ${p.id})" aria-label="Save to wishlist">
          <i class="fa-${isWishlisted(p.id) ? 'solid' : 'regular'} fa-heart"></i>
        </button>
      </div>
      <div class="property-body">
        <div class="property-type">${p.type}</div>
        <h3 class="property-title">${p.title}</h3>
        <div class="property-location"><i class="fa-solid fa-location-dot"></i>${p.location}</div>
        <div class="property-meta">
          <span><i class="fa-solid fa-user"></i>${p.guests} guests</span>
          <span><i class="fa-solid fa-bed"></i>${p.bedrooms} beds</span>
          <span><i class="fa-solid fa-bath"></i>${p.bathrooms} baths</span>
        </div>
        <div class="property-footer">
          <div class="property-price">${formatPrice(p.price)}<span>/night</span></div>
          <div class="property-rating">
            <i class="fa-solid fa-star"></i>
            <span>${p.rating}</span>
            <small>(${p.reviews})</small>
          </div>
        </div>
      </div>
    </div>
  `;
}

// Wishlist (localStorage)
function getWishlist() {
  return JSON.parse(localStorage.getItem('stayeasy_wishlist') || '[]');
}

function isWishlisted(id) {
  return getWishlist().includes(id);
}

function toggleWishlist(e, id) {
  e.stopPropagation();
  const wishlist = getWishlist();
  const idx = wishlist.indexOf(id);
  if (idx === -1) {
    wishlist.push(id);
    showToast('Added to wishlist!');
  } else {
    wishlist.splice(idx, 1);
    showToast('Removed from wishlist', 'error');
  }
  localStorage.setItem('stayeasy_wishlist', JSON.stringify(wishlist));

  const btn = e.currentTarget;
  const icon = btn.querySelector('i');
  if (idx === -1) {
    icon.className = 'fa-solid fa-heart';
    btn.classList.add('active');
  } else {
    icon.className = 'fa-regular fa-heart';
    btn.classList.remove('active');
  }
}

// FAQ toggle
function toggleFaq(btn) {
  const answer = btn.nextElementSibling;
  const isOpen = answer.classList.contains('open');

  document.querySelectorAll('.faq-answer').forEach(a => a.classList.remove('open'));
  document.querySelectorAll('.faq-question').forEach(q => q.classList.remove('open'));

  if (!isOpen) {
    answer.classList.add('open');
    btn.classList.add('open');
  }
}

// Init
document.addEventListener('DOMContentLoaded', () => {
  renderFeatured();
});
