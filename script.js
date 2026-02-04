// HotelEase - Hotel Reservation System
const hotels = [
  {name: "Hotel Ashoka Residency", price: 2500, rating: 4.1, image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=500", amenities: ["Free WiFi", "Complimentary Breakfast", "Free Parking"], location: "Connaught Place, New Delhi", description: "Budget-friendly hotel in the heart of Delhi with clean rooms and friendly staff."},
  {name: "The Grand Maharaja", price: 4500, rating: 4.5, image: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=500", amenities: ["Swimming Pool", "Gym", "Multi-Cuisine Restaurant", "Free WiFi"], location: "MG Road, Bangalore", description: "Modern hotel with excellent amenities in Bangalore's commercial hub."},
  {name: "Taj Heritage Palace", price: 8500, rating: 4.8, image: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=500", amenities: ["Spa & Wellness", "Rooftop Pool", "Fine Dining", "24/7 Concierge"], location: "Marine Drive, Mumbai", description: "Luxury hotel with stunning sea views and world-class hospitality."},
  {name: "Royal Rajputana Resort", price: 12000, rating: 4.9, image: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=500", amenities: ["Butler Service", "Private Pool", "Rajasthani Cuisine", "Heritage Tours"], location: "City Palace Area, Jaipur", description: "Experience royal Rajasthani hospitality in this magnificent heritage property."},
  {name: "Goa Beach Paradise", price: 6500, rating: 4.6, image: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=500", amenities: ["Beach Access", "Water Sports", "Seafood Restaurant", "Bar & Lounge"], location: "Calangute Beach, Goa", description: "Beachfront resort offering water sports and stunning sunset views."},
  {name: "Business Hub Inn", price: 3800, rating: 4.4, image: "https://images.unsplash.com/photo-1564501049412-61c2a3083791?w=500", amenities: ["Conference Rooms", "High-Speed WiFi", "Business Center", "Airport Shuttle"], location: "Cyber City, Gurugram", description: "Ideal for business travelers with modern meeting facilities and connectivity."},
  {name: "Hill Station Retreat", price: 5500, rating: 4.7, image: "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=500", amenities: ["Mountain View", "Bonfire", "Trekking Guide", "Organic Restaurant"], location: "Mall Road, Shimla", description: "Serene mountain resort with breathtaking Himalayan views and adventure activities."},
  {name: "Imperial Leela Palace", price: 18000, rating: 5.0, image: "https://images.unsplash.com/photo-1549294413-26f195200c16?w=500", amenities: ["Presidential Suite", "Private Butler", "Michelin Star Restaurant", "Helipad"], location: "Diplomatic Enclave, New Delhi", description: "Ultra-luxury five-star hotel offering unparalleled opulence and service."},
  {name: "Kerala Backwater Resort", price: 7500, rating: 4.8, image: "https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?w=500", amenities: ["Houseboat Experience", "Ayurvedic Spa", "Kerala Cuisine", "Yoga Classes"], location: "Alleppey Backwaters, Kerala", description: "Experience tranquil backwaters with traditional Kerala hospitality and cuisine."},
  {name: "Hyderabad Grand Heritage", price: 5200, rating: 4.5, image: "https://images.unsplash.com/photo-1596436889106-be35e843f974?w=500", amenities: ["Biryani Restaurant", "Rooftop Cafe", "Cultural Shows", "Free WiFi"], location: "Banjara Hills, Hyderabad", description: "Modern hotel celebrating Hyderabadi culture with authentic cuisine and hospitality."},
  {name: "Lotus Garden Hotel", price: 3200, rating: 4.2, image: "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=500", amenities: ["Garden Restaurant", "Yoga Center", "Ayurvedic Treatments", "Free Parking"], location: "Koramangala, Bangalore", description: "Peaceful hotel with lush gardens perfect for relaxation and rejuvenation."},
  {name: "Varanasi Temple View", price: 4200, rating: 4.4, image: "https://images.unsplash.com/photo-1578683010236-d716f9a3f461?w=500", amenities: ["Ganges View", "Temple Tours", "Vegetarian Restaurant", "Cultural Events"], location: "Assi Ghat, Varanasi", description: "Spiritual retreat with stunning views of the holy Ganges river and temples."},
  {name: "Agra Fort Heritage Hotel", price: 5800, rating: 4.6, image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=500", amenities: ["Taj Mahal View", "Mughlai Restaurant", "Heritage Walk", "Rooftop Dining"], location: "Taj Ganj, Agra", description: "Historic hotel offering magnificent views of the Taj Mahal and Mughal architecture."},
  {name: "Pondicherry French Villa", price: 6200, rating: 4.7, image: "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=500", amenities: ["French Cuisine", "Beach View", "Spa", "Bicycle Rental"], location: "White Town, Pondicherry", description: "Charming boutique hotel blending French colonial elegance with Indian warmth."},
  {name: "Udaipur Lake Palace View", price: 9500, rating: 4.9, image: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=500", amenities: ["Lake View", "Royal Dining", "Boat Rides", "Cultural Programs"], location: "Lake Pichola, Udaipur", description: "Romantic lakeside hotel with stunning palace views and royal Rajasthani ambiance."},
  {name: "The Bengal Grande", price: 4300, rating: 4.3, image: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=500", amenities: ["Rooftop Bar", "City View", "Conference Hall", "Free WiFi"], location: "Salt Lake, Kolkata", description: "Chic hotel offering modern comforts and easy access to cultural attractions."},
  {name: "Chennai Marina Bay", price: 4800, rating: 4.2, image: "https://images.unsplash.com/photo-1501117716987-c8e8f3a7b62b?w=500", amenities: ["Sea View", "South Indian Cuisine", "Spa", "Beach Access"], location: "Elliot's Beach, Chennai", description: "Seafront hotel with classic Chennai hospitality and relaxing ambience."},
  {name: "Heritage Lucknow Residency", price: 3400, rating: 4.1, image: "https://images.unsplash.com/photo-1501117716987-c8e8f3a7b62b?w=500", amenities: ["Heritage Tours", "Awadhi Cuisine", "Live Music", "Free WiFi"], location: "Gomti Nagar, Lucknow", description: "Traditional hospitality with modern amenities close to major attractions."},
  {name: "Kochi Backwater Inn", price: 5100, rating: 4.4, image: "https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?w=500", amenities: ["Backwater Tours", "Kerala Cuisine", "Ayurvedic Spa", "Yoga"], location: "Fort Kochi, Kochi", description: "Cozy hotel offering authentic Kerala experiences and scenic views."},
  {name: "Amritsar Golden View", price: 3900, rating: 4.3, image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=500", amenities: ["Langar Meals", "Cultural Shows", "Gurudwara Tours", "Free WiFi"], location: "Golden Temple Area, Amritsar", description: "Comfortable stay steps away from the Golden Temple and local markets."},
  {name: "Mysore Palace Boutique", price: 3600, rating: 4.2, image: "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=500", amenities: ["Palace View", "Heritage Decor", "Tea Garden", "Free Breakfast"], location: "Near Mysore Palace, Mysore", description: "Charming boutique hotel with classical decor and royal views."},
  {name: "Chandigarh City Centre Hotel", price: 4200, rating: 4.3, image: "https://images.unsplash.com/photo-1596436889106-be35e843f974?w=500", amenities: ["Garden View", "Modern Rooms", "Conference Facilities", "Free Parking"], location: "Sector 17, Chandigarh", description: "Contemporary hotel in Chandigarh's bustling city center."}
];

const createHotelCard = h => `
  <div class="hotel-card">
    <div class="hotel-image">
      <img src="${h.image}" alt="${h.name}">
      <div class="hotel-rating"><i class="fas fa-star"></i> ${h.rating}</div>
    </div>
    <div class="hotel-content">
      <h4>${h.name}</h4>
      <p class="hotel-location"><i class="fas fa-map-marker-alt"></i> ${h.location}</p>
      <p class="hotel-description">${h.description}</p>
      <div class="hotel-amenities">${h.amenities.map(a => `<span class="amenity-tag"><i class="fas fa-check"></i> ${a}</span>`).join('')}</div>
      <div class="hotel-footer">
        <div class="hotel-price">
          <span class="price-label">Per Night</span>
          <span class="price-value">₹${h.price.toLocaleString('en-IN')}</span>
        </div>
        <button class="btn btn-primary btn-book" onclick="alert('🎉 Booking ${h.name}!\\n\\nPrice: ₹${h.price.toLocaleString('en-IN')} per night\\n\\nYou will be redirected to the secure payment page.')">
          <i class="fas fa-calendar-check"></i> Book Now
        </button>
      </div>
    </div>
  </div>
`;

// ===== LOCATION BASED SEARCH MODULE - UNIQUE IMPLEMENTATION =====
const LocationSearch = {
  // Extract location from hotel details
  getHotelCity: function(location) {
    // Extract city from location string like "Connaught Place, New Delhi"
    const parts = location.split(',');
    return parts[parts.length - 1].trim();
  },

  // Filter hotels by selected location
  filterByLocation: function(selectedCity) {
    if (!selectedCity) {
      alert('❌ Please select a city first!');
      return;
    }

    // Filter hotels that match the selected city
    const filtered = hotels.filter(h => {
      const hotelCity = this.getHotelCity(h.location);
      return hotelCity.toLowerCase() === selectedCity.toLowerCase();
    });

    const container = document.getElementById('hotelCards');
    const section = document.getElementById('hotelSuggestions');

    if (filtered.length > 0) {
      // Show result count
      let html = `<div style="background: linear-gradient(135deg, #00adb5, #08d9d6); color: white; padding: 15px; border-radius: 8px; margin-bottom: 20px; box-shadow: 0 4px 8px rgba(0,0,0,0.2);"><h4 style="margin: 0; font-size: 1.1em;">🔍 Location Results: ${filtered.length} hotel(s) found in <strong>${selectedCity}</strong></h4></div>`;
      
      // Add hotel cards sorted by rating
      html += filtered.sort((a, b) => b.rating - a.rating).map(createHotelCard).join('');
      
      container.innerHTML = html;
    } else {
      // No results found
      container.innerHTML = `<div style="background: #fadbd8; padding: 30px; border-radius: 8px; text-align: center; color: #e74c3c; border-left: 4px solid #e74c3c;"><h3 style="margin: 0 0 10px 0;">❌ No Hotels Found</h3><p>Sorry, no hotels available in <strong>${selectedCity}</strong></p><p style="font-size: 0.9em; margin-top: 10px;">Try selecting a different city</p></div>`;
    }

    section.style.display = 'block';
    setTimeout(() => section.scrollIntoView({behavior: 'smooth'}), 100);
  },

  // Get all unique cities from hotels
  getAllCities: function() {
    const cities = new Set();
    hotels.forEach(h => {
      const city = this.getHotelCity(h.location);
      cities.add(city);
    });
    return Array.from(cities).sort();
  },

  // Show nearby hotels based on location
  findNearbyHotels: function(selectedCity, limit = 3) {
    const allCities = this.getAllCities();
    const currentIndex = allCities.indexOf(selectedCity);
    
    // Find hotels in nearby cities
    const nearby = [];
    if (currentIndex > 0) nearby.push(allCities[currentIndex - 1]);
    nearby.push(selectedCity);
    if (currentIndex < allCities.length - 1) nearby.push(allCities[currentIndex + 1]);

    return hotels.filter(h => {
      const hotelCity = this.getHotelCity(h.location);
      return nearby.includes(hotelCity);
    }).slice(0, limit);
  }
};

// ===== ADVANCED SEARCH WITH LOCATION & PRICE =====
const AdvancedSearch = {
  searchByLocationAndPrice: function(selectedCity, selectedPrice) {
    if (!selectedCity) {
      alert('❌ Please select a city!');
      return;
    }

    const tolerance = 2000;
    const filtered = hotels.filter(h => {
      const hotelCity = LocationSearch.getHotelCity(h.location);
      const matchesCity = hotelCity.toLowerCase() === selectedCity.toLowerCase();
      const matchesPrice = Math.abs(h.price - selectedPrice) <= tolerance;
      return matchesCity && matchesPrice;
    });

    const container = document.getElementById('hotelCards');
    const section = document.getElementById('hotelSuggestions');

    if (filtered.length > 0) {
      let html = `<div style="background: linear-gradient(135deg, #08d9d6, #00adb5); color: white; padding: 15px; border-radius: 8px; margin-bottom: 20px;"><h4 style="margin: 0;">🎯 Advanced Search Results</h4><p style="margin: 5px 0; font-size: 0.9em;">${filtered.length} hotel(s) in <strong>${selectedCity}</strong> within budget ₹${(selectedPrice - 2000).toLocaleString('en-IN')} - ₹${(selectedPrice + 2000).toLocaleString('en-IN')}</p></div>`;
      html += filtered.sort((a, b) => b.rating - a.rating).map(createHotelCard).join('');
      container.innerHTML = html;
    } else {
      container.innerHTML = `<div style="background: #fadbd8; padding: 30px; border-radius: 8px; text-align: center; color: #e74c3c;"><h3>❌ No Match Found</h3><p>No hotels in ${selectedCity} within your budget</p><p style="font-size: 0.85em;">Expand your budget range or try another location</p></div>`;
    }

    section.style.display = 'block';
    setTimeout(() => section.scrollIntoView({behavior: 'smooth'}), 100);
  }
};

// ===== FORM VALIDATION MODULE - UNIQUE IMPLEMENTATION =====
const ValidatorSystem = {
  errorMessages: {},
  
  rules: {
    guestName: { required: true, minLength: 3, pattern: /^[a-zA-Z\s]+$/, errMsg: 'Name must be 3+ letters only' },
    guestEmail: { required: true, pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, errMsg: 'Enter valid email' },
    guestPhone: { required: true, pattern: /^[+]?[0-9\s\-()]{10,15}$/, errMsg: 'Phone must be 10-15 digits' },
    searchLocation: { required: true, errMsg: 'Select a city' },
    checkinDate: { required: true, custom: 'futureDate', errMsg: 'Date must be in future' },
    checkoutDate: { required: true, custom: 'afterCheckin', errMsg: 'Checkout must be after check-in' },
    numRooms: { required: true, min: 1, max: 10, errMsg: 'Rooms: 1-10 only' },
    numGuests: { required: true, min: 1, max: 10, errMsg: 'Guests: 1-10 only' },
    roomType: { required: true, errMsg: 'Select room type' },
    paymentMethod: { required: true, errMsg: 'Select payment method' }
  },

  validate: function(fieldId) {
    const field = document.getElementById(fieldId);
    if (!field) return true;

    const rule = this.rules[fieldId];
    const value = field.value.trim();

    this.clearError(fieldId);

    if (rule.required && !value) {
      this.showError(fieldId, rule.errMsg);
      return false;
    }

    if (!value) return true;

    if (rule.minLength && value.length < rule.minLength) {
      this.showError(fieldId, rule.errMsg);
      return false;
    }

    if (rule.pattern && !rule.pattern.test(value)) {
      this.showError(fieldId, rule.errMsg);
      return false;
    }

    if (rule.min && parseInt(value) < rule.min) {
      this.showError(fieldId, rule.errMsg);
      return false;
    }

    if (rule.max && parseInt(value) > rule.max) {
      this.showError(fieldId, rule.errMsg);
      return false;
    }

    if (rule.custom === 'futureDate') {
      const selected = new Date(value);
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      if (selected < today) {
        this.showError(fieldId, rule.errMsg);
        return false;
      }
    }

    if (rule.custom === 'afterCheckin') {
      const checkin = new Date(document.getElementById('checkinDate').value);
      const checkout = new Date(value);
      if (checkout <= checkin) {
        this.showError(fieldId, rule.errMsg);
        return false;
      }
    }

    return true;
  },

  showError: function(fieldId, msg) {
    const field = document.getElementById(fieldId);
    field.style.cssText = 'border: 2px solid #e74c3c !important; background-color: #fadbd8 !important;';
    
    let err = document.getElementById(`err_${fieldId}`);
    if (!err) {
      err = document.createElement('small');
      err.id = `err_${fieldId}`;
      err.style.cssText = 'color: #e74c3c; display: block; margin-top: 5px; font-weight: bold;';
      field.parentNode.appendChild(err);
    }
    err.textContent = '❌ ' + msg;
  },

  clearError: function(fieldId) {
    const field = document.getElementById(fieldId);
    field.style.cssText = 'border: none; background-color: none;';
    const err = document.getElementById(`err_${fieldId}`);
    if (err) err.remove();
  },

  validateAll: function() {
    let valid = true;
    ['guestName', 'guestEmail', 'guestPhone', 'searchLocation', 'checkinDate', 'checkoutDate', 'numRooms', 'numGuests', 'roomType', 'paymentMethod'].forEach(id => {
      if (!this.validate(id)) valid = false;
    });
    
    const terms = document.getElementById('termsAccepted');
    if (!terms.checked) {
      this.showError('termsAccepted', 'Accept terms to proceed');
      valid = false;
    }
    return valid;
  }
};

// ===== HOTEL UI CHECK MODULE - UNIQUE IMPLEMENTATION =====
const HotelUISystem = {
  showSummary: function() {
    let summary = document.getElementById('costSummary');
    if (!summary) {
      summary = document.createElement('div');
      summary.id = 'costSummary';
      summary.style.cssText = 'background: linear-gradient(135deg, #08d9d6, #00adb5); color: white; padding: 20px; border-radius: 10px; margin: 20px 0; box-shadow: 0 4px 8px rgba(0,0,0,0.2);';
      const form = document.getElementById('bookingForm');
      form.insertBefore(summary, form.querySelector('button[type="submit"]'));
    }

    const roomPrices = { standard: 2500, deluxe: 4000, suite: 6500, family: 5000, presidential: 12000 };
    const nights = Math.max(0, Math.ceil((new Date(document.getElementById('checkoutDate').value) - new Date(document.getElementById('checkinDate').value)) / (1000*60*60*24)));
    const roomType = document.getElementById('roomType').value;
    const numRooms = parseInt(document.getElementById('numRooms').value) || 1;
    const numGuests = parseInt(document.getElementById('numGuests').value) || 1;

    let total = (roomPrices[roomType] || 0) * numRooms * nights;
    let breakdown = `<strong>🛏️ Room:</strong> ₹${roomPrices[roomType] * numRooms * nights}<br>`;

    if (document.getElementById('breakfast').checked) {
      total += 500 * numGuests * nights;
      breakdown += `<strong>🍽️ Breakfast:</strong> ₹${500 * numGuests * nights}<br>`;
    }
    if (document.getElementById('airportPickup').checked) {
      total += 1500;
      breakdown += `<strong>🚗 Airport Pickup:</strong> ₹1500<br>`;
    }
    if (document.getElementById('wifi').checked) {
      total += 300 * nights;
      breakdown += `<strong>📶 Premium WiFi:</strong> ₹${300 * nights}<br>`;
    }
    if (document.getElementById('parking').checked) {
      total += 200 * nights;
      breakdown += `<strong>🅿️ Parking:</strong> ₹${200 * nights}<br>`;
    }
    if (document.getElementById('spa').checked) {
      total += 2000;
      breakdown += `<strong>💆 Spa Package:</strong> ₹2000<br>`;
    }

    summary.innerHTML = `<h3 style="margin-top: 0; border-bottom: 2px solid white; padding-bottom: 10px;">💰 PRICE BREAKDOWN</h3>${breakdown}<hr style="border: 1px dashed white;"><h2 style="margin: 10px 0;">Total: ₹${total.toLocaleString('en-IN')}</h2><p style="margin: 0; font-size: 0.9em; opacity: 0.9;">For ${nights} night(s) | Taxes extra</p>`;
  },

  checkAvail: function() {
    const avail = { standard: 15, deluxe: 8, suite: 5, family: 10, presidential: 2 };
    const roomType = document.getElementById('roomType').value;
    const numRooms = parseInt(document.getElementById('numRooms').value) || 1;
    const available = avail[roomType] || 0;

    let status = document.getElementById('availStatus');
    if (!status) {
      status = document.createElement('div');
      status.id = 'availStatus';
      const form = document.getElementById('bookingForm');
      form.insertBefore(status, form.querySelector('h3:nth-of-type(3)'));
    }

    if (available >= numRooms) {
      status.innerHTML = `<div style="background: #d5f4e6; color: #27ae60; padding: 12px; border-radius: 6px; border-left: 4px solid #27ae60; font-weight: bold;">✅ ${available} rooms available! Your request can be fulfilled.</div>`;
      status.style.marginBottom = '15px';
      return true;
    } else {
      status.innerHTML = `<div style="background: #fadbd8; color: #e74c3c; padding: 12px; border-radius: 6px; border-left: 4px solid #e74c3c; font-weight: bold;">⚠️ Only ${available} room(s) available. Reduce your selection.</div>`;
      status.style.marginBottom = '15px';
      return false;
    }
  }
};

// ===== CANCELLATION POLICY MODULE - UNIQUE IMPLEMENTATION =====
const PolicySystem = {
  policies: {
    standard: { name: '✅ FLEXIBLE', desc: 'Free cancel until 7 days before', days: 7, refund: 100, color: '#27ae60' },
    deluxe: { name: '⏰ MODERATE', desc: 'Free cancel until 48 hours before', days: 2, refund: 100, color: '#3498db' },
    suite: { name: '🔒 STRICT', desc: 'Non-refundable booking', days: 0, refund: 0, color: '#e74c3c' },
    family: { name: '⏰ MODERATE', desc: 'Free cancel until 48 hours before', days: 2, refund: 100, color: '#3498db' },
    presidential: { name: '🔒 STRICT', desc: 'Non-refundable booking', days: 0, refund: 0, color: '#e74c3c' }
  },

  display: function() {
    const roomType = document.getElementById('roomType').value;
    const policy = this.policies[roomType];
    if (!policy) return;

    let policyBox = document.getElementById('policyBox');
    if (!policyBox) {
      policyBox = document.createElement('div');
      policyBox.id = 'policyBox';
      const form = document.getElementById('bookingForm');
      form.insertBefore(policyBox, form.querySelector('h3:nth-of-type(4)'));
    }

    policyBox.innerHTML = `<div style="background: ${policy.color}15; border-left: 4px solid ${policy.color}; padding: 15px; border-radius: 6px; margin-bottom: 15px;"><h4 style="margin: 0 0 10px 0; color: ${policy.color};">${policy.name}</h4><p style="margin: 5px 0;"><strong>Policy:</strong> ${policy.desc}</p><p style="margin: 5px 0;"><strong>Refund:</strong> ${policy.refund}% ${policy.days > 0 ? `if cancelled ${policy.days} days before` : ''}</p></div>`;
  },

  warn: function() {
    const roomType = document.getElementById('roomType').value;
    const policy = this.policies[roomType];
    const checkin = new Date(document.getElementById('checkinDate').value);
    const daysLeft = Math.ceil((checkin - new Date()) / (1000*60*60*24));

    if (daysLeft < policy.days && policy.days > 0) {
      return confirm(`⚠️ WARNING: Booking within ${policy.days}-day cancel window.\nCharges may apply!\n\nProceed?`);
    }
    if (policy.refund === 0) {
      return confirm(`⚠️ WARNING: This is NON-REFUNDABLE!\nYou CANNOT cancel.\n\nProceed?`);
    }
    return true;
  }
};

// ===== PRICE FILTER MODULE - UNIQUE IMPLEMENTATION =====
const PriceFilter = {
  filterByPrice: function(targetPrice) {
    const tolerance = 2000; // ±₹2000 range
    const filtered = hotels.filter(h => Math.abs(h.price - targetPrice) <= tolerance).sort((a, b) => {
      return Math.abs(a.price - targetPrice) - Math.abs(b.price - targetPrice);
    });

    const container = document.getElementById('hotelCards');
    const section = document.getElementById('hotelSuggestions');

    if (filtered.length > 0) {
      let html = `<div style="background: #d6eaf8; padding: 15px; border-radius: 8px; margin-bottom: 20px; border-left: 4px solid #3498db;"><h4 style="margin: 0; color: #3498db;">🔍 Results: Found ${filtered.length} hotels in range ₹${(targetPrice - tolerance).toLocaleString('en-IN')} - ₹${(targetPrice + tolerance).toLocaleString('en-IN')}</h4></div>`;
      html += filtered.map(createHotelCard).join('');
      container.innerHTML = html;
    } else {
      container.innerHTML = `<div style="background: #fadbd8; padding: 20px; border-radius: 8px; text-align: center; color: #e74c3c;"><h3>❌ No hotels in your price range</h3><p>Try a different price point</p></div>`;
    }

    section.style.display = 'block';
    setTimeout(() => section.scrollIntoView({behavior: 'smooth'}), 100);
  }
};

// ===== ENHANCED FORM SUBMISSION =====
const handleFormSubmit = (formId, message, delay = 1500) => {
  const form = document.getElementById(formId);
  if (!form) return;
  
  form.addEventListener("submit", e => {
    e.preventDefault();

    if (formId === "bookingForm") {
      // Run all validations
      if (!ValidatorSystem.validateAll()) {
        alert('❌ Please fix all validation errors!');
        return;
      }

      // Check availability
      if (!HotelUISystem.checkAvail()) {
        alert('❌ Not enough rooms available!');
        return;
      }

      // Check cancellation policy
      if (!PolicySystem.warn()) {
        alert('Booking cancelled.');
        return;
      }

      // Get location and room price for search
      const selectedLocation = document.getElementById('searchLocation').value;
      const roomType = document.getElementById('roomType').value;
      const roomPrices = { standard: 2500, deluxe: 4000, suite: 6500, family: 5000, presidential: 12000 };
      const selectedPrice = roomPrices[roomType];

      // Show loading
      const btn = form.querySelector('button[type="submit"]');
      const originalText = btn.innerHTML;
      btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Searching Hotels...';
      btn.disabled = true;

      setTimeout(() => {
        // Calculate total and show confirmation
        const total = (() => {
          const roomPrices = { standard: 2500, deluxe: 4000, suite: 6500, family: 5000, presidential: 12000 };
          const nights = Math.ceil((new Date(document.getElementById('checkoutDate').value) - new Date(document.getElementById('checkinDate').value)) / (1000*60*60*24));
          const numRooms = parseInt(document.getElementById('numRooms').value);
          let t = (roomPrices[roomType] * numRooms * nights);
          if (document.getElementById('breakfast').checked) t += 500 * parseInt(document.getElementById('numGuests').value) * nights;
          if (document.getElementById('airportPickup').checked) t += 1500;
          if (document.getElementById('wifi').checked) t += 300 * nights;
          if (document.getElementById('parking').checked) t += 200 * nights;
          if (document.getElementById('spa').checked) t += 2000;
          return t;
        })();

        alert(`✅ BOOKING CONFIRMED!\n\n📍 Location: ${selectedLocation}\n💰 Total: ₹${total.toLocaleString('en-IN')}\n\nSearching hotels in ${selectedLocation}...`);

        // Search by location AND price filter
        AdvancedSearch.searchByLocationAndPrice(selectedLocation, selectedPrice);

        btn.innerHTML = '<i class="fas fa-check"></i> Done!';
        setTimeout(() => {
          btn.innerHTML = originalText;
          btn.disabled = false;
        }, 1000);
      }, delay);
    } else {
      const btn = form.querySelector('button[type="submit"]');
      const originalText = btn.innerHTML;
      btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Processing...';
      btn.disabled = true;

      setTimeout(() => {
        alert(message);
        form.reset();
        btn.innerHTML = '<i class="fas fa-check"></i> Done!';
        setTimeout(() => {
          btn.innerHTML = originalText;
          btn.disabled = false;
        }, 1000);
      }, delay);
    }
  });
};

// ===== INITIALIZE EVENT LISTENERS =====
document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('bookingForm');
  if (form) {
    // Real-time validation
    ['guestName', 'guestEmail', 'guestPhone', 'searchLocation', 'checkinDate', 'checkoutDate', 'numRooms', 'numGuests'].forEach(id => {
      const field = document.getElementById(id);
      if (field) {
        field.addEventListener('blur', () => ValidatorSystem.validate(id));
        field.addEventListener('input', () => ValidatorSystem.clearError(id));
        field.addEventListener('change', () => {
          ValidatorSystem.validate(id);
          ValidatorSystem.clearError(id);
        });
      }
    });

    // Dynamic updates
    ['roomType', 'numRooms', 'numGuests', 'checkinDate', 'checkoutDate', 'breakfast', 'airportPickup', 'wifi', 'parking', 'spa', 'searchLocation'].forEach(id => {
      const field = document.getElementById(id);
      if (field) {
        field.addEventListener('change', () => {
          HotelUISystem.showSummary();
          HotelUISystem.checkAvail();
          PolicySystem.display();
        });
      }
    });
  }
});

handleFormSubmit("bookingForm", "✅ Hotels found!");
handleFormSubmit("contactForm", "✅ Thank you! We'll get back to you within 24 hours.");

// Set minimum date to today
document.querySelectorAll('input[type="date"]').forEach(i => i.setAttribute('min', new Date().toISOString().split('T')[0]));

// Smooth scroll for anchors
document.querySelectorAll('a[href^="#"]').forEach(a => a.addEventListener('click', e => {
  e.preventDefault();
  const target = document.querySelector(a.getAttribute('href'));
  if (target) target.scrollIntoView({behavior: 'smooth'});
}));

// Set active navigation link
const currentPage = window.location.pathname.split('/').pop() || 'index.html';
document.querySelectorAll('nav a').forEach(link => {
  if (link.getAttribute('href') === currentPage) link.classList.add('active');
});

// Animate elements on scroll
const observer = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.style.opacity = '1';
      e.target.style.transform = 'translateY(0)';
    }
  });
}, {threshold: 0.1, rootMargin: '0px 0px -50px 0px'});

document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('.card, .info-card, .stat-item, .mv-card, .achievement-item').forEach(el => {
    el.style.cssText = 'opacity:0; transform:translateY(20px); transition:opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
  });
});

