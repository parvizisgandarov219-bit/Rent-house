/* ============================================================
   StayEasy – Admin Dashboard
   ============================================================ */

let _editingPropId = null;

document.addEventListener('DOMContentLoaded', () => {
  const user = getCurrentUser();
  if (!user || !user.isAdmin) {
    window.location.href = 'index.html';
    return;
  }
  showSection('overview');
});

/* ---- Section routing ---- */

function showSection(section) {
  // Update sidebar active link
  ['overview', 'properties', 'bookings', 'users'].forEach(s => {
    const el = document.getElementById('nav-' + s);
    if (el) el.classList.toggle('active', s === section);
  });

  const content = document.getElementById('dash-content');
  switch (section) {
    case 'overview':   content.innerHTML = _renderOverview();    break;
    case 'properties': content.innerHTML = _renderProperties();  break;
    case 'bookings':   content.innerHTML = _renderBookings();    break;
    case 'users':      content.innerHTML = _renderUsers();       break;
  }
}

/* ---- Overview ---- */

function _renderOverview() {
  const props    = getStoredProperties();
  const bookings = getBookings();
  const pending  = bookings.filter(b => b.status === 'pending').length;
  const revenue  = bookings
    .filter(b => b.status === 'confirmed')
    .reduce((s, b) => s + (b.total || 0), 0);

  const recent = [...bookings]
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
    .slice(0, 6);

  return `
    <div>
      <div class="dash-page-title">Overview</div>
      <div class="dash-page-sub">Welcome back, Admin! Here's a snapshot of the platform.</div>

      <div class="stats-row">
        <div class="stat-card">
          <div class="stat-icon-box purple"><i class="fa-solid fa-house-chimney"></i></div>
          <div>
            <div class="stat-value">${props.length}</div>
            <div class="stat-label">Total Properties</div>
          </div>
        </div>
        <div class="stat-card">
          <div class="stat-icon-box blue"><i class="fa-solid fa-calendar-check"></i></div>
          <div>
            <div class="stat-value">${bookings.length}</div>
            <div class="stat-label">Total Bookings</div>
          </div>
        </div>
        <div class="stat-card">
          <div class="stat-icon-box green"><i class="fa-solid fa-dollar-sign"></i></div>
          <div>
            <div class="stat-value">$${revenue.toLocaleString()}</div>
            <div class="stat-label">Confirmed Revenue</div>
          </div>
        </div>
        <div class="stat-card">
          <div class="stat-icon-box orange"><i class="fa-solid fa-clock"></i></div>
          <div>
            <div class="stat-value">${pending}</div>
            <div class="stat-label">Pending Bookings</div>
          </div>
        </div>
      </div>

      <div class="dash-table-card">
        <div class="dash-table-head">
          <h3>Recent Bookings</h3>
          <button class="btn btn-outline" style="padding:7px 14px;font-size:0.85rem" onclick="showSection('bookings')">
            View All <i class="fa-solid fa-arrow-right"></i>
          </button>
        </div>
        ${recent.length === 0 ? `
          <div class="dash-empty">
            <i class="fa-solid fa-calendar-xmark"></i>
            <h3>No bookings yet</h3>
            <p>Bookings will appear here when customers reserve properties.</p>
          </div>
        ` : `
          <div style="overflow-x:auto">
            <table class="dash-table">
              <thead>
                <tr>
                  <th>Booking ID</th><th>Guest</th><th>Property</th>
                  <th>Dates</th><th>Total</th><th>Status</th><th>Payment</th>
                </tr>
              </thead>
              <tbody>
                ${recent.map(b => {
                  const prop = getStoredPropertyById(b.propertyId);
                  return `<tr>
                    <td><span class="booking-id">${b.id}</span></td>
                    <td><strong>${b.guestName}</strong></td>
                    <td><span class="prop-name-cell">${prop ? prop.title : '—'}</span></td>
                    <td style="white-space:nowrap">${_fmtDate(b.checkin)} → ${_fmtDate(b.checkout)}</td>
                    <td><strong>$${(b.total || 0).toLocaleString()}</strong></td>
                    <td>${_statusBadge(b.status)}</td>
                    <td>${_payBadge(b.paymentStatus)}</td>
                  </tr>`;
                }).join('')}
              </tbody>
            </table>
          </div>
        `}
      </div>
    </div>
  `;
}

/* ---- Properties ---- */

