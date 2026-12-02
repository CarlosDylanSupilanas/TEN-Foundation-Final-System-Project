import "dotenv/config";
import express from "express";
import cors from "cors";
import workerRoutes from "./routes/workerRoutes.js"; // 1.1.1
import authRoutes, { getSecret } from "./routes/authRoutes.js";
import qrScanRoutes from "./routes/qrScanRoutes.js"; // 1.1.2
import timeRecordRoutes from "./routes/timeRecordRoutes.js"; // 1.2.1
import attendanceSummaryRoutes from "./routes/attendanceSummaryRoutes.js"; // 1.2.2
import traineeRoutes from "./routes/traineeRoutes.js"; // ADDED
import InventoryRoutes from "./routes/InventoryRoutes.js"; //Added 2.1.1
import ShipmentRoutes from "./routes/ShipmentRoutes.js"; // Added for 2.1.2 Shipment
import ShipmentHistoryRoutes from "./routes/ShipmentHistoryRoutes.js"; // 2.2.1 History Shipment
import ShipmentCountRoutes from "./routes/ShipmentCountRoutes.js"; // ADDED for 2.2.2
import CountResetRoutes from "./routes/CountResetRoutes.js"; // Added for 2.2.2
import TrainingProgramRoutes from "./routes/TrainingProgramRoutes.js";
import ApplicationRoutes from "./routes/ApplicationRoutes.js"; // admin updates trainee application status
import UploadRoutes from "./routes/UploadRoutes.js";

let corsOptions = {
  origin: "http://localhost:5173",
};

getSecret();

const app = express();

app.use(express.json());
app.use(cors(corsOptions));

app.use("/auth", authRoutes);
app.use("/worker", workerRoutes); // 1.1.1
app.use("/logbook", qrScanRoutes); // 1.1.2
app.use("/logbook", timeRecordRoutes);  // 1.2.1
app.use("/worker", attendanceSummaryRoutes); // 1.2.2
app.use("/trainee", traineeRoutes); // ADDED
app.use("/api", InventoryRoutes); // added 2.1.1
app.use("/api", ShipmentRoutes); // Added for 2.1.2 Shipment
app.use("/api", ShipmentHistoryRoutes); // Added for 2.2 Shipment history 2.2.1
app.use("/api", ShipmentCountRoutes); // Added for 2.2.2 Shipment count
app.use("/api", CountResetRoutes); // Added for 2.2.2 Start New Batch
app.use("/api", TrainingProgramRoutes);// added for 2.3.1 for its admin
app.use("/api", ApplicationRoutes); // admin application status
app.use("/api", UploadRoutes);


try {
  const port = 3000;
  app.listen(port, () => {
    console.log(`listening to port ${port}...`);
  });
} catch (e) {
  console.log(e);
}
