import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Tooltip,
  Legend,
} from "chart.js";

import { Bar } from "react-chartjs-2";

ChartJS.register(CategoryScale, LinearScale, BarElement, Tooltip, Legend);

const TaskChart = ({ taskReport }) => {
  const data = {
    labels: taskReport.map((item) => item.status),

    datasets: [
      {
        label: "Tasks",

        data: taskReport.map((item) => item.count),

        backgroundColor: ["#3b82f6", "#f59e0b", "#22c55e"],
      },
    ],
  };

  const options = {
    responsive: true,

    plugins: {
      legend: {
        position: "top",
      },
    },
  };

  return (
    <div
      style={{
        background: "#fff",
        padding: "20px",
        borderRadius: "10px",
        marginBottom: "30px",
      }}
    >
      <h2
        style={{
          marginBottom: "20px",
        }}
      >
        Task Status
      </h2>

      <Bar data={data} options={options} />
    </div>
  );
};

export default TaskChart;
