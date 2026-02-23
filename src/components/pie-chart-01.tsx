"use client";
import { Pie } from "react-chartjs-2";
import { useEffect, useState } from "react";
import {
  Chart as ChartJS,
  ArcElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";

ChartJS.register(
  ArcElement,
  Title,
  Tooltip,
  Legend
);

export const options = {
  responsive: true,
  plugins: {
    legend: {
      position: "right" as const,
    },
    title: {
      display: true,
      text: "Chart.js Pie Chart",
    },
  },
};

export async function getData() {
  const res = await fetch("http://localhost:3000/api/graph03/");
  if (!res.ok) {
    throw new Error("Failed to get data");
  }
  return res.json();
}

export function PieChart01() {
  const [data, setData] = useState({
    labels: [] as string[],
    datasets: [
      {
        label: "Dataset 1",
        data: [] as number[],
        borderColor: "rgb(255, 99, 132)",
        backgroundColor: [
          "#FF6384",
          "#36A2EB",
          "#FFCE56",
          "#4BC0C0",
          "#9966FF",
          "#FF9F40",
          "#8BC34A",
          "#E91E63",
          "#00BCD4",
          "#9E9E9E",
        ],
      },
    ],
  });

  useEffect(() => {
    async function fetchData() {
      const jsonData = await getData();
      console.log(jsonData);

      setData({
        labels: jsonData.map(
          (item: { movie_name: string }) => item.movie_name
        ),
        datasets: [
          {
            label: "Dataset 1",
            data: jsonData.map(
              (item: { theaters: number }) => item.theaters
            ),
            borderColor: "rgb(255, 99, 132)",
            backgroundColor: [
          "#FF6384",
          "#36A2EB",
          "#FFCE56",
          "#4BC0C0",
          "#9966FF",
          "#FF9F40",
          "#8BC34A",
          "#E91E63",
          "#00BCD4",
          "#9E9E9E",
        ],
          },
        ],
      });
    }

    fetchData();
  }, []);

  return <Pie data={data} options={options} />;
}
