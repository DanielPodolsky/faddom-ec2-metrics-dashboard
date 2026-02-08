import { DescribeInstancesCommand } from "@aws-sdk/client-ec2";
import { ec2Client } from "./awsClients.js";

export async function resolveIpToInstanceId(
  ipAddress: string,
): Promise<string> {
  const command = new DescribeInstancesCommand({
    Filters: [{ Name: "private-ip-address", Values: [ipAddress] }],
  });

  const response = await ec2Client.send(command);
  const reservation = response.Reservations?.[0];
  const instance = reservation?.Instances?.[0];
  const instanceId = instance?.InstanceId;

  if (!instanceId) {
    throw new Error(`No instance found for IP address: ${ipAddress}`);
  }

  return instanceId;
}