console.log('%c🏨 HotelEase ', 'background: linear-gradient(135deg, #00adb5, #08d9d6); color: white; padding: 10px 20px; font-size: 20px; font-weight: bold; border-radius: 5px;');
console.log('%cDeveloped by Code Alchemists Team', 'color: #08d9d6; font-size: 14px; font-style: italic;');

// ===== GENAI CHATBOT MODULE =====
let hotelData = [];

Papa.parse('hotel_dataset.csv', {
  download: true,
  header: true,
  complete: function(results) {
    hotelData = results.data;
    console.log('Hotel data loaded:', hotelData.length, 'records');
  }
});

// Chatbot variables
const GEMINI_API_KEY = 'AIzaSyDrb9Xsp4s0BDThI_BtzBIpun7r2HNrWOw'; // Replace with your actual Google Gemini API key

// Function to add message to chat
function addMessage(message, sender) {
  const messagesDiv = document.getElementById('chatbot-messages');
  const messageDiv = document.createElement('div');
  messageDiv.className = `chatbot-message ${sender}`;
  messageDiv.textContent = message;
  messagesDiv.appendChild(messageDiv);
  messagesDiv.scrollTop = messagesDiv.scrollHeight;
}

// Function to call Google Gemini API
async function getAIResponse(userMessage) {
  // Prepare context from hotel data (limit to avoid token limits)
  const context = hotelData.slice(0, 20).map(row => 
    `Customer ${row.customer_id} in room ${row.room_no}: ${row.issue_type} (${row.issue_priority}), Food: ${row.recommended_food}`
  ).join('\n');

  const prompt = `You are a helpful hotel AI assistant. Use the following customer data to answer questions about hotel services, issues, and recommendations:\n${context}\n\nUser question: ${userMessage}\n\nProvide a helpful response based on the data.`;

  try {
    console.log('Sending request to Google Gemini...');
    const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent?key=${GEMINI_API_KEY}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        contents: [{
          parts: [{
            text: prompt
          }]
        }]
      })
    });

    console.log('Response status:', response.status);
    if (!response.ok) {
      const errorText = await response.text();
      console.error('API Error:', errorText);
      throw new Error(`API Error: ${response.status} - ${errorText}`);
    }

    const data = await response.json();
    console.log('API Response:', data);
    return data.candidates[0].content.parts[0].text.trim();
  } catch (error) {
    console.error('AI Response Error:', error);
    return 'Sorry, I am unable to respond right now. Please check your internet connection or API key.';
  }
}

