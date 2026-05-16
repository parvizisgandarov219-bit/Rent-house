/* ============================================================
   StayEasy – Authentication & Booking Management
   ============================================================ */

const AUTH_USER_KEY  = 'stayeasy_user';
const USERS_DB_KEY   = 'stayeasy_users_db';
const BOOKINGS_DB_KEY = 'stayeasy_bookings';

/* ---- User DB ---- */

function _initUsersDB() {
  if (!localStorage.getItem(USERS_DB_KEY)) {
    localStorage.setItem(USERS_DB_KEY, JSON.stringify([
      {
        id: 'admin_1',
        name: 'Admin',
        email: 'admin@stayeasy.com',
        password: 'admin123',
        isAdmin: true,
        joinedAt: '2024-01-01'
      }
    ]));
  }
}

function _getUsers() {
  return JSON.parse(localStorage.getItem(USERS_DB_KEY) || '[]');
}

/* ---- Session ---- */

function getCurrentUser() {
  try { return JSON.parse(localStorage.getItem(AUTH_USER_KEY)); }
  catch (e) { return null; }
}

function authLogin(email, password) {
  const user = _getUsers().find(
    u => u.email.toLowerCase() === email.toLowerCase() && u.password === password
  );
  if (!user) return { ok: false, error: 'Invalid email or password.' };
  const { password: _, ...safe } = user;
  localStorage.setItem(AUTH_USER_KEY, JSON.stringify(safe));
  return { ok: true, user: safe };
}

function authRegister(name, email, password) {
  const users = _getUsers();
  if (users.some(u => u.email.toLowerCase() === email.toLowerCase())) {
    return { ok: false, error: 'Email is already registered.' };
  }
  const user = {
    id: 'user_' + Date.now(),
    name: name.trim(),
    email: email.toLowerCase().trim(),
    password,
    isAdmin: false,
    joinedAt: new Date().toISOString().split('T')[0]
  };
  users.push(user);
  localStorage.setItem(USERS_DB_KEY, JSON.stringify(users));
  const { password: _, ...safe } = user;
  localStorage.setItem(AUTH_USER_KEY, JSON.stringify(safe));
  return { ok: true, user: safe };
}

function authLogout() {
  localStorage.removeItem(AUTH_USER_KEY);
  window.location.href = 'index.html';
}

/* ---- Bookings ---- */

function getBookings() {
  return JSON.parse(localStorage.getItem(BOOKINGS_DB_KEY) || '[]');
}

function createBooking(data) {
  const bookings = getBookings();
  const booking = {
    id: 'BK' + Date.now(),
    status: 'pending',
    paymentStatus: 'pending',
    createdAt: new Date().toISOString(),
    ...data
  };
  bookings.push(booking);
  localStorage.setItem(BOOKINGS_DB_KEY, JSON.stringify(bookings));
  return booking;
}

function updateBookingStatus(id, status) {
  const bookings = getBookings();
  const b = bookings.find(b => b.id === id);
  if (b) { b.status = status; localStorage.setItem(BOOKINGS_DB_KEY, JSON.stringify(bookings)); }
}

function updateBookingPayment(id, paymentStatus) {
  const bookings = getBookings();
  const b = bookings.find(b => b.id === id);
  if (b) { b.paymentStatus = paymentStatus; localStorage.setItem(BOOKINGS_DB_KEY, JSON.stringify(bookings)); }
}

function deleteBooking(id) {
  localStorage.setItem(BOOKINGS_DB_KEY, JSON.stringify(getBookings().filter(b => b.id !== id)));
}

function isAvailable(propertyId, checkin, checkout, excludeId) {
  const s = new Date(checkin), e = new Date(checkout);
  return !getBookings().some(b =>
    b.propertyId == propertyId &&
    b.status !== 'cancelled' &&
    b.id !== excludeId &&
    s < new Date(b.checkout) &&
    e > new Date(b.checkin)
  );
}

/* ---- Navbar injection ---- */

function _renderNav() {
  const user = getCurrentUser();
  const navActions = document.querySelector('.nav-actions');
  if (!navActions) return;

  // Clear previously injected elements
  navActions.querySelectorAll('.nav-auth-el').forEach(el => el.remove());

  const hamburger = navActions.querySelector('.hamburger');

  if (user) {
    // Hide the "List Your Property" link when signed in
    navActions.querySelectorAll('a.btn-outline').forEach(a => { a.style.display = 'none'; });

    const wrap = document.createElement('div');
    wrap.className = 'nav-auth-el user-menu';
    wrap.innerHTML = `
      ${user.isAdmin
        ? `<a href="dashboard.html" class="btn-ghost-sm"><i class="fa-solid fa-gauge"></i> Dashboard</a>`
        : `<a href="my-bookings.html" class="btn-ghost-sm"><i class="fa-solid fa-calendar-check"></i> My Bookings</a>`}
      <div class="nav-user-btn" id="nav-user-btn">
        <div class="nav-avatar">${user.name[0].toUpperCase()}</div>
        <span>${user.name.split(' ')[0]}</span>
        <i class="fa-solid fa-chevron-down" style="font-size:0.68rem"></i>
      </div>
      <div class="nav-user-dd hidden" id="nav-user-dd">
        <div class="nav-dd-header">
          <strong>${user.name}</strong>
          <span>${user.email}</span>
        </div>
        ${user.isAdmin
          ? `<a href="dashboard.html"><i class="fa-solid fa-gauge"></i> Admin Dashboard</a>`
          : `<a href="my-bookings.html"><i class="fa-solid fa-calendar-check"></i> My Bookings</a>`}
        <a href="javascript:void(0)" onclick="authLogout()"><i class="fa-solid fa-right-from-bracket"></i> Sign Out</a>
      </div>
    `;
    navActions.insertBefore(wrap, hamburger);

    document.getElementById('nav-user-btn')?.addEventListener('click', (e) => {
      e.stopPropagation();
      document.getElementById('nav-user-dd')?.classList.toggle('hidden');
    });
  } else {
    const btn = document.createElement('a');
    btn.href = 'login.html?redirect=' + encodeURIComponent(window.location.pathname + window.location.search);
    btn.className = 'btn btn-outline nav-auth-el';
    btn.innerHTML = '<i class="fa-solid fa-right-to-bracket"></i> Sign In';
    navActions.insertBefore(btn, hamburger);
  }
}

document.addEventListener('click', () => {
  document.getElementById('nav-user-dd')?.classList.add('hidden');
});

/* ---- Init ---- */
_initUsersDB();
document.addEventListener('DOMContentLoaded', _renderNav);
