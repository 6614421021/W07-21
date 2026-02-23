"use client";
import { Bar } from "react-chartjs-2";
import { useEffect, useState } from "react";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

export const options = {
  responsive: true,
  plugins: {
    legend: {
      position: "top" as const,
    },
    title: {
      display: true,
      text: "Chart.js Bar Chart",
    },
  },
};

export async function getData() {
  const res = await fetch("http://localhost:3000/api/graph02/");
  if (!res.ok) {
    throw new Error("Failed to get data");
  }
  return res.json();
}

export function BarChart01() {
  const [data, setData] = useState({
    labels: [] as string[],
    datasets: [
      {
        label: "Dataset 1",
        data: [] as number[],
        borderColor: "rgb(255, 99, 132)",
        backgroundColor: "rgba(255, 99, 132, 0.5)",
      },
    ],
  });

  useEffect(() => {
    async function fetchData() {
      const jsonData = await getData();
      console.log(jsonData);

      setData({
        labels: jsonData.map(
          (item: { distributor: string }) => item.distributor
        ),
        datasets: [
          {
            label: "Dataset 1",
            data: jsonData.map(
              (item: { sum_total_gross: number }) => item.sum_total_gross
            ),
            borderColor: "rgb(255, 99, 132)",
            backgroundColor: "rgba(255, 99, 132, 0.5)",
          },
        ],
      });
    }

    fetchData();
  }, []);

  return <Bar data={data} options={options} />;
}
