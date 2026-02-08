import "dotenv/config";
import express from "express";
import cors from "cors";
import metricRoute from "./routes/metricRoute.js";
import healthRoute from "./routes/healthRoute.js";

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());
app.use("/api", metricRoute);
app.use("/health", healthRoute);

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
