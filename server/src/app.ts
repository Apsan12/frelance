import express from "express";
import cors from "cors";
import morgan from "morgan";
import dotenv from "dotenv";
import UserRouter from "./routes/user.Routes";
import { log } from "./utils/logger";

dotenv.config();

const app = express();
log("Logger initialized");

app.use(express.json());
app.use(cors());
app.use(morgan("dev"));

app.use("/api/users", UserRouter);
app.get("/", (req, res) => {
  res.send("API is running sucessfully...");
});

export default app;