function _renderProperties() {
  const props = getStoredProperties();
  return `
    <div>
      <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:24px;flex-wrap:wrap;gap:12px">
        <div>
          <div class="dash-page-title">Properties</div>
          <div class="dash-page-sub" style="margin-bottom:0">Manage all rental listings</div>
        </div>
        <button class="btn btn-primary" onclick="openAddProp()">
          <i class="fa-solid fa-plus"></i> Add Property
        </button>
      </div>

      <div class="dash-table-card">
        <div class="dash-table-head">
          <h3>${props.length} Propert${props.length === 1 ? 'y' : 'ies'}</h3>
        </div>
        ${props.length === 0 ? `
          <div class="dash-empty">
            <i class="fa-solid fa-house-circle-xmark"></i>
            <h3>No properties yet</h3>
            <p>Click "Add Property" to create your first listing.</p>
          </div>
        ` : `
          <div style="overflow-x:auto">
            <table class="dash-table">
              <thead>
                <tr>
                  <th>Property</th><th>Type</th><th>Location</th>
                  <th>$/Night</th><th>Guests</th><th>Beds</th>
                  <th>Badge</th><th>Featured</th><th>Actions</th>
                </tr>
              </thead>
              <tbody>
                ${props.map(p => `
                  <tr>
                    <td><span class="prop-name-cell">${p.title}</span></td>
                    <td style="text-transform:capitalize">${p.type}</td>
                    <td>${p.location}</td>
                    <td><strong>$${p.price}</strong></td>
                    <td>${p.guests}</td>
                    <td>${p.bedrooms}</td>
                    <td>${p.badge ? `<span class="badge badge-confirmed">${p.badge}</span>` : '<span style="color:#ccc">—</span>'}</td>
                    <td style="text-align:center">${p.featured
                      ? '<i class="fa-solid fa-check" style="color:var(--green)"></i>'
                      : '<i class="fa-solid fa-xmark" style="color:#ddd"></i>'
                    }</td>
                    <td>
                      <div class="tbl-actions">
                        <button class="btn-icon" onclick="openEditProp(${p.id})" title="Edit">
                          <i class="fa-solid fa-pen"></i>
                        </button>
                        <button class="btn-icon danger" onclick="confirmDelete('prop', ${p.id}, '${p.title.replace(/'/g,"\\'")}')">
                          <i class="fa-solid fa-trash"></i>
                        </button>
                      </div>
                    </td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
        `}
      </div>
    </div>
  `;
}

/* ---- Bookings ---- */

function _renderBookings() {
  const bookings = [...getBookings()].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  return `
    <div>
      <div class="dash-page-title">Bookings</div>
      <div class="dash-page-sub">Track and manage all reservations</div>

      <div class="dash-table-card">
        <div class="dash-table-head">
          <h3>${bookings.length} Booking${bookings.length === 1 ? '' : 's'}</h3>
        </div>
        ${bookings.length === 0 ? `
          <div class="dash-empty">
            <i class="fa-solid fa-calendar-xmark"></i>
            <h3>No bookings yet</h3>
            <p>Bookings will appear here when customers make reservations.</p>
          </div>
        ` : `
          <div style="overflow-x:auto">
            <table class="dash-table">
              <thead>
                <tr>
                  <th>ID</th><th>Guest</th><th>Property</th>
                  <th>Check-in</th><th>Check-out</th><th>Nights</th>
                  <th>Total</th><th>Booking Status</th><th>Payment</th><th>Action</th>
                </tr>
              </thead>
              <tbody>
                ${bookings.map(b => {
                  const prop = getStoredPropertyById(b.propertyId);
                  return `<tr>
                    <td><span class="booking-id">${b.id}</span></td>
                    <td>
                      <div style="font-weight:600;color:var(--dark)">${b.guestName}</div>
                      <div style="font-size:0.78rem;color:var(--text-light)">${b.email}</div>
                    </td>
                    <td><span class="prop-name-cell">${prop ? prop.title : '—'}</span></td>
                    <td style="white-space:nowrap">${_fmtDate(b.checkin)}</td>
                    <td style="white-space:nowrap">${_fmtDate(b.checkout)}</td>
                    <td>${b.nights || '—'}</td>
                    <td><strong>$${(b.total || 0).toLocaleString()}</strong></td>
                    <td>
                      <select class="status-select" onchange="changeStatus('${b.id}', this.value)">
                        <option value="pending"   ${b.status === 'pending'   ? 'selected' : ''}>⏳ Pending</option>
                        <option value="confirmed" ${b.status === 'confirmed' ? 'selected' : ''}>✅ Confirmed</option>
                        <option value="cancelled" ${b.status === 'cancelled' ? 'selected' : ''}>❌ Cancelled</option>
                      </select>
                    </td>
                    <td>
                      <select class="status-select" onchange="changePayment('${b.id}', this.value)">
                        <option value="pending" ${b.paymentStatus === 'pending' ? 'selected' : ''}>⏳ Pending</option>
                        <option value="paid"    ${b.paymentStatus === 'paid'    ? 'selected' : ''}>✅ Paid</option>
                      </select>
                    </td>
                    <td>
                      <button class="btn-icon danger" onclick="confirmDelete('booking', '${b.id}', '${b.id}')">
                        <i class="fa-solid fa-trash"></i>
                      </button>
                    </td>
                  </tr>`;
                }).join('')}
              </tbody>
            </table>
          </div>
        `}
      </div>
    </div>
  `;
}

/* ---- Users ---- */

function _renderUsers() {
  const users    = JSON.parse(localStorage.getItem('stayeasy_users_db') || '[]');
  const bookings = getBookings();
  return `
    <div>
      <div class="dash-page-title">Users</div>
      <div class="dash-page-sub">Registered accounts on StayEasy</div>

      <div class="dash-table-card">
        <div class="dash-table-head">
          <h3>${users.length} User${users.length === 1 ? '' : 's'}</h3>
        </div>
        <div style="overflow-x:auto">
          <table class="dash-table">
            <thead>
              <tr><th>Name</th><th>Email</th><th>Role</th><th>Joined</th><th>Bookings</th></tr>
            </thead>
            <tbody>
              ${users.map(u => {
                const count = bookings.filter(b => b.userId === u.id).length;
                return `<tr>
                  <td>
                    <div style="display:flex;align-items:center;gap:10px">
                      <div style="width:34px;height:34px;border-radius:50%;background:var(--primary);color:white;display:flex;align-items:center;justify-content:center;font-weight:700;font-size:0.85rem;flex-shrink:0">${u.name[0].toUpperCase()}</div>
                      <strong style="color:var(--dark)">${u.name}</strong>
                    </div>
                  </td>
                  <td>${u.email}</td>
                  <td>${u.isAdmin ? '<span class="badge badge-confirmed">Admin</span>' : '<span class="badge badge-pending">Customer</span>'}</td>
                  <td>${u.joinedAt || '—'}</td>
                  <td>${count}</td>
                </tr>`;
              }).join('')}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  `;
}

/* ---- Property CRUD ---- */

function openAddProp() {
  _editingPropId = null;
  document.getElementById('prop-modal-title').innerHTML = '<i class="fa-solid fa-plus" style="color:var(--primary)"></i> Add New Property';
  document.getElementById('prop-form').reset();
  document.getElementById('prop-modal').classList.remove('hidden');
  document.body.style.overflow = 'hidden';
}

function openEditProp(id) {
  const prop = getStoredPropertyById(id);
  if (!prop) return;
  _editingPropId = id;
  document.getElementById('prop-modal-title').innerHTML = '<i class="fa-solid fa-pen" style="color:var(--primary)"></i> Edit Property';
  document.getElementById('pf-title').value    = prop.title;
  document.getElementById('pf-type').value     = prop.type;
  document.getElementById('pf-location').value = prop.location;
  document.getElementById('pf-price').value    = prop.price;
  document.getElementById('pf-guests').value   = prop.guests;
  document.getElementById('pf-bedrooms').value = prop.bedrooms;
  document.getElementById('pf-bathrooms').value = prop.bathrooms;
  document.getElementById('pf-sqft').value     = prop.sqft;
  document.getElementById('pf-badge').value    = prop.badge || '';
  document.getElementById('pf-featured').value = prop.featured ? 'true' : 'false';
  document.getElementById('pf-desc').value     = prop.description;
  document.getElementById('pf-image').value    = prop.image || '';
  document.getElementById('pf-amenities').value = (prop.amenities || []).join(', ');
  document.getElementById('prop-modal').classList.remove('hidden');
  document.body.style.overflow = 'hidden';
}

function closePropModal() {
  document.getElementById('prop-modal').classList.add('hidden');
  document.body.style.overflow = '';
}

function savePropForm(e) {
  e.preventDefault();
  const existing = _editingPropId ? getStoredPropertyById(_editingPropId) : {};
  const propData = {
    title:       document.getElementById('pf-title').value.trim(),
    type:        document.getElementById('pf-type').value,
    location:    document.getElementById('pf-location').value.trim(),
    price:       parseInt(document.getElementById('pf-price').value),
    guests:      parseInt(document.getElementById('pf-guests').value),
    bedrooms:    parseInt(document.getElementById('pf-bedrooms').value),
    bathrooms:   parseInt(document.getElementById('pf-bathrooms').value),
    sqft:        parseInt(document.getElementById('pf-sqft').value),
    badge:       document.getElementById('pf-badge').value || null,
    featured:    document.getElementById('pf-featured').value === 'true',
    description: document.getElementById('pf-desc').value.trim(),
    image:       document.getElementById('pf-image').value.trim() || null,
    amenities:   document.getElementById('pf-amenities').value.split(',').map(a => a.trim()).filter(Boolean),
    rating:      existing?.rating  || 4.5,
    reviews:     existing?.reviews || 0,
    host:        existing?.host    || { name: 'StayEasy Host', rating: 4.8, stays: 0, since: '2026', color: '#6c63ff' },
    colors:      existing?.colors  || _randomColors()
  };

  const props = getStoredProperties();
  if (_editingPropId) {
    const idx = props.findIndex(p => p.id === _editingPropId);
    if (idx !== -1) props[idx] = { ...props[idx], ...propData };
  } else {
    const newId = props.length > 0 ? Math.max(...props.map(p => p.id)) + 1 : 1;
    props.push({ id: newId, ...propData });
  }

  saveStoredProperties(props);
  closePropModal();
  showSection('properties');
  showToast(_editingPropId ? 'Property updated successfully!' : 'New property added!', 'success');
}

/* ---- Booking status ---- */

function changeStatus(id, status) {
  updateBookingStatus(id, status);
  showToast(`Booking status updated to "${status}".`, 'success');
}

function changePayment(id, paymentStatus) {
  updateBookingPayment(id, paymentStatus);
  showToast(`Payment status updated to "${paymentStatus}".`, 'success');
}

/* ---- Generic confirm + delete ---- */

function confirmDelete(type, id, label) {
  const titles = { prop: 'Delete Property?', booking: 'Delete Booking?' };
  const msgs   = {
    prop:    `"${label}" and all its data will be permanently removed.`,
    booking: `Booking ${label} will be permanently removed.`
  };
  document.getElementById('confirm-title').textContent = titles[type] || 'Are you sure?';
  document.getElementById('confirm-msg').textContent   = msgs[type]   || 'This cannot be undone.';
  document.getElementById('confirm-do-btn').onclick = () => {
    if (type === 'prop') {
      saveStoredProperties(getStoredProperties().filter(p => p.id !== id));
      closeConfirmModal(); showSection('properties');
      showToast('Property deleted.', 'error');
    } else {
      deleteBooking(id);
      closeConfirmModal(); showSection('bookings');
      showToast('Booking deleted.', 'error');
    }
  };
  document.getElementById('confirm-modal').classList.remove('hidden');
  document.body.style.overflow = 'hidden';
}

function closeConfirmModal() {
  document.getElementById('confirm-modal').classList.add('hidden');
  document.body.style.overflow = '';
}

/* ---- Helpers ---- */

function _fmtDate(d) {
  if (!d) return '—';
  return new Date(d).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
}

function _statusBadge(status) {
  const map = { pending: 'badge-pending', confirmed: 'badge-confirmed', cancelled: 'badge-cancelled' };
  return `<span class="badge ${map[status] || ''}">${status || '—'}</span>`;
}

function _payBadge(ps) {
  return ps === 'paid'
    ? '<span class="badge badge-confirmed">Paid</span>'
    : '<span class="badge badge-pending">Pending</span>';
}

function _randomColors() {
  const palettes = [
    ['#1a6b8a','#2980b9'], ['#2c3e50','#34495e'], ['#6d4c41','#795548'],
    ['#558b2f','#689f38'], ['#1565c0','#0288d1'], ['#e65100','#f57c00'],
    ['#4a148c','#6a1b9a'], ['#37474f','#546e7a']
  ];
  return palettes[Math.floor(Math.random() * palettes.length)];
}

/* ---- Close modals on overlay click ---- */
document.getElementById('prop-modal')?.addEventListener('click', e => {
  if (e.target === e.currentTarget) closePropModal();
});
document.getElementById('confirm-modal')?.addEventListener('click', e => {
  if (e.target === e.currentTarget) closeConfirmModal();
});
