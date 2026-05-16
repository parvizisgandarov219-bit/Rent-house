let currentProperty = null;

function loadProperty() {
  const params = new URLSearchParams(window.location.search);
  const id = params.get('id');
  const container = document.getElementById('property-detail');
  if (!id || !container) return;

  const prop = typeof getStoredPropertyById === 'function'
    ? getStoredPropertyById(id)
    : getPropertyById(id);

  if (!prop) {
    container.innerHTML = '<div class="container section"><h2>Property not found.</h2><a href="listings.html" class="btn btn-primary">Browse Listings</a></div>';
    return;
  }

  currentProperty = prop;
  document.title = `${prop.title} – StayEasy`;

  const gradient = getPropertyGradient(prop);
  const amenityIcons = {
    'WiFi': 'fa-wifi', 'Pool': 'fa-person-swimming', 'Air Conditioning': 'fa-wind',
    'Kitchen': 'fa-utensils', 'Parking': 'fa-car', 'BBQ Grill': 'fa-fire',
    'Beach Access': 'fa-umbrella-beach', 'Hot Tub': 'fa-hot-tub-person',
    'Washer/Dryer': 'fa-shirt', 'TV': 'fa-tv', 'Gym': 'fa-dumbbell',
    'Garden': 'fa-seedling', 'City View': 'fa-city', 'Doorman': 'fa-person',
    'Elevator': 'fa-elevator', 'Mountain View': 'fa-mountain', 'Deck': 'fa-chair',
    'Hiking Trails': 'fa-person-hiking', 'Fireplace': 'fa-fire-flame-curved',
    'Smart TV': 'fa-tv', 'Rooftop Access': 'fa-building', 'Coffee Maker': 'fa-mug-hot',
    'Ocean View': 'fa-water', 'Concierge': 'fa-bell', 'Rooftop Terrace': 'fa-sun',
    'Smart Home': 'fa-house-signal', 'Wine Fridge': 'fa-wine-bottle',
    'Vineyard View': 'fa-wine-glass', 'Wine Cellar': 'fa-wine-glass-empty',
    'BBQ': 'fa-fire', 'Bocce Ball': 'fa-circle', 'Fire Pit': 'fa-fire',
    'Outdoor Kitchen': 'fa-utensils', 'Bike Storage': 'fa-bicycle',
    'Spa': 'fa-spa', 'Desert View': 'fa-sun', 'Lake Access': 'fa-water',
    'Kayaks': 'fa-water', 'Historic Architecture': 'fa-landmark',
    'Heating': 'fa-temperature-high', 'Plunge Pool': 'fa-person-swimming',
    'Hammocks': 'fa-circle', 'Outdoor Shower': 'fa-shower', 'Bikes': 'fa-bicycle',
    'Ski Access': 'fa-person-skiing', 'Steam Room': 'fa-droplet', 'Ski Storage': 'fa-person-skiing',
    'Entertainment System': 'fa-music', 'Gourmet Kitchen': 'fa-utensils', 'Outdoor Dining': 'fa-chair'
  };

  const amenitiesHtml = (prop.amenities || []).map(a => `
    <div class="amenity-item">
      <i class="fa-solid ${amenityIcons[a] || 'fa-check'}"></i> ${a}
    </div>
  `).join('');

  container.innerHTML = `
    <div class="container">
      <div class="property-detail-header">
        <nav class="breadcrumb" style="padding:24px 0 20px;font-size:0.88rem;color:var(--text-light)">
          <a href="index.html" style="color:var(--primary)">Home</a>
          <span style="margin:0 8px">›</span>
          <a href="listings.html" style="color:var(--primary)">Listings</a>
          <span style="margin:0 8px">›</span>
          <span>${prop.title}</span>
        </nav>

        <div class="property-gallery">
          <div class="gallery-main">
            <div class="gallery-img" style="${prop.image ? `background:url('${prop.image}') center/cover` : `background:${gradient}`}"></div>
          </div>
          <div class="gallery-img" style="background:linear-gradient(225deg,${prop.colors[1]},${prop.colors[0]})"></div>
          <div class="gallery-img" style="background:linear-gradient(315deg,${prop.colors[0]},${prop.colors[1]})"></div>
        </div>

        <div class="property-detail-layout">
          <div class="property-detail-main">
            <div class="property-type">${prop.type.toUpperCase()}</div>
            <h1 class="property-detail-title">${prop.title}</h1>
            <div class="property-detail-meta">
              <span><i class="fa-solid fa-location-dot"></i>${prop.location}</span>
              <span class="rating-stars">
                <i class="fa-solid fa-star"></i> ${prop.rating} <small>(${prop.reviews} reviews)</small>
              </span>
              <span><i class="fa-solid fa-user"></i>${prop.guests} guests max</span>
              <span><i class="fa-solid fa-bed"></i>${prop.bedrooms} bedrooms</span>
              <span><i class="fa-solid fa-bath"></i>${prop.bathrooms} bathrooms</span>
              <span><i class="fa-solid fa-vector-square"></i>${(prop.sqft || 0).toLocaleString()} sq ft</span>
            </div>

            <div class="detail-section">
              <h3>About This Place</h3>
              <p>${prop.description}</p>
            </div>

            <div class="detail-section">
              <h3>Amenities</h3>
              <div class="amenities-grid">${amenitiesHtml}</div>
            </div>

            <div class="detail-section">
              <h3>Your Host</h3>
              <div class="host-card">
                <div class="host-avatar" style="background:${prop.host?.color || '#6c63ff'}">${(prop.host?.name || 'H')[0]}</div>
                <div class="host-info">
                  <h4>${prop.host?.name || 'StayEasy Host'}</h4>
                  <p>Hosting on StayEasy since ${prop.host?.since || '2024'}</p>
                  <div class="host-stats">
                    <span><i class="fa-solid fa-star"></i> ${prop.host?.rating || '4.8'} rating</span>
                    <span><i class="fa-solid fa-calendar-check"></i> ${prop.host?.stays || 0}+ stays hosted</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <!-- BOOKING WIDGET -->
          <div class="booking-widget">
            <div class="price">${formatPrice(prop.price)}<span>/night</span></div>
            <div class="rating-row">
              <i class="fa-solid fa-star"></i> ${prop.rating} · ${prop.reviews} reviews
            </div>

            <div class="booking-dates">
              <div class="date-field">
                <label>Check-in</label>
                <input type="date" id="w-checkin" onchange="updateWidgetTotal()" />
              </div>
              <div class="date-field">
                <label>Check-out</label>
                <input type="date" id="w-checkout" onchange="updateWidgetTotal()" />
              </div>
            </div>

            <div class="booking-guests-field">
              <label>Guests</label>
              <select id="w-guests">
                ${Array.from({length: prop.guests}, (_, i) => `<option value="${i+1}">${i+1} Guest${i+1>1?'s':''}</option>`).join('')}
              </select>
            </div>

            <div class="booking-breakdown hidden" id="widget-breakdown">
              <div class="breakdown-row">
                <span id="nights-label">${formatPrice(prop.price)} × 1 night</span>
                <span id="nights-total">${formatPrice(prop.price)}</span>
              </div>
              <div class="breakdown-row">
                <span>Cleaning fee</span>
                <span>${formatPrice(Math.round(prop.price * 0.1))}</span>
              </div>
              <div class="breakdown-row">
                <span>Service fee</span>
                <span>${formatPrice(Math.round(prop.price * 0.12))}</span>
              </div>
              <div class="breakdown-row total">
                <span>Total</span>
                <span id="grand-total">${formatPrice(prop.price + Math.round(prop.price * 0.22))}</span>
              </div>
            </div>

            <button class="btn btn-primary btn-full" style="margin-top:16px" onclick="openBookingModal()">
              Reserve Now
            </button>
            <p style="text-align:center;font-size:0.8rem;color:var(--text-light);margin-top:10px">You won't be charged yet</p>
          </div>
        </div>
      </div>
    </div>
  `;

  const today = new Date().toISOString().split('T')[0];
  const wCheckin  = document.getElementById('w-checkin');
  const wCheckout = document.getElementById('w-checkout');
  wCheckin.min  = today;
  wCheckout.min = today;

  // Enforce checkout > checkin
  wCheckin.addEventListener('change', function () {
    const next = new Date(this.value);
    next.setDate(next.getDate() + 1);
    wCheckout.min = next.toISOString().split('T')[0];
    if (wCheckout.value && wCheckout.value <= this.value) wCheckout.value = '';
    updateWidgetTotal();
  });
}

