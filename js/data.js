const properties = [
  {
    id: 1,
    title: "Luxury Ocean View Villa",
    type: "villa",
    location: "Malibu, California",
    price: 320,
    rating: 4.9,
    reviews: 128,
    guests: 8,
    bedrooms: 4,
    bathrooms: 3,
    sqft: 2800,
    badge: "Featured",
    description: "Wake up to stunning Pacific Ocean views in this spacious, fully furnished villa. Featuring a private infinity pool, gourmet kitchen, and direct beach access. Perfect for large family gatherings or corporate retreats.",
    amenities: ["WiFi", "Pool", "Air Conditioning", "Kitchen", "Parking", "BBQ Grill", "Beach Access", "Hot Tub", "Washer/Dryer", "TV", "Gym", "Garden"],
    host: { name: "Jennifer L.", rating: 4.98, stays: 245, since: "2021", color: "#6c63ff" },
    colors: ["#1a6b8a", "#2980b9"],
    featured: true
  },
  {
    id: 2,
    title: "Modern Downtown Apartment",
    type: "apartment",
    location: "New York, New York",
    price: 175,
    rating: 4.7,
    reviews: 89,
    guests: 4,
    bedrooms: 2,
    bathrooms: 2,
    sqft: 1100,
    badge: "New",
    description: "Stylish apartment in the heart of Manhattan with breathtaking skyline views. Minutes from Central Park, world-class restaurants, and major attractions. Perfect for couples or small families exploring the city.",
    amenities: ["WiFi", "Air Conditioning", "Kitchen", "City View", "Doorman", "Elevator", "Gym", "TV", "Washer/Dryer"],
    host: { name: "Marcus T.", rating: 4.85, stays: 187, since: "2020", color: "#ff6584" },
    colors: ["#2c3e50", "#34495e"],
    featured: true
  },
  {
    id: 3,
    title: "Cozy Forest Cottage",
    type: "cottage",
    location: "Asheville, North Carolina",
    price: 135,
    rating: 4.8,
    reviews: 64,
    guests: 4,
    bedrooms: 2,
    bathrooms: 1,
    sqft: 900,
    badge: null,
    description: "Escape to this charming log cottage nestled in the Blue Ridge Mountains. Surrounded by ancient forests with a private deck, fireplace, and stunning mountain views. Ideal for a romantic getaway or peaceful retreat.",
    amenities: ["WiFi", "Fireplace", "Kitchen", "Mountain View", "Parking", "Deck", "BBQ Grill", "Hiking Trails"],
    host: { name: "Emily R.", rating: 4.92, stays: 156, since: "2019", color: "#43b89c" },
    colors: ["#6d4c41", "#795548"],
    featured: true
  },
  {
    id: 4,
    title: "Chic Studio Loft",
    type: "studio",
    location: "Austin, Texas",
    price: 95,
    rating: 4.6,
    reviews: 42,
    guests: 2,
    bedrooms: 1,
    bathrooms: 1,
    sqft: 550,
    badge: null,
    description: "Trendy industrial-style studio loft in the heart of Austin's entertainment district. Walking distance to live music venues, food trucks, and the 6th Street nightlife. Minimalist design with all modern amenities.",
    amenities: ["WiFi", "Air Conditioning", "Kitchen", "Smart TV", "Rooftop Access", "Coffee Maker"],
    host: { name: "Ryan K.", rating: 4.75, stays: 98, since: "2022", color: "#f9ca24" },
    colors: ["#37474f", "#546e7a"],
    featured: false
  },
  {
    id: 5,
    title: "Seaside Penthouse Suite",
    type: "penthouse",
    location: "Miami, Florida",
    price: 480,
    rating: 5.0,
    reviews: 37,
    guests: 6,
    bedrooms: 3,
    bathrooms: 3,
    sqft: 2200,
    badge: "Premium",
    description: "The ultimate Miami experience — a stunning penthouse on the 28th floor with panoramic views of South Beach, the Atlantic Ocean, and Miami's glittering skyline. Includes a private rooftop terrace and concierge service.",
    amenities: ["WiFi", "Pool", "Air Conditioning", "Ocean View", "Concierge", "Rooftop Terrace", "Gym", "Hot Tub", "Smart Home", "Parking", "Wine Fridge"],
    host: { name: "Sophia M.", rating: 5.0, stays: 72, since: "2021", color: "#e91e63" },
    colors: ["#1565c0", "#0288d1"],
    featured: true
  },
  {
    id: 6,
    title: "Rustic Hillside Farmhouse",
    type: "farmhouse",
    location: "Napa Valley, California",
    price: 265,
    rating: 4.9,
    reviews: 93,
    guests: 10,
    bedrooms: 5,
    bathrooms: 4,
    sqft: 3400,
    badge: null,
    description: "Nestled among rolling vineyards in the heart of wine country, this beautiful farmhouse offers a true Wine Country experience. Features include a wine cellar, outdoor kitchen, bocce ball court, and vineyard tours.",
    amenities: ["WiFi", "Kitchen", "Vineyard View", "Wine Cellar", "BBQ", "Bocce Ball", "Fire Pit", "Parking", "Garden", "Outdoor Kitchen"],
    host: { name: "Carlo B.", rating: 4.96, stays: 134, since: "2018", color: "#8bc34a" },
    colors: ["#558b2f", "#689f38"],
    featured: true
  },
  {
    id: 7,
    title: "Urban Garden Apartment",
    type: "apartment",
    location: "Portland, Oregon",
    price: 120,
    rating: 4.7,
    reviews: 55,
    guests: 3,
    bedrooms: 2,
    bathrooms: 1,
    sqft: 880,
    badge: null,
    description: "A serene apartment with a beautiful private garden in Portland's Pearl District. Features exposed brick walls, hardwood floors, and a lush garden patio. Walking distance to galleries, coffee shops, and farmers markets.",
    amenities: ["WiFi", "Garden", "Kitchen", "Fireplace", "Parking", "Bike Storage", "Coffee Maker"],
    host: { name: "Lisa P.", rating: 4.88, stays: 203, since: "2020", color: "#009688" },
    colors: ["#388e3c", "#43a047"],
    featured: false
  },
  {
    id: 8,
    title: "Desert Spa Retreat",
    type: "villa",
    location: "Scottsdale, Arizona",
    price: 395,
    rating: 4.8,
    reviews: 71,
    guests: 6,
    bedrooms: 3,
    bathrooms: 3,
    sqft: 2600,
    sqft: 2600,
    badge: "Popular",
    description: "Luxurious desert villa with a private pool, outdoor spa, and breathtaking Sonoran Desert views. Features floor-to-ceiling windows, a gourmet kitchen, and a private fire pit. Ideal for wellness retreats.",
    amenities: ["WiFi", "Pool", "Spa", "Air Conditioning", "Desert View", "Fire Pit", "Gourmet Kitchen", "Parking", "Outdoor Dining", "Smart Home"],
    host: { name: "Daniel W.", rating: 4.93, stays: 119, since: "2020", color: "#ff5722" },
    colors: ["#e65100", "#f57c00"],
    featured: false
  },
  {
    id: 9,
    title: "Lakefront Studio Cabin",
    type: "studio",
    location: "Lake Tahoe, Nevada",
    price: 155,
    rating: 4.6,
    reviews: 48,
    guests: 2,
    bedrooms: 1,
    bathrooms: 1,
    sqft: 620,
    badge: null,
    description: "Intimate studio cabin directly on the shores of Lake Tahoe. Wake up to crystal-clear waters, enjoy kayaking right from your deck, and stargaze from the private hot tub at night. Pure mountain magic.",
    amenities: ["WiFi", "Lake Access", "Hot Tub", "Kayaks", "Kitchen", "Fireplace", "Deck", "BBQ"],
    host: { name: "Hannah B.", rating: 4.82, stays: 91, since: "2021", color: "#3f51b5" },
    colors: ["#1565c0", "#1976d2"],
    featured: false
  },
  {
    id: 10,
    title: "Historic Brownstone Apartment",
    type: "apartment",
    location: "Boston, Massachusetts",
    price: 145,
    rating: 4.8,
    reviews: 76,
    guests: 4,
    bedrooms: 2,
    bathrooms: 1,
    sqft: 1050,
    badge: null,
    description: "Classic 19th-century brownstone apartment in Boston's Back Bay neighborhood. Original architectural details preserved with modern comforts. Steps from Newbury Street shops and the Charles River Esplanade.",
    amenities: ["WiFi", "Air Conditioning", "Kitchen", "Historic Architecture", "Washer/Dryer", "Heating", "Smart TV"],
    host: { name: "Grace N.", rating: 4.9, stays: 167, since: "2019", color: "#795548" },
    colors: ["#5d4037", "#6d4c41"],
    featured: false
  },
  {
    id: 11,
    title: "Tropical Garden Cottage",
    type: "cottage",
    location: "Key West, Florida",
    price: 185,
    rating: 4.7,
    reviews: 61,
    guests: 4,
    bedrooms: 2,
    bathrooms: 1,
    sqft: 950,
    badge: null,
    description: "Charming Caribbean-style cottage surrounded by lush tropical gardens in Old Town Key West. Features a private plunge pool, hammock garden, and vintage décor. Short walk to Duval Street and the sunset pier.",
    amenities: ["WiFi", "Plunge Pool", "Air Conditioning", "Garden", "Hammocks", "Kitchen", "Outdoor Shower", "Bikes"],
    host: { name: "Tom R.", rating: 4.87, stays: 142, since: "2020", color: "#ff9800" },
    colors: ["#e67e22", "#f39c12"],
    featured: false
  },
  {
    id: 12,
    title: "Ski-In/Ski-Out Chalet",
    type: "farmhouse",
    location: "Aspen, Colorado",
    price: 550,
    rating: 4.9,
    reviews: 44,
    guests: 8,
    bedrooms: 4,
    bathrooms: 4,
    sqft: 3200,
    badge: "Premium",
    description: "The ultimate mountain escape — a luxury ski chalet with direct slope access at Aspen Highlands. Features a grand fireplace, steam room, gear room, and panoramic mountain views from every window.",
    amenities: ["WiFi", "Ski Access", "Steam Room", "Fireplace", "Gourmet Kitchen", "Parking", "Ski Storage", "Mountain View", "Hot Tub", "Entertainment System"],
    host: { name: "Blake S.", rating: 4.97, stays: 88, since: "2019", color: "#9c27b0" },
    colors: ["#4a148c", "#6a1b9a"],
    featured: false
  }
];

