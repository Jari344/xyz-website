/* ==========================================================================
   EMBER & OLIVE — Interactive Website Logic (Vanilla ES6+)
   Zero dependencies, zero build step. Edit RESTAURANT_CONFIG & MENU_ITEMS
   below to customize this site for your own restaurant.
   ========================================================================== */

(() => {
  "use strict";

  /* ------------------------------------------------------------------------
     1. RESTAURANT CONFIGURATION (Edit here to customize your brand)
     ------------------------------------------------------------------------ */
  const RESTAURANT_CONFIG = {
    name: "Ember & Olive",
    subtitle: "Wood-Fired Kitchen",
    phone: "(503) 555-0194",
    email: "hello@emberandolive.com",
    address: "418 Mercer Street, Portland, OR 97209",
    shortAddress: "418 Mercer St, Pearl District",
    taxRate: 0.085,
    // 0 = Sunday, 1 = Monday, ... 6 = Saturday. Times in 24h decimal hours.
    hours: [
      { day: 1, label: "Monday", open: null, close: null, text: "Closed" },
      { day: 2, label: "Tuesday", open: 11.5, close: 22.0, text: "11:30 AM – 10:00 PM" },
      { day: 3, label: "Wednesday", open: 11.5, close: 22.0, text: "11:30 AM – 10:00 PM" },
      { day: 4, label: "Thursday", open: 11.5, close: 22.0, text: "11:30 AM – 10:00 PM" },
      { day: 5, label: "Friday", open: 11.5, close: 23.0, text: "11:30 AM – 11:00 PM" },
      { day: 6, label: "Saturday", open: 11.5, close: 23.0, text: "11:30 AM – 11:00 PM" },
      { day: 0, label: "Sunday", open: 11.0, close: 21.5, text: "11:00 AM – 9:30 PM" }
    ]
  };

  /* ------------------------------------------------------------------------
     2. MENU ITEMS DATA
     ------------------------------------------------------------------------ */
  const MENU_ITEMS = [
    {
      id: "heirloom-burrata",
      name: "Heirloom Tomato & Burrata",
      category: "starters",
      price: 16,
      image: "assets/dish-burrata.jpg",
      badge: "Chef's Pick",
      diet: ["chef", "veg"],
      description:
        "Creamy torn burrata over vine-ripened heirloom tomatoes, cold-pressed basil oil, aged balsamic, and charred sourdough.",
      ingredients: "Artisan burrata, striped heirloom tomatoes, Genovese basil oil, 12-year balsamic, Maldon sea salt, country sourdough.",
      allergens: "Dairy, Wheat",
      pairing: "Crisp Vermentino or Sicilian Grillo"
    },
    {
      id: "hearth-sourdough",
      name: "Wood-Fired Sourdough & Butter",
      category: "starters",
      price: 11,
      image: "assets/gallery-table.jpg",
      badge: "",
      diet: ["veg"],
      description:
        "48-hour fermented house loaf blistered over oak embers with whipped thyme-honey butter and warm marinated olives.",
      ingredients: "Organic red fife & white flour, sea salt, cultured pasture butter, wildflower honey, Castelvetrano olives.",
      allergens: "Wheat, Dairy",
      pairing: "Brut Nature Pet-Nat"
    },
    {
      id: "mushroom-flatbread",
      name: "Wild Mushroom Flatbread",
      category: "wood-fired",
      price: 22,
      image: "assets/dish-pizza.jpg",
      badge: "Chef's Pick",
      diet: ["chef", "veg"],
      description:
        "Blistered sourdough crust topped with roasted chanterelles, fresh fior di latte, caramelized shallots, thyme, and chili honey.",
      ingredients: "48h sourdough dough, chanterelle & cremini mushrooms, fior di latte, burrata, thyme, Aleppo chili blossom honey.",
      allergens: "Wheat, Dairy",
      pairing: "Lightly chilled Gamay or Pinot Noir"
    },
    {
      id: "margherita-ember",
      name: "Ember Margherita",
      category: "wood-fired",
      price: 19,
      image: "assets/dish-pizza.jpg",
      badge: "House Classic",
      diet: ["veg"],
      description:
        "Crushed San Marzano tomatoes, torn buffalo mozzarella, sweet basil leaves, and peppery early-harvest olive oil.",
      ingredients: "San Marzano DOP tomatoes, buffalo mozzarella, fresh basil, extra-virgin olive oil, flaky sea salt.",
      allergens: "Wheat, Dairy",
      pairing: "Dry Lambrusco or Barbera d'Alba"
    },
    {
      id: "truffle-tagliatelle",
      name: "Black Truffle Tagliatelle",
      category: "mains",
      price: 29,
      image: "assets/dish-pasta.jpg",
      badge: "Signature",
      diet: ["chef", "veg"],
      description:
        "Hand-rolled egg ribbon pasta glossy with brown butter emulsion, shaved black truffle, fresh thyme, and 24-month parmigiano.",
      ingredients: "Heirloom semolina, pasture-raised egg yolks, cultured butter, black autumn truffle, Parmigiano-Reggiano.",
      allergens: "Wheat, Eggs, Dairy",
      pairing: "Aged Barolo or oaked Chardonnay"
    },
    {
      id: "grilled-ribeye",
      name: "Wood-Grilled Prime Ribeye",
      category: "mains",
      price: 46,
      image: "assets/dish-steak.jpg",
      badge: "Chef's Pick",
      diet: ["chef", "gf"],
      description:
        "12 oz dry-aged ribeye seared over white oak embers with rosemary chimichurri, confit garlic, and blistered vine tomatoes.",
      ingredients: "Dry-aged prime ribeye, rosemary, flat-leaf parsley, garlic confit, cherry tomatoes, Maldon sea salt.",
      allergens: "None",
      pairing: "Cabernet Franc or Syrah"
    },
    {
      id: "cedar-salmon",
      name: "Wood-Fired Sea Bass",
      category: "mains",
      price: 34,
      image: "assets/dish-salmon.jpg",
      badge: "",
      diet: ["gf"],
      description:
        "Crispy-skin fillet glazed with lemon herb butter alongside charred tender broccolini, roasted fingerling potatoes, and grilled lemon.",
      ingredients: "Line-caught sea bass, Meyer lemon, dill, butter, broccolini, baby fingerling potatoes, sea salt.",
      allergens: "Fish, Dairy",
      pairing: "Mineral Chablis or dry Riesling"
    },
    {
      id: "sunday-harvest-board",
      name: "Seasonal Harvest Table Board",
      category: "starters",
      price: 24,
      image: "assets/gallery-table.jpg",
      badge: "For Sharing",
      diet: ["veg"],
      description:
        "Roasted honey carrots over whipped labneh, marinated olives, charred flatbread, pickled shallots, and herb dips.",
      ingredients: "Heirloom carrots, house labneh, coriander seed, green olives, seasonal crudités, sourdough.",
      allergens: "Dairy, Wheat (optional GF)",
      pairing: "Skin-contact orange wine"
    },
    {
      id: "basque-cheesecake",
      name: "Burnt Basque Cheesecake",
      category: "desserts",
      price: 14,
      image: "assets/dish-dessert.jpg",
      badge: "Chef's Pick",
      diet: ["chef", "veg", "gf"],
      description:
        "Deeply caramelized crust with a silky custard center, honeyed roasted black figs, whipped mascarpone, and pistachio crumble.",
      ingredients: "Cream cheese, mascarpone, vanilla bean, black mission figs, wildflower honey, toasted pistachios.",
      allergens: "Dairy, Eggs, Tree Nuts",
      pairing: "Late-harvest Moscato or espresso"
    },
    {
      id: "hearth-espresso-affogato",
      name: "Espresso & Olive Oil Affogato",
      category: "desserts",
      price: 11,
      image: "assets/dish-dessert.jpg",
      badge: "",
      diet: ["veg", "gf"],
      description:
        "Velvety fior di latte gelato drowned in freshly pulled single-origin espresso with a whisper of citrus olive oil.",
      ingredients: "Artisan gelato, double espresso, blood-orange olive oil, flaky salt.",
      allergens: "Dairy",
      pairing: "Amaro Montenegro"
    },
    {
      id: "smoked-negroni",
      name: "Smoked Rosemary Negroni",
      category: "drinks",
      price: 16,
      image: "assets/gallery-cocktail.jpg",
      badge: "House Cocktail",
      diet: ["chef", "gf", "veg"],
      description:
        "Small-batch gin, charred blood orange, sweet vermouth, and bitter aperitivo kissed with torched rosemary smoke.",
      ingredients: "Botanical gin, Campari, Torino sweet vermouth, blood orange peel, fresh rosemary sprig.",
      allergens: "None (contains alcohol)",
      pairing: "Served over hand-carved crystal ice"
    },
    {
      id: "citrus-spritz-zero",
      name: "Charred Citrus Zero-Proof Spritz",
      category: "drinks",
      price: 11,
      image: "assets/gallery-cocktail.jpg",
      badge: "Zero-Proof",
      diet: ["veg", "gf"],
      description:
        "Pressed ruby grapefruit, roasted rosemary syrup, bitter botanical aperitif, and sparkling mineral water.",
      ingredients: "Fresh grapefruit, rosemary syrup, non-alcoholic aperitif, soda water, dehydrated citrus.",
      allergens: "None",
      pairing: "Refreshing pre-dinner aperitif"
    }
  ];

  /* ------------------------------------------------------------------------
     3. GALLERY & REVIEWS DATA
     ------------------------------------------------------------------------ */
  const GALLERY_ITEMS = [
    {
      src: "assets/hero-dining.jpg",
      title: "Candlelit Main Dining Room",
      category: "atmosphere",
      span: "is-wide is-tall"
    },
    {
      src: "assets/dish-pizza.jpg",
      title: "Wild Mushroom Sourdough Flatbread",
      category: "food",
      span: ""
    },
    {
      src: "assets/gallery-cocktail.jpg",
      title: "Smoked Rosemary Negroni",
      category: "drinks",
      span: "is-tall"
    },
    {
      src: "assets/dish-pasta.jpg",
      title: "Hand-Rolled Black Truffle Tagliatelle",
      category: "food",
      span: ""
    },
    {
      src: "assets/about-kitchen.jpg",
      title: "Evening Service at the Hearth",
      category: "atmosphere",
      span: "is-tall"
    },
    {
      src: "assets/dish-steak.jpg",
      title: "Wood-Grilled Ribeye & Chimichurri",
      category: "food",
      span: "is-wide"
    },
    {
      src: "assets/gallery-table.jpg",
      title: "Sunday Family-Style Feast",
      category: "atmosphere",
      span: "is-wide"
    },
    {
      src: "assets/dish-burrata.jpg",
      title: "Heirloom Tomato & Torn Burrata",
      category: "food",
      span: ""
    },
    {
      src: "assets/dish-salmon.jpg",
      title: "Wood-Fired Sea Bass & Greens",
      category: "food",
      span: ""
    },
    {
      src: "assets/dish-dessert.jpg",
      title: "Burnt Basque Cheesecake & Figs",
      category: "food",
      span: ""
    }
  ];

  const REVIEWS = [
    {
      stars: 5,
      quote:
        "The truffle tagliatelle and wild mushroom flatbread tasted like a quiet evening in northern Italy. Warmest service we've had all year.",
      author: "Maya Lin",
      meta: "Visited for Anniversary Dinner",
      source: "Google"
    },
    {
      stars: 5,
      quote:
        "You can smell the white oak hearth the moment you step off Mercer Street. Don't skip the burnt Basque cheesecake with roasted figs.",
      author: "Daniel Brooks",
      meta: "Pearl District Regular",
      source: "OpenTable"
    },
    {
      stars: 5,
      quote:
        "Booked the Conservatory for my sister's 30th. Every dish arrived steaming hot, family-style, paired with wines we'd never tried and loved.",
      author: "Priya Nair",
      meta: "Private Dining Guest",
      source: "Yelp"
    }
  ];

  const TIME_SLOTS = [
    "12:00 PM", "12:30 PM", "1:00 PM", "5:30 PM",
    "6:00 PM", "6:30 PM", "7:00 PM", "7:30 PM",
    "8:00 PM", "8:30 PM", "9:00 PM", "9:30 PM"
  ];

  /* ------------------------------------------------------------------------
     4. APPLICATION STATE
     ------------------------------------------------------------------------ */
  const state = {
    category: "all",
    diet: new Set(),
    search: "",
    view: "grid",
    galleryFilter: "all",
    lightboxIndex: 0,
    visibleGallery: [],
    bag: loadJSON("eo_bag_v1", []),
    savedBooking: loadJSON("eo_booking_v1", null),
    lastFocused: null
  };

  /* ------------------------------------------------------------------------
     5. UTILITIES
     ------------------------------------------------------------------------ */
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  function loadJSON(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }

  function saveJSON(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      /* ignore storage quota or privacy mode errors */
    }
  }

  function formatMoney(num) {
    return `$${Number(num).toFixed(2)}`;
  }

  function escapeHTML(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function todayISO() {
    const d = new Date();
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, "0");
    const day = String(d.getDate()).padStart(2, "0");
    return `${y}-${m}-${day}`;
  }

  function showToast(message) {
    const region = $("#toast-region");
    if (!region) return;
    const el = document.createElement("div");
    el.className = "toast";
    el.textContent = message;
    region.appendChild(el);
    window.setTimeout(() => {
      el.classList.add("is-leaving");
      window.setTimeout(() => el.remove(), 260);
    }, 2800);
  }

  function setBodyScrollLock(locked) {
    document.body.classList.toggle("no-scroll", locked);
  }

  /* Handle image fallback gracefully if an asset isn't present */
  function attachImageFallback(img, fallbackSrc = "assets/hero-dining.jpg") {
    img.addEventListener(
      "error",
      () => {
        if (img.dataset.fallbackApplied) return;
        img.dataset.fallbackApplied = "1";
        img.src = fallbackSrc;
      },
      { once: true }
    );
  }

  /* ------------------------------------------------------------------------
     6. BRAND SYNC & LIVE OPEN/CLOSED HOURS
     ------------------------------------------------------------------------ */
  function initBrandAndHours() {
    $$("[data-brand]").forEach((el) => {
      const key = el.dataset.brand;
      if (RESTAURANT_CONFIG[key]) {
        el.textContent = RESTAURANT_CONFIG[key];
      }
    });

    const yearEl = $("#current-year");
    if (yearEl) yearEl.textContent = String(new Date().getFullYear());

    const now = new Date();
    const todayNum = now.getDay();
    const decimalHour = now.getHours() + now.getMinutes() / 60;
    const todaySchedule = RESTAURANT_CONFIG.hours.find((h) => h.day === todayNum);

    const isOpen =
      todaySchedule &&
      todaySchedule.open !== null &&
      decimalHour >= todaySchedule.open &&
      decimalHour < todaySchedule.close;

    const shortLabel = isOpen
      ? `Open · Until ${todaySchedule.text.split("–")[1].trim()}`
      : todaySchedule && todaySchedule.open !== null && decimalHour < todaySchedule.open
      ? `Closed · Opens ${todaySchedule.text.split("–")[0].trim()}`
      : "Closed Today";

    ["#header-status", "#hours-live-badge"].forEach((sel) => {
      const pill = $(sel);
      if (!pill) return;
      pill.classList.toggle("is-closed", !isOpen);
      const lbl = $(".status-label", pill);
      if (lbl) lbl.textContent = shortLabel;
    });

    const mobileStatus = $("#mobile-status");
    if (mobileStatus && todaySchedule) {
      mobileStatus.textContent = `${isOpen ? "Open Now" : "Currently Closed"} · Today: ${todaySchedule.text}`;
    }

    const heroHours = $("#hero-today-hours");
    if (heroHours && todaySchedule) {
      heroHours.textContent = todaySchedule.text;
    }

    const hoursList = $("#hours-list");
    if (hoursList) {
      hoursList.innerHTML = RESTAURANT_CONFIG.hours
        .map(
          (item) => `
          <li class="${item.day === todayNum ? "is-today" : ""}">
            <span>${escapeHTML(item.label)}</span>
            <span>${escapeHTML(item.text)}</span>
          </li>`
        )
        .join("");
    }
  }

  /* ------------------------------------------------------------------------
     7. HEADER, MOBILE DRAWER, HERO PARALLAX & SCROLL REVEAL
     ------------------------------------------------------------------------ */
  function initNavigationAndScroll() {
    const header = $("#site-header");
    const heroImg = $("#hero-img");

    const onScroll = () => {
      const y = window.scrollY;
      if (header) header.classList.toggle("is-scrolled", y > 48);
      if (heroImg && y < window.innerHeight * 1.1) {
        heroImg.style.transform = `scale(1.03) translate3d(0, ${y * 0.14}px, 0)`;
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    // Mobile drawer
    const drawer = $("#mobile-drawer");
    const backdrop = $("#mobile-backdrop");
    const toggleBtn = $("#mobile-menu-toggle");
    const closeBtn = $("#mobile-menu-close");

    const openDrawer = () => {
      state.lastFocused = document.activeElement;
      drawer.classList.add("is-open");
      drawer.setAttribute("aria-hidden", "false");
      backdrop.hidden = false;
      toggleBtn.setAttribute("aria-expanded", "true");
      setBodyScrollLock(true);
      closeBtn.focus();
    };

    const closeDrawer = () => {
      drawer.classList.remove("is-open");
      drawer.setAttribute("aria-hidden", "true");
      backdrop.hidden = true;
      toggleBtn.setAttribute("aria-expanded", "false");
      setBodyScrollLock(false);
      if (state.lastFocused) state.lastFocused.focus();
    };

    toggleBtn?.addEventListener("click", openDrawer);
    closeBtn?.addEventListener("click", closeDrawer);
    backdrop?.addEventListener("click", closeDrawer);
    $$(".mobile-nav-links a", drawer).forEach((a) => a.addEventListener("click", closeDrawer));
    $$("[data-open-reserve]", drawer).forEach((b) => b.addEventListener("click", closeDrawer));

    $("#back-to-top")?.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });

    // Scroll reveal observer
    const reveals = $$(".reveal");
    if ("IntersectionObserver" in window) {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.12, rootMargin: "0px 0px -36px 0px" }
      );
      reveals.forEach((el) => observer.observe(el));
    } else {
      reveals.forEach((el) => el.classList.add("is-visible"));
    }
  }

  /* ------------------------------------------------------------------------
     8. ABOUT SECTION TABS
     ------------------------------------------------------------------------ */
  function initAboutTabs() {
    const tabs = $$("[data-story-tab]");
    tabs.forEach((tab) => {
      tab.addEventListener("click", () => {
        const key = tab.dataset.storyTab;
        tabs.forEach((t) => {
          const active = t === tab;
          t.classList.toggle("is-active", active);
          t.setAttribute("aria-selected", String(active));
        });
        $$(".story-panel").forEach((panel) => {
          const match = panel.id === `panel-${key}`;
          panel.hidden = !match;
          panel.classList.toggle("is-active", match);
        });
      });
    });
  }

  /* ------------------------------------------------------------------------
     9. INTERACTIVE MENU RENDERING & FILTERING
     ------------------------------------------------------------------------ */
  function getFilteredMenu() {
    const q = state.search.trim().toLowerCase();
    return MENU_ITEMS.filter((item) => {
      if (state.category !== "all" && item.category !== state.category) return false;
      for (const flag of state.diet) {
        if (!item.diet.includes(flag)) return false;
      }
      if (q) {
        const hay = `${item.name} ${item.description} ${item.ingredients} ${item.category}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }

  function renderTags(dietArr) {
    const map = {
      veg: { label: "Veg", cls: "tag-veg" },
      gf: { label: "GF", cls: "tag-gf" }
    };
    return dietArr
      .filter((d) => map[d])
      .map((d) => `<span class="tag ${map[d].cls}">${map[d].label}</span>`)
      .join("");
  }

  function renderMenu() {
    const grid = $("#menu-grid");
    const empty = $("#menu-empty");
    const meta = $("#menu-result-meta");
    if (!grid) return;

    const list = getFilteredMenu();
    grid.classList.toggle("is-list", state.view === "list");

    if (meta) {
      meta.textContent = `Showing ${list.length} of ${MENU_ITEMS.length} dishes`;
    }

    if (list.length === 0) {
      grid.innerHTML = "";
      empty.hidden = false;
      return;
    }

    empty.hidden = true;
    grid.innerHTML = list
      .map(
        (item) => `
      <article class="menu-card">
        <button type="button" class="menu-card-media" data-open-dish="${escapeHTML(item.id)}" aria-label="View details for ${escapeHTML(item.name)}">
          <img src="${escapeHTML(item.image)}" alt="${escapeHTML(item.name)}" loading="lazy" decoding="async" />
          ${item.badge ? `<span class="menu-card-badge">${escapeHTML(item.badge)}</span>` : ""}
        </button>
        <div class="menu-card-body">
          <div class="menu-card-top">
            <button type="button" class="menu-card-title" data-open-dish="${escapeHTML(item.id)}">${escapeHTML(item.name)}</button>
            <span class="menu-card-price">${formatMoney(item.price)}</span>
          </div>
          <p class="menu-card-desc">${escapeHTML(item.description)}</p>
          <div class="menu-card-foot">
            <div class="tag-row">${renderTags(item.diet)}</div>
            <button type="button" class="add-btn" data-add-bag="${escapeHTML(item.id)}" aria-label="Add ${escapeHTML(item.name)} to pickup order">
              + Add
            </button>
          </div>
        </div>
      </article>`
      )
      .join("");

    $$("img", grid).forEach((img) => attachImageFallback(img));
  }

  function initMenuControls() {
    // Category tabs
    $$(".cat-tab").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.category = btn.dataset.category;
        $$(".cat-tab").forEach((b) => {
          const active = b === btn;
          b.classList.toggle("is-active", active);
          b.setAttribute("aria-selected", String(active));
        });
        renderMenu();
      });
    });

    // Dietary chips
    $$(".dietary-filters .chip").forEach((chip) => {
      chip.addEventListener("click", () => {
        const key = chip.dataset.diet;
        if (state.diet.has(key)) {
          state.diet.delete(key);
          chip.classList.remove("is-active");
          chip.setAttribute("aria-pressed", "false");
        } else {
          state.diet.add(key);
          chip.classList.add("is-active");
          chip.setAttribute("aria-pressed", "true");
        }
        renderMenu();
      });
    });

    // Search input (light debounce)
    const searchInput = $("#menu-search");
    let timer = null;
    searchInput?.addEventListener("input", () => {
      window.clearTimeout(timer);
      timer = window.setTimeout(() => {
        state.search = searchInput.value;
        renderMenu();
      }, 120);
    });

    // View toggle
    $$(".view-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.view = btn.dataset.view;
        $$(".view-btn").forEach((b) => {
          const active = b === btn;
          b.classList.toggle("is-active", active);
          b.setAttribute("aria-pressed", String(active));
        });
        renderMenu();
      });
    });

    // Reset button
    $("#reset-menu-filters")?.addEventListener("click", () => {
      state.category = "all";
      state.diet.clear();
      state.search = "";
      if (searchInput) searchInput.value = "";
      $$(".cat-tab").forEach((b) => {
        const active = b.dataset.category === "all";
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-selected", String(active));
      });
      $$(".dietary-filters .chip").forEach((c) => {
        c.classList.remove("is-active");
        c.setAttribute("aria-pressed", "false");
      });
      renderMenu();
    });

    // Event delegation on menu grid
    $("#menu-grid")?.addEventListener("click", (e) => {
      const addBtn = e.target.closest("[data-add-bag]");
      if (addBtn) {
        addToBag(addBtn.dataset.addBag, 1);
        return;
      }
      const dishBtn = e.target.closest("[data-open-dish]");
      if (dishBtn) {
        openDishModal(dishBtn.dataset.openDish);
      }
    });

    renderMenu();
  }

  /* ------------------------------------------------------------------------
     10. DISH DETAIL MODAL
     ------------------------------------------------------------------------ */
  function openModal(id) {
    const modal = $(`#${id}`);
    if (!modal) return;
    state.lastFocused = document.activeElement;
    modal.hidden = false;
    setBodyScrollLock(true);
    const closeBtn = $(".modal-close", modal);
    closeBtn?.focus();
  }

  function closeModal(id) {
    const modal = $(`#${id}`);
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    if ($("#lightbox").hidden && !$("#bag-drawer").classList.contains("is-open")) {
      setBodyScrollLock(false);
    }
    if (state.lastFocused) state.lastFocused.focus();
  }

  function openDishModal(dishId) {
    const item = MENU_ITEMS.find((m) => m.id === dishId);
    if (!item) return;

    let qty = 1;
    const body = $("#dish-modal-body");
    body.innerHTML = `
      <div class="dish-detail-grid">
        <div class="dish-detail-media">
          <img src="${escapeHTML(item.image)}" alt="${escapeHTML(item.name)}" />
        </div>
        <div class="dish-detail-copy">
          ${item.badge ? `<span class="eyebrow" style="margin-bottom:6px">${escapeHTML(item.badge)}</span>` : ""}
          <h3 id="dish-modal-title">${escapeHTML(item.name)}</h3>
          <div class="dish-detail-price">${formatMoney(item.price)}</div>
          <p>${escapeHTML(item.description)}</p>
          <div class="dish-meta-box">
            <div><strong>Key Ingredients:</strong> <span>${escapeHTML(item.ingredients)}</span></div>
            <div><strong>Allergens:</strong> <span>${escapeHTML(item.allergens)}</span></div>
            <div><strong>Pairing Note:</strong> <span>${escapeHTML(item.pairing)}</span></div>
          </div>
          <div class="dish-detail-actions">
            <div class="stepper" style="width:124px;flex-shrink:0;">
              <button type="button" id="dish-qty-dec" aria-label="Decrease quantity">−</button>
              <span id="dish-qty-val">1</span>
              <button type="button" id="dish-qty-inc" aria-label="Increase quantity">+</button>
            </div>
            <button type="button" id="dish-add-confirm" class="btn btn-primary btn-full">
              Add to Order · ${formatMoney(item.price)}
            </button>
          </div>
        </div>
      </div>
    `;

    attachImageFallback($("img", body));
    const qtyVal = $("#dish-qty-val", body);
    const addBtn = $("#dish-add-confirm", body);

    const updateBtn = () => {
      qtyVal.textContent = String(qty);
      addBtn.textContent = `Add to Order · ${formatMoney(item.price * qty)}`;
    };

    $("#dish-qty-dec", body).addEventListener("click", () => {
      if (qty > 1) {
        qty -= 1;
        updateBtn();
      }
    });
    $("#dish-qty-inc", body).addEventListener("click", () => {
      if (qty < 12) {
        qty += 1;
        updateBtn();
      }
    });
    addBtn.addEventListener("click", () => {
      addToBag(item.id, qty);
      closeModal("dish-modal");
    });

    openModal("dish-modal");
  }

  /* ------------------------------------------------------------------------
     11. PICKUP ORDER BAG DRAWER (localStorage persisted)
     ------------------------------------------------------------------------ */
  function addToBag(dishId, qty = 1) {
    const item = MENU_ITEMS.find((m) => m.id === dishId);
    if (!item) return;
    const existing = state.bag.find((b) => b.id === dishId);
    if (existing) {
      existing.qty = Math.min(20, existing.qty + qty);
    } else {
      state.bag.push({ id: dishId, qty });
    }
    saveJSON("eo_bag_v1", state.bag);
    renderBag();
    showToast(`Added ${qty}× ${item.name} to your pickup bag`);
  }

  function updateBagQty(dishId, delta) {
    const idx = state.bag.findIndex((b) => b.id === dishId);
    if (idx === -1) return;
    state.bag[idx].qty += delta;
    if (state.bag[idx].qty <= 0) state.bag.splice(idx, 1);
    saveJSON("eo_bag_v1", state.bag);
    renderBag();
  }

  function renderBag() {
    const countBadge = $("#bag-count");
    const container = $("#bag-items");
    const footer = $("#bag-footer");

    const totalCount = state.bag.reduce((sum, entry) => sum + entry.qty, 0);
    if (countBadge) {
      countBadge.textContent = String(totalCount);
      countBadge.hidden = totalCount === 0;
    }

    if (!container || !footer) return;

    if (state.bag.length === 0) {
      container.innerHTML = `
        <div class="bag-empty">
          <h4>Your bag is empty</h4>
          <p>Browse our seasonal menu and add wood-fired dishes, pasta, or drinks for pickup.</p>
          <a href="#menu" class="btn btn-outline btn-sm" id="bag-browse-link">Browse Menu</a>
        </div>`;
      $("#bag-browse-link")?.addEventListener("click", closeBagDrawer);
      footer.hidden = true;
      return;
    }

    let subtotal = 0;
    container.innerHTML = state.bag
      .map((entry) => {
        const item = MENU_ITEMS.find((m) => m.id === entry.id);
        if (!item) return "";
        subtotal += item.price * entry.qty;
        return `
        <div class="bag-item">
          <img src="${escapeHTML(item.image)}" alt="${escapeHTML(item.name)}" />
          <div>
            <strong>${escapeHTML(item.name)}</strong>
            <span class="bag-item-price">${formatMoney(item.price * entry.qty)}</span>
            <div class="bag-qty">
              <button type="button" data-bag-dec="${escapeHTML(item.id)}" aria-label="Decrease quantity of ${escapeHTML(item.name)}">−</button>
              <span>${entry.qty}</span>
              <button type="button" data-bag-inc="${escapeHTML(item.id)}" aria-label="Increase quantity of ${escapeHTML(item.name)}">+</button>
            </div>
          </div>
          <button type="button" class="bag-remove" data-bag-remove="${escapeHTML(item.id)}" aria-label="Remove ${escapeHTML(item.name)}">&times;</button>
        </div>`;
      })
      .join("");

    $$("img", container).forEach((img) => attachImageFallback(img));

    const tax = subtotal * RESTAURANT_CONFIG.taxRate;
    const total = subtotal + tax;
    $("#bag-subtotal").textContent = formatMoney(subtotal);
    $("#bag-tax").textContent = formatMoney(tax);
    $("#bag-total").textContent = formatMoney(total);
    footer.hidden = false;
  }

  function openBagDrawer() {
    state.lastFocused = document.activeElement;
    $("#bag-drawer").classList.add("is-open");
    $("#bag-drawer").setAttribute("aria-hidden", "false");
    $("#bag-backdrop").hidden = false;
    setBodyScrollLock(true);
    $("#close-bag-btn").focus();
  }

  function closeBagDrawer() {
    $("#bag-drawer").classList.remove("is-open");
    $("#bag-drawer").setAttribute("aria-hidden", "true");
    $("#bag-backdrop").hidden = true;
    setBodyScrollLock(false);
    if (state.lastFocused) state.lastFocused.focus();
  }

  function initBagDrawer() {
    $("#open-bag-btn")?.addEventListener("click", openBagDrawer);
    $("#close-bag-btn")?.addEventListener("click", closeBagDrawer);
    $("#bag-backdrop")?.addEventListener("click", closeBagDrawer);

    $("#bag-items")?.addEventListener("click", (e) => {
      const dec = e.target.closest("[data-bag-dec]");
      if (dec) return updateBagQty(dec.dataset.bagDec, -1);
      const inc = e.target.closest("[data-bag-inc]");
      if (inc) return updateBagQty(inc.dataset.bagInc, 1);
      const rem = e.target.closest("[data-bag-remove]");
      if (rem) {
        state.bag = state.bag.filter((b) => b.id !== rem.dataset.bagRemove);
        saveJSON("eo_bag_v1", state.bag);
        renderBag();
      }
    });

    $("#clear-bag-btn")?.addEventListener("click", () => {
      state.bag = [];
      saveJSON("eo_bag_v1", state.bag);
      renderBag();
      showToast("Pickup bag cleared");
    });

    $("#checkout-btn")?.addEventListener("click", () => {
      const windowChoice = $("#pickup-time-select")?.value || "ASAP";
      const orderNum = `PK-${Math.floor(1000 + Math.random() * 9000)}`;
      const total = $("#bag-total")?.textContent || "$0.00";
      state.bag = [];
      saveJSON("eo_bag_v1", state.bag);
      renderBag();
      closeBagDrawer();
      showToast(`Demo order ${orderNum} placed (${total}) · Pickup: ${windowChoice}`);
    });

    renderBag();
  }

  /* ------------------------------------------------------------------------
     12. PHOTO GALLERY & LIGHTBOX
     ------------------------------------------------------------------------ */
  function renderGallery() {
    const grid = $("#gallery-grid");
    if (!grid) return;

    state.visibleGallery = GALLERY_ITEMS.filter(
      (g) => state.galleryFilter === "all" || g.category === state.galleryFilter
    );

    grid.innerHTML = state.visibleGallery
      .map(
        (photo, idx) => `
      <button type="button" class="gallery-item ${state.galleryFilter === "all" ? photo.span : ""}" data-lightbox-idx="${idx}" aria-label="View photo: ${escapeHTML(photo.title)}">
        <img src="${escapeHTML(photo.src)}" alt="${escapeHTML(photo.title)}" loading="lazy" decoding="async" />
        <span class="gallery-caption">
          <strong>${escapeHTML(photo.title)}</strong>
          <span>${escapeHTML(photo.category)}</span>
        </span>
      </button>`
      )
      .join("");

    $$("img", grid).forEach((img) => attachImageFallback(img));
  }

  function openLightbox(index) {
    if (!state.visibleGallery.length) return;
    state.lightboxIndex = (index + state.visibleGallery.length) % state.visibleGallery.length;
    const photo = state.visibleGallery[state.lightboxIndex];
    const lb = $("#lightbox");
    const img = $("#lightbox-img");
    img.src = photo.src;
    img.alt = photo.title;
    attachImageFallback(img);
    $("#lightbox-caption").textContent = photo.title;
    $("#lightbox-counter").textContent = `${state.lightboxIndex + 1} / ${state.visibleGallery.length}`;
    if (lb.hidden) {
      state.lastFocused = document.activeElement;
      lb.hidden = false;
      setBodyScrollLock(true);
      $("#lightbox-next").focus();
    }
  }

  function closeLightbox() {
    const lb = $("#lightbox");
    if (lb.hidden) return;
    lb.hidden = true;
    setBodyScrollLock(false);
    if (state.lastFocused) state.lastFocused.focus();
  }

  function initGallery() {
    $$("[data-gallery-filter]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.galleryFilter = btn.dataset.galleryFilter;
        $$("[data-gallery-filter]").forEach((b) => {
          const active = b === btn;
          b.classList.toggle("is-active", active);
          b.setAttribute("aria-selected", String(active));
        });
        renderGallery();
      });
    });

    $("#gallery-grid")?.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-lightbox-idx]");
      if (btn) openLightbox(Number(btn.dataset.lightboxIdx));
    });

    $$("[data-close-lightbox]").forEach((el) => el.addEventListener("click", closeLightbox));
    $("#lightbox-prev")?.addEventListener("click", () => openLightbox(state.lightboxIndex - 1));
    $("#lightbox-next")?.addEventListener("click", () => openLightbox(state.lightboxIndex + 1));

    // Touch swipe support on mobile
    let touchStartX = 0;
    const lb = $("#lightbox");
    lb?.addEventListener(
      "touchstart",
      (e) => {
        touchStartX = e.changedTouches[0].clientX;
      },
      { passive: true }
    );
    lb?.addEventListener(
      "touchend",
      (e) => {
        const diff = e.changedTouches[0].clientX - touchStartX;
        if (Math.abs(diff) > 48) {
          openLightbox(state.lightboxIndex + (diff < 0 ? 1 : -1));
        }
      },
      { passive: true }
    );

    renderGallery();
  }

  /* ------------------------------------------------------------------------
     13. REVIEWS SECTION
     ------------------------------------------------------------------------ */
  function renderReviews() {
    const grid = $("#reviews-grid");
    if (!grid) return;
    grid.innerHTML = REVIEWS.map(
      (r) => `
      <article class="review-card">
        <div>
          <div class="review-stars" aria-label="${r.stars} out of 5 stars">${"★".repeat(r.stars)}</div>
          <p class="review-quote">“${escapeHTML(r.quote)}”</p>
        </div>
        <div class="review-author">
          <div>
            <strong>${escapeHTML(r.author)}</strong>
            <span>${escapeHTML(r.meta)}</span>
          </div>
          <span class="review-source">${escapeHTML(r.source)}</span>
        </div>
      </article>`
    ).join("");
  }

  /* ------------------------------------------------------------------------
     14. TABLE RESERVATIONS (Inline + Modal, localStorage persisted)
     ------------------------------------------------------------------------ */
  function buildReservationForm(formEl, prefix, defaultOccasion = "Dinner") {
    let guests = 2;
    let selectedTime = "7:00 PM";

    formEl.innerHTML = `
      <div class="form-grid">
        <div class="form-field">
          <label for="${prefix}-name">Full Name *</label>
          <input id="${prefix}-name" name="name" type="text" placeholder="Jordan Patel" required />
          <span class="field-error" data-err="name"></span>
        </div>
        <div class="form-field">
          <label for="${prefix}-phone">Phone Number *</label>
          <input id="${prefix}-phone" name="phone" type="tel" placeholder="(503) 555-0123" required />
          <span class="field-error" data-err="phone"></span>
        </div>
        <div class="form-field is-full">
          <label for="${prefix}-email">Email Address *</label>
          <input id="${prefix}-email" name="email" type="email" placeholder="jordan@example.com" required />
          <span class="field-error" data-err="email"></span>
        </div>
        <div class="form-field">
          <label for="${prefix}-date">Date *</label>
          <input id="${prefix}-date" name="date" type="date" min="${todayISO()}" value="${todayISO()}" required />
          <span class="field-error" data-err="date"></span>
        </div>
        <div class="form-field">
          <span class="field-label">Party Size</span>
          <div class="stepper">
            <button type="button" data-guest-dec aria-label="Fewer guests">−</button>
            <span data-guest-val>2 Guests</span>
            <button type="button" data-guest-inc aria-label="More guests">+</button>
          </div>
        </div>
        <div class="form-field is-full">
          <span class="field-label">Preferred Time</span>
          <div class="time-slots">
            ${TIME_SLOTS.map(
              (slot) =>
                `<button type="button" class="slot-btn ${slot === selectedTime ? "is-selected" : ""}" data-slot="${slot}">${slot}</button>`
            ).join("")}
          </div>
        </div>
        <div class="form-field">
          <label for="${prefix}-occasion">Occasion</label>
          <select id="${prefix}-occasion" name="occasion">
            ${["Dinner", "Date Night", "Birthday", "Anniversary", "Chef's Tasting", "Business Meal"]
              .map(
                (o) =>
                  `<option value="${o}" ${o === defaultOccasion ? "selected" : ""}>${o}</option>`
              )
              .join("")}
          </select>
        </div>
        <div class="form-field">
          <label for="${prefix}-seating">Seating Preference</label>
          <select id="${prefix}-seating" name="seating">
            <option value="Main Dining Room">Main Dining Room</option>
            <option value="Chef's Counter">Chef's Counter</option>
            <option value="Garden Patio">Garden Patio</option>
            <option value="Quiet Booth">Quiet Booth</option>
          </select>
        </div>
        <div class="form-field is-full">
          <label for="${prefix}-notes">Dietary Notes or Special Requests</label>
          <textarea id="${prefix}-notes" name="notes" rows="2" placeholder="Allergies, high chair, celebratory dessert note…"></textarea>
        </div>
        <div class="form-field is-full">
          <button type="submit" class="btn btn-primary btn-full btn-lg">Confirm Reservation</button>
        </div>
      </div>
    `;

    const guestVal = $("[data-guest-val]", formEl);
    const updateGuests = () => {
      guestVal.textContent = `${guests} ${guests === 1 ? "Guest" : "Guests"}`;
    };

    $("[data-guest-dec]", formEl).addEventListener("click", () => {
      if (guests > 1) {
        guests -= 1;
        updateGuests();
      }
    });
    $("[data-guest-inc]", formEl).addEventListener("click", () => {
      if (guests < 10) {
        guests += 1;
        updateGuests();
      }
    });

    $$("[data-slot]", formEl).forEach((btn) => {
      btn.addEventListener("click", () => {
        selectedTime = btn.dataset.slot;
        $$("[data-slot]", formEl).forEach((b) => b.classList.toggle("is-selected", b === btn));
      });
    });

    formEl.addEventListener("submit", (e) => {
      e.preventDefault();
      const nameInput = $(`#${prefix}-name`, formEl);
      const phoneInput = $(`#${prefix}-phone`, formEl);
      const emailInput = $(`#${prefix}-email`, formEl);
      const dateInput = $(`#${prefix}-date`, formEl);

      let valid = true;
      const setErr = (field, input, msg) => {
        const span = $(`[data-err="${field}"]`, formEl);
        if (span) span.textContent = msg;
        input?.classList.toggle("is-invalid", Boolean(msg));
        if (msg) valid = false;
      };

      setErr("name", nameInput, nameInput.value.trim().length < 2 ? "Please enter your name." : "");
      setErr(
        "phone",
        phoneInput,
        phoneInput.value.replace(/\D/g, "").length < 7 ? "Enter a valid phone number." : ""
      );
      setErr(
        "email",
        emailInput,
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailInput.value.trim())
          ? ""
          : "Enter a valid email address."
      );
      setErr("date", dateInput, dateInput.value ? "" : "Choose a date.");

      if (!valid) return;

      const booking = {
        ref: `EO-${Math.floor(1000 + Math.random() * 9000)}`,
        name: nameInput.value.trim(),
        phone: phoneInput.value.trim(),
        email: emailInput.value.trim(),
        date: dateInput.value,
        time: selectedTime,
        guests,
        occasion: $(`#${prefix}-occasion`, formEl).value,
        seating: $(`#${prefix}-seating`, formEl).value,
        notes: $(`#${prefix}-notes`, formEl).value.trim()
      };

      state.savedBooking = booking;
      saveJSON("eo_booking_v1", booking);
      renderSavedBookingBanner();
      showToast(`Table confirmed for ${booking.name} (${booking.ref})`);

      formEl.innerHTML = `
        <div class="booking-receipt">
          <div class="receipt-check" aria-hidden="true">✓</div>
          <h4>We'll see you soon, ${escapeHTML(booking.name.split(" ")[0])}!</h4>
          <p style="color:var(--ink-muted);font-size:.92rem;">A demo confirmation summary is saved in your browser.</p>
          <span class="receipt-ref">REF: ${escapeHTML(booking.ref)}</span>
          <div class="receipt-details">
            <div><span>Date</span><strong>${escapeHTML(booking.date)}</strong></div>
            <div><span>Time</span><strong>${escapeHTML(booking.time)}</strong></div>
            <div><span>Party</span><strong>${booking.guests} ${booking.guests === 1 ? "Guest" : "Guests"}</strong></div>
            <div><span>Seating</span><strong>${escapeHTML(booking.seating)}</strong></div>
            <div><span>Occasion</span><strong>${escapeHTML(booking.occasion)}</strong></div>
            <div><span>Email</span><strong>${escapeHTML(booking.email)}</strong></div>
          </div>
          <button type="button" class="btn btn-outline btn-sm" data-new-booking>Make Another Reservation</button>
        </div>
      `;

      $("[data-new-booking]", formEl)?.addEventListener("click", () => {
        buildReservationForm(formEl, prefix, "Dinner");
      });
    });
  }

  function renderSavedBookingBanner() {
    const banner = $("#saved-booking-banner");
    const summary = $("#saved-booking-summary");
    if (!banner || !summary) return;
    if (!state.savedBooking) {
      banner.hidden = true;
      return;
    }
    const b = state.savedBooking;
    summary.textContent = `${b.guests} guests · ${b.date} at ${b.time} (${b.ref})`;
    banner.hidden = false;
  }

  function initReservations() {
    const inlineForm = $("#inline-reserve-form");
    const modalForm = $("#modal-reserve-form");

    if (inlineForm) buildReservationForm(inlineForm, "inline", "Dinner");
    renderSavedBookingBanner();

    $("#cancel-saved-booking")?.addEventListener("click", () => {
      state.savedBooking = null;
      saveJSON("eo_booking_v1", null);
      renderSavedBookingBanner();
      showToast("Reservation cancelled");
    });

    $$("[data-open-reserve]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const occasion = btn.dataset.occasion || "Dinner";
        if (modalForm) buildReservationForm(modalForm, "modal", occasion);
        openModal("reserve-modal");
      });
    });

    $$("[data-close-modal]").forEach((el) => {
      el.addEventListener("click", () => closeModal(el.dataset.closeModal));
    });
  }

  /* ------------------------------------------------------------------------
     15. CLIPBOARD COPY, NEWSLETTER & GLOBAL KEYBOARD SHORTCUTS
     ------------------------------------------------------------------------ */
  function initExtras() {
    $("#copy-address-btn")?.addEventListener("click", async () => {
      const addr = RESTAURANT_CONFIG.address;
      try {
        if (navigator.clipboard && window.isSecureContext) {
          await navigator.clipboard.writeText(addr);
        } else {
          const temp = document.createElement("textarea");
          temp.value = addr;
          document.body.appendChild(temp);
          temp.select();
          document.execCommand("copy");
          temp.remove();
        }
        showToast("Address copied to clipboard");
      } catch {
        showToast(addr);
      }
    });

    const newsForm = $("#newsletter-form");
    const newsInput = $("#newsletter-email");
    const newsMsg = $("#newsletter-msg");
    newsForm?.addEventListener("submit", (e) => {
      e.preventDefault();
      const email = newsInput.value.trim();
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        newsMsg.classList.add("is-error");
        newsMsg.textContent = "Please enter a valid email address.";
        return;
      }
      newsMsg.classList.remove("is-error");
      newsMsg.textContent = "You're on the list — welcome to Ember & Olive.";
      newsInput.value = "";
      showToast("Subscribed to seasonal kitchen notes");
    });

    // Global keyboard controls (Escape & Lightbox arrows)
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        if (!$("#lightbox").hidden) return closeLightbox();
        if (!$("#dish-modal").hidden) return closeModal("dish-modal");
        if (!$("#reserve-modal").hidden) return closeModal("reserve-modal");
        if ($("#bag-drawer").classList.contains("is-open")) return closeBagDrawer();
        if ($("#mobile-drawer").classList.contains("is-open")) {
          $("#mobile-menu-close")?.click();
        }
      } else if (!$("#lightbox").hidden) {
        if (e.key === "ArrowLeft") openLightbox(state.lightboxIndex - 1);
        if (e.key === "ArrowRight") openLightbox(state.lightboxIndex + 1);
      }
    });
  }

  /* ------------------------------------------------------------------------
     16. BOOTSTRAP
     ------------------------------------------------------------------------ */
  document.addEventListener("DOMContentLoaded", () => {
    initBrandAndHours();
    initNavigationAndScroll();
    initAboutTabs();
    initMenuControls();
    initBagDrawer();
    initGallery();
    renderReviews();
    initReservations();
    initExtras();
  });
})();