function updateWidgetTotal() {
  const checkin  = document.getElementById('w-checkin').value;
  const checkout = document.getElementById('w-checkout').value;
  if (!checkin || !checkout || !currentProperty) return;

  const nights = Math.max(1, (new Date(checkout) - new Date(checkin)) / 86400000);
  if (nights <= 0) return;

  const price    = currentProperty.price;
  const cleaning = Math.round(price * 0.1);
  const service  = Math.round(price * 0.12);
  const total    = price * nights + cleaning + service;

  document.getElementById('nights-label').textContent  = `${formatPrice(price)} × ${nights} night${nights > 1 ? 's' : ''}`;
  document.getElementById('nights-total').textContent  = formatPrice(price * nights);
  document.getElementById('grand-total').textContent   = formatPrice(total);
  document.getElementById('widget-breakdown').classList.remove('hidden');
}

function openBookingModal() {
  // Require login
  const user = typeof getCurrentUser === 'function' ? getCurrentUser() : null;
  if (!user) {
    window.location.href = 'login.html?redirect=' + encodeURIComponent(window.location.href);
    return;
  }

  const modal = document.getElementById('booking-modal');
  modal.classList.remove('hidden');

  const checkin  = document.getElementById('w-checkin')?.value;
  const checkout = document.getElementById('w-checkout')?.value;
  if (checkin)  document.getElementById('b-checkin').value  = checkin;
  if (checkout) document.getElementById('b-checkout').value = checkout;

  // Pre-fill user info
  document.getElementById('b-name').value  = user.name  || '';
  document.getElementById('b-email').value = user.email || '';

  const today = new Date().toISOString().split('T')[0];
  const bCheckin  = document.getElementById('b-checkin');
  const bCheckout = document.getElementById('b-checkout');
  bCheckin.min  = today;
  bCheckout.min = checkin || today;

  // Enforce checkout > checkin in modal
  bCheckin.onchange = function () {
    const next = new Date(this.value);
    next.setDate(next.getDate() + 1);
    bCheckout.min = next.toISOString().split('T')[0];
    if (bCheckout.value && bCheckout.value <= this.value) bCheckout.value = '';
    updateBookingSummary();
  };

  updateBookingSummary();
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  document.getElementById('booking-modal').classList.add('hidden');
  document.body.style.overflow = '';
}

