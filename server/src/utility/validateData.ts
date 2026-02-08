import type { Request, Response, NextFunction } from "express";
import { isValidIp } from "./isValidIp.js";

export function validateData(req: Request, res: Response, next: NextFunction) {
  const { ipAddress, startTime, endTime, period } = req.query;

  if (!ipAddress || !startTime || !endTime || !period) {
    return res.status(400).json({ error: "Missing required query parameters" });
  }

  const periodNumber = Number(period);
  const startTimeDate = new Date(String(startTime));
  const endTimeDate = new Date(String(endTime));

  if (!isValidIp(String(ipAddress))) {
    return res.status(400).json({ error: "Invalid IP address format" });
  }

  // Period must be >= 60 and a multiple of 60 per AWS CloudWatch docs
  if (isNaN(periodNumber) || periodNumber < 60 || periodNumber % 60 !== 0) {
    return res.status(400).json({
      error: "Period number must be a positive multiple of 60 (AWS docs)",
    });
  }

  if (isNaN(startTimeDate.getTime()) || isNaN(endTimeDate.getTime())) {
    return res
      .status(400)
      .json({ error: "Invalid date format for startTime or endTime" });
  }

  if (startTimeDate > endTimeDate) {
    return res
      .status(400)
      .json({ error: "Start time must be before end time" });
  }

  next();
}
