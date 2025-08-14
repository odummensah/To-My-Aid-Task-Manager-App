import React from "react";
import { Doughnut } from "react-chartjs-2";
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from "chart.js";

ChartJS.register(ArcElement, Tooltip, Legend);

const DoughnutChart = ({ tasks }) => {
  const total = tasks?.length || 0;
  const completed = tasks?.filter((t) => t.completed).length || 0;
  const pending = Math.max(total - completed, 0);

  if (!total) {
    return (
      <div className="text-center text-gray-500">
        No data to display.
      </div>
    );
  }

  const data = {
    labels: ["Completed", "Pending"],
    datasets: [
      {
        label: "Tasks",
        data: [completed, pending],
        backgroundColor: ["#22c55e", "#a78bfa"], // green, purple
        borderColor: ["#16a34a", "#7c3aed"],
        borderWidth: 1,
      },
    ],
  };

  const options = {
    responsive: true,
    cutout: "60%",
    plugins: {
      legend: { position: "bottom" },
      tooltip: { enabled: true },
    },
  };

  return <Doughnut data={data} options={options} />;
};

export default DoughnutChart;
