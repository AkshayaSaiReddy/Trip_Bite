function BucketList({ bucketList, onRemove }) {
  if (bucketList.length === 0) {
    return (
      <div style={styles.empty}>
        <p style={styles.emptyIcon}>🍽️</p>
        <h2 style={styles.emptyTitle}>Your bucket list is empty!</h2>
        <p style={styles.emptyText}>
          Go to Explore, search a city, and save dishes you want to try.
        </p>
      </div>
    );
  }

  return (
    <div style={styles.container}>
      <h2 style={styles.heading}>❤️ Your Food Bucket List</h2>
      <p style={styles.sub}>{bucketList.length} dishes saved</p>
      <div style={styles.grid}>
        {bucketList.map((meal) => (
          <div key={meal.idMeal} style={styles.card}>
            <img
              src={meal.strMealThumb}
              alt={meal.strMeal}
              style={styles.image}
            />
            <div style={styles.content}>
              <span style={styles.cityTag}>📍 {meal.savedFromCity}</span>
              <h3 style={styles.title}>{meal.strMeal}</h3>
              <button
                onClick={() => onRemove(meal.idMeal)}
                style={styles.removeBtn}
              >
                🗑️ Remove
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

const styles = {
  container: {
    padding: "32px",
    maxWidth: "1200px",
    margin: "0 auto",
  },
  heading: {
    fontSize: "28px",
    fontWeight: "700",
    marginBottom: "6px",
    color: "#2d2d2d",
  },
  sub: {
    fontSize: "14px",
    color: "#888",
    marginBottom: "24px",
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))",
    gap: "20px",
  },
  card: {
    backgroundColor: "white",
    borderRadius: "16px",
    overflow: "hidden",
    boxShadow: "0 4px 16px rgba(0,0,0,0.08)",
  },
  image: {
    width: "100%",
    height: "180px",
    objectFit: "cover",
  },
  content: {
    padding: "16px",
  },
  cityTag: {
    fontSize: "11px",
    backgroundColor: "#FFF5F0",
    color: "#C05621",
    padding: "3px 8px",
    borderRadius: "20px",
    fontWeight: "600",
    display: "inline-block",
    marginBottom: "8px",
  },
  title: {
    fontSize: "15px",
    fontWeight: "600",
    marginBottom: "12px",
    color: "#2d2d2d",
  },
  removeBtn: {
    width: "100%",
    padding: "8px",
    backgroundColor: "#fff",
    color: "#e53e3e",
    border: "2px solid #e53e3e",
    borderRadius: "8px",
    cursor: "pointer",
    fontSize: "13px",
    fontWeight: "600",
  },
  empty: {
    textAlign: "center",
    padding: "80px 20px",
  },
  emptyIcon: { fontSize: "60px", marginBottom: "16px" },
  emptyTitle: { fontSize: "22px", fontWeight: "600", marginBottom: "8px" },
  emptyText: { fontSize: "15px", color: "#888" },
};

export default BucketList;