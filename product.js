 // ================================
// MAIN JAVASCRIPT FILE (script.js)
// ================================

// Global variables
let allData = [];
let categoriesData = [];
let destinationsData = [];
let treksData = [];
let categoriesSwiper = null;
let destinationsSwiper = null;
let treksSwiper = null;

// Render categories
function renderCategories(categories) {
    const wrapper = document.querySelector('.categories-swiper .swiper-wrapper');
    if (!wrapper) return;
    wrapper.innerHTML = '';

    categories.forEach(category => {
        wrapper.innerHTML += `
          <div class="swiper-slide">
          <div class="h-56  rounded-t-2xl">
            <img src="${category.images.hero}" 
                 alt="${category.title}" 
                 class="  clip-blob w-full h-full object-cover transition-transform duration-300 "
                 loading="lazy">
          </div>
  <div class="category-card h-auto flex flex-col cursor-pointer transform transition-all duration-300 " 
       data-category-id="${category.id}" 
       data-category-slug="${category.category.toLowerCase()}">


    <div class="flex-1 p-6 flex flex-col justify-center bg-white rounded-b-2xl">
      <h3 class="text-xl font-semibold text-gray-900 text-center mb-2">${category.category}</h3>
     
    </div>
  </div>
</div>

        `;
    });

    if (categoriesSwiper) categoriesSwiper.update();
}

// Render destinations (Trips)
function renderDestinations(destinations) {
    const wrapper = document.querySelector('.destinations-swiper .swiper-wrapper');
    if (!wrapper) return;
    wrapper.innerHTML = '';

    destinations.forEach(destination => {
        wrapper.innerHTML += `
            <div class="swiper-slide">
                <a href="singletrekpage.html?id=${destination.id} ">
                <div class="destination-card h-96 relative cursor-pointer transform transition-all duration-300  clip-blobb" 
                     data-destination-id="${destination.id}">
                    <img src="${destination.images.hero}" 
                         alt="${destination.title}" 
                         class="w-full h-full object-cover rounded-2xl"
                         loading="lazy">
                    <div class="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent rounded-2xl"></div>
                    <div class="absolute bottom-6 left-6 right-6">
                        <h3 class="text-2xl md:text-3xl font-bold text-yellow-400 mb-2">${destination.title}</h3>
                        <p class="text-white text-lg font-medium mb-1">${destination.duration}</p>
                        
                    </div>
                </div>
                </a>

            </div>
        `;
    });

    if (destinationsSwiper) destinationsSwiper.update();
}

// Render treks
function renderTreks(treks) {
    const wrapper = document.querySelector('.treks-swiper .swiper-wrapper');
    if (!wrapper) return;
    wrapper.innerHTML = '';

    treks.forEach(trek => {
        wrapper.innerHTML += `
           <div class="swiper-slide">
  <a href="singletrekpage.html?id=${trek.id}">
    <div class="bg-white rounded-2xl shadow-md overflow-hidden flex flex-col transition-transform duration-300">
      
      <!-- Hero Image -->
      <div class="relative h-52 md:h-56 overflow-hidden">
        <img src="${trek.images.hero}" 
             alt="${trek.title}" 
             class="w-full h-full object-cover rounded-t-2xl clip-blob" />
      </div>

      <!-- Content -->
      <div class="p-4 flex flex-col flex-1">
        
        <!-- Title (independent) -->
        <h3 class="text-lg md:text-xl font-semibold text-gray-800 mb-3">
          ${trek.title}
        </h3>

        <!-- Two Column Layout -->
        <div class="flex flex-col md:flex-row gap-4 flex-1">
          
          <!-- Left side (stacked: location, date, button) -->
          <div class="flex flex-col text-sm text-gray-600 md:w-1/3 gap-2">
            <div class="flex items-center">
              <i class="ri-map-pin-line mr-1"></i> ${trek.location}
            </div>
            <div class="flex items-center">
              <i class="ri-calendar-line mr-1"></i> ${trek.dates[0]}
            </div>
            <button class="flex items-center justify-center gap-2 px-4 py-2 bg-blue-800 text-white text-sm rounded-lg hover:bg-blue-700 transition mt-2 w-full md:w-auto">
              Enquire <i class="ri-phone-line"></i>
            </button>
          </div>

          <!-- Right side (highlights) -->
          <div class="flex-1 text-gray-600 text-sm">
            ${trek.content.highlights}
          </div>

        </div>
      </div>
    </div>
  </a>
</div>

        `;
    });

    if (treksSwiper) treksSwiper.update();
}

// Fetch data
async function fetchData() {
    const response = await fetch('product.json');
    if (!response.ok) throw new Error(`HTTP error ${response.status}`);
    return await response.json();
}

// Init Swipers
function initializeSwipers() {
    if (categoriesSwiper) categoriesSwiper.destroy(true, true);
    if (destinationsSwiper) destinationsSwiper.destroy(true, true);
    if (treksSwiper) treksSwiper.destroy(true, true);

    categoriesSwiper = new Swiper('.categories-swiper', {
        slidesPerView: 1,
        spaceBetween: 20,
        loop: true,
        autoplay: { delay: 2000, disableOnInteraction: false },
        breakpoints: {
            640: { slidesPerView: 2, spaceBetween: 20 },
            1024: { slidesPerView: 4, spaceBetween: 30 }
        }
    });

    destinationsSwiper = new Swiper('.destinations-swiper', {
        slidesPerView: 1,
        spaceBetween: 20,
        loop: true,
        autoplay: { delay: 2500, disableOnInteraction: false },
        breakpoints: {
            640: { slidesPerView: 2, spaceBetween: 20 },
            1024: { slidesPerView: 3, spaceBetween: 30 }
        }
    });

    treksSwiper = new Swiper('.treks-swiper', {
        slidesPerView: 1.1,
        spaceBetween: 20,
        loop: true,
        pagination: {
            el: ".treks-pagination",
            clickable: true,
        },
        navigation: {
            nextEl: ".treks-next",
            prevEl: ".treks-prev",
        },
        breakpoints: {
            640: { slidesPerView: 2, spaceBetween: 20 },
            1024: { slidesPerView: 3, spaceBetween: 30 },
            1280: { slidesPerView: 3, spaceBetween: 30 },
        }
    });
}

// Main Init
document.addEventListener('DOMContentLoaded', async () => {
    try {
        showLoading(true);

        allData = await fetchData();

        // filter by category
        categoriesData = allData; // use all as categories section
        destinationsData = allData.filter(item => item.category === "Trip");
        treksData = allData.filter(item => item.category === "Trek");

        renderCategories(categoriesData);
        renderDestinations(destinationsData);
        renderTreks(treksData);

        initializeSwipers();
        showLoading(false);
    } catch (error) {
        console.error("Failed to load data:", error);
        alert("Failed to load data. Please refresh the page.");
        showLoading(false);
    }
});

// Loader utility
function showLoading(show = true) {
    document.querySelectorAll('.loading-spinner')
        .forEach(el => el.style.display = show ? 'block' : 'none');
}
