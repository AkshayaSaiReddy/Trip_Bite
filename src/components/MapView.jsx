import { useEffect, useState } from "react";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import { fetchRestaurants } from "../utils/api";

// Fix default marker icon broken in React-Leaflet
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png",
  iconUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png",
  shadowUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png",
});

function MapView({ coordinates, city }) {
  const [restaurants, setRestaurants] = useState([]);
  const [mapLoading, setMapLoading] = useState(true);

  useEffect(() => {
    if (!coordinates) return;

    const loadRestaurants = async () => {
      setMapLoading(true);
      try {
        const data = await fetchRestaurants(coordinates[0], coordinates[1]);
        setRestaurants(data);
      } catch (err) {
        console.log("Restaurant fetch error:", err);
      } finally {
        setMapLoading(false);
      }
    };

    loadRestaurants();
  }, [coordinates]);

  if (!coordinates) return null;

  return (
    <div style={styles.container}>
      <h2 style={styles.heading}>
        📍 Restaurants in {city}
      </h2>
      <p style={styles.sub}>
        {mapLoading
          ? "Loading restaurants..."
          : `${restaurants.length} restaurants found nearby`}
      </p>
      <MapContainer
        center={coordinates}
        zoom={14}
        style={{ height: "420px", width: "100%", borderRadius: "16px" }}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org">OpenStreetMap</a>'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        {restaurants.map((place, index) => (
          <Marker key={index} position={[place.lat, place.lon]}>
            <Popup>
              <strong>{place.tags?.name || "Restaurant"}</strong>
              <br />
              {place.tags?.cuisine && `Cuisine: ${place.tags.cuisine}`}
              <br />
              {place.tags?.["addr:street"] || ""}
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  );
}

const styles = {
  container: {
    padding: "16px 32px 32px",
    maxWidth: "1200px",
    margin: "0 auto",
  },
  heading: {
    fontSize: "26px",
    fontWeight: "700",
    color: "#2d2d2d",
    marginBottom: "6px",
  },
  sub: {
    fontSize: "14px",
    color: "#888",
    marginBottom: "16px",
  },
};

export default MapView;