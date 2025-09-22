// Get ID from URL
const params = new URLSearchParams(window.location.search);
const tripId = params.get("id");

// Fetch JSON
fetch("product.json")
  .then(res => res.json())
  .then(data => {
    const trip = data.find(item => item.id === tripId);
    if (trip) {
      renderTripDetails(trip);
    } else {
      document.body.innerHTML = "<h1 class='text-center text-2xl mt-10'>Trip not found</h1>";
    }
  })
  .catch(err => {
    console.error("Error loading data:", err);
    document.body.innerHTML = "<h1 class='text-center text-2xl mt-10'>Error loading trip data</h1>";
  });









  
  // render fun 
function renderTripDetails(trip) {
  // Hero + Title
  document.querySelectorAll(".trip-title").forEach(el => {
    el.textContent = trip.title;
  });
  if (document.getElementById("trip-hero")) {
    document.getElementById("trip-hero").src = trip.images.hero;
  }

  // Overview
  document.querySelectorAll(".meetingaddress").forEach(el => {
    el.textContent = trip.meetingaddress || "Not provided";
  });
  document.querySelectorAll(".meetingtime").forEach(el => {
    el.textContent = trip.meetingtime || "Not provided";
  });
 
  document.querySelectorAll(".ratingfortrek").forEach(el => {
    el.textContent = trip.rating || "N/A";
  });

  // Quick Stats
  if (document.getElementById("trip-type"))
    document.getElementById("trip-type").textContent = trip.type;

  document.querySelectorAll(".trip-difficulty").forEach(el => {
    el.textContent = trip.difficulty;
  });

  document.querySelectorAll(".trip-duration").forEach(el => {
    el.textContent = trip.duration;
  });

  document.querySelectorAll(".trip-groupSize").forEach(el => {
    el.textContent = trip.groupSize;
  });

  if (document.getElementById("trip-bestTime"))
    document.getElementById("trip-bestTime").textContent = trip.bestTime;

  if (document.getElementById("trip-location"))
    document.getElementById("trip-location").textContent = trip.location;

  document.querySelectorAll(".trip-price").forEach(el => {
    el.textContent = trip.price;
  });

  if (document.getElementById("trip-reviews"))
    document.getElementById("trip-reviews").textContent = trip.reviews;

  // Highlights
  const highlightsEl = document.getElementById("trip-highlights");
  if (highlightsEl) {
    highlightsEl.innerHTML = trip.highlights
      .map(h => `
        <div class="flex items-center space-x-2">
          <span class="text-blue-500">✓</span>
          <span>${h}</span>
        </div>
      `)
      .join("");
  }

  // Dates
  const datesEl = document.getElementById("trip-dates");
  if (datesEl) {
    datesEl.innerHTML = trip.dates
      .map(d => `<span class="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm">${d}</span>`)
      .join("");
  }

  // Gallery
const galleryEl = document.getElementById("trip-gallery");
if (galleryEl) {
  galleryEl.innerHTML = trip.images.gallery
    .map(img => `
      <div class="h-20 rounded-lg overflow-hidden cursor-pointer">
        <img src="${img}" alt="Trip image" class="w-full h-full object-cover thumb-img">
      </div>
    `)
    .join("");

  // Add click listeners to thumbnails
  const mainImage = document.getElementById("trip-main-image");
  galleryEl.querySelectorAll(".thumb-img").forEach(thumb => {
    thumb.addEventListener("click", () => {
      if (mainImage) {
        mainImage.src = thumb.src;
      }
    });
  });
}

  // Days / Itinerary
  const daysEl = document.getElementById("trip-days");
  if (daysEl) {
    daysEl.innerHTML = trip.days
      .map((day, i) => `
        <div class="bg-white rounded-2xl overflow-hidden shadow-custom">
          <div class="relative h-48">
            <img src="${day.image}" alt="Day ${i + 1}" class="w-full h-full object-cover">
            <div class="image-overlay absolute inset-0"></div>
            <div class="absolute bottom-4 left-4">
              <div class="day-badge text-white px-3 py-1 rounded-full text-sm font-medium mb-2">
                DAY ${i + 1}
              </div>
              <h3 class="text-white text-lg font-semibold">${day.title}</h3>
            </div>
            <div class="absolute top-4 right-4">
              <div class="w-8 h-8 bg-white bg-opacity-20 backdrop-blur-sm rounded-full flex items-center justify-center">
                <svg class="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                  <path fill-rule="evenodd" d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" clip-rule="evenodd"></path>
                </svg>
              </div>
            </div>
          </div>
          <div class="p-4">
            <div class="flex items-center space-x-4 text-xs text-gray-500">
              <span>${day.tags.map(t => `<span>${t}</span>`).join(" • ")}</span>
            </div>
          </div>
        </div>
      `)
      .join("");
  }

  // Extra Content
  if (document.getElementById("trip-highlights-text"))
    document.getElementById("trip-highlights-text").textContent = trip.content.highlights;

  if (document.getElementById("trip-startingPoints"))
    document.getElementById("trip-startingPoints").innerHTML = trip.content.startingPoints
      .map(p => `<li>${p}</li>`)
      .join("");

  if (document.getElementById("trip-trekDay"))
    document.getElementById("trip-trekDay").textContent = trip.content.trekDay;
}

