import express from "express";
import cors from "cors";
import morgan from "morgan";
import session from "express-session";
import cookieParser from "cookie-parser";
import dotenv from "dotenv";
dotenv.config();
import api from "./api.js";

const app = express();
app.use(
  session({
    secret: process.env.JWT_SECRET as string,
    resave: false,
    saveUninitialized: false,
    cookie: {
      secure: false,
      httpOnly: true,
      maxAge: 24 * 60 * 60 * 1000, // 24 hours
    },
  })
);
app.use(cookieParser());
app.use(
  cors({
    origin: "http://localhost:8000",
  })
);
app.use(express.json());
app.use(morgan("combined"));

app.use("/api", api);

export default app;
