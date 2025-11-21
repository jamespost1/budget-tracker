// src/components/CategoryPieChart.jsx
import React from "react";
import { Pie } from "react-chartjs-2";
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from "chart.js";

ChartJS.register(ArcElement, Tooltip, Legend);

function CategoryPieChart({ transactions }) {
  // Aggregate data per category
  const summary = transactions.reduce((acc, tx) => {
    acc[tx.category] = (acc[tx.category] || 0) + tx.amount;
    return acc;
  }, {});

  const data = {
    labels: Object.keys(summary),
    datasets: [
      {
        data: Object.values(summary),
        backgroundColor: [
          "#f87171", // Food
          "#60a5fa", // Transport
          "#fbbf24", // Entertainment
          "#34d399", // Bills
          "#d1d5db", // Other
        ],
        borderWidth: 1,
      },
    ],
  };

  return (
    <div style={{ marginBottom: "20px" }}>
      <h3>Spending by Category</h3>
      <Pie data={data} />
    </div>
  );
}

export default CategoryPieChart;
