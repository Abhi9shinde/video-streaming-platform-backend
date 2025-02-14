import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";

app.use(
  cors({
    origin: process.env.CORS_ORIGIN,
    credentials: true,
  })
);

const app = express();
app.use(express.json({ limit: "16kb" })); //convert input in json format
app.use(express / urlencoded({ extended: true, limit: "16kb" })); //get url
app.use(express.static("public")); //serve static files
app.use(cookieParser()); //parse cookies or get and store cookies in user's browser and only the server can read them

export default app;
