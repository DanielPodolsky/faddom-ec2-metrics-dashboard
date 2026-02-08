import { Chart as ChartJS } from "chart.js/auto";
import { Line } from "react-chartjs-2";

interface DataPoint {
  Timestamp: string;
  Average: number;
  Maximum: number;
  Minimum: number;
}

export default function Chart({
  dataPoints,
  instanceId,
}: {
  dataPoints: DataPoint[];
  instanceId: string;
}) {
  return (
    <section className="mt-8 w-full">
      <Line
        data={{
          labels: dataPoints.map((point) =>
            new Date(point.Timestamp).toLocaleString([], {
              month: "numeric",
              day: "numeric",
              hour: "2-digit",
              minute: "2-digit",
            }),
          ),
          datasets: [
            {
              label: "Average",
              data: dataPoints.map((d) => d.Average),
              borderColor: "blue",
            },
            {
              label: "Maximum",
              data: dataPoints.map((d) => d.Maximum),
              borderColor: "red",
            },
            {
              label: "Minimum",
              data: dataPoints.map((d) => d.Minimum),
              borderColor: "green",
            },
          ],
        }}
        options={{
          plugins: {
            title: {
              display: true,
              text: `CPU Utilization for Instance ${instanceId}`,
            },
            tooltip: {
              callbacks: {
                label(context) {
                  return `${context.dataset.label}: ${context.parsed.y?.toFixed(2)}%`;
                },
              },
            },
          },
          scales: {
            x: {
              ticks: {
                maxRotation: 45,
                minRotation: 45,
              },
              title: {
                display: true,
                text: "Timestamp",
              },
            },
            y: {
              ticks: {
                callback(value) {
                  return value + "%";
                },
              },
              title: {
                display: true,
                text: "CPU Utilization (%)",
              },
            },
          },
        }}
      />
    </section>
  );
}
