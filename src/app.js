import express from "express";
import cors from "cors";
import dotenv from "dotenv";

import authRoutes from "./routes/auth.routes.js";

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

// Rutas
app.use("/api/auth", authRoutes);

// Ruta base
app.get("/", (req, res) => {
  res.json({ message: "API funcionando correctamente 🚀" });
});

export default app;
