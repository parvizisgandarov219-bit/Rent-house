let currentProperty = null;

function loadProperty() {
  const params = new URLSearchParams(window.location.search);
  const id = params.get('id');
  const container = document.getElementById('property-detail');

  if (!id || !container) return;

  const prop = getPropertyById(id);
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
    'Hot Tub': 'fa-hot-tub-person', 'Kayaks': 'fa-water', 'Historic Architecture': 'fa-landmark',
    'Heating': 'fa-temperature-high', 'Plunge Pool': 'fa-person-swimming',
    'Hammocks': 'fa-hammock', 'Outdoor Shower': 'fa-shower', 'Bikes': 'fa-bicycle',
    'Ski Access': 'fa-person-skiing', 'Steam Room': 'fa-steam', 'Ski Storage': 'fa-person-skiing',
    'Mountain View': 'fa-mountain', 'Entertainment System': 'fa-music',
    'Gourmet Kitchen': 'fa-utensils', 'Outdoor Dining': 'fa-chair'
  };

  const amenitiesHtml = prop.amenities.map(a => `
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
            <div class="gallery-img" style="background:${gradient}"></div>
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
              <span><i class="fa-solid fa-vector-square"></i>${prop.sqft.toLocaleString()} sq ft</span>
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
                <div class="host-avatar" style="background:${prop.host.color}">${prop.host.name[0]}</div>
                <div class="host-info">
                  <h4>${prop.host.name}</h4>
                  <p>Hosting on StayEasy since ${prop.host.since}</p>
                  <div class="host-stats">
                    <span><i class="fa-solid fa-star"></i> ${prop.host.rating} rating</span>
                    <span><i class="fa-solid fa-calendar-check"></i> ${prop.host.stays}+ stays hosted</span>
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

  // Set min dates
  const today = new Date().toISOString().split('T')[0];
  document.getElementById('w-checkin').min = today;
  document.getElementById('w-checkout').min = today;
}

function updateWidgetTotal() {
  const checkin = document.getElementById('w-checkin').value;
  const checkout = document.getElementById('w-checkout').value;

  if (!checkin || !checkout || !currentProperty) return;

  const nights = Math.max(1, (new Date(checkout) - new Date(checkin)) / 86400000);
  if (nights <= 0) return;

  const price = currentProperty.price;
  const cleaning = Math.round(price * 0.1);
  const service = Math.round(price * 0.12);
  const total = price * nights + cleaning + service;

  document.getElementById('nights-label').textContent = `${formatPrice(price)} × ${nights} night${nights > 1 ? 's' : ''}`;
  document.getElementById('nights-total').textContent = formatPrice(price * nights);
  document.getElementById('grand-total').textContent = formatPrice(total);
  document.getElementById('widget-breakdown').classList.remove('hidden');
}

function openBookingModal() {
  const modal = document.getElementById('booking-modal');
  modal.classList.remove('hidden');

  const checkin = document.getElementById('w-checkin')?.value;
  const checkout = document.getElementById('w-checkout')?.value;
  if (checkin) document.getElementById('b-checkin').value = checkin;
  if (checkout) document.getElementById('b-checkout').value = checkout;

  updateBookingSummary();
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  document.getElementById('booking-modal').classList.add('hidden');
  document.body.style.overflow = '';
}

function updateBookingSummary() {
  const checkin = document.getElementById('b-checkin').value;
  const checkout = document.getElementById('b-checkout').value;
  const summaryEl = document.getElementById('booking-summary');

  if (!checkin || !checkout || !currentProperty) {
    summaryEl.innerHTML = '';
    return;
  }

  const nights = Math.max(1, (new Date(checkout) - new Date(checkin)) / 86400000);
  const price = currentProperty.price;
  const cleaning = Math.round(price * 0.1);
  const service = Math.round(price * 0.12);
  const total = price * nights + cleaning + service;

  summaryEl.innerHTML = `
    <div class="sum-row"><span>${formatPrice(price)} × ${nights} night${nights > 1 ? 's' : ''}</span><span>${formatPrice(price * nights)}</span></div>
    <div class="sum-row"><span>Cleaning fee</span><span>${formatPrice(cleaning)}</span></div>
    <div class="sum-row"><span>Service fee</span><span>${formatPrice(service)}</span></div>
    <div class="sum-row total"><span>Total</span><span>${formatPrice(total)}</span></div>
  `;
}

function submitBooking(e) {
  e.preventDefault();
  closeModal();
  showToast('Booking confirmed! Check your email for details.', 'success');
}

// Close modal on overlay click
document.getElementById('booking-modal')?.addEventListener('click', (e) => {
  if (e.target === e.currentTarget) closeModal();
});

// Update summary when dates change in modal
document.getElementById('b-checkin')?.addEventListener('change', updateBookingSummary);
document.getElementById('b-checkout')?.addEventListener('change', updateBookingSummary);

document.addEventListener('DOMContentLoaded', loadProperty);
