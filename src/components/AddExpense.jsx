import { useState } from "react";

const monthOptions = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];

function AddExpense({ addTransaction }) {
  const [name, setName] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("Food");
  const [month, setMonth] = useState(new Date().toLocaleString("default", { month: "short" })); // default = current month

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name || !amount) return;

    addTransaction({
      name,
      amount: parseFloat(amount),
      category,
      month,
    });

    setName("");
    setAmount("");
  };

  return (
    <form
      onSubmit={handleSubmit}
      style={{
        display: "flex",
        flexDirection: "column",
        gap: "10px",
        marginBottom: "20px",
        padding: "15px",
        borderRadius: "12px",
        background: "#f3f4f6",
      }}
    >
      <input
        type="text"
        placeholder="Expense name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        style={{ padding: "10px", borderRadius: "8px", border: "1px solid #d1d5db" }}
      />

      <input
        type="number"
        placeholder="Amount"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
        style={{ padding: "10px", borderRadius: "8px", border: "1px solid #d1d5db" }}
      />

      {/* Category Dropdown */}
      <select
        value={category}
        onChange={(e) => setCategory(e.target.value)}
        style={{ padding: "10px", borderRadius: "8px", border: "1px solid #d1d5db" }}
      >
        <option>Food</option>
        <option>Transport</option>
        <option>Entertainment</option>
        <option>Bills</option>
        <option>Other</option>
      </select>

      {/* Month Dropdown */}
      <select
        value={month}
        onChange={(e) => setMonth(e.target.value)}
        style={{ padding: "10px", borderRadius: "8px", border: "1px solid #d1d5db" }}
      >
        {monthOptions.map((m) => (
          <option key={m} value={m}>{m}</option>
        ))}
      </select>

      <button
        type="submit"
        style={{
          padding: "10px",
          background: "black",
          color: "white",
          borderRadius: "8px",
          fontWeight: "bold",
          cursor: "pointer",
        }}
      >
        Add Expense
      </button>
    </form>
  );
}

export default AddExpense;
