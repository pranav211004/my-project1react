import React from "react";

function ProductCard({ name, price, status }) {
  return (
    <div style={styles.card}>
      <h3 style={styles.title}>{name}</h3>
      <p>Price: ${price}</p>
      <p>Status: {status}</p>
    </div>
  );
}

const styles = {
  card: {
    border: "1px solid #ddd",
    borderRadius: "10px",
    padding: "15px",
    width: "200px",
    boxShadow: "2px 2px 8px rgba(0,0,0,0.1)",
    margin: "10px",
  },
  title: {
    fontWeight: "bold",
  },
};

export default ProductCard;