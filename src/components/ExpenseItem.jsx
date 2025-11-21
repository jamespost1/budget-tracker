import React from "react";

function ExpenseItem({ tx }) {
  const categoryColors = {
    Food: "#f87171",
    Transport: "#60a5fa",
    Entertainment: "#fbbf24",
    Bills: "#34d399",
    Other: "#d1d5db",
  };

  return (
    <li
      style={{
        background: "#fff",
        padding: "12px",
        marginBottom: "10px",
        borderRadius: "12px",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        boxShadow: "0 1px 4px rgba(0,0,0,0.1)",
      }}
    >
      <div>
        <strong>{tx.title}</strong>
        <span
          style={{
            marginLeft: "10px",
            padding: "3px 8px",
            borderRadius: "12px",
            backgroundColor: categoryColors[tx.category] || "#d1d5db",
            color: "#fff",
            fontSize: "12px",
          }}
        >
          {tx.category}
        </span>
      </div>
      <strong>${tx.amount.toFixed(2)}</strong>
    </li>
  );
}

export default ExpenseItem;
