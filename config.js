/**
 * config.js - Nandhu Travels
 * Edit all business details, prices, and packages here.
 * No need to touch index.html or script.js for routine updates.
 */

const NandhuConfig = {

  /* ── Business Identity ───────────────────────────────────────── */
  business: {
    name:        "Nandhu Travels",
    tagline:     "Your Journey, Our Responsibility",
    taglineTa:   "உங்கள் பயணம், எங்கள் பொறுப்பு",
    phone:       "+91 8523944392",
    phonePlain:  "918523944392",
    whatsapp:    "918523944392",
    email:       "nandhutravels@gmail.com",
    cities:      ["Madurai", "Coimbatore"],
    addressMDU:  "123, Main Road, Anna Nagar, Madurai – 625 020, Tamil Nadu",
    addressCBE:  "456, Cross Cut Road, Gandhipuram, Coimbatore – 641 012, Tamil Nadu",
    hours:       "24/7 – Always Available",
    experience:  8,            // years
    mapEmbedURL: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d125337.84902950898!2d77.9036!3d9.9252!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3b00c582b1189633%3A0xdc955b7264f63933!2sMadurai%2C%20Tamil%20Nadu!5e0!3m2!1sen!2sin!4v1234567890",
  },

  /* ── Social Links ────────────────────────────────────────────── */
  social: {
    facebook:  "#",
    instagram: "#",
    youtube:   "#",
  },

  /* ── Stats ───────────────────────────────────────────────────── */
  stats: [
    { value: "8+",    label: "Years Experience",   labelTa: "ஆண்டு அனுபவம்" },
    { value: "10K+",  label: "Trips Completed",    labelTa: "பயணங்கள் நிறைவு" },
    { value: "500+",  label: "Happy Customers",    labelTa: "மகிழ்ச்சியான வாடிக்கையாளர்" },
    { value: "50+",   label: "Vehicles in Fleet",  labelTa: "வாகனங்கள்" },
  ],

  /* ── Vehicle Rates ───────────────────────────────────────────── */
  vehicles: [
    {
      id:       "sedan",
      name:     "Sedan",
      nameTa:   "சேடான்",
      models:   "Swift Dzire / Toyota Etios",
      seats:    4,
      ac:       true,
      rateKm:   12,
      icon:     "fa-car",
      features: ["AC", "Music System", "GPS Tracked", "Luggage Space"],
    },
    {
      id:       "suv",
      name:     "SUV / MUV",
      nameTa:   "SUV / MUV",
      models:   "Toyota Innova / Maruti Ertiga",
      seats:    7,
      ac:       true,
      rateKm:   16,
      icon:     "fa-car-side",
      features: ["AC", "Captain Seats", "GPS Tracked", "Extra Luggage"],
    },
    {
      id:       "tempo",
      name:     "Tempo Traveller",
      nameTa:   "டெம்போ ட்ராவலர்",
      models:   "Force Traveller 12-Seater",
      seats:    12,
      ac:       true,
      rateKm:   22,
      icon:     "fa-shuttle-van",
      features: ["AC", "Push-Back Seats", "Music System", "GPS Tracked"],
    },
    {
      id:       "bus",
      name:     "Luxury Bus",
      nameTa:   "லக்சரி பஸ்",
      models:   "32 – 49 Seater Coach",
      seats:    49,
      ac:       true,
      rateKm:   null,          // null = show "Contact for price"
      icon:     "fa-bus",
      features: ["AC", "Recliner Seats", "Onboard Entertainment", "Pantry"],
    },
  ],

  /* ── Tour Packages ───────────────────────────────────────────── */
  packages: [
    {
      id:          "tirupati",
      name:        "Tirupati Darshan",
      nameTa:      "திருப்பதி தரிசனம்",
      category:    "pilgrimage",
      days:        2,
      nights:      1,
      pricePerPax: 4500,
      places:      ["Tirupati Temple", "Tirumala Hills", "Kapila Theertham"],
      inclusions:  ["AC Cab", "Experienced Driver", "Toll & Parking", "Temple Queue Pass"],
      imageURL:    "https://images.unsplash.com/photo-1582510003544-4d00b7f74220?w=600&q=80",
      gradient:    "linear-gradient(135deg,#1a0533 0%,#4a1942 100%)",
    },
    {
      id:          "ooty",
      name:        "Ooty Hill Station",
      nameTa:      "ஊட்டி மலை நிலையம்",
      category:    "hill",
      days:        3,
      nights:      2,
      pricePerPax: 6500,
      places:      ["Botanical Garden", "Ooty Lake", "Doddabetta Peak", "Tea Museum"],
      inclusions:  ["AC Cab", "Sightseeing", "Driver Allowance", "Return Drop"],
      imageURL:    "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600&q=80",
      gradient:    "linear-gradient(135deg,#0d3b1e 0%,#1a6b3a 100%)",
    },
    {
      id:          "kodaikanal",
      name:        "Kodaikanal",
      nameTa:      "கொடைக்கானல்",
      category:    "hill",
      days:        2,
      nights:      1,
      pricePerPax: 5500,
      places:      ["Kodai Lake", "Silver Cascade", "Coaker's Walk", "Pine Forest"],
      inclusions:  ["AC Cab", "Local Guide", "Toll & Parking", "Return Drop"],
      imageURL:    "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=600&q=80",
      gradient:    "linear-gradient(135deg,#0b2a4a 0%,#1a4a7a 100%)",
    },
    {
      id:          "kerala",
      name:        "Kerala Backwaters",
      nameTa:      "கேரள கால்வாய்கள்",
      category:    "honeymoon",
      days:        4,
      nights:      3,
      pricePerPax: 12000,
      places:      ["Alleppey Houseboat", "Munnar", "Cochin", "Varkala Beach"],
      inclusions:  ["AC Cab", "Houseboat Stay", "Sightseeing", "Driver Allowance"],
      imageURL:    "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?w=600&q=80",
      gradient:    "linear-gradient(135deg,#003d2d 0%,#005c44 100%)",
    },
    {
      id:          "rameswaram",
      name:        "Rameswaram",
      nameTa:      "இராமேஸ்வரம்",
      category:    "pilgrimage",
      days:        2,
      nights:      1,
      pricePerPax: 4000,
      places:      ["Ramanathaswamy Temple", "Dhanushkodi", "Pamban Bridge", "Agni Theertham"],
      inclusions:  ["AC Cab", "Temple Visits", "Toll & Parking", "Return Drop"],
      imageURL:    "https://images.unsplash.com/photo-1570197571499-166b36435e9f?w=600&q=80",
      gradient:    "linear-gradient(135deg,#4a2500 0%,#8b4513 100%)",
    },
    {
      id:          "munnar",
      name:        "Munnar Honeymoon",
      nameTa:      "முன்னார் தேன்நிலவு",
      category:    "honeymoon",
      days:        3,
      nights:      2,
      pricePerPax: 8500,
      places:      ["Eravikulam NP", "Tea Gardens", "Attukal Waterfalls", "Echo Point"],
      inclusions:  ["AC Cab", "Couple Decoration", "Sightseeing", "Driver Allowance"],
      imageURL:    "https://images.unsplash.com/photo-1593693411515-c20261bcad6e?w=600&q=80",
      gradient:    "linear-gradient(135deg,#1a3a1a 0%,#2d5a2d 100%)",
    },
    {
      id:          "family-south",
      name:        "South Tamil Nadu Tour",
      nameTa:      "தென் தமிழ்நாடு சுற்றுப்பயணம்",
      category:    "family",
      days:        4,
      nights:      3,
      pricePerPax: 7500,
      places:      ["Madurai Meenakshi", "Rameswaram", "Kanyakumari", "Tirunelveli"],
      inclusions:  ["AC Cab/Van", "Sightseeing", "Driver Allowance", "Flexible Itinerary"],
      imageURL:    "https://images.unsplash.com/photo-1565073182887-6bcefbe225b1?w=600&q=80",
      gradient:    "linear-gradient(135deg,#2a1a0b 0%,#5a3a1a 100%)",
    },
  ],

  /* ── Services ────────────────────────────────────────────────── */
  services: [
    {
      icon:   "fa-city",
      title:  "Local City Rides",
      titleTa:"உள்ளூர் நகர வாடகை",
      desc:   "Comfortable city cab service within Madurai and Coimbatore for shopping, hospital visits, and daily commutes.",
    },
    {
      icon:   "fa-road",
      title:  "Outstation Trips",
      titleTa:"வெளியூர் பயணங்கள்",
      desc:   "One-way and round-trip outstation cabs to all major Tamil Nadu, Kerala, Karnataka, and Andhra Pradesh destinations.",
    },
    {
      icon:   "fa-plane-arrival",
      title:  "Airport Transfers",
      titleTa:"விமான நிலைய பயணம்",
      desc:   "Reliable, on-time airport pick-up and drop to Madurai, Coimbatore, Chennai, and Trichy airports.",
    },
    {
      icon:   "fa-om",
      title:  "Pilgrimage Tours",
      titleTa:"புனித யாத்திரை சுற்றுப்பயணம்",
      desc:   "Specially curated temple tours covering Tirupati, Rameswaram, Madurai, Palani, Velankanni, and more.",
    },
    {
      icon:   "fa-heart",
      title:  "Honeymoon Packages",
      titleTa:"தேன்நிலவு பயணம்",
      desc:   "Romantic packages to Ooty, Kodaikanal, Munnar, Kerala backwaters with special couple arrangements.",
    },
    {
      icon:   "fa-users",
      title:  "Family Tours",
      titleTa:"குடும்ப சுற்றுப்பயணம்",
      desc:   "Flexible family trip packages with spacious vehicles, child-friendly itineraries, and experienced drivers.",
    },
    {
      icon:   "fa-school",
      title:  "School & College Trips",
      titleTa:"பள்ளி & கல்லூரி சுற்றுப்பயணம்",
      desc:   "Safe, supervised trips for educational institutions with fully insured buses and courteous staff.",
    },
    {
      icon:   "fa-briefcase",
      title:  "Corporate Travel",
      titleTa:"கார்ப்பரேட் பயணம்",
      desc:   "Professional employee transport, conference transfers, and corporate outings with invoicing and monthly billing.",
    },
  ],

  /* ── FAQ ─────────────────────────────────────────────────────── */
  faq: [
    {
      q:  "How do I book a trip?",
      a:  "You can book by calling us at +91 8523944392, sending a WhatsApp message, filling the booking form on this page, or emailing us at nandhutravels@gmail.com. We confirm your booking within minutes.",
    },
    {
      q:  "What payment methods are accepted?",
      a:  "We accept cash, UPI (GPay, PhonePe, Paytm), NEFT/IMPS bank transfer, and all major debit/credit cards. Payment details will be shared at booking.",
    },
    {
      q:  "Is advance payment required?",
      a:  "A small advance of 20-30% is required to confirm the booking. The balance can be paid to the driver at the time of departure or on completion of the trip.",
    },
    {
      q:  "What is the cancellation policy?",
      a:  "Cancellations made 48+ hours before departure receive a full refund. Cancellations within 24–48 hours incur a 25% charge. Cancellations within 24 hours of departure incur a 50% charge. No-shows are non-refundable.",
    },
    {
      q:  "Do you provide pick-up from home?",
      a:  "Yes! We offer door-to-door pick-up and drop within Madurai and Coimbatore city limits. Additional charges may apply for pick-up beyond city limits.",
    },
    {
      q:  "Are the vehicles air-conditioned?",
      a:  "Yes, all our vehicles — from sedans to luxury buses — are fully air-conditioned. Vehicles are cleaned and sanitized before every trip.",
    },
    {
      q:  "Do you operate 24/7?",
      a:  "Absolutely! We operate 24 hours a day, 7 days a week, 365 days a year. Our support team is always reachable for last-minute bookings and emergencies.",
    },
  ],

  /* ── Seasonal Offer ──────────────────────────────────────────── */
  offer: {
    text:    "🎉 Special Offer: Get 10% off on Ooty & Kodaikanal packages this season! Limited time.",
    textTa:  "🎉 சிறப்பு சலுகை: இந்த சீசனில் ஊட்டி & கொடைக்கானல் பாக்கேஜில் 10% தள்ளுபடி! குறைந்த காலத்திற்கு.",
    ctaText: "Claim Offer on WhatsApp",
    ctaURL:  "https://wa.me/918523944392?text=Hello%20Nandhu%20Travels%2C%20I%20want%20to%20claim%20the%2010%25%20off%20offer%20on%20Ooty%20%2F%20Kodaikanal%20package.",
  },

  /* ── Reviews ─────────────────────────────────────────────────── */
  reviews: [
    {
      name:     "Ramesh K.",
      location: "Madurai",
      text:     "Excellent service! The driver was very punctual and the cab was clean and comfortable. Highly recommend Nandhu Travels for outstation trips.",
      rating:   5,
    },
    {
      name:     "Priya S.",
      location: "Coimbatore",
      text:     "Best trip to Ooty! The vehicle was very comfortable and the driver knew all the best spots. Will definitely book again.",
      rating:   5,
    },
    {
      name:     "Suresh M.",
      location: "Chennai",
      text:     "Our Tirupati trip was very well organized. Everything from pick-up to drop was smooth. Thank you Nandhu Travels!",
      rating:   5,
    },
    {
      name:     "Kavitha R.",
      location: "Madurai",
      text:     "Professional and reliable service. The driver was courteous and followed all safety protocols. Great experience overall.",
      rating:   5,
    },
  ],

  /* ── Gallery Images (Unsplash) ───────────────────────────────── */
  gallery: [
    { url: "https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?w=600&q=80", alt: "Travel bus on mountain road" },
    { url: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600&q=80", alt: "Ooty hill station" },
    { url: "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?w=600&q=80", alt: "Kerala backwaters" },
    { url: "https://images.unsplash.com/photo-1582510003544-4d00b7f74220?w=600&q=80", alt: "Tirupati temple" },
    { url: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=600&q=80", alt: "Mountain landscape" },
    { url: "https://images.unsplash.com/photo-1593693411515-c20261bcad6e?w=600&q=80", alt: "Tea gardens Munnar" },
    { url: "https://images.unsplash.com/photo-1570197571499-166b36435e9f?w=600&q=80", alt: "South India temple" },
    { url: "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=600&q=80", alt: "Happy travelers" },
    { url: "https://images.unsplash.com/photo-1519074069444-1ba4fff66d16?w=600&q=80", alt: "Luxury cab interior" },
  ],

  /* ── Translations (key UI strings) ──────────────────────────── */
  translations: {
    en: {
      nav_home:        "Home",
      nav_about:       "About",
      nav_services:    "Services",
      nav_packages:    "Packages",
      nav_vehicles:    "Vehicles",
      nav_reviews:     "Reviews",
      nav_faq:         "FAQ",
      nav_contact:     "Contact",
      book_now:        "Book Now",
      hero_cta1:       "Get Free Quote",
      hero_cta2:       "WhatsApp Us",
      about_title:     "About Nandhu Travels",
      services_title:  "Our Services",
      packages_title:  "Tour Packages",
      vehicles_title:  "Our Fleet",
      reviews_title:   "Customer Reviews",
      faq_title:       "Frequently Asked Questions",
      contact_title:   "Contact Us",
      enquire:         "Enquire Now",
      book_vehicle:    "Book This Vehicle",
      all_packages:    "All",
      pilgrimage:      "Pilgrimage",
      hill:            "Hill Station",
      honeymoon:       "Honeymoon",
      family:          "Family",
    },
    ta: {
      nav_home:        "முகப்பு",
      nav_about:       "எங்களை பற்றி",
      nav_services:    "சேவைகள்",
      nav_packages:    "பயண பாக்கேஜ்",
      nav_vehicles:    "வாகனங்கள்",
      nav_reviews:     "மதிப்புரைகள்",
      nav_faq:         "அடிக்கடி கேட்கப்படும் கேள்விகள்",
      nav_contact:     "தொடர்பு கொள்ள",
      book_now:        "இப்போது பதிவு செய்க",
      hero_cta1:       "இலவச மேற்கோள் பெறுக",
      hero_cta2:       "வாட்ஸ்அப் அனுப்புக",
      about_title:     "நந்து டிராவல்ஸ் பற்றி",
      services_title:  "எங்கள் சேவைகள்",
      packages_title:  "சுற்றுப்பயண பாக்கேஜ்",
      vehicles_title:  "எங்கள் வாகன தொகுப்பு",
      reviews_title:   "வாடிக்கையாளர் மதிப்புரைகள்",
      faq_title:       "அடிக்கடி கேட்கப்படும் கேள்விகள்",
      contact_title:   "தொடர்பு கொள்ளுங்கள்",
      enquire:         "விசாரிக்கவும்",
      book_vehicle:    "இந்த வாகனத்தை பதிவு செய்க",
      all_packages:    "அனைத்தும்",
      pilgrimage:      "புனித யாத்திரை",
      hill:            "மலை நிலையம்",
      honeymoon:       "தேன்நிலவு",
      family:          "குடும்ப பயணம்",
    },
  },

};

// Make available globally
window.NandhuConfig = NandhuConfig;
