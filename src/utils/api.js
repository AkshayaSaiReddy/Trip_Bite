// TheMealDB API — Free, no key needed

// For Indian cities — search by category instead (more results)
const indianCities = [
  "mumbai", "delhi", "bangalore", "bengaluru", "hyderabad",
  "chennai", "kolkata", "pune", "ahmedabad", "jaipur",
  "india", "indian"
];

// Maps city name to cuisine area for non-Indian cities
const cityToArea = {
  rome: "Italian",
  milan: "Italian",
  venice: "Italian",
  paris: "French",
  lyon: "French",
  tokyo: "Japanese",
  osaka: "Japanese",
  kyoto: "Japanese",
  bangkok: "Thai",
  beijing: "Chinese",
  shanghai: "Chinese",
  london: "British",
  manchester: "British",
  mexico: "Mexican",
  toronto: "Canadian",
  athens: "Greek",
  madrid: "Spanish",
  barcelona: "Spanish",
  cairo: "Egyptian",
  tunis: "Tunisian",
  amsterdam: "Dutch",
  taipei: "Taiwanese",
  istanbul: "Turkish",
  ankara: "Turkish",
  marrakech: "Moroccan",
  casablanca: "Moroccan",
  lagos: "Kenyan",
  nairobi: "Kenyan",
  dallas: "American",
  newyork: "American",
  "new york": "American",
  houston: "American",
  portland: "American",
  sydney: "Australian",
  melbourne: "Australian",
  warsaw: "Polish",
  moscow: "Russian",
  lima: "Peruvian",
  hanoi: "Vietnamese",
  ho: "Vietnamese",
  amsterdam: "Dutch",
  zagreb: "Croatian",
};

// Maps city to lat/lng for map
const cityCoordinates = {
  mumbai: [19.076, 72.8777],
  delhi: [28.6139, 77.209],
  bangalore: [12.9716, 77.5946],
  bengaluru: [12.9716, 77.5946],
  hyderabad: [17.385, 78.4867],
  chennai: [13.0827, 80.2707],
  kolkata: [22.5726, 88.3639],
  pune: [18.5204, 73.8567],
  ahmedabad: [23.0225, 72.5714],
  jaipur: [26.9124, 75.7873],
  rome: [41.9028, 12.4964],
  milan: [45.4654, 9.1859],
  paris: [48.8566, 2.3522],
  tokyo: [35.6762, 139.6503],
  osaka: [34.6937, 135.5023],
  bangkok: [13.7563, 100.5018],
  beijing: [39.9042, 116.4074],
  shanghai: [31.2304, 121.4737],
  london: [51.5074, -0.1278],
  mexico: [19.4326, -99.1332],
  toronto: [43.6532, -79.3832],
  athens: [37.9838, 23.7275],
  madrid: [40.4168, -3.7038],
  cairo: [30.0444, 31.2357],
  tunis: [36.8065, 10.1815],
  amsterdam: [52.3676, 4.9041],
  taipei: [25.0330, 121.5654],
  istanbul: [41.0082, 28.9784],
  marrakech: [31.6295, -7.9811],
  sydney: [-33.8688, 151.2093],
  melbourne: [-37.8136, 144.9631],
};

// Special function for Indian cities — search multiple categories
// and filter for Indian-style dishes by keyword
const fetchIndianMeals = async () => {
  // Search these keywords one by one and combine results
  const indianKeywords = ["chicken tikka", "biryani", "dal", "paneer", "curry", "masala"];
  
  const allMeals = [];
  const seenIds = new Set();

  for (const keyword of indianKeywords) {
    try {
      const response = await fetch(
        `https://www.themealdb.com/api/json/v1/1/search.php?s=${keyword}`
      );
      const data = await response.json();
      if (data.meals) {
        for (const meal of data.meals) {
          if (!seenIds.has(meal.idMeal)) {
            seenIds.add(meal.idMeal);
            allMeals.push(meal);
          }
        }
      }
    } catch (e) {
      // skip failed keyword
    }
    // Stop once we have 6 meals
    if (allMeals.length >= 6) break;
  }

  return allMeals.slice(0, 6);
};

// Main function — called when user searches a city
export const fetchMealsByCity = async (city) => {
  const cityLower = city.toLowerCase().trim();

  // Indian cities — use keyword search
  if (indianCities.includes(cityLower)) {
    const meals = await fetchIndianMeals();
    if (meals.length === 0) {
      throw new Error("Could not load Indian dishes. Please try again.");
    }
    return meals;
  }

  // All other cities — use area filter
  const area = cityToArea[cityLower];
  if (!area) {
    throw new Error(
      `"${city}" is not supported yet. Try: Mumbai, Delhi, Bangalore, Rome, Tokyo, Bangkok, Paris, London, Madrid, Beijing`
    );
  }

  const response = await fetch(
    `https://www.themealdb.com/api/json/v1/1/filter.php?a=${area}`
  );
  const data = await response.json();

  if (!data.meals) {
    throw new Error("No dishes found for this city.");
  }

  return data.meals.slice(0, 6);
};

// Get map coordinates for city
export const getCityCoordinates = (city) => {
  return cityCoordinates[city.toLowerCase().trim()] || null;
};

// Fetch restaurants near coordinates from OpenStreetMap
export const fetchRestaurants = async (lat, lng) => {
  const query = `
    [out:json][timeout:10];
    node["amenity"="restaurant"](around:2000,${lat},${lng});
    out 10;
  `;
  const response = await fetch(
    `https://overpass-api.de/api/interpreter?data=${encodeURIComponent(query)}`
  );
  const data = await response.json();
  return data.elements || [];
};