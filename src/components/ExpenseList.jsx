import { useState } from "react";

function ExpenseList({ transactions, onEdit, onDelete }) {
  const [openMenuId, setOpenMenuId] = useState(null);

  const toggleMenu = (id) => {
    setOpenMenuId(openMenuId === id ? null : id);
  };

  return (
    <div
      style={{
        marginTop: "20px",
        background: "#fff",
        padding: "15px",
        borderRadius: "12px",
        boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
      }}
    >
      <h2 style={{ marginBottom: "15px" }}>Expenses</h2>

      {transactions.map((tx, i) => (
        <div
          key={i}
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            padding: "10px 0",
            borderBottom: "1px solid #e5e7eb",
          }}
        >
          {/* LEFT SIDE: name + details */}
          <div>
            <div style={{ fontWeight: "500" }}>{tx.name}</div>
            <div style={{ fontSize: "0.9rem", color: "#6b7280" }}>
              ${tx.amount.toFixed(2)}  {tx.category}  {tx.month}
            </div>
          </div>

          {/* RIGHT SIDE: three-dot menu */}
          <div style={{ position: "relative" }}>
            <button
              onClick={() => toggleMenu(i)}
              style={{
                background: "none",
                border: "none",
                fontSize: "1.5rem",
                cursor: "pointer",
                padding: "5px",
              }}
            >
              ⋮
            </button>

            {openMenuId === i && (
              <div
                style={{
                  position: "absolute",
                  right: 0,
                  top: "30px",
                  background: "white",
                  border: "1px solid #d1d5db",
                  borderRadius: "8px",
                  boxShadow: "0 4px 10px rgba(0,0,0,0.15)",
                  width: "120px",
                  zIndex: 10,
                }}
              >
                <button
                  onClick={() => {
                    onEdit(tx, i);
                    setOpenMenuId(null);
                  }}
                  style={{
                    width: "100%",
                    padding: "10px",
                    background: "white",
                    border: "none",
                    textAlign: "left",
                    cursor: "pointer",
                  }}
                >
                  Edit
                </button>

                <button
                  onClick={() => {
                    onDelete(i);
                    setOpenMenuId(null);
                  }}
                  style={{
                    width: "100%",
                    padding: "10px",
                    background: "white",
                    border: "none",
                    textAlign: "left",
                    cursor: "pointer",
                    color: "red",
                  }}
                >
                  Delete
                </button>
              </div>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}

export default ExpenseList;
