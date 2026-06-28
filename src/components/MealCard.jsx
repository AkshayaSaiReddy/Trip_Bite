function MealCard({ meal, onSave, isSaved }) {
  return (
    <div style={styles.card}>
      <img
        src={meal.strMealThumb}
        alt={meal.strMeal}
        style={styles.image}
      />
      <div style={styles.content}>
        <h3 style={styles.title}>{meal.strMeal}</h3>
        <p style={styles.category}>
          🍽️ {meal.strCategory || "Local Dish"}
        </p>
        <button
          onClick={() => onSave(meal)}
          style={isSaved ? styles.savedBtn : styles.saveBtn}
        >
          {isSaved ? "❤️ Saved!" : "🤍 Save to Bucket List"}
        </button>
      </div>
    </div>
  );
}

const styles = {
  card: {
    backgroundColor: "white",
    borderRadius: "16px",
    overflow: "hidden",
    boxShadow: "0 4px 16px rgba(0,0,0,0.08)",
    transition: "transform 0.2s",
    cursor: "default",
  },
  image: {
    width: "100%",
    height: "200px",
    objectFit: "cover",
  },
  content: {
    padding: "16px",
  },
  title: {
    fontSize: "16px",
    fontWeight: "600",
    marginBottom: "6px",
    color: "#2d2d2d",
  },
  category: {
    fontSize: "13px",
    color: "#888",
    marginBottom: "14px",
  },
  saveBtn: {
    width: "100%",
    padding: "10px",
    backgroundColor: "#FFF5F0",
    color: "#C05621",
    border: "2px solid #C05621",
    borderRadius: "10px",
    cursor: "pointer",
    fontSize: "13px",
    fontWeight: "600",
  },
  savedBtn: {
    width: "100%",
    padding: "10px",
    backgroundColor: "#C05621",
    color: "white",
    border: "2px solid #C05621",
    borderRadius: "10px",
    cursor: "pointer",
    fontSize: "13px",
    fontWeight: "600",
  },
};

export default MealCard;