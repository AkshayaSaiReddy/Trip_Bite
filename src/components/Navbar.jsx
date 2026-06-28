function Navbar({ activeTab, setActiveTab }) {
  return (
    <nav style={styles.nav}>
      <div style={styles.logo}>🍜 Trip Bite</div>
      <div style={styles.tabs}>
        <button
          style={activeTab === "explore" ? styles.activeTab : styles.tab}
          onClick={() => setActiveTab("explore")}
        >
          🌍 Explore
        </button>
        <button
          style={activeTab === "bucketlist" ? styles.activeTab : styles.tab}
          onClick={() => setActiveTab("bucketlist")}
        >
          ❤️ Bucket List
        </button>
      </div>
    </nav>
  );
}

const styles = {
  nav: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "16px 32px",
    backgroundColor: "#ffffff",
    boxShadow: "0 2px 8px rgba(0,0,0,0.08)",
    position: "sticky",
    top: 0,
    zIndex: 1000,
  },
  logo: {
    fontSize: "22px",
    fontWeight: "700",
    color: "#C05621",
  },
  tabs: {
    display: "flex",
    gap: "8px",
  },
  tab: {
    padding: "8px 20px",
    border: "2px solid #e2e8f0",
    borderRadius: "25px",
    backgroundColor: "white",
    cursor: "pointer",
    fontSize: "14px",
    fontWeight: "500",
    color: "#666",
  },
  activeTab: {
    padding: "8px 20px",
    border: "2px solid #C05621",
    borderRadius: "25px",
    backgroundColor: "#C05621",
    cursor: "pointer",
    fontSize: "14px",
    fontWeight: "500",
    color: "white",
  },
};

export default Navbar;