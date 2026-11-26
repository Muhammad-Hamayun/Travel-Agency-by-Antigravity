/* ==========================================================================
   TRAVELORA — MAIN JAVASCRIPT
   Clean, modular vanilla JavaScript handling all interactive components.
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  /* ------------------------------------------------------------------------
     1. DATA CATALOG
     ------------------------------------------------------------------------ */
  const destinationsData = [
    {
      id: "dest-paris",
      name: "Paris, France",
      country: "France",
      region: "Europe",
      price: 499,
      rating: 4.8,
      discount: "-30%",
      badgeClass: "badge-orange",
      image: "./assets/dest-paris.jpg",
      fallback: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=800&q=85",
      description: "Experience romantic Seine river cruises, iconic Eiffel Tower sunrises, charming Montmartre cafes, and world-class art museums.",
      highlights: ["Round-trip flights", "4-star boutique hotel", "Seine sunset cruise", "Skip-the-line Louvre pass"]
    },
    {
      id: "dest-bali",
      name: "Bali, Indonesia",
      country: "Indonesia",
      region: "Asia",
      price: 599,
      rating: 4.7,
      discount: "-25%",
      badgeClass: "badge-green",
      image: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=800&q=85",
      fallback: "./assets/deal-thailand.jpg",
      description: "Discover misty water temples, lush emerald rice terraces in Ubud, and serene beachfront villas in Seminyak and Uluwatu.",
      highlights: ["Luxury pool villa", "Temple & rice terrace tour", "Daily tropical breakfast", "Airport private transfer"]
    },
    {
      id: "dest-dubai",
      name: "Dubai, UAE",
      country: "UAE",
      region: "Asia",
      price: 899,
      rating: 4.9,
      discount: "-20%",
      badgeClass: "badge-purple",
      image: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=800&q=85",
      fallback: "./assets/dest-paris.jpg",
      description: "Soar above futuristic skylines at Burj Khalifa, enjoy golden desert safaris, and dine beside the choreographed Dubai Fountain.",
      highlights: ["5-star Downtown stay", "Burj Khalifa At The Top", "Desert sunset safari", "Marina luxury dinner cruise"]
    },
    {
      id: "dest-maldives",
      name: "Maldives",
      country: "Maldives",
      region: "Asia",
      price: 799,
      rating: 4.9,
      discount: "-35%",
      badgeClass: "badge-pink",
      image: "./assets/dest-maldives.jpg",
      fallback: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=85",
      description: "Unwind in private thatched-roof overwater bungalows surrounded by crystal-clear turquoise lagoons and vibrant coral reefs.",
      highlights: ["Overwater villa stay", "Speedboat transfers", "Snorkeling excursion", "All-inclusive dining"]
    },
    {
      id: "dest-switzerland",
      name: "Switzerland",
      country: "Switzerland",
      region: "Europe",
      price: 899,
      rating: 4.8,
      discount: "-25%",
      badgeClass: "badge-sky",
      image: "https://images.unsplash.com/photo-1546597431-a793960fe9bb?auto=format&fit=crop&w=800&q=85",
      fallback: "./assets/hero-traveler.jpg",
      description: "Ride iconic panoramic alpine trains past snow-dusted peaks, emerald valleys, and storybook lakeside villages.",
      highlights: ["Swiss Travel Pass", "Scenic panoramic train", "Alpine chalet stay", "Jungfraujoch day excursion"]
    },
    {
      id: "dest-santorini",
      name: "Santorini, Greece",
      country: "Greece",
      region: "Europe",
      price: 629,
      rating: 4.9,
      discount: "-30%",
      badgeClass: "badge-orange",
      image: "./assets/deal-greece.jpg",
      fallback: "./assets/dest-maldives.jpg",
      description: "Watch legendary Aegean sunsets from whitewashed cliffside suites in Oia with caldera catamaran sailing.",
      highlights: ["Caldera view suite", "Sunset catamaran sail", "Island wine tasting", "Ferry & port transfers"]
    },
    {
      id: "dest-kyoto",
      name: "Kyoto, Japan",
      country: "Japan",
      region: "Asia",
      price: 899,
      rating: 4.9,
      discount: "-30%",
      badgeClass: "badge-purple",
      image: "https://images.unsplash.com/photo-1528164344705-47542687000d?auto=format&fit=crop&w=800&q=85",
      fallback: "./assets/dest-paris.jpg",
      description: "Stroll beneath cherry blossoms, historic pagodas, and tranquil bamboo groves with views of Mount Fuji.",
      highlights: ["Shinkansen rail pass", "Traditional ryokan night", "Guided pagoda & shrine tour", "Tea ceremony experience"]
    },
    {
      id: "dest-krabi",
      name: "Krabi, Thailand",
      country: "Thailand",
      region: "Asia",
      price: 529,
      rating: 4.8,
      discount: "-29%",
      badgeClass: "badge-green",
      image: "./assets/deal-thailand.jpg",
      fallback: "./assets/dest-maldives.jpg",
      description: "Island-hop aboard traditional longtail boats across dramatic limestone cliffs and hidden emerald lagoons.",
      highlights: ["Beachfront resort", "Phi Phi island hopping", "Thai culinary class", "Full airport shuttle"]
    }
  ];

  const dealsData = [
    {
      id: "deal-greece",
      title: "Greece Tour",
      duration: "5 Days / 4 Nights",
      oldPrice: 899,
      newPrice: 629,
      badge: "Best Seller",
      badgeClass: "deal-badge-blue",
      priceHighlight: false,
      image: "./assets/deal-greece.jpg",
      description: "Explore Athens' ancient Acropolis and spend three unforgettable nights overlooking Santorini's turquoise caldera.",
      highlights: ["Round-trip flights included", "4-star caldera boutique hotel", "Daily Mediterranean breakfast", "Sunset sailing tour"]
    },
    {
      id: "deal-thailand",
      title: "Thailand Escape",
      duration: "6 Days / 5 Nights",
      oldPrice: 749,
      newPrice: 529,
      badge: "Hot Deal",
      badgeClass: "deal-badge-red",
      priceHighlight: false,
      image: "./assets/deal-thailand.jpg",
      description: "Soak up the sun in Krabi and Phuket with private longtail boat excursions, coral snorkeling, and beachside dining.",
      highlights: ["5 nights tropical resort", "4-Islands boat adventure", "Guided night market tour", "Free cancellation up to 48h"]
    },
    {
      id: "deal-japan",
      title: "Japan Discovery",
      duration: "7 Days / 6 Nights",
      oldPrice: 1299,
      newPrice: 899,
      badge: "New Offer",
      badgeClass: "deal-badge-purple",
      priceHighlight: true,
      image: "https://images.unsplash.com/photo-1528164344705-47542687000d?auto=format&fit=crop&w=900&q=85",
      description: "Journey from neon-lit Tokyo to Mount Fuji's iconic pagodas and Kyoto's ancient temples aboard the bullet train.",
      highlights: ["Tokyo & Kyoto hotels", "7-Day JR Bullet Train pass", "Mt. Fuji & Chureito excursion", "24/7 bilingual concierge"]
    }
  ];

  const testimonialsData = [
    {
      name: "Sophia Williams",
      text: "Travelora made our vacation absolutely perfect! Best service and great deals!",
      avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=160&q=80",
      rating: 5
    },
    {
      name: "James Anderson",
      text: "Amazing experience and very easy booking process. Highly recommended!",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=160&q=80",
      rating: 5
    },
    {
      name: "Olivia Martinez",
      text: "Customer support was awesome and our trip was unforgettable!",
      avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=160&q=80",
      rating: 5
    },
    {
      name: "Liam Carter",
      text: "Saved 30% on our Swiss Alps package and every transfer ran right on time!",
      avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=160&q=80",
      rating: 5
    },
    {
      name: "Emma Chen",
      text: "The Maldives overwater villa recommendation was beyond anything we imagined!",
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=160&q=80",
      rating: 5
    }
  ];

  /* ------------------------------------------------------------------------
     2. STATE & HELPERS
     ------------------------------------------------------------------------ */
  const state = {
    activeTab: "flights",
    destStartIndex: 0,
    destExpanded: false,
    testStartIndex: 0,
    favorites: loadFavorites(),
    promoApplied: false
  };

  function loadFavorites() {
    try {
      const raw = localStorage.getItem("travelora_favorites");
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  }

  function saveFavorites() {
    try {
      localStorage.setItem("travelora_favorites", JSON.stringify(state.favorites));
    } catch {
      // Ignore storage failures in restricted contexts
    }
  }

  function escapeHtml(value) {
    return String(value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function renderStars(count) {
    return Array.from({ length: count }, () => '<i class="fa-solid fa-star"></i>').join("");
  }

  /* ------------------------------------------------------------------------
     3. TOAST NOTIFICATION SYSTEM
     ------------------------------------------------------------------------ */
  const toastContainer = document.getElementById("toastContainer");

  function showToast(message, type = "info") {
    const iconMap = {
      success: "fa-circle-check",
      warning: "fa-circle-exclamation",
      info: "fa-plane-circle-check"
    };

    const toast = document.createElement("div");
    toast.className = `toast toast-${type}`;
    toast.innerHTML = `
      <i class="fa-solid ${iconMap[type] || iconMap.info}" aria-hidden="true"></i>
      <span>${escapeHtml(message)}</span>
    `;
    toastContainer.appendChild(toast);

    setTimeout(() => {
      toast.style.opacity = "0";
      toast.style.transform = "translateX(20px)";
      toast.style.transition = "all 0.25s ease";
      setTimeout(() => toast.remove(), 260);
    }, 3400);
  }

  /* ------------------------------------------------------------------------
     4. NAVBAR, ACTIVE LINK, MOBILE MENU & BACK TO TOP
     ------------------------------------------------------------------------ */
  const navbar = document.getElementById("navbar");
  const hamburgerBtn = document.getElementById("hamburgerBtn");
  const mobileMenu = document.getElementById("mobileMenu");
  const backToTopBtn = document.getElementById("backToTopBtn");
  const navLinks = document.querySelectorAll(".nav-link[data-section], .mobile-nav-link[data-section]");

  function setActiveNavSection(sectionId) {
    document.querySelectorAll(".nav-link, .mobile-nav-link").forEach((link) => {
      link.classList.toggle("active", link.dataset.section === sectionId);
    });
  }

  function closeMobileMenu() {
    mobileMenu.classList.remove("open");
    hamburgerBtn.classList.remove("active");
    hamburgerBtn.setAttribute("aria-expanded", "false");
    mobileMenu.setAttribute("aria-hidden", "true");
  }

  hamburgerBtn.addEventListener("click", () => {
    const isOpen = mobileMenu.classList.toggle("open");
    hamburgerBtn.classList.toggle("active", isOpen);
    hamburgerBtn.setAttribute("aria-expanded", String(isOpen));
    mobileMenu.setAttribute("aria-hidden", String(!isOpen));
  });

  window.addEventListener("scroll", () => {
    const y = window.scrollY;
    navbar.classList.toggle("scrolled", y > 18);
    backToTopBtn.classList.toggle("visible", y > 420);

    // Update active link on scroll
    const sections = ["home", "destinations", "packages", "contact"];
    let current = "home";
    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (el && y >= el.offsetTop - 160) {
        current = id;
      }
    });
    setActiveNavSection(current);
  });

  backToTopBtn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  // Tab jump links in nav (Hotels / Flights)
  document.querySelectorAll("[data-tab-jump]").forEach((link) => {
    link.addEventListener("click", (e) => {
      e.preventDefault();
      const targetTab = link.dataset.tabJump;
      switchBookingTab(targetTab);
      closeMobileMenu();
      document.getElementById("booking-widget").scrollIntoView({ behavior: "smooth", block: "center" });
      showToast(`Switched search widget to ${targetTab.charAt(0).toUpperCase() + targetTab.slice(1)}.`, "info");
    });
  });

  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      setActiveNavSection(link.dataset.section);
      closeMobileMenu();
    });
  });

  /* ------------------------------------------------------------------------
     5. BOOKING / SEARCH WIDGET (TABS, FIELDS, VALIDATION)
     ------------------------------------------------------------------------ */
  const bookingTabs = document.querySelectorAll(".booking-tab");
  const bookingFieldsEl = document.getElementById("bookingFields");
  const bookingForm = document.getElementById("bookingForm");
  const bookingResultBanner = document.getElementById("bookingResultBanner");

  function getDefaultDates() {
    const today = new Date();
    const dep = new Date(today);
    dep.setDate(today.getDate() + 14);
    const ret = new Date(today);
    ret.setDate(today.getDate() + 21);
    return {
      today: today.toISOString().split("T")[0],
      dep: dep.toISOString().split("T")[0],
      ret: ret.toISOString().split("T")[0]
    };
  }

  function renderBookingFields(tab) {
    const dates = getDefaultDates();

    const templates = {
      flights: `
        <div class="booking-field">
          <label for="flightFrom">From</label>
          <div class="field-input-wrap">
            <i class="fa-solid fa-location-dot"></i>
            <input type="text" id="flightFrom" name="from" value="New York (NYC)" placeholder="Origin city or airport" required />
          </div>
        </div>
        <div class="booking-field">
          <label for="flightTo">To</label>
          <div class="field-input-wrap">
            <i class="fa-solid fa-location-dot"></i>
            <input type="text" id="flightTo" name="to" value="Paris, France" placeholder="Where to?" required />
          </div>
        </div>
        <div class="booking-field">
          <label for="flightDep">Departure</label>
          <div class="field-input-wrap">
            <i class="fa-regular fa-calendar"></i>
            <input type="date" id="flightDep" name="departure" min="${dates.today}" value="${dates.dep}" required />
          </div>
        </div>
        <div class="booking-field">
          <label for="flightRet">Return</label>
          <div class="field-input-wrap">
            <i class="fa-regular fa-calendar"></i>
            <input type="date" id="flightRet" name="returnDate" min="${dates.today}" value="${dates.ret}" required />
          </div>
        </div>
        <div class="booking-field">
          <label for="flightTravelers">Travelers</label>
          <div class="field-input-wrap">
            <i class="fa-regular fa-user"></i>
            <select id="flightTravelers" name="travelers">
              <option value="1 Adult">1 Adult</option>
              <option value="2 Adults">2 Adults</option>
              <option value="2 Adults, 1 Child" selected>2 Adults, 1 Child</option>
              <option value="4 Travelers">4 Travelers</option>
              <option value="Family (5+)">Family (5+)</option>
            </select>
          </div>
        </div>
      `,
      hotels: `
        <div class="booking-field">
          <label for="hotelDest">Destination</label>
          <div class="field-input-wrap">
            <i class="fa-solid fa-location-dot"></i>
            <input type="text" id="hotelDest" name="destination" value="Bali, Indonesia" placeholder="City or hotel name" required />
          </div>
        </div>
        <div class="booking-field">
          <label for="hotelCheckIn">Check-in</label>
          <div class="field-input-wrap">
            <i class="fa-regular fa-calendar"></i>
            <input type="date" id="hotelCheckIn" name="checkin" min="${dates.today}" value="${dates.dep}" required />
          </div>
        </div>
        <div class="booking-field">
          <label for="hotelCheckOut">Check-out</label>
          <div class="field-input-wrap">
            <i class="fa-regular fa-calendar"></i>
            <input type="date" id="hotelCheckOut" name="checkout" min="${dates.today}" value="${dates.ret}" required />
          </div>
        </div>
        <div class="booking-field">
          <label for="hotelGuests">Guests &amp; Rooms</label>
          <div class="field-input-wrap">
            <i class="fa-solid fa-users"></i>
            <select id="hotelGuests" name="guests">
              <option value="2 Adults, 1 Room" selected>2 Adults, 1 Room</option>
              <option value="1 Adult, 1 Room">1 Adult, 1 Room</option>
              <option value="2 Adults, 2 Children, 2 Rooms">2 Adults, 2 Children, 2 Rooms</option>
              <option value="4 Adults, 2 Rooms">4 Adults, 2 Rooms</option>
            </select>
          </div>
        </div>
      `,
      packages: `
        <div class="booking-field">
          <label for="pkgDest">Destination</label>
          <div class="field-input-wrap">
            <i class="fa-solid fa-earth-americas"></i>
            <input type="text" id="pkgDest" name="destination" value="Santorini, Greece" placeholder="Choose destination" required />
          </div>
        </div>
        <div class="booking-field">
          <label for="pkgDate">Travel Date</label>
          <div class="field-input-wrap">
            <i class="fa-regular fa-calendar"></i>
            <input type="date" id="pkgDate" name="travelDate" min="${dates.today}" value="${dates.dep}" required />
          </div>
        </div>
        <div class="booking-field">
          <label for="pkgTravelers">Number of Travelers</label>
          <div class="field-input-wrap">
            <i class="fa-solid fa-user-group"></i>
            <select id="pkgTravelers" name="travelers">
              <option value="1 Traveler">1 Traveler</option>
              <option value="2 Travelers" selected>2 Travelers</option>
              <option value="3 Travelers">3 Travelers</option>
              <option value="4+ Group">4+ Group</option>
            </select>
          </div>
        </div>
      `,
      activities: `
        <div class="booking-field">
          <label for="actDest">Destination</label>
          <div class="field-input-wrap">
            <i class="fa-solid fa-location-dot"></i>
            <input type="text" id="actDest" name="destination" value="Dubai, UAE" placeholder="Where are you going?" required />
          </div>
        </div>
        <div class="booking-field">
          <label for="actType">Activity Type</label>
          <div class="field-input-wrap">
            <i class="fa-solid fa-compass"></i>
            <select id="actType" name="activityType">
              <option value="Desert & Adventure" selected>Desert &amp; Adventure</option>
              <option value="City Tours & Landmarks">City Tours &amp; Landmarks</option>
              <option value="Water & Island Cruises">Water &amp; Island Cruises</option>
              <option value="Food & Cultural">Food &amp; Cultural</option>
            </select>
          </div>
        </div>
        <div class="booking-field">
          <label for="actDate">Date</label>
          <div class="field-input-wrap">
            <i class="fa-regular fa-calendar"></i>
            <input type="date" id="actDate" name="date" min="${dates.today}" value="${dates.dep}" required />
          </div>
        </div>
        <div class="booking-field">
          <label for="actTravelers">Travelers</label>
          <div class="field-input-wrap">
            <i class="fa-regular fa-user"></i>
            <select id="actTravelers" name="travelers">
              <option value="1 Traveler">1 Traveler</option>
              <option value="2 Travelers" selected>2 Travelers</option>
              <option value="4 Travelers">4 Travelers</option>
              <option value="Private Group">Private Group</option>
            </select>
          </div>
        </div>
      `
    };

    bookingFieldsEl.innerHTML = templates[tab] || templates.flights;
    bookingResultBanner.hidden = true;

    // Keep return/check-out date min synced with departure/check-in date
    const dateInputs = bookingFieldsEl.querySelectorAll('input[type="date"]');
    if (dateInputs.length === 2) {
      const [startInput, endInput] = dateInputs;
      startInput.addEventListener("change", () => {
        endInput.min = startInput.value || dates.today;
        if (endInput.value && endInput.value < startInput.value) {
          endInput.value = startInput.value;
        }
      });
    }
  }

  function switchBookingTab(tab) {
    state.activeTab = tab;
    bookingTabs.forEach((btn) => {
      const isSelected = btn.dataset.tab === tab;
      btn.classList.toggle("active", isSelected);
      btn.setAttribute("aria-selected", String(isSelected));
    });
    renderBookingFields(tab);
  }

  bookingTabs.forEach((tabBtn) => {
    tabBtn.addEventListener("click", () => {
      switchBookingTab(tabBtn.dataset.tab);
    });
  });

  bookingForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const fields = bookingFieldsEl.querySelectorAll(".booking-field");
    let hasError = false;

    fields.forEach((field) => {
      field.classList.remove("field-error");
      const input = field.querySelector("input, select");
      if (input && !input.value.trim()) {
        field.classList.add("field-error");
        hasError = true;
      }
    });

    if (hasError) {
      showToast("Please fill in all required search fields.", "warning");
      return;
    }

    // Check date order when two dates exist
    const dateInputs = bookingFieldsEl.querySelectorAll('input[type="date"]');
    if (dateInputs.length === 2 && dateInputs[1].value < dateInputs[0].value) {
      dateInputs[1].closest(".booking-field").classList.add("field-error");
      showToast("Return / Check-out date cannot be before departure date.", "warning");
      return;
    }

    const formData = new FormData(bookingForm);
    const summaryText = buildSearchSummary(state.activeTab, formData);

    bookingResultBanner.hidden = false;
    bookingResultBanner.innerHTML = `
      <div class="booking-result-info">
        <i class="fa-solid fa-circle-check"></i>
        <div>
          <strong>Great news!</strong> ${escapeHtml(summaryText)}
        </div>
      </div>
      <div class="booking-result-actions">
        <button type="button" class="btn btn-primary" id="bannerBookTripBtn">Reserve Deal</button>
        <button type="button" class="btn btn-white" id="bannerClearBtn">Clear</button>
      </div>
    `;

    document.getElementById("bannerBookTripBtn").addEventListener("click", () => {
      const destValue = formData.get("to") || formData.get("destination") || "Paris, France";
      openBookingModal(destValue);
    });

    document.getElementById("bannerClearBtn").addEventListener("click", () => {
      bookingResultBanner.hidden = true;
    });

    showToast("Live availability found! Showing best rates.", "success");
  });

  function buildSearchSummary(tab, formData) {
    if (tab === "flights") {
      return `Found 18 direct & connecting flights from ${formData.get("from")} to ${formData.get("to")} (${formData.get("departure")} – ${formData.get("returnDate")}) for ${formData.get("travelers")} starting at $449.`;
    }
    if (tab === "hotels") {
      return `Found 42 top-rated hotels in ${formData.get("destination")} (${formData.get("checkin")} – ${formData.get("checkout")}) for ${formData.get("guests")} with free cancellation.`;
    }
    if (tab === "packages") {
      return `Found 12 all-inclusive packages to ${formData.get("destination")} departing ${formData.get("travelDate")} for ${formData.get("travelers")} — save up to 30%!`;
    }
    return `Found 24 top-rated "${formData.get("activityType")}" experiences in ${formData.get("destination")} on ${formData.get("date")} for ${formData.get("travelers")}.`;
  }

  /* ------------------------------------------------------------------------
     6. FAVORITES SYSTEM
     ------------------------------------------------------------------------ */
  const favoritesCountEl = document.getElementById("favoritesCount");

  function updateFavoritesBadge() {
    const count = state.favorites.length;
    favoritesCountEl.textContent = count;
    favoritesCountEl.hidden = count === 0;
  }

  function isFavorited(id) {
    return state.favorites.includes(id);
  }

  function toggleFavorite(id, label) {
    if (isFavorited(id)) {
      state.favorites = state.favorites.filter((item) => item !== id);
      showToast(`Removed ${label} from saved trips.`, "info");
    } else {
      state.favorites.push(id);
      showToast(`Saved ${label} to your favorites!`, "success");
    }
    saveFavorites();
    updateFavoritesBadge();
    renderDestinations();
    renderDeals();
  }

  /* ------------------------------------------------------------------------
     7. POPULAR DESTINATIONS RENDER & CAROUSEL
     ------------------------------------------------------------------------ */
  const destinationsGrid = document.getElementById("destinationsGrid");
  const destPrevBtn = document.getElementById("destPrevBtn");
  const destNextBtn = document.getElementById("destNextBtn");
  const viewAllDestBtn = document.getElementById("viewAllDestBtn");

  function getVisibleDestCount() {
    if (state.destExpanded) return destinationsData.length;
    if (window.innerWidth <= 440) return 1;
    if (window.innerWidth <= 640) return 2;
    if (window.innerWidth <= 1024) return 3;
    return 5;
  }

  function renderDestinations(filterRegion = null) {
    let list = filterRegion
      ? destinationsData.filter((d) => d.region.toLowerCase() === filterRegion.toLowerCase())
      : destinationsData;

    if (list.length === 0) {
      list = destinationsData;
    }

    const visibleCount = getVisibleDestCount();
    const itemsToShow = state.destExpanded
      ? list
      : Array.from({ length: Math.min(visibleCount, list.length) }, (_, idx) => {
          return list[(state.destStartIndex + idx) % list.length];
        });

    destinationsGrid.classList.toggle("expanded-grid", state.destExpanded);

    destinationsGrid.innerHTML = itemsToShow
      .map((dest) => {
        const fav = isFavorited(dest.id);
        return `
          <article class="dest-card" data-dest-id="${dest.id}" tabindex="0" role="button" aria-label="View ${escapeHtml(dest.name)} details">
            <img
              src="${dest.image}"
              alt="${escapeHtml(dest.name)}"
              class="dest-card-img"
              loading="lazy"
              onerror="this.onerror=null;this.src='${dest.fallback}';"
            />
            <div class="dest-card-overlay"></div>
            <span class="discount-badge ${dest.badgeClass}">${dest.discount}</span>
            <button
              type="button"
              class="card-fav-btn ${fav ? "favorited" : ""}"
              data-fav-id="${dest.id}"
              data-fav-label="${escapeHtml(dest.name)}"
              aria-label="${fav ? "Remove from favorites" : "Add to favorites"}"
            >
              <i class="fa-${fav ? "solid" : "regular"} fa-heart"></i>
            </button>
            <div class="dest-card-info">
              <h3 class="dest-name">${escapeHtml(dest.name)}</h3>
              <p class="dest-price">Starting from <strong>$${dest.price}</strong></p>
              <div class="dest-rating">
                <span class="stars" aria-hidden="true">${renderStars(5)}</span>
                <span>${dest.rating.toFixed(1)}</span>
              </div>
            </div>
          </article>
        `;
      })
      .join("");

    // Hide carousel arrows when expanded
    destPrevBtn.style.display = state.destExpanded ? "none" : "inline-flex";
    destNextBtn.style.display = state.destExpanded ? "none" : "inline-flex";
  }

  destinationsGrid.addEventListener("click", (e) => {
    const favBtn = e.target.closest("[data-fav-id]");
    if (favBtn) {
      e.stopPropagation();
      toggleFavorite(favBtn.dataset.favId, favBtn.dataset.favLabel);
      return;
    }

    const card = e.target.closest(".dest-card");
    if (card) {
      const dest = destinationsData.find((d) => d.id === card.dataset.destId);
      if (dest) openDestinationModal(dest);
    }
  });

  destinationsGrid.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      const card = e.target.closest(".dest-card");
      if (card && !e.target.closest("[data-fav-id]")) {
        e.preventDefault();
        const dest = destinationsData.find((d) => d.id === card.dataset.destId);
        if (dest) openDestinationModal(dest);
      }
    }
  });

  destPrevBtn.addEventListener("click", () => {
    state.destStartIndex = (state.destStartIndex - 1 + destinationsData.length) % destinationsData.length;
    renderDestinations();
  });

  destNextBtn.addEventListener("click", () => {
    state.destStartIndex = (state.destStartIndex + 1) % destinationsData.length;
    renderDestinations();
  });

  viewAllDestBtn.addEventListener("click", () => {
    state.destExpanded = !state.destExpanded;
    viewAllDestBtn.innerHTML = state.destExpanded
      ? '<span>Show Top 5</span> <i class="fa-solid fa-arrow-up"></i>'
      : '<span>View All Destinations</span> <i class="fa-solid fa-arrow-right"></i>';
    renderDestinations();
  });

  /* ------------------------------------------------------------------------
     8. SPECIAL TRAVEL DEALS RENDER
     ------------------------------------------------------------------------ */
  const dealsGrid = document.getElementById("dealsGrid");

  function renderDeals() {
    dealsGrid.innerHTML = dealsData
      .map((deal) => {
        const fav = isFavorited(deal.id);
        return `
          <article class="deal-card reveal-up revealed">
            <div class="deal-img-wrap">
              <img
                src="${deal.image}"
                alt="${escapeHtml(deal.title)}"
                class="deal-img"
                loading="lazy"
                onerror="this.onerror=null;this.src='./assets/dest-maldives.jpg';"
              />
              <span class="deal-badge ${deal.badgeClass}">${escapeHtml(deal.badge)}</span>
              <button
                type="button"
                class="card-fav-btn ${fav ? "favorited" : ""}"
                data-fav-id="${deal.id}"
                data-fav-label="${escapeHtml(deal.title)}"
                aria-label="${fav ? "Remove from favorites" : "Add to favorites"}"
              >
                <i class="fa-${fav ? "solid" : "regular"} fa-heart"></i>
              </button>
            </div>
            <div class="deal-body">
              <h3 class="deal-title">${escapeHtml(deal.title)}</h3>
              <p class="deal-duration">${escapeHtml(deal.duration)}</p>
              <div class="deal-pricing">
                <span class="deal-old-price">$${deal.oldPrice}</span>
                <span class="deal-new-price ${deal.priceHighlight ? "price-highlight" : ""}">$${deal.newPrice}</span>
              </div>
              <button type="button" class="deal-details-btn" data-deal-id="${deal.id}">
                <span>View Details</span>
                <i class="fa-solid fa-arrow-right"></i>
              </button>
            </div>
          </article>
        `;
      })
      .join("");
  }

  dealsGrid.addEventListener("click", (e) => {
    const favBtn = e.target.closest("[data-fav-id]");
    if (favBtn) {
      toggleFavorite(favBtn.dataset.favId, favBtn.dataset.favLabel);
      return;
    }

    const detailsBtn = e.target.closest("[data-deal-id]");
    if (detailsBtn) {
      const deal = dealsData.find((d) => d.id === detailsBtn.dataset.dealId);
      if (deal) openDealModal(deal);
    }
  });

  document.getElementById("grabDealsBtn").addEventListener("click", () => {
    state.promoApplied = true;
    dealsGrid.scrollIntoView({ behavior: "smooth", block: "center" });
    showToast("Flash deals unlocked! Promo code TRAVEL30 applied for extra savings.", "success");
  });

  /* ------------------------------------------------------------------------
     9. CUSTOMER TESTIMONIALS SLIDER
     ------------------------------------------------------------------------ */
  const testimonialsTrack = document.getElementById("testimonialsTrack");
  const testPrevBtn = document.getElementById("testPrevBtn");
  const testNextBtn = document.getElementById("testNextBtn");

  function getVisibleTestimonialsCount() {
    if (window.innerWidth <= 820) return 1;
    return 3;
  }

  function renderTestimonials() {
    const count = getVisibleTestimonialsCount();
    const visibleItems = Array.from({ length: count }, (_, idx) => {
      return testimonialsData[(state.testStartIndex + idx) % testimonialsData.length];
    });

    testimonialsTrack.innerHTML = visibleItems
      .map(
        (item) => `
        <article class="testimonial-card">
          <div class="testimonial-quote-row">
            <i class="fa-solid fa-quote-left quote-icon" aria-hidden="true"></i>
            <p class="testimonial-text">${escapeHtml(item.text)}</p>
          </div>
          <div class="testimonial-author">
            <img
              src="${item.avatar}"
              alt="${escapeHtml(item.name)}"
              class="testimonial-avatar"
              onerror="this.onerror=null;this.src='./assets/hero-traveler.jpg';"
            />
            <div class="testimonial-author-info">
              <h4>${escapeHtml(item.name)}</h4>
              <div class="stars" aria-label="${item.rating} out of 5 stars">
                ${renderStars(item.rating)}
              </div>
            </div>
          </div>
        </article>
      `
      )
      .join("");
  }

  testPrevBtn.addEventListener("click", () => {
    state.testStartIndex = (state.testStartIndex - 1 + testimonialsData.length) % testimonialsData.length;
    renderTestimonials();
  });

  testNextBtn.addEventListener("click", () => {
    state.testStartIndex = (state.testStartIndex + 1) % testimonialsData.length;
    renderTestimonials();
  });

  /* ------------------------------------------------------------------------
     10. NEWSLETTER SUBSCRIPTION
     ------------------------------------------------------------------------ */
  const newsletterForm = document.getElementById("newsletterForm");
  const newsletterEmail = document.getElementById("newsletterEmail");
  const newsletterFeedback = document.getElementById("newsletterFeedback");

  newsletterForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const email = newsletterEmail.value.trim();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!email) {
      newsletterFeedback.textContent = "Please enter your email address.";
      newsletterFeedback.className = "newsletter-feedback error";
      showToast("Please enter an email address to subscribe.", "warning");
      return;
    }

    if (!emailPattern.test(email)) {
      newsletterFeedback.textContent = "Please enter a valid email address (e.g. alex@domain.com).";
      newsletterFeedback.className = "newsletter-feedback error";
      showToast("That email format doesn't look quite right.", "warning");
      return;
    }

    newsletterFeedback.textContent = `Welcome aboard! Exclusive travel deals sent to ${email}.`;
    newsletterFeedback.className = "newsletter-feedback success";
    newsletterEmail.value = "";
    showToast("Subscribed to Travelora Insider Deals!", "success");
  });

  /* ------------------------------------------------------------------------
     11. INTERACTIVE MODALS (DETAILS, BOOKING, SEARCH, FAVORITES, INFO)
     ------------------------------------------------------------------------ */
  const appModal = document.getElementById("appModal");
  const modalBody = document.getElementById("modalBody");
  const modalCloseBtn = document.getElementById("modalCloseBtn");

  function openModal(html) {
    modalBody.innerHTML = html;
    appModal.classList.add("open");
    appModal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }

  function closeModal() {
    appModal.classList.remove("open");
    appModal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  modalCloseBtn.addEventListener("click", closeModal);
  appModal.addEventListener("click", (e) => {
    if (e.target === appModal) closeModal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && appModal.classList.contains("open")) {
      closeModal();
    }
  });

  function openDestinationModal(dest) {
    const highlightsHtml = dest.highlights
      .map((h) => `<div class="modal-highlight-item"><i class="fa-solid fa-circle-check"></i><span>${escapeHtml(h)}</span></div>`)
      .join("");

    openModal(`
      <img src="${dest.image}" alt="${escapeHtml(dest.name)}" class="modal-hero-img" onerror="this.onerror=null;this.src='${dest.fallback}';" />
      <span class="modal-tag">${escapeHtml(dest.region)} &bull; ${escapeHtml(dest.discount)} Limited Offer</span>
      <h2 class="modal-title" id="modalTitle">${escapeHtml(dest.name)}</h2>
      <p class="modal-subtitle">${escapeHtml(dest.description)}</p>
      <div class="modal-highlights">${highlightsHtml}</div>
      <div class="modal-footer-bar">
        <div>
          <p class="modal-price-label">Starting from</p>
          <p class="modal-price-value">$${dest.price} <span style="font-size:0.78rem;font-weight:500;color:#5A6782;">/ person</span></p>
        </div>
        <button type="button" class="btn btn-primary" id="modalBookDestBtn">
          <i class="fa-solid fa-plane"></i>
          <span>Book This Trip</span>
        </button>
      </div>
    `);

    document.getElementById("modalBookDestBtn").addEventListener("click", () => {
      openBookingModal(dest.name, dest.price);
    });
  }

  function openDealModal(deal) {
    const highlightsHtml = deal.highlights
      .map((h) => `<div class="modal-highlight-item"><i class="fa-solid fa-circle-check"></i><span>${escapeHtml(h)}</span></div>`)
      .join("");

    openModal(`
      <img src="${deal.image}" alt="${escapeHtml(deal.title)}" class="modal-hero-img" />
      <span class="modal-tag">${escapeHtml(deal.badge)} &bull; ${escapeHtml(deal.duration)}</span>
      <h2 class="modal-title" id="modalTitle">${escapeHtml(deal.title)}</h2>
      <p class="modal-subtitle">${escapeHtml(deal.description)}</p>
      <div class="modal-highlights">${highlightsHtml}</div>
      <div class="modal-footer-bar">
        <div>
          <p class="modal-price-label">Special Deal Price (was $${deal.oldPrice})</p>
          <p class="modal-price-value">$${deal.newPrice} <span style="font-size:0.78rem;font-weight:500;color:#5A6782;">/ person</span></p>
        </div>
        <button type="button" class="btn btn-primary" id="modalBookDealBtn">
          <i class="fa-solid fa-bolt"></i>
          <span>Book Deal Now</span>
        </button>
      </div>
    `);

    document.getElementById("modalBookDealBtn").addEventListener("click", () => {
      openBookingModal(deal.title, deal.newPrice);
    });
  }

  function openBookingModal(defaultDestination = "Paris, France", estimatedPrice = 499) {
    const dates = getDefaultDates();
    const promoCodeValue = state.promoApplied ? "TRAVEL30" : "";

    openModal(`
      <span class="modal-tag"><i class="fa-solid fa-shield-halved"></i> Instant Confirmation &bull; Free Cancellation</span>
      <h2 class="modal-title" id="modalTitle">Book Your Journey</h2>
      <p class="modal-subtitle">Lock in exclusive Travelora pricing starting from <strong>$${estimatedPrice}</strong> per traveler.</p>

      <form class="modal-form" id="modalBookingForm">
        <div class="form-group">
          <label for="bookDest">Destination / Package</label>
          <input type="text" id="bookDest" value="${escapeHtml(defaultDestination)}" required />
        </div>
        <div class="modal-form-row">
          <div class="form-group">
            <label for="bookDate">Departure Date</label>
            <input type="date" id="bookDate" min="${dates.today}" value="${dates.dep}" required />
          </div>
          <div class="form-group">
            <label for="bookGuests">Travelers</label>
            <select id="bookGuests">
              <option value="1 Adult">1 Adult</option>
              <option value="2 Adults" selected>2 Adults</option>
              <option value="2 Adults, 1 Child">2 Adults, 1 Child</option>
              <option value="4 Travelers">4 Travelers</option>
            </select>
          </div>
        </div>
        <div class="modal-form-row">
          <div class="form-group">
            <label for="bookName">Full Name</label>
            <input type="text" id="bookName" placeholder="Sophia Williams" required />
          </div>
          <div class="form-group">
            <label for="bookEmail">Email Address</label>
            <input type="email" id="bookEmail" placeholder="you@example.com" required />
          </div>
        </div>
        <div class="form-group">
          <label for="bookPromo">Promo Code (Optional — try TRAVEL30)</label>
          <input type="text" id="bookPromo" value="${promoCodeValue}" placeholder="Enter promo code" />
        </div>
        <button type="submit" class="btn btn-primary btn-full btn-lg">
          <i class="fa-solid fa-plane"></i>
          <span>Confirm Reservation</span>
        </button>
      </form>
    `);

    document.getElementById("modalBookingForm").addEventListener("submit", (e) => {
      e.preventDefault();
      const dest = document.getElementById("bookDest").value.trim();
      const name = document.getElementById("bookName").value.trim();
      const email = document.getElementById("bookEmail").value.trim();
      const promo = document.getElementById("bookPromo").value.trim().toUpperCase();

      if (!dest || !name || !email) {
        showToast("Please complete all required reservation fields.", "warning");
        return;
      }

      const refCode = "TRV-" + Math.floor(100000 + Math.random() * 900000);
      const promoMsg = promo === "TRAVEL30" ? " (30% discount applied!)" : "";

      openModal(`
        <div style="text-align:center; padding: 12px 0;">
          <div style="width:64px;height:64px;border-radius:50%;background:#E8F8EE;color:#16A34A;display:inline-flex;align-items:center;justify-content:center;font-size:1.8rem;margin-bottom:14px;">
            <i class="fa-solid fa-check"></i>
          </div>
          <h2 class="modal-title" id="modalTitle" style="padding-right:0;">Booking Request Confirmed!</h2>
          <p class="modal-subtitle">
            Thank you, <strong>${escapeHtml(name)}</strong>! Your reservation for <strong>${escapeHtml(dest)}</strong>${promoMsg} has been logged under reference <strong>${refCode}</strong>.
          </p>
          <p style="font-size:0.84rem;color:#5A6782;margin-bottom:20px;">
            A detailed itinerary and payment link have been prepared for <strong>${escapeHtml(email)}</strong>.
          </p>
          <button type="button" class="btn btn-primary" id="doneBookingBtn">Back to Exploring</button>
        </div>
      `);
      document.getElementById("doneBookingBtn").addEventListener("click", closeModal);
      showToast(`Booking ${refCode} confirmed for ${dest}!`, "success");
    });
  }

  function openFavoritesModal() {
    const allItems = [
      ...destinationsData.map((d) => ({ id: d.id, title: d.name, price: `$${d.price}`, image: d.image, type: "dest", data: d })),
      ...dealsData.map((d) => ({ id: d.id, title: d.title, price: `$${d.newPrice}`, image: d.image, type: "deal", data: d }))
    ];

    const saved = allItems.filter((item) => state.favorites.includes(item.id));

    if (saved.length === 0) {
      openModal(`
        <span class="modal-tag">Saved Trips</span>
        <h2 class="modal-title" id="modalTitle">Your Wishlist is Empty</h2>
        <p class="modal-subtitle">Tap the heart icon on any destination or travel deal to save it here for quick access.</p>
        <button type="button" class="btn btn-primary" id="browseSavedBtn">Explore Destinations</button>
      `);
      document.getElementById("browseSavedBtn").addEventListener("click", () => {
        closeModal();
        document.getElementById("destinations").scrollIntoView({ behavior: "smooth" });
      });
      return;
    }

    const itemsHtml = saved
      .map(
        (item) => `
        <div class="saved-item">
          <img src="${item.image}" alt="${escapeHtml(item.title)}" />
          <div class="saved-item-info">
            <h4>${escapeHtml(item.title)}</h4>
            <p>From ${item.price}</p>
          </div>
          <button type="button" class="btn btn-primary" data-saved-open="${item.id}" style="padding:7px 12px;font-size:0.78rem;">View</button>
          <button type="button" class="icon-btn" data-saved-remove="${item.id}" data-saved-label="${escapeHtml(item.title)}" aria-label="Remove">
            <i class="fa-solid fa-trash-can" style="color:#EF4444;"></i>
          </button>
        </div>
      `
      )
      .join("");

    openModal(`
      <span class="modal-tag">${saved.length} Saved ${saved.length === 1 ? "Trip" : "Trips"}</span>
      <h2 class="modal-title" id="modalTitle">Your Saved Favorites</h2>
      <div class="saved-list">${itemsHtml}</div>
    `);

    modalBody.querySelectorAll("[data-saved-remove]").forEach((btn) => {
      btn.addEventListener("click", () => {
        toggleFavorite(btn.dataset.savedRemove, btn.dataset.savedLabel);
        openFavoritesModal();
      });
    });

    modalBody.querySelectorAll("[data-saved-open]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const match = saved.find((s) => s.id === btn.dataset.savedOpen);
        if (!match) return;
        if (match.type === "dest") openDestinationModal(match.data);
        else openDealModal(match.data);
      });
    });
  }

  function openQuickSearchModal() {
    openModal(`
      <span class="modal-tag">Quick Search</span>
      <h2 class="modal-title" id="modalTitle">Find Your Next Adventure</h2>
      <div class="form-group" style="margin-bottom:14px;">
        <input type="text" id="quickSearchInput" placeholder="Type a destination (e.g. Paris, Maldives, Japan)..." autofocus />
      </div>
      <div class="saved-list" id="quickSearchResults"></div>
    `);

    const input = document.getElementById("quickSearchInput");
    const resultsBox = document.getElementById("quickSearchResults");

    function renderQuickResults(query) {
      const q = query.trim().toLowerCase();
      const combined = [
        ...destinationsData.map((d) => ({
          id: d.id,
          title: d.name,
          meta: `Starting from $${d.price} • ${d.rating} ★`,
          searchKeys: `${d.name} ${d.region} ${d.country}`.toLowerCase(),
          image: d.image,
          type: "dest",
          data: d
        })),
        ...dealsData.map((d) => ({
          id: d.id,
          title: d.title,
          meta: `${d.duration} • Deal $${d.newPrice}`,
          searchKeys: `${d.title} ${d.badge}`.toLowerCase(),
          image: d.image,
          type: "deal",
          data: d
        }))
      ];

      const matches = combined.filter((item) => item.searchKeys.includes(q));

      if (matches.length === 0) {
        resultsBox.innerHTML = `<p style="font-size:0.86rem;color:#5A6782;">No matching trips found. Try Paris, Bali, Greece, Thailand, or Japan.</p>`;
        return;
      }

      resultsBox.innerHTML = matches
        .slice(0, 6)
        .map(
          (item) => `
          <div class="saved-item">
            <img src="${item.image}" alt="${escapeHtml(item.title)}" />
            <div class="saved-item-info">
              <h4>${escapeHtml(item.title)}</h4>
              <p>${escapeHtml(item.meta)}</p>
            </div>
            <button type="button" class="btn btn-primary" data-qs-id="${item.id}" style="padding:7px 14px;font-size:0.78rem;">Explore</button>
          </div>
        `
        )
        .join("");

      resultsBox.querySelectorAll("[data-qs-id]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const match = combined.find((item) => item.id === btn.dataset.qsId);
          if (!match) return;
          if (match.type === "dest") openDestinationModal(match.data);
          else openDealModal(match.data);
        });
      });
    }

    renderQuickResults("");
    input.focus();
    input.addEventListener("input", () => renderQuickResults(input.value));
  }

  function openAccountModal() {
    openModal(`
      <span class="modal-tag">Travelora Club</span>
      <h2 class="modal-title" id="modalTitle">Sign In to Your Account</h2>
      <p class="modal-subtitle">Access saved itineraries, manage free cancellations, and unlock member-only rates.</p>
      <form class="modal-form" id="accountLoginForm">
        <div class="form-group">
          <label for="accEmail">Email Address</label>
          <input type="email" id="accEmail" placeholder="traveler@travelora.com" required />
        </div>
        <div class="form-group">
          <label for="accPassword">Password</label>
          <input type="password" id="accPassword" placeholder="Enter your password" required />
        </div>
        <button type="submit" class="btn btn-primary btn-full">Sign In</button>
      </form>
    `);

    document.getElementById("accountLoginForm").addEventListener("submit", (e) => {
      e.preventDefault();
      const email = document.getElementById("accEmail").value.trim();
      closeModal();
      showToast(`Signed in as ${email}. Welcome back!`, "success");
    });
  }

  const infoPages = {
    about: {
      tag: "Our Story",
      title: "About Travelora",
      body: "Founded with a simple mission — Explore More, Worry Less — Travelora connects over 250,000+ happy travelers each year to handpicked boutique stays, seamless flights, and unforgettable guided journeys across 65+ countries."
    },
    blog: {
      tag: "Travel Journal",
      title: "Latest Travel Guides & Tips",
      body: "1) 7 Hidden Lagoons to Sail in Krabi Before Sunset &bull; 2) How to Ride Switzerland's Scenic Alpine Trains Like a Pro &bull; 3) Best Months to Spot Cherry Blossoms Around Mount Fuji."
    },
    careers: {
      tag: "Join Our Team",
      title: "Careers at Travelora",
      body: "We're hiring Travel Concierges, Frontend Engineers, and Destination Curators in New York, London, and remote hubs worldwide. Enjoy annual travel stipends and flexible remote work!"
    },
    press: {
      tag: "Media Center",
      title: "Press & Recognition",
      body: "Named 'Best Online Travel Concierge 2026' for transparent pricing, instant booking flexibility, and 24/7 human customer support."
    },
    contact: {
      tag: "Get in Touch",
      title: "24/7 Traveler Support",
      body: "Reach our travel specialists anytime at +1 (800) 123-4567 or info@travelora.com, or visit our flagship lounge at 123 Travelora Street, New York, USA."
    },
    faqs: {
      tag: "Help Center",
      title: "Frequently Asked Questions",
      body: "All flexible bookings include free cancellation up to 48 hours prior to departure, instant e-ticket delivery, and our Best Price Guarantee match."
    },
    help: {
      tag: "Booking Assistance",
      title: "Booking Help",
      body: "Need to adjust passenger details, add baggage, or modify hotel check-in dates? Use your TRV booking reference or contact our 24/7 support desk."
    },
    returns: {
      tag: "Refund Policy",
      title: "Cancellations & Returns",
      body: "Eligible bookings cancelled within the free-cancellation window receive a 100% refund back to your original payment method within 3–5 business days."
    },
    privacy: {
      tag: "Trust & Safety",
      title: "Privacy Policy",
      body: "Travelora encrypts all personal and payment data using industry-standard TLS security and never sells traveler information to third-party brokers."
    },
    terms: {
      tag: "Legal",
      title: "Terms & Conditions",
      body: "By booking with Travelora, travelers agree to standard airline/hotel supplier conditions, transparent fare disclosures, and flexible rebooking protections."
    }
  };

  /* ------------------------------------------------------------------------
     12. WIRE REMAINING BUTTONS & SCROLL REVEAL
     ------------------------------------------------------------------------ */
  document.getElementById("heroExploreBtn").addEventListener("click", () => {
    document.getElementById("destinations").scrollIntoView({ behavior: "smooth" });
  });

  document.getElementById("heroPackagesBtn").addEventListener("click", () => {
    document.getElementById("packages").scrollIntoView({ behavior: "smooth" });
  });

  document.getElementById("promoOfferCard").addEventListener("click", () => {
    state.promoApplied = true;
    showToast("30% OFF promo code TRAVEL30 activated!", "success");
    openBookingModal("Paris, France", 499);
  });

  document.getElementById("promoOfferCard").addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      document.getElementById("promoOfferCard").click();
    }
  });

  document.getElementById("navBookBtn").addEventListener("click", () => openBookingModal());
  document.getElementById("mobileBookBtn").addEventListener("click", () => {
    closeMobileMenu();
    openBookingModal();
  });
  document.getElementById("navSearchBtn").addEventListener("click", openQuickSearchModal);
  document.getElementById("navFavoritesBtn").addEventListener("click", openFavoritesModal);
  document.getElementById("navAccountBtn").addEventListener("click", openAccountModal);

  // Info modal links (Blog, About Us, Footer Company & Support links)
  document.querySelectorAll("[data-modal-info]").forEach((el) => {
    el.addEventListener("click", (e) => {
      e.preventDefault();
      closeMobileMenu();
      const info = infoPages[el.dataset.modalInfo];
      if (!info) return;
      openModal(`
        <span class="modal-tag">${info.tag}</span>
        <h2 class="modal-title" id="modalTitle">${info.title}</h2>
        <p class="modal-subtitle" style="line-height:1.7;">${info.body}</p>
        <button type="button" class="btn btn-primary" id="closeInfoBtn">Got It</button>
      `);
      document.getElementById("closeInfoBtn").addEventListener("click", closeModal);
    });
  });

  // Footer region filter links
  document.querySelectorAll("[data-region-filter]").forEach((el) => {
    el.addEventListener("click", (e) => {
      e.preventDefault();
      const region = el.dataset.regionFilter;
      document.getElementById("destinations").scrollIntoView({ behavior: "smooth" });
      const matching = destinationsData.filter((d) => d.region === region);
      if (matching.length > 0) {
        state.destExpanded = true;
        viewAllDestBtn.innerHTML = '<span>Show All Destinations</span> <i class="fa-solid fa-rotate-left"></i>';
        renderDestinations(region);
        showToast(`Showing curated ${region} destinations.`, "info");
      } else {
        showToast(`New ${region} packages launching soon! Explore our featured spots above.`, "info");
      }
    });
  });

  // Social icons
  document.querySelectorAll(".social-btn").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      showToast(`Opening Travelora on ${btn.dataset.social}...`, "info");
    });
  });

  // Responsive re-render on resize
  let resizeTimer;
  window.addEventListener("resize", () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
      if (!state.destExpanded) renderDestinations();
      renderTestimonials();
    }, 150);
  });

  // Scroll reveal observer
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("revealed");
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1 }
  );

  document.querySelectorAll(".reveal-up").forEach((el) => revealObserver.observe(el));

  /* ------------------------------------------------------------------------
     13. INITIALIZE PAGE
     ------------------------------------------------------------------------ */
  renderBookingFields(state.activeTab);
  renderDestinations();
  renderDeals();
  renderTestimonials();
  updateFavoritesBadge();
});
