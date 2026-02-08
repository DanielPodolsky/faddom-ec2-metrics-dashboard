import { Router } from "express";
import { validateData } from "../utility/validateData.js";
import { resolveIpToInstanceId } from "../services/ec2Service.js";
import { fetchCpuMetrics } from "../services/cloudwatchService.js";

const router = Router();

router.get("/metrics", validateData, async (req, res) => {
  const { ipAddress, startDate, endDate, period } = req.query;

  try {
    // Query params validated by middleware — casting to satisfy TypeScript
    const instanceId = await resolveIpToInstanceId(String(ipAddress));
    const datapoints = await fetchCpuMetrics(
      instanceId,
      new Date(String(startDate)),
      new Date(String(endDate)),
      Number(period),
    );
    res.json({ instanceId, datapoints });
  } catch (error) {
    if (error instanceof Error) {
      return res.status(500).json({ error: error.message });
    }
    return res.status(500).json({ error: "An unknown error occurred" });
  }
});

export default router;
