import { useState } from "react";
import Chart from "./components/Chart";
import Form from "./components/Form";
import { Spinner } from "flowbite-react";

const BASE_URL = import.meta.env.VITE_BASE_URL;

function App() {
  const [dataPoints, setDataPoints] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<Error | null>(null);
  const [instanceId, setInstanceId] = useState("");

  async function handleSubmit(
    ipAddress: string,
    startDate: Date,
    endDate: Date,
    period: string,
  ): Promise<void> {
    setLoading(true);
    setError(null);
    setDataPoints([]);
    try {
      const response = await fetch(
        `${BASE_URL}/api/metrics?ipAddress=${encodeURIComponent(ipAddress)}&startDate=${encodeURIComponent(startDate?.toISOString())}&endDate=${encodeURIComponent(endDate?.toISOString())}&period=${encodeURIComponent(period)}`,
      );

      if (!response.ok) {
        try {
          const errorData = await response.json();
          throw new Error(errorData.error || "Failed to fetch metrics");
        } catch (error) {
          throw new Error(
            error instanceof Error ? error.message : "Failed to fetch metrics",
          );
        }
      }

      const data = await response.json();
      setDataPoints(data.datapoints);
      setInstanceId(data.instanceId);
    } catch (error) {
      setError(
        error instanceof Error ? error : new Error("An unknown error occurred"),
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="max-w-full md:max-w-[1600px] my-0 mx-auto min-h-screen">
      <Form handleSubmit={handleSubmit} />
      {dataPoints.length > 0 && (
        <Chart dataPoints={dataPoints} instanceId={instanceId} />
      )}
      {loading && (
        <div className="flex justify-center mt-4">
          <Spinner aria-label="Loading..." />
        </div>
      )}
      {error && (
        <p className="text-red-500 text-center mt-4">{error.message}</p>
      )}
      {dataPoints.length === 0 && !loading && !error && (
        <p className="text-gray-500 text-center mt-4">
          No data to display. Please submit the form.
        </p>
      )}
    </main>
  );
}

export default App;