const propertyColors = [
  ["#1a6b8a","#2980b9"], ["#2c3e50","#34495e"], ["#6d4c41","#795548"],
  ["#37474f","#546e7a"], ["#1565c0","#0288d1"], ["#558b2f","#689f38"],
  ["#388e3c","#43a047"], ["#e65100","#f57c00"], ["#1565c0","#1976d2"],
  ["#5d4037","#6d4c41"], ["#e67e22","#f39c12"], ["#4a148c","#6a1b9a"]
];

function getPropertyById(id) {
  return properties.find(p => p.id === parseInt(id));
}

function getPropertyGradient(prop) {
  const c = prop.colors || propertyColors[prop.id % propertyColors.length];
  return `linear-gradient(135deg, ${c[0]}, ${c[1]})`;
}

function formatPrice(price) {
  return '$' + price.toLocaleString();
}

/* ---- Property localStorage management ---- */
const PROPS_STORE_KEY = 'stayeasy_properties';

(function initStoredProperties() {
  if (!localStorage.getItem(PROPS_STORE_KEY)) {
    localStorage.setItem(PROPS_STORE_KEY, JSON.stringify(properties));
  }
})();

function getStoredProperties() {
  try {
    const stored = localStorage.getItem(PROPS_STORE_KEY);
    return stored ? JSON.parse(stored) : properties;
  } catch (e) { return properties; }
}

function saveStoredProperties(list) {
  localStorage.setItem(PROPS_STORE_KEY, JSON.stringify(list));
}

function getStoredPropertyById(id) {
  return getStoredProperties().find(p => p.id === parseInt(id));
}
