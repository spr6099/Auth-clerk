import express from "express";
import dotenv from "dotenv";
dotenv.config();
import cors from "cors";
import { clerkMiddleware } from "@clerk/express";
import { connectDB } from "./config/db.js";
import todoRoutes from "./routes/todoRoutes.js";
const app = express();
const PORT = process.env.PORT || 3000;

// middlewares
app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  }),
);

// Use Clerk middleware globally (does NOT protect routes)
app.use(clerkMiddleware());

app.use(express.json({ limit: "20mb" }));
app.use(express.urlencoded({ limit: "20mb", extended: true }));

connectDB();

app.use("/api/todo", todoRoutes);

app.get("/", (req, res) => {
  res.send("API connected");
});

app.listen(PORT, () => {
  console.log(`Server Started on http://localhost:${PORT}`);
});
