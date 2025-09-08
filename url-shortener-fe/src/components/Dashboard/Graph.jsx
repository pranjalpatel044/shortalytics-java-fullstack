import React from "react";
import { Bar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  BarElement,
  CategoryScale,
  LinearScale,
  Legend,
  Tooltip,
  Filler,
} from "chart.js";

ChartJS.register(
  BarElement,
  Tooltip,
  CategoryScale,
  LinearScale,
  Legend,
  Filler
);

const Graph = ({ graphData }) => {
  const labels = graphData?.map((item) => `${item.clickDate}`);
  const userPerDay = graphData?.map((item) => item.count);

  const data = {
    labels:
      graphData.length > 0
        ? labels
        : ["", "", "", "", "", "", "", "", "", "", "", "", "", ""],
    datasets: [
      {
        label: "Total Clicks",
        data:
          graphData?.length > 0
            ? userPerDay
            : [1, 2, 3, 4, 5, 6, 7, 6, 5, 4, 3, 2, 1, 0],
        backgroundColor: (context) => {
          const value = context.raw;
          return value > 5
            ? "rgba(255, 184, 0, 0.9)" // bright yellow
            : "rgba(79, 70, 229, 0.8)"; // blue
        },
        borderRadius: 8, 
        barThickness: 28,
        hoverBackgroundColor: "rgba(255, 99, 132, 0.8)", 
      },
    ],
  };

  const options = {
    maintainAspectRatio: false,
    responsive: true,
    plugins: {
      legend: {
        display: true,
        labels: {
          color: "#FFFFFF",
          font: {
            size: 14,
            weight: "bold",
          },
        },
      
      },
    },
    scales: {
      y: {
        beginAtZero: true,
        ticks: {
          callback: function (value) {
            if (Number.isInteger(value)) {
              return value.toString();
            }
            return "";
          },
        },
        title: {
         display: true,
          text: "Number of Clicks",
          color: "#FFB800", 
          font: { size: 16, weight: "bold" }
        },
        grid: {
          color: "#444",
        },
      },
      x: {
        beginAtZero: true,
        title: {
          display: true,
          text: "Date",
          color: "#FFB800",
          font: { size: 16, weight: "bold" }
        },
        grid: {
          color: "#444",
        },
      },
    },
  };

  return <Bar className="w-full" data={data} options={options} />;
};

export default Graph;
