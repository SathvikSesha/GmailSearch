import express from "express";
import authRoutes from "./routes/auth.routes.js";
import emailRoutes from "./routes/email.routes.js";
import cors from "cors";

const app = express();
app.use(
  cors({
    origin: process.env.FRONTEND_URL,
    credentials: true,
  }),
);

app.use(express.json());

app.use("/auth", authRoutes);
app.use("/emails", emailRoutes);

app.get("/", (req, res) => {
  res.status(200).json({ message: "Welcome to Email Search" });
});

export default app;
