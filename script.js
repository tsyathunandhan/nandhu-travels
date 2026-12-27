/**
 * script.js  -  Nandhu Travels
 * All interactive behaviour. Requires config.js to be loaded first.
 */
(function () {
  "use strict";

  var sel  = function(s, ctx) { return (ctx||document).querySelector(s); };
  var selA = function(s, ctx) { return Array.from((ctx||document).querySelectorAll(s)); };
  var cfg  = function() { return window.NandhuConfig; };

  /* ----------------------------------------------------------------
     1. DOM Ready
  ---------------------------------------------------------------- */
  document.addEventListener("DOMContentLoaded", function() {
    buildStats();
    buildServices();
    buildPackages();
    buildVehicles();
    buildReviews();
    buildFAQ();
    buildGallery();
    buildOfferBanner();
    initHeroSlider();
    initStickyHeader();
    initHamburger();
    initScrollReveal();
    initNavHighlight();
    initFAQAccordion();
    initPackageFilter();
    initFareEstimator();
    initBookingForm();
    initGalleryLightbox();
    initLangToggle();
    initBackToTop();
    initSmoothScroll();
    updateCopyrightYear();
  });

  /* ----------------------------------------------------------------
     2. WhatsApp helper
  ---------------------------------------------------------------- */
  function waLink(msg) {
    return "https://wa.me/" + cfg().business.whatsapp + "?text=" + encodeURIComponent(msg);
  }

  /* ----------------------------------------------------------------
     3. Build Stats
  ---------------------------------------------------------------- */
  function buildStats() {
    var wrap = sel("#stats-grid");
    if (!wrap) return;
    var html = "";
    cfg().stats.forEach(function(s, i) {
      html += '<div class="stat-item reveal delay-' + (i+1) + '">';
      html +=   '<span class="stat-num">' + s.value + '</span>';
      html +=   '<div class="stat-label" data-en="' + s.label + '" data-ta="' + s.labelTa + '">' + s.label + '</div>';
      html += '</div>';
    });
    wrap.innerHTML = html;
  }

  /* ----------------------------------------------------------------
     4. Build Services
  ---------------------------------------------------------------- */
  function buildServices() {
    var wrap = sel("#services-grid");
    if (!wrap) return;
    var html = "";
    cfg().services.forEach(function(s, i) {
      var msg = "Hello, I want to enquire about: " + s.title;
      html += '<div class="service-card reveal delay-' + ((i%4)+1) + '">';
      html +=   '<div class="service-icon"><i class="fa-solid ' + s.icon + '"></i></div>';
      html +=   '<h3 data-en="' + s.title + '" data-ta="' + s.titleTa + '">' + s.title + '</h3>';
      html +=   '<p>' + s.desc + '</p>';
      html +=   '<a href="' + waLink(msg) + '" class="btn btn-teal btn-sm" target="_blank" rel="noopener">';
      html +=     '<i class="fa-brands fa-whatsapp"></i> ';
      html +=     '<span data-en="Enquire Now" data-ta="விசாரிக்கவும்">Enquire Now</span>';
      html +=   '</a>';
      html += '</div>';
    });
    wrap.innerHTML = html;
  }

  /* ----------------------------------------------------------------
     5. Build Packages
  ---------------------------------------------------------------- */
  function buildPackages() {
    var wrap = sel("#packages-grid");
    if (!wrap) return;
    var catMap = { pilgrimage:"Pilgrimage", hill:"Hill Station", honeymoon:"Honeymoon", family:"Family" };
    var html = "";
    cfg().packages.forEach(function(p, i) {
      var label = catMap[p.category] || p.category;
      var priceFmt = p.pricePerPax.toLocaleString("en-IN");
      var places = p.places.map(function(pl) {
        return '<span class="pkg-place-tag"><i class="fa-solid fa-location-dot"></i> ' + pl + '</span>';
      }).join("");
      var inclusions = p.inclusions.map(function(inc) {
        return "<li>" + inc + "</li>";
      }).join("");
      var msg = "Hi, I am interested in the " + p.name + " package (" + p.days + "D/" + p.nights + "N at Rs." + p.pricePerPax + "/person). Please share details.";
      html += '<div class="pkg-card reveal delay-' + ((i%3)+1) + '" data-cat="' + p.category + '">';
      html +=   '<div class="pkg-img">';
      html +=     '<img src="' + p.imageURL + '" alt="' + p.name + '" loading="lazy" onerror="this.style.display=\'none\';this.parentElement.style.background=\'' + p.gradient + '\'">';
      html +=     '<div class="pkg-days-badge"><i class="fa-regular fa-clock"></i> ' + p.days + 'D/' + p.nights + 'N</div>';
      html +=     '<div class="pkg-cat-badge">' + label + '</div>';
      html +=   '</div>';
      html +=   '<div class="pkg-body">';
      html +=     '<h3 data-en="' + p.name + '" data-ta="' + p.nameTa + '">' + p.name + '</h3>';
      html +=     '<div class="pkg-places">' + places + '</div>';
      html +=     '<ul class="pkg-inclusions">' + inclusions + '</ul>';
      html +=     '<div class="pkg-footer">';
      html +=       '<div class="pkg-price-block">';
      html +=         '<span class="label">Starting from</span><br>';
      html +=         '<span class="price">&#8377;' + priceFmt + '</span>';
      html +=         '<span class="per"> / person</span>';
      html +=       '</div>';
      html +=       '<a href="' + waLink(msg) + '" class="btn btn-whatsapp btn-sm" target="_blank" rel="noopener">';
      html +=         '<i class="fa-brands fa-whatsapp"></i> Enquire';
      html +=       '</a>';
      html +=     '</div>';
      html +=   '</div>';
      html += '</div>';
    });
    wrap.innerHTML = html;
  }

  /* ----------------------------------------------------------------
     6. Build Vehicles
  ---------------------------------------------------------------- */
  function buildVehicles() {
    var wrap = sel("#vehicles-grid");
    if (!wrap) return;
    var html = "";
    cfg().vehicles.forEach(function(v, i) {
      var features = v.features.map(function(f) {
        var icon = f === "AC" ? '<i class="fa-solid fa-snowflake ac-badge"></i> ' : '<i class="fa-solid fa-check"></i> ';
        return '<span class="veh-feat-tag">' + icon + f + '</span>';
      }).join("");
      var rate = v.rateKm
        ? '&#8377;' + v.rateKm + '<span>/km</span>'
        : '<span style="font-size:.9rem;color:var(--mid-gray)">Contact for Price</span>';
      var msg = "Hello, I want to book a " + v.name + " (" + v.models + "). Please provide availability and details.";
      html += '<div class="vehicle-card reveal delay-' + (i+1) + '">';
      html +=   '<div class="vehicle-icon-wrap"><i class="fa-solid ' + v.icon + '"></i></div>';
      html +=   '<h3 data-en="' + v.name + '" data-ta="' + v.nameTa + '">' + v.name + '</h3>';
      html +=   '<div class="vehicle-model">' + v.models + '</div>';
      html +=   '<div class="vehicle-seats"><i class="fa-solid fa-users"></i> ' + v.seats + ' Seats</div>';
      html +=   '<div class="vehicle-features">' + features + '</div>';
      html +=   '<div class="vehicle-rate">' + rate + '</div>';
      html +=   '<a href="' + waLink(msg) + '" class="btn btn-primary" target="_blank" rel="noopener">';
      html +=     '<i class="fa-brands fa-whatsapp"></i> ';
      html +=     '<span data-en="Book This Vehicle" data-ta="இந்த வாகனத்தை பதிவு செய்க">Book This Vehicle</span>';
      html +=   '</a>';
      html += '</div>';
    });
    wrap.innerHTML = html;
  }

  /* ----------------------------------------------------------------
     7. Build Reviews
  ---------------------------------------------------------------- */
  function buildReviews() {
    var wrap = sel("#reviews-grid");
    if (!wrap) return;
    var html = "";
    cfg().reviews.forEach(function(r, i) {
      var stars = "";
      for (var s = 0; s < r.rating; s++) stars += '<i class="fa-solid fa-star"></i>';
      html += '<div class="review-card reveal delay-' + ((i%2)+1) + '">';
      html +=   '<div class="review-stars">' + stars + '</div>';
      html +=   '<p>&ldquo;' + r.text + '&rdquo;</p>';
      html +=   '<div class="review-author">';
      html +=     '<div class="review-avatar">' + r.name.charAt(0) + '</div>';
      html +=     '<div>';
      html +=       '<span class="review-name">' + r.name + '</span>';
      html +=       '<span class="review-location"><i class="fa-solid fa-location-dot"></i> ' + r.location + '</span>';
      html +=     '</div>';
      html +=   '</div>';
      html += '</div>';
    });
    wrap.innerHTML = html;
  }

  /* ----------------------------------------------------------------
     8. Build FAQ
  ---------------------------------------------------------------- */
  function buildFAQ() {
    var wrap = sel("#faq-wrap");
    if (!wrap) return;
    var html = "";
    cfg().faq.forEach(function(item, i) {
      html += '<div class="faq-item reveal delay-' + ((i%4)+1) + '">';
      html +=   '<div class="faq-q">';
      html +=     '<span class="faq-q-text">' + item.q + '</span>';
      html +=     '<div class="faq-icon"><i class="fa-solid fa-plus"></i></div>';
      html +=   '</div>';
      html +=   '<div class="faq-a">';
      html +=     '<div class="faq-a-inner">' + item.a + '</div>';
      html +=   '</div>';
      html += '</div>';
    });
    wrap.innerHTML = html;
  }

  /* ----------------------------------------------------------------
     9. Build Gallery
  ---------------------------------------------------------------- */
  function buildGallery() {
    var wrap = sel("#gallery-grid");
    if (!wrap) return;
    var html = "";
    cfg().gallery.forEach(function(img, i) {
      html += '<div class="gallery-item reveal delay-' + ((i%3)+1) + '" data-index="' + i + '">';
      html +=   '<img src="' + img.url + '" alt="' + img.alt + '" loading="lazy">';
      html +=   '<div class="gallery-overlay"><i class="fa-solid fa-magnifying-glass-plus"></i></div>';
      html += '</div>';
    });
    wrap.innerHTML = html;
  }

  /* ----------------------------------------------------------------
     10. Build Offer Banner
  ---------------------------------------------------------------- */
  function buildOfferBanner() {
    var el = sel("#offer-banner-text");
    if (el) {
      el.textContent = cfg().offer.text;
      el.setAttribute("data-en", cfg().offer.text);
      el.setAttribute("data-ta", cfg().offer.textTa);
    }
    var link = sel("#offer-cta-link");
    if (link) link.href = cfg().offer.ctaURL;
  }

  /* ----------------------------------------------------------------
     11. Hero Slider (Swiper)
  ---------------------------------------------------------------- */
  function initHeroSlider() {
    if (typeof Swiper === "undefined") return;
    new Swiper(".swiper-hero", {
      loop:       true,
      speed:      900,
      autoplay:   { delay: 5500, disableOnInteraction: false },
      effect:     "fade",
      fadeEffect: { crossFade: true },
      pagination: { el: ".swiper-pagination", clickable: true },
      navigation: { nextEl: ".swiper-button-next", prevEl: ".swiper-button-prev" },
      keyboard:   { enabled: true }
    });
  }

  /* ----------------------------------------------------------------
     12. Sticky Header
  ---------------------------------------------------------------- */
  function initStickyHeader() {
    var header = sel(".site-header");
    if (!header) return;
    function onScroll() { header.classList.toggle("scrolled", window.scrollY > 60); }
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  /* ----------------------------------------------------------------
     13. Hamburger / Mobile Nav
  ---------------------------------------------------------------- */
  function initHamburger() {
    var btn = sel("#hamburger-btn");
    var nav = sel("#mobile-nav");
    if (!btn || !nav) return;
    btn.addEventListener("click", function() {
      var isOpen = btn.classList.toggle("open");
      nav.classList.toggle("open", isOpen);
      btn.setAttribute("aria-expanded", isOpen);
      document.body.style.overflow = isOpen ? "hidden" : "";
    });
    selA("a", nav).forEach(function(link) {
      link.addEventListener("click", function() {
        btn.classList.remove("open");
        nav.classList.remove("open");
        document.body.style.overflow = "";
      });
    });
    document.addEventListener("click", function(e) {
      if (!btn.contains(e.target) && !nav.contains(e.target)) {
        btn.classList.remove("open");
        nav.classList.remove("open");
        document.body.style.overflow = "";
      }
    });
  }

  /* ----------------------------------------------------------------
     14. Scroll Reveal
  ---------------------------------------------------------------- */
  function initScrollReveal() {
    var all = selA(".reveal, .reveal-left, .reveal-right");
    if (!all.length) return;
    var obs = new IntersectionObserver(function(entries) {
      entries.forEach(function(entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    all.forEach(function(el) { obs.observe(el); });
  }

  /* ----------------------------------------------------------------
     15. Active Nav Highlight
  ---------------------------------------------------------------- */
  function initNavHighlight() {
    var sections = selA("section[id]");
    var navLinks = selA(".site-nav a, .mobile-nav a");
    if (!sections.length) return;
    var obs = new IntersectionObserver(function(entries) {
      entries.forEach(function(entry) {
        if (entry.isIntersecting) {
          var id = entry.target.id;
          navLinks.forEach(function(link) {
            link.classList.toggle("active", link.getAttribute("href") === "#" + id);
          });
        }
      });
    }, { threshold: 0.3, rootMargin: "-10% 0px -60% 0px" });
    sections.forEach(function(s) { obs.observe(s); });
  }

  /* ----------------------------------------------------------------
     16. FAQ Accordion
  ---------------------------------------------------------------- */
  function initFAQAccordion() {
    document.addEventListener("click", function(e) {
      var q = e.target.closest(".faq-q");
      if (!q) return;
      var item   = q.closest(".faq-item");
      var answer = item.querySelector(".faq-a");
      var isOpen = item.classList.contains("open");
      selA(".faq-item.open").forEach(function(open) {
        open.classList.remove("open");
        open.querySelector(".faq-a").style.maxHeight = null;
      });
      if (!isOpen) {
        item.classList.add("open");
        answer.style.maxHeight = answer.scrollHeight + "px";
      }
    });
  }

  /* ----------------------------------------------------------------
     17. Package Filter
  ---------------------------------------------------------------- */
  function initPackageFilter() {
    document.addEventListener("click", function(e) {
      var tab = e.target.closest(".pkg-tab");
      if (!tab) return;
      var filter = tab.dataset.filter;
      selA(".pkg-tab").forEach(function(t) { t.classList.toggle("active", t === tab); });
      selA(".pkg-card").forEach(function(card) {
        if (filter === "all") {
          card.classList.remove("hidden");
        } else {
          card.classList.toggle("hidden", card.dataset.cat !== filter);
        }
      });
    });
  }

  /* ----------------------------------------------------------------
     18. Fare Estimator
  ---------------------------------------------------------------- */
  function initFareEstimator() {
    var btn    = sel("#estimate-btn");
    var result = sel("#estimate-result");
    if (!btn || !result) return;
    btn.addEventListener("click", function() {
      var dist  = parseFloat(sel("#est-distance").value);
      var vehId = sel("#est-vehicle").value;
      if (!dist || dist <= 0) { alert("Please enter a valid distance in km."); return; }
      var veh = null;
      cfg().vehicles.forEach(function(v) { if (v.id === vehId) veh = v; });
      if (!veh || !veh.rateKm) {
        result.classList.remove("show");
        alert("Please contact us for pricing on the selected vehicle.");
        return;
      }
      var estimate = Math.round(dist * veh.rateKm);
      var minFare  = Math.round(estimate * 0.90);
      var maxFare  = Math.round(estimate * 1.15);
      var out = sel("#estimate-output");
      out.innerHTML =
        '<div class="est-label">Estimated Fare for ' + dist + ' km (' + veh.name + ')</div>' +
        '<div class="est-amount">&#8377;' + minFare.toLocaleString("en-IN") + ' &ndash; &#8377;' + maxFare.toLocaleString("en-IN") + '</div>' +
        '<div class="est-disclaimer">This is an approximate estimate. Final fare may vary based on toll, waiting time, and route. Contact us for a confirmed quote.</div>';
      result.classList.add("show");
      result.scrollIntoView({ behavior: "smooth", block: "nearest" });
    });
  }

  /* ----------------------------------------------------------------
     19. Booking Form -> WhatsApp
  ---------------------------------------------------------------- */
  function initBookingForm() {
    var form = sel("#booking-form");
    if (!form) return;
    form.addEventListener("submit", function(e) {
      e.preventDefault();
      var g = function(n) { var el = form.querySelector('[name="' + n + '"]'); return el ? el.value.trim() : ""; };
      var name     = g("name");
      var phone    = g("phone");
      var tripType = g("trip_type");
      var pickup   = g("pickup");
      var drop     = g("drop");
      var date     = g("date");
      var pax      = g("passengers");
      var vehicle  = g("vehicle");
      if (!name || !phone || !pickup || !drop || !date) {
        alert("Please fill in all required fields (Name, Phone, Pickup, Drop, Date).");
        return;
      }
      var msg =
        "Hello Nandhu Travels!\n\n" +
        "*New Booking Request*\n" +
        "----------------------------\n" +
        "Name: " + name + "\n" +
        "Phone: " + phone + "\n" +
        "Trip Type: " + tripType + "\n" +
        "Pickup: " + pickup + "\n" +
        "Drop: " + drop + "\n" +
        "Date: " + date + "\n" +
        "Passengers: " + pax + "\n" +
        "Vehicle: " + vehicle + "\n" +
        "----------------------------\n" +
        "Please confirm availability and pricing. Thank you!";
      window.open(waLink(msg), "_blank");
    });
  }

  /* ----------------------------------------------------------------
     20. Gallery Lightbox
  ---------------------------------------------------------------- */
  function initGalleryLightbox() {
    var lightbox = sel("#lightbox");
    var lbImg    = sel("#lightbox-img");
    if (!lightbox || !lbImg) return;
    var currentIndex = 0;
    var images = cfg().gallery;

    function openLightbox(index) {
      currentIndex = index;
      lbImg.src = images[index].url;
      lbImg.alt = images[index].alt;
      lightbox.classList.add("open");
      document.body.style.overflow = "hidden";
    }
    function closeLightbox() {
      lightbox.classList.remove("open");
      document.body.style.overflow = "";
      lbImg.src = "";
    }
    function navigate(dir) {
      currentIndex = (currentIndex + dir + images.length) % images.length;
      lbImg.src = images[currentIndex].url;
      lbImg.alt = images[currentIndex].alt;
    }

    document.addEventListener("click", function(e) {
      var item = e.target.closest(".gallery-item");
      if (item) { openLightbox(parseInt(item.dataset.index, 10)); return; }
      if (e.target.closest("#lightbox-close") || e.target === lightbox) { closeLightbox(); return; }
      if (e.target.closest("#lightbox-prev")) { navigate(-1); return; }
      if (e.target.closest("#lightbox-next")) { navigate(1); }
    });

    document.addEventListener("keydown", function(e) {
      if (!lightbox.classList.contains("open")) return;
      if (e.key === "Escape")      closeLightbox();
      if (e.key === "ArrowLeft")   navigate(-1);
      if (e.key === "ArrowRight")  navigate(1);
    });
  }

  /* ----------------------------------------------------------------
     21. Language Toggle
  ---------------------------------------------------------------- */
  function initLangToggle() {
    var currentLang = "en";
    function applyLang(lang) {
      currentLang = lang;
      selA("[data-en]").forEach(function(el) {
        var text = el.getAttribute("data-" + lang);
        if (text) el.textContent = text;
      });
      selA(".lang-btn").forEach(function(btn) {
        btn.classList.toggle("active", btn.dataset.lang === lang);
      });
    }
    document.addEventListener("click", function(e) {
      var btn = e.target.closest(".lang-btn");
      if (!btn) return;
      var lang = btn.dataset.lang;
      if (lang && lang !== currentLang) applyLang(lang);
    });
  }

  /* ----------------------------------------------------------------
     22. Back to Top
  ---------------------------------------------------------------- */
  function initBackToTop() {
    var btn = sel("#back-to-top");
    if (!btn) return;
    window.addEventListener("scroll", function() {
      btn.classList.toggle("show", window.scrollY > 400);
    }, { passive: true });
    btn.addEventListener("click", function() {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  /* ----------------------------------------------------------------
     23. Smooth Scroll for anchor links
  ---------------------------------------------------------------- */
  function initSmoothScroll() {
    document.addEventListener("click", function(e) {
      var a = e.target.closest('a[href^="#"]');
      if (!a) return;
      var target = document.querySelector(a.getAttribute("href"));
      if (!target) return;
      e.preventDefault();
      var offset = 72 + 44;
      var top = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top: top, behavior: "smooth" });
    });
  }

  /* ----------------------------------------------------------------
     24. Copyright year
  ---------------------------------------------------------------- */
  function updateCopyrightYear() {
    var el = sel("#copyright-year");
    if (el) el.textContent = new Date().getFullYear();
  }

})();
