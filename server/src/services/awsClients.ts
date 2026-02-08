import { EC2Client } from "@aws-sdk/client-ec2";
import { CloudWatchClient } from "@aws-sdk/client-cloudwatch";

const region = process.env.AWS_REGION;
const accessKeyId = process.env.AWS_ACCESS_KEY_ID;
const secretAccessKey = process.env.AWS_SECRET_ACCESS_KEY;

if (!region || !accessKeyId || !secretAccessKey) {
  throw new Error(
    "AWS credentials and region must be set in environment variables.",
  );
}

// aws-sdk clients will auto-load credentials from environment variables.
// above I have only checked for the presence of these variables to provide a clearer error message if they are missing. The clients will still work without explicitly passing credentials here, as long as the environment variables are set.
// region is passed for better readability.
export const ec2Client = new EC2Client({ region });
export const cloudWatchClient = new CloudWatchClient({ region });
