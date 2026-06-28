import { useState } from "react";

function SearchBar({ onSearch, loading }) {
  const [input, setInput] = useState("");

  const handleSearch = () => {
    if (input.trim()) {
      onSearch(input.trim());
    }
  };

  // Allow pressing Enter to search
  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      handleSearch();
    }
  };

  return (
    <div style={styles.container}>
      <h1 style={styles.heading}>🌍 Where are you travelling?</h1>
      <p style={styles.subheading}>
        Discover local foods and restaurants for your next trip
      </p>
      <div style={styles.searchBox}>
        <input
          type="text"
          placeholder="Try: Mumbai, Rome, Tokyo, Bangkok, Paris..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          style={styles.input}
        />
        <button
          onClick={handleSearch}
          disabled={loading}
          style={loading ? styles.buttonDisabled : styles.button}
        >
          {loading ? "Searching..." : "🔍 Explore"}
        </button>
      </div>
      <p style={styles.hint}>
        Supported cities: Mumbai, Delhi, Bangalore, Rome, Tokyo, Bangkok, Paris, London, Beijing, Madrid + more
      </p>
    </div>
  );
}

const styles = {
  container: {
    textAlign: "center",
    padding: "48px 20px 32px",
    background: "linear-gradient(135deg, #FFF5F0 0%, #F0FFF4 100%)",
  },
  heading: {
    fontSize: "36px",
    fontWeight: "700",
    color: "#2d2d2d",
    marginBottom: "8px",
  },
  subheading: {
    fontSize: "16px",
    color: "#666",
    marginBottom: "28px",
  },
  searchBox: {
    display: "flex",
    gap: "12px",
    justifyContent: "center",
    flexWrap: "wrap",
    maxWidth: "600px",
    margin: "0 auto 16px",
  },
  input: {
    flex: 1,
    minWidth: "280px",
    padding: "14px 20px",
    fontSize: "15px",
    border: "2px solid #e2e8f0",
    borderRadius: "12px",
    outline: "none",
    backgroundColor: "white",
  },
  button: {
    padding: "14px 28px",
    fontSize: "15px",
    fontWeight: "600",
    backgroundColor: "#C05621",
    color: "white",
    border: "none",
    borderRadius: "12px",
    cursor: "pointer",
  },
  buttonDisabled: {
    padding: "14px 28px",
    fontSize: "15px",
    fontWeight: "600",
    backgroundColor: "#aaa",
    color: "white",
    border: "none",
    borderRadius: "12px",
    cursor: "not-allowed",
  },
  hint: {
    fontSize: "13px",
    color: "#999",
  },
};

export default SearchBar;