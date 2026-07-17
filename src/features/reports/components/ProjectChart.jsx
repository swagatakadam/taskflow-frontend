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

const ProjectChart = ({ projectReport }) => {
  const data = {
    labels: projectReport.map((project) => project.name),

    datasets: [
      {
        label: "Progress (%)",

        data: projectReport.map((project) => project.progress),

        backgroundColor: "#3b82f6",
      },
    ],
  };

  const options = {
    responsive: true,

    scales: {
      y: {
        beginAtZero: true,

        max: 100,
      },
    },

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
        Project Progress
      </h2>

      <Bar data={data} options={options} />
    </div>
  );
};

export default ProjectChart;
