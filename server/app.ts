import express, { type Request, type Response } from "express";
import helmet from "helmet";
import cors from "cors";
import { apiRouter } from "./routes";
import cookieParser from "cookie-parser"

export const app = express();
app.use(cookieParser());
app.use(helmet());
app.use(
  cors({
    origin: [
      "http://localhost:3002",
      "http://localhost:3000",
      "https://project-eight-inky-56.vercel.app",
    ],
    methods: "GET,PUT,POST,DELETE,PATCH",
    credentials: true,
  })
);
app.use(express.json({ limit: "1mb" }));

app.use("/api", apiRouter);

app.get("/health", (_req: Request, res: Response) => {
  res.json({ msg: "server is running" });
});