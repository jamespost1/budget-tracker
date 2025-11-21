import React from "react";

function CategorySummary({ transactions }) {
  const summary = transactions.reduce((acc, tx) => {
    acc[tx.category] = (acc[tx.category] || 0) + tx.amount;
    return acc;
  }, {});

  return (
    <div style={{
      marginBottom: "20px",
      padding: "15px",
      borderRadius: "12px",
      background: "#f9fafb",
      boxShadow: "0 2px 8px rgba(0,0,0,0.1)"
    }}>
      <h3 style={{ marginBottom: "10px" }}>Category Summary</h3>
      <ul style={{ listStyle: "none", padding: 0 }}>
        {Object.entries(summary).map(([cat, amt]) => (
          <li key={cat} style={{ marginBottom: "5px", fontWeight: "bold" }}>
            {cat}: <span style={{ color: "#111827" }}>${amt.toFixed(2)}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default CategorySummary;
