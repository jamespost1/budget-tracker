import { useState, useEffect } from "react";
// For unique transaction IDs
import { v4 as uuidv4 } from "uuid";
import Header from "./components/Header";
import AddExpense from "./components/AddExpense";
import ExpenseList from "./components/ExpenseList";
import CategorySummary from "./components/CategorySummary";
import CategoryPieChart from "./components/CategoryPieChart";

const categories = ["All", "Food", "Transport", "Entertainment", "Bills", "Other"];
const months = ["All", "Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

function App() {
  const [transactions, setTransactions] = useState(() => {
    const saved = localStorage.getItem("transactions");
    return saved ? JSON.parse(saved) : [];
  });

  const [categoryFilter, setCategoryFilter] = useState("All");
  const [monthFilter, setMonthFilter] = useState("All");

  // Editable budget stored in state and localStorage
  const [monthlyBudget, setMonthlyBudget] = useState(() => {
    const saved = localStorage.getItem("monthlyBudget");
    return saved ? JSON.parse(saved) : 2000;
  });

  // Add transaction
  const addTransaction = (tx) => {
    const transactionWithId = { id: uuidv4(), ...tx };
    const newTransactions = [transactionWithId, ...transactions];
    setTransactions(newTransactions);
    localStorage.setItem("transactions", JSON.stringify(newTransactions));
  };

  // Edit transaction
  const updateTransaction = (updatedTx) => {
    const newTransactions = transactions.map((tx) =>
      tx.id === updatedTx.id ? updatedTx : tx
    );

    setTransactions(newTransactions);
    localStorage.setItem("transactions", JSON.stringify(newTransactions));
  };

  // Delete transaction
  const deleteTransaction = (id) => {
    const newTransactions = transactions.filter((tx) => tx.id !== id);
    setTransactions(newTransactions);
    localStorage.setItem("transactions", JSON.stringify(newTransactions));
  };

  const handleDelete = (index) => {
    const newTx = transactions.filter((_, i) => i !== index);
    setTransactions(newTx);
    localStorage.setItem("transactions", JSON.stringify(newTx));
  };

  const handleEdit = (tx, index) => {
    const newName = prompt("Edit name:", tx.name);
    const newAmount = prompt("Edit amount:", tx.amount);
    const newCategory = prompt("Edit category:", tx.category);
    const newMonth = prompt("Edit month:", tx.month);

    const updated = {
      ...tx,
      name: newName || tx.name,
      amount: parseFloat(newAmount) || tx.amount,
      category: newCategory || tx.category,
      month: newMonth || tx.month,
    };

    const newList = [...transactions];
    newList[index] = updated;

    setTransactions(newList);
    localStorage.setItem("transactions", JSON.stringify(newList));
  };



  useEffect(() => {
    localStorage.setItem("transactions", JSON.stringify(transactions));
  }, [transactions]);

  useEffect(() => {
    localStorage.setItem("monthlyBudget", JSON.stringify(monthlyBudget));
  }, [monthlyBudget]);

  const filteredTransactions = transactions.filter((tx) => {
    const categoryMatch = categoryFilter === "All" || tx.category === categoryFilter;
    const monthMatch = monthFilter === "All" || tx.month === monthFilter;
    return categoryMatch && monthMatch;
  });

  const totalSpent = filteredTransactions.reduce((sum, tx) => sum + tx.amount, 0);
  const remainingBudget = monthlyBudget - totalSpent;

  return (
    <div style={{ padding: "20px", maxWidth: "900px", margin: "auto" }}>
      <Header
        totalSpent={totalSpent}
        remainingBudget={remainingBudget}
        monthlyBudget={monthlyBudget}
        setMonthlyBudget={setMonthlyBudget}
      />

      <AddExpense addTransaction={addTransaction} />

      {/* Filters */}
      <div style={{ marginBottom: "20px", display: "flex", gap: "10px", flexWrap: "wrap" }}>

        {/* Category Filter Dropdown */}
        <div>
          <label style={{ marginRight: "5px", fontWeight: "bold" }}>Category:</label>
          <select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            style={{ padding: "5px 10px", borderRadius: "8px", border: "1px solid #d1d5db" }}
          >
            {categories.map((cat) => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>
        </div>

        {/* Month Filter Dropdown */}
        <div>
          <label style={{ marginRight: "5px", fontWeight: "bold" }}>Month:</label>
          <select
            value={monthFilter}
            onChange={(e) => setMonthFilter(e.target.value)}
            style={{ padding: "5px 10px", borderRadius: "8px", border: "1px solid #d1d5db" }}
          >
            {months.map((m) => (
              <option key={m} value={m}>{m}</option>
            ))}
          </select>
        </div>
      </div>


      {/* Dashboard flex */}
      <div style={{ display: "flex", gap: "20px" }}>
        <div style={{ flex: 2 }}>
          <CategorySummary transactions={filteredTransactions} />
          <ExpenseList
            transactions={filteredTransactions}
            onEdit={handleEdit}
            onDelete={handleDelete}
          />


        </div>
        <div style={{ flex: 1 }}>
          <CategoryPieChart transactions={filteredTransactions} />
        </div>
      </div>
    </div>
  );
}

export default App;
