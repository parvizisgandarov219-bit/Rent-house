let allProperties = [];
let currentView = 'grid';

function updatePriceLabel() {
  const val = document.getElementById('filter-price').value;
  document.getElementById('price-label').textContent = val;
}

function applyFilters() {
  const location = (document.getElementById('filter-location')?.value || '').toLowerCase();
  const type = document.getElementById('filter-type')?.value || '';
  const maxGuests = parseInt(document.getElementById('filter-guests')?.value) || 0;
  const maxPrice = parseInt(document.getElementById('filter-price')?.value) || 500;
  const sort = document.getElementById('filter-sort')?.value || 'default';

  const allProps = typeof getStoredProperties === 'function' ? getStoredProperties() : properties;
  let filtered = allProps.filter(p => {
    const matchesLocation = !location || p.title.toLowerCase().includes(location) || p.location.toLowerCase().includes(location);
    const matchesType = !type || p.type === type;
    const matchesGuests = !maxGuests || p.guests <= maxGuests;
    const matchesPrice = p.price <= maxPrice;
    return matchesLocation && matchesType && matchesGuests && matchesPrice;
  });

  if (sort === 'price-asc') filtered.sort((a, b) => a.price - b.price);
  else if (sort === 'price-desc') filtered.sort((a, b) => b.price - a.price);
  else if (sort === 'rating') filtered.sort((a, b) => b.rating - a.rating);

  renderListings(filtered);
}

function renderListings(list) {
  const grid = document.getElementById('listings-grid');
  const noResults = document.getElementById('no-results');
  const countEl = document.getElementById('results-count');

  if (!grid) return;

  if (list.length === 0) {
    grid.innerHTML = '';
    noResults.classList.remove('hidden');
    countEl.textContent = 'No properties found';
    return;
  }

  noResults.classList.add('hidden');
  countEl.textContent = `${list.length} propert${list.length === 1 ? 'y' : 'ies'} found`;
  grid.innerHTML = list.map(p => renderPropertyCard(p)).join('');

  if (currentView === 'list') grid.classList.add('list-view');
  else grid.classList.remove('list-view');
}

function setView(view) {
  currentView = view;
  const grid = document.getElementById('listings-grid');
  const gridBtn = document.getElementById('grid-btn');
  const listBtn = document.getElementById('list-btn');

  if (view === 'list') {
    grid.classList.add('list-view');
    listBtn.classList.add('active');
    gridBtn.classList.remove('active');
  } else {
    grid.classList.remove('list-view');
    gridBtn.classList.add('active');
    listBtn.classList.remove('active');
  }
}

function resetFilters() {
  document.getElementById('filter-location').value = '';
  document.getElementById('filter-type').value = '';
  document.getElementById('filter-guests').value = '';
  document.getElementById('filter-price').value = 500;
  document.getElementById('filter-sort').value = 'default';
  document.getElementById('price-label').textContent = '500';
  applyFilters();
}

// Read URL params on load
document.addEventListener('DOMContentLoaded', () => {
  const params = new URLSearchParams(window.location.search);
  const type = params.get('type');
  const location = params.get('location');
  const guests = params.get('guests');

  if (type) document.getElementById('filter-type').value = type;
  if (location) document.getElementById('filter-location').value = location;
  if (guests) {
    const g = parseInt(guests);
    if (g <= 2) document.getElementById('filter-guests').value = '2';
    else if (g <= 4) document.getElementById('filter-guests').value = '4';
    else if (g <= 6) document.getElementById('filter-guests').value = '6';
    else document.getElementById('filter-guests').value = '8';
  }

  applyFilters();
});
