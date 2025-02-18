import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";

const app = express();

app.use(
  cors({
    origin: process.env.CORS_ORIGIN,
    credentials: true,
  })
);

app.use(express.json({ limit: "16kb" })); //convert input in json format
app.use(express.urlencoded({ extended: true, limit: "16kb" })); //get url
app.use(express.static("public")); //serve static files
app.use(cookieParser()); //parse cookies or get and store cookies in user's browser and only the server can read them

//importing routes here, we can also use import statement in between the code
import userRouter from "./routes/user.routes.js";

app.use("/api/v1/users", userRouter); //localhost:3000/api/v1/user/register

export { app };
