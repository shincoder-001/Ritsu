import express from "express";
import healthRoutes from "./modules/health/health.routes.js";

const app = express();
console.log("RITSU APP FILE LOADED");

app.use(express.json());

app.use("/api/health", healthRoutes);

export default app;