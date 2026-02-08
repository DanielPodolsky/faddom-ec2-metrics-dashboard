import { useState } from "react";
import { Datepicker } from "flowbite-react";

interface FormProps {
  handleSubmit: (
    ipAddress: string,
    startDate: Date,
    endDate: Date,
    period: string,
  ) => Promise<void>;
}

export default function Form({ handleSubmit }: FormProps) {
  const [ipAddress, setIpAddress] = useState("");
  const [startDate, setStartDate] = useState<Date>(new Date());
  const [endDate, setEndDate] = useState<Date>(new Date());
  const [startTime, setStartTime] = useState("");
  const [endTime, setEndTime] = useState("");
  const [period, setPeriod] = useState("");

  return (
    <section className="text-center mt-4">
      <h1 className="text-xl md:text-3xl font-bold">
        Get Metrics of AWS EC2 Instances
      </h1>
      <form
        className="flex flex-col items-center gap-2 mt-4 md:gap-4 md:mt-6"
        onSubmit={(e) => {
          e.preventDefault();
          const fullStartDateTime = new Date(
            startDate.getFullYear(),
            startDate.getMonth(),
            startDate.getDate(),
            parseInt(startTime.split(":")[0]),
            parseInt(startTime.split(":")[1]),
          );
          const fullEndDateTime = new Date(
            endDate.getFullYear(),
            endDate.getMonth(),
            endDate.getDate(),
            parseInt(endTime.split(":")[0]),
            parseInt(endTime.split(":")[1]),
          );
          handleSubmit(ipAddress, fullStartDateTime, fullEndDateTime, period);
        }}
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 flex-wrap justify-center items-center">
          <div className="border-2 shadow-[4px_4px_black] p-4">
            <label className="block mb-1 font-semibold" htmlFor="ipAddress">
              IP Address:
            </label>
            <input
              id="ipAddress"
              type="text"
              placeholder="Enter IP address"
              onBlur={(e) => setIpAddress(e.target.value)}
              required
              className=" border rounded px-3 py-2 focus:ring focus:border-blue-500"
              autoComplete="off"
            />
          </div>

          <div className="border-2 shadow-[4px_4px_black] p-4">
            <label className="block mb-1 font-semibold" htmlFor="period">
              Period:
            </label>
            <input
              id="period"
              type="number"
              placeholder="Enter period"
              onBlur={(e) => setPeriod(e.target.value)}
              required
              className="border rounded px-3 py-2 focus:ring focus:border-blue-500"
            />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4 px-4">
          <div>
            <div>
              <h2 className="text-start text-sm font-semibold">Start Date</h2>
              <Datepicker
                onChange={(date) => date && setStartDate(date)}
                className="w-fit"
                title="Start Date"
                required
              />
            </div>
            <div>
              <label htmlFor="startTime">Start Time:</label>
              <input
                id="startTime"
                type="time"
                onBlur={(e) => setStartTime(e.target.value)}
                required
              />
            </div>
          </div>

          <div>
            <div>
              <h2 className="text-start text-sm font-semibold">End Date</h2>
              <Datepicker
                onChange={(date) => date && setEndDate(date)}
                className="w-fit"
                title="End Date"
                required
              />
            </div>
            <div>
              <label htmlFor="endTime">End Time:</label>
              <input
                id="endTime"
                type="time"
                onBlur={(e) => setEndTime(e.target.value)}
                required
              />
            </div>
          </div>
        </div>

        <button
          type="submit"
          className="justify-self-center px-4 py-2 border-2 shadow-[4px_4px_black] rounded cursor-pointer hover:scale-105 transition-transform hover:bg-black hover:text-white hover:border-none hover:shadow-none"
        >
          Fetch Metrics
        </button>
      </form>
    </section>
  );
}
