import { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import SearchBar from "./components/SearchBar";
import MealList from "./components/MealList";
import MapView from "./components/MapView";
import BucketList from "./components/BucketList";
import { fetchMealsByCity, getCityCoordinates } from "./utils/api";

function App() {
  // Which tab is active — "explore" or "bucketlist"
  const [activeTab, setActiveTab] = useState("explore");

  // Search state
  const [city, setCity] = useState("");
  const [meals, setMeals] = useState([]);
  const [coordinates, setCoordinates] = useState(null);

  // UI state
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Bucket list — load from localStorage on first render
  const [bucketList, setBucketList] = useState(() => {
    const saved = localStorage.getItem("tripbite-bucketlist");
    return saved ? JSON.parse(saved) : [];
  });

  // Save bucket list to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem("tripbite-bucketlist", JSON.stringify(bucketList));
  }, [bucketList]);

  // Called when user clicks Search
  const handleSearch = async (searchCity) => {
    setLoading(true);
    setError("");
    setMeals([]);
    setCoordinates(null);
    setCity(searchCity);

    try {
      // Fetch meals from TheMealDB API
      const mealData = await fetchMealsByCity(searchCity);
      setMeals(mealData);

      // Get map coordinates for this city
      const coords = getCityCoordinates(searchCity);
      if (coords) {
        setCoordinates(coords);
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  // Save a dish to bucket list
  const handleSave = (meal) => {
    const alreadySaved = bucketList.some((item) => item.idMeal === meal.idMeal);
    if (!alreadySaved) {
      setBucketList([...bucketList, { ...meal, savedFromCity: city }]);
    }
  };

  // Remove a dish from bucket list
  const handleRemove = (mealId) => {
    setBucketList(bucketList.filter((item) => item.idMeal !== mealId));
  };

  return (
    <div>
      <Navbar activeTab={activeTab} setActiveTab={setActiveTab} />

      {activeTab === "explore" && (
        <>
          <SearchBar onSearch={handleSearch} loading={loading} />

          {/* Error message */}
          {error && (
            <div style={errorStyle}>
              ⚠️ {error}
            </div>
          )}

          {/* Loading spinner */}
          {loading && (
            <div style={loadingStyle}>
              <p style={{ fontSize: "18px" }}>🔍 Searching for food in {city}...</p>
            </div>
          )}

          {/* Meal cards */}
          {!loading && meals.length > 0 && (
            <MealList
              meals={meals}
              city={city}
              onSave={handleSave}
              bucketList={bucketList}
            />
          )}

          {/* Map */}
          {!loading && coordinates && (
            <MapView coordinates={coordinates} city={city} />
          )}

          {/* Empty state — user searched but nothing found */}
          {!loading && !error && meals.length === 0 && city && (
            <div style={loadingStyle}>
              <p>No results found for "{city}". Try another city!</p>
            </div>
          )}
        </>
      )}

      {activeTab === "bucketlist" && (
        <BucketList bucketList={bucketList} onRemove={handleRemove} />
      )}
    </div>
  );
}

const errorStyle = {
  margin: "20px auto",
  maxWidth: "600px",
  padding: "16px 20px",
  backgroundColor: "#FFF5F5",
  border: "2px solid #FEB2B2",
  borderRadius: "12px",
  color: "#C53030",
  textAlign: "center",
  fontSize: "14px",
};

const loadingStyle = {
  textAlign: "center",
  padding: "48px 20px",
  color: "#666",
};

export default App;