// Initialize chatbot when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
  const toggle = document.getElementById('chatbot-toggle');
  const chatWindow = document.getElementById('chatbot-window');
  const close = document.getElementById('chatbot-close');
  const input = document.getElementById('chatbot-input-field');
  const send = document.getElementById('chatbot-send');

  // Toggle chat window
  toggle.addEventListener('click', () => {
    chatWindow.style.display = chatWindow.style.display === 'flex' ? 'none' : 'flex';
  });

  // Close chat window
  close.addEventListener('click', () => {
    chatWindow.style.display = 'none';
  });

  // Send message
  send.addEventListener('click', async () => {
    const message = input.value.trim();
    if (message) {
      addMessage(message, 'user');
      input.value = '';
      
      // Show typing indicator
      addMessage('Typing...', 'bot');
      
      const response = await getAIResponse(message);
      
      // Remove typing indicator and add response
      const messages = document.querySelectorAll('.chatbot-message.bot');
      messages[messages.length - 1].remove();
      addMessage(response, 'bot');
    }
  });

  // Send on Enter key
  input.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
      send.click();
    }
  });

  // Welcome message
  setTimeout(() => {
    addMessage('Hello! I\'m your HotelEase AI assistant. I can help you with information about our services, customer issues, and food recommendations. How can I assist you today?', 'bot');
  }, 1000);
});
