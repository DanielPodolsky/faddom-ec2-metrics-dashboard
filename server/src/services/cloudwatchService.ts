import {
  GetMetricStatisticsCommand,
  type Datapoint,
} from "@aws-sdk/client-cloudwatch";
import { cloudWatchClient } from "./awsClients.js";

export async function fetchCpuMetrics(
  instanceId: string,
  startDate: Date,
  endDate: Date,
  samplePeriod: number,
): Promise<Datapoint[]> {
  const command = new GetMetricStatisticsCommand({
    Namespace: "AWS/EC2",
    MetricName: "CPUUtilization",
    Dimensions: [{ Name: "InstanceId", Value: instanceId }],
    Statistics: ["Maximum", "Average", "Minimum"],
    StartTime: startDate,
    EndTime: endDate,
    Period: samplePeriod,
  });

  const response = await cloudWatchClient.send(command);
  const datapoints = response.Datapoints || [];

  return datapoints.sort(
    (a, b) => (a.Timestamp?.getTime() || 0) - (b.Timestamp?.getTime() || 0),
  );
}
