import MealCard from "./MealCard";

function MealList({ meals, city, onSave, bucketList }) {
  if (!meals.length) return null;

  return (
    <div style={styles.container}>
      <h2 style={styles.heading}>
        🍜 Must-Try Foods in {city}
      </h2>
      <p style={styles.sub}>
        {meals.length} local dishes found
      </p>
      <div style={styles.grid}>
        {meals.map((meal) => (
          <MealCard
            key={meal.idMeal}
            meal={meal}
            onSave={onSave}
            isSaved={bucketList.some((item) => item.idMeal === meal.idMeal)}
          />
        ))}
      </div>
    </div>
  );
}

const styles = {
  container: {
    padding: "32px 32px 16px",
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
    marginBottom: "24px",
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))",
    gap: "20px",
  },
};

export default MealList;