function updateBookingSummary() {
  const checkin  = document.getElementById('b-checkin').value;
  const checkout = document.getElementById('b-checkout').value;
  const summaryEl = document.getElementById('booking-summary');
  if (!checkin || !checkout || !currentProperty) { summaryEl.innerHTML = ''; return; }

  const nights   = Math.max(1, (new Date(checkout) - new Date(checkin)) / 86400000);
  const price    = currentProperty.price;
  const cleaning = Math.round(price * 0.1);
  const service  = Math.round(price * 0.12);
  const total    = price * nights + cleaning + service;

  summaryEl.innerHTML = `
    <div class="sum-row"><span>${formatPrice(price)} × ${nights} night${nights > 1 ? 's' : ''}</span><span>${formatPrice(price * nights)}</span></div>
    <div class="sum-row"><span>Cleaning fee</span><span>${formatPrice(cleaning)}</span></div>
    <div class="sum-row"><span>Service fee</span><span>${formatPrice(service)}</span></div>
    <div class="sum-row total"><span>Total</span><span>${formatPrice(total)}</span></div>
  `;
}

function submitBooking(e) {
  e.preventDefault();

  const user = typeof getCurrentUser === 'function' ? getCurrentUser() : null;
  if (!user) {
    closeModal();
    window.location.href = 'login.html?redirect=' + encodeURIComponent(window.location.href);
    return;
  }

  const checkin  = document.getElementById('b-checkin').value;
  const checkout = document.getElementById('b-checkout').value;
  const guests   = document.getElementById('b-guests').value;
  const name     = document.getElementById('b-name').value.trim();
  const email    = document.getElementById('b-email').value.trim();

  if (!checkin || !checkout) {
    showToast('Please select check-in and check-out dates.', 'error');
    return;
  }
  if (new Date(checkout) <= new Date(checkin)) {
    showToast('Check-out must be after check-in.', 'error');
    return;
  }

  // Availability check
  if (typeof isAvailable === 'function' && !isAvailable(currentProperty.id, checkin, checkout)) {
    showToast('Property is not available for the selected dates.', 'error');
    return;
  }

  const nights   = Math.max(1, (new Date(checkout) - new Date(checkin)) / 86400000);
  const price    = currentProperty.price;
  const cleaning = Math.round(price * 0.1);
  const service  = Math.round(price * 0.12);
  const total    = price * nights + cleaning + service;

  const booking = typeof createBooking === 'function' ? createBooking({
    propertyId:   currentProperty.id,
    propertyName: currentProperty.title,
    userId:       user.id,
    guestName:    name,
    email,
    phone:        document.getElementById('b-phone').value,
    checkin,
    checkout,
    guests:       parseInt(guests) || 1,
    notes:        document.getElementById('b-notes').value,
    nights,
    total
  }) : null;

  closeModal();
  _showBookingConfirmation(booking, checkin, checkout, total);
}

