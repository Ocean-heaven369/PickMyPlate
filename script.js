/***********************
 * PAGE ELEMENTS
 ***********************/
const loginPage = document.getElementById("loginPage");
const preferencesPage = document.getElementById("preferencesPage");

const loginBtn = document.getElementById("loginBtn");
const logoutBtn = document.getElementById("logoutBtn");
const searchBtn = document.getElementById("searchBtn");

const restaurantGrid = document.getElementById("restaurantGrid");
const quoteElement = document.getElementById("quoteText");
const locationInput = document.getElementById("locationInput");
const distanceInput = document.getElementById("distanceInput");

let map;
let autocomplete;
let selectedLocation = null;

/***********************
 * LOGIN / LOGOUT
 ***********************/
loginBtn.addEventListener("click", () => {
  const username = document.getElementById("username").value;
  const password = document.getElementById("password").value;

  if (!username || !password) {
    alert("Please enter username and password");
    return;
  }

  loginPage.classList.remove("active");
  preferencesPage.classList.add("active");
});

logoutBtn.addEventListener("click", () => {
  preferencesPage.classList.remove("active");
  loginPage.classList.add("active");
});

/***********************
 * CHANGING QUOTES
 ***********************/
const quotes = [
  "No more food debates 🍽️",
  "Swipe. Match. Eat 😋",
  "Because choosing food shouldn't be hard",
  "Find the perfect plate together",
  "Good food, great company",
  "Your cravings, sorted",
  "One decision. Everyone happy."
];

let quoteIndex = 0;

function changeQuote() {
  if (!quoteElement) return;

  quoteElement.style.opacity = 0;
  setTimeout(() => {
    quoteElement.textContent = quotes[quoteIndex];
    quoteElement.style.opacity = 1;
    quoteIndex = (quoteIndex + 1) % quotes.length;
  }, 500);
}

changeQuote();
setInterval(changeQuote, 3000);

/***********************
 * GOOGLE PLACES AUTOCOMPLETE
 ***********************/
window.addEventListener("load", () => {
  autocomplete = new google.maps.places.Autocomplete(locationInput, {
    types: ["geocode"],
  });

  autocomplete.addListener("place_changed", () => {
    const place = autocomplete.getPlace();

    if (!place.geometry) {
      alert("Please select a location from the suggestions");
      return;
    }

    selectedLocation = place.geometry.location;
  });
});

/***********************
 * SEARCH BUTTON
 ***********************/
searchBtn.addEventListener("click", () => {
  const distanceKm = distanceInput.value || 5;

  if (!selectedLocation) {
    alert("Please select a location from the suggestions");
    return;
  }

  initMap(selectedLocation, distanceKm);
});

/***********************
 * INIT MAP
 ***********************/
function initMap(location, distanceKm) {
  map = new google.maps.Map(document.getElementById("map"), {
    center: location,
    zoom: 14,
  });

  new google.maps.Marker({
    position: location,
    map,
    title: "Selected Location",
  });

  findRestaurants(location, distanceKm);
}

/***********************
 * FIND REAL RESTAURANTS
 ***********************/
function findRestaurants(location, distanceKm) {
  const service = new google.maps.places.PlacesService(map);

  service.nearbySearch(
    {
      location,
      radius: distanceKm * 1000,
      type: "restaurant",
    },
    handleResults
  );
}

/***********************
 * HANDLE API RESPONSE
 ***********************/
function handleResults(results, status) {
  if (status === google.maps.places.PlacesServiceStatus.OK) {
    displayRestaurants(results);
  } else {
    alert("No restaurants found nearby");
  }
}

/***********************
 * DISPLAY RESTAURANTS
 ***********************/
function displayRestaurants(restaurants) {
  restaurantGrid.innerHTML = "";

  restaurants.forEach((place) => {
    const card = document.createElement("div");
    card.className = "card";

    const image = place.photos
      ? place.photos[0].getUrl({ maxWidth: 400 })
      : "https://images.unsplash.com/photo-1555396273-367ea4eb4db5";

    card.innerHTML = `
      <img src="${image}" alt="Restaurant">
      <div class="card-content">
        <h4>${place.name}</h4>
        <p>${place.vicinity || "Address not available"}</p>
        <span class="rating">⭐ ${place.rating || "N/A"}</span>
      </div>
    `;

    /***********************
     * 🔽 ADDITION: OPEN RESERVATION PAGE
     ***********************/
    card.addEventListener("click", () => {
      localStorage.setItem("restaurantName", place.name);
      localStorage.setItem("restaurantAddress", place.vicinity || "");
      localStorage.setItem(
        "restaurantLat",
        place.geometry.location.lat()
      );
      localStorage.setItem(
        "restaurantLng",
        place.geometry.location.lng()
      );

      window.location.href = "reservation.html";
    });
    /***********************
     * 🔼 END ADDITION
     ***********************/

    restaurantGrid.appendChild(card);

    new google.maps.Marker({
      position: place.geometry.location,
      map,
      title: place.name,
    });
  });
}
