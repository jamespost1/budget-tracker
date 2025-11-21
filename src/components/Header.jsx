import React from "react";

function Header({ totalSpent, remainingBudget, monthlyBudget, setMonthlyBudget }) {
  const handleBudgetChange = (e) => {
    const value = parseFloat(e.target.value);
    if (!isNaN(value)) setMonthlyBudget(value);
  };

  return (
    <div
      style={{
        marginBottom: "20px",
        padding: "20px",
        background: "#f9fafb",
        borderRadius: "12px",
        boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
      }}
    >
      <div>
        <h1 style={{ margin: 0, fontSize: "2rem" }}>Budget Tracker</h1>
        <h2 style={{ marginTop: "10px", color: "#111827" }}>Spent: ${totalSpent.toFixed(2)}</h2>
        <h2 style={{ marginTop: "5px", color: remainingBudget < 0 ? "red" : "#10b981" }}>
          Remaining: ${remainingBudget.toFixed(2)}
        </h2>
      </div>

      {/* Editable Budget */}
      <div style={{ textAlign: "right" }}>
        <label style={{ fontWeight: "bold", marginRight: "5px" }}>Monthly Budget:</label>
        <input
          type="number"
          value={monthlyBudget}
          onChange={handleBudgetChange}
          style={{
            padding: "5px 10px",
            borderRadius: "8px",
            border: "1px solid #d1d5db",
            width: "100px",
          }}
        />
      </div>
    </div>
  );
}

export default Header;