function _showBookingConfirmation(booking, checkin, checkout, total) {
  // Remove old banner if any
  document.getElementById('prop-conf-banner')?.remove();

  const banner = document.createElement('div');
  banner.id = 'prop-conf-banner';
  banner.className = 'booking-confirmation';
  banner.style.cssText = 'margin:20px 0';

  const fmtDate = d => new Date(d).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  const bookingId = booking?.id || 'BK' + Date.now();

  banner.innerHTML = `
    <div class="booking-confirmation-icon"><i class="fa-solid fa-check"></i></div>
    <div>
      <h3>Booking Confirmed!</h3>
      <p>Your reservation has been submitted. Booking ID: <code>${bookingId}</code></p>
      <p style="margin-top:6px;font-size:0.85rem;color:#047857">
        Check-in: <strong>${fmtDate(checkin)}</strong> &nbsp;|&nbsp;
        Check-out: <strong>${fmtDate(checkout)}</strong> &nbsp;|&nbsp;
        Total: <strong>$${total.toLocaleString()}</strong>
      </p>
      <p style="margin-top:4px;font-size:0.82rem;color:#059669">
        <i class="fa-solid fa-envelope"></i> A confirmation has been sent to your email.
      </p>
    </div>
  `;

  const detailContainer = document.querySelector('.property-detail .container');
  if (detailContainer) detailContainer.insertAdjacentElement('afterbegin', banner);
  banner.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

// Modal close on overlay click
document.getElementById('booking-modal')?.addEventListener('click', (e) => {
  if (e.target === e.currentTarget) closeModal();
});

// Update summary when dates change in modal
document.getElementById('b-checkin')?.addEventListener('change', updateBookingSummary);
document.getElementById('b-checkout')?.addEventListener('change', updateBookingSummary);

document.addEventListener('DOMContentLoaded', loadProperty